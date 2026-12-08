# Changed — Bundle Modifications Report (Part 012 / 085)

- **Updated at**: `2026-12-09T00:35 JST`
- **Part**: `12 / 85` (**306** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 011](part-011.md) · [Part 013 →](part-013.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/185.js` (c6caxy.bad429cd → i61msn.7a9e44af · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/185.js` (75 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f)

#### 63. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L560-L565` → after: `L1346-L1378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR1346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L1346-L1378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/185.js#L1346-L1378) · [Before (L560-L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/185.js#L560-L565)

```diff
-       }), [bb, Lb, Qb, rb]);
-       return {
-         view: fb,
-         zoomBy: Lb => {
-           const Qb = bb.current;
-           Qb && mb((bb => (0, Vb.q)(bb, Lb, .5, .5, (0, Vb.j)(Qb.clientWidth, Qb.clientHeight, rb))))
+         return JP
+       };
+     let zP = yP(lP.h.getItem(IP));
+     const pP = () => {
+       zP = yP(lP.h.getItem(IP))
+     };
+     "undefined" !== typeof window && window.addEventListener("storage", (PP => {
+       PP.key !== lP.h.userKeyToStorageKey(IP) && null !== PP.key || (pP(), GP.m.lg(gP, zP))
+     }));
+     const xP = () => zP,
+       LP = PP => {
+         zP = PP;
+         const JP = (PP => wP.d.flatMap((JP => {
+           const RP = PP[JP];
+           return void 0 === RP ? [] : [
+             [jP[JP], RP]
+ ... (17 more added lines; see GitHub link above)
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L570` → after: `L1395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR1395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L1395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/185.js#L1395) · [Before (L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/185.js#L570)

```diff
-   39712: (bb, Lb, Qb) => {
+   11125: (PP, JP, RP) => {
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L575-L583` → after: `L1401-L1404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR1401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L1401-L1404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/185.js#L1401-L1404) · [Before (L575-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/185.js#L575-L583)

```diff
-     var Yb = Qb(73);
-     class Vb {
-       constructor() {
-         this.value = null, this.listeners = new Set
-       }
-       set(bb) {
-         if (bb !== this.value) {
-           this.value = bb;
-           for (const bb of this.listeners) bb()
+     const AP = ["quickChat:gg", "quickChat:hi", "quickChat:thanks", "quickChat:gl", "quickChat:brb", "quickChat:yes", "quickChat:no", "quickChat:help"];
+     const fP = new class {
+         constructor() {
+           this.lastSendMs = -1 / 0
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L585-L588` → after: `L1406-L1410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR1406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L1406-L1410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/185.js#L1406-L1410) · [Before (L585-L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/185.js#L585-L588)

```diff
-       }
-       claim(bb) {
-         return this.set(bb), () => {
-           this.value === bb && this.set(null)
+         claim(PP) {
+           return !(PP - this.lastSendMs < 2e3) && (this.lastSendMs = PP, !0)
+         }
+         nextClaimMs() {
+           return this.lastSendMs + 2e3
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L591-L592` → after: `L1422-L1475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR1422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L1422-L1475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/185.js#L1422-L1475) · [Before (L591-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/185.js#L591-L592)

```diff
-       get() {
-         return this.value
+   },
+   11235: (PP, JP, RP) => {
+     RP.d(JP, {
+       e: () => GP,
+       h: () => lP
+     });
+     var AP = RP(16),
+       fP = RP(1637),
+       sP = RP(115);
+     const SP = {
+       blockMined: {
+         pattern: [18],
+         priority: 1,
+         minGapMs: 120
+       },
+       hitLanded: {
+ ... (38 more added lines; see GitHub link above)
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L594-L597` → after: `L1477-L1484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR1477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L1477-L1484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/185.js#L1477-L1484) · [Before (L594-L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/185.js#L594-L597)

```diff
-       subscribe(bb) {
-         return this.listeners.add(bb), () => {
-           this.listeners.delete(bb)
-         }
+     };
+ 
+     function GP() {
+       return (0, sP.isMobile)() && "function" === typeof navigator.vibrate
+     }
+     const lP = new class {
+       constructor(PP) {
+         this.deps = PP, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L602-L605` → after: `L1519-L1523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR1519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L1519-L1523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/185.js#L1519-L1523) · [Before (L602-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/185.js#L602-L605)

```diff
-       const [Lb, Qb] = (0, Yb.useState)((() => bb.get()));
-       return (0, Yb.useEffect)((() => (Qb(bb.get()), bb.subscribe((() => {
-         Qb(bb.get())
-       })))), [bb]), Lb
+       PP !== sP && (sP = PP, AP.m.lg(fP, PP))
+     }
+ 
+     function lP(PP, JP) {
+       return null !== PP && null !== JP && PP > JP
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L608-L793` → after: `L1526-L1529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR1526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L1526-L1529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/185.js#L1526-L1529) · [Before (L608-L793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/185.js#L608-L793)

```diff
-   36869: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       e: () => Vb,
-       i: () => Sb
-     });
-     const Yb = [{
-       threshold: 10n ** 180n,
-       suffix: "NoQig"
-     }, {
-       threshold: 10n ** 177n,
-       suffix: "OcQig"
-     }, {
-       threshold: 10n ** 174n,
-       suffix: "SpQig"
-     }, {
-       threshold: 10n ** 171n,
- ... (170 more removed lines; see GitHub link above)
+   11119: (PP, JP, RP) => {
+     function AP(PP, JP) {
+       return !PP.hidden && (JP || !PP.isRewardedAd)
+     }
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L796-L822` → after: `L1532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR1532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L1532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/185.js#L1532) · [Before (L796-L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/185.js#L796-L822)

```diff
-       let Lb, Qb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
-       if ("number" === typeof bb) {
-         if (!Number.isFinite(bb)) return "0";
-         if (Math.abs(bb) < 100) {
-           const Lb = bb < 0 ? "-" : "",
-             Qb = Math.abs(bb);
-           return Qb >= 10 ? `${Lb}${Qb.toFixed(1).replace(/\.0$/,"")}` : `${Lb}${Qb.toFixed(2).replace(/\.?0+$/,"")}`
-         }
-         Lb = BigInt(Math.floor(bb))
-       } else Lb = bb;
-       const Vb = Lb < 0n ? -Lb : Lb,
-         Hb = Lb < 0n ? "-" : "",
-         Sb = Vb.toString();
-       if (Sb.length <= Qb) return `${Hb}${Sb}`;
-       const rb = 3 * Math.floor((Sb.length - 1) / 3);
-       if (rb < 3) return `${Hb}${Sb}`;
- ... (11 more removed lines; see GitHub link above)
+       return "object" === typeof PP ? PP.option : PP
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L824-L831` → after: `L1534-L1540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR1534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L1534-L1540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/185.js#L1534-L1540) · [Before (L824-L831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/185.js#L824-L831)

```diff
-     const Hb = Yb.map((bb => {
-       let {
-         threshold: Lb,
-         suffix: Qb
-       } = bb;
-       return {
-         threshold: Number(Lb),
-         suffix: Qb
+ 
+     function sP(PP, JP) {
+       var RP;
+       if ("dropdown" === (null === (RP = PP.userInput) || void 0 === RP ? void 0 : RP.type) && "object" === typeof PP.userInput.dropdownOptions[0]) {
+         for (const RP of PP.userInput.dropdownOptions)
+           if (fP(RP) === JP) return "object" === typeof RP ? RP.cost : PP.cost;
+         console.error("Didn't find matching option for dropdown item. Item:", PP, "input:", JP)
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L833-L838` → after: `L1542-L1543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR1542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L1542-L1543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/185.js#L1542-L1543) · [Before (L833-L838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/185.js#L833-L838)

```diff
-     })).filter((bb => {
-       let {
-         threshold: Lb
-       } = bb;
-       return Number.isFinite(Lb)
-     }));
+       return PP.cost
+     }
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L840-L853` → after: `L1545-L1548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR1545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L1545-L1548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/185.js#L1545-L1548) · [Before (L840-L853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/185.js#L840-L853)

```diff
-     function Sb(bb) {
-       const Lb = Math.abs(bb),
-         Qb = bb < 0 ? "-" : "";
-       for (const {
-           threshold: Yb,
-           suffix: Vb
-         }
-         of Hb)
-         if (Lb >= Yb) {
-           const bb = Lb / Yb;
-           if (bb >= 1e3) return `${Qb}${Lb.toExponential(2).replace("e+","e")}`;
-           let Hb;
-           return Hb = bb >= 100 ? Math.floor(bb).toString() : bb >= 10 ? bb.toFixed(1).replace(/\.0$/, "") : bb.toFixed(2).replace(/\.?0+$/, ""), `${Qb}${Hb}${Vb}`
-         } return `${Qb}${Lb}`
+     function SP(PP, JP, RP) {
+       var AP;
+       const fP = null !== (AP = RP.excludedPlayers) && void 0 !== AP ? AP : [JP];
+       return PP.filter((PP => !fP.includes(PP)))
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L855-L884` → after: `L1550-L1555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR1550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L1550-L1555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/185.js#L1550-L1555) · [Before (L855-L884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/185.js#L855-L884)

```diff
-   },
-   20521: bb => {
-     bb.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAFT2lUWHRYTUw6Y29tLmFkb2JlLnhtcAAAAAAAPD94cGFja2V0IGJlZ2luPSLvu78iIGlkPSJXNU0wTXBDZWhpSHpyZVN6TlRjemtjOWQiPz4KPHg6eG1wbWV0YSB4bWxuczp4PSJhZG9iZTpuczptZXRhLyIgeDp4bXB0az0iWE1QIENvcmUgNS41LjAiPgog … [truncated]
-   },
-   22596: bb => {
-     bb.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAABgWlDQ1BzUkdCIElFQzYxOTY2LTIuMQAAKJF1kc8rRFEUxz9miMYIsbCweGlYDflREymLmRgKizHKYPPmmTejZsbrvZFkq2wVJTZ+LfgL2CprpYiUbFkTG/ScZ6Zmkjm3c8/nfu89p3vPBVc0rWWsym7IZHNmJBxUZmKzSvUzNbTSyCAeVbOMiamRKGXt444K … [truncated]
-   },
-   24969: bb => {
-     bb.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGtJREFUGJVjYKAC+A/FDAwMDAxMuBR9fr6D4esduAasCv9/fr6D4cX7yyiC6Ar/f36+g4GBgYFBQlAXp0K4InTTGBgYGBjRrYOZxPTVg4FbBUUNROHXO6iYgYHhv3eYEHafImMXfz6siggCADC+M1RlDaxOAAAAAElFTkSuQmCC"
-   },
-   26632: bb => {
-     bb.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAE9JREFUGJVjYCASMKLx/+OSR1b4/z9PMqqqL3OxGcbwHxl3MXj9/8+T/B+LLQgNNVHm/6E24FT4f2qRG9xUXAqRFTHgUoiuCNnNWD1COQAAFWcvZJ927BwAAAAASUVORK5CYII="
-   },
-   28328: bb => {
-     bb.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAH1JREFUGJVjYKAC+A/FDAwMDAxMuBSdyDdkWLzBGKYBq8L/J+wNGR4se4IiiK7w/wl7QwYGBgYGBS0ZnArhih5cQzUNWeH/E/mGcAUKWjIMtwuZGGIDzjIwMDAwwgkGBob/UIfDQWzAWQbvMCHGraveYXoCGbv482HxJxEAAJssJtLE … [truncated]
-   },
- ... (14 more removed lines; see GitHub link above)
+     RP.d(JP, {
+       b: () => sP,
+       f: () => fP,
+       g: () => SP,
+       i: () => AP
+     })
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/186.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/186.js` (24 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa)

#### 1. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/186.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/186.js#L4)

```diff
-   40172: (bb, Lb, Qb) => {
+   40473: (PP, JP, RP) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L9-L12` → after: `L9-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L9-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/186.js#L9-L12) · [Before (L9-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/186.js#L9-L12)

```diff
-       k: () => Nb,
-       n: () => wb,
-       r: () => lb,
-       u: () => ib
+       j: () => ZP,
+       l: () => jP,
+       m: () => HP,
+       n: () => xP
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L14-L22` → after: `L14-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L14-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/186.js#L14-L22) · [Before (L14-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/186.js#L14-L22)

```diff
-     var Yb = Qb(36801),
-       Vb = Qb(3852),
-       Hb = Qb(3861),
-       Sb = Qb(10909),
-       rb = Qb(1804),
-       fb = Qb(39712),
-       mb = Qb(73),
-       Ab = Qb(90),
-       Fb = Qb(1569);
+     var AP = RP(37095),
+       fP = RP(3902),
+       sP = RP(3904),
+       SP = RP(11053),
+       GP = RP(1781),
+       lP = RP(39959),
+       wP = RP(71),
+       IP = RP(93),
+       gP = RP(1536);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L26-L27` → after: `L26-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/186.js#L26-L27) · [Before (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/186.js#L26-L27)

```diff
-       return (0, rb.h)(Vb.h, (0, Vb.x)()), (0, Fb.jsx)(Fb.Fragment, {
-         children: null === (bb = (0, Vb.x)()) || void 0 === bb ? void 0 : bb.content
+       return (0, GP.l)(fP.h, (0, fP.D)()), (0, gP.jsx)(gP.Fragment, {
+         children: null === (PP = (0, fP.D)()) || void 0 === PP ? void 0 : PP.content
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L36-L37` → after: `L36-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/186.js#L36-L37) · [Before (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/186.js#L36-L37)

```diff
-       (0, rb.h)(Vb.h, (0, Vb.x)());
-       const fb = null === (Lb = (0, Vb.x)()) || void 0 === Lb ? void 0 : Lb.menu;
+       (0, GP.l)(fP.h, (0, fP.D)());
+       const lP = null === (JP = (0, fP.D)()) || void 0 === JP ? void 0 : JP.menu;
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L40-L41` → after: `L40-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L40-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/186.js#L40-L41) · [Before (L40-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/186.js#L40-L41)

```diff
-         Qb || (null === fb || void 0 === fb || null === (bb = fb.onClose) || void 0 === bb || bb.call(fb), (0, Hb.p)())
-       }), [Qb, fb]), (0, mb.useEffect)((() => Qb ? (0, Sb.g)(Hb.y, Hb.h) : void 0), [Qb]), (0, Fb.jsx)(Yb.d, {
+         RP || (null === lP || void 0 === lP || null === (PP = lP.onClose) || void 0 === PP || PP.call(lP), (0, sP.v)())
+       }), [RP, lP]), (0, wP.useEffect)((() => RP ? (0, SP.e)(sP.C, sP.g) : void 0), [RP]), (0, gP.jsx)(AP.e, {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L51` → after: `L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/186.js#L51) · [Before (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/186.js#L51)

```diff
-       return Lb || (Lb = new fb.d, Gb.set(bb, Lb)), Lb
+       return JP || (JP = new lP.b, yP.set(PP, JP)), JP
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L61` → after: `L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/186.js#L61) · [Before (L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/186.js#L61)

```diff
-         id: `clientGameHud-${Lb}`,
+         id: `clientGameHud-${JP}`,
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L69` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/186.js#L69) · [Before (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/186.js#L69)

```diff
-       return (0, fb.f)(Tb(bb))
+       return (0, lP.c)(zP(PP))
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L80` → after: `L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/186.js#L80) · [Before (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/186.js#L80)

```diff
-     const lb = new fb.d;
+     const HP = new lP.b;
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L83` → after: `L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/186.js#L83) · [Before (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/186.js#L83)

```diff
-       const bb = (0, fb.f)(lb);
+       const PP = (0, lP.c)(HP);
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L87` → after: `L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/186.js#L87) · [Before (L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/186.js#L87)

```diff
-           "--top-hud-floor": `${bb}px`
+           "--top-hud-floor": `${PP}px`
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L95-L114` → after: `L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/186.js#L95) · [Before (L95-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/186.js#L95-L114)

```diff
-   36801: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       d: () => Hb
-     });
-     var Yb = Qb(6108),
-       Vb = Qb(6116);
- 
-     function Hb(bb) {
-       let {
-         children: Lb,
-         showing: Qb,
-         globallyUniqueKey: Hb,
-         alwaysMountChildren: Sb = !1,
-         doGameplayStartStopOnShow: rb = !0,
-         keepsMovement: fb = !1
-       } = bb;
- ... (4 more removed lines; see GitHub link above)
+   11053: (PP, JP, RP) => {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L116-L117` → after: `L97-L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L97-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/186.js#L97-L98) · [Before (L116-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/186.js#L116-L117)

```diff
-       c: () => Hb,
-       g: () => Vb
+       d: () => sP,
+       e: () => fP
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L134-L136` → after: `L115-L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L115-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/186.js#L115-L117) · [Before (L134-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/186.js#L134-L136)

```diff
-   57377: (bb, Lb, Qb) => {
-     Qb.r(Lb), Qb.d(Lb, {
-       Smp2OnboardingUi: () => Tb
+   42641: (PP, JP, RP) => {
+     RP.d(JP, {
+       d: () => SP
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L138-L149` → after: `L119-L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L119-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/186.js#L119-L121) · [Before (L138-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/186.js#L138-L149)

```diff
-     var Yb = Qb(73),
-       Vb = Qb(1385),
-       Hb = Qb.n(Vb),
-       Sb = Qb(43082),
-       rb = Qb(30),
-       fb = Qb(40172),
-       mb = Qb(3588),
-       Ab = Qb(2556),
-       Fb = Qb(4639),
-       wb = Qb(23),
-       Xb = Qb(43073),
-       Gb = Qb(1569);
+     var AP = RP(42639),
+       fP = RP(1536);
+     const sP = 1.5;
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L153` → after: `L125-L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L125-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/186.js#L125-L127) · [Before (L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/186.js#L153)

```diff
-         store: Lb
+         zoom: JP,
+         zoomInLabel: RP,
+         zoomOutLabel: SP
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L155-L188` → after: `L129-L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L129-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/186.js#L129-L144) · [Before (L155-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/186.js#L155-L188)

```diff
-       const Qb = function(bb) {
-           const [Lb, Qb] = (0, Yb.useState)((() => bb.get()));
-           return (0, Yb.useEffect)((() => {
-             const Lb = rb.i.subscribe(Xb.c, (bb => {
-               Qb(bb)
-             }));
-             return Qb(bb.get()), () => {
-               rb.i.unsubscribe(Lb)
-             }
-           }), [bb]), Lb
-         }(Lb),
-         Vb = (0, Fb.e)(),
-         {
-           openInGameMenuName: Hb,
-           openEverythingMenuName: Sb
-         } = (0, wb.m)(["openInGameMenuName", "openEverythingMenuName"]),
- ... (18 more removed lines; see GitHub link above)
+       return (0, fP.jsxs)("div", {
+         className: "ClientGameMapZoomControls",
+         children: [(0, fP.jsx)("button", {
+           type: "button",
+           "aria-label": RP,
+           disabled: JP.view.zoom >= AP.b,
+           onClick: () => {
+             JP.zoomBy(sP)
+           },
+           children: "+"
+         }), (0, fP.jsx)("button", {
+           type: "button",
+           "aria-label": SP,
+           disabled: JP.view.zoom <= 1,
+           onClick: () => {
+             JP.zoomBy(1 / sP)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L190-L208` → after: `L146-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L146-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/186.js#L146-L148) · [Before (L190-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/186.js#L190-L208)

```diff
-           children: [(0, Gb.jsx)("span", {
-             className: "Smp2RewardBurst",
-             "aria-hidden": "true"
-           }), (0, Gb.jsx)("div", {
-             className: "Smp2RewardIcon",
-             children: (0, Gb.jsx)(Ab.c, {
-               itemName: Qb.reward.icon,
-               amount: 1
-             })
-           }), (0, Gb.jsxs)("div", {
-             className: "Smp2RewardText",
-             children: [(0, Gb.jsx)("strong", {
-               children: Qb.reward.title
-             }), (0, Gb.jsx)("span", {
-               children: Qb.reward.text
-             })]
- ... (3 more removed lines; see GitHub link above)
+           children: "\u2212"
+         })]
+       })
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L213` → after: `L259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/186.js#L259) · [Before (L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/186.js#L213)

```diff
-         path: Lb
+         icon: JP
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L215-L246` → after: `L261-L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L261-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/186.js#L261-L266) · [Before (L215-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/186.js#L215-L246)

```diff
-       const Qb = Lb.steps[Lb.step],
-         Yb = (0, Sb.g)(Qb);
-       return (0, Gb.jsxs)("div", {
-         className: "Smp2PathCard",
-         children: [(0, Gb.jsx)("span", {
-           className: "Smp2PathTitle",
-           children: Lb.title
-         }), (0, Gb.jsx)("div", {
-           className: "Smp2PathSegments",
-           "aria-hidden": "true",
-           children: Lb.steps.map(((bb, Qb) => (0, Gb.jsx)("span", {
-             className: Hb()("Smp2PathSegment", {
-               Filled: Qb < Lb.step,
-               Current: Qb === Lb.step
-             })
-           }, bb.key)))
- ... (16 more removed lines; see GitHub link above)
+       const RP = (0, AP.useCallback)((PP => {
+         null === PP || void 0 === PP || PP.replaceChildren((0, fP.e)(JP))
+       }), [JP]);
+       return (0, sP.jsx)("span", {
+         className: "SkyblockMapIconSlot",
+         ref: RP
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L250` → after: `L270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/186.js#L270) · [Before (L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/186.js#L250)

```diff
-   39712: (bb, Lb, Qb) => {
+   42506: (PP, JP, RP) => {
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L252-L253` → after: `L272-L403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L272-L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/186.js#L272-L403) · [Before (L252-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/186.js#L252-L253)

```diff
-       d: () => Vb,
-       f: () => Hb
+       e: () => TP,
+       g: () => DP
+     });
+     const AP = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAP0lEQVR4nGNgoAD8h2L8Cqz6T4IxLsVwyZwTb+CYAZ9imCI5Gx+cisEK73/7jYLRFcKtxqcIwzPE+BymgXwAABikVOyJwpyoAAAAAElFTkSuQmCC",
+       fP = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAUUlEQVR4nGNgIAP8x4FRwH8w+OqOim+LYyiGSLzQR8G/DipgKgy2Vvqfc+INmEZm4zQRphCniTA3wRXeFseuECQIwlfbmMEYxsfqc2KChyAAANDbei83hMJpAAAAAElFTkSuQmCC",
+       sP = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAVElEQVR4nGNgIAP8x4FRwH8QePfuFQq+dO44hmKwxOMHN1Hw4b3bMRW6unv/zznxBkwjs3GaCFOI00SYm2AKQWysCkGCILxm6TwwhvGx+pyY4CEIAG45h2BiJfmeAAAAAElFTkSuQmCC";
+     var SP = RP(42512);
+     const GP = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAW0lEQVR4nGNgIAP8J0bs//M750GCKPg5Qgyh8OT2Vf870vxR8MntqzAVysnL/wcBmCIQAIlhVQjCMIUwPobCjAC7/+XZSSgYJIZVoZGWKlwRiI1NISwosGHSAAAPvV+9cOwRMQAAAABJRU5ErkJggg==";
+     var lP = RP(42520);
+     var wP = RP(42524);
+     var IP = RP(42530);
+     const gP = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADwAAAA8CAYAAAA6/NlyAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAf0lEQVR4nO3VsQkEIRCG0ek/MbwWbMXk4u1kOBi4bWANhA0U3oM/9zOZCAAAAAAm8lf/Nza+1+NiNym4BKfgEjxOCR6Th7ZPX9rsI2I3Q/AluAnugvOU4Fw8M6vnKnaTgkvwEFyC8/TgtniWZovdpOAS3AR3we2UYAAAAI … [truncated]
+     RP(71);
+     const jP = RP.p + "static/media/quest_search.b4f00072d5f134fdf189ecb8a48edc99.svg";
+     const vP = RP.p + "static/media/quest_talk.7d2326c7bdb6bc060cc0cde294f4fa89.svg",
+       yP = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAANklEQVR4nGNgIBP8R8NYwX8QuH7nGRwzYFEMVwQzDcSetXgHdsXEKIIrJkYRusn4FVHdRJwAALfWRnO5uwepAAAAAElFTkSuQmCC";
+ ... (116 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L255` → after: `L405-L585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L405-L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/186.js#L405-L585) · [Before (L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/186.js#L255)

```diff
-     var Yb = Qb(73);
+     const AP = 1 / .6,
+       fP = {
+         kind: "smokePuff"
+       };
+     class sP {
+       constructor(PP, JP, RP) {
+         this.style = PP, this.capacity = JP, this.half = RP, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
+       }
+       emit(PP, JP, RP) {
+         var AP;
+         let fP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
+         if (RP === this.lastFrame) return !1;
+         if (this.lastFrame = RP, this.hidden) return !0;
+         this.particles && !this.particles.isLive() && this.dispose();
+         const sP = null !== (AP = this.particles) && void 0 !== AP ? AP : this.make(PP, JP, RP);
+         return sP && (sP.moveTo(JP, this.half), sP.emit(fP)), !0
+ ... (165 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/187.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/187.js` (28 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623)

#### 1. `bundles/preprod.bloxd.io/chunks/js/187.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/187.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/187.js#L4)

```diff
-   36786: (bb, Lb, Qb) => {
+   40473: (PP, JP, RP) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/187.js` (Changed code · before: `L10` → after: `L10-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623) · [After (L10-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/187.js#L10-L12) · [Before (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/187.js#L10)

```diff
-       l: () => rb
+       l: () => jP,
+       m: () => HP,
+       n: () => xP
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/187.js` (Changed code · before: `L12-L19` → after: `L14-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623) · [After (L14-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/187.js#L14-L22) · [Before (L12-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/187.js#L12-L19)

```diff
-     var Yb = Qb(111),
-       Vb = Qb(2184);
-     const Hb = ".bloxdreplay",
-       Sb = "application/octet-stream";
- 
-     function rb() {
-       return `game-recording-${(arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date).toISOString()}${Hb}`
-     }
+     var AP = RP(37095),
+       fP = RP(3902),
+       sP = RP(3904),
+       SP = RP(11053),
+       GP = RP(1781),
+       lP = RP(39959),
+       wP = RP(71),
+       IP = RP(93),
+       gP = RP(1536);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/187.js` (Changed code · before: `L22` → after: `L25-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623) · [After (L25-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/187.js#L25-L28) · [Before (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/187.js#L22)

```diff
-       return !(0, Yb.isMobileApp)()
+       var PP;
+       return (0, GP.l)(fP.h, (0, fP.D)()), (0, gP.jsx)(gP.Fragment, {
+         children: null === (PP = (0, fP.D)()) || void 0 === PP ? void 0 : PP.content
+       })
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/187.js` (Changed code · before: `L26-L178` → after: `L32-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623) · [After (L32-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/187.js#L32-L45) · [Before (L26-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/187.js#L26-L178)

```diff
-       let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rb();
-       return (0, Vb.b)(new Blob([bb], {
-         type: Sb
-       }), Lb), Lb
-     }
-   },
-   36973: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       b: () => Sb,
-       e: () => Hb
-     });
-     var Yb = Qb(11163);
-     let Vb = {
-       open: async () => {
-         throw new Error(Yb.e.viewerLoadFailed.text)
-       },
- ... (137 more removed lines; see GitHub link above)
+       var JP;
+       let {
+         show: RP
+       } = PP;
+       (0, GP.l)(fP.h, (0, fP.D)());
+       const lP = null === (JP = (0, fP.D)()) || void 0 === JP ? void 0 : JP.menu;
+       return (0, wP.useEffect)((() => {
+         var PP;
+         RP || (null === lP || void 0 === lP || null === (PP = lP.onClose) || void 0 === PP || PP.call(lP), (0, sP.v)())
+       }), [RP, lP]), (0, wP.useEffect)((() => RP ? (0, SP.e)(sP.C, sP.g) : void 0), [RP]), (0, gP.jsx)(AP.e, {
+         showing: RP,
+         globallyUniqueKey: "clientGameMenu",
+         children: null === lP || void 0 === lP ? void 0 : lP.content
+       })
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/187.js` (Changed code · before: `L182` → after: `L50-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623) · [After (L50-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/187.js#L50-L51) · [Before (L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/187.js#L182)

```diff
-       Yb.i.YF("hideBottomMessage", bb.text)
+       let JP = yP.get(PP);
+       return JP || (JP = new lP.b, yP.set(PP, JP)), JP
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/187.js` (Changed code · before: `L186-L191` → after: `L55-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623) · [After (L55-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/187.js#L55-L64) · [Before (L186-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/187.js#L186-L191)

```diff
-       var Lb;
-       const Qb = null !== (Lb = bb.timeoutMs) && void 0 !== Lb ? Lb : "Error" === bb.type ? Vb : Hb;
-       Yb.i.YF("showBottomMessage", {
-         message: bb.text,
-         timeoutLength: Qb,
-         type: bb.type
+       let {
+         placement: JP = "bottom"
+       } = PP;
+       const RP = (0, wP.useRef)(null);
+       return (0, wP.useLayoutEffect)((() => zP(JP).claim(RP.current)), [JP]), (0, gP.jsx)("div", {
+         ref: RP,
+         id: `clientGameHud-${JP}`,
+         style: {
+           display: "contents"
+         }
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/187.js` (Changed code · before: `L209-L212` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/187.js#L69) · [Before (L209-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/187.js#L209-L212)

```diff
-       if (Yb === bb) return !1;
-       Yb = bb;
-       for (const Lb of Vb) Lb();
-       return !0
+       return (0, lP.c)(zP(PP))
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/187.js` (Changed code · before: `L216-L230` → after: `L73-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623) · [After (L73-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/187.js#L73-L78) · [Before (L216-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/187.js#L216-L230)

```diff
-       Vb.push(bb)
-     }
-   },
-   10920: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       c: () => rb,
-       e: () => Hb,
-       h: () => Sb,
-       l: () => fb
-     });
-     var Yb = Qb(2454);
- 
-     function Vb() {
-       var bb, Lb;
-       return null !== (bb = null === (Lb = Yb.b.get("_spectatorHud")) || void 0 === Lb ? void 0 : Lb.watchingId) && void 0 !== bb ? bb : null
+       let {
+         children: JP,
+         placement: RP = "bottom"
+       } = PP;
+       const AP = xP(RP);
+       return AP ? (0, IP.createPortal)(JP, AP) : null
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/187.js` (Changed code · before: `L234-L254` → after: `L83-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623R83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623) · [After (L83-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/187.js#L83-L92) · [Before (L234-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/187.js#L234-L254)

```diff
-       return null !== Vb()
-     }
- 
-     function Sb(bb) {
-       return function() {
-         Hb() || bb(...arguments)
-       }
-     }
- 
-     function rb(bb, Lb) {
-       if (null === bb || void 0 === bb) return !1;
-       const Qb = Vb();
-       return null === Qb ? Lb(bb) : `${bb}` === `${Qb}`
-     }
- 
-     function fb(bb) {
- ... (5 more removed lines; see GitHub link above)
+       const PP = (0, lP.c)(HP);
+       return (0, gP.jsx)("div", {
+         className: "ClientGameTopCentre",
+         style: null === PP ? void 0 : {
+           "--top-hud-floor": `${PP}px`
+         },
+         children: (0, gP.jsx)(pP, {
+           placement: "topCentre"
+         })
+       })
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/187.js` (Changed code · before: `L257` → after: `L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623) · [After (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/187.js#L95) · [Before (L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/187.js#L257)

```diff
-   40306: (bb, Lb, Qb) => {
+   37095: (PP, JP, RP) => {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/187.js` (Changed code · before: `L262-L298` → after: `L99-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623) · [After (L99-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/187.js#L99-L100) · [Before (L262-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/187.js#L262-L298)

```diff
-     const Yb = 3,
-       Vb = {
-         recording: !1,
-         clipping: !1,
-         hasClipBuffer: !1,
-         seconds: 0
-       }
-   },
-   40317: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       B: () => ab,
-       D: () => Pb,
-       E: () => zb,
-       F: () => gb,
-       d: () => mb,
-       g: () => Tb,
- ... (21 more removed lines; see GitHub link above)
+     var AP = RP(6171),
+       fP = RP(6177);
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/187.js` (Changed code · before: `L301-L368` → after: `L103-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623R103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623) · [After (L103-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/187.js#L103-L111) · [Before (L301-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/187.js#L301-L368)

```diff
-       const Lb = new Set(bb);
-       (0, Vb.d)(Lb, Ab) || (Ab = Lb, Hb.i.YF(Sb, Ab))
-     }
- 
-     function Tb() {
-       return Fb
-     }
- 
-     function kb(bb) {
-       0 === bb.size && 0 === Fb.size || (Fb = new Map(bb), Hb.i.YF(rb, Fb))
-     }
- 
-     function ib() {
-       return wb
-     }
- 
- ... (52 more removed lines; see GitHub link above)
+       let {
+         children: JP,
+         showing: RP,
+         globallyUniqueKey: sP,
+         alwaysMountChildren: SP = !1,
+         doGameplayStartStopOnShow: GP = !0,
+         keepsMovement: lP = !1
+       } = PP;
+       return (0, fP.e)(!0, RP, sP, lP), (0, AP.c)(GP, RP), RP || SP ? JP : null
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/187.js` (Changed code · before: `L371` → after: `L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623R114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623) · [After (L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/187.js#L114) · [Before (L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/187.js#L371)

```diff
-   40310: (bb, Lb, Qb) => {
+   11053: (PP, JP, RP) => {
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/187.js` (Changed code · before: `L374-L393` → after: `L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623R117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623) · [After (L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/187.js#L117) · [Before (L374-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/187.js#L374-L393)

```diff
-       f: () => Vb
-     });
-     let Yb = () => null;
- 
-     function Vb(bb) {
-       Yb = bb
-     }
- 
-     function Hb(bb, Lb) {
-       return Yb(bb, Lb)
-     }
-   },
-   40031: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       e: () => Sb,
-       h: () => Tb,
- ... (4 more removed lines; see GitHub link above)
+       e: () => fP
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/187.js` (Changed code · before: `L404-L479` → after: `L120-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623R120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623) · [After (L120-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/187.js#L120-L129) · [Before (L404-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/187.js#L404-L479)

```diff
- 
-     function mb(bb) {
-       fb = bb
-     }
- 
-     function Ab() {
-       const bb = document.createElement("div"),
-         {
-           style: Lb
-         } = bb;
-       return Lb.position = "absolute", Lb.left = "0", Lb.right = "0", Lb.pointerEvents = "none", bb
-     }
- 
-     function Fb(bb) {
-       const Lb = Ab();
-       return Lb.style[bb] = "0", Lb.style.height = 100 * Yb.e + "%", Lb.style.background = "#000000", Lb.style.pointerEvents = "auto", wb(Lb), Lb
- ... (60 more removed lines; see GitHub link above)
+     const fP = function(PP) {
+         const JP = {
+           cycle: PP,
+           canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
+         };
+         return AP = JP, () => {
+           AP === JP && (AP = null)
+         }
+       },
+       sP = () => {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/187.js` (Changed code · before: `L481-L499` → after: `L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623R131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623) · [After (L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/187.js#L131) · [Before (L481-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/187.js#L481-L499)

```diff
-         const Yb = bb !== this.markedHost;
-         if (!Yb && Lb === this.markedCovered) return !1;
-         var Hb, Sb;
-         Yb && (null === (Hb = this.markedHost) || void 0 === Hb || null === (Sb = Hb.parentElement) || void 0 === Sb || Sb.removeAttribute(Vb));
-         return null === bb || void 0 === bb || null === (Qb = bb.parentElement) || void 0 === Qb || Qb.setAttribute(Vb, Lb ? "covered" : ""), this.markedHost = bb, this.markedCovered = Lb, Yb
-       }
-       getElements() {
-         if (this.elements) return this.elements;
-         const bb = Fb("top"),
-           Lb = Fb("bottom");
-         bb.style.transform = "translateY(-100%)", Lb.style.transform = "translateY(100%)";
-         const Qb = Ab();
-         Qb.style.top = "0", Qb.style.bottom = "0", Qb.style.display = "none", Qb.setAttribute(Sb, "");
-         const Yb = this.getContainer();
-         return Yb.appendChild(bb), Yb.appendChild(Lb), bb.getBoundingClientRect(), this.elements = {
-           fade: Qb,
- ... (3 more removed lines; see GitHub link above)
+         return null !== (PP = AP) && void 0 !== PP && PP.canCycle() ? AP.cycle : null
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/187.js` (Changed code · before: `L503-L516` → after: `L134-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623) · [After (L134-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/187.js#L134-L136) · [Before (L503-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/187.js#L503-L516)

```diff
-   40235: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       b: () => Yb,
-       d: () => Vb,
-       h: () => Gb,
-       i: () => Xb,
-       l: () => rb,
-       n: () => kb,
-       o: () => wb,
-       q: () => mb,
-       r: () => ib,
-       s: () => Ab,
-       w: () => fb,
-       x: () => Fb
+   57798: (PP, JP, RP) => {
+     RP.r(JP), RP.d(JP, {
+       Smp2OnboardingUi: () => zP
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/187.js` (Changed code · before: `L518-L569` → after: `L138-L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623R138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623) · [After (L138-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/187.js#L138-L247) · [Before (L518-L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/187.js#L518-L569)

```diff
-     const Yb = Math.PI / 2 - .001,
-       Vb = .0066 * Math.PI / 180,
-       Hb = 2 * Math.PI,
-       Sb = 1e-9;
- 
-     function rb(bb, Lb) {
-       Lb.heading = bb.heading, Lb.pitch = bb.pitch
-     }
- 
-     function fb(bb, Lb) {
-       const Qb = Lb - bb;
-       return Qb - Hb * Math.floor((Qb + Math.PI) / Hb)
-     }
- 
-     function mb(bb, Lb, Qb) {
-       return bb + fb(bb, Lb) * Qb
- ... (36 more removed lines; see GitHub link above)
+     var AP = RP(71),
+       fP = RP(1337),
+       sP = RP.n(fP),
+       SP = RP(43450),
+       GP = RP(23),
+       lP = RP(40473),
+       wP = RP(3646),
+       IP = RP(2537),
+       gP = RP(4739),
+       jP = RP(16),
+       vP = RP(43442),
+       yP = RP(1536);
+ 
+     function zP(PP) {
+       let {
+         store: JP
+ ... (94 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/187.js` (Changed code · before: `L572` → after: `L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623R250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623) · [After (L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/187.js#L250) · [Before (L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/187.js#L572)

```diff
-   40518: (bb, Lb, Qb) => {
+   39959: (PP, JP, RP) => {
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/187.js` (Changed code · before: `L574-L577` → after: `L252-L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623R252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623) · [After (L252-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/187.js#L252-L253) · [Before (L574-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/187.js#L574-L577)

```diff
-       c: () => wb,
-       e: () => mb,
-       i: () => Fb,
-       l: () => Ab
+       b: () => fP,
+       c: () => sP
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/187.js` (Changed code · before: `L579-L597` → after: `L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623R255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623) · [After (L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/187.js#L255) · [Before (L579-L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/187.js#L579-L597)

```diff
-     var Yb = Qb(40235);
-     const Vb = -10 * Math.PI / 180,
-       Hb = 80 * Math.PI / 180,
-       Sb = 10 * Math.PI / 180;
-     let rb = 0,
-       fb = 0;
- 
-     function mb(bb, Lb, Qb) {
-       const Vb = Qb * Yb.d;
-       rb += bb * Vb, fb += Lb * Vb
-     }
- 
-     function Ab(bb) {
-       bb.dragHeading = rb, bb.dragPitch = fb, rb = 0, fb = 0
-     }
- 
- ... (3 more removed lines; see GitHub link above)
+     var AP = RP(71);
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/187.js` (Changed code · before: `L600-L640` → after: `L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623R258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623) · [After (L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/187.js#L258) · [Before (L600-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/187.js#L600-L640)

```diff
-         this.yaw = 0, this.pitch = 0, this.framePitch = 0
-       }
-       update(bb) {
-         var Lb, Qb;
-         const Vb = null !== (Lb = bb.dragHeading) && void 0 !== Lb ? Lb : 0,
-           Hb = null !== (Qb = bb.dragPitch) && void 0 !== Qb ? Qb : 0;
-         if (this.framePitch = 0, !Number.isFinite(Vb) || !Number.isFinite(Hb) || 0 === Vb && 0 === Hb) return;
-         this.yaw = (0, Yb.w)(0, this.yaw + Vb);
-         const Sb = Math.max(-Math.PI, Math.min(Math.PI, this.pitch + Hb));
-         this.framePitch = Sb - this.pitch, this.pitch = Sb
-       }
-       get turned() {
-         return 0 !== this.yaw || 0 !== this.pitch
-       }
-       qD(bb) {
-         this.yaw = bb.yaw, this.pitch = bb.pitch
- ... (25 more removed lines; see GitHub link above)
+         this.value = null, this.listeners = new Set
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/187.js` (Changed code · before: `L642-L688` → after: `L260-L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623R260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623) · [After (L260-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/187.js#L260-L263) · [Before (L642-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/187.js#L642-L688)

```diff
-     }
-   },
-   40504: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       c: () => Sb,
-       f: () => Vb,
-       g: () => Hb,
-       j: () => Yb,
-       n: () => Ab,
-       o: () => Fb,
-       s: () => fb
-     });
-     const Yb = [0, 0, 1, 1],
-       Vb = [.42, 0, 1, 1],
-       Hb = [0, 0, .58, 1],
-       Sb = [.42, 0, .58, 1];
- ... (31 more removed lines; see GitHub link above)
+       set(PP) {
+         if (PP !== this.value) {
+           this.value = PP;
+           for (const PP of this.listeners) PP()
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/187.js` (Changed code · before: `L694-L701` → after: `L266-L268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623R266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623) · [After (L266-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/187.js#L266-L268) · [Before (L694-L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/187.js#L694-L701)

```diff
-       if (!Fb) {
-         let bb = 0,
-           Lb = 1;
-         Ab = Qb;
-         for (let Vb = 0; Vb < 12; Vb++) {
-           const Vb = fb(Yb, Hb, Ab);
-           if (Math.abs(Vb - Qb) < 1e-6) break;
-           Qb > Vb ? bb = Ab : Lb = Ab, Ab = (bb + Lb) / 2
+       claim(PP) {
+         return this.set(PP), () => {
+           this.value === PP && this.set(null)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/187.js` (Changed code · before: `L704-L718` → after: `L271-L272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623R271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623) · [After (L271-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/187.js#L271-L272) · [Before (L704-L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/187.js#L704-L718)

```diff
-       return fb(Vb, Sb, Ab)
-     }
- 
-     function Fb(bb) {
-       switch (bb) {
-         case "linear":
-           return Yb;
-         case "easeIn":
-           return Vb;
-         case "easeOut":
-           return Hb;
-         case "easeInOut":
-           return Sb;
-         default:
-           return bb
+       get() {
+         return this.value
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/187.js` (Changed code · before: `L720-L778` → after: `L274-L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623R274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623) · [After (L274-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/187.js#L274-L276) · [Before (L720-L778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/187.js#L720-L778)

```diff
-     }
-   },
-   40033: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       e: () => Yb,
-       g: () => Vb,
-       i: () => Hb
-     });
-     const Yb = .12,
-       Vb = 1 - 2 * Yb;
- 
-     function Hb(bb) {
-       return Math.abs(bb) > Vb
-     }
-   },
-   36726: (bb, Lb, Qb) => {
- ... (43 more removed lines; see GitHub link above)
+       subscribe(PP) {
+         return this.listeners.add(PP), () => {
+           this.listeners.delete(PP)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/187.js` (Changed code · before: `L1054-L1159` → after: `L282-L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623R282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623) · [After (L282-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/187.js#L282-L285) · [Before (L1054-L1159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/187.js#L1054-L1159)

```diff
-       var Lb;
-       return !0 === (null === bb || void 0 === bb || null === (Lb = bb.customAttributes) || void 0 === Lb ? void 0 : Lb.cannotEnchant)
-     }
- 
-     function Ab(bb, Lb) {
-       const {
-         max: Qb
-       } = rb[bb].at(-1);
-       return Lb <= Qb
-     }
- 
-     function Fb(bb) {
-       const Lb = Math.sin(bb / 80),
-         Qb = bb => {
-           if (bb <= 0) return 0;
-           if (bb > 1) return 1;
- ... (90 more removed lines; see GitHub link above)
+       const [JP, RP] = (0, AP.useState)((() => PP.get()));
+       return (0, AP.useEffect)((() => (RP(PP.get()), PP.subscribe((() => {
+         RP(PP.get())
+       })))), [PP]), JP
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/188.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/188.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/188.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912d) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/188.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/188.js#L4)

```diff
-   10951: (bb, Lb, Qb) => {
+   37075: (PP, JP, RP) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/188.js` (Changed code · before: `L8-L10` → after: `L37-L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912dR37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912d) · [After (L37-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/188.js#L37-L213) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/188.js#L8-L10)

```diff
-     var Yb = Qb(10957),
-       Vb = Qb(745),
-       Hb = Qb(810);
+     var AP = RP(11319);
+     let fP = {
+       open: async () => {
+         throw new Error(AP.d.viewerLoadFailed.text)
+       },
+       replayKey: () => (console.warn("No game client has loaded to save a replay from"), null),
+       encode: async () => null,
+       fileHandle: () => null,
+       markSaved: () => {}
+     };
+ 
+     function sP(PP) {
+       fP = PP
+     }
+ 
+     function SP() {
+ ... (161 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/188.js` (Changed code · before: `L14-L20` → after: `L230-L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912dR230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912d) · [After (L230-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/188.js#L230-L239) · [Before (L14-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/188.js#L14-L20)

```diff
-       if ((0, Vb.I)(bb)) return !0;
-       const Sb = null !== (Lb = null === (Qb = Hb.siteUsedData[Hb.siteUsed]) || void 0 === Qb ? void 0 : Qb.adConfig.showRewardedAds) && void 0 !== Lb && Lb;
-       for (const Vb in bb) {
-         const Lb = bb[Vb];
-         if (null !== Lb && void 0 !== Lb && Lb.items)
-           for (const bb in Lb.items)
-             if ((0, Yb.j)(Lb.items[bb], Sb)) return !1
+       return null !== (PP = null === (JP = AP.b.get("_spectatorHud")) || void 0 === JP ? void 0 : JP.watchingId) && void 0 !== PP ? PP : null
+     }
+ 
+     function sP() {
+       return null !== fP()
+     }
+ 
+     function SP(PP) {
+       return function() {
+         sP() || PP(...arguments)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/188.js` (Changed code · before: `L22` → after: `L241-L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912dR241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912d) · [After (L241-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/188.js#L241-L254) · [Before (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/188.js#L22)

```diff
-       return !0
+     }
+ 
+     function GP(PP, JP) {
+       if (null === PP || void 0 === PP) return !1;
+       const RP = fP();
+       return null === RP ? JP(PP) : `${PP}` === `${RP}`
+     }
+ 
+     function lP(PP) {
+       let JP = fP();
+       return AP.b.subscribe("_spectatorHud", (() => {
+         const RP = fP();
+         RP !== JP && (JP = RP, PP(RP))
+       }))
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/188.js` (Changed code · before: `L25-L29` → after: `L257-L260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912dR257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912d) · [After (L257-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/188.js#L257-L260) · [Before (L25-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/188.js#L25-L29)

```diff
-   67996: (bb, Lb, Qb) => {
-     Qb.r(Lb), Qb.d(Lb, {
-       getClientGameLeaderboardKey: () => Yb.s,
-       getClientGameMapKey: () => Yb.t,
-       shopIsEmpty: () => Vb.c
+   40631: (PP, JP, RP) => {
+     RP.d(JP, {
+       e: () => fP,
+       i: () => AP
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/188.js` (Changed code · before: `L31-L32` → after: `L262-L268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912dR262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912d) · [After (L262-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/188.js#L262-L268) · [Before (L31-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/188.js#L31-L32)

```diff
-     var Yb = Qb(3852),
-       Vb = Qb(10951)
+     const AP = 3,
+       fP = {
+         recording: !1,
+         clipping: !1,
+         hasClipBuffer: !1,
+         seconds: 0
+       }
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/188.js` (Changed code · before: `L34` → after: `L270-L346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912dR270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912d) · [After (L270-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/188.js#L270-L346) · [Before (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/188.js#L34)

```diff
-   10957: (bb, Lb, Qb) => {
+   40644: (PP, JP, RP) => {
+     RP.d(JP, {
+       B: () => TP,
+       F: () => aP,
+       b: () => wP,
+       c: () => zP,
+       e: () => ZP,
+       i: () => HP,
+       l: () => DP,
+       p: () => nP,
+       r: () => pP,
+       u: () => yP,
+       w: () => LP,
+       z: () => hP
+     });
+     var AP = RP(1729),
+ ... (61 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/188.js` (Changed code · before: `L36` → after: `L348-L360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912dR348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912d) · [After (L348-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/188.js#L348-L360) · [Before (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/188.js#L36)

```diff
-       return !bb.hidden && (Lb || !bb.isRewardedAd)
+       const RP = {
+         variation: PP,
+         itemName: JP
+       };
+       sP.m.lg(wP, RP)
+     }
+ 
+     function DP() {
+       yP([]), pP(new Map), LP([])
+     }
+ 
+     function TP() {
+       return (0, AP.e)(SP, vP)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/188.js` (Changed code · before: `L40` → after: `L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912dR379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912d) · [After (L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/188.js#L379) · [Before (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/188.js#L40)

```diff
-       return "object" === typeof bb ? bb.option : bb
+       AP = PP
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/188.js` (Changed code · before: `L44-L48` → after: `L383-L485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912dR383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912d) · [After (L383-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/188.js#L383-L485) · [Before (L44-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/188.js#L44-L48)

```diff
-       var Qb;
-       if ("dropdown" === (null === (Qb = bb.userInput) || void 0 === Qb ? void 0 : Qb.type) && "object" === typeof bb.userInput.dropdownOptions[0]) {
-         for (const Qb of bb.userInput.dropdownOptions)
-           if (Vb(Qb) === Lb) return "object" === typeof Qb ? Qb.cost : bb.cost;
-         console.error("Didn't find matching option for dropdown item. Item:", bb, "input:", Lb)
+       return AP(PP, JP)
+     }
+   },
+   40312: (PP, JP, RP) => {
+     RP.d(JP, {
+       b: () => SP,
+       d: () => zP,
+       h: () => fP,
+       i: () => GP,
+       m: () => wP,
+       o: () => jP
+     });
+     var AP = RP(40321);
+     const fP = "data-camera-fade",
+       sP = "data-catches-game-presses",
+       SP = "data-camera-fade-layer";
+ ... (87 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/188.js` (Changed code · before: `L50` → after: `L487-L529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912dR487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912d) · [After (L487-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/188.js#L487-L529) · [Before (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/188.js#L50)

```diff
-       return bb.cost
+       getElements() {
+         if (this.elements) return this.elements;
+         const PP = gP("top"),
+           JP = gP("bottom");
+         PP.style.transform = "translateY(-100%)", JP.style.transform = "translateY(100%)";
+         const RP = IP();
+         RP.style.top = "0", RP.style.bottom = "0", RP.style.display = "none", RP.setAttribute(SP, "");
+         const AP = this.getContainer();
+         return AP.appendChild(PP), AP.appendChild(JP), PP.getBoundingClientRect(), this.elements = {
+           fade: RP,
+           top: PP,
+           bottom: JP
+         }, this.elements
+       }
+     }
+   },
+ ... (27 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/188.js` (Changed code · before: `L54-L56` → after: `L533-L556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912dR533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912d) · [After (L533-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/188.js#L533-L556) · [Before (L54-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/188.js#L54-L56)

```diff
-       var Yb;
-       const Vb = null !== (Yb = Qb.excludedPlayers) && void 0 !== Yb ? Yb : [Lb];
-       return bb.filter((bb => !Vb.includes(bb)))
+       return PP + lP(PP, JP) * RP
+     }
+ 
+     function IP(PP) {
+       if (!Number.isFinite(PP)) return PP;
+       const JP = PP - sP * Math.floor(PP / sP);
+       return JP < sP ? JP : 0
+     }
+ 
+     function gP(PP, JP) {
+       return PP + lP(PP, JP)
+     }
+ 
+     function jP(PP) {
+       return PP < .5 ? 4 * PP * PP * PP : 1 - (-2 * PP + 2) ** 3 / 2
+     }
+ ... (8 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/188.js` (Changed code · before: `L61` → after: `L576-L725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912dR576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912d) · [After (L576-L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/188.js#L576-L725) · [Before (L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/188.js#L61)

```diff
-       f: () => Sb,
+       g: () => gP,
+       j: () => IP
+     });
+     var AP = RP(40548);
+     const fP = -10 * Math.PI / 180,
+       sP = 80 * Math.PI / 180,
+       SP = 10 * Math.PI / 180;
+     let GP = 0,
+       lP = 0;
+ 
+     function wP(PP, JP, RP) {
+       const fP = RP * AP.d;
+       GP += PP * fP, lP += JP * fP
+     }
+ 
+     function IP(PP) {
+ ... (134 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/189.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/189.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3)

#### 1. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/189.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/189.js#L4)

```diff
-   11011: (bb, Lb, Qb) => {
+   11114: (PP, JP, RP) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L6-L11` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/189.js#L6) · [Before (L6-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/189.js#L6-L11)

```diff
-       e: () => rb,
-       f: () => mb,
-       h: () => Fb,
-       k: () => Ab,
-       l: () => fb,
-       n: () => Xb
+       c: () => SP
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L13-L65` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/189.js#L8-L10) · [Before (L13-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/189.js#L13-L65)

```diff
-     var Yb = Qb(30),
-       Vb = Qb(2412),
-       Hb = Qb(1763),
-       Sb = Qb(1744);
-     const rb = bb => {
-         var Lb, Qb;
-         return (0, Sb.m)() && null !== (Lb = null === (Qb = (0, Hb.d)()) || void 0 === Qb ? void 0 : Qb.getGlyphForNoaAction(bb)) && void 0 !== Lb ? Lb : null
-       },
-       fb = "controllerGlyph:",
-       mb = bb => {
-         var Lb, Qb;
-         return null !== (Lb = null === (Qb = (0, Hb.d)()) || void 0 === Qb ? void 0 : Qb.getPadGlyphIconName(bb)) && void 0 !== Lb ? Lb : `${fb}xbox/${bb}`
-       },
-       Ab = bb => bb.startsWith(fb),
-       Fb = bb => {
-         var Lb, Qb;
- ... (37 more removed lines; see GitHub link above)
+     var AP = RP(11119),
+       fP = RP(766),
+       sP = RP(832);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L719-L755` → after: `L14-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L14-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/189.js#L14-L20) · [Before (L719-L755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/189.js#L719-L755)

```diff
-       return null !== (bb = null === (Lb = screen.orientation) || void 0 === Lb ? void 0 : Lb.type) && void 0 !== bb ? bb : innerWidth > innerHeight ? "landscape" : "portrait"
-     }
-     const Hb = new class {
-       constructor() {
-         this.holding = !1, this.heldOrientation = "", this.releaseTimer = void 0, this.longHoldTimer = void 0, this.resizers = new Set, this.releaseWhenShown = () => {
-           document.hidden || (document.removeEventListener("visibilitychange", this.releaseWhenShown), this.release())
-         }
-       }
-       isHeld() {
-         return this.holding && Vb() !== this.heldOrientation && (this.holding = !1), this.holding
-       }
-       hold() {
-         this.heldOrientation = Vb(), this.holding = !0, clearTimeout(this.releaseTimer), document.removeEventListener("visibilitychange", this.releaseWhenShown), clearTimeout(this.longHoldTimer), this.longHoldTimer = setTimeout((() => {
-           this.holding && (0, Yb.sT)(new Error("Game view size held for 60 s"))
-         }), 6e4)
-       }
- ... (21 more removed lines; see GitHub link above)
+       if ((0, fP.J)(PP)) return !0;
+       const SP = null !== (JP = null === (RP = sP.siteUsedData[sP.siteUsed]) || void 0 === RP ? void 0 : RP.adConfig.showRewardedAds) && void 0 !== JP && JP;
+       for (const fP in PP) {
+         const JP = PP[fP];
+         if (null !== JP && void 0 !== JP && JP.items)
+           for (const PP in JP.items)
+             if ((0, AP.i)(JP.items[PP], SP)) return !1
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L759-L801` → after: `L25-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L25-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/189.js#L25-L29) · [Before (L759-L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/189.js#L759-L801)

```diff
-   45290: (bb, Lb, Qb) => {
-     function Yb(bb, Lb, Qb) {
-       return new Promise((Yb => {
-         const Vb = setTimeout((() => {
-             Hb(), Yb(null)
-           }), Qb),
-           Hb = Lb((() => {
-             clearTimeout(Vb);
-             const Lb = bb();
-             Yb(null === Lb ? null : function(bb) {
-               if (0 === bb.width || 0 === bb.height) return null;
-               const Lb = document.createElement("canvas");
-               Lb.width = bb.width, Lb.height = bb.height;
-               const Qb = Lb.getContext("2d");
-               return Qb ? (Qb.drawImage(bb, 0, 0), Lb) : null
-             }(Lb))
- ... (27 more removed lines; see GitHub link above)
+   68205: (PP, JP, RP) => {
+     RP.r(JP), RP.d(JP, {
+       getClientGameLeaderboardKey: () => AP.x,
+       getClientGameMapKey: () => AP.z,
+       shopIsEmpty: () => fP.c
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L803-L817` → after: `L31-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L31-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/189.js#L31-L32) · [Before (L803-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/189.js#L803-L817)

```diff
-     var Yb = Qb(30);
-     const Vb = "touchSprintChanged";
-     let Hb = !0;
- 
-     function Sb() {
-       return Hb
-     }
- 
-     function rb(bb) {
-       bb !== Hb && (Hb = bb, Yb.i.YF(Vb, bb))
-     }
- 
-     function fb(bb, Lb) {
-       return null !== bb && null !== Lb && bb > Lb
-     }
+     var AP = RP(3902),
+       fP = RP(11114)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L819-L840` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/189.js#L34) · [Before (L819-L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/189.js#L819-L840)

```diff
-   45233: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       b: () => ub,
-       c: () => lb,
-       f: () => nb
-     });
-     var Yb = Qb(44453),
-       Vb = Qb(45239),
-       Hb = Qb(45284),
-       Sb = Qb(45242),
-       rb = Qb(41415),
-       fb = Qb(41420),
-       mb = Qb(41424),
-       Ab = Qb(41432),
-       Fb = Qb(40841),
-       wb = Qb(40806),
- ... (6 more removed lines; see GitHub link above)
+   11119: (PP, JP, RP) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L842-L846` → after: `L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/189.js#L36) · [Before (L842-L846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/189.js#L842-L846)

```diff
-       return Object.assign((function(bb, Qb, Yb, Vb) {
-         return Lb(this.featureState, bb, Qb, Yb, Vb)
-       }), {
-         AF: bb
-       })
+       return !PP.hidden && (JP || !PP.isRewardedAd)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L850-L1034` → after: `L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/189.js#L40) · [Before (L850-L1034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/189.js#L850-L1034)

```diff
-       const Lb = class extends Gb.c {
-           constructor(Lb, Qb) {
-             const Yb = (0, kb.cb)(Lb),
-               Vb = Yb && (0, kb.z)(Yb, bb.name);
-             for (var Hb = arguments.length, Sb = new Array(Hb > 2 ? Hb - 2 : 0), rb = 2; rb < Hb; rb++) Sb[rb - 2] = arguments[rb];
-             super(Lb, bb.name, bb.priority, Vb ? Vb.defines : bb.defines(...Sb), !1), this.featureState = void 0, this.featureState = Qb, this._pluginManager._addPlugin(this), this._enable(!0), (0, kb.B)(this._material, bb, this.featureState, this._pluginDefineNames)
-           }
-           getClassName() {
-             return bb.className
-           }
-           isCompatible(bb) {
-             return bb === ib.d.GLSL || bb === ib.d.WGSL
-           }
-         },
-         Qb = (0, Tb.g)(bb);
-       for (const [Yb, Vb] of Object.entries(Tb.b)) {
- ... (169 more removed lines; see GitHub link above)
+       return "object" === typeof PP ? PP.option : PP
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L1040-L1222` → after: `L44-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L44-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/189.js#L44-L48) · [Before (L1040-L1222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/189.js#L1040-L1222)

```diff
-       Zb.set(bb, Lb)
-     }
-     nb(rb.b, Nb), nb(fb.f, eb), nb(mb.e, Db), nb(Ab.g, qb), nb(Fb.c, Ub), (0, wb.b)({
-       create: (bb, Lb) => {
-         const Qb = new Yb.StandardMaterial(bb.name, Lb);
-         return (0, cb.n)(bb, Qb), Qb.detailMap._pluginDefineNames
-       },
-       write: (bb, Lb, Qb) => {
-         (0, cb.P)(bb.mirror, Lb, Qb)
-       },
-       addFeature: (bb, Lb, Qb) => {
-         const Yb = Zb.get(Lb.feature);
-         if (!Yb) throw new Error(`${Lb.feature.name} has no plugin class (registerPluginClass)`);
-         new Yb(bb.mirror, Lb.state, ...Qb)
-       },
-       texture: (bb, Lb, Qb) => {
- ... (167 more removed lines; see GitHub link above)
+       var RP;
+       if ("dropdown" === (null === (RP = PP.userInput) || void 0 === RP ? void 0 : RP.type) && "object" === typeof PP.userInput.dropdownOptions[0]) {
+         for (const RP of PP.userInput.dropdownOptions)
+           if (fP(RP) === JP) return "object" === typeof RP ? RP.cost : PP.cost;
+         console.error("Didn't find matching option for dropdown item. Item:", PP, "input:", JP)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L1224-L1254` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/189.js#L50) · [Before (L1224-L1254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/189.js#L1224-L1254)

```diff
-       dispose() {
-         this.release(), super.dispose()
-       }
-       releaseUnlessInstanced(bb) {
-         var Lb;
-         bb && null !== (Lb = this.getVertexBuffer(bb)) && void 0 !== Lb && Lb.getIsInstanced() || this.release()
-       }
-       release() {
-         this.model && ((0, mb.u)(this.model), this.model = null)
-       }
-     }
- 
-     function Fb(bb, Lb, Qb) {
-       let Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new rb.d(bb, Qb);
-       const Vb = (0, mb.j)(Lb),
-         {
- ... (15 more removed lines; see GitHub link above)
+       return PP.cost
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L1258-L1297` → after: `L54-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L54-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/189.js#L54-L56) · [Before (L1258-L1297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/189.js#L1258-L1297)

```diff
-       let Yb = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-       const Vb = new rb.d(bb, Qb),
-         {
-           positions: Hb,
-           normals: Sb,
-           uvs: mb,
-           indices: Ab
-         } = Lb;
-       return Object.assign(new fb.c, {
-         positions: Hb,
-         normals: Sb,
-         uvs: mb,
-         indices: Ab
-       }).applyToMesh(Vb, Yb), Vb
-     }
-   },
- ... (24 more removed lines; see GitHub link above)
+       var AP;
+       const fP = null !== (AP = RP.excludedPlayers) && void 0 !== AP ? AP : [JP];
+       return PP.filter((PP => !fP.includes(PP)))
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L1301-L1320` → after: `L60-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L60-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/189.js#L60-L63) · [Before (L1301-L1320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/189.js#L1301-L1320)

```diff
-       e: () => Hb
-     });
-     const Vb = new WeakMap;
- 
-     function Hb(bb, Lb, Qb) {
-       var Yb, Hb;
-       const Sb = null !== (Yb = Vb.get(bb)) && void 0 !== Yb ? Yb : new Map;
-       Vb.set(bb, Sb);
-       const rb = null !== (Hb = Sb.get(Lb[0])) && void 0 !== Hb ? Hb : [];
-       Sb.set(Lb[0], rb);
-       const fb = rb.find((bb => bb.urls.length === Lb.length && bb.urls.every(((bb, Qb) => bb === Lb[Qb]))));
-       if (fb) return fb.built;
-       const mb = {
-         urls: [...Lb],
-         built: Qb()
-       };
- ... (4 more removed lines; see GitHub link above)
+       f: () => fP,
+       g: () => SP,
+       i: () => AP
+     })
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/190.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/190.js` (90 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/190.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/190.js#L4)

```diff
-   36823: (bb, Lb, Qb) => {
+   11175: (PP, JP, RP) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L6-L64` → after: `L6-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L6-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/190.js#L6-L11) · [Before (L6-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/190.js#L6-L64)

```diff
-       e: () => Fb
-     });
-     var Yb = Qb(1385),
-       Vb = Qb.n(Yb),
-       Hb = Qb(1852),
-       Sb = Qb(1845),
-       rb = Qb(2572),
-       fb = Qb(2367),
-       mb = Qb(1569);
- 
-     function Ab(bb) {
-       return Array.isArray(bb) ? bb.map((bb => "object" === typeof bb && "style" in bb && bb.style ? {
-         ...bb,
-         style: {
-           ...bb.style,
-           colour: void 0,
- ... (43 more removed lines; see GitHub link above)
+       d: () => GP,
+       e: () => wP,
+       i: () => gP,
+       m: () => IP,
+       p: () => lP,
+       s: () => vP
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L67-L93` → after: `L14-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L14-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/190.js#L14-L37) · [Before (L67-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/190.js#L67-L93)

```diff
-       Vb = Qb(2722),
-       Hb = Qb(1694),
-       Sb = Qb(1744),
-       rb = Qb(5752);
-     const fb = async () => {
-       if ((0, Sb.m)()) {
-         if (!0 !== await Hb.NotificationProvider.showPromptPopup({
-             title: "controller:menusLeaveGameTitle",
-             confirmText: "controller:menusLeaveGameLeave",
-             cancelText: "controller:menusLeaveGameStay",
-             destructive: !0
-           }).getResult() || "inGame" !== Yb.c.get("gameState")) return
-       }
-       const bb = await (0, rb.e)();
-       "stay" !== bb && "inGame" === Yb.c.get("gameState") && ("save" === bb && (0, rb.i)(), (0, Vb.f)())
-     }
- ... (11 more removed lines; see GitHub link above)
+       fP = RP(2400),
+       sP = RP(1740),
+       SP = RP(1725);
+     const GP = PP => {
+         var JP, RP;
+         return (0, SP.m)() && null !== (JP = null === (RP = (0, sP.f)()) || void 0 === RP ? void 0 : RP.getGlyphForNoaAction(PP)) && void 0 !== JP ? JP : null
+       },
+       lP = "controllerGlyph:",
+       wP = PP => {
+         var JP, RP;
+         return null !== (JP = null === (RP = (0, sP.f)()) || void 0 === RP ? void 0 : RP.getPadGlyphIconName(PP)) && void 0 !== JP ? JP : `${lP}xbox/${PP}`
+       },
+       IP = PP => PP.startsWith(lP),
+       gP = PP => {
+         var JP, RP;
+         return IP(PP) && null !== (JP = null === (RP = (0, sP.f)()) || void 0 === RP ? void 0 : RP.getPadGlyphIconUrl(PP)) && void 0 !== JP ? JP : null
+ ... (8 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L95` → after: `L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/190.js#L39) · [Before (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/190.js#L95)

```diff
-   42980: (bb, Lb, Qb) => {
+   45632: (PP, JP, RP) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L97-L98` → after: `L41-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L41-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/190.js#L41-L45) · [Before (L97-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/190.js#L97-L98)

```diff
-       e: () => Hb,
-       h: () => Sb
+       c: () => pP,
+       g: () => jP,
+       j: () => yP,
+       n: () => vP,
+       q: () => zP
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L100-L101` → after: `L47-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L47-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/190.js#L47-L53) · [Before (L100-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/190.js#L100-L101)

```diff
-     var Yb = Qb(30),
-       Vb = Qb(1750);
+     var AP = RP(433),
+       fP = RP(2951),
+       sP = RP(151),
+       SP = RP(40965),
+       GP = RP(41201),
+       lP = RP(41055),
+       wP = RP(41431);
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L104-L107` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/190.js#L56) · [Before (L104-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/190.js#L104-L107)

```diff
-         this.sliceEvent = bb, this.slices = Lb, this.seq = 0
-       }
-       get(bb) {
-         return this.slices[bb]
+         this.pose = PP, this.nodes = void 0, this.nodes = PP.boneNames.map((PP => JP.get(PP)))
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L109-L110` → after: `L58-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L58-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/190.js#L58-L59) · [Before (L109-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/190.js#L109-L110)

```diff
-       set(bb, Lb) {
-         this.slices[bb] = Lb, Yb.i.YF(this.sliceEvent(bb), Lb, !0)
+       get lengthSeconds() {
+         return this.pose.clip.lengthSeconds
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L112-L117` → after: `L61-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L61-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/190.js#L61-L63) · [Before (L112-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/190.js#L112-L117)

```diff
-       entry(bb) {
-         return {
-           seq: ++this.seq,
-           at: performance.now(),
-           wire: bb
-         }
+       write(PP) {
+         let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
+         this.pose.pose(PP, JP), (0, wP.p)(this.pose, this.nodes)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L226-L284` → after: `L68-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L68-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/190.js#L68-L69) · [Before (L226-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/190.js#L226-L284)

```diff
-       var Lb;
-       let {
-         store: Qb,
-         variation: Yb
-       } = bb;
-       const {
-         t: Vb
-       } = (0, lb.F)(), Sb = (0, Pb.h)(Qb, "leaderboard"), rb = (0, Pb.h)(Qb, "spectators"), fb = (0, sb.q)(), [, Fb = "", wb = "", Tb = "", , ib = []] = null !== (Lb = (0, Pb.h)(Qb, "hud").wire) && void 0 !== Lb ? Lb : [], xb = ib.filter((bb => bb[3] > 0)), zb = (0, gb.C)(xb, Tb) … [truncated]
-       return (0, Jb.jsx)(Nb.f, {
-         titleId: "bedwarsBoardTitle",
-         title: Vb(`${eb}mode_${null!==Yb&&void 0!==Yb?Yb:"4v4v4v4"}`),
-         className: mb()("BedwarsBoard", {
-           BedwarsBoardCols3: Bb(ib.length)
-         }),
-         leading: (0, Jb.jsxs)(ab.S, {
-           className: "BedwarsBoardLeave",
- ... (43 more removed lines; see GitHub link above)
+       PP.unfreezeWorldMatrix();
+       for (const JP of PP.getChildren()) gP(JP)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L286-L287` → after: `L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/190.js#L71) · [Before (L286-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/190.js#L286-L287)

```diff
- 
-     function Ob(bb) {
+     async function jP(PP, JP, RP, AP) {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L289-L291` → after: `L73-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L73-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/190.js#L73-L74) · [Before (L289-L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/190.js#L289-L291)

```diff
-         team: [Lb, Qb, Yb, , Vb],
-         mine: Hb,
-         rows: Sb
+         keepTransforms: fP,
+         backFaceCulling: sP
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L293-L355` → after: `L76-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L76-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/190.js#L76-L82) · [Before (L293-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/190.js#L293-L355)

```diff
-       const {
-         t: rb
-       } = (0, lb.F)(), fb = (0, sb.q)(), Ab = (0, sb.l)(), Fb = (0, Tb.g)("lobbyLeaderboardRows"), wb = (0, Tb.g)("players"), Xb = [{
-         key: "name",
-         header: (0, Jb.jsxs)("span", {
-           className: "MatchBoardTeam",
-           children: [(0, Jb.jsxs)("span", {
-             className: "BedwarsBoardTeamName",
-             children: [(0, Jb.jsx)(Ib, {
-               team: Lb,
-               gone: "gone" === Qb
-             }), (0, gb.k)(rb, Lb), Hb && (0, Jb.jsxs)("span", {
-               className: "MatchBoardYou",
-               children: [" \xb7 ", rb(`${eb}you`)]
-             })]
-           }), (0, Jb.jsxs)("span", {
- ... (47 more removed lines; see GitHub link above)
+       const SP = await (0, lP.m)(JP, PP),
+         GP = (0, lP.i)(null !== RP && void 0 !== RP ? RP : JP, PP, void 0, sP);
+       (0, lP.q)(SP, GP, {
+         keepTransforms: fP,
+         backFaceCulling: sP,
+         onProcessedMesh: JP => {
+           PP.JGP(JP, !1), JP.isVisible = !1
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L357-L361` → after: `L84-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L84-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/190.js#L84-L86) · [Before (L357-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/190.js#L357-L361)

```diff
-       })
-     }
- 
-     function Bb(bb) {
-       return 3 === bb || 5 === bb || 6 === bb
+       });
+       for (const lP of SP.rootNodes) gP(lP);
+       return SP
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L365-L370` → after: `L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/190.js#L90) · [Before (L365-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/190.js#L365-L370)

```diff
-       var Qb;
-       if ((null === bb || void 0 === bb ? void 0 : bb.name) !== Lb) return Lb;
-       const Yb = null === (Qb = bb.cosmetics) || void 0 === Qb ? void 0 : Qb.nameColour;
-       return (0, Jb.jsx)(ib.d, {
-         text: (0, Fb.r)(bb.ranks, Lb, Yb === wb.d ? void 0 : Yb)
-       })
+       for (const RP of [PP, ...PP.getChildMeshes()]) "isVisible" in RP && (RP.isVisible = JP)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L374-L383` → after: `L94-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L94-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/190.js#L94-L96) · [Before (L374-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/190.js#L374-L383)

```diff
-       var Lb, Qb;
-       const Yb = null === bb || void 0 === bb || null === (Lb = bb.values) || void 0 === Lb ? void 0 : Lb.rank,
-         Vb = null === bb || void 0 === bb || null === (Qb = bb.values) || void 0 === Qb ? void 0 : Qb.mmrDisplay;
-       return void 0 === Yb || void 0 === Vb ? null : (0, Jb.jsxs)(Jb.Fragment, {
-         children: [(0, Jb.jsx)(ib.d, {
-           text: Yb
-         }), " \xb7 ", (0, Jb.jsx)(ib.d, {
-           text: Vb
-         })]
-       })
+       const JP = new Map;
+       for (const RP of PP.getNodes()) JP.set(RP.name, RP);
+       return JP
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L388-L389` → after: `L99-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L99-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/190.js#L99-L100) · [Before (L388-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/190.js#L388-L389)

```diff
-     function ub(bb) {
-       return `bedwars:${bb}`
+     function zP(PP, JP, RP, AP) {
+       vP(PP, !0), (0, lP.u)(PP, JP.overlayColour), RP.attachTransformNode(PP, AP, RP.getNamedNode(AP, JP.destNode))
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L391-L416` → after: `L102-L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L102-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/190.js#L102-L104) · [Before (L391-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/190.js#L391-L416)

```diff
-     class cb extends Pb.e {
-       constructor() {
-         super(ub, {
-           hud: {
-             wire: null,
-             scheduleAt: [],
-             shrinkAt: 0
-           },
-           lobby: {
-             wire: ["none"],
-             startsAt: 0
-           },
-           roundEnd: {
-             wire: ["none"],
-             lobbyAt: 0
-           },
- ... (10 more removed lines; see GitHub link above)
+     class pP {
+       constructor(PP, JP, RP) {
+         this.Rp = PP, this.thinInstMgr = JP, this.WU = RP, this.modelCache = {}, this.attachmentsByType = {}, this.shownBones = [], this.cosmeticNames = {}
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L418-L438` → after: `L106-L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L106-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/190.js#L106-L124) · [Before (L418-L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/190.js#L418-L438)

```diff
-       JF(bb, Lb) {
-         switch (bb) {
-           case "bedwarsHud":
-             return this.receiveHud(Lb), !0;
-           case Vb: {
-             const bb = Lb;
-             return this.set("lobby", {
-               wire: bb,
-               startsAt: "lobby" === bb[0] ? (0, Cb.c)(bb[2], this.get("lobby").startsAt) : 0
-             }), !0
-           }
-           case "bedwarsRoundEnd": {
-             const bb = Lb;
-             return this.set("roundEnd", {
-               wire: bb,
-               lobbyAt: "roundEnd" === bb[0] ? performance.now() + bb[9] : 0
- ... (5 more removed lines; see GitHub link above)
+       loadModel(PP) {
+         const {
+           modelGlb: JP,
+           texture: RP,
+           animation: AP
+         } = PP, fP = (0, lP.l)(JP, RP);
+         return fP in this.modelCache || (this.modelCache[fP] = (async () => {
+           try {
+             const fP = yP(await jP(this.Rp, JP, RP, (0, GP.e)(PP))),
+               sP = void 0 === AP ? null : (0, wP.j)(AP, (PP => {
+                 const JP = fP.get(PP);
+                 return JP ? (0, wP.g)(JP) : null
+               }));
+             return {
+               nodesByName: fP,
+               bones: null === sP ? null : new IP(sP, fP)
+ ... (3 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L440-L444` → after: `L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/190.js#L126) · [Before (L440-L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/190.js#L440-L444)

```diff
-           case "bedwarsEvent":
-             return this.receiveEvent(Lb), !0;
-           default:
-             return !1
-         }
+         })()), this.modelCache[fP]
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L446` → after: `L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/190.js#L128) · [Before (L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/190.js#L446)

```diff
-       receiveHud(bb) {
+       async update(PP, JP) {
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L448-L467` → after: `L130-L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L130-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/190.js#L130-L169) · [Before (L448-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/190.js#L448-L467)

```diff
-         const Qb = this.get("hud"),
-           Yb = (null === (Lb = Qb.wire) || void 0 === Lb ? void 0 : Lb[0]) === bb[0];
-         if (Qb.wire && !Yb && "lobby" === bb[0]) {
-           for (const bb of qb) this.set(bb, null);
-           this.set("eliminations", [])
-         }
-         const Vb = new Map(Yb && Qb.wire ? Qb.wire[6].map(((bb, Lb) => {
-             let [Yb] = bb;
-             return [Yb, Qb.scheduleAt[Lb]]
-           })) : []),
-           [Hb, Sb] = bb[7];
-         this.set("hud", {
-           wire: bb,
-           scheduleAt: bb[6].map((bb => {
-             var Lb;
-             let [Qb, Yb] = bb;
- ... (4 more removed lines; see GitHub link above)
+         const {
+           thinInstMgr: sP,
+           WU: SP
+         } = this;
+         this.cosmeticNames[PP] = JP;
+         const GP = this.attachmentsByType[PP];
+         if (GP)
+           for (const {
+               mesh: fP,
+               destNode: wP,
+               bones: IP,
+               walkPosed: gP
+             }
+             of GP) {
+             null !== IP && (0, AP.tb)(this.shownBones, IP), null === gP || void 0 === gP || gP.write(0, 0), vP(fP, !1);
+             const PP = sP.getNamedNode(SP, wP);
+ ... (24 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L469-L480` → after: `L171-L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L171-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/190.js#L171-L176) · [Before (L469-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/190.js#L469-L480)

```diff
-       receiveEvent(bb) {
-         switch (bb[0]) {
-           case "finalKill":
-             this.set("finalKills", [...this.get("finalKills").slice(-11), this.entry(bb)]);
-             break;
-           case "bedDestroyed":
-             this.set("bedDestroyed", this.entry(bb));
-             break;
-           case "teamEliminated": {
-             const Lb = this.entry(bb);
-             this.set("teamEliminated", Lb), this.set("eliminations", [...this.get("eliminations"), Lb]);
-             break
+       writeWalk(PP, JP, RP) {
+         for (const AP in this.attachmentsByType)
+           for (const fP of this.attachmentsByType[AP]) {
+             const AP = null === fP.bones ? (0, sP.b)(PP.attachmentClips, fP.modelGlb) : void 0,
+               SP = void 0 === AP ? null : xP(fP, AP);
+             null !== SP && (SP.write(JP * SP.lengthSeconds, RP), fP.walkPosed = 0 === RP ? null : SP)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L492-L711` → after: `L179-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L179-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/190.js#L179-L181) · [Before (L492-L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/190.js#L492-L711)

```diff
-     }
-     var yb = Qb(42993),
-       Wb = Qb(42997),
-       Db = Qb(43002);
- 
-     function Ub(bb) {
-       let {
-         store: Lb,
-         votes: Qb
-       } = bb;
-       const Yb = (0, Pb.h)(Lb, "lobby");
-       if ("lobby" !== Yb.wire[0]) return null;
-       const Vb = Yb.wire;
-       return (0, Jb.jsx)(yb.e, {
-         status: (0, Jb.jsx)(Zb, {
-           wire: Vb,
- ... (204 more removed lines; see GitHub link above)
+       writePoses(PP) {
+         for (const JP of this.shownBones) JP.write(PP)
+       }
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L714-L741` → after: `L184-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L184-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/190.js#L184-L195) · [Before (L714-L741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/190.js#L714-L741)

```diff
-     function HL(bb) {
-       let {
-         phase: Lb,
-         endsAt: Qb
-       } = bb;
-       const {
-         t: Yb
-       } = (0, lb.F)(), Vb = (0, zb.h)(Qb), Hb = (0, gb.w)(Lb);
-       return (0, Jb.jsxs)("div", {
-         className: mb()("BedwarsPhaseChip SmallTextBold", {
-           Red: "bedsGone" === Lb,
-           Pulse: Vb <= 10
-         }),
-         children: [null !== Hb && (0, Jb.jsx)("span", {
-           className: "BedwarsPhaseItem",
-           children: (0, Jb.jsx)(xb.c, {
- ... (12 more removed lines; see GitHub link above)
+     function xP(PP, JP) {
+       let RP = PP.walkBones.get(JP);
+       if (void 0 === RP) {
+         const {
+           nodesByName: AP
+         } = PP, fP = (0, wP.j)(JP, (PP => {
+           const JP = AP.get(PP);
+           return JP ? (JP.rotationQuaternion ??= SP.Quaternion.FromEulerVector(JP.rotation), (0, wP.g)(JP)) : null
+         }));
+         RP = null === fP ? null : new IP(fP, AP), PP.walkBones.set(JP, RP)
+       }
+       return RP
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L743-L763` → after: `L197-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L197-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/190.js#L197-L250) · [Before (L743-L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/190.js#L743-L763)

```diff
- 
-     function SL(bb) {
-       let {
-         endsAt: Lb
-       } = bb;
-       const {
-         t: Qb
-       } = (0, lb.F)(), Yb = (0, zb.h)(Lb);
-       return (0, Jb.jsxs)("div", {
-         className: mb()("BedwarsPhaseChip Red SmallTextBold", {
-           Pulse: 0 !== Lb && Yb <= 10
-         }),
-         children: [(0, Jb.jsx)(kb.b, {
-           name: "triangle-exclamation",
-           className: "BedwarsPhaseIcon"
-         }), (0, Jb.jsx)("span", {
- ... (5 more removed lines; see GitHub link above)
+   },
+   45700: (PP, JP, RP) => {
+     RP.r(JP), RP.d(JP, {
+       openCharacterPreview: () => rJ
+     });
+     var AP = RP(42042),
+       fP = RP(3016),
+       sP = RP(752),
+       SP = RP(41034),
+       GP = RP(2956),
+       lP = RP(41029),
+       wP = RP(44379),
+       IP = RP(44638),
+       gP = RP(45597),
+       jP = RP(40965),
+       vP = RP(44799),
+ ... (38 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L767-L796` → after: `L254-L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L254-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/190.js#L254-L255) · [Before (L767-L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/190.js#L767-L796)

```diff
-       let {
-         toast: Lb
-       } = bb;
-       const {
-         accent: Qb,
-         iconItem: Yb,
-         icon: Vb = "arrow-up",
-         title: Hb,
-         sub: Sb
-       } = Lb, rb = "team" in Qb ? Qb.team : null;
-       return (0, Jb.jsxs)("div", {
-         className: mb()("BedwarsToast SmallTextBold", "tone" in Qb ? Qb.tone : "Team"),
-         style: null === rb ? void 0 : (0, gb.l)(rb),
-         children: [null !== Yb && (0, Jb.jsx)("span", {
-           className: "BedwarsToastItem",
-           children: (0, Jb.jsx)(xb.c, {
- ... (14 more removed lines; see GitHub link above)
+       let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
+       return new jP.Cy(PP[0] * JP, PP[1] * JP, PP[2] * JP)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L798-L849` → after: `L257-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L257-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/190.js#L257-L283) · [Before (L798-L849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/190.js#L798-L849)

```diff
-     var fL = Qb(3813),
-       mL = Qb(40172),
-       AL = Qb(43028);
-     const FL = "BedwarsWalletAboveBars";
-     let wL = 1;
- 
-     function XL() {
-       const bb = (0, fL.j)("currencyAmounts");
-       return bb ? (0, Jb.jsx)(mL.e, {
-         placement: "statBars",
-         children: (0, Jb.jsx)(GL, {
-           currencies: bb
-         })
-       }) : null
-     }
- 
- ... (36 more removed lines; see GitHub link above)
+     class rP {
+       constructor(PP, JP) {
+         this.Rp = PP, this.scale = JP, this.petNodes = new Map, this.particleTextures = new Map, this.petName = "pet_none", this.shownPet = null, this.petIsolated = !1, this.auraSeq = 0, this.aura = null, this.auraName = "aura_none", this.auraTuning = null, this.auraDrawn = Promi … [truncated]
+       }
+       async setPet(PP) {
+         var JP;
+         this.petName = PP, null === (JP = this.shownPet) || void 0 === JP || JP.node.lD(!1), this.shownPet = null;
+         const RP = (0, DP.h)(PP);
+         if (!RP) return;
+         let AP;
+         try {
+           AP = await this.petNode(RP.model)
+         } catch {
+           return
+         }
+         this.petName === PP && (AP.node.lD(!0), this.shownPet = AP)
+ ... (11 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L851-L884` → after: `L285-L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L285-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/190.js#L285-L304) · [Before (L851-L884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/190.js#L851-L884)

```diff
-           openEverythingMenuName: Vb
-         } = (0, Xb.m)(["openEverythingMenuName"]), Hb = Vb === Ab.p.SHOP, [Sb, rb] = (0, Yb.useState)([]), fb = (0, Yb.useRef)({}), mb = (0, Yb.useRef)({}), Fb = (0, Yb.useRef)(0);
-         (0, Yb.useEffect)((() => {
-           let Lb = !1;
-           for (const Yb of gb.d) {
-             const Vb = bb[Yb],
-               Sb = fb.current[Yb];
-             var Qb;
-             if (fb.current[Yb] = Vb, void 0 !== Sb && Vb > Sb && !Hb) mb.current[Yb] = (null !== (Qb = mb.current[Yb]) && void 0 !== Qb ? Qb : 0) + Vb - Sb, Lb = !0
-           }
-           Lb && (window.clearTimeout(Fb.current), Fb.current = window.setTimeout((() => {
-             const bb = performance.now(),
-               Lb = gb.d.flatMap((Lb => {
-                 var Qb;
-                 const Yb = null !== (Qb = mb.current[Lb]) && void 0 !== Qb ? Qb : 0;
-                 return Yb > 0 ? [{
- ... (18 more removed lines; see GitHub link above)
+           scale: GP
+         } = this, {
+           opts: lP,
+           half: wP
+         } = (0, hP.e)(JP), IP = SP(this.Rp, `aura|${PP}`, lP.capacity), gP = this.particleTexture(JP.particles.texture);
+         IP.texture = gP, (0, aP.e)(IP, {
+           ...lP,
+           minSize: lP.minSize * GP,
+           maxSize: lP.maxSize * GP,
+           minEmitPower: lP.minEmitPower * GP,
+           maxEmitPower: lP.maxEmitPower * GP,
+           gravity: lP.gravity && [lP.gravity[0] * GP, lP.gravity[1] * GP, lP.gravity[2] * GP]
+         }), IP.emitRate = lP.emitRate, IP.createBoxEmitter(OP(null !== (AP = lP.dir1) && void 0 !== AP ? AP : WP), OP(null !== (fP = lP.dir2) && void 0 !== fP ? fP : WP), OP(wP, -GP), OP(wP, GP));
+         const [vP, yP, zP] = JP.offset;
+         IP.emitter = new jP.Cy(vP * GP, (yP - 1) * GP, zP * GP), IP.start(), this.aura = IP;
+         const pP = gP.mirror;
+ ... (4 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L886` → after: `L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/190.js#L306) · [Before (L886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/190.js#L886)

```diff
-               until: Lb
+               message: AP
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L888-L920` → after: `L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/190.js#L308) · [Before (L888-L920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/190.js#L888-L920)

```diff
-             return Lb > wb
-           }));
-         return (0, AL.b)(null !== (Lb = null === (Qb = Gb[0]) || void 0 === Qb ? void 0 : Qb.until) && void 0 !== Lb ? Lb : 0), Gb
-       }((0, Yb.useMemo)((() => (0, gb.E)(Lb, null)), [Lb]));
-       return (0, Jb.jsxs)(Jb.Fragment, {
-         children: [(0, Jb.jsx)("span", {
-           ref: Sb,
-           className: "BedwarsWalletReach"
-         }), (0, Jb.jsx)("div", {
-           ref: Vb,
-           className: mb()("BedwarsWallet", {
-             AboveBars: rb
-           }),
-           children: gb.d.map((bb => {
-             const Lb = fb[bb];
-             return (0, Jb.jsxs)("div", {
- ... (17 more removed lines; see GitHub link above)
+             console.error(`Preview aura ${PP}'s texture failed to load: ${AP}`), JP()
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L1014-L1056` → after: `L311-L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L311-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/190.js#L311-L312) · [Before (L1014-L1056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/190.js#L1014-L1056)

```diff
-       })), (0, nb.d)(ub("teamEliminated"), (Lb => {
-         var Qb;
-         const Yb = null === (Qb = bb.get("hud").wire) || void 0 === Qb ? void 0 : Qb[3];
-         if (!Lb || Lb.wire[1] === Yb) return;
-         const Hb = Lb.wire[1];
-         xb(Hb), Nb({
-           accent: {
-             team: Hb
-           },
-           iconItem: (0, gb.g)(Hb),
-           title: Vb(`${gb.f}teamEliminated`, {
-             team: (0, gb.k)(Vb, Hb)
-           }),
-           sub: ""
-         })
-       })), (0, nb.d)(ub("finalKills"), (bb => {
- ... (27 more removed lines; see GitHub link above)
+       }
+       writePose(PP) {
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L1058-L1118` → after: `L314-L323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L314-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/190.js#L314-L323) · [Before (L1058-L1118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/190.js#L1058-L1118)

```diff
-         const Qb = NL(bb),
-           Yb = performance.now();
-         if ("match" === (null === (Lb = bb.wire) || void 0 === Lb ? void 0 : Lb[0]))
-           for (const [Sb, rb] of null !== (Hb = ab.current) && void 0 !== Hb ? Hb : []) {
-             var Hb;
-             !Qb.has(Sb) && rb <= Yb + 2e3 && Nb({
-               accent: {
-                 tone: "bedsGone" === Sb ? "Red" : "Cyan"
-               },
-               iconItem: (0, gb.w)(Sb),
-               title: (0, gb.h)(Vb, Sb),
-               sub: Vb(`${gb.f}phaseReached_${Sb}`)
-             })
-           }
-         ab.current = Qb
-       }));
- ... (45 more removed lines; see GitHub link above)
+         if (!this.shownPet) return;
+         const RP = (0, DP.h)(this.petName),
+           {
+             scale: AP
+           } = this;
+         if (this.petIsolated) return void this.writeIsolatedPose(this.shownPet, RP);
+         const [fP, sP, SP] = RP.followOffset, {
+           node: GP
+         } = this.shownPet;
+         GP.position.set(fP * AP, (sP + (0, TP.h)(RP, PP) - 1) * AP, SP * AP), GP.rotation.y = RP.yawOffset, GP.rg.BRP(RP.scale * AP), null !== (JP = RP.clips) && void 0 !== JP && JP.fly && this.shownPet.play(RP.clips.fly, PP)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L1120-L1601` → after: `L325-L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L325-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/190.js#L325-L326) · [Before (L1120-L1601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/190.js#L1120-L1601)

```diff
-     }
- 
-     function NL(bb) {
-       var Lb, Qb;
-       return new Map((null !== (Lb = null === (Qb = bb.wire) || void 0 === Qb ? void 0 : Qb[6]) && void 0 !== Lb ? Lb : []).map(((Lb, Qb) => {
-         let [Yb] = Lb;
-         return [Yb, bb.scheduleAt[Qb]]
-       })))
-     }
- 
-     function sL(bb) {
-       let {
-         store: Lb
-       } = bb;
-       const Qb = (0, Pb.h)(Lb, "hud"),
-         Vb = (0, sb.p)(),
- ... (466 more removed lines; see GitHub link above)
+       isolatePet() {
+         this.petIsolated = !0
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L1603-L1627` → after: `L328-L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L328-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/190.js#L328-L340) · [Before (L1603-L1627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/190.js#L1603-L1627)

```diff
-   },
-   36867: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       C: () => Ab,
-       E: () => ib,
-       d: () => Hb,
-       f: () => Vb,
-       g: () => rb,
-       h: () => Fb,
-       k: () => mb,
-       l: () => Sb,
-       n: () => Gb,
-       r: () => Tb,
-       v: () => ab,
-       w: () => wb,
-       y: () => fb
- ... (9 more removed lines; see GitHub link above)
+       writeIsolatedPose(PP, JP) {
+         var RP, AP, fP;
+         const {
+           node: sP
+         } = PP;
+         sP.position.BRP(0), sP.rotation.y = JP.yawOffset, sP.rg.BRP(1);
+         const SP = null !== (RP = null === (AP = JP.clips) || void 0 === AP ? void 0 : AP.perch) && void 0 !== RP ? RP : null === (fP = JP.clips) || void 0 === fP ? void 0 : fP.fly;
+         SP && PP.play(SP, 0);
+         const {
+           min: GP,
+           max: lP
+         } = sP.getHierarchyBoundingVectors(!0), wP = 2 * this.scale / (lP.y - GP.y);
+         sP.rg.BRP(wP), sP.position.set(-(GP.x + lP.x) / 2 * wP, -(GP.y + lP.y) / 2 * wP, -(GP.z + lP.z) / 2 * wP)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L1629-L1669` → after: `L342-L354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L342-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/190.js#L342-L354) · [Before (L1629-L1669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/190.js#L1629-L1669)

```diff
-     }
- 
-     function rb(bb) {
-       return `${(0,Yb.V)(bb)} Bed`
-     }
- 
-     function fb(bb) {
-       const Lb = /^_?(\w+) Bed$/.exec(bb);
-       return Lb ? (0, Yb.N)(Lb[1]) : null
-     }
- 
-     function mb(bb, Lb) {
-       return bb(`${Vb}team_${Lb}`)
-     }
- 
-     function Ab(bb, Lb) {
- ... (25 more removed lines; see GitHub link above)
+       petNode(PP) {
+         let JP = this.petNodes.get(PP);
+         return JP || (JP = (0, LP.g)(this.Rp, PP, void 0, {
+           keepTransforms: !0,
+           backFaceCulling: !0
+         }).then((JP => {
+           const RP = new HP.c(`pet|${PP}`, this.Rp);
+           RP.lD(!1);
+           for (const PP of JP.rootNodes) PP.parent = RP, (0, LP.n)(PP, !0);
+           return new mP(RP)
+         }), (JP => {
+           throw this.petNodes.delete(PP), console.error(`Failed to load preview pet ${PP}:`, JP), JP
+         })), this.petNodes.set(PP, JP)), JP
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L1671-L1733` → after: `L356-L358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L356-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/190.js#L356-L358) · [Before (L1671-L1733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/190.js#L1671-L1733)

```diff
-     }
-     const Xb = new Set(["armour", "damage", "generator"]);
- 
-     function Gb(bb, Lb, Qb) {
-       return Xb.has(Lb) ? bb(`${Vb}upgrade_${Lb}`, {
-         level: (0, Yb.R)(Qb)
-       }) : bb("alarm" === Lb && Qb >= 2 ? `${Vb}upgrade_recallAlarm` : `${Vb}upgrade_${Lb}`)
-     }
- 
-     function Tb(bb) {
-       return bb.chest ? null : Hb.map((Lb => {
-         let Qb = 0;
-         for (const Vb of bb.player) {
-           var Yb;
-           if ((null === Vb || void 0 === Vb ? void 0 : Vb.name) === Lb) Qb += null !== (Yb = Vb.amount) && void 0 !== Yb ? Yb : 1
-         }
- ... (47 more removed lines; see GitHub link above)
+       particleTexture(PP) {
+         let JP = this.particleTextures.get(PP);
+         return JP || (JP = (0, ZP.n)(this.Rp, (0, YP.g)(PP)), this.particleTextures.set(PP, JP)), JP
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L1736-L1933` → after: `L361-L402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L361-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/190.js#L361-L402) · [Before (L1736-L1933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/190.js#L1736-L1933)

```diff
-   },
-   43019: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       c: () => rb
-     });
-     var Yb = Qb(1385),
-       Vb = Qb.n(Yb),
-       Hb = Qb(40172),
-       Sb = Qb(1569);
- 
-     function rb(bb) {
-       let {
-         place: Lb,
-         hidden: Qb = !1,
-         children: Yb
-       } = bb;
- ... (182 more removed lines; see GitHub link above)
+     var XP = RP(44955),
+       oP = RP(44969),
+       NP = RP(44984);
+ 
+     function cP(PP) {
+       const JP = [],
+         RP = [],
+         AP = [],
+         fP = [],
+         sP = void 0 !== PP.width ? PP.width : void 0 !== PP.size ? PP.size : 1,
+         SP = void 0 !== PP.height ? PP.height : void 0 !== PP.size ? PP.size : 1,
+         GP = 0 === PP.sideOrientation ? 0 : PP.sideOrientation || oP.b.DEFAULTSIDE,
+         lP = sP / 2,
+         wP = SP / 2;
+       RP.push(-lP, -wP, 0), AP.push(0, 0, -1), fP.push(0, NP.d ? 1 : 0), RP.push(lP, -wP, 0), AP.push(0, 0, -1), fP.push(1, NP.d ? 1 : 0), RP.push(lP, wP, 0), AP.push(0, 0, -1), fP.push(1, NP.d ? 0 : 1), RP.push(-lP, wP, 0), AP.push(0, 0, -1), fP.push(0, NP.d ? 0 : 1), JP.push(0) … [truncated]
+       const IP = new oP.b;
+ ... (26 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L1936-L1957` → after: `L405-L419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L405-L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/190.js#L405-L419) · [Before (L1936-L1957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/190.js#L1936-L1957)

```diff
-         this.YF = bb, this.api = Lb, this.view = {
-           hidden: !1,
-           pending: null
-         }, this.unsent = !1, this.spacingTimer = null, this.cardsKey = "", this.pendingTimer = null, this.vote = bb => {
-           this.unsent = !0, this.set({
-             hidden: !0,
-             pending: bb
-           }), this.flush()
-         }, this.addMap = (bb, Lb) => {
-           this.api.sendMessageToServer(Yb.c, {
-             lobbyMapKey: bb,
-             shownPrice: Lb
-           })
-         }, this.showAddMap = bb => {
-           this.api.sendMessageToServer(Yb.g, {
-             shown: bb
- ... (6 more removed lines; see GitHub link above)
+         this.scale = JP, this.plane = void 0, this.canvas = document.createElement("canvas"), this.texture = void 0, this.widthPx = 0, this.heightPx = 0, this.shown = null, this.stopRedrawing = null, this.texture = new qP.d("previewNametag", this.canvas, PP, !1, pP.d.BILINEAR_SAM … [truncated]
+         const RP = new zP.StandardMaterial("previewNametag", PP);
+         RP.diffuseTexture = this.texture, RP.useAlphaFromDiffuseTexture = !0, RP.emissiveColor = yP.Color3.White(), RP.disableLighting = !0, this.plane = FP("previewNametag", {
+           size: 1
+         }, PP), this.plane.material = RP, this.plane.billboardMode = eP.d.BILLBOARDMODE_ALL, this.plane.renderingGroupId = MP.b, this.plane.sp = !1, this.plane.lD(!1)
+       }
+       set(PP) {
+         var JP;
+         if (PP !== this.shown) {
+           if (this.shown = PP, null === (JP = this.stopRedrawing) || void 0 === JP || JP.call(this), this.stopRedrawing = null, null === PP || void 0 === PP || !PP.name) return this.heightPx = 0, void this.plane.lD(!1);
+           BP.l.untilLoadedFor(PP.name).then((() => {
+             this.shown === PP && (this.draw(PP), this.stopRedrawing = (0, BP.h)((() => {
+               this.draw(PP)
+             })))
+           }))
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L1960-L1961` → after: `L422-L434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L422-L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/190.js#L422-L434) · [Before (L1960-L1961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/190.js#L1960-L1961)

```diff
-       getView() {
-         return this.view
+       update(PP, JP) {
+         if (0 === this.heightPx) return;
+         const RP = -this.scale,
+           AP = CP.e + JP,
+           fP = AP * this.scale + RP,
+           sP = PP.position,
+           SP = Math.hypot(sP.x, sP.y - fP, sP.z) / this.scale,
+           GP = 2 * SP * Math.tan(PP.fov / 2) * PP.Ky().getAspectRatio(PP),
+           lP = Math.min((0, CP.h)(SP), .9 * GP / (QP.b.TEXT_PLANE_RATIO * this.widthPx)),
+           wP = lP * QP.b.TEXT_PLANE_RATIO * this.heightPx;
+         this.plane.position.set(0, RP + (AP + .5 * wP - .05) * this.scale, 0);
+         const IP = lP * QP.b.TEXT_PLANE_RATIO * this.scale;
+         this.plane.rg.set(IP * this.widthPx, IP * this.heightPx, 1)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L1963-L1975` → after: `L436-L445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L436-L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/190.js#L436-L445) · [Before (L1963-L1975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/190.js#L1963-L1975)

```diff
-       onCards(bb) {
-         const Lb = bb.map((bb => bb[0])).join("\n");
-         if (Lb !== this.cardsKey) return this.cardsKey = Lb, this.unsent = !1, void this.set({
-           hidden: !1,
-           pending: null
-         });
-         const Qb = this.view.pending;
-         if (null === Qb) return;
-         const Yb = bb.find((bb => bb[0] === Qb));
-         (!Yb || Yb[6] && !this.unsent) && (this.unsent = !1, this.set({
-           ...this.view,
-           pending: null
-         }))
+       draw(PP) {
+         const JP = (0, dP.b)(this.canvas),
+           RP = (0, KP.c)({
+             name: PP.name,
+             ranks: PP.ranks,
+             colour: PP.nameColour,
+             mesh: !0
+           }, JP, BP.s);
+         if (null === RP) return this.heightPx = 0, void this.plane.lD(!1);
+         this.texture.scaleTo(Math.ceil(2 * RP.width), Math.ceil(2 * RP.height)), JP.scale(2, 2), RP.draw(JP), this.texture.update(), this.widthPx = RP.width, this.heightPx = RP.height, this.plane.lD(!0)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L1977-L1991` → after: `L447-L453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L447-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/190.js#L447-L453) · [Before (L1977-L1991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/190.js#L1977-L1991)

```diff
-       dispose() {
-         this.clearPendingTimer(), null !== this.spacingTimer && (clearTimeout(this.spacingTimer), this.spacingTimer = null)
-       }
-       flush() {
-         const bb = this.view.pending;
-         this.unsent && null !== bb && null === this.spacingTimer && (this.unsent = !1, this.api.sendMessageToServer(Yb.k, {
-           lobbyMapKey: bb
-         }), this.spacingTimer = setTimeout((() => {
-           this.spacingTimer = null, this.flush()
-         }), 1e3), this.clearPendingTimer(), this.pendingTimer = setTimeout((() => {
-           this.pendingTimer = null, this.unsent || this.view.pending !== bb || this.set({
-             ...this.view,
-             pending: null
-           })
-         }), Vb.d))
+     }
+     var tP = RP(151),
+       bP = RP(43223);
+     const VP = CP.e - .05;
+     class EP {
+       constructor(PP, JP, RP) {
+         this.camera = PP, this.scale = JP, this.pitch = RP, this.worn = new Map, this.fits = !1, this.nametagRise = 0, this.applied = 0
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L1993-L1994` → after: `L455-L456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L455-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/190.js#L455-L456) · [Before (L1993-L1994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/190.js#L1993-L1994)

```diff
-       clearPendingTimer() {
-         null !== this.pendingTimer && (clearTimeout(this.pendingTimer), this.pendingTimer = null)
+       get rise() {
+         return this.nametagRise
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L1996-L1997` → after: `L458-L459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L458-L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/190.js#L458-L459) · [Before (L1996-L1997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/190.js#L1996-L1997)

```diff
-       set(bb) {
-         this.view = bb, this.YF(bb)
+       wear(PP, JP) {
+         this.worn.set(PP, JP), this.raise()
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L1999-L2039` → after: `L461-L462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L461-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/190.js#L461-L462) · [Before (L1999-L2039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/190.js#L1999-L2039)

```diff
-     }
- 
-     function fb(bb) {
-       return new rb((bb => {
-         Hb.i.YF(Sb, bb, !0)
-       }), bb)
-     }
-   },
-   43002: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       d: () => mL
-     });
-     var Yb = Qb(73),
-       Vb = Qb(1385),
-       Hb = Qb.n(Vb),
-       Sb = Qb(42960),
- ... (25 more removed lines; see GitHub link above)
+       setFits(PP) {
+         this.fits = PP, this.raise()
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L2041-L2105` → after: `L464-L471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L464-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/190.js#L464-L471) · [Before (L2041-L2105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/190.js#L2041-L2105)

```diff
-     };
-     new RegExp("^[A-Za-z0-9_-]{1,64}$");
- 
-     function Kb(bb) {
-       var Lb;
-       let Qb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : eb;
-       return null !== (Lb = (0, Jb.b)(Qb, bb)) && void 0 !== Lb ? Lb : null
-     }
-     var pb = Qb(42085),
-       Mb = Qb(4221);
-     var ob = Qb(3785),
-       jb = Qb(2415),
-       Ib = Qb(1642),
-       Eb = Qb(1529),
-       Ob = Qb(1569);
-     const Bb = 1e4,
- ... (49 more removed lines; see GitHub link above)
+       orbit(PP) {
+         this.raiseTo(0), PP(), this.raise()
+       }
+       raise() {
+         let PP = 0;
+         for (const [RP, AP] of this.worn) {
+           var JP;
+           PP = Math.max(PP, null !== (JP = (0, tP.b)(bP.e[RP], AP)) && void 0 !== JP ? JP : 0)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L2109-L2270` → after: `L482-L501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L482-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/190.js#L482-L501) · [Before (L2109-L2270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/190.js#L2109-L2270)

```diff
- 
-     function qb(bb) {
-       let {
-         name: Lb,
-         src: Qb
-       } = bb;
-       const {
-         t: Yb
-       } = (0, xb.F)();
-       return (0, Ob.jsxs)("div", {
-         className: "MapAddConfirmCard",
-         children: [(0, Ob.jsx)("img", {
-           alt: "",
-           src: Qb
-         }), (0, Ob.jsx)("div", {
-           className: "MapAddConfirmName",
- ... (146 more removed lines; see GitHub link above)
+     var uP = RP(42393),
+       PJ = RP(41699);
+     const JJ = (0, PJ.j)(PJ.b, uP.o);
+     class RJ {
+       constructor(PP, JP) {
+         this.animator = PP, this.attachments = JP, this.walk = null, this.cycle = 0, this.shown = !1
+       }
+       set(PP) {
+         PP !== this.walk && (this.release(), this.walk = PP, this.cycle = 0)
+       }
+       write(PP) {
+         const {
+           walk: JP,
+           animator: RP
+         } = this;
+         null !== JP && (RP.isAnimationPlaying(lP.i.Emote) ? this.release() : (this.cycle = (this.cycle + PP * JJ) % 1, JP.bodyPose(RP).apply(RP, JP.clipTime(this.cycle), 1, !0), this.attachments.writeWalk(JP, this.cycle, 1), this.shown = !0))
+ ... (4 more added lines; see GitHub link above)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L2272-L2359` → after: `L503-L530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L503-L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/190.js#L503-L530) · [Before (L2272-L2359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/190.js#L2272-L2359)

```diff
- 
-     function mL(bb) {
-       var Lb, Qb, Vb, wb, Xb;
-       let {
-         maps: ab,
-         myVoteWeight: sb,
-         votes: Jb,
-         imageDir: eb,
-         mutationLabel: pb,
-         className: Mb,
-         mapAdd: ob
-       } = bb;
-       const {
-         t: jb
-       } = (0, xb.F)(), Eb = sb > 1, Bb = (0, Ab.i)(), qb = !Eb && Bb, [ub, Wb] = (0, Yb.useState)(null), Db = (0, ib.h)(Pb.c, Jb.getView()), {
-         isTouchScreen: rL,
- ... (72 more removed lines; see GitHub link above)
+     var AJ = RP(42072),
+       fJ = RP(41050),
+       sJ = (RP(45641), RP(45029), RP(45644), RP(37190)),
+       SJ = RP(39479),
+       GJ = RP(45705);
+     let lJ, wJ, IJ, gJ, jJ, vJ, yJ, zJ, pJ, xJ, LJ, HJ, ZJ, nJ;
+     const DJ = 8.33,
+       TJ = document.createElement("canvas");
+     async function hJ() {
+       await new Promise((PP => {
+         setTimeout((() => {
+           PP()
+         }), 100)
+       }))
+     }
+     TJ.classList.add("CharCustomisationPreviewCanvas");
+ ... (12 more added lines; see GitHub link above)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L2362-L2471` → after: `L533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/190.js#L533) · [Before (L2362-L2471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/190.js#L2362-L2471)

```diff
-       }), [sL, Jb]);
-       const xL = qb && !wL;
-       (0, Yb.useEffect)((() => {
-         xL && (0, Fb.f)()
-       }), [xL]);
-       const zL = null !== (Lb = null !== (Qb = Db.pending) && void 0 !== Qb ? Qb : null === (Vb = ab.find((bb => bb[6]))) || void 0 === Vb ? void 0 : Vb[0]) && void 0 !== Lb ? Lb : null,
-         PL = null !== (wb = null === (Xb = ab.find((bb => bb[0] === zL))) || void 0 === Xb ? void 0 : Xb[1]) && void 0 !== wb ? wb : null;
-       return wL ? null : Db.hidden ? (0, Ob.jsx)(rb.e, {
-         children: (0, Ob.jsxs)("button", {
-           type: "button",
-           className: "MapVoteChip",
-           "data-over-keys": "",
-           ...(0, zb.f)((() => {
-             Jb.setHidden(!1)
-           }), "pointerup"),
-           children: [(0, Ob.jsx)("span", {
- ... (94 more removed lines; see GitHub link above)
+       "walk" !== PP ? "pet" === PP ? aJ.pet = xJ.setPet(JP) : "aura" === PP ? aJ.aura = xJ.setAura(JP) : aJ[PP] = pJ.update(PP, JP) : nJ.set((0, AJ.b)(JP))
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L2474-L2507` → after: `L536-L549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L536-L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/190.js#L536-L549) · [Before (L2474-L2507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/190.js#L2474-L2507)

```diff
-     function AL(bb) {
-       let {
-         map: Lb,
-         chance: Qb,
-         mine: Vb,
-         onVote: Sb,
-         showHeads: rb,
-         imageDir: mb,
-         mutationLabel: Ab,
-         addShown: Fb
-       } = bb;
-       const {
-         t: Xb
-       } = (0, xb.F)(), [Gb, Tb, kb, , ib, , , ab, lb, Nb] = Lb, [sb, Pb] = (0, Yb.useState)(!1);
-       return (0, Ob.jsxs)("button", {
-         type: "button",
- ... (18 more removed lines; see GitHub link above)
+     function iJ(PP, JP) {
+       const [RP, AP] = (0, SJ.f)(PP, JP, window.devicePixelRatio);
+       lJ.setSize(Math.max(RP, Math.floor(PP)), Math.max(AP, Math.floor(JP)))
+     }
+     let WJ = 0;
+     class mJ {
+       constructor(PP, JP) {
+         var RP;
+         this.framing = JP, this.ready = ZJ, this.dev = {
+           canvas: () => TJ,
+           captureFrame: PP => (0, GJ.b)((() => this.closed ? null : TJ), (PP => {
+             const JP = IJ.onAfterRenderObservable.addOnce(PP);
+             return () => {
+               IJ.onAfterRenderObservable.remove(JP)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L2509-L2541` → after: `L551-L560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L551-L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/190.js#L551-L560) · [Before (L2509-L2541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/190.js#L2509-L2541)

```diff
-           }), ib && (0, Ob.jsx)("span", {
-             className: "MapVoteCardNew",
-             children: Xb("clientGameLobby:new")
-           }), Nb && Fb && (0, Ob.jsx)(Db, {
-             addedBy: Nb
-           }), null !== Ab && (0, Ob.jsx)("span", {
-             className: "MapVoteCardMutation",
-             children: Ab
-           }), !Vb && (0, Ob.jsx)("span", {
-             className: "MapVoteCardVoteLabel",
-             children: Xb("clientGameLobby:vote")
-           }), Vb && (0, Ob.jsx)("span", {
-             className: "MapVoteCardCheck",
-             children: (0, Ob.jsx)(fb.b, {
-               name: "check"
-             })
- ... (17 more removed lines; see GitHub link above)
+           }), PP),
+           isolateHead(PP) {
+             const JP = vJ.getNodeNames(yJ);
+             for (let RP = 0; RP < JP.length; RP++) "HeadMesh" !== JP[RP] && "__root__" !== JP[RP] && "TorsoNode" !== JP[RP] && vJ.setNodeEnabled(yJ, RP, !1);
+             if (PP) {
+               const PP = vJ.getNamedNode(yJ, "HeadMesh");
+               vJ.setNodeDisableColorWrite(yJ, PP, !0, (PP => {
+                 const JP = new zP.StandardMaterial(`${PP.name}_depthOnly`, PP.YM());
+                 return JP.disableColorWrite = !0, JP
+               }))
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L2543-L2570` → after: `L562-L579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L562-L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/190.js#L562-L579) · [Before (L2543-L2570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/190.js#L2543-L2570)

```diff
-           })
-         }), (0, Ob.jsxs)("div", {
-           className: "MapVoteCardFooter",
-           children: [rb && (0, Ob.jsx)(FL, {
-             voters: ab
-           }), (0, Ob.jsx)("span", {
-             className: "MapVoteCardChance",
-             children: Xb("clientGameLobby:chance", {
-               percent: Qb
-             })
-           })]
-         })]
-       })
-     }
- 
-     function FL(bb) {
- ... (12 more removed lines; see GitHub link above)
+             vJ.setPosition(yJ, 0, -12, 0), LJ.set(null), YJ("pet", "pet_none"), YJ("aura", "aura_none"), YJ("walk", "walk_none")
+           },
+           fitOutfit: PP => {
+             HJ.setFits(PP && "player" === this.framing)
+           },
+           isolatePet() {
+             const PP = vJ.getNodeNames(yJ).length;
+             for (let JP = 0; JP < PP; JP++) vJ.setNodeEnabled(yJ, JP, !1);
+             jJ.lD(!1), YJ("aura", "aura_none"), LJ.set(null), xJ.isolatePet()
+           }
+         }, this.closed = !1, this.resetCamera(), null === (RP = LJ) || void 0 === RP || RP.set(null);
+         const AP = PP.getBoundingClientRect();
+         iJ(AP.width, AP.height), WJ++, lJ.stopRenderLoop(), lJ.runRenderLoop((() => {
+           var PP, JP, RP, AP, fP;
+           const sP = lJ.getDeltaTime();
+           null === (PP = nJ) || void 0 === PP || PP.write(sP), null === (JP = zJ) || void 0 === JP || JP.render(sP);
+ ... (2 more added lines; see GitHub link above)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L2572-L2633` → after: `L581-L629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L581-L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/190.js#L581-L629) · [Before (L2572-L2633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/190.js#L2572-L2633)

```diff
-       })
-     }
-   },
-   42968: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       f: () => wb,
-       b: () => Gb,
-       c: () => Xb
-     });
-     var Yb = Qb(1385),
-       Vb = Qb.n(Yb),
-       Hb = Qb(1729),
-       Sb = Qb(1811),
-       rb = Qb(6106),
-       fb = Qb(6928),
-       mb = Qb(3852),
- ... (46 more removed lines; see GitHub link above)
+       }
+       isReady() {
+         return !!gJ
+       }
+       setCosmetic(PP, JP) {
+         YJ(PP, JP)
+       }
+       setArmour(PP) {}
+       setParked(PP) {}
+       setStill(PP) {}
+       setNametag(PP) {
+         var JP;
+         null === (JP = LJ) || void 0 === JP || JP.set(PP)
+       }
+       playEmote(PP) {
+         if (!zJ) return;
+ ... (33 more added lines; see GitHub link above)
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L2638-L2643` → after: `L634-L637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L634-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/190.js#L634-L637) · [Before (L2638-L2643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/190.js#L2638-L2643)

```diff
-         columns: Lb,
-         teamStyle: Qb,
-         rows: Yb,
-         getRowKey: Hb,
-         renderRow: Sb,
-         className: rb
+         yaw: JP,
+         pitch: RP,
+         radius: AP,
+         target: fP
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L2645-L2657` → after: `L639-L641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L639-L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/190.js#L639-L641) · [Before (L2645-L2657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/190.js#L2645-L2657)

```diff
-       return (0, Fb.jsx)("div", {
-         className: Vb()("MatchBoardColumn", rb),
-         style: Qb,
-         children: (0, Fb.jsx)(fb.e, {
-           className: Vb()("MatchBoardTable", {
-             Team: void 0 !== Qb
-           }),
-           columns: Lb,
-           rows: Yb,
-           getRowKey: Hb,
-           renderRow: Sb
-         })
-       })
+       HJ.orbit((() => {
+         wJ.alpha = JP, wJ.beta = RP, AP && (wJ.radius = AP), fP && wJ.target.set(fP[0], fP[1], fP[2])
+       }))
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L2660-L2693` → after: `L644-L669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L644-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/190.js#L644-L669) · [Before (L2660-L2693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/190.js#L2660-L2693)

```diff
-     function Gb(bb) {
-       let {
-         playerId: Lb,
-         name: Qb,
-         mine: Yb,
-         dead: Hb,
-         values: Sb,
-         lead: rb,
-         note: fb,
-         style: mb
-       } = bb;
-       return (0, Fb.jsxs)("tr", {
-         className: Vb()({
-           Mine: Yb,
-           Dead: Hb
-         }),
- ... (18 more removed lines; see GitHub link above)
+     function rJ(PP, JP) {
+       return PP.appendChild(TJ), lJ || function() {
+         lJ = new wP.c(TJ, !0, {
+           preserveDrawingBuffer: !0
+         });
+         const PP = (0, fP.h)();
+         lJ.RGP = PP.og.engine.RGP, IJ = new IP.b(lJ), IJ.clearColor = new yP.c(0, 0, 0, 0), IJ.ambientColor = new yP.Color3(1, 1, 1), wJ = new gP.e("vx", 0, 0, 1, jP.Cy.Zero(), IJ), wJ.attachControl(TJ, !0), wJ.panningSensibility = 0, HJ = new EP(wJ, DJ, sJ.d.player.pitch), ZJ =  … [truncated]
+           gJ = JP.meshApi, jJ = JP.capeMesh, vJ = PP.og.aU, yJ = (0, AP.h)("Player", DJ, !0, !0), vJ.setPosition(yJ, 0, -DJ, 0);
+           const RP = vJ.getNamedNode(yJ, "BodyMesh");
+           vJ.attachTransformNode(jJ, yJ, RP), vJ.set(yJ, "aOpacity", 1), vJ.TE(yJ, "aOpacity", 1), pJ = new LP.c(IJ, vJ, yJ), xJ = new rP(IJ, DJ), LJ = new UP(IJ, DJ), zJ = new xP.AnimatorState, zJ.mj = PP, zJ.thinInstMgr = vJ, zJ.WU = yJ, zJ.ISP = vJ.hSP(yJ, 0), zJ.modelLifeform … [truncated]
+           const fP = jJ.yE().boundingBox;
+           jJ.position.y = ((24 - fP.maximum.y + fP.minimum.y) / 2 - 1 / 32) / DJ, jJ.position.z = -1 / DJ, jJ.rotationQuaternion = null;
+           const sP = Math.PI / 18,
+             SP = fP.maximum.y / DJ;
+           jJ.rotation.x = sP;
+           const GP = Math.cos(sP),
+ ... (10 more added lines; see GitHub link above)
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L2696` → after: `L672-L711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L672-L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/190.js#L672-L711) · [Before (L2696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/190.js#L2696)

```diff
-   43053: (bb, Lb, Qb) => {
+   45644: (PP, JP, RP) => {
+     RP.r(JP), RP.d(JP, {
+       CapeMaterialPlugin: () => ZP,
+       HueTintMaterialPlugin: () => nP,
+       LifeformMaterialPlugin: () => DP,
+       OverlayMaterialPlugin: () => TP
+     });
+     var AP = RP(45647),
+       fP = RP(41950);
+     class sP extends((0, AP.d)(fP.c)) {}(0, AP.e)(fP.c, sP);
+     var SP = RP(41207);
+     class GP extends((0, AP.d)(SP.f)) {}(0, AP.e)(SP.f, GP);
+     var lP = RP(41785);
+     class wP extends((0, AP.d)(lP.e)) {}(0, AP.e)(lP.e, wP);
+     var IP = RP(41237),
+       gP = RP(44819),
+ ... (24 more added lines; see GitHub link above)
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L2698` → after: `L713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/190.js#L713) · [Before (L2698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/190.js#L2698)

```diff
-       e: () => mb
+       d: () => sP
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L2700-L2705` → after: `L715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/190.js#L715) · [Before (L2700-L2705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/190.js#L2700-L2705)

```diff
-     var Yb = Qb(1385),
-       Vb = Qb.n(Yb),
-       Hb = Qb(1729),
-       Sb = Qb(1569);
-     const rb = 19,
-       fb = 2 * Math.PI * rb;
+     var AP = RP(1556);
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L2707-L2738` → after: `L717-L756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L717-L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/190.js#L717-L756) · [Before (L2707-L2738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/190.js#L2707-L2738)

```diff
-     function mb(bb) {
-       let {
-         secondsLeft: Lb,
-         totalSeconds: Qb,
-         done: Yb,
-         className: mb
-       } = bb;
-       const Ab = Qb > 0 ? Math.min(1, Lb / Qb) : 0;
-       return (0, Sb.jsxs)("div", {
-         className: Vb()("MatchCountdownRing", mb),
-         children: [(0, Sb.jsxs)("svg", {
-           viewBox: "0 0 44 44",
-           children: [(0, Sb.jsx)("circle", {
-             className: "MatchCountdownRingTrack",
-             cx: "22",
-             cy: "22",
- ... (16 more removed lines; see GitHub link above)
+     function fP() {
+       var PP, JP;
+       return null !== (PP = null === (JP = screen.orientation) || void 0 === JP ? void 0 : JP.type) && void 0 !== PP ? PP : innerWidth > innerHeight ? "landscape" : "portrait"
+     }
+     const sP = new class {
+       constructor() {
+         this.holding = !1, this.heldOrientation = "", this.releaseTimer = void 0, this.longHoldTimer = void 0, this.resizers = new Set, this.releaseWhenShown = () => {
+           document.hidden || (document.removeEventListener("visibilitychange", this.releaseWhenShown), this.release())
+         }
+       }
+       isHeld() {
+         return this.holding && fP() !== this.heldOrientation && (this.holding = !1), this.holding
+       }
+       hold() {
+         this.heldOrientation = fP(), this.holding = !0, clearTimeout(this.releaseTimer), document.removeEventListener("visibilitychange", this.releaseWhenShown), clearTimeout(this.longHoldTimer), this.longHoldTimer = setTimeout((() => {
+           this.holding && (0, AP.kz)(new Error("Game view size held for 60 s"))
+ ... (24 more added lines; see GitHub link above)
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L2741` → after: `L759-L777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L759-L777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/190.js#L759-L777) · [Before (L2741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/190.js#L2741)

```diff
-   43045: (bb, Lb, Qb) => {
+   45705: (PP, JP, RP) => {
+     function AP(PP, JP, RP) {
+       return new Promise((AP => {
+         const fP = setTimeout((() => {
+             sP(), AP(null)
+           }), RP),
+           sP = JP((() => {
+             clearTimeout(fP);
+             const JP = PP();
+             AP(null === JP ? null : function(PP) {
+               if (0 === PP.width || 0 === PP.height) return null;
+               const JP = document.createElement("canvas");
+               JP.width = PP.width, JP.height = PP.height;
+               const RP = JP.getContext("2d");
+               return RP ? (RP.drawImage(PP, 0, 0), JP) : null
+             }(JP))
+ ... (3 more added lines; see GitHub link above)
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L2745-L2748` → after: `L787-L788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L787-L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/190.js#L787-L788) · [Before (L2745-L2748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/190.js#L2745-L2748)

```diff
-     var Yb = Qb(1729),
-       Vb = Qb(43053),
-       Hb = Qb(42974),
-       Sb = Qb(1569);
+     const AP = 4e5,
+       fP = 2;
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L2750-L2787` → after: `L790-L793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L790-L793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/190.js#L790-L793) · [Before (L2750-L2787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/190.js#L2750-L2787)

```diff
-     function rb(bb) {
-       let {
-         killerId: Lb,
-         eyebrow: Qb,
-         title: rb,
-         detail: fb,
-         state: mb
-       } = bb;
-       return (0, Sb.jsxs)("div", {
-         className: "MatchDeathKiller",
-         children: [null !== Lb && (0, Sb.jsx)("div", {
-           className: "MatchDeathHead",
-           children: (0, Sb.jsx)(Hb.e, {
-             playerId: Lb
-           })
-         }), null === Lb && (0, Sb.jsx)("div", {
- ... (22 more removed lines; see GitHub link above)
+     function sP(PP, JP, RP) {
+       let [sP, SP] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [PP, JP], GP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : AP, lP = Math.min(Number.isFinite(RP) && RP > 0 ? RP : 1, fP);
+       const wP = Math.max(0, sP, PP) * Math.max(0, SP, JP) * lP * lP;
+       return wP > GP && (lP *= Math.sqrt(GP / wP)), [Math.max(1, Math.floor(Math.max(0, PP) * lP)), Math.max(1, Math.floor(Math.max(0, JP) * lP))]
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L2790` → after: `L796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/190.js#L796) · [Before (L2790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/190.js#L2790)

```diff
-   42974: (bb, Lb, Qb) => {
+   11227: (PP, JP, RP) => {
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L2792` → after: `L798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/190.js#L798) · [Before (L2792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/190.js#L2792)

```diff
-       e: () => Fb,
+       b: () => fP,
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L2794-L2797` → after: `L800-L801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L800-L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/190.js#L800-L801) · [Before (L2794-L2797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/190.js#L2794-L2797)

```diff
-       i: () => Gb,
-       l: () => wb,
-       p: () => Xb,
-       q: () => Ab
+       g: () => GP,
+       k: () => lP
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L2799-L2825` → after: `L803-L805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L803-L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/190.js#L803-L805) · [Before (L2799-L2825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/190.js#L2799-L2825)

```diff
-     var Yb = Qb(73),
-       Vb = Qb(1385),
-       Hb = Qb.n(Vb),
-       Sb = Qb(2476),
-       rb = Qb(3772),
-       fb = Qb(1529),
-       mb = Qb(1569);
- 
-     function Ab() {
-       const bb = (0, Sb.g)("hiddenPlayerNames");
-       return (0, Yb.useCallback)((Lb => "" === Lb ? "" : (0, fb.g)(Lb, bb)), [bb])
-     }
- 
-     function Fb(bb) {
-       var Lb;
-       let {
- ... (11 more removed lines; see GitHub link above)
+     var AP = RP(23);
+     const fP = "touchSprintChanged";
+     let sP = !0;
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L2828` → after: `L808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/190.js#L808) · [Before (L2828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/190.js#L2828)

```diff
-       return (0, Sb.f)("connectedGame", (bb => bb.replay))
+       return sP
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L2832-L2849` → after: `L812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/190.js#L812) · [Before (L2832-L2849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/190.js#L2832-L2849)

```diff
-       let {
-         icon: Lb,
-         value: Qb,
-         label: Yb,
-         gold: Vb = !1
-       } = bb;
-       return (0, mb.jsxs)("div", {
-         className: "MatchStat",
-         children: [(0, mb.jsxs)("b", {
-           className: Hb()("FullyFancyText", {
-             Gold: Vb
-           }),
-           children: [Lb, Qb]
-         }), (0, mb.jsx)("span", {
-           className: "SmallTextBold",
-           children: Yb
- ... (2 more removed lines; see GitHub link above)
+       PP !== sP && (sP = PP, AP.m.lg(fP, PP))
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L2852-L2859` → after: `L815-L816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L815-L816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/190.js#L815-L816) · [Before (L2852-L2859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/190.js#L2852-L2859)

```diff
-     function Tb(bb) {
-       let {
-         children: Lb
-       } = bb;
-       return (0, mb.jsx)("div", {
-         className: "MatchResultsTitle FullyFancyText",
-         children: Lb
-       })
+     function lP(PP, JP) {
+       return null !== PP && null !== JP && PP > JP
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L2862` → after: `L819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/190.js#L819) · [Before (L2862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/190.js#L2862)

```diff
-   43038: (bb, Lb, Qb) => {
+   45647: (PP, JP, RP) => {
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L2864` → after: `L821-L823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L821-L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/190.js#L821-L823) · [Before (L2864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/190.js#L2864)

```diff
-       c: () => Hb
+       b: () => KP,
+       d: () => HP,
+       e: () => bP
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L2866-L2867` → after: `L825-L847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L825-L847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/190.js#L825-L847) · [Before (L2866-L2867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/190.js#L2866-L2867)

```diff
-     var Yb = Qb(73),
-       Vb = Qb(3852);
+     var AP = RP(44819),
+       fP = RP(45650),
+       sP = RP(45692),
+       SP = RP(45655),
+       GP = RP(41761),
+       lP = RP(41763),
+       wP = RP(41769),
+       IP = RP(41773),
+       gP = RP(41183),
+       jP = RP(41137),
+       vP = RP(41139),
+       yP = RP(45657),
+       zP = RP(41113),
+       pP = RP(41131),
+       xP = RP(41104);
+ 
+ ... (7 more added lines; see GitHub link above)
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L2870-L2874` → after: `L850-L873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L850-L873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/190.js#L850-L873) · [Before (L2870-L2874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/190.js#L2870-L2874)

```diff
-       (0, Yb.useEffect)((() => {
-         if (!bb) return;
-         const Lb = (0, Vb.G)(Vb.B);
-         return () => {
-           Lb(), (0, Vb.m)()
+       const JP = class extends yP.b {
+           constructor(JP, RP) {
+             const AP = (0, pP.eb)(JP),
+               fP = AP && (0, pP.z)(AP, PP.name);
+             for (var sP = arguments.length, SP = new Array(sP > 2 ? sP - 2 : 0), GP = 2; GP < sP; GP++) SP[GP - 2] = arguments[GP];
+             super(JP, PP.name, PP.priority, fP ? fP.defines : PP.defines(...SP), !1), this.featureState = void 0, this.featureState = RP, this._pluginManager._addPlugin(this), this._enable(!0), (0, pP.A)(this._material, PP, this.featureState, this._pluginDefineNames)
+           }
+           getClassName() {
+             return PP.className
+           }
+           isCompatible(PP) {
+             return PP === xP.d.GLSL || PP === xP.d.WGSL
+           }
+         },
+         RP = (0, zP.g)(PP);
+       for (const [AP, fP] of Object.entries(zP.e)) {
+ ... (8 more added lines; see GitHub link above)
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L2876` → after: `L875-L876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L875-L876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/190.js#L875-L876) · [Before (L2876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/190.js#L2876)

```diff
-       }), [bb])
+       }
+       return JP
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L2878-L2885` → after: `L878-L881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L878-L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/190.js#L878-L881) · [Before (L2878-L2885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/190.js#L2878-L2885)

```diff
-   },
-   43034: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       b: () => Hb,
-       e: () => Sb
-     });
-     var Yb = Qb(73);
-     const Vb = 3e3;
+     class ZP extends(HP(GP.e)) {}
+     var nP = RP(44379),
+       DP = RP(45666),
+       TP = RP(45669);
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L2887-L2888` → after: `L883-L985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L883-L985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/190.js#L883-L985) · [Before (L2887-L2888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/190.js#L2887-L2888)

```diff
-     function Hb(bb, Lb) {
-       return bb >= Lb - Vb
+     function hP(PP, JP, RP) {
+       return (0, TP.g)(RP, JP.urls, (() => async function(PP, JP, RP) {
+         const {
+           width: AP
+         } = PP[0].getSize(), fP = PP.map(((PP, RP) => {
+           var fP;
+           const sP = Math.round(PP.getSize().height / AP),
+             SP = null === JP || void 0 === JP ? void 0 : JP[RP];
+           return {
+             pixels: SP && SP.byteLength === AP * AP * sP * 4 ? SP : null !== (fP = aP.get(PP.getInternalTexture())) && void 0 !== fP ? fP : PP._readPixelsSync(),
+             layers: sP
+           }
+         })), sP = Math.min(RP.Ky().getCaps().texture2DArrayMaxLayerCount, 256), GP = (0, TP.e)(fP, AP, sP).map((PP => {
+           let {
+             pixels: JP,
+             layers: fP
+ ... (87 more added lines; see GitHub link above)
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L2892-L2905` → after: `L989-L997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L989-L997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/190.js#L989-L997) · [Before (L2892-L2905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/190.js#L2892-L2905)

```diff
-       var Qb;
-       const Vb = (0, Yb.useRef)(performance.now()),
-         Sb = (0, Yb.useRef)(Lb);
-       !Lb && Sb.current && (Vb.current = performance.now()), Sb.current = Lb;
-       const rb = (0, Yb.useRef)(null);
-       return bb && Hb(bb.at, Vb.current) && (rb.current = {
-         diedAt: Vb.current,
-         wire: bb.wire
-       }), (null === (Qb = rb.current) || void 0 === Qb ? void 0 : Qb.diedAt) === Vb.current ? rb.current.wire : null
-     }
-   },
-   43010: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       b: () => fb
+       if (!(JP instanceof AP.StandardMaterial) || JP.specularTexture) return;
+       const {
+         r: RP,
+         g: fP,
+         b: sP
+       } = JP.specularColor;
+       0 === RP && 0 === fP && 0 === sP && (PP.SPECULARTERM = !1)
+     }(0, IP.f)({
+       disableUnusedSpecularTerm: KP
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L2907-L2911` → after: `L999-L1037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L999-L1037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/190.js#L999-L1037) · [Before (L2907-L2911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/190.js#L2907-L2911)

```diff
-     var Yb = Qb(73),
-       Vb = Qb(37009),
-       Hb = Qb(2169);
-     const Sb = "--clientGameKillfeedOffset",
-       rb = .3;
+     var BP = RP(41148),
+       QP = RP(41407);
+     const CP = new RegExp(`^#define ${wP.e}\\s*$`, "m");
+     class MP extends(HP(wP.h)) {
+       constructor(PP, JP) {
+         super(PP, JP), this.Yy = !1, JP.ditherOnlyWhileFading && (QP.d.add(PP), this.prewarmDitherTwins(PP))
+       }
+       prewarmDitherTwins(PP) {
+         const JP = new WeakSet;
+         PP.onEffectCreatedObservable.add((RP => {
+           let {
+             effect: AP,
+             subMesh: fP
+           } = RP;
+           if (this.featureState.prewarmingDither || JP.has(AP)) return;
+           JP.add(AP);
+ ... (23 more added lines; see GitHub link above)
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L2914-L2932` → after: `L1040-L1068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR1040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L1040-L1068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/190.js#L1040-L1068) · [Before (L2914-L2932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/190.js#L2914-L2932)

```diff
-       (0, Yb.useLayoutEffect)((() => {
-         if (!bb || null === Lb) return;
-         let Qb = null;
-         const Yb = bb => {
-             Qb = bb, null === bb ? document.body.style.removeProperty(Sb) : document.body.style.setProperty(Sb, `${bb}px`)
-           },
-           fb = () => {
-             var Lb;
-             const Sb = document.querySelector(".InGameUi .Killfeed");
-             if (!Sb) return void Yb(null);
-             const fb = rb * (0, Hb.getRemInPx)(),
-               mb = Sb.getBoundingClientRect().top - (null !== (Lb = Qb) && void 0 !== Lb ? Lb : fb);
-             Yb(Math.max(Math.ceil(fb), Math.ceil(bb.getBoundingClientRect().bottom + Vb.d - mb)))
-           },
-           mb = new ResizeObserver(fb);
-         mb.observe(bb);
- ... (3 more removed lines; see GitHub link above)
+       tP.set(PP, JP)
+     }
+     bP(GP.e, ZP), bP(lP.h, iP), bP(wP.h, MP), bP(IP.g, dP), bP(gP.e, UP), (0, jP.b)({
+       create: (PP, JP) => {
+         const RP = new AP.StandardMaterial(PP.name, JP);
+         return (0, BP.p)(PP, RP), RP.detailMap._pluginDefineNames
+       },
+       write: (PP, JP, RP) => {
+         (0, BP.Q)(PP.mirror, JP, RP)
+       },
+       addFeature: (PP, JP, RP) => {
+         const AP = tP.get(JP.feature);
+         if (!AP) throw new Error(`${JP.feature.name} has no plugin class (registerPluginClass)`);
+         new AP(PP.mirror, JP.state, ...RP)
+       },
+       texture: (PP, JP, RP) => {
+ ... (13 more added lines; see GitHub link above)
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L2934-L2935` → after: `L1070-L1126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR1070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L1070-L1126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/190.js#L1070-L1126) · [Before (L2934-L2935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/190.js#L2934-L2935)

```diff
-       }), [bb, Lb])
-     }
+         const IP = {},
+           gP = new Promise(((PP, JP) => {
+             IP.onLoad = PP, IP.onError = (PP, RP) => {
+               JP(new Error(`${lP.context}: ${(null===RP||void 0===RP?void 0:RP.message)||PP||"Failed to load texture"}`))
+             }
+           })),
+           {
+             mimeType: jP,
+             bytes: yP,
+             label: zP
+           } = lP,
+           pP = {
+             noMipmap: fP,
+             invertY: !1,
+             samplingMode: GP,
+             ...IP,
+ ... (41 more added lines; see GitHub link above)
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L2937` → after: `L1128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR1128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L1128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/190.js#L1128) · [Before (L2937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/190.js#L2937)

```diff
-   43028: (bb, Lb, Qb) => {
+   45689: (PP, JP, RP) => {
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L2939` → after: `L1130-L1132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR1130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L1130-L1132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/190.js#L1130-L1132) · [Before (L2939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/190.js#L2939)

```diff
-       b: () => Vb
+       d: () => IP,
+       f: () => gP,
+       j: () => jP
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L2941` → after: `L1134-L1234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR1134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L1134-L1234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/190.js#L1134-L1234) · [Before (L2941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/190.js#L2941)

```diff
-     var Yb = Qb(73);
+     var AP = RP(45675),
+       fP = RP(44616),
+       sP = RP(44857),
+       SP = RP(44972),
+       GP = RP(45680),
+       lP = RP(44969),
+       wP = RP(41282);
+     class IP extends SP.c {
+       constructor() {
+         super(...arguments), this.model = null, this.onGeometryUpdated = (PP, JP) => {
+           this.releaseUnlessInstanced(JP)
+         }, this.onLinked = null
+       }
+       link(PP) {
+         var JP;
+         (0, wP.q)(PP), this.model = PP, null === (JP = this.onLinked) || void 0 === JP || JP.call(this, PP)
+ ... (85 more added lines; see GitHub link above)
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L2943-L2950` → after: `L1236-L1251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR1236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L1236-L1251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/190.js#L1236-L1251) · [Before (L2943-L2950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/190.js#L2943-L2950)

```diff
-     function Vb(bb) {
-       const [Lb, Qb] = (0, Yb.useReducer)((bb => bb + 1), 0);
-       (0, Yb.useEffect)((() => {
-         const Lb = bb - performance.now();
-         if (0 === bb || Lb <= 0) return;
-         const Yb = window.setTimeout(Qb, Math.ceil(Lb));
-         return () => {
-           window.clearTimeout(Yb)
+     function gP(PP, JP, RP) {
+       let AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new GP.d(PP, RP);
+       const fP = (0, wP.n)(JP),
+         {
+           positions: sP,
+           normals: gP,
+           uvs: jP,
+           indices: vP,
+           named: yP = {}
+         } = JP,
+         zP = new lP.b;
+       zP.positions = sP, zP.normals = null !== gP && void 0 !== gP ? gP : null, zP.uvs = null !== jP && void 0 !== jP ? jP : null, zP.indices = vP;
+       const pP = new IP(SP.c.RandomId(), RP, zP, !1, AP);
+       for (const {
+           kind: SP,
+           components: GP
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L2952` → after: `L1253-L1271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR1253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L1253-L1271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/190.js#L1253-L1271) · [Before (L2952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/190.js#L2952)

```diff
-       }), [bb, Lb])
+         of fP.vertexAttributes) SP in yP && AP.setVerticesData(SP, yP[SP], !1, GP);
+       return pP.link(fP), AP
+     }
+ 
+     function jP(PP, JP, RP) {
+       let AP = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+       const fP = new GP.d(PP, RP),
+         {
+           positions: sP,
+           normals: SP,
+           uvs: wP,
+           indices: IP
+         } = JP;
+       return Object.assign(new lP.b, {
+         positions: sP,
+         normals: SP,
+ ... (3 more added lines; see GitHub link above)
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L2955` → after: `L1274-L1298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR1274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L1274-L1298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/190.js#L1274-L1298) · [Before (L2955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/190.js#L2955)

```diff
-   42960: (bb, Lb, Qb) => {
+   45669: (PP, JP, RP) => {
+     function AP(PP, JP, RP) {
+       const AP = JP * JP * 4,
+         fP = PP[0].layers,
+         sP = fP * (PP.length - 1) + PP[PP.length - 1].layers,
+         SP = new Uint8Array(sP * AP);
+       PP.forEach(((JP, RP) => {
+         const sP = RP + 1 < PP.length ? Math.min(JP.layers, fP) : JP.layers;
+         SP.set(new Uint8Array(JP.pixels.buffer, JP.pixels.byteOffset, sP * AP), RP * fP * AP)
+       }));
+       const GP = Math.max(1, Math.min(sP, RP || sP));
+       if (GP === sP) return [{
+         pixels: SP,
+         layers: sP
+       }];
+       const lP = [];
+ ... (9 more added lines; see GitHub link above)
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L2957-L2961` → after: `L1300-L1301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR1300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L1300-L1301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/190.js#L1300-L1301) · [Before (L2957-L2961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/190.js#L2957-L2961)

```diff
-       b: () => rb,
-       c: () => Hb,
-       g: () => Sb,
-       k: () => Yb,
-       n: () => Vb
+       e: () => AP,
+       g: () => sP
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L2963` → after: `L1303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR1303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L1303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/190.js#L1303) · [Before (L2963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/190.js#L2963)

```diff
-     const Yb = "lobbyMapVote";
+     const fP = new WeakMap;
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L2965-L2967` → after: `L1305-L1319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR1305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L1305-L1319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/190.js#L1305-L1319) · [Before (L2965-L2967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/190.js#L2965-L2967)

```diff
-     function Vb(bb, Lb) {
-       const Qb = bb.reduce(((bb, Lb) => bb + Lb[5]), 0);
-       return 0 === Qb ? 0 === bb.length ? 0 : Math.round(100 / bb.length) : Math.round(bb[Lb][5] / Qb * 100)
+     function sP(PP, JP, RP) {
+       var AP, sP;
+       const SP = null !== (AP = fP.get(PP)) && void 0 !== AP ? AP : new Map;
+       fP.set(PP, SP);
+       const GP = null !== (sP = SP.get(JP[0])) && void 0 !== sP ? sP : [];
+       SP.set(JP[0], GP);
+       const lP = GP.find((PP => PP.urls.length === JP.length && PP.urls.every(((PP, RP) => PP === JP[RP]))));
+       if (lP) return lP.built;
+       const wP = {
+         urls: [...JP],
+         built: RP()
+       };
+       return GP.push(wP), wP.built.catch((() => {
+         GP.splice(GP.indexOf(wP), 1)
+       })), wP.built
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/191.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/191.js` (58 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff)

#### 1. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/191.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/191.js#L4)

```diff
-   45215: (bb, Lb, Qb) => {
+   37115: (PP, JP, RP) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L6-L10` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/191.js#L6) · [Before (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/191.js#L6-L10)

```diff
-       b: () => kb,
-       e: () => wb,
-       i: () => Gb,
-       m: () => Xb,
-       p: () => Tb
+       d: () => gP
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L12-L30` → after: `L8-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/191.js#L8-L14) · [Before (L12-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/191.js#L12-L30)

```diff
-     var Yb = Qb(424),
-       Vb = Qb(2891),
-       Hb = Qb(134),
-       Sb = Qb(40620),
-       rb = Qb(40850),
-       fb = Qb(40710),
-       mb = Qb(41086);
-     class Ab {
-       constructor(bb, Lb) {
-         this.pose = bb, this.nodes = void 0, this.nodes = bb.boneNames.map((bb => Lb.get(bb)))
-       }
-       get lengthSeconds() {
-         return this.pose.clip.lengthSeconds
-       }
-       write(bb) {
-         let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
- ... (3 more removed lines; see GitHub link above)
+     var AP = RP(1337),
+       fP = RP.n(AP),
+       sP = RP(1826),
+       SP = RP(1817),
+       GP = RP(2563),
+       lP = RP(2359),
+       wP = RP(1536);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L33-L47` → after: `L17-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L17-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/191.js#L17-L22) · [Before (L33-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/191.js#L33-L47)

```diff
-       bb.unfreezeWorldMatrix();
-       for (const Lb of bb.getChildren()) Fb(Lb)
-     }
-     async function wb(bb, Lb, Qb, Yb) {
-       let {
-         keepTransforms: Vb,
-         backFaceCulling: Hb
-       } = Yb;
-       const Sb = await (0, fb.k)(Lb, bb),
-         rb = (0, fb.e)(null !== Qb && void 0 !== Qb ? Qb : Lb, bb, void 0, Hb);
-       (0, fb.l)(Sb, rb, {
-         keepTransforms: Vb,
-         backFaceCulling: Hb,
-         onProcessedMesh: Lb => {
-           bb.Mrb(Lb, !1), Lb.isVisible = !1
+       return Array.isArray(PP) ? PP.map((PP => "object" === typeof PP && "style" in PP && PP.style ? {
+         ...PP,
+         style: {
+           ...PP.style,
+           colour: void 0,
+           color: void 0
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L49-L55` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/191.js#L24) · [Before (L49-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/191.js#L49-L55)

```diff
-       });
-       for (const fb of Sb.rootNodes) Fb(fb);
-       return Sb
-     }
- 
-     function Xb(bb, Lb) {
-       for (const Qb of [bb, ...bb.getChildMeshes()]) "isVisible" in Qb && (Qb.isVisible = Lb)
+       } : PP)) : PP
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L59-L61` → after: `L28-L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L28-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/191.js#L28-L81) · [Before (L59-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/191.js#L59-L61)

```diff
-       const Lb = new Map;
-       for (const Qb of bb.getNodes()) Lb.set(Qb.name, Qb);
-       return Lb
+       var JP, RP;
+       let {
+         title: AP,
+         buttonText: gP,
+         onClick: jP,
+         analyticsClick: vP,
+         touchPressOn: yP,
+         compact: zP = !1
+       } = PP;
+       return (0, wP.jsxs)("div", {
+         className: fP()("ShopHyperOffer", {
+           Compact: zP
+         }),
+         "data-pad-focusable": !0,
+         ...(0, sP.getAnalyticsClickAttributes)(vP),
+         ...yP ? (0, SP.f)(jP, yP) : {
+ ... (38 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L64-L65` → after: `L90-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L90-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/191.js#L90-L92) · [Before (L64-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/191.js#L64-L65)

```diff
-     function Tb(bb, Lb, Qb, Yb) {
-       Xb(bb, !0), (0, fb.t)(bb, Lb.overlayColour), Qb.attachTransformNode(bb, Yb, Qb.getNamedNode(Yb, Lb.destNode))
+     function fP(PP, JP) {
+       const RP = performance.now() + PP;
+       return 0 !== JP && Math.abs(RP - JP) < AP ? JP : RP
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L68-L91` → after: `L103-L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L103-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/191.js#L103-L104) · [Before (L68-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/191.js#L68-L91)

```diff
-       constructor(bb, Lb, Qb) {
-         this.hT = bb, this.thinInstMgr = Lb, this.p_ = Qb, this.modelCache = {}, this.attachmentsByType = {}, this.shownBones = [], this.cosmeticNames = {}
-       }
-       loadModel(bb) {
-         const {
-           modelGlb: Lb,
-           texture: Qb,
-           animation: Yb
-         } = bb, Vb = (0, fb.h)(Lb, Qb);
-         return Vb in this.modelCache || (this.modelCache[Vb] = (async () => {
-           try {
-             const Vb = Gb(await wb(this.hT, Lb, Qb, (0, rb.e)(bb))),
-               Hb = void 0 === Yb ? null : (0, mb.i)(Yb, (bb => {
-                 const Lb = Vb.get(bb);
-                 return Lb ? (0, mb.h)(Lb) : null
-               }));
- ... (8 more removed lines; see GitHub link above)
+       constructor(PP, JP) {
+         this.sliceEvent = PP, this.slices = JP, this.seq = 0
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L93-L134` → after: `L106-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L106-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/191.js#L106-L107) · [Before (L93-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/191.js#L93-L134)

```diff
-       async update(bb, Lb) {
-         var Qb;
-         const {
-           thinInstMgr: Hb,
-           p_: Sb
-         } = this;
-         this.cosmeticNames[bb] = Lb;
-         const rb = this.attachmentsByType[bb];
-         if (rb)
-           for (const {
-               mesh: Vb,
-               destNode: mb,
-               bones: Ab,
-               walkPosed: Fb
-             }
-             of rb) {
- ... (26 more removed lines; see GitHub link above)
+       get(PP) {
+         return this.slices[PP]
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L136-L142` → after: `L109-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L109-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/191.js#L109-L110) · [Before (L136-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/191.js#L136-L142)

```diff
-       writeWalk(bb, Lb, Qb) {
-         for (const Yb in this.attachmentsByType)
-           for (const Vb of this.attachmentsByType[Yb]) {
-             const Yb = null === Vb.bones ? (0, Hb.b)(bb.attachmentClips, Vb.modelGlb) : void 0,
-               Sb = void 0 === Yb ? null : ib(Vb, Yb);
-             null !== Sb && (Sb.write(Lb * Sb.lengthSeconds, Qb), Vb.walkPosed = 0 === Qb ? null : Sb)
-           }
+       set(PP, JP) {
+         this.slices[PP] = JP, AP.m.lg(this.sliceEvent(PP), JP, !0)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L144-L145` → after: `L112-L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L112-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/191.js#L112-L117) · [Before (L144-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/191.js#L144-L145)

```diff
-       writePoses(bb) {
-         for (const Lb of this.shownBones) Lb.write(bb)
+       entry(PP) {
+         return {
+           seq: ++this.seq,
+           at: performance.now(),
+           wire: PP
+         }
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L150-L160` → after: `L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/191.js#L122) · [Before (L150-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/191.js#L150-L160)

```diff
-       let Qb = bb.walkBones.get(Lb);
-       if (void 0 === Qb) {
-         const {
-           nodesByName: Yb
-         } = bb, Vb = (0, mb.i)(Lb, (bb => {
-           const Lb = Yb.get(bb);
-           return Lb ? (Lb.rotationQuaternion ??= Sb.Quaternion.FromEulerVector(Lb.rotation), (0, mb.h)(Lb)) : null
-         }));
-         Qb = null === Vb ? null : new Ab(Vb, Yb), bb.walkBones.set(Lb, Qb)
-       }
-       return Qb
+       return (0, fP.e)(PP.sliceEvent(JP), (() => PP.get(JP)))
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L163` → after: `L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/191.js#L125) · [Before (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/191.js#L163)

```diff
-   45183: (bb, Lb, Qb) => {
+   43332: (PP, JP, RP) => {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L165-L167` → after: `L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/191.js#L127) · [Before (L165-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/191.js#L165-L167)

```diff
-       openMobLineupPreview: () => Ub,
-       openMobPreview: () => Db,
-       openPetPreview: () => Zb
+       default: () => BJ
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L169-L188` → after: `L129-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L129-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/191.js#L129-L159) · [Before (L169-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/191.js#L169-L188)

```diff
-     var Yb = Qb(43994),
-       Vb = Qb(44275),
-       Hb = Qb(45190),
-       Sb = Qb(40741),
-       rb = Qb(40620),
-       fb = Qb(44442),
-       mb = Qb(45212),
-       Ab = Qb(42060),
-       Fb = Qb(40704),
-       wb = Qb(40680),
-       Xb = Qb(40612),
-       Gb = Qb(41947),
-       Tb = Qb(41940),
-       kb = Qb(41683),
-       ib = Qb(40850),
-       ab = Qb(40710),
- ... (4 more removed lines; see GitHub link above)
+     var AP = RP(71);
+     const fP = "bedwarsLobby";
+     var sP = RP(3902),
+       SP = RP(41970),
+       GP = RP(43338),
+       lP = RP(1337),
+       wP = RP.n(lP),
+       IP = RP(445),
+       gP = RP(433),
+       jP = RP(752),
+       vP = RP(16),
+       yP = RP(11192),
+       zP = RP(2460),
+       pP = RP(1706),
+       xP = RP(2359),
+       LP = RP(1784),
+ ... (15 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L191-L225` → after: `L162-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L162-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/191.js#L162-L163) · [Before (L191-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/191.js#L191-L225)

```diff
-       const Qb = function(bb) {
-         return bb.flatMap((bb => {
-           var Lb;
-           let [Qb, Yb] = bb;
-           const Vb = void 0 === Yb || null === (Lb = (0, sb.k)(Qb, Yb)) || void 0 === Lb ? void 0 : Lb.attachments;
-           return null !== Vb && void 0 !== Vb ? Vb : []
-         }))
-       }(Lb).map((Lb => function(bb, Lb) {
-         const {
-           modelGlb: Qb,
-           texture: Yb
-         } = Lb, Vb = (0, ib.e)(Lb), Hb = `${(0,ab.h)(Qb,Yb)}|${Vb.keepTransforms}`;
-         let Sb = xb.get(Hb);
-         return Sb || (Sb = (0, Nb.e)(bb, Qb, Yb, Vb).then(Nb.i, (bb => {
-           throw xb.delete(Hb), bb
-         })), xb.set(Hb, Sb)), Sb
- ... (19 more removed lines; see GitHub link above)
+       return PP(WP["player" === JP ? "other" : JP])
+     }
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L227-L244` → after: `L165-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L165-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/191.js#L165-L171) · [Before (L227-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/191.js#L227-L244)

```diff
-     function Bb() {
-       if (null !== Ib) return Ib;
-       const bb = document.createElement("canvas");
-       bb.classList.add("MobPreviewCanvas");
-       const Lb = new Yb.e(bb, !0, {
-         preserveDrawingBuffer: !0
-       });
-       Lb.Irb = (0, lb.i)().eF.engine.Irb;
-       const Qb = new Vb.c(Lb);
-       Qb.clearColor = new Sb.c(0, 0, 0, 0), Qb.ambientColor = new Sb.Color3(1, 1, 1);
-       const mb = new Hb.b("ri", Math.PI / 2, Math.PI / 2, Kb, rb.jG.Zero(), Qb),
-         Ab = new fb.e("light", new rb.jG(-.1, 1, -.3), Qb);
-       return Ab.diffuse = new Sb.Color3(1, 1, 1), Ab.specular = new Sb.Color3(1, 1, 1), Ab.groundColor = new Sb.Color3(.5, .5, .5), Ib = {
-         engine: Lb,
-         hT: Qb,
-         canvas: bb,
- ... (2 more removed lines; see GitHub link above)
+     function OP(PP, JP) {
+       const [, RP, AP, fP, sP] = JP;
+       return "spectated" === RP ? "" === fP ? PP(`${iP}matchOver`) : PP(`${iP}teamWins`, {
+         team: (0, aP.l)(PP, fP)
+       }) : "win" === RP ? PP(`${iP}victory`) : 0 === AP || sP.length <= 2 ? PP(`${iP}defeat`) : PP(`${iP}placeTitle`, {
+         place: String(AP)
+       })
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L248-L250` → after: `L175-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L175-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/191.js#L175-L182) · [Before (L248-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/191.js#L248-L250)

```diff
-       return Eb[bb] ??= (0, kb.v)(bb, Bb().hT, !0).catch((Lb => {
-         throw delete Eb[bb], Lb
-       })), Eb[bb]
+       var JP;
+       const RP = null === (JP = (0, hP.e)(PP, "hud").wire) || void 0 === JP ? void 0 : JP[0],
+         {
+           wire: AP,
+           lobbyAt: fP
+         } = (0, hP.e)(PP, "roundEnd"),
+         sP = (0, TP.g)(fP) > 0;
+       return "ended" === RP && "roundEnd" === AP[0] && "spectated" !== AP[1] && sP ? AP : null
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L254-L257` → after: `L186-L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L186-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/191.js#L186-L206) · [Before (L254-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/191.js#L254-L257)

```diff
-       let Lb = Ob.get(bb);
-       return Lb || (Lb = Jb.t[bb].loadModel(Bb().hT, !1).then((bb => (bb.NK(!1), bb)), (Lb => {
-         throw Ob.delete(bb), Lb
-       })), Ob.set(bb, Lb)), Lb
+       let {
+         result: JP
+       } = PP;
+       const {
+         t: RP
+       } = (0, HP.A)(), AP = JP[3];
+       return (0, YP.jsxs)("div", {
+         className: wP()("BedwarsResultHeading", {
+           Won: "win" === JP[1]
+         }),
+         children: [(0, YP.jsx)("div", {
+           className: "BedwarsResultHeadingTitle FullyFancyText",
+           children: OP(RP, JP)
+         }), "" !== AP && (0, YP.jsx)("div", {
+           className: "BedwarsResultHeadingWinner SmallTextBold",
+           style: (0, aP.o)(AP),
+ ... (5 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L260-L261` → after: `L209-L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L209-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/191.js#L209-L222) · [Before (L260-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/191.js#L260-L261)

```diff
-     function Cb() {
-       return 2 * Kb * Math.tan(Bb().camera.fov / 2)
+     function oP(PP) {
+       let {
+         team: JP,
+         gone: RP = !1
+       } = PP;
+       return (0, YP.jsx)("span", {
+         className: wP()("BedwarsBedIcon", {
+           Gone: RP
+         }),
+         children: (0, YP.jsx)(DP.d, {
+           itemName: (0, aP.h)(JP),
+           amount: 0
+         })
+       })
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L265` → after: `L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/191.js#L226) · [Before (L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/191.js#L265)

```diff
-       var Lb, Qb, Yb;
+       var JP;
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L267-L276` → after: `L228-L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L228-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/191.js#L228-L230) · [Before (L267-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/191.js#L267-L276)

```diff
-         mobType: Vb,
-         variation: Hb,
-         animation: Sb
-       } = bb, fb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, ib = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-       const sb = null !== (Lb = null === fb || void 0 === fb ? void 0 : fb.size) && void 0 !== Lb ? Lb : 1,
-         xb = null !== (Qb = null === fb || void 0 === fb ? void 0 : fb.cosmetics) && void 0 !== Qb ? Qb : [],
-         Kb = null !== (Yb = null === fb || void 0 === fb ? void 0 : fb.TE) && void 0 !== Yb ? Yb : null;
-       let ob = !1,
-         jb = null,
-         Ib = null;
+         store: RP,
+         variation: AP
+       } = PP;
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L278-L343` → after: `L232-L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L232-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/191.js#L232-L284) · [Before (L278-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/191.js#L278-L343)

```diff
-         engine: Eb,
-         hT: Ob
-       } = Bb(), qb = Ob.onBeforeRenderObservable.add((() => {
-         var bb;
-         null === (bb = Ib) || void 0 === bb || bb.render(Eb.getDeltaTime())
-       })), ub = null === Kb ? null : tb(Kb).catch((bb => (console.error(`Mob preview: could not load ${Kb}`, bb), null)));
-       return Promise.all([hb(Vb), ub, zb(Bb().hT, xb)]).then((bb => {
-         var Lb, Qb, Yb, zb;
-         let [Eb, Ob, hb] = bb;
-         if (ob) return;
-         const tb = (0, lb.i)().eF.e_,
-           {
-             hitBoxDimensions: qb
-           } = (0, Ab.e)(Vb),
-           ub = pb / Math.max(qb.height, qb.width);
-         if (jb = (0, kb.i)(Vb, ub * sb, !0, !0), tb.setPosition(jb, ib, -qb.height * ub / 2 + (null !== (Lb = null === fb || void 0 === fb ? void 0 : fb.lift) && void 0 !== Lb ? Lb : 0) * Cb(), 0), tb.setRotationEulerY(jb, Mb), Eb.meshApi instanceof gb.c && xb.length > 0) {
- ... (50 more removed lines; see GitHub link above)
+         t: fP
+       } = (0, HP.A)(), SP = (0, hP.e)(RP, "leaderboard"), GP = (0, hP.e)(RP, "spectators"), lP = (0, nP.o)(), [, gP = "", jP = "", zP = "", , xP = []] = null !== (JP = (0, hP.e)(RP, "hud").wire) && void 0 !== JP ? JP : [], DP = xP.filter((PP => PP[3] > 0)), TP = (0, aP.I)(DP, zP) … [truncated]
+       return (0, YP.jsx)(ZP.f, {
+         titleId: "bedwarsBoardTitle",
+         title: fP(`${iP}mode_${null!==AP&&void 0!==AP?AP:"4v4v4v4"}`),
+         className: wP()("BedwarsBoard", {
+           BedwarsBoardCols3: FP(xP.length)
+         }),
+         leading: (0, YP.jsxs)(LP.J, {
+           className: "BedwarsBoardLeave",
+           onClick: () => {
+             (0, yP.e)()
+           },
+           children: [(0, YP.jsx)(pP.b, {
+             name: "arrow-left"
+           }), " ", fP(`${iP}leave`)]
+ ... (37 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L348-L443` → after: `L289-L354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L289-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/191.js#L289-L354) · [Before (L348-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/191.js#L348-L443)

```diff
-         mobType: Lb,
-         variation: Qb,
-         metaInfo: Yb,
-         tamed: Vb
-       } = bb, Hb = !1, Sb = null, rb = 0;
-       const fb = (0, lb.i)(),
-         mb = fb.eF.e_,
-         Ab = bb => {
-           rb += jb * (bb / 1e3) % (2 * Math.PI), mb.setRotationEulerY(Sb, rb)
-         };
-       return hb(Lb).then((bb => {
-         if (Hb) return;
-         Sb = (0, kb.i)(Lb, ob, !0, !0), mb.setPosition(Sb, 0, -ob, 0), bb.meshApi.updateVariation(Sb, Lb, Qb);
-         const rb = {
-           wool: "Sheared" !== Yb,
-           saddle: "Saddled" === Yb,
- ... (80 more removed lines; see GitHub link above)
+         team: [JP, RP, AP, , fP],
+         mine: sP,
+         rows: SP
+       } = PP;
+       const {
+         t: GP
+       } = (0, HP.A)(), lP = (0, nP.o)(), IP = (0, nP.l)(), gP = (0, zP.l)("lobbyLeaderboardRows"), jP = (0, zP.l)("players"), vP = [{
+         key: "name",
+         header: (0, YP.jsxs)("span", {
+           className: "MatchBoardTeam",
+           children: [(0, YP.jsxs)("span", {
+             className: "BedwarsBoardTeamName",
+             children: [(0, YP.jsx)(oP, {
+               team: JP,
+               gone: "gone" === RP
+             }), (0, aP.l)(GP, JP), sP && (0, YP.jsxs)("span", {
+ ... (50 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L445-L448` → after: `L356-L357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L356-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/191.js#L356-L357) · [Before (L445-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/191.js#L445-L448)

```diff
-         }));
-         for (const Yb of this.placed.slice(bb.length)) null === Yb || void 0 === Yb || Yb.remove();
-         this.placed = Qb
-       }
+         }
+       })
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L452` → after: `L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/191.js#L361) · [Before (L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/191.js#L452)

```diff
-       return new yb(bb, qb)
+       return 3 === PP || 5 === PP || 6 === PP
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L455-L456` → after: `L364-L370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L364-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/191.js#L364-L370) · [Before (L455-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/191.js#L455-L456)

```diff
-     function Ub(bb) {
-       return new Wb(bb)
+     function kP(PP, JP) {
+       var RP;
+       if ((null === PP || void 0 === PP ? void 0 : PP.name) !== JP) return JP;
+       const AP = null === (RP = PP.cosmetics) || void 0 === RP ? void 0 : RP.nameColour;
+       return (0, YP.jsx)(xP.d, {
+         text: (0, gP.E)(PP.ranks, JP, AP === jP.b ? void 0 : AP)
+       })
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L460-L491` → after: `L374-L383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L374-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/191.js#L374-L383) · [Before (L460-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/191.js#L460-L491)

```diff
-       return new yb(bb, cb)
-     }
-   },
-   42478: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       b: () => wb
-     });
-     var Yb = Qb(40758),
-       Vb = Qb(40863),
-       Hb = Qb(40848),
-       Sb = Qb(40775),
-       rb = Qb(40765);
- 
-     function fb(bb) {
-       return `\n\t\t\t\t${(0,rb.y)(bb,"mat2","rotate",[{name:"ang",type:"float"}],`\
-       n\ t\ t\ t\ t\ t$ {
- ... (16 more removed lines; see GitHub link above)
+       var JP, RP;
+       const AP = null === PP || void 0 === PP || null === (JP = PP.values) || void 0 === JP ? void 0 : JP.rank,
+         fP = null === PP || void 0 === PP || null === (RP = PP.values) || void 0 === RP ? void 0 : RP.mmrDisplay;
+       return void 0 === AP || void 0 === fP ? null : (0, YP.jsxs)(YP.Fragment, {
+         children: [(0, YP.jsx)(xP.d, {
+           text: AP
+         }), " \xb7 ", (0, YP.jsx)(xP.d, {
+           text: fP
+         })]
+       })
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L495` → after: `L389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/191.js#L389) · [Before (L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/191.js#L495)

```diff
-       return `\n\t\t\t\t#ifdef NORMAL\n\t\t\t\tnormalUpdated = ${(0,rb.p)(bb,"vec3","normalUpdated.x","rotate(bone.x) * normalUpdated.yz")};\n\t\t\t\t#endif\n\t\t`
+       return `bedwars:${PP}`
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L497-L534` → after: `L391-L427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L391-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/191.js#L391-L427) · [Before (L497-L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/191.js#L497-L534)

```diff
-     const Fb = {
-         x: 0,
-         y: 0,
-         z: 0,
-         HF(bb, Lb) {
-           return this.x = bb[Lb], this.y = bb[Lb + 1], this.z = bb[Lb + 2], this
-         }
-       },
-       wb = {
-         name: "Cape",
-         className: "CapeMaterialPlugin",
-         priority: 200,
-         defines: (bb, Lb) => ({
-           ...(0, Yb.d)("CAPE"),
-           BLOXD_CAPE_BONES: `${bb}`,
-           BLOXD_CAPE_MAX_Y: (0, Vb.zb)(Lb)
- ... (22 more removed lines; see GitHub link above)
+     class BP extends hP.c {
+       constructor() {
+         super(KP, {
+           hud: {
+             wire: null,
+             scheduleAt: [],
+             shrinkAt: 0
+           },
+           lobby: {
+             wire: ["none"],
+             startsAt: 0
+           },
+           roundEnd: {
+             wire: ["none"],
+             lobbyAt: 0
+           },
+ ... (21 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L536-L577` → after: `L429-L434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L429-L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/191.js#L429-L434) · [Before (L536-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/191.js#L536-L577)

```diff
-         }
-       };
-     (0, Sb.n)(wb)
-   },
-   42371: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       e: () => Ab,
-       f: () => Fb
-     });
-     var Yb = Qb(40758),
-       Vb = Qb(40848),
-       Hb = Qb(40765),
-       Sb = Qb(40775);
-     const rb = "bloxdTextLodBias",
-       fb = [{
-         name: rb,
- ... (26 more removed lines; see GitHub link above)
+           case "bedwarsRoundEnd": {
+             const PP = JP;
+             return this.set("roundEnd", {
+               wire: PP,
+               lobbyAt: "roundEnd" === PP[0] ? performance.now() + PP[9] : 0
+             }), !0
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L604-L605` → after: `L446-L490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L446-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/191.js#L446-L490) · [Before (L604-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/191.js#L604-L605)

```diff
-       dispose(bb) {
-         (0, Ab.n)(this._material), super.dispose(bb)
+       receiveHud(PP) {
+         var JP;
+         const RP = this.get("hud"),
+           AP = (null === (JP = RP.wire) || void 0 === JP ? void 0 : JP[0]) === PP[0];
+         if (RP.wire && !AP && "lobby" === PP[0]) {
+           for (const PP of dP) this.set(PP, null);
+           this.set("eliminations", [])
+         }
+         const fP = new Map(AP && RP.wire ? RP.wire[6].map(((PP, JP) => {
+             let [AP] = PP;
+             return [AP, RP.scheduleAt[JP]]
+           })) : []),
+           [sP, SP] = PP[7];
+         this.set("hud", {
+           wire: PP,
+           scheduleAt: PP[6].map((PP => {
+ ... (29 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L638` → after: `L498-L519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L498-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/191.js#L498-L519) · [Before (L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/191.js#L638)

```diff
-       bb !== Hb && (Hb = bb, Yb.i.YF(Vb, bb))
+       let {
+         store: JP,
+         votes: RP
+       } = PP;
+       const AP = (0, hP.e)(JP, "lobby");
+       if ("lobby" !== AP.wire[0]) return null;
+       const fP = AP.wire;
+       return (0, YP.jsx)(QP.c, {
+         status: (0, YP.jsx)(tP, {
+           wire: fP,
+           startsAt: AP.startsAt
+         }),
+         cards: fP[7].length > 0 && (0, YP.jsx)(MP.e, {
+           maps: fP[7],
+           myVoteWeight: fP[8],
+           mapAdd: fP[9],
+ ... (6 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L641-L642` → after: `L563-L593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L563-L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/191.js#L563-L593) · [Before (L641-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/191.js#L641-L642)

```diff
-     function fb(bb, Lb) {
-       return null !== bb && null !== Lb && bb > Lb
+     function JJ(PP) {
+       let {
+         moments: JP
+       } = PP;
+       const {
+         t: RP
+       } = (0, HP.A)(), {
+         isTouchScreen: AP
+       } = (0, vP.q)(["isTouchScreen"]), {
+         bedLost: fP,
+         stamp: sP
+       } = JP;
+       return (0, YP.jsxs)(YP.Fragment, {
+         children: [null !== fP && (0, YP.jsx)("div", {
+           className: "BedwarsBedLostEdge"
+         }, fP), null !== sP && (0, YP.jsx)(PJ.d, {
+ ... (15 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L667-L671` → after: `L596-L617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L596-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/191.js#L596-L617) · [Before (L667-L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/191.js#L667-L671)

```diff
-     function ab(bb, Lb) {
-       return Object.assign((function(bb, Qb, Yb, Vb) {
-         return Lb(this.featureState, bb, Qb, Yb, Vb)
-       }), {
-         AF: bb
+     function RJ(PP) {
+       let {
+         myTeam: JP
+       } = PP;
+       const {
+         t: RP
+       } = (0, HP.A)();
+       return (0, YP.jsxs)("div", {
+         className: "BedwarsBedLostBanner",
+         children: [(0, YP.jsxs)("div", {
+           className: "BedwarsBedLostTitle FullyFancyText",
+           children: [(0, YP.jsx)("span", {
+             className: "BedwarsBedLostItem",
+             children: (0, YP.jsx)(DP.d, {
+               itemName: (0, aP.h)(JP),
+               amount: 0
+ ... (6 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L676-L688` → after: `L622-L636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L622-L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/191.js#L622-L636) · [Before (L676-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/191.js#L676-L688)

```diff
-       const Lb = class extends Gb.c {
-           constructor(Lb, Qb) {
-             const Yb = (0, kb.cb)(Lb),
-               Vb = Yb && (0, kb.z)(Yb, bb.name);
-             for (var Hb = arguments.length, Sb = new Array(Hb > 2 ? Hb - 2 : 0), rb = 2; rb < Hb; rb++) Sb[rb - 2] = arguments[rb];
-             super(Lb, bb.name, bb.priority, Vb ? Vb.defines : bb.defines(...Sb), !1), this.featureState = void 0, this.featureState = Qb, this._pluginManager._addPlugin(this), this._enable(!0), (0, kb.B)(this._material, bb, this.featureState, this._pluginDefineNames)
-           }
-           getClassName() {
-             return bb.className
-           }
-           isCompatible(bb) {
-             return bb === ib.d.GLSL || bb === ib.d.WGSL
-           }
+       let {
+         hud: JP,
+         wire: RP,
+         moments: fP
+       } = PP;
+       const [sP, SP] = (0, AP.useState)(null), [GP, lP] = (0, AP.useState)(null), {
+         top: wP
+       } = (0, EP.s)(GP, sP);
+       (0, uP.c)(GP, wP);
+       const [, , , IP, , gP, jP, vP] = RP, yP = "scheduled" === vP[0] && (0 === jP.length || JP.shrinkAt < JP.scheduleAt[0]);
+       return (0, YP.jsxs)("div", {
+         ref: SP,
+         className: "BedwarsTopHud",
+         style: null === wP ? void 0 : {
+           top: wP
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L690-L702` → after: `L638-L664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L638-L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/191.js#L638-L664) · [Before (L690-L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/191.js#L690-L702)

```diff
-         Qb = (0, Tb.g)(bb);
-       for (const [Yb, Vb] of Object.entries(Tb.b)) {
-         const Hb = bb[Yb];
-         if (Hb) {
-           const bb = Qb[Yb];
-           Object.defineProperty(Lb.prototype, Vb, {
-             value: ab(Hb, bb),
-             writable: !0,
-             configurable: !0
-           })
-         }
-       }
-       return Lb
+         children: [(0, YP.jsxs)("div", {
+           ref: lP,
+           className: "BedwarsTopStatus",
+           children: [(0, YP.jsx)("div", {
+             className: "BedwarsTeamStrip",
+             children: (0, aP.I)(gP, IP).map((PP => (0, YP.jsx)(fJ, {
+               team: PP,
+               mine: PP[0] === IP,
+               flashing: fP.flashes.has(PP[0])
+             }, PP[0])))
+           }), (0, YP.jsxs)("div", {
+             className: "BedwarsPhaseRow",
+             children: [jP.length > 0 && !yP && (0, YP.jsx)(sJ, {
+               phase: jP[0][0],
+               endsAt: JP.scheduleAt[0]
+             }), "collapsing" === vP[0] && (0, YP.jsx)(SJ, {
+ ... (11 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L709-L763` → after: `L667-L711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L667-L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/191.js#L667-L711) · [Before (L709-L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/191.js#L709-L763)

```diff
-     function Pb(bb, Lb, Qb) {
-       return (0, zb.e)(Qb, Lb.urls, (() => async function(bb, Lb, Qb) {
-         const {
-           width: Yb
-         } = bb[0].getSize(), Vb = bb.map(((bb, Qb) => {
-           var Vb;
-           const Hb = Math.round(bb.getSize().height / Yb),
-             Sb = null === Lb || void 0 === Lb ? void 0 : Lb[Qb];
-           return {
-             pixels: Sb && Sb.byteLength === Yb * Yb * Hb * 4 ? Sb : null !== (Vb = gb.get(bb.getInternalTexture())) && void 0 !== Vb ? Vb : bb._readPixelsSync(),
-             layers: Hb
-           }
-         })), Hb = Math.min(Qb.MG().getCaps().texture2DArrayMaxLayerCount, 256), rb = (0, zb.b)(Vb, Yb, Hb).map((bb => {
-           let {
-             pixels: Lb,
-             layers: Vb
- ... (39 more removed lines; see GitHub link above)
+     function fJ(PP) {
+       let {
+         team: JP,
+         mine: RP,
+         flashing: AP
+       } = PP;
+       const {
+         t: fP
+       } = (0, HP.A)(), {
+         isTouchScreen: sP
+       } = (0, vP.q)(["isTouchScreen"]), [SP, GP, lP, IP, gP] = JP, jP = "gone" !== GP;
+       return (0, YP.jsxs)("div", {
+         className: wP()("BedwarsTeamChip", {
+           Mine: RP,
+           Out: gP,
+           NoBed: !jP && !gP,
+ ... (29 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L765-L781` → after: `L713-L741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L713-L741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/191.js#L713-L741) · [Before (L765-L781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/191.js#L765-L781)

```diff
-     var Kb = Qb(45270),
-       pb = Qb(44495),
-       Mb = Qb(40620),
-       ob = Qb(45277),
-       jb = Qb(44613),
-       Ib = Qb(44484),
-       Eb = Qb(45212),
-       Ob = Qb(41056),
-       Bb = Qb(45280);
-     class hb extends Kb.e {
-       getData() {
-         return null
-       }
-       _rebuild() {}
-       restore() {
-         super._rebuild()
- ... (1 more removed lines; see GitHub link above)
+ 
+     function sJ(PP) {
+       let {
+         phase: JP,
+         endsAt: RP
+       } = PP;
+       const {
+         t: AP
+       } = (0, HP.A)(), fP = (0, TP.g)(RP), sP = (0, aP.B)(JP);
+       return (0, YP.jsxs)("div", {
+         className: wP()("BedwarsPhaseChip SmallTextBold", {
+           Red: "bedsGone" === JP,
+           Pulse: fP <= 10
+         }),
+         children: [null !== sP && (0, YP.jsx)("span", {
+           className: "BedwarsPhaseItem",
+ ... (13 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L783-L811` → after: `L743-L763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L743-L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/191.js#L743-L763) · [Before (L783-L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/191.js#L783-L811)

```diff
-     const tb = {
-       Mesh: ob.d,
-       TransformNode: Eb.b,
-       VF: Kb.e,
-       VertexBuffer: Kb.h,
-       BoundingInfo: pb.b,
-       jG: Mb.jG,
-       ArenaBuffer: hb,
-       SubMesh: Ib.b,
-       VertexData: jb.c,
-       MirroredGeometry: Bb.b,
-       meshFromArrays: Bb.c,
-       plainMeshFromArrays: Bb.d
-     };
-     (0, Ob.f)(tb);
-     var Cb = Qb(40872);
- ... (13 more removed lines; see GitHub link above)
+ 
+     function SJ(PP) {
+       let {
+         endsAt: JP
+       } = PP;
+       const {
+         t: RP
+       } = (0, HP.A)(), AP = (0, TP.g)(JP);
+       return (0, YP.jsxs)("div", {
+         className: wP()("BedwarsPhaseChip Red SmallTextBold", {
+           Pulse: 0 !== JP && AP <= 10
+         }),
+         children: [(0, YP.jsx)(pP.b, {
+           name: "triangle-exclamation",
+           className: "BedwarsPhaseIcon"
+         }), (0, YP.jsx)("span", {
+ ... (5 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L814-L815` → after: `L766-L769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L766-L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/191.js#L766-L769) · [Before (L814-L815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/191.js#L814-L815)

```diff
-     function ub(bb, Lb) {
-       if (!(Lb instanceof Yb.StandardMaterial) || Lb.specularTexture) return;
+     function GJ(PP) {
+       let {
+         toast: JP
+       } = PP;
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L817-L843` → after: `L771-L920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L771-L920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/191.js#L771-L920) · [Before (L817-L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/191.js#L817-L843)

```diff
-         r: Qb,
-         g: Vb,
-         b: Hb
-       } = Lb.specularColor;
-       0 === Qb && 0 === Vb && 0 === Hb && (bb.SPECULARTERM = !1)
-     }(0, Ab.f)({
-       disableUnusedSpecularTerm: ub
-     });
-     var cb = Qb(40822),
-       yb = Qb(41069);
-     const Wb = new RegExp(`^#define ${mb.c}\\s*$`, "m");
-     class Db extends(lb(mb.e)) {
-       constructor(bb, Lb) {
-         super(bb, Lb), this.lG = !1, Lb.ditherOnlyWhileFading && (yb.d.add(bb), this.prewarmDitherTwins(bb))
-       }
-       prewarmDitherTwins(bb) {
- ... (11 more removed lines; see GitHub link above)
+         accent: RP,
+         iconItem: AP,
+         icon: fP = "arrow-up",
+         title: sP,
+         sub: SP
+       } = JP, GP = "team" in RP ? RP.team : null;
+       return (0, YP.jsxs)("div", {
+         className: wP()("BedwarsToast SmallTextBold", "tone" in RP ? RP.tone : "Team"),
+         style: null === GP ? void 0 : (0, aP.o)(GP),
+         children: [null !== AP && (0, YP.jsx)("span", {
+           className: "BedwarsToastItem",
+           children: (0, YP.jsx)(DP.d, {
+             itemName: AP,
+             amount: 0
+           })
+         }), null === AP && (0, YP.jsx)(pP.b, {
+ ... (134 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L846-L859` → after: `L1014-L1118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR1014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L1014-L1118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/191.js#L1014-L1118) · [Before (L846-L859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/191.js#L846-L859)

```diff
-       }
-       prewarmDither(bb) {
-         if (this.lG || bb.nC()) return !1;
-         const Lb = new Ib.b(0, 0, 0, 0, 0, bb, void 0, !1, !1);
-         this.featureState.prewarmingDither = !0;
-         try {
-           this._material.isReadyForSubMesh(bb, Lb)
-         } finally {
-           this.featureState.prewarmingDither = !1
-         }
-         return null !== Lb.effect
-       }
-       dispose(bb) {
-         this.lG = !0, super.dispose(bb)
+       })), (0, bP.h)(KP("teamEliminated"), (JP => {
+         var RP;
+         const AP = null === (RP = PP.get("hud").wire) || void 0 === RP ? void 0 : RP[3];
+         if (!JP || JP.wire[1] === AP) return;
+         const sP = JP.wire[1];
+         DP(sP), ZP({
+           accent: {
+             team: sP
+           },
+           iconItem: (0, aP.h)(sP),
+           title: fP(`${aP.d}teamEliminated`, {
+             team: (0, aP.l)(fP, sP)
+           }),
+           sub: ""
+         })
+       })), (0, bP.h)(KP("finalKills"), (PP => {
+ ... (89 more added lines; see GitHub link above)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L865-L894` → after: `L1122-L1544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR1122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L1122-L1544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/191.js#L1122-L1544) · [Before (L865-L894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/191.js#L865-L894)

```diff
-     function nb(bb, Lb) {
-       Zb.set(bb, Lb)
-     }
-     nb(rb.b, Nb), nb(fb.f, eb), nb(mb.e, Db), nb(Ab.g, qb), nb(Fb.c, Ub), (0, wb.b)({
-       create: (bb, Lb) => {
-         const Qb = new Yb.StandardMaterial(bb.name, Lb);
-         return (0, cb.n)(bb, Qb), Qb.detailMap._pluginDefineNames
-       },
-       write: (bb, Lb, Qb) => {
-         (0, cb.P)(bb.mirror, Lb, Qb)
-       },
-       addFeature: (bb, Lb, Qb) => {
-         const Yb = Zb.get(Lb.feature);
-         if (!Yb) throw new Error(`${Lb.feature.name} has no plugin class (registerPluginClass)`);
-         new Yb(bb.mirror, Lb.state, ...Qb)
-       },
- ... (14 more removed lines; see GitHub link above)
+     function ZJ(PP) {
+       var JP, RP;
+       return new Map((null !== (JP = null === (RP = PP.wire) || void 0 === RP ? void 0 : RP[6]) && void 0 !== JP ? JP : []).map(((JP, RP) => {
+         let [AP] = JP;
+         return [AP, PP.scheduleAt[RP]]
+       })))
+     }
+ 
+     function nJ(PP) {
+       let {
+         store: JP
+       } = PP;
+       const RP = (0, hP.e)(JP, "hud"),
+         fP = (0, nP.m)(),
+         sP = HJ(JP),
+         {
+ ... (407 more added lines; see GitHub link above)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L896-L899` → after: `L1546-L1591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR1546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L1546-L1591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/191.js#L1546-L1591) · [Before (L896-L899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/191.js#L896-L899)

```diff
-         const Ab = {},
-           Fb = new Promise(((bb, Lb) => {
-             Ab.onLoad = bb, Ab.onError = (bb, Qb) => {
-               Lb(new Error(`${fb.context}: ${(null===Qb||void 0===Qb?void 0:Qb.message)||bb||"Failed to load texture"}`))
+       }), [fP]), (0, YP.jsx)(cJ, {
+         store: fP
+       })
+     }
+ 
+     function dJ(PP) {
+       return (0, YP.jsxs)(YP.Fragment, {
+         children: [(0, YP.jsx)(nJ, {
+           ...PP
+         }), (0, YP.jsx)(eJ, {
+           ...PP
+         }), (0, YP.jsx)(UP, {
+           ...PP
+         })]
+       })
+     }
+ ... (30 more added lines; see GitHub link above)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L916-L950` → after: `L1594-L1601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR1594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L1594-L1601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/191.js#L1594-L1601) · [Before (L916-L950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/191.js#L916-L950)

```diff
-           ib = new Sb.c(null, Lb, kb);
-         cb.q.set(ib, Fb), Object.assign(ib, mb), ib.updateURL(Yb, Gb);
-         const ab = ib.getInternalTexture();
-         ab && (ab.label = Tb), bb.uvSet = ib.coordinatesIndex, bb.matrix.set((0, cb.K)(ib)), (0, Xb.R)(bb, ib)
-       },
-       cube: (bb, Lb, Qb) => {
-         let {
-           rootUrl: Yb,
-           files: Hb,
-           noMipmap: rb,
-           luminance: fb
-         } = Qb;
-         const {
-           samplingMode: mb
-         } = bb.sampler, Ab = mb === (0, Xb.I)(rb) ? null : () => {
-           (0, cb.J)(Fb, mb)
- ... (19 more removed lines; see GitHub link above)
+           onPlayerAltAction: (PP, JP, RP, AP, fP, sP) => {
+             ((PP, JP) => {
+               if (!JP || "Mesh" !== lP.getEntityType(JP)) return;
+               const RP = lP.getEntityName(JP);
+               "Upgrades" === RP ? lP.openShop(PP, !1, "Upgrades") : "Items" === RP && lP.openShop(PP, !1, "Recommended")
+             })(PP, sP)
+           }
+         }
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L954` → after: `L1604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR1604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L1604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/191.js#L1604) · [Before (L954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/191.js#L954)

```diff
-   45280: (bb, Lb, Qb) => {
+   37173: (PP, JP, RP) => {
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L957-L958` → after: `L1611-L1618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR1611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L1611-L1618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/191.js#L1611-L1618) · [Before (L957-L958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/191.js#L957-L958)

```diff
-       c: () => Fb,
-       d: () => wb
+       d: () => fP,
+       h: () => GP,
+       k: () => gP,
+       l: () => wP,
+       o: () => SP,
+       s: () => yP,
+       w: () => zP,
+       x: () => LP
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L960-L1055` → after: `L1620-L1627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR1620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L1620-L1627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/191.js#L1620-L1627) · [Before (L960-L1055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/191.js#L960-L1055)

```diff
-     var Yb = Qb(45270),
-       Vb = Qb(44258),
-       Hb = Qb(44495),
-       Sb = Qb(44617),
-       rb = Qb(45277),
-       fb = Qb(44613),
-       mb = Qb(40919);
-     class Ab extends Sb.b {
-       constructor() {
-         super(...arguments), this.model = null, this.onGeometryUpdated = (bb, Lb) => {
-           this.releaseUnlessInstanced(Lb)
-         }, this.onLinked = null
-       }
-       link(bb) {
-         var Lb;
-         (0, mb.n)(bb), this.model = bb, null === (Lb = this.onLinked) || void 0 === Lb || Lb.call(this, bb)
- ... (80 more removed lines; see GitHub link above)
+     var AP = RP(457);
+     const fP = "bedwarsHud:",
+       sP = ["Coal", "Iron Bar", "Diamond", "Moonstone"];
+ 
+     function SP(PP) {
+       if ("" !== PP) return {
+         "--team": (0, AP.db)(PP),
+         "--teamText": (0, AP.eb)(PP)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L1057-L1058` → after: `L1629-L1669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR1629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L1629-L1669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/191.js#L1629-L1669) · [Before (L1057-L1058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/191.js#L1057-L1058)

```diff
-       release() {
-         this.model && ((0, mb.u)(this.model), this.model = null)
+     }
+ 
+     function GP(PP) {
+       return `${(0,AP.$)(PP)} Bed`
+     }
+ 
+     function lP(PP) {
+       const JP = /^_?(\w+) Bed$/.exec(PP);
+       return JP ? (0, AP.T)(JP[1]) : null
+     }
+ 
+     function wP(PP, JP) {
+       return PP(`${fP}team_${JP}`)
+     }
+ 
+     function IP(PP, JP) {
+ ... (25 more added lines; see GitHub link above)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L1063-L1077` → after: `L1675-L1685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR1675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L1675-L1685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/191.js#L1675-L1685) · [Before (L1063-L1077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/191.js#L1063-L1077)

```diff
-       let Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new rb.d(bb, Qb);
-       const Vb = (0, mb.j)(Lb),
-         {
-           positions: Hb,
-           normals: Fb,
-           uvs: wb,
-           indices: Xb,
-           named: Gb = {}
-         } = Lb,
-         Tb = new fb.c;
-       Tb.positions = Hb, Tb.normals = null !== Fb && void 0 !== Fb ? Fb : null, Tb.uvs = null !== wb && void 0 !== wb ? wb : null, Tb.indices = Xb;
-       const kb = new Ab(Sb.b.RandomId(), Qb, Tb, !1, Yb);
-       for (const {
-           kind: Sb,
-           components: rb
+       return vP.has(JP) ? PP(`${fP}upgrade_${JP}`, {
+         level: (0, AP.W)(RP)
+       }) : PP("alarm" === JP && RP >= 2 ? `${fP}upgrade_recallAlarm` : `${fP}upgrade_${JP}`)
+     }
+ 
+     function zP(PP) {
+       return PP.chest ? null : sP.map((JP => {
+         let RP = 0;
+         for (const fP of PP.player) {
+           var AP;
+           if ((null === fP || void 0 === fP ? void 0 : fP.name) === JP) RP += null !== (AP = fP.amount) && void 0 !== AP ? AP : 1
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L1079-L1080` → after: `L1687-L1688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR1687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L1687-L1688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/191.js#L1687-L1688) · [Before (L1079-L1080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/191.js#L1079-L1080)

```diff
-         of Vb.vertexAttributes) Sb in Gb && Yb.setVerticesData(Sb, Gb[Sb], !1, rb);
-       return kb.link(Vb), Yb
+         return RP
+       })).join(",")
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L1083-L1097` → after: `L1691-L1711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR1691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L1691-L1711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/191.js#L1691-L1711) · [Before (L1083-L1097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/191.js#L1083-L1097)

```diff
-     function wb(bb, Lb, Qb) {
-       let Yb = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-       const Vb = new rb.d(bb, Qb),
-         {
-           positions: Hb,
-           normals: Sb,
-           uvs: mb,
-           indices: Ab
-         } = Lb;
-       return Object.assign(new fb.c, {
-         positions: Hb,
-         normals: Sb,
-         uvs: mb,
-         indices: Ab
-       }).applyToMesh(Vb, Yb), Vb
+     function pP(PP) {
+       return PP.split(",").map(Number)
+     }
+ 
+     function xP(PP, JP) {
+       const RP = null === JP ? void 0 : pP(JP);
+       return Object.fromEntries(sP.map(((JP, AP) => {
+         var fP;
+         const sP = PP[JP],
+           SP = null !== (fP = null === sP || void 0 === sP ? void 0 : sP.amount) && void 0 !== fP ? fP : 0,
+           GP = null === sP || void 0 === sP ? void 0 : sP.inventoryAmount;
+         return [JP, RP && void 0 !== GP ? Math.max(0, SP + RP[AP] - GP) : SP]
+       })))
+     }
+ 
+     function LP(PP, JP) {
+ ... (5 more added lines; see GitHub link above)
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L1100-L1121` → after: `L1714-L1733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR1714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L1714-L1733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/191.js#L1714-L1733) · [Before (L1100-L1121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/191.js#L1100-L1121)

```diff
-   45262: (bb, Lb, Qb) => {
-     function Yb(bb, Lb, Qb) {
-       const Yb = Lb * Lb * 4,
-         Vb = bb[0].layers,
-         Hb = Vb * (bb.length - 1) + bb[bb.length - 1].layers,
-         Sb = new Uint8Array(Hb * Yb);
-       bb.forEach(((Lb, Qb) => {
-         const Hb = Qb + 1 < bb.length ? Math.min(Lb.layers, Vb) : Lb.layers;
-         Sb.set(new Uint8Array(Lb.pixels.buffer, Lb.pixels.byteOffset, Hb * Yb), Qb * Vb * Yb)
-       }));
-       const rb = Math.max(1, Math.min(Hb, Qb || Hb));
-       if (rb === Hb) return [{
-         pixels: Sb,
-         layers: Hb
-       }];
-       const fb = [];
- ... (6 more removed lines; see GitHub link above)
+   41970: (PP, JP, RP) => {
+     RP.d(JP, {
+       c: () => GP
+     });
+     var AP = RP(457),
+       fP = RP(40815),
+       sP = RP(6113);
+     const SP = ["Leaf Bed", "_Leaf Bed Head", ...AP.id.flatMap((PP => [`${PP} Bed`, `_${PP} Bed Head`, `${PP} Strongbed`, `_${PP} Strongbed Head`]))];
+ 
+     function GP() {
+       let PP;
+       return {
+         onCreate(JP) {
+           PP = JP
+         },
+         altVetoBlocks: SP,
+ ... (4 more added lines; see GitHub link above)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L1126-L1127` → after: `L1739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR1739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L1739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/191.js#L1739) · [Before (L1126-L1127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/191.js#L1126-L1127)

```diff
-       b: () => Yb,
-       e: () => Hb
+       d: () => GP
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L1129` → after: `L1741-L1744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR1741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L1741-L1744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/191.js#L1741-L1744) · [Before (L1129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/191.js#L1129)

```diff
-     const Vb = new WeakMap;
+     var AP = RP(1337),
+       fP = RP.n(AP),
+       sP = RP(40473),
+       SP = RP(1536);
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L1131` → after: `L1746-L2062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR1746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L1746-L2062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/191.js#L1746-L2062) · [Before (L1131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/191.js#L1131)

```diff
-     function Hb(bb, Lb, Qb) {
+     function GP(PP) {
+       let {
+         place: JP,
+         hidden: RP = !1,
+         children: AP
+       } = PP;
+       return "OverHotbar" !== JP ? (0, SP.jsx)("div", {
+         className: fP()("ClientGameCentreSlot", JP, {
+           Hidden: RP
+         }),
+         children: AP
+       }) : (0, SP.jsx)(sP.f, {
+         children: (0, SP.jsx)("div", {
+           className: "ClientGameOverHotbar",
+           children: (0, SP.jsx)("div", {
+             className: "ClientGameCentreSlot OverHotbar",
+ ... (301 more added lines; see GitHub link above)
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L1133-L1145` → after: `L2064-L3002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR2064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L2064-L3002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/191.js#L2064-L3002) · [Before (L1133-L1145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/191.js#L1133-L1145)

```diff
-       const Sb = null !== (Yb = Vb.get(bb)) && void 0 !== Yb ? Yb : new Map;
-       Vb.set(bb, Sb);
-       const rb = null !== (Hb = Sb.get(Lb[0])) && void 0 !== Hb ? Hb : [];
-       Sb.set(Lb[0], rb);
-       const fb = rb.find((bb => bb.urls.length === Lb.length && bb.urls.every(((bb, Qb) => bb === Lb[Qb]))));
-       if (fb) return fb.built;
-       const mb = {
-         urls: [...Lb],
-         built: Qb()
-       };
-       return rb.push(mb), mb.built.catch((() => {
-         rb.splice(rb.indexOf(mb), 1)
-       })), mb.built
+       return null !== (PP = null === (JP = WP(SP.c)) || void 0 === JP ? void 0 : JP.price) && void 0 !== PP ? PP : null
+     }
+ 
+     function BP(PP, JP, RP, fP) {
+       const {
+         t: sP
+       } = (0, DP.A)(), [GP, lP] = (0, AP.useState)(!1), [wP, IP] = (0, AP.useState)(!1), gP = fP && "open" === (null === PP || void 0 === PP ? void 0 : PP[0]) ? PP[1] : null, jP = fP && "pending" === (null === PP || void 0 === PP ? void 0 : PP[0]);
+       (0, AP.useEffect)((() => {
+         if (!fP) return;
+         JP.showAddMap(!0);
+         const PP = setInterval((() => {
+           JP.showAddMap(!0)
+         }), qP);
+         return () => {
+           clearInterval(PP), JP.showAddMap(!1)
+         }
+ ... (923 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/192.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/192.js` (47 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07)

#### 1. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/192.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/192.js#L2)

```diff
- export const ids = [192, 253];
+ export const ids = [192];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/192.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/192.js#L4)

```diff
-   39643: (bb, Lb, Qb) => {
+   45632: (PP, JP, RP) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L8` → after: `L7-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L7-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/192.js#L7-L10) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/192.js#L8)

```diff
-       d: () => Tb
+       g: () => jP,
+       j: () => yP,
+       n: () => vP,
+       q: () => zP
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L10-L39` → after: `L12-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L12-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/192.js#L12-L29) · [Before (L10-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/192.js#L10-L39)

```diff
-     var Yb = Qb(1385),
-       Vb = Qb.n(Yb),
-       Hb = Qb(39660),
-       Sb = Qb(39652),
-       rb = Qb(39673),
-       fb = Qb(1477),
-       mb = Qb(39645),
-       Ab = Qb(39669),
-       Fb = Qb(1569);
- 
-     function wb(bb) {
-       let {
-         achievementKey: Lb,
-         unlockedAt: Qb
-       } = bb;
-       const {
- ... (14 more removed lines; see GitHub link above)
+     var AP = RP(433),
+       fP = RP(2951),
+       sP = RP(151),
+       SP = RP(40965),
+       GP = RP(41201),
+       lP = RP(41055),
+       wP = RP(41431);
+     class IP {
+       constructor(PP, JP) {
+         this.pose = PP, this.nodes = void 0, this.nodes = PP.boneNames.map((PP => JP.get(PP)))
+       }
+       get lengthSeconds() {
+         return this.pose.clip.lengthSeconds
+       }
+       write(PP) {
+         let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
+ ... (2 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L43` → after: `L33-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L33-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/192.js#L33-L36) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/192.js#L43)

```diff
-       var Lb;
+       PP.unfreezeWorldMatrix();
+       for (const JP of PP.getChildren()) gP(JP)
+     }
+     async function jP(PP, JP, RP, AP) {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L45-L46` → after: `L38-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L38-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/192.js#L38-L39) · [Before (L45-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/192.js#L45-L46)

```diff
-         unlock: Qb,
-         onPick: Yb
+         keepTransforms: fP,
+         backFaceCulling: sP
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L48-L60` → after: `L41-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L41-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/192.js#L41-L48) · [Before (L48-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/192.js#L48-L60)

```diff
-       const {
-         t: Vb
-       } = (0, fb.F)(), Hb = null === Qb.achKey ? null : Sb.e.getDefinition(Qb.achKey);
-       if (null !== Qb.achKey && !Hb) return null;
-       const rb = null !== Qb.achKey ? (0, Fb.jsx)(wb, {
-         achievementKey: Qb.achKey,
-         unlockedAt: Qb.achUnlockedAt
-       }) : (0, Fb.jsx)("span", {
-         className: "UnlockedAchievementIcon",
-         title: Vb("achievements:secretTitle"),
-         children: (0, Fb.jsx)(Gb, {
-           scope: Qb.achScope
-         })
+       const SP = await (0, lP.m)(JP, PP),
+         GP = (0, lP.i)(null !== RP && void 0 !== RP ? RP : JP, PP, void 0, sP);
+       (0, lP.q)(SP, GP, {
+         keepTransforms: fP,
+         backFaceCulling: sP,
+         onProcessedMesh: JP => {
+           PP.JGP(JP, !1), JP.isVisible = !1
+         }
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L62-L68` → after: `L50-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L50-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/192.js#L50-L51) · [Before (L62-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/192.js#L62-L68)

```diff
-       return Yb ? (0, Fb.jsx)("button", {
-         type: "button",
-         className: "RecentAchievementButton",
-         "aria-label": null !== (Lb = null === Hb || void 0 === Hb ? void 0 : Hb.title) && void 0 !== Lb ? Lb : Vb("achievements:secretTitle"),
-         onClick: Yb,
-         children: rb
-       }) : rb
+       for (const lP of SP.rootNodes) gP(lP);
+       return SP
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L71-L80` → after: `L54-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L54-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/192.js#L54-L55) · [Before (L71-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/192.js#L71-L80)

```diff
-     function Gb(bb) {
-       let {
-         scope: Lb
-       } = bb;
-       return (0, Fb.jsx)(mb.c, {
-         scope: Lb,
-         id: "",
-         locked: !1,
-         hidden: !0
-       })
+     function vP(PP, JP) {
+       for (const RP of [PP, ...PP.getChildMeshes()]) "isVisible" in RP && (RP.isVisible = JP)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L84` → after: `L59-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L59-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/192.js#L59-L61) · [Before (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/192.js#L84)

```diff
-       return Sb.e.getKnownKeys(bb)
+       const JP = new Map;
+       for (const RP of PP.getNodes()) JP.set(RP.name, RP);
+       return JP
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L87-L128` → after: `L64-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L64-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/192.js#L64-L160) · [Before (L87-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/192.js#L87-L128)

```diff
-     function kb(bb) {
-       let {
-         showcase: Lb,
-         compact: Qb = !1,
-         showsEmptySlots: Yb = !1,
-         onPick: Hb
-       } = bb;
-       const fb = Tb(Lb);
-       return (0, Fb.jsx)("div", {
-         className: Vb()("AchievementShowcaseBanner", {
-           Compact: Qb
-         }),
-         children: Array.from({
-           length: Yb ? rb.f : fb.length
-         }, ((bb, Lb) => {
-           const Yb = Lb < fb.length ? fb[Lb] : null,
- ... (26 more removed lines; see GitHub link above)
+     function zP(PP, JP, RP, AP) {
+       vP(PP, !0), (0, lP.u)(PP, JP.overlayColour), RP.attachTransformNode(PP, AP, RP.getNamedNode(AP, JP.destNode))
+     }
+     class pP {
+       constructor(PP, JP, RP) {
+         this.Rp = PP, this.thinInstMgr = JP, this.WU = RP, this.modelCache = {}, this.attachmentsByType = {}, this.shownBones = [], this.cosmeticNames = {}
+       }
+       loadModel(PP) {
+         const {
+           modelGlb: JP,
+           texture: RP,
+           animation: AP
+         } = PP, fP = (0, lP.l)(JP, RP);
+         return fP in this.modelCache || (this.modelCache[fP] = (async () => {
+           try {
+             const fP = yP(await jP(this.Rp, JP, RP, (0, GP.e)(PP))),
+ ... (81 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L131` → after: `L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/192.js#L163) · [Before (L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/192.js#L131)

```diff
-   54985: (bb, Lb, Qb) => {
+   45590: (PP, JP, RP) => {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L133-L134` → after: `L165-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L165-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/192.js#L165-L167) · [Before (L133-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/192.js#L133-L134)

```diff
-       PlayerProfileAchievements: () => Pb,
-       default: () => zb
+       openMobLineupPreview: () => UP,
+       openMobPreview: () => MP,
+       openPetPreview: () => tP
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L136-L147` → after: `L169-L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L169-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/192.js#L169-L188) · [Before (L136-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/192.js#L136-L147)

```diff
-     Qb(39640);
-     var Yb = Qb(73),
-       Vb = Qb(39705),
-       Hb = Qb(1477),
-       Sb = Qb(45132),
-       rb = Qb(45147),
-       fb = Qb(45140),
-       mb = Qb(1694),
-       Ab = Qb(45064),
-       Fb = Qb(45068),
-       wb = Qb(39688),
-       Xb = Qb(1569);
+     var AP = RP(44379),
+       fP = RP(44638),
+       sP = RP(45597),
+       SP = RP(41084),
+       GP = RP(40965),
+       lP = RP(44799),
+       wP = RP(45623),
+       IP = RP(42399),
+       gP = RP(41050),
+       jP = RP(41029),
+       vP = RP(40959),
+       yP = RP(42313),
+       zP = RP(42305),
+       pP = RP(42042),
+       xP = RP(41201),
+       LP = RP(41055),
+ ... (4 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L149-L157` → after: `L190-L232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L190-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/192.js#L190-L232) · [Before (L149-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/192.js#L149-L157)

```diff
-     function Gb(bb) {
-       let {
-         player: Lb,
-         own: Qb,
-         openOnKey: Yb
-       } = bb;
-       const Vb = (0, wb.h)({
-         ...(0, wb.c)(Lb),
-         achAll: !0
+     function TP(PP, JP) {
+       const RP = function(PP) {
+         return PP.flatMap((PP => {
+           var JP;
+           let [RP, AP] = PP;
+           const fP = void 0 === AP || null === (JP = (0, nP.j)(RP, AP)) || void 0 === JP ? void 0 : JP.attachments;
+           return null !== fP && void 0 !== fP ? fP : []
+         }))
+       }(JP).map((JP => function(PP, JP) {
+         const {
+           modelGlb: RP,
+           texture: AP
+         } = JP, fP = (0, xP.e)(JP), sP = `${(0,LP.l)(RP,AP)}|${fP.keepTransforms}`;
+         let SP = DP.get(sP);
+         return SP || (SP = (0, ZP.g)(PP, RP, AP, fP).then(ZP.j, (PP => {
+           throw DP.delete(sP), PP
+ ... (27 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L159-L164` → after: `L234-L261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L234-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/192.js#L234-L261) · [Before (L159-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/192.js#L159-L164)

```diff
-       return (0, Xb.jsx)(Tb, {
-         name: Lb.name,
-         state: Vb,
-         own: Qb,
-         openOnKey: Yb
-       })
+       JP.RGP = (0, HP.h)().og.engine.RGP;
+       const RP = new fP.b(JP);
+       RP.clearColor = new SP.c(0, 0, 0, 0), RP.ambientColor = new SP.Color3(1, 1, 1);
+       const wP = new sP.e("vx", Math.PI / 2, Math.PI / 2, WP, GP.Cy.Zero(), RP),
+         IP = new lP.c("light", new GP.Cy(-.1, 1, -.3), RP);
+       return IP.diffuse = new SP.Color3(1, 1, 1), IP.specular = new SP.Color3(1, 1, 1), IP.groundColor = new SP.Color3(.5, .5, .5), oP = {
+         engine: JP,
+         Rp: RP,
+         canvas: PP,
+         camera: wP
+       }, oP
+     }
+ 
+     function kP(PP) {
+       return NP[PP] ??= (0, pP.u)(PP, FP().Rp, !0).catch((JP => {
+         throw delete NP[PP], JP
+ ... (12 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L169-L173` → after: `L267-L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L267-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/192.js#L267-L276) · [Before (L169-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/192.js#L169-L173)

```diff
-         name: Lb,
-         state: Qb,
-         own: Yb = null,
-         openOnKey: Vb = null
-       } = bb;
+         mobType: fP,
+         variation: sP,
+         animation: SP
+       } = PP, lP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, xP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+       const nP = null !== (JP = null === lP || void 0 === lP ? void 0 : lP.size) && void 0 !== JP ? JP : 1,
+         DP = null !== (RP = null === lP || void 0 === lP ? void 0 : lP.cosmetics) && void 0 !== RP ? RP : [],
+         WP = null !== (AP = null === lP || void 0 === lP ? void 0 : lP.XT) && void 0 !== AP ? AP : null;
+       let rP = !1,
+         XP = null,
+         oP = null;
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L175-L206` → after: `L278-L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L278-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/192.js#L278-L343) · [Before (L175-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/192.js#L175-L206)

```diff
-         t: rb
-       } = (0, Hb.F)(), mb = (0, Ab.b)(), wb = "loaded" === Qb.status ? Qb.response : null, Gb = (0, fb.h)(wb, Yb), {
-         snapshot: Tb
-       } = Gb, kb = {
-         claims: Gb.claims,
-         saveShowcase: Gb.saveShowcase,
-         rarities: mb,
-         friends: null
-       };
-       return (0, Xb.jsxs)("div", {
-         className: "PlayerAchievementsCabinet",
-         children: [(0, Xb.jsxs)("div", {
-           className: "PlayerAchievementsCabinetHeader",
-           children: [(0, Xb.jsx)("span", {
-             className: "PlayerAchievementsCabinetTitle",
-             children: rb("achievements:playerAchievements", {
- ... (16 more removed lines; see GitHub link above)
+         engine: NP,
+         Rp: cP
+       } = FP(), dP = cP.onBeforeRenderObservable.add((() => {
+         var PP;
+         null === (PP = oP) || void 0 === PP || PP.render(NP.getDeltaTime())
+       })), KP = null === WP ? null : qP(WP).catch((PP => (console.error(`Mob preview: could not load ${WP}`, PP), null)));
+       return Promise.all([kP(fP), KP, TP(FP().Rp, DP)]).then((PP => {
+         var JP, RP, AP, TP;
+         let [NP, cP, kP] = PP;
+         if (rP) return;
+         const qP = (0, HP.h)().og.aU,
+           {
+             hitBoxDimensions: dP
+           } = (0, IP.g)(fP),
+           KP = mP / Math.max(dP.height, dP.width);
+         if (XP = (0, pP.h)(fP, KP * nP, !0, !0), qP.setPosition(XP, xP, -dP.height * KP / 2 + (null !== (JP = null === lP || void 0 === lP ? void 0 : lP.lift) && void 0 !== JP ? JP : 0) * eP(), 0), qP.setRotationEulerY(XP, OP), NP.meshApi instanceof aP.e && DP.length > 0) {
+ ... (50 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L217-L225` → after: `L348-L360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L348-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/192.js#L348-L360) · [Before (L217-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/192.js#L217-L225)

```diff
-         claim: Lb,
-         onClaim: Qb
-       } = bb;
-       const {
-         t: Yb,
-         selectedLanguage: Vb
-       } = (0, Hb.F)(), Sb = Vb.code, rb = (0, sb.i)(Lb.keys.join()), fb = Lb.keys.length, mb = fb > 0, Ab = (0, ab.M)(Yb, Sb, Lb.xp);
-       let Fb = null;
-       if (Lb.inGames > 0) {
+         mobType: JP,
+         variation: RP,
+         metaInfo: AP,
+         tamed: fP
+       } = PP, sP = !1, SP = null, GP = 0;
+       const lP = (0, HP.h)(),
+         wP = lP.og.aU,
+         IP = PP => {
+           GP += XP * (PP / 1e3) % (2 * Math.PI), wP.setRotationEulerY(SP, GP)
+         };
+       return kP(JP).then((PP => {
+         if (sP) return;
+         SP = (0, pP.h)(JP, rP, !0, !0), wP.setPosition(SP, 0, -rP, 0), PP.meshApi.updateVariation(SP, JP, RP);
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L227` → after: `L362-L365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L362-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/192.js#L362-L365) · [Before (L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/192.js#L227)

```diff
-           count: Lb.inGames.toLocaleString(Sb)
+           wool: "Sheared" !== AP,
+           saddle: "Saddled" === AP,
+           antlers: "Antlers" === AP,
+           collar: fP
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L229-L232` → after: `L367-L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L367-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/192.js#L367-L447) · [Before (L229-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/192.js#L229-L232)

```diff
-         Fb = null === Lb.inGameScope ? Yb(mb ? "achievements:profileClaimMoreInGames" : "achievements:profileClaimInGames", bb) : Yb(mb ? "achievements:profileClaimMoreInGame" : "achievements:profileClaimInGame", {
-           ...bb,
-           game: (0, ab.u)(Yb, Lb.inGameScope)
-         })
+         for (const [JP, RP] of Object.entries(GP)) wP.hasGroup(SP, JP) && PP.meshApi.setMeshGroupVisibility(SP, JP, RP);
+         wP.set(SP, "aOpacity", 1), lP.on("renderTickBegin", IP)
+       })).catch((PP => {
+         console.error(`Pet preview: could not load ${JP}`, PP)
+       })), () => {
+         sP = !0, lP.off("renderTickBegin", IP), null !== SP && wP.delete(SP)
+       }
+     }
+     class QP {
+       constructor(PP, JP) {
+         this.place = JP, this.remove = null;
+         const {
+           engine: RP,
+           Rp: AP,
+           canvas: fP
+         } = FP();
+ ... (65 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L256-L278` → after: `L452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/192.js#L452) · [Before (L256-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/192.js#L256-L278)

```diff
-       let {
-         player: Lb,
-         isOwnProfile: Qb
-       } = bb;
-       const Yb = (0, wb.h)((0, wb.c)(Lb));
-       return (0, Xb.jsx)(Pb, {
-         state: Yb,
-         isOwnProfile: Qb,
-         onClaim: rb.e,
-         onSeeAll: bb => {
-           ! function(bb, Lb) {
-             let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-             mb.NotificationProvider.showCustomPopup({
-               body: (0, Xb.jsx)(Gb, {
-                 player: bb,
-                 own: Lb,
- ... (7 more removed lines; see GitHub link above)
+       return new QP(PP, dP)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L282-L314` → after: `L456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/192.js#L456) · [Before (L282-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/192.js#L282-L314)

```diff
-       var Lb;
-       let {
-         state: Qb,
-         isOwnProfile: Yb,
-         onClaim: Vb,
-         onSeeAll: Sb
-       } = bb;
-       const {
-         t: rb
-       } = (0, Hb.F)(), fb = "loaded" === Qb.status ? Qb.response.achView : void 0;
-       if (null === fb || fb && !(0, lb.q)(fb, Yb)) return null;
-       const mb = "loaded" === Qb.status && Yb ? Qb.response.achOwnClaimable : null;
-       return (0, Xb.jsxs)("section", {
-         className: "PlayerProfileAchievements",
-         children: [(0, Xb.jsx)("h2", {
-           className: "PlayerProfileAchievementsTitle SmallTextBold",
- ... (17 more removed lines; see GitHub link above)
+       return new CP(PP)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L318-L393` → after: `L460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/192.js#L460) · [Before (L318-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/192.js#L318-L393)

```diff
-       var Lb;
-       let {
-         view: Qb,
-         isOwnProfile: rb,
-         claim: fb,
-         onClaim: mb,
-         onSeeAll: Ab
-       } = bb;
-       const {
-         t: Fb,
-         selectedLanguage: wb
-       } = (0, Hb.F)(), [Gb, Tb] = (0, Yb.useState)(!1), Nb = (0, ib.d)(Qb.achShowcase), sb = (0, lb.i)(Qb), zb = (0, lb.f)(sb.length), Pb = (0, lb.c)(Qb);
-       return (0, Xb.jsxs)("div", {
-         className: "PlayerProfileAchievementsBody",
-         children: [Vb.b && (0, Xb.jsx)(Sb.c, {
-           level: (0, Vb.g)(null !== (Lb = Qb.achXp) && void 0 !== Lb ? Lb : 0),
- ... (60 more removed lines; see GitHub link above)
+       return new QP(PP, BP)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L396` → after: `L463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/192.js#L463) · [Before (L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/192.js#L396)

```diff
-   39696: (bb, Lb, Qb) => {
+   42845: (PP, JP, RP) => {
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L398-L403` → after: `L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/192.js#L465) · [Before (L398-L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/192.js#L398-L403)

```diff
-       c: () => wb,
-       e: () => fb,
-       f: () => Fb,
-       i: () => mb,
-       m: () => Sb,
-       q: () => rb
+       b: () => jP
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L405-L407` → after: `L467-L471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L467-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/192.js#L467-L471) · [Before (L405-L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/192.js#L405-L407)

```diff
-     var Yb = Qb(39652),
-       Vb = Qb(39650),
-       Hb = Qb(39660);
+     var AP = RP(41101),
+       fP = RP(41215),
+       sP = RP(41199),
+       SP = RP(41113),
+       GP = RP(41104);
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L410` → after: `L474-L484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L474-L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/192.js#L474-L484) · [Before (L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/192.js#L410)

```diff
-       return bb.achRecent.length > 0 || bb.achSets.some((bb => bb.achUnlocked > 0))
+       return `\n\t\t\t\t${(0,GP.z)(PP,"mat2","rotate",[{name:"ang",type:"float"}],`\
+       n\ t\ t\ t\ t\ t$ {
+         (0, GP.C)(PP, "float", "s", "sin(ang)")
+       }\
+       n\ t\ t\ t\ t\ t$ {
+         (0, GP.C)(PP, "float", "c", "cos(ang)")
+       }\
+       n\ t\ t\ t\ t\ treturn $ {
+         (0, GP.q)(PP, "mat2", "c", "s", "-s", "c")
+       };\
+       n\ t\ t\ t\ t`)}\n\t\t\t`
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L414-L415` → after: `L488-L491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L488-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/192.js#L488-L491) · [Before (L414-L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/192.js#L414-L415)

```diff
-       var Qb;
-       return Lb || (null !== (Qb = bb.achXp) && void 0 !== Qb ? Qb : 0) > 0 || Sb(bb)
+       let RP = (0, GP.Nb)(PP, "skele" + (JP - 1));
+       for (let fP = JP - 2; fP >= 0; fP--) RP = (0, GP.Fb)(PP, `boneIdx == ${fP}`, (0, GP.Nb)(PP, `skele${fP}`), RP);
+       const AP = "bone.yz + rotate(bone.x) * pivot - pivot";
+       return `\n\t\t\t\t${(0,GP.C)(PP,"int","boneIdx",(0,GP.Ib)(PP,"BLOXD_CAPE_MAX_Y - positionUpdated.y"))}\n\t\t\t\t${(0,GP.C)(PP,"vec3","bone",RP)}\n\t\t\t\t${(0,GP.C)(PP,"vec2","pivot",(0,GP.q)(PP,"vec2","0.0",`${(0,GP.Yb)(PP,"position")}.z`))}\n\t\t\t\t${(0,GP.db)(PP)?`posit … [truncated]
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L419-L434` → after: `L495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/192.js#L495) · [Before (L419-L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/192.js#L419-L434)

```diff
-       let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Yb.e;
-       const Qb = [],
-         Sb = [];
-       let rb = 0;
-       for (const Yb of bb) {
-         const bb = Lb.getDefinition(Yb);
-         bb && (Lb.isClaimableIn(Yb, []) ? (Qb.push(Yb), rb += (0, Vb._)(bb)) : Sb.push((0, Hb.n)(Yb).scope))
-       }
-       if (0 === Qb.length && 0 === Sb.length) return null;
-       const fb = new Set(Sb);
-       return {
-         keys: Qb,
-         xp: rb,
-         inGames: Sb.length,
-         inGameScope: 1 === fb.size ? [...fb][0] : null
-       }
+       return `\n\t\t\t\t#ifdef NORMAL\n\t\t\t\tnormalUpdated = ${(0,GP.q)(PP,"vec3","normalUpdated.x","rotate(bone.x) * normalUpdated.yz")};\n\t\t\t\t#endif\n\t\t`
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L437-L438` → after: `L633-L634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L633-L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/192.js#L633-L634) · [Before (L437-L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/192.js#L437-L438)

```diff
-     function mb(bb) {
-       return bb.achSets.filter((bb => bb.achScope !== Vb.db && bb.achUnlocked > 0)).sort(((bb, Lb) => Lb.achUnlocked - bb.achUnlocked || Lb.achUnlocked / Lb.achTotal - bb.achUnlocked / bb.achTotal))
+     function SP() {
+       return sP
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L443` → after: `L638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/192.js#L638) · [Before (L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/192.js#L443)

```diff
-       return bb > Ab + 1 ? Ab : bb
+       PP !== sP && (sP = PP, AP.m.lg(fP, PP))
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L446-L447` → after: `L641-L642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L641-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/192.js#L641-L642) · [Before (L446-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/192.js#L446-L447)

```diff
-     function wb(bb) {
-       return bb.achRecent.filter((Lb => null === Lb.achKey || !bb.achShowcase.includes(Lb.achKey)))
+     function lP(PP, JP) {
+       return null !== PP && null !== JP && PP > JP
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L450` → after: `L645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/192.js#L645) · [Before (L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/192.js#L450)

```diff
-   11067: (bb, Lb, Qb) => {
+   45647: (PP, JP, RP) => {
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L455-L457` → after: `L651-L782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L651-L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/192.js#L651-L782) · [Before (L455-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/192.js#L455-L457)

```diff
-     var Yb = Qb(23),
-       Vb = Qb(1676),
-       Hb = Qb(111);
+     var AP = RP(44819),
+       fP = RP(45650),
+       sP = RP(45692),
+       SP = RP(45655),
+       GP = RP(41761),
+       lP = RP(41763),
+       wP = RP(41769),
+       IP = RP(41773),
+       gP = RP(41183),
+       jP = RP(41137),
+       vP = RP(41139),
+       yP = RP(45657),
+       zP = RP(41113),
+       pP = RP(41131),
+       xP = RP(41104);
+ 
+ ... (116 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L459-L477` → after: `L784-L871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L784-L871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/192.js#L784-L871) · [Before (L459-L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/192.js#L459-L477)

```diff
-       blockMined: {
-         pattern: [18],
-         priority: 1,
-         minGapMs: 120
-       },
-       hitLanded: {
-         pattern: [20],
-         priority: 2,
-         minGapMs: 80
-       },
-       damageTaken: {
-         pattern: [45],
-         priority: 3,
-         minGapMs: 250
-       },
-       fishBite: {
- ... (3 more removed lines; see GitHub link above)
+       Mesh: rP.d,
+       TransformNode: NP.c,
+       Ig: WP.e,
+       VertexBuffer: WP.f,
+       BoundingInfo: mP.c,
+       Cy: OP.Cy,
+       ArenaBuffer: kP,
+       SubMesh: oP.d,
+       VertexData: XP.b,
+       MirroredGeometry: FP.d,
+       meshFromArrays: FP.f,
+       plainMeshFromArrays: FP.j
+     };
+     (0, cP.g)(qP);
+     var eP = RP(41237);
+     class dP extends(HP(IP.g)) {
+ ... (72 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L479-L482` → after: `L873-L874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L873-L874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/192.js#L873-L874) · [Before (L479-L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/192.js#L479-L482)

```diff
-       death: {
-         pattern: [60, 70, 120],
-         priority: 4,
-         minGapMs: 0
+       write: (PP, JP, RP) => {
+         (0, BP.Q)(PP.mirror, JP, RP)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L484-L487` → after: `L876-L879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L876-L879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/192.js#L876-L879) · [Before (L484-L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/192.js#L484-L487)

```diff
-       lockReady: {
-         pattern: [8],
-         priority: 2,
-         minGapMs: 0
+       addFeature: (PP, JP, RP) => {
+         const AP = tP.get(JP.feature);
+         if (!AP) throw new Error(`${JP.feature.name} has no plugin class (registerPluginClass)`);
+         new AP(PP.mirror, JP.state, ...RP)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L489-L492` → after: `L881-L919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L881-L919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/192.js#L881-L919) · [Before (L489-L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/192.js#L489-L492)

```diff
-       lockLocked: {
-         pattern: [15, 50, 15],
-         priority: 2,
-         minGapMs: 0
+       texture: (PP, JP, RP) => {
+         let {
+           url: AP,
+           noMipmap: fP,
+           invertY: sP,
+           samplingMode: GP,
+           data: lP,
+           sets: wP
+         } = RP;
+         if (!lP) {
+           const RP = new SP.d(AP, JP, fP, sP, GP, null, ((PP, JP) => {
+             (0, vP.M)(AP, (0, vP.W)(PP, JP))
+           }));
+           return Object.assign(RP, wP), void(0, vP.C)(PP, RP)
+         }
+         const IP = {},
+ ... (23 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L494-L497` → after: `L921-L933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L921-L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/192.js#L921-L933) · [Before (L494-L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/192.js#L494-L497)

```diff
-       autorunLedgeStop: {
-         pattern: [40],
-         priority: 3,
-         minGapMs: 0
+       cube: (PP, JP, RP) => {
+         let {
+           rootUrl: AP,
+           files: sP,
+           noMipmap: GP,
+           luminance: lP
+         } = RP;
+         const {
+           samplingMode: wP
+         } = PP.sampler, IP = wP === (0, vP.r)(GP) ? null : () => {
+           (0, BP.H)(gP, wP)
+         }, gP = new fP.c(AP, JP, null, GP, sP, IP, null, (0, vP.q)(lP));
+         gP.coordinatesMode = SP.d.SKYBOX_MODE, (0, vP.C)(PP, gP)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L499-L502` → after: `L935-L950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L935-L950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/192.js#L935-L950) · [Before (L499-L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/192.js#L499-L502)

```diff
-       badgePickedUp: {
-         pattern: [10],
-         priority: 1,
-         minGapMs: 0
+       canvas: (PP, JP, RP) => {
+         let {
+           width: AP,
+           height: fP,
+           mipmaps: GP,
+           samplingMode: lP,
+           hasAlpha: wP = !1,
+           wrap: IP = SP.d.CLAMP_ADDRESSMODE
+         } = RP;
+         const gP = new sP.d(JP, {
+           width: AP,
+           height: fP
+         }, PP, GP, lP);
+         gP.hasAlpha = wP, gP.wrapU = IP, gP.wrapV = IP;
+         const jP = (0, BP.z)(gP);
+         return (0, BP.A)(jP, gP), jP
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L504-L511` → after: `L952-L971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L952-L971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/192.js#L952-L971) · [Before (L504-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/192.js#L504-L511)

```diff
-     };
- 
-     function rb() {
-       return (0, Hb.isMobile)() && "function" === typeof navigator.vibrate
-     }
-     const fb = new class {
-       constructor(bb) {
-         this.deps = bb, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
+     })
+   },
+   45689: (PP, JP, RP) => {
+     RP.d(JP, {
+       d: () => IP,
+       f: () => gP,
+       j: () => jP
+     });
+     var AP = RP(45675),
+       fP = RP(44616),
+       sP = RP(44857),
+       SP = RP(44972),
+       GP = RP(45680),
+       lP = RP(44969),
+       wP = RP(41282);
+     class IP extends SP.c {
+ ... (4 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L513` → after: `L973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/192.js#L973) · [Before (L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/192.js#L513)

```diff
-       play(bb, Lb) {
+       link(PP) {
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L515-L528` → after: `L975-L1098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L975-L1098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/192.js#L975-L1098) · [Before (L515-L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/192.js#L515-L528)

```diff
-         if (!this.deps.enabled()) return;
-         const Yb = Sb[bb],
-           Vb = null !== Lb && void 0 !== Lb ? Lb : Yb.pattern;
-         if (null === Vb) return void console.warn("No vibration pattern for", bb);
-         const Hb = this.deps.now();
-         Hb - this.lastAnyAt < 40 && Yb.priority < this.playingPriority || Hb - (null !== (Qb = this.lastAt.get(bb)) && void 0 !== Qb ? Qb : -1 / 0) < Yb.minGapMs || Hb < this.playingUntil && Yb.priority < this.playingPriority || (this.lastAt.set(bb, Hb), this.lastAnyAt = Hb, this … [truncated]
-       }
-     }({
-       vibrate: bb => {
-         navigator.vibrate([...bb])
-       },
-       now: () => performance.now(),
-       enabled: () => rb() && Yb.c.get("isTouchScreen") && Yb.c.get("clientEscMenuOptions").vibration && !(0, Vb.f)()
-     })
+         (0, wP.q)(PP), this.model = PP, null === (JP = this.onLinked) || void 0 === JP || JP.call(this, PP)
+       }
+       relink() {
+         this.release();
+         const PP = [];
+         for (const fP of Object.values(this._vertexBuffers))
+           if (!fP.getIsInstanced()) {
+             const {
+               byteOffset: JP,
+               byteStride: RP,
+               type: AP,
+               normalized: sP
+             } = fP;
+             PP.push({
+               kind: fP.getKind(),
+               data: fP.getData(),
+ ... (108 more added lines; see GitHub link above)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L530` → after: `L1100-L1124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R1100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L1100-L1124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/192.js#L1100-L1124) · [Before (L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/192.js#L530)

```diff
-   36931: (bb, Lb, Qb) => {
+   45669: (PP, JP, RP) => {
+     function AP(PP, JP, RP) {
+       const AP = JP * JP * 4,
+         fP = PP[0].layers,
+         sP = fP * (PP.length - 1) + PP[PP.length - 1].layers,
+         SP = new Uint8Array(sP * AP);
+       PP.forEach(((JP, RP) => {
+         const sP = RP + 1 < PP.length ? Math.min(JP.layers, fP) : JP.layers;
+         SP.set(new Uint8Array(JP.pixels.buffer, JP.pixels.byteOffset, sP * AP), RP * fP * AP)
+       }));
+       const GP = Math.max(1, Math.min(sP, RP || sP));
+       if (GP === sP) return [{
+         pixels: SP,
+         layers: sP
+       }];
+       const lP = [];
+ ... (9 more added lines; see GitHub link above)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L532` → after: `L1126-L1127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R1126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L1126-L1127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/192.js#L1126-L1127) · [Before (L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/192.js#L532)

```diff
-       d: () => Yb
+       e: () => AP,
+       g: () => sP
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L534` → after: `L1129-L1146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R1129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L1129-L1146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/192.js#L1129-L1146) · [Before (L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/192.js#L534)

```diff
-     const Yb = 10
+     const fP = new WeakMap;
+ 
+     function sP(PP, JP, RP) {
+       var AP, sP;
+       const SP = null !== (AP = fP.get(PP)) && void 0 !== AP ? AP : new Map;
+       fP.set(PP, SP);
+       const GP = null !== (sP = SP.get(JP[0])) && void 0 !== sP ? sP : [];
+       SP.set(JP[0], GP);
+       const lP = GP.find((PP => PP.urls.length === JP.length && PP.urls.every(((PP, RP) => PP === JP[RP]))));
+       if (lP) return lP.built;
+       const wP = {
+         urls: [...JP],
+         built: RP()
+       };
+       return GP.push(wP), wP.built.catch((() => {
+         GP.splice(GP.indexOf(wP), 1)
+ ... (2 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/193.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/193.js` (43 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081)

#### 1. `bundles/preprod.bloxd.io/chunks/js/193.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/193.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/193.js#L2)

```diff
- export const ids = [193];
+ export const ids = [193, 254];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/193.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/193.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/193.js#L4)

```diff
-   42765: (bb, Lb, Qb) => {
+   39909: (PP, JP, RP) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/193.js` (Changed code · before: `L7` → after: `L7-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081) · [After (L7-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/193.js#L7-L8) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/193.js#L7)

```diff
-       i: () => Sb
+       g: () => vP,
+       h: () => zP
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/193.js` (Changed code · before: `L9-L10` → after: `L10-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081) · [After (L10-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/193.js#L10-L18) · [Before (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/193.js#L9-L10)

```diff
-     var Yb = Qb(30);
-     let Vb = !1;
+     var AP = RP(1337),
+       fP = RP.n(AP),
+       sP = RP(4063),
+       SP = RP(39921),
+       GP = RP(39937),
+       lP = RP(1442),
+       wP = RP(39917),
+       IP = RP(39930),
+       gP = RP(1536);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/193.js` (Changed code · before: `L12-L13` → after: `L20-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081) · [After (L20-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/193.js#L20-L39) · [Before (L12-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/193.js#L12-L13)

```diff
-     function Hb() {
-       return Vb
+     function jP(PP) {
+       let {
+         achievementKey: JP,
+         unlockedAt: RP
+       } = PP;
+       const {
+         t: AP,
+         selectedLanguage: fP
+       } = (0, lP.A)(), GP = (0, sP.i)(JP), jP = SP.g.getDefinition(JP);
+       if (!GP || !jP) return null;
+       const vP = null === RP ? jP.title : `${jP.title}\n${AP("achievements:unlockedOn",{date:(0,IP.c)(fP.code,RP)})}`;
+       return (0, gP.jsx)("span", {
+         className: "UnlockedAchievementIcon",
+         title: vP,
+         children: (0, gP.jsx)(wP.b, {
+           scope: GP.scope,
+ ... (4 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/193.js` (Changed code · before: `L17-L55` → after: `L43-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081) · [After (L43-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/193.js#L43-L68) · [Before (L17-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/193.js#L17-L55)

```diff
-       Vb !== bb && (Vb = bb, Yb.i.YF("replayViewer|videoExportChanged"))
-     }
-   },
-   39730: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       d: () => Ab,
-       f: () => rb,
-       i: () => mb,
-       j: () => fb,
-       k: () => lb
-     });
-     var Yb = Qb(753),
-       Vb = Qb(2184),
-       Hb = Qb(6817);
-     class Sb {
-       constructor(bb, Lb) {
- ... (23 more removed lines; see GitHub link above)
+       var JP;
+       let {
+         unlock: RP,
+         onPick: AP
+       } = PP;
+       const {
+         t: fP
+       } = (0, lP.A)(), sP = null === RP.achKey ? null : SP.g.getDefinition(RP.achKey);
+       if (null !== RP.achKey && !sP) return null;
+       const GP = null !== RP.achKey ? (0, gP.jsx)(jP, {
+         achievementKey: RP.achKey,
+         unlockedAt: RP.achUnlockedAt
+       }) : (0, gP.jsx)("span", {
+         className: "UnlockedAchievementIcon",
+         title: fP("achievements:secretTitle"),
+         children: (0, gP.jsx)(yP, {
+ ... (10 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/193.js` (Changed code · before: `L93` → after: `L72-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081) · [After (L72-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/193.js#L72-L80) · [Before (L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/193.js#L93)

```diff
-       return "js" === bb ? Ab.jsClient : Ab.wasmClient
+       let {
+         scope: JP
+       } = PP;
+       return (0, gP.jsx)(wP.b, {
+         scope: JP,
+         id: "",
+         locked: !1,
+         hidden: !0
+       })
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/193.js` (Changed code · before: `L95-L98` → after: `L82-L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081) · [After (L82-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/193.js#L82-L84) · [Before (L95-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/193.js#L95-L98)

```diff
-     class ab {
-       constructor() {
-         this.steps = new Sb(rb, Fb), this.events = new Sb(Xb.length, Fb), this.frames = new Sb(Gb.length, Fb), this.cameraSets = new Sb(Hb.e, 256), this.changes = new Sb(kb.length, 256)
-       }
+ 
+     function zP(PP) {
+       return SP.g.getKnownKeys(PP)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/193.js` (Changed code · before: `L100-L196` → after: `L86-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081R86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081) · [After (L86-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/193.js#L86-L128) · [Before (L100-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/193.js#L100-L196)

```diff
-     const lb = new class {
-       constructor() {
-         this.rings = null, this.sample = new Float64Array(Xb.length), this.startedClient = null, this.startedAtMs = 0
-       }
-       get client() {
-         return this.startedClient
-       }
-       start(bb, Lb) {
-         this.startedClient = bb, this.startedAtMs = performance.now(), null !== this.rings ? this.change(ib(bb)) : Lb && this.allocate()
-       }
-       lockGained() {
-         this.allocate(), this.change(Ab.lockGained)
-       }
-       allocate() {
-         null === this.rings && (this.rings = new ab, null !== this.startedClient && this.changeAt(this.startedAtMs, ib(this.startedClient), 1))
-       }
- ... (81 more removed lines; see GitHub link above)
+ 
+     function pP(PP) {
+       let {
+         showcase: JP,
+         compact: RP = !1,
+         showsEmptySlots: AP = !1,
+         onPick: sP
+       } = PP;
+       const lP = zP(JP);
+       return (0, gP.jsx)("div", {
+         className: fP()("AchievementShowcaseBanner", {
+           Compact: RP
+         }),
+         children: Array.from({
+           length: AP ? GP.d : lP.length
+         }, ((PP, JP) => {
+ ... (27 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/193.js` (Changed code · before: `L199` → after: `L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081R131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081) · [After (L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/193.js#L131) · [Before (L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/193.js#L199)

```diff
-   39721: (bb, Lb, Qb) => {
+   55571: (PP, JP, RP) => {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/193.js` (Changed code · before: `L201-L205` → after: `L133-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081R133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081) · [After (L133-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/193.js#L133-L134) · [Before (L201-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/193.js#L201-L205)

```diff
-       LOOK_DEBUG_HEADER: () => Ab,
-       endLookDebugTake: () => ib,
-       noteLookDroppedCopy: () => ab,
-       saveLookCapture: () => lb,
-       startLookDebug: () => kb
+       PlayerProfileAchievements: () => hP,
+       default: () => TP
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/193.js` (Changed code · before: `L207-L213` → after: `L136-L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081R136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081) · [After (L136-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/193.js#L136-L147) · [Before (L207-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/193.js#L207-L213)

```diff
-     var Yb = Qb(6817),
-       Vb = Qb(4419),
-       Hb = Qb(2364);
-     const Sb = new Map(Object.entries(Yb.j).map((bb => {
-       let [Lb, Qb] = bb;
-       return [Qb, Lb]
-     })));
+     RP(39906);
+     var AP = RP(71),
+       fP = RP(39953),
+       sP = RP(1442),
+       SP = RP(45547),
+       GP = RP(45555),
+       lP = RP(45553),
+       wP = RP(1658),
+       IP = RP(45476),
+       gP = RP(45480),
+       jP = RP(39941),
+       vP = RP(1536);
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/193.js` (Changed code · before: `L216-L220` → after: `L150-L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081R150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081) · [After (L150-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/193.js#L150-L164) · [Before (L216-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/193.js#L216-L220)

```diff
-       return (0, Hb.H)(bb).toFixed(1)
-     }
- 
-     function fb(bb, Lb) {
-       return `camera set by ${Sb.get(bb[Lb+1])}: heading ${`${rb(bb[Lb+2])} -> ${rb(bb[Lb+4])}`} deg, pitch ${`${rb(bb[Lb+3])} -> ${rb(bb[Lb+5])}`} deg, at ${bb[Lb].toFixed(1)} ms`
+       let {
+         player: JP,
+         own: RP,
+         openOnKey: AP
+       } = PP;
+       const fP = (0, jP.f)({
+         ...(0, jP.b)(JP),
+         achAll: !0
+       });
+       return (0, vP.jsx)(zP, {
+         name: JP.name,
+         state: fP,
+         own: RP,
+         openOnKey: AP
+       })
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/193.js` (Changed code · before: `L226` → after: `L168-L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081R168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081) · [After (L168-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/193.js#L168-L206) · [Before (L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/193.js#L226)

```diff
-       return Number.isFinite(bb) ? String(Math.round(10 * bb) / 10) : String(bb)
+       let {
+         name: JP,
+         state: RP,
+         own: AP = null,
+         openOnKey: fP = null
+       } = PP;
+       const {
+         t: GP
+       } = (0, sP.A)(), wP = (0, IP.c)(), jP = "loaded" === RP.status ? RP.response : null, yP = (0, lP.h)(jP, AP), {
+         snapshot: zP
+       } = yP, pP = {
+         claims: yP.claims,
+         saveShowcase: yP.saveShowcase,
+         rarities: wP,
+         friends: null
+       };
+ ... (23 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/193.js` (Changed code · before: `L230-L369` → after: `L216-L232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081R216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081) · [After (L216-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/193.js#L216-L232) · [Before (L230-L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/193.js#L230-L369)

```diff
-       return Number.isFinite(bb) ? bb.toFixed(1) : String(bb)
-     }
-     class Xb {
-       constructor() {
-         this.frames = 0, this.looked = 0, this.idle = 0, this.S_ = 0, this.pastLimit = 0, this.lockSkips = 0, this.Gk = 0, this.lost = 0, this.dropped = 0, this.longFrames = 0, this.dtMin = 1 / 0, this.dtMax = 0, this.dtSum = 0, this.raw = [0, 0], this.rawFrames = 0, this.turned  … [truncated]
-       }
-       moved() {
-         return this.events > 0 || 0 !== this.raw[0] || 0 !== this.raw[1] || this.lockSkips > 0 || this.S_ > 0 || this.dropped > 0 || this.cameraSets > 0
-       }
-       unlooked() {
-         return this.locklessFrames > 0 && this.pointerMoves >= 2 && 0 === this.rawFrames
-       }
-       inputWorthLogging() {
-         return this.locklessFrames > 0 || this.unpointedDrops > 0 || this.menuDrops > 0 || this.frozenDrops > 0
-       }
-       hasEvent() {
- ... (124 more removed lines; see GitHub link above)
+       let {
+         claim: JP,
+         onClaim: RP
+       } = PP;
+       const {
+         t: AP,
+         selectedLanguage: fP
+       } = (0, sP.A)(), SP = fP.code, GP = (0, nP.m)(JP.keys.join()), lP = JP.keys.length, wP = lP > 0, IP = (0, LP.P)(AP, SP, JP.xp);
+       let gP = null;
+       if (JP.inGames > 0) {
+         const PP = {
+           count: JP.inGames.toLocaleString(SP)
+         };
+         gP = null === JP.inGameScope ? AP(wP ? "achievements:profileClaimMoreInGames" : "achievements:profileClaimInGames", PP) : AP(wP ? "achievements:profileClaimMoreInGame" : "achievements:profileClaimInGame", {
+           ...PP,
+           game: (0, LP.A)(AP, JP.inGameScope)
+ ... (1 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/193.js` (Changed code · before: `L375-L376` → after: `L256-L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081R256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081) · [After (L256-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/193.js#L256-L278) · [Before (L375-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/193.js#L375-L376)

```diff
-       let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-       return Tb ??= new Gb, Tb.start(bb, Lb), Tb.record
+       let {
+         player: JP,
+         isOwnProfile: RP
+       } = PP;
+       const AP = (0, jP.f)((0, jP.b)(JP));
+       return (0, vP.jsx)(hP, {
+         state: AP,
+         isOwnProfile: RP,
+         onClaim: GP.e,
+         onSeeAll: PP => {
+           ! function(PP, JP) {
+             let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+             wP.NotificationProvider.showCustomPopup({
+               body: (0, vP.jsx)(yP, {
+                 player: PP,
+                 own: JP,
+ ... (7 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/193.js` (Changed code · before: `L379` → after: `L281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081R281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081) · [After (L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/193.js#L281) · [Before (L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/193.js#L379)

```diff
-     function ib() {
+     function hP(PP) {
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/193.js` (Changed code · before: `L381` → after: `L283-L314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081R283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081) · [After (L283-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/193.js#L283-L314) · [Before (L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/193.js#L381)

```diff
-       null === (bb = Tb) || void 0 === bb || bb.endTake()
+       let {
+         state: RP,
+         isOwnProfile: AP,
+         onClaim: fP,
+         onSeeAll: SP
+       } = PP;
+       const {
+         t: GP
+       } = (0, sP.A)(), lP = "loaded" === RP.status ? RP.response.achView : void 0;
+       if (null === lP || lP && !(0, HP.l)(lP, AP)) return null;
+       const wP = "loaded" === RP.status && AP ? RP.response.achOwnClaimable : null;
+       return (0, vP.jsxs)("section", {
+         className: "PlayerProfileAchievements",
+         children: [(0, vP.jsx)("h2", {
+           className: "PlayerProfileAchievementsTitle SmallTextBold",
+           children: GP("achievements:tab")
+ ... (16 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/193.js` (Changed code · before: `L384-L388` → after: `L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081R317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081) · [After (L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/193.js#L317) · [Before (L384-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/193.js#L384-L388)

```diff
-     function ab() {
-       var bb;
-       null === (bb = Tb) || void 0 === bb || bb.droppedCopy()
-     }
-     async function lb(bb) {
+     function aP(PP) {
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/193.js` (Changed code · before: `L390` → after: `L319-L325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081R319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081) · [After (L319-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/193.js#L319-L325) · [Before (L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/193.js#L390)

```diff
-       null === (Lb = Tb) || void 0 === Lb || Lb.takeRecords();
+       let {
+         view: RP,
+         isOwnProfile: GP,
+         claim: lP,
+         onClaim: wP,
+         onSeeAll: IP
+       } = PP;
```
