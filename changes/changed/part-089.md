# Changed — Bundle Modifications Report (Part 089 / 133)

- **Updated at**: `2026-12-10T00:50 JST`
- **Part**: `89 / 133` (**401** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 088](part-088.md) · [Part 090 →](part-090.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (i61msn.7a9e44af → 8wx45.6e265ffb · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (35 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18)

#### 26. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L254` → after: `L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L254) · [Before (L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L254)

```diff
-       return `${Math.floor(PP/60)}:${String(PP%60).padStart(2,"0")}`
+       return `${Math.floor(tt/60)}:${String(tt%60).padStart(2,"0")}`
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L263` → after: `L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L263) · [Before (L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L263)

```diff
-           RP((JP => (null === JP || void 0 === JP ? void 0 : JP.endsAt) === PP && JP.value === AP ? JP : {
+           ht((pt => (null === pt || void 0 === pt ? void 0 : pt.endsAt) === tt && pt.value === Lt ? pt : {
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L282-L285` → after: `L282-L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L282-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L282-L285) · [Before (L282-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L282-L285)

```diff
-   11053: (PP, JP, RP) => {
-     RP.d(JP, {
-       d: () => sP,
-       e: () => fP
+   11320: (tt, pt, ht) => {
+     ht.d(pt, {
+       b: () => At,
+       d: () => Rt
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L302` → after: `L302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L302) · [Before (L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L302)

```diff
-   42497: (PP, JP, RP) => {
+   42778: (tt, pt, ht) => {
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L308` → after: `L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L308) · [Before (L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L308)

```diff
-       } = RP, SP = null !== (AP = PP.text) && void 0 !== AP ? AP : PP, GP = (SP.x / 100 - .5) * fP, lP = (SP.y / 100 - .5) * sP, wP = fP / 2 - JP.x;
+       } = ht, bt = null !== (Lt = tt.text) && void 0 !== Lt ? Lt : tt, Ut = (bt.x / 100 - .5) * Rt, Gt = (bt.y / 100 - .5) * At, et = Rt / 2 - pt.x;
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L313` → after: `L313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L313) · [Before (L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L313)

```diff
-       const IP = Math.min(0 === GP ? 1 / 0 : wP / Math.abs(GP), lP > 0 ? (sP / 2 - JP.bottom) / lP : lP < 0 ? (JP.top - sP / 2) / lP : 1 / 0);
+       const kt = Math.min(0 === Ut ? 1 / 0 : et / Math.abs(Ut), Gt > 0 ? (At / 2 - pt.bottom) / Gt : Gt < 0 ? (pt.top - At / 2) / Gt : 1 / 0);
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L324-L326` → after: `L409-L631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L409-L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L409-L631) · [Before (L324-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L324-L326)

```diff
-     })
-   },
-   39959: (PP, JP, RP) => {
+     });
+     var Lt = ht(97);
+     class Rt {
+       constructor(tt, pt) {
+         this.api = tt, this.style = pt, this.tier = void 0, this.boxHalfExtents = void 0, this.system = null, this.at = [0, 0, 0], this.last = [0, 0, 0], this.budget = 0, this.lastMs = 0, this.roofed = !1, this.nextRoofCheckMs = 0, this.tier = (0, Lt.isMobile)() ? pt.touch : pt.d … [truncated]
+         const {
+           half: ht,
+           low: Rt,
+           high: At
+         } = pt.box;
+         this.boxHalfExtents = [ht, (At - Rt) / 2, ht]
+       }
+       onAfterRender(tt) {
+         let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
+         const ht = performance.now(),
+           Lt = 0 === this.lastMs ? 0 : Math.min(ht - this.lastMs, 250) / 1e3;
+ ... (207 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L329-L331` → after: `L634-L801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L634-L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L634-L801) · [Before (L329-L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L329-L331)

```diff
-       c: () => sP
-     });
-     var AP = RP(71);
+       c: () => ft,
+       d: () => rt,
+       e: () => Tt,
+       g: () => Ot,
+       k: () => kt
+     });
+     var Lt = ht(64),
+       Rt = ht(1330),
+       At = ht.n(Rt),
+       bt = ht(2444),
+       Ut = ht(3896),
+       Gt = ht(1472),
+       et = ht(1504);
+ 
+     function kt() {
+       const tt = (0, bt.i)("hiddenPlayerNames");
+ ... (152 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L364-L367` → after: `L834-L837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L834-L837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L834-L837) · [Before (L364-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L364-L367)

```diff
-   42437: (PP, JP, RP) => {
-     RP.d(JP, {
-       b: () => SP,
-       e: () => sP
+   42711: (tt, pt, ht) => {
+     ht.d(pt, {
+       d: () => bt,
+       f: () => At
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L387` → after: `L857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L857) · [Before (L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L387)

```diff
-       AP.x === JP && AP.y === RP || (AP.x = JP, AP.y = RP, PP.style.translate = `${JP}vw ${RP}vh`)
+       Lt.x === pt && Lt.y === ht || (Lt.x = pt, Lt.y = ht, tt.style.translate = `${pt}vw ${ht}vh`)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js` (17 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5366e05f4ea14776226cc80aec2d384c8cb3f4d6a60567ab9711d4156866a484)

#### 1. `bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5366e05f4ea14776226cc80aec2d384c8cb3f4d6a60567ab9711d4156866a484R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5366e05f4ea14776226cc80aec2d384c8cb3f4d6a60567ab9711d4156866a484) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L4)

```diff
-   43829: (PP, JP, RP) => {
+   44131: (tt, pt, ht) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5366e05f4ea14776226cc80aec2d384c8cb3f4d6a60567ab9711d4156866a484R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5366e05f4ea14776226cc80aec2d384c8cb3f4d6a60567ab9711d4156866a484) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L8)

```diff
-     var AP = RP(37178);
+     var Lt = ht(37490);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js` (Changed code · before: `L12-L14` → after: `L12-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5366e05f4ea14776226cc80aec2d384c8cb3f4d6a60567ab9711d4156866a484R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5366e05f4ea14776226cc80aec2d384c8cb3f4d6a60567ab9711d4156866a484) · [After (L12-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L12-L14) · [Before (L12-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L12-L14)

```diff
-       if ("parenthetical-seconds" === JP) return ` (${PP}s)`;
-       const AP = `${Math.floor(PP/60)}:${(PP%60).toString().padStart(2,"0")}`;
-       return RP ? `${RP}${AP}` : AP
+       if ("parenthetical-seconds" === pt) return ` (${tt}s)`;
+       const Lt = `${Math.floor(tt/60)}:${(tt%60).toString().padStart(2,"0")}`;
+       return ht ? `${ht}${Lt}` : Lt
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js` (Changed code · before: `L22` → after: `L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5366e05f4ea14776226cc80aec2d384c8cb3f4d6a60567ab9711d4156866a484R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5366e05f4ea14776226cc80aec2d384c8cb3f4d6a60567ab9711d4156866a484) · [After (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L22) · [Before (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L22)

```diff
-       GP.content = [...null !== (SP = fP.baseNametag.content) && void 0 !== SP ? SP : [], {
+       Ut.content = [...null !== (bt = Rt.baseNametag.content) && void 0 !== bt ? bt : [], {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js` (Changed code · before: `L27` → after: `L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5366e05f4ea14776226cc80aec2d384c8cb3f4d6a60567ab9711d4156866a484R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5366e05f4ea14776226cc80aec2d384c8cb3f4d6a60567ab9711d4156866a484) · [After (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L27) · [Before (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L27)

```diff
-         str: `: ${(0,AP.b)(sP)}`
+         str: `: ${(0,Lt.b)(At)}`
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js` (Changed code · before: `L42` → after: `L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5366e05f4ea14776226cc80aec2d384c8cb3f4d6a60567ab9711d4156866a484R42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5366e05f4ea14776226cc80aec2d384c8cb3f4d6a60567ab9711d4156866a484) · [After (L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L42) · [Before (L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L42)

```diff
-         cg: PP => {
+         Pm: tt => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js` (Changed code · before: `L57` → after: `L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5366e05f4ea14776226cc80aec2d384c8cb3f4d6a60567ab9711d4156866a484R57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5366e05f4ea14776226cc80aec2d384c8cb3f4d6a60567ab9711d4156866a484) · [After (L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L57) · [Before (L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L57)

```diff
-             if ("content" === fP.location) gP.content = [...null !== (RP = fP.baseNametag.content) && void 0 !== RP ? RP : [], IP];
+             if ("content" === Rt.location) mt.content = [...null !== (ht = Rt.baseNametag.content) && void 0 !== ht ? ht : [], kt];
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js` (Changed code · before: `L108` → after: `L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5366e05f4ea14776226cc80aec2d384c8cb3f4d6a60567ab9711d4156866a484R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5366e05f4ea14776226cc80aec2d384c8cb3f4d6a60567ab9711d4156866a484) · [After (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L108) · [Before (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L108)

```diff
-   37178: (PP, JP, RP) => {
+   37490: (tt, pt, ht) => {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js` (Changed code · before: `L111` → after: `L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5366e05f4ea14776226cc80aec2d384c8cb3f4d6a60567ab9711d4156866a484R111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5366e05f4ea14776226cc80aec2d384c8cb3f4d6a60567ab9711d4156866a484) · [After (L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L111) · [Before (L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L111)

```diff
-       c: () => SP
+       e: () => bt
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js` (Changed code · before: `L302` → after: `L302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5366e05f4ea14776226cc80aec2d384c8cb3f4d6a60567ab9711d4156866a484R302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5366e05f4ea14776226cc80aec2d384c8cb3f4d6a60567ab9711d4156866a484) · [After (L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L302) · [Before (L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L302)

```diff
-           return RP >= 10 ? `${JP}${RP.toFixed(1).replace(/\.0$/,"")}` : `${JP}${RP.toFixed(2).replace(/\.?0+$/,"")}`
+           return ht >= 10 ? `${pt}${ht.toFixed(1).replace(/\.0$/,"")}` : `${pt}${ht.toFixed(2).replace(/\.?0+$/,"")}`
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js` (Changed code · before: `L306` → after: `L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5366e05f4ea14776226cc80aec2d384c8cb3f4d6a60567ab9711d4156866a484R306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5366e05f4ea14776226cc80aec2d384c8cb3f4d6a60567ab9711d4156866a484) · [After (L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L306) · [Before (L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L306)

```diff
-       const fP = JP < 0n ? -JP : JP,
+       const Rt = pt < 0n ? -pt : pt,
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js` (Changed code · before: `L309` → after: `L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5366e05f4ea14776226cc80aec2d384c8cb3f4d6a60567ab9711d4156866a484R309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5366e05f4ea14776226cc80aec2d384c8cb3f4d6a60567ab9711d4156866a484) · [After (L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L309) · [Before (L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L309)

```diff
-       if (SP.length <= RP) return `${sP}${SP}`;
+       if (bt.length <= ht) return `${At}${bt}`;
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js` (Changed code · before: `L311` → after: `L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5366e05f4ea14776226cc80aec2d384c8cb3f4d6a60567ab9711d4156866a484R311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5366e05f4ea14776226cc80aec2d384c8cb3f4d6a60567ab9711d4156866a484) · [After (L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L311) · [Before (L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L311)

```diff
-       if (GP < 3) return `${sP}${SP}`;
+       if (Ut < 3) return `${At}${bt}`;
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js` (Changed code · before: `L315` → after: `L315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5366e05f4ea14776226cc80aec2d384c8cb3f4d6a60567ab9711d4156866a484R315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5366e05f4ea14776226cc80aec2d384c8cb3f4d6a60567ab9711d4156866a484) · [After (L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L315) · [Before (L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L315)

```diff
-         return `${sP}${JP?`${PP}.${JP}`:PP}e${SP.length-1}`
+         return `${At}${pt?`${tt}.${pt}`:tt}e${bt.length-1}`
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js` (Changed code · before: `L322` → after: `L322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5366e05f4ea14776226cc80aec2d384c8cb3f4d6a60567ab9711d4156866a484R322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5366e05f4ea14776226cc80aec2d384c8cb3f4d6a60567ab9711d4156866a484) · [After (L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L322) · [Before (L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L322)

```diff
-       return vP = jP >= 100 ? Math.floor(jP).toString() : jP >= 10 ? jP.toFixed(1).replace(/\.0$/, "") : jP.toFixed(2).replace(/\.?0+$/, ""), `${sP}${vP}${wP}`
+       return Ot = Tt >= 100 ? Math.floor(Tt).toString() : Tt >= 10 ? Tt.toFixed(1).replace(/\.0$/, "") : Tt.toFixed(2).replace(/\.?0+$/, ""), `${At}${Ot}${et}`
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js` (Changed code · before: `L350` → after: `L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5366e05f4ea14776226cc80aec2d384c8cb3f4d6a60567ab9711d4156866a484R350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5366e05f4ea14776226cc80aec2d384c8cb3f4d6a60567ab9711d4156866a484) · [After (L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L350) · [Before (L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L350)

```diff
-           if (PP >= 1e3) return `${RP}${JP.toExponential(2).replace("e+","e")}`;
+           if (tt >= 1e3) return `${ht}${pt.toExponential(2).replace("e+","e")}`;
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js` (Changed code · before: `L352-L353` → after: `L352-L353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5366e05f4ea14776226cc80aec2d384c8cb3f4d6a60567ab9711d4156866a484R352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5366e05f4ea14776226cc80aec2d384c8cb3f4d6a60567ab9711d4156866a484) · [After (L352-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L352-L353) · [Before (L352-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L352-L353)

```diff
-           return sP = PP >= 100 ? Math.floor(PP).toString() : PP >= 10 ? PP.toFixed(1).replace(/\.0$/, "") : PP.toFixed(2).replace(/\.?0+$/, ""), `${RP}${sP}${fP}`
-         } return `${RP}${JP}`
+           return At = tt >= 100 ? Math.floor(tt).toString() : tt >= 10 ? tt.toFixed(1).replace(/\.0$/, "") : tt.toFixed(2).replace(/\.?0+$/, ""), `${ht}${At}${Rt}`
+         } return `${ht}${pt}`
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (137 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce)

#### 1. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L4)

```diff
-   41995: (PP, JP, RP) => {
+   42263: (tt, pt, ht) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L11-L14` → after: `L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L14) · [Before (L11-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L11-L14)

```diff
-       p: () => GP,
-       q: () => lP,
-       u: () => wP,
-       x: () => sP
+       p: () => At
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L47` → after: `L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L47) · [Before (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L47)

```diff
-   43232: (PP, JP, RP) => {
+   43523: (tt, pt, ht) => {
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L75` → after: `L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L75) · [Before (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L75)

```diff
-       e: () => fP
+       c: () => Rt
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L78` → after: `L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L78) · [Before (L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L78)

```diff
-   43223: (PP, JP, RP) => {
+   43514: (tt, pt, ht) => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L80-L81` → after: `L80-L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L80-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L80-L81) · [Before (L80-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L80-L81)

```diff
-       e: () => fP,
-       h: () => AP
+       c: () => Rt,
+       g: () => Lt
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L239` → after: `L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L239) · [Before (L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L239)

```diff
-   41167: (PP, JP, RP) => {
+   41419: (tt, pt, ht) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L241-L242` → after: `L241-L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L241-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L241-L242) · [Before (L241-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L241-L242)

```diff
-       c: () => sP,
-       f: () => wP,
+       b: () => At,
+       d: () => et,
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L244` → after: `L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L244) · [Before (L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L244)

```diff
-       l: () => SP
+       j: () => bt
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L246` → after: `L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L246) · [Before (L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L246)

```diff
-     var AP = RP(151);
+     var Lt = ht(131);
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L255` → after: `L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L255) · [Before (L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L255)

```diff
-       return null !== (JP = (0, AP.b)(SP, PP)) && void 0 !== JP ? JP : null
+       return null !== (pt = (0, Lt.b)(bt, tt)) && void 0 !== pt ? pt : null
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L260` → after: `L260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L260) · [Before (L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L260)

```diff
-       return null !== (JP = (0, AP.b)(GP, PP)) && void 0 !== JP ? JP : null
+       return null !== (pt = (0, Lt.b)(Ut, tt)) && void 0 !== pt ? pt : null
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L263` → after: `L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L263) · [Before (L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L263)

```diff
-   43220: (PP, JP, RP) => {
+   43507: (tt, pt, ht) => {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L265-L268` → after: `L265-L268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L265-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L265-L268) · [Before (L265-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L265-L268)

```diff
-       d: () => GP,
-       g: () => wP,
-       h: () => lP,
-       i: () => gP
+       c: () => Ut,
+       f: () => et,
+       i: () => Gt,
+       m: () => mt
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L270-L272` → after: `L270-L272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L270-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L270-L272) · [Before (L270-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L270-L272)

```diff
-     var AP = RP(151),
-       fP = RP(2951),
-       sP = RP(43223);
+     var Lt = ht(131),
+       Rt = ht(2945),
+       At = ht(43514);
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L284` → after: `L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L284) · [Before (L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L284)

```diff
-         }, this.Yp = [0, 0, 0], this.lastFeet = [0, 0, 0], this.target = [0, 0, 0], this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN
+         }, this.sK = [0, 0, 0], this.lastFeet = [0, 0, 0], this.target = [0, 0, 0], this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L294` → after: `L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L294) · [Before (L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L294)

```diff
-           Yp: GP,
+           sK: Ut,
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L319` → after: `L319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L319) · [Before (L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L319)

```diff
-         return this.started ? SP.yaw += ((LP = xP - SP.yaw) - 2 * Math.PI * Math.round(LP / (2 * Math.PI))) * Math.min(8 * sP, 1) : SP.yaw = xP, this.started = !0, SP.seated = "perched" === jP && this.perchLocked, SP.clip = null === (JP = fP.clips) || void 0 === JP ? void 0 : JP[ … [truncated]
+         return this.started ? bt.yaw += ((qt = it - bt.yaw) - 2 * Math.PI * Math.round(qt / (2 * Math.PI))) * Math.min(8 * At, 1) : bt.yaw = it, this.started = !0, bt.seated = "perched" === Tt && this.perchLocked, bt.clip = null === (pt = Rt.clips) || void 0 === pt ? void 0 : pt[ … [truncated]
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L352` → after: `L352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L352) · [Before (L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L352)

```diff
-       let RP = sP.h;
+       let ht = At.g;
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L356-L357` → after: `L356-L357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L356-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L356-L357) · [Before (L356-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L356-L357)

```diff
-         const lP = (0, AP.b)(sP.e[GP], SP);
-         void 0 !== lP && lP > RP && !IP((0, AP.b)(fP.f[GP], SP), JP) && (RP = lP)
+         const Gt = (0, Lt.b)(At.c[Ut], bt);
+         void 0 !== Gt && Gt > ht && !kt((0, Lt.b)(Rt.d[Ut], bt), pt) && (ht = Gt)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L359` → after: `L359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L359) · [Before (L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L359)

```diff
-       return (RP - sP.h) / 64
+       return (ht - At.g) / 64
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L364` → after: `L364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L364) · [Before (L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L364)

```diff
-       const AP = null !== (RP = null === PP || void 0 === PP ? void 0 : PP.attachments) && void 0 !== RP ? RP : [];
+       const Lt = null !== (ht = null === tt || void 0 === tt ? void 0 : tt.attachments) && void 0 !== ht ? ht : [];
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L376` → after: `L376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L376) · [Before (L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L376)

```diff
-   6908: (PP, JP, RP) => {
+   7193: (tt, pt, ht) => {
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L378-L379` → after: `L378-L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L378-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L378-L379) · [Before (L378-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L378-L379)

```diff
-       e: () => oP,
-       i: () => XP
+       b: () => ut,
+       e: () => Wt
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L381-L382` → after: `L381-L382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L381-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L381-L382) · [Before (L381-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L381-L382)

```diff
-     var AP = RP(6917),
-       fP = RP(445);
+     var Lt = ht(7195),
+       Rt = ht(424);
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L393-L395` → after: `L393-L395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L393-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L393-L395) · [Before (L393-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L393-L395)

```diff
-       zP = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${yP}$`),
-       pP = new RegExp(`[?\uff1f]${yP}$`),
-       xP = new RegExp(`[!\uff01]${yP}$`),
+       ft = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${rt}$`),
+       Kt = new RegExp(`[?\uff1f]${rt}$`),
+       it = new RegExp(`[!\uff01]${rt}$`),
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L398-L399` → after: `L398-L399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L398-L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L398-L399) · [Before (L398-L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L398-L399)

```diff
-       ZP = new RegExp(`[${HP}]`),
-       nP = new RegExp(`[${HP}]|[^${HP}]+`, "g"),
+       It = new RegExp(`[${ot}]`),
+       Qt = new RegExp(`[${ot}]|[^${ot}]+`, "g"),
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L414` → after: `L414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L414) · [Before (L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L414)

```diff
-       const fP = null !== (JP = RP.match(DP)) && void 0 !== JP ? JP : [];
+       const Rt = null !== (pt = ht.match(Yt)) && void 0 !== pt ? pt : [];
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L417` → after: `L417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L417) · [Before (L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L417)

```diff
-         const PP = null !== (sP = null === (SP = RP.match(/\p{L}/gu)) || void 0 === SP ? void 0 : SP.length) && void 0 !== sP ? sP : 0;
+         const tt = null !== (At = null === (bt = ht.match(/\p{L}/gu)) || void 0 === bt ? void 0 : bt.length) && void 0 !== At ? At : 0;
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L436-L437` → after: `L436-L437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L436-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L436-L437) · [Before (L436-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L436-L437)

```diff
-       const vP = JP && (0, AP.i)(JP),
-         yP = null !== (RP = null === vP || void 0 === vP ? void 0 : vP.syllableMs) && void 0 !== RP ? RP : AP.c,
+       const Ot = pt && (0, Lt.l)(pt),
+         rt = null !== (ht = null === Ot || void 0 === Ot ? void 0 : Ot.syllableMs) && void 0 !== ht ? ht : Lt.d,
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L440` → after: `L440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L440) · [Before (L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L440)

```diff
-           for (const AP of (0, fP.nc)(PP))
+           for (const Lt of (0, Rt.mc)(tt))
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L460` → after: `L460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L460) · [Before (L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L460)

```diff
-                 for (const fP of null !== (RP = PP.match(nP)) && void 0 !== RP ? RP : []) {
+                 for (const Rt of null !== (ht = tt.match(Qt)) && void 0 !== ht ? ht : []) {
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L487` → after: `L487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L487) · [Before (L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L487)

```diff
-         const PP = null !== (OP = null === (rP = AP.at(-1)) || void 0 === rP ? void 0 : rP.text) && void 0 !== OP ? OP : "",
+         const tt = null !== (st = null === (dt = Lt.at(-1)) || void 0 === dt ? void 0 : dt.text) && void 0 !== st ? st : "",
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L501` → after: `L501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L501) · [Before (L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L501)

```diff
-             SP += TP(`${aP(xP.text)}|${fP}`) * sP.variationSemitones;
+             bt += Bt(`${Mt(it.text)}|${Rt}`) * At.variationSemitones;
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L513` → after: `L513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L513) · [Before (L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L513)

```diff
-           mP += AP * yP + (zP.test(xP.text) ? SP : LP.test(xP.text) ? sP : 0)
+           Xt += Lt * rt + (ft.test(it.text) ? bt : qt.test(it.text) ? At : 0)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L517` → after: `L517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L517) · [Before (L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L517)

```diff
-         pieces: HP.map((PP => "space" === PP.kind ? PP : "icon" === PP.kind ? {
+         pieces: ot.map((tt => "space" === tt.kind ? tt : "icon" === tt.kind ? {
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L529-L531` → after: `L529-L531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L529-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L529-L531) · [Before (L529-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L529-L531)

```diff
-     var WP = RP(1442),
-       mP = RP(1486),
-       OP = RP(2412);
+     var lt = ht(1418),
+       Xt = ht(1460),
+       st = ht(2395);
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L535-L536` → after: `L535-L536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L535-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L535-L536) · [Before (L535-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L535-L536)

```diff
-       const JP = mP.g.get().getCurrentLanguageCode();
-       return (0, WP.t)(JP, PP.translationKey, (0, WP.q)(PP.params, OP.b.shown))
+       const pt = Xt.f.get().getCurrentLanguageCode();
+       return (0, lt.r)(pt, tt.translationKey, (0, lt.q)(tt.params, st.e.shown))
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L540-L541` → after: `L540-L541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L540-L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L540-L541) · [Before (L540-L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L540-L541)

```diff
-       const JP = void 0 === PP.voice ? null : (0, AP.l)(PP.voice),
-         RP = JP && (0, AP.i)(JP);
+       const pt = void 0 === tt.voice ? null : (0, Lt.n)(tt.voice),
+         ht = pt && (0, Lt.l)(pt);
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L558` → after: `L558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L558) · [Before (L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L558)

```diff
-   6919: (PP, JP, RP) => {
+   7197: (tt, pt, ht) => {
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L560-L561` → after: `L560-L561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L560-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L560-L561) · [Before (L560-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L560-L561)

```diff
-       c: () => IP,
-       f: () => gP
+       b: () => kt,
+       d: () => mt
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L563-L564` → after: `L563-L564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L563-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L563-L564) · [Before (L563-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L563-L564)

```diff
-     var AP = RP(6921),
-       fP = RP(16);
+     var Lt = ht(7199),
+       Rt = ht(22);
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L621` → after: `L621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L621) · [Before (L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L621)

```diff
-       if (!sP || !SP || !fP.e.get("soundOnFromAd")) return () => {};
+       if (!At || !bt || !Rt.b.get("soundOnFromAd")) return () => {};
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L623` → after: `L623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L623) · [Before (L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L623)

```diff
-       return null === (RP = GP._autoResume) || void 0 === RP || RP.call(GP), IP(sP, SP, PP, JP, fP.e.get("soundVolume"), (() => {
+       return null === (ht = Ut._autoResume) || void 0 === ht || ht.call(Ut), kt(At, bt, tt, pt, Rt.b.get("soundVolume"), (() => {
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L629` → after: `L629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L629) · [Before (L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L629)

```diff
-   43216: (PP, JP, RP) => {
+   43504: (tt, pt, ht) => {
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L634` → after: `L634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L634) · [Before (L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L634)

```diff
-     var AP = RP(457);
+     var Lt = ht(432);
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L653` → after: `L653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L653) · [Before (L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L653)

```diff
-               color: AP.M.redUiText
+               color: Lt.I.redUiText
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L659-L660` → after: `L659-L660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L659-L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L659-L660) · [Before (L659-L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L659-L660)

```diff
-     var sP = RP(3587),
-       SP = RP(795);
+     var At = ht(3658),
+       bt = ht(752);
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L685` → after: `L685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L685) · [Before (L685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L685)

```diff
-         blendMode: sP.g.Standard
+         blendMode: At.h.Standard
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L711` → after: `L711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L711) · [Before (L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L711)

```diff
-         blendMode: sP.g.Standard
+         blendMode: At.h.Standard
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L772` → after: `L772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L772) · [Before (L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L772)

```diff
-           if (PP !== SP.x) return;
+           if (tt !== bt.C) return;
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L794-L795` → after: `L794-L795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L794-L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L794-L795) · [Before (L794-L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L794-L795)

```diff
-     var LP = RP(6919),
-       HP = RP(6908);
+     var qt = ht(7197),
+       ot = ht(7193);
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L816-L817` → after: `L816-L817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L816-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L816-L817) · [Before (L816-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L816-L817)

```diff
-           } = (0, HP.i)(sP);
-           GP && (AP = (0, LP.f)(GP, SP.blips))
+           } = (0, ot.e)(At);
+           Ut && (Lt = (0, qt.d)(Ut, bt.blips))
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L822` → after: `L822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L822) · [Before (L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L822)

```diff
-     var nP = RP(42490);
+     var Qt = ht(42776);
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L836` → after: `L836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L836) · [Before (L836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L836)

```diff
-       const GP = ((null !== (AP = PP.getMetaInfo(RP).rot) && void 0 !== AP ? AP : 1) - 1) * Math.PI / 2,
+       const Ut = ((null !== (Lt = tt.getMetaInfo(ht).rot) && void 0 !== Lt ? Lt : 1) - 1) * Math.PI / 2,
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L876` → after: `L876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L876) · [Before (L876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L876)

```diff
-           blendMode: sP.g.Standard,
+           blendMode: At.h.Standard,
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L893` → after: `L893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L893) · [Before (L893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L893)

```diff
-           blendMode: sP.g.Add,
+           blendMode: At.h.Add,
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L906` → after: `L906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L906) · [Before (L906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L906)

```diff
-         let fP = this.smokes.find((PP => PP.pos[0] === JP[0] && PP.pos[1] === JP[1] && PP.pos[2] === JP[2] && PP.lG === RP));
+         let Rt = this.smokes.find((tt => tt.pos[0] === pt[0] && tt.pos[1] === pt[1] && tt.pos[2] === pt[2] && tt.Vk === ht));
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L909` → after: `L909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L909) · [Before (L909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L909)

```diff
-             lG: RP,
+             Vk: ht,
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L915` → after: `L915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L915) · [Before (L915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L915)

```diff
-           const JP = this.smokes.reduce(((PP, JP) => JP.endMs < PP.endMs ? JP : PP));
+           const pt = this.smokes.reduce(((tt, pt) => pt.endMs < tt.endMs ? pt : tt));
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L927` → after: `L927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L927) · [Before (L927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L927)

```diff
-           const [AP, fP, sP] = JP.pos, SP = RP < JP.endMs && PP.getBlockId(AP, fP, sP) === JP.lG;
+           const [Lt, Rt, At] = pt.pos, bt = ht < pt.endMs && tt.getBlockId(Lt, Rt, At) === pt.Vk;
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L958` → after: `L958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L958) · [Before (L958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L958)

```diff
-         for (const RP of null !== (JP = this.puffers) && void 0 !== JP ? JP : []) {
+         for (const ht of null !== (pt = this.puffers) && void 0 !== pt ? pt : []) {
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L971` → after: `L971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L971) · [Before (L971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L971)

```diff
-           return new nP.i(JP, Math.ceil(4 * AP), WP)
+           return new Qt.f(pt, Math.ceil(4 * Lt), lt)
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L988` → after: `L988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L988) · [Before (L988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L988)

```diff
-           RP === SP.z && JP.start(PP, AP)
+           ht === bt.F && pt.start(tt, Lt)
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L998-L1001` → after: `L998-L1001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L998-L1001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L998-L1001) · [Before (L998-L1001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L998-L1001)

```diff
-     var oP = RP(898),
-       NP = RP(41167),
-       cP = RP(43220),
-       FP = RP(43232);
+     var ut = ht(864),
+       Pt = ht(41419),
+       gt = ht(43507),
+       Ft = ht(43523);
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1004` → after: `L1004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1004) · [Before (L1004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1004)

```diff
-         this.api = PP, this.wearer = JP, this.name = RP, this.model = null, this.madeFrom = null, this.perchedWith = null, this.motion = new cP.d, this.trail = void 0, this.trailAllowed = !1, this.shown = !1, this.raised = 0, this.rise = 0, this.trail = new qP(PP, {
+         this.api = tt, this.wearer = pt, this.name = ht, this.model = null, this.madeFrom = null, this.perchedWith = null, this.motion = new gt.c, this.trail = void 0, this.trailAllowed = !1, this.shown = !1, this.raised = 0, this.rise = 0, this.trail = new vt(tt, {
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1022-L1023` → after: `L1022-L1023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1022-L1023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1022-L1023) · [Before (L1022-L1023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1022-L1023)

```diff
-         this.model.setPose(AP.pos, AP.yaw + Math.PI), this.model.setClip(null !== (JP = AP.clip) && void 0 !== JP ? JP : null);
-         const fP = AP.seated ? RP : null;
+         this.model.setPose(Lt.pos, Lt.yaw + Math.PI), this.model.setClip(null !== (pt = Lt.clip) && void 0 !== pt ? pt : null);
+         const Rt = Lt.seated ? ht : null;
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1040` → after: `L1040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1040) · [Before (L1040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1040)

```diff
-         return this.trailAllowed && null !== (JP = PP.trail) && void 0 !== JP ? JP : null
+         return this.trailAllowed && null !== (pt = tt.trail) && void 0 !== pt ? pt : null
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1056` → after: `L1056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1056) · [Before (L1056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1056)

```diff
-           vP: this.wearer,
+           wh: this.wearer,
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1077` → after: `L1077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1077) · [Before (L1077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1077)

```diff
-           if ((0, cP.i)(AP, JP, PP.offset, Math.sin(RP), Math.cos(RP)), this.particles) this.particles.moveTo(AP, this.half);
+           if ((0, gt.m)(Lt, pt, tt.offset, Math.sin(ht), Math.cos(ht)), this.particles) this.particles.moveTo(Lt, this.half);
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1079` → after: `L1079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1079) · [Before (L1079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1079)

```diff
-             const JP = (0, FP.e)(PP);
+             const pt = (0, Ft.c)(tt);
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1103` → after: `L1103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1103) · [Before (L1103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1103)

```diff
-         const JP = (0, NP.f)(this.name),
+         const pt = (0, Pt.d)(this.name),
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1118` → after: `L1118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1118) · [Before (L1118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1118)

```diff
-       tP = 1 / oP.d.playerEyeToHeightRatio;
+       zt = 1 / ut.e.playerEyeToHeightRatio;
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1171` → after: `L1171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1171) · [Before (L1171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1171)

```diff
-                 lP = void 0 !== sP.aura && (0, NP.f)(sP.aura) ? sP.aura : null;
+                 Gt = void 0 !== At.aura && (0, Pt.d)(At.aura) ? At.aura : null;
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1179-L1181` → after: `L1179-L1181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1179-L1181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1179-L1181) · [Before (L1179-L1181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1179-L1181)

```diff
-                 rise: null === GP ? 0 : (0, cP.g)(sP, (JP => PP.isArmourPartWorn(SP, JP))),
-                 petDist: null === GP ? 1 / 0 : wP - (null !== IP && void 0 !== IP && IP.pet ? BP : 0),
-                 auraDist: null === lP ? 1 / 0 : wP - (null !== IP && void 0 !== IP && IP.aura ? BP : 0)
+                 rise: null === Ut ? 0 : (0, gt.f)(At, (pt => tt.isArmourPartWorn(bt, pt))),
+                 petDist: null === Ut ? 1 / 0 : et - (null !== kt && void 0 !== kt && kt.pet ? wt : 0),
+                 auraDist: null === Gt ? 1 / 0 : et - (null !== kt && void 0 !== kt && kt.aura ? wt : 0)
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1200` → after: `L1200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1200) · [Before (L1200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1200)

```diff
-               const RP = null !== (gP = JP.get(fP)) && void 0 !== gP ? gP : {
+               const ht = null !== (mt = pt.get(Rt)) && void 0 !== mt ? mt : {
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1205-L1206` → after: `L1205-L1206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1205-L1206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1205-L1206) · [Before (L1205-L1206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1205-L1206)

```diff
-                 AP = sP.has(fP) ? SP : null,
-                 GP = lP.has(fP) ? HP : null;
+                 Lt = At.has(Rt) ? bt : null,
+                 Ut = Gt.has(Rt) ? ot : null;
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1220` → after: `L1220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1220) · [Before (L1220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1220)

```diff
-     var EP = RP(11067);
+     var Jt = ht(11341);
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1223` → after: `L1223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1223) · [Before (L1223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1223)

```diff
-     var JJ = RP(2060);
+     var hp = ht(2066);
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1249` → after: `L1249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1249) · [Before (L1249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1249)

```diff
-         blendMode: sP.g.OneOne
+         blendMode: At.h.OneOne
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1272` → after: `L1272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1272) · [Before (L1272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1272)

```diff
-         blendMode: sP.g.OneOne
+         blendMode: At.h.OneOne
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1314` → after: `L1314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1314) · [Before (L1314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1314)

```diff
-           SP.seen = !0, lP[0] = GP[0], lP[1] = GP[1], lP[2] = GP[2], wP && (SP.lastMovingAt = JP), null !== SP.particles && (!IP || JP - SP.lastMovingAt > 500) && (SP.particles.stop(), SP.particles = null, AP--), wP && IP && null === SP.particles && AP < 32 && (SP.particles = PP. … [truncated]
+           bt.seen = !0, Gt[0] = Ut[0], Gt[1] = Ut[1], Gt[2] = Ut[2], et && (bt.lastMovingAt = pt), null !== bt.particles && (!kt || pt - bt.lastMovingAt > 500) && (bt.particles.stop(), bt.particles = null, Lt--), et && kt && null === bt.particles && Lt < 32 && (bt.particles = tt. … [truncated]
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1337` → after: `L1337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1337) · [Before (L1337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1337)

```diff
-           if (RP === uP) JP.Xg(PP, AP);
+           if (ht === tp) pt.dm(tt, Lt);
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1340-L1341` → after: `L1340-L1341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1340-L1341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1340-L1341) · [Before (L1340-L1341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1340-L1341)

```diff
-               JP = `${PP.id}|${PP.value}`;
-             IJ.has(JP) || (IJ.add(JP), (0, JJ.i)({
+               pt = `${tt.id}|${tt.value}`;
+             mp.has(pt) || (mp.add(pt), (0, hp.g)({
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1347-L1348` → after: `L1347-L1348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1347-L1348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1347-L1348) · [Before (L1347-L1348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1347-L1348)

```diff
-         cg() {
-           JP.cg(PP)
+         Pm() {
+           pt.Pm(tt)
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1355-L1356` → after: `L1355-L1356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1355-L1356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1355-L1356) · [Before (L1355-L1356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1355-L1356)

```diff
-     var jJ = RP(42481),
-       vJ = RP(40778);
+     var Op = ht(42771),
+       rp = ht(41038);
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1358-L1359` → after: `L1358-L1359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1358-L1359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1358-L1359) · [Before (L1358-L1359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1358-L1359)

```diff
-     var zJ = RP(41995),
-       pJ = RP(42461);
+     var Kp = ht(42263),
+       ip = ht(42736);
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1371-L1372` → after: `L1371-L1372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1371-L1372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1371-L1372) · [Before (L1371-L1372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1371-L1372)

```diff
-       nJ = (zJ.j + LJ) / zJ.j,
-       DJ = (0, zJ.b)().map((PP => {
+       Yp = (Kp.g + op) / Kp.g,
+       Bp = (0, Kp.c)().map((tt => {
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1378` → after: `L1378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1378) · [Before (L1378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1378)

```diff
-         alpha: zJ.n
+         alpha: Kp.h
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1381` → after: `L1381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1381) · [Before (L1381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1381)

```diff
-         alpha: zJ.n
+         alpha: Kp.h
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1395` → after: `L1395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1395) · [Before (L1395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1395)

```diff
-         }) : AP && (RP[JP] = (0, pJ.o)(PP, DJ, TJ[JP], AP))
+         }) : Lt && (ht[pt] = (0, ip.m)(tt, Bp, Dp[pt], Lt))
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1409-L1410` → after: `L1409-L1410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1409-L1410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1409-L1410) · [Before (L1409-L1410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1409-L1410)

```diff
-               } = (0, AP.kc)(sP, SP), GP = [fP[0] + 1, fP[1] + 1, fP[2] + 1], lP = [(RP[0] + GP[0]) / 2, (RP[1] + GP[1]) / 2, (RP[2] + GP[2]) / 2], wP = [GP[0] - RP[0] + 2 * LJ, GP[1] - RP[1] + 2 * LJ, GP[2] - RP[2] + 2 * LJ];
-               JP = [(0, pJ.m)(PP, [
+               } = (0, Lt.ic)(At, bt), Ut = [Rt[0] + 1, Rt[1] + 1, Rt[2] + 1], Gt = [(ht[0] + Ut[0]) / 2, (ht[1] + Ut[1]) / 2, (ht[2] + Ut[2]) / 2], et = [Ut[0] - ht[0] + 2 * op, Ut[1] - ht[1] + 2 * op, Ut[2] - ht[2] + 2 * op];
+               pt = [(0, ip.j)(tt, [
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1412` → after: `L1412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1412) · [Before (L1412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1412)

```diff
-               ], ZJ), (0, pJ.m)(PP, (0, pJ.r)(RP, GP, xJ), HJ)]
+               ], Qp), (0, ip.j)(tt, (0, ip.o)(ht, Ut, qp), Ip)]
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1414` → after: `L1414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1414) · [Before (L1414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1414)

```diff
-             fP(0, sP), fP(1, (0, vJ.e)(sP, SP) ? null : SP)
+             Rt(0, At), Rt(1, (0, rp.c)(At, bt) ? null : bt)
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1428` → after: `L1428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1428) · [Before (L1428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1428)

```diff
-         localBlockBroken: (0, EP.e)(),
+         localBlockBroken: (0, Jt.b)(),
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1435` → after: `L1435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1435) · [Before (L1435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1435)

```diff
-       for (const fP of [PP, ...null !== JP && void 0 !== JP ? JP : []]) try {
+       for (const Rt of [tt, ...null !== pt && void 0 !== pt ? pt : []]) try {
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1443` → after: `L1443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1443) · [Before (L1443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1443)

```diff
-   42461: (PP, JP, RP) => {
+   42736: (tt, pt, ht) => {
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1445` → after: `L1445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1445) · [Before (L1445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1445)

```diff
-       e: () => lP,
+       c: () => Gt,
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1447-L1448` → after: `L1447-L1449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1447-L1449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1447-L1449) · [Before (L1447-L1448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1447-L1448)

```diff
-       i: () => GP,
-       k: () => wP,
+       g: () => Ut,
+       h: () => et,
+       j: () => mt,
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1450-L1451` → after: `L1451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1451) · [Before (L1450-L1451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1450-L1451)

```diff
-       o: () => jP,
-       r: () => IP
+       o: () => kt
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1542` → after: `L1542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1542) · [Before (L1542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1542)

```diff
-   42481: (PP, JP, RP) => {
+   42771: (tt, pt, ht) => {
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1546-L1553` → after: `L1546-L1553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1546-L1553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1546-L1553) · [Before (L1546-L1553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1546-L1553)

```diff
-     var AP = RP(940),
-       fP = RP(115),
-       sP = RP(3587),
-       SP = RP(41715),
-       GP = RP(42490),
-       lP = RP(898),
-       wP = RP(40004),
-       IP = RP(23);
+     var Lt = ht(900),
+       Rt = ht(97),
+       At = ht(3658),
+       bt = ht(41982),
+       Ut = ht(42776),
+       Gt = ht(864),
+       et = ht(40308),
+       kt = ht(26);
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1556` → after: `L1556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1556) · [Before (L1556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1556)

```diff
-       vP = lP.d.nx * lP.d.playerEyeToHeightRatio;
+       Ot = Gt.e.Di * Gt.e.playerEyeToHeightRatio;
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1564` → after: `L1564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1564) · [Before (L1564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1564)

```diff
-           aJ: this.popAt,
+           gA: this.popAt,
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1586` → after: `L1586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1586) · [Before (L1586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1586)

```diff
-         const AP = (0, wP.h)("lavaPop");
+         const Lt = (0, et.e)("lavaPop");
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1672` → after: `L1672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1672) · [Before (L1672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1672)

```diff
-         blendMode: sP.g.Add,
+         blendMode: At.h.Add,
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1687` → after: `L1687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1687) · [Before (L1687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1687)

```diff
-         blendMode: sP.g.Add,
+         blendMode: At.h.Add,
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1702` → after: `L1702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1702) · [Before (L1702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1702)

```diff
-         blendMode: sP.g.Standard,
+         blendMode: At.h.Standard,
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1743-L1744` → after: `L1743-L1744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1743-L1744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1743-L1744) · [Before (L1743-L1744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1743-L1744)

```diff
-         this.localPlayerId = PP, this.sounds = JP, this.lava = new Uint8Array(65536), this.fluidColumn = (0, SP.v)(), this.embers = new GP.i(aP, NP, mP), this.pops = new GP.i(YP, cP, OP), this.popSmoke = new GP.i(iP, FP, rP), this.smoke = new GP.i(WP, kP, XP), this.live = eP(), t … [truncated]
-         for (const RP of (0, SP.p)("lava")) this.lava[RP] = 1
+         this.localPlayerId = tt, this.sounds = pt, this.lava = new Uint8Array(65536), this.fluidColumn = (0, bt.q)(), this.embers = new Ut.f(Mt, Pt, Xt), this.pops = new Ut.f(Ct, gt, st), this.popSmoke = new Ut.f(jt, Ft, dt), this.smoke = new Ut.f(lt, nt, Wt), this.live = Zt(), t … [truncated]
+         for (const ht of (0, bt.i)("lava")) this.lava[ht] = 1
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1801` → after: `L1801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1801) · [Before (L1801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1801)

```diff
-             xP = gP + 1 - (jP ? (this.fluidColumn[lP] & SP.d) / 16 : 0);
+             it = mt + 1 - (Tt ? (this.fluidColumn[Gt] & bt.c) / 16 : 0);
```

#### 111. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1857` → after: `L1857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1857) · [Before (L1857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1857)

```diff
-   11067: (PP, JP, RP) => {
+   11341: (tt, pt, ht) => {
```

#### 112. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1859-L1860` → after: `L1859-L1860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1859-L1860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1859-L1860) · [Before (L1859-L1860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1859-L1860)

```diff
-       e: () => sP,
-       h: () => fP
+       b: () => At,
+       e: () => Rt
```

#### 113. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1862` → after: `L1862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1862) · [Before (L1862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1862)

```diff
-     var AP = RP(23);
+     var Lt = ht(26);
```

#### 114. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1868` → after: `L1868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1868) · [Before (L1868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1868)

```diff
-           "Air" === GP && AP.m.lg(fP)
+           "Air" === Ut && Lt.m.bm(Rt)
```

#### 115. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1873` → after: `L1873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1873) · [Before (L1873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1873)

```diff
-   42490: (PP, JP, RP) => {
+   42776: (tt, pt, ht) => {
```

#### 116. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1875-L1876` → after: `L1875-L1876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1875-L1876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1875-L1876) · [Before (L1875-L1876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1875-L1876)

```diff
-       e: () => AP,
-       i: () => sP
+       c: () => Lt,
+       f: () => At
```

#### 117. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1892` → after: `L1892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1892) · [Before (L1892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1892)

```diff
-         const sP = null !== (AP = this.particles) && void 0 !== AP ? AP : this.make(PP, JP, RP);
+         const At = null !== (Lt = this.particles) && void 0 !== Lt ? Lt : this.make(tt, pt, ht);
```

#### 118. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1904` → after: `L1904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1904) · [Before (L1904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1904)

```diff
-             texture: null !== (RP = PP.texture) && void 0 !== RP ? RP : PP.soft ? fP : "square_particle",
+             texture: null !== (ht = tt.texture) && void 0 !== ht ? ht : tt.soft ? Rt : "square_particle",
```

#### 119. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1942` → after: `L1942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1942) · [Before (L1942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1942)

```diff
-   40778: (PP, JP, RP) => {
+   41038: (tt, pt, ht) => {
```

#### 120. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1944` → after: `L1944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1944) · [Before (L1944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1944)

```diff
-       return null === PP || null === JP ? PP === JP : PP[0] === JP[0] && PP[1] === JP[1] && PP[2] === JP[2]
+       return null === tt || null === pt ? tt === pt : tt[0] === pt[0] && tt[1] === pt[1] && tt[2] === pt[2]
```

#### 121. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1951-L1952` → after: `L1951-L1952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1951-L1952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1951-L1952) · [Before (L1951-L1952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1951-L1952)

```diff
-       d: () => fP,
-       e: () => AP
+       b: () => Rt,
+       c: () => Lt
```

#### 122. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1955` → after: `L1955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1955) · [Before (L1955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1955)

```diff
-   41715: (PP, JP, RP) => {
+   41982: (tt, pt, ht) => {
```

#### 123. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1957` → after: `L1957-L1958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1957-L1958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1957-L1958) · [Before (L1957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1957)

```diff
-       d: () => pP,
+       c: () => Kt,
+       g: () => ft,
```

#### 124. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1959-L1965` → after: `L1960-L1965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1960-L1965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1960-L1965) · [Before (L1959-L1965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1959-L1965)

```diff
-       l: () => HP,
-       p: () => vP,
-       t: () => gP,
-       u: () => GP,
-       v: () => xP,
-       x: () => lP,
-       z: () => jP
+       i: () => Ot,
+       j: () => mt,
+       m: () => Ut,
+       q: () => it,
+       s: () => Gt,
+       v: () => Tt
```

#### 125. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1967-L1970` → after: `L1967-L1970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1967-L1970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1967-L1970) · [Before (L1967-L1970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1967-L1970)

```diff
-     var AP = RP(11740),
-       fP = RP(11649);
-     const sP = AP.i.map((PP => {
-         const JP = (0, AP.e)(PP.source, PP.reach).map((PP => fP.f[PP].id)),
+     var Lt = ht(12029),
+       Rt = ht(11932);
+     const At = Lt.p.map((tt => {
+         const pt = (0, Lt.k)(tt.source, tt.reach).map((tt => Rt.g[tt].id)),
```

#### 126. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1978-L1979` → after: `L1978-L1979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1978-L1979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1978-L1979) · [Before (L1978-L1979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1978-L1979)

```diff
-           sourceId: fP.f[PP.source].id,
-           fallingId: fP.f[(0, AP.c)(PP.source)].id,
+           sourceId: Rt.g[tt.source].id,
+           fallingId: Rt.g[(0, Lt.h)(tt.source)].id,
```

#### 127. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1982` → after: `L1982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1982) · [Before (L1982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1982)

```diff
-           stillId: fP.f[PP.still].id
+           stillId: Rt.g[tt.still].id
```

#### 128. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1989` → after: `L1989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1989) · [Before (L1989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1989)

```diff
-       distance: 0
+       LO: 0
```

#### 129. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1993` → after: `L1993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1993) · [Before (L1993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1993)

```diff
-       distance: 0
+       LO: 0
```

#### 130. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1998` → after: `L1998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1998) · [Before (L1998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1998)

```diff
-         distance: JP + 1
+         LO: pt + 1
```

#### 131. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L2016` → after: `L2016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR2016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L2016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L2016) · [Before (L2016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L2016)

```diff
-       return null !== (JP = null === (RP = lP(PP)) || void 0 === RP ? void 0 : RP.kind.family) && void 0 !== JP ? JP : jP(PP)
+       return null !== (pt = null === (ht = Gt(tt)) || void 0 === ht ? void 0 : ht.kind.family) && void 0 !== pt ? pt : Tt(tt)
```

#### 132. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L2021` → after: `L2021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR2021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L2021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L2021) · [Before (L2021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L2021)

```diff
-       return null === PP ? null : null !== (JP = IP.get(PP)) && void 0 !== JP ? JP : null
+       return null === tt ? null : null !== (pt = kt.get(tt)) && void 0 !== pt ? pt : null
```

#### 133. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L2023` → after: `L2023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR2023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L2023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L2023) · [Before (L2023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L2023)

```diff
-     fP.f.Obsidian.id, fP.f["Messy Stone"].id;
+     Rt.g.Obsidian.id, Rt.g["Messy Stone"].id;
```

#### 134. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L2042` → after: `L2042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR2042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L2042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L2042) · [Before (L2042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L2042)

```diff
-         for (const sP of [AP.fallingId, ...AP.flowingIds]) sP < PP && (JP[sP] = fP | yP | ("flowing" !== (RP = SP.get(sP)).state ? 0 : 2 + Math.round(12 * RP.distance / RP.kind.reach)))
+         for (const At of [Lt.fallingId, ...Lt.flowingIds]) At < tt && (pt[At] = Rt | rt | ("flowing" !== (ht = bt.get(At)).state ? 0 : 2 + Math.round(12 * ht.LO / ht.kind.reach)))
```

#### 135. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L2053` → after: `L2053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR2053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L2053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L2053) · [Before (L2053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L2053)

```diff
-   6917: (PP, JP, RP) => {
+   7195: (tt, pt, ht) => {
```

#### 136. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L2055-L2059` → after: `L2055-L2059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR2055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L2055-L2059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L2055-L2059) · [Before (L2055-L2059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L2055-L2059)

```diff
-       c: () => fP,
-       f: () => AP,
-       h: () => sP,
-       i: () => lP,
-       l: () => SP
+       d: () => Rt,
+       g: () => Lt,
+       k: () => At,
+       l: () => Gt,
+       n: () => bt
```

#### 137. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L2203` → after: `L2203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR2203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L2203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L2203) · [Before (L2203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L2203)

```diff
-       return "string" !== typeof PP ? PP : Object.hasOwn(sP, PP) ? sP[PP] : null
+       return "string" !== typeof tt ? tt : Object.hasOwn(At, tt) ? At[tt] : null
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/controller.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/controller.js` (809 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L4)

```diff
-   10585: (PP, JP, RP) => {
+   10841: (tt, pt, ht) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L6-L81` → after: `L6-L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L6-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L6-L81) · [Before (L6-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L6-L81)

```diff
-       "./nintendo/A.svg": 10593,
-       "./nintendo/B.svg": 10598,
-       "./nintendo/Down.svg": 10602,
-       "./nintendo/Home.svg": 10608,
-       "./nintendo/LB.svg": 10610,
-       "./nintendo/LS.svg": 10616,
-       "./nintendo/LT.svg": 10622,
-       "./nintendo/Left.svg": 10628,
-       "./nintendo/LeftStick.svg": 10631,
-       "./nintendo/Menu.svg": 10640,
-       "./nintendo/RB.svg": 10644,
-       "./nintendo/RS.svg": 10649,
-       "./nintendo/RT.svg": 10651,
-       "./nintendo/Right.svg": 10655,
-       "./nintendo/RightStick.svg": 10660,
-       "./nintendo/Up.svg": 10668,
- ... (60 more removed lines; see GitHub link above)
+       "./nintendo/A.svg": 10848,
+       "./nintendo/B.svg": 10856,
+       "./nintendo/Down.svg": 10860,
+       "./nintendo/Home.svg": 10866,
+       "./nintendo/LB.svg": 10870,
+       "./nintendo/LS.svg": 10878,
+       "./nintendo/LT.svg": 10884,
+       "./nintendo/Left.svg": 10892,
+       "./nintendo/LeftStick.svg": 10894,
+       "./nintendo/Menu.svg": 10899,
+       "./nintendo/RB.svg": 10905,
+       "./nintendo/RS.svg": 10907,
+       "./nintendo/RT.svg": 10912,
+       "./nintendo/Right.svg": 10915,
+       "./nintendo/RightStick.svg": 10918,
+       "./nintendo/Up.svg": 10927,
+ ... (60 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L98` → after: `L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L98) · [Before (L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L98)

```diff
-     }, fP.resolve = sP, PP.exports = fP, fP.id = 10585
+     }, Rt.resolve = At, tt.exports = Rt, Rt.id = 10841
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L100-L378` → after: `L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L100) · [Before (L100-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L100-L378)

```diff
-   11137: (PP, JP, RP) => {
-     RP.d(JP, {
-       b: () => yP,
-       d: () => vP,
-       g: () => jP
-     });
-     RP(71);
-     var AP = RP(1337),
-       fP = RP.n(AP),
-       sP = RP(795),
-       SP = RP(2956),
-       GP = RP(1442),
-       lP = RP(4468),
-       wP = RP(11139),
-       IP = RP(1536);
- 
- ... (263 more removed lines; see GitHub link above)
+   7327: (tt, pt, ht) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L381-L383` → after: `L103-L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L103-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L103-L105) · [Before (L381-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L381-L383)

```diff
-       d: () => ZP,
-       h: () => zP,
-       i: () => HP
+       g: () => It,
+       j: () => ft,
+       n: () => ot
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L385-L390` → after: `L107-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L107-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L107-L112) · [Before (L385-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L385-L390)

```diff
-     var AP = RP(71),
-       fP = RP(7079),
-       sP = RP(5937),
-       SP = RP(1673),
-       GP = RP(4538),
-       lP = RP(1337),
+     var Lt = ht(64),
+       Rt = ht(7332),
+       At = ht(6176),
+       bt = ht(1646),
+       Ut = ht(4587),
+       Gt = ht(1330),
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L392-L395` → after: `L114-L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L114-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L114-L117) · [Before (L392-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L392-L395)

```diff
-       IP = RP(1658),
-       gP = RP(2160),
-       jP = RP(7105),
-       vP = RP(1536);
+       kt = ht(1631),
+       mt = ht(2169),
+       Tt = ht(7347),
+       Ot = ht(1504);
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L421` → after: `L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L143) · [Before (L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L421)

```diff
-             children: (0, vP.jsx)(sP.b, {
+             children: (0, Ot.jsx)(At.d, {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L475` → after: `L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L197) · [Before (L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L475)

```diff
-         rP = mP && HP && (!ZP || iP) ? HP : nP,
+         dt = Xt && ot && (!It || jt) ? ot : Qt,
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L478` → after: `L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L200) · [Before (L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L478)

```diff
-           children: [`${JP}: ${jP?jP(hP):hP}`, IP && (0, vP.jsx)(SP.c, {
+           children: [`${pt}: ${Tt?Tt(Dt):Dt}`, kt && (0, Ot.jsx)(bt.c, {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L522` → after: `L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L244) · [Before (L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L522)

```diff
-       return (null !== (JP = String(PP).split(".")[1]) && void 0 !== JP ? JP : "").length
+       return (null !== (pt = String(tt).split(".")[1]) && void 0 !== pt ? pt : "").length
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L548` → after: `L270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L270) · [Before (L548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L548)

```diff
-         const AP = null !== (PP = null === (JP = TP.current) || void 0 === JP ? void 0 : JP.querySelector(".rangeslider")) && void 0 !== PP ? PP : null;
+         const Lt = null !== (tt = null === (pt = Bt.current) || void 0 === pt ? void 0 : pt.querySelector(".rangeslider")) && void 0 !== tt ? tt : null;
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L601` → after: `L323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L323) · [Before (L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L601)

```diff
-           const AP = null !== nP && void 0 !== nP ? nP : Math.max(SP, Math.round((sP - RP) / 20 / SP) * SP),
+           const Lt = null !== Qt && void 0 !== Qt ? Qt : Math.max(bt, Math.round((At - ht) / 20 / bt) * bt),
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L607` → after: `L329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L329) · [Before (L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L607)

```diff
-           const AP = YP(RP + (wP ? 1 - PP : PP) * (sP - RP));
+           const Lt = Ct(ht + (et ? 1 - tt : tt) * (At - ht));
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L618` → after: `L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L340) · [Before (L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L618)

```diff
-         children: (0, vP.jsx)(fP.d, {
+         children: (0, Ot.jsx)(Rt.b, {
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L674` → after: `L396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L396) · [Before (L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L674)

```diff
-         }), (0, vP.jsx)(GP.b, {
+         }), (0, Ot.jsx)(Ut.c, {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L683` → after: `L405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L405) · [Before (L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L683)

```diff
-   11085: (PP, JP, RP) => {
+   11334: (tt, pt, ht) => {
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L686-L762` → after: `L408-L410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L408-L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L408-L410) · [Before (L686-L762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L686-L762)

```diff
-       f: () => sP
-     });
-     var AP = RP(2383);
-     const fP = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
-       sP = PP => "string" === typeof PP.icon && "" !== PP.icon && "string" === typeof PP.keycode && fP.test(PP.keycode),
-       SP = PP => "Space" === PP ? "_" : AP.d[PP]
-   },
-   11146: (PP, JP, RP) => {
-     RP.d(JP, {
-       c: () => fP
-     });
-     var AP = RP(16);
- 
-     function fP() {
-       return !AP.e.get("isTouchScreen") && null !== document.pointerLockElement
-     }
- ... (61 more removed lines; see GitHub link above)
+       f: () => At,
+       j: () => bt,
+       n: () => Gt
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L764` → after: `L412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L412) · [Before (L764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L764)

```diff
-     var AP = RP(2437);
+     var Lt = ht(2419);
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L768` → after: `L416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L416) · [Before (L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L768)

```diff
-       return null !== (PP = null === (JP = AP.b.get("_spectatorHud")) || void 0 === JP ? void 0 : JP.watchingId) && void 0 !== PP ? PP : null
+       return null !== (tt = null === (pt = Lt.d.get("_spectatorHud")) || void 0 === pt ? void 0 : pt.watchingId) && void 0 !== tt ? tt : null
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L784` → after: `L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L432) · [Before (L784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L784)

```diff
-       return null === RP ? JP(PP) : `${PP}` === `${RP}`
+       return null === ht ? pt(tt) : `${tt}` === `${ht}`
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L789` → after: `L437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L437) · [Before (L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L789)

```diff
-       return AP.b.subscribe("_spectatorHud", (() => {
+       return Lt.d.subscribe("_spectatorHud", (() => {
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L795` → after: `L443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L443) · [Before (L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L795)

```diff
-   10532: (PP, JP, RP) => {
+   10801: (tt, pt, ht) => {
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L798-L799` → after: `L448-L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L448-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L448-L449) · [Before (L798-L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L798-L799)

```diff
-       f: () => fP,
-       i: () => sP,
+       e: () => Rt,
+       g: () => At,
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L802-L804` → after: `L452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L452) · [Before (L802-L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L802-L804)

```diff
-       o: () => wP,
-       s: () => GP,
-       u: () => AP,
+       r: () => et,
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L806` → after: `L454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L454) · [Before (L806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L806)

```diff
-       z: () => yP
+       y: () => Lt
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L874` → after: `L522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L522) · [Before (L874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L874)

```diff
-         return null !== (JP = SP.find((JP => JP.includes(PP)))) && void 0 !== JP ? JP : [PP]
+         return null !== (pt = bt.find((pt => pt.includes(tt)))) && void 0 !== pt ? pt : [tt]
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L893` → after: `L541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L541) · [Before (L893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L893)

```diff
-         return [wP(PP), ...null !== (JP = IP[PP]) && void 0 !== JP ? JP : []]
+         return [et(tt), ...null !== (pt = kt[tt]) && void 0 !== pt ? pt : []]
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L917` → after: `L565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L565) · [Before (L917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L917)

```diff
-   10529: (PP, JP, RP) => {
+   10799: (tt, pt, ht) => {
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L919` → after: `L567-L569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L567-L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L567-L569) · [Before (L919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L919)

```diff
-       C: () => OP,
+       A: () => Ct,
+       E: () => kt,
+       F: () => Mt,
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L921-L925` → after: `L571-L572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L571-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L571-L572) · [Before (L921-L925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L921-L925)

```diff
-       H: () => HP,
-       L: () => YP,
-       O: () => IP,
-       R: () => aP,
-       U: () => mP,
+       b: () => qt,
+       d: () => Qt,
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L928-L929` → after: `L575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L575) · [Before (L928-L929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L928-L929)

```diff
-       j: () => jP,
-       m: () => vP,
+       k: () => dt,
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L932` → after: `L578-L580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L578-L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L578-L580) · [Before (L932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L932)

```diff
-       v: () => iP,
+       t: () => It,
+       u: () => st,
+       x: () => Dt,
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L935-L938` → after: `L583-L586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L583-L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L583-L586) · [Before (L935-L938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L935-L938)

```diff
-     var AP = RP(10532),
-       fP = RP(10541),
-       sP = RP(10502),
-       SP = RP(10556);
+     var Lt = ht(10801),
+       Rt = ht(10804),
+       At = ht(10775),
+       bt = ht(10815);
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L944` → after: `L592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L592) · [Before (L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L944)

```diff
-         }))) || void 0 === RP ? void 0 : RP[1]) && void 0 !== JP ? JP : PP
+         }))) || void 0 === ht ? void 0 : ht[1]) && void 0 !== pt ? pt : tt
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L949` → after: `L597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L597) · [Before (L949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L949)

```diff
-         return null !== (RP = PP[fP]) && void 0 !== RP ? RP : AP.i[fP]
+         return null !== (ht = tt[Rt]) && void 0 !== ht ? ht : Lt.g[Rt]
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L962-L967` → after: `L610-L615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L610-L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L610-L615) · [Before (L962-L967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L962-L967)

```diff
-       IP = (PP, JP) => null !== PP && void 0 !== PP ? PP : "nintendo" === JP,
-       gP = PP => IP((0, fP.k)().swapConfirmBack, (0, fP.l)()) && wP.get(PP) || PP,
-       jP = PP => lP((0, fP.k)().bindings, gP(PP)),
-       vP = PP => AP.i[GP(gP(PP))],
-       yP = Object.keys(AP.i),
-       zP = PP => "gameplay" === (0, AP.o)(PP) ? ["gameplay"] : (0, AP.n)(PP),
+       kt = (tt, pt) => null !== tt && void 0 !== tt ? tt : "nintendo" === pt,
+       mt = tt => kt((0, Rt.i)().swapConfirmBack, (0, Rt.l)()) && et.get(tt) || tt,
+       Tt = tt => Gt((0, Rt.i)().bindings, mt(tt)),
+       Ot = tt => Lt.g[Ut(mt(tt))],
+       rt = Object.keys(Lt.g),
+       ft = tt => "gameplay" === (0, Lt.r)(tt) ? ["gameplay"] : (0, Lt.n)(tt),
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L974` → after: `L622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L622) · [Before (L974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L974)

```diff
-           SP = new Set((0, AP.s)(JP)),
+           bt = new Set((0, Lt.v)(pt)),
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L985` → after: `L633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L633) · [Before (L985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L985)

```diff
-           const JP = lP(PP, gP) === fP ? RP : fP,
+           const pt = Gt(tt, mt) === Rt ? ht : Rt,
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L987` → after: `L635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L635) · [Before (L987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L987)

```diff
-           if ((0, sP.D)(JP) && SP) return null;
+           if ((0, At.O)(pt) && bt) return null;
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L990` → after: `L638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L638) · [Before (L990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L990)

```diff
-         for (const sP of Object.keys(IP)) IP[sP] === AP.i[sP] && delete IP[sP];
+         for (const At of Object.keys(kt)) kt[At] === Lt.g[At] && delete kt[At];
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L993` → after: `L641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L641) · [Before (L993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L993)

```diff
-       LP = (PP, JP) => null !== xP((0, fP.k)().bindings, gP(PP), JP),
+       qt = (tt, pt) => null !== it((0, Rt.i)().bindings, mt(tt), pt),
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L996` → after: `L644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L644) · [Before (L996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L996)

```diff
-         const RP = xP((0, fP.k)().bindings, gP(PP), JP);
+         const ht = it((0, Rt.i)().bindings, mt(tt), pt);
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1002` → after: `L650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L650) · [Before (L1002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L1002)

```diff
-         const RP = (0, AP.s)(JP);
+         const ht = (0, Lt.v)(pt);
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1019` → after: `L667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L667) · [Before (L1019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L1019)

```diff
-         const RP = (0, fP.k)();
+         const ht = (0, Rt.i)();
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1022` → after: `L670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L670) · [Before (L1022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L1022)

```diff
-           const RP = JP ? DP[PP][fP] : AP.i[fP];
+           const ht = pt ? Yt[tt][Rt] : Lt.g[Rt];
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1026` → after: `L674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L674) · [Before (L1026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L1026)

```diff
-           swapSticks: "southpaw" === PP ? JP : RP.swapSticks,
+           swapSticks: "southpaw" === tt ? pt : ht.swapSticks,
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1036-L1038` → after: `L684-L686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L684-L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L684-L686) · [Before (L1036-L1038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L1036-L1038)

```diff
-       iP = () => (0, fP.k)().swapSticks ? "RightStick" : "LeftStick",
-       WP = () => (0, fP.k)().swapSticks ? "LeftStick" : "RightStick",
-       mP = PP => (0, fP.k)().swapSticks && (0, sP.D)(PP),
+       jt = () => (0, Rt.i)().swapSticks ? "RightStick" : "LeftStick",
+       lt = () => (0, Rt.i)().swapSticks ? "LeftStick" : "RightStick",
+       Xt = tt => (0, Rt.i)().swapSticks && (0, At.O)(tt),
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1041-L1043` → after: `L689-L691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L689-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L689-L691) · [Before (L1041-L1043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L1041-L1043)

```diff
-         if (AP.z.has(PP)) return iP();
-         const JP = AP.v[PP];
-         return JP && ("leaderboard" !== JP || (0, SP.f)(PP, (0, SP.d)())) ? jP(JP) : null
+         if (Lt.C.has(tt)) return jt();
+         const pt = Lt.A[tt];
+         return pt && ("leaderboard" !== pt || (0, bt.e)(tt, (0, bt.d)())) ? Tt(pt) : null
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1046` → after: `L694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L694) · [Before (L1046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L1046)

```diff
-   10490: (PP, JP, RP) => {
+   10765: (tt, pt, ht) => {
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1055-L1057` → after: `L703-L705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L703-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L703-L705) · [Before (L1055-L1057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L1055-L1057)

```diff
-       getBoundButton: () => IP.j,
-       getControllerSettings: () => jP.k,
-       getGlyphForNoaAction: () => IP.o,
+       getBoundButton: () => kt.e,
+       getControllerSettings: () => Tt.i,
+       getGlyphForNoaAction: () => kt.k,
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1062` → after: `L710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L710) · [Before (L1062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L1062)

```diff
-       getPadRepeatTiming: () => zP.g,
+       getPadRepeatTiming: () => ft.f,
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1068-L1081` → after: `L716-L729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L716-L729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L716-L729) · [Before (L1068-L1081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L1068-L1081)

```diff
-     var fP = RP(1442),
-       sP = RP(1740),
-       SP = RP(10498),
-       GP = RP(93),
-       lP = RP(16),
-       wP = RP(23),
-       IP = RP(10529),
-       gP = RP(10562),
-       jP = RP(10541),
-       vP = RP(10571),
-       yP = RP(10502),
-       zP = RP(10996),
-       pP = RP(11002),
-       xP = RP(2064);
+     var Rt = ht(1418),
+       At = ht(1716),
+       bt = ht(10769),
+       Ut = ht(77),
+       Gt = ht(22),
+       et = ht(26),
+       kt = ht(10799),
+       mt = ht(10817),
+       Tt = ht(10804),
+       Ot = ht(10821),
+       rt = ht(10775),
+       ft = ht(11267),
+       Kt = ht(11270),
+       it = ht(2071);
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1101` → after: `L749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L749) · [Before (L1101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L1101)

```diff
-           sP = (0, yP.i)(JP.stick, ZP(JP.moveDeadzone)),
+           At = (0, rt.l)(pt.stick, It(pt.moveDeadzone)),
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1160` → after: `L808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L808) · [Before (L1160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L1160)

```diff
-         const JP = (0, yP.i)(PP, .2);
+         const pt = (0, rt.l)(tt, .2);
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1164` → after: `L812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L812) · [Before (L1164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L1164)

```diff
-         const RP = (0, yP.i)(PP, .2),
+         const ht = (0, rt.l)(tt, .2),
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1185` → after: `L833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L833) · [Before (L1185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L1185)

```diff
-         for (let sP = PP instanceof HTMLElement ? PP : null !== (AP = null === PP || void 0 === PP ? void 0 : PP.parentElement) && void 0 !== AP ? AP : null; sP; sP = sP.parentElement) {
+         for (let At = tt instanceof HTMLElement ? tt : null !== (Lt = null === tt || void 0 === tt ? void 0 : tt.parentElement) && void 0 !== Lt ? Lt : null; At; At = At.parentElement) {
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1192` → after: `L840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L840) · [Before (L1192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L1192)

```diff
-         return fP instanceof HTMLElement && aP(fP, JP) ? fP : null
+         return Rt instanceof HTMLElement && Mt(Rt, pt) ? Rt : null
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1207` → after: `L855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L855) · [Before (L1207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L1207)

```diff
-         let RP = YP(PP, JP) ? PP : null,
+         let ht = Ct(tt, pt) ? tt : null,
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1233-L1234` → after: `L881-L882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L881-L882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L881-L882) · [Before (L1233-L1234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L1233-L1234)

```diff
-     var cP = RP(71),
-       FP = RP(1337),
+     var gt = ht(64),
+       Ft = ht(1330),
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1236` → after: `L884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L884) · [Before (L1236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L1236)

```diff
-       qP = RP(1536);
+       vt = ht(1504);
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1250` → after: `L898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L898) · [Before (L1250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L1250)

```diff
-           AP = RP ? `${RP.left},${RP.top},${RP.width},${RP.height}` : "";
+           Lt = ht ? `${ht.left},${ht.top},${ht.width},${ht.height}` : "";
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1253` → after: `L901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L901) · [Before (L1253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L1253)

```diff
-         this.shownKey = AP, JP.classList.toggle("Visible", null !== RP), RP && (JP.classList.toggle("Snap", fP), JP.style.width = `${RP.width}px`, JP.style.height = `${RP.height}px`, JP.style.transform = `translate(${RP.left}px, ${RP.top}px)`, fP && (JP.offsetWidth, JP.classList. … [truncated]
+         this.shownKey = Lt, pt.classList.toggle("Visible", null !== ht), ht && (pt.classList.toggle("Snap", Rt), pt.style.width = `${ht.width}px`, pt.style.height = `${ht.height}px`, pt.style.transform = `translate(${ht.left}px, ${ht.top}px)`, Rt && (pt.offsetWidth, pt.classList. … [truncated]
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1260` → after: `L908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L908) · [Before (L1260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L1260)

```diff
-         const AP = `${window.innerWidth}x${window.innerHeight}@${(()=>{if("undefined"===typeof ResizeObserver)return getComputedStyle(document.documentElement).fontSize;if(!dP){dP=!0;const PP=document.createElement("div");PP.setAttribute("aria-hidden","true"),PP.style.cssText="po … [truncated]
+         const Lt = `${window.innerWidth}x${window.innerHeight}@${(()=>{if("undefined"===typeof ResizeObserver)return getComputedStyle(document.documentElement).fontSize;if(!yt){yt=!0;const tt=document.createElement("div");tt.setAttribute("aria-hidden","true"),tt.style.cssText="po … [truncated]
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1270` → after: `L918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L918) · [Before (L1270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L1270)

```diff
-         return GP <= sP || lP <= SP ? JP : {
+         return Ut <= At || Gt <= bt ? pt : {
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1292` → after: `L940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L940) · [Before (L1292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L1292)

```diff
-     var QP = RP(11010);
+     var xt = ht(11276);
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1322` → after: `L970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L970) · [Before (L1322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L1322)

```diff
-     var UP = RP(11015);
+     var ct = ht(11283);
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1426-L1427` → after: `L1074-L1075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1074-L1075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L1074-L1075) · [Before (L1426-L1427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L1426-L1427)

```diff
-     var VP = RP(11022),
-       EP = RP(2823);
+     var St = ht(11286),
+       Jt = ht(2828);
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1524` → after: `L1172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L1172) · [Before (L1524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L1524)

```diff
-         return null !== fP && void 0 !== fP ? fP : AP
+         return null !== Rt && void 0 !== Rt ? Rt : Lt
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1599` → after: `L1247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L1247) · [Before (L1599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L1599)

```diff
-       YJ = PP => PP.hasAttribute("data-inven-idx") ? "slot" : PP.hasAttribute("data-recipe-key") ? "recipe" : PP.hasAttribute("data-craft-ingredient") || (0, EP.u)(PP) ? "info" : (0, QP.J)(PP) ? "textField" : "button",
+       jp = tt => tt.hasAttribute("data-inven-idx") ? "slot" : tt.hasAttribute("data-recipe-key") ? "recipe" : tt.hasAttribute("data-craft-ingredient") || (0, Jt.v)(tt) ? "info" : (0, xt.Q)(tt) ? "textField" : "button",
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1606` → after: `L1254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L1254) · [Before (L1606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L1606)

```diff
-           recipe: null !== (JP = PP && (null === (RP = WJ(PP)) || void 0 === RP ? void 0 : RP.getAttribute("data-recipe-key"))) && void 0 !== JP ? JP : null
+           recipe: null !== (pt = tt && (null === (ht = Xp(tt)) || void 0 === ht ? void 0 : ht.getAttribute("data-recipe-key"))) && void 0 !== pt ? pt : null
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1662` → after: `L1310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L1310) · [Before (L1662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L1662)

```diff
-           xP = null !== (LP = GP.get(PP)) && void 0 !== LP ? LP : null, xP || (xP = {
+           it = null !== (qt = Ut.get(tt)) && void 0 !== qt ? qt : null, it || (it = {
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1683` → after: `L1331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L1331) · [Before (L1683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L1683)

```diff
-             scrollGroup: null !== (ZP = null === pP || void 0 === pP ? void 0 : pP.group) && void 0 !== ZP ? ZP : null,
+             scrollGroup: null !== (It = null === Kt || void 0 === Kt ? void 0 : Kt.group) && void 0 !== It ? It : null,
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1685` → after: `L1333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L1333) · [Before (L1685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L1685)

```diff
-             clip: null !== (nP = null === pP || void 0 === pP ? void 0 : pP.box) && void 0 !== nP ? nP : null,
+             clip: null !== (Qt = null === Kt || void 0 === Kt ? void 0 : Kt.box) && void 0 !== Qt ? Qt : null,
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1689` → after: `L1337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L1337) · [Before (L1689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L1689)

```diff
-             scrollContainer: null !== (DP = null === pP || void 0 === pP ? void 0 : pP.container) && void 0 !== DP ? DP : null
+             scrollContainer: null !== (Yt = null === Kt || void 0 === Kt ? void 0 : Kt.container) && void 0 !== Yt ? Yt : null
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1717` → after: `L1365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L1365) · [Before (L1717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L1717)

```diff
-         return null !== (PP = null === (JP = this.latched) || void 0 === JP ? void 0 : JP.hold) && void 0 !== PP ? PP : null
+         return null !== (tt = null === (pt = this.latched) || void 0 === pt ? void 0 : pt.hold) && void 0 !== tt ? tt : null
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1723` → after: `L1371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L1371) · [Before (L1723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L1723)

```diff
-     var kJ = RP(11028);
+     var Zp = ht(11291);
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1747` → after: `L1395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L1395) · [Before (L1747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L1747)

```diff
-           SP = `${fP}|${Math.round(AP.clientX)},${Math.round(AP.clientY)}`,
+           bt = `${Rt}|${Math.round(Lt.clientX)},${Math.round(Lt.clientY)}`,
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1755` → after: `L1403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L1403) · [Before (L1755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L1755)

```diff
-         if (GP) return void("element" === sP.kind ? (0, QP.l)(sP.element, sP.element, eJ(AP)) : PP.hover(null, AP));
+         if (Ut) return void("element" === At.kind ? (0, xt.q)(At.element, At.element, Np(Lt)) : tt.hover(null, Lt));
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1758` → after: `L1406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L1406) · [Before (L1758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L1758)

```diff
-         "element" === gP.kind ? (0, QP.l)(gP.element, jP, eJ(AP)) : jP && (0, QP.l)(null, jP, eJ(AP))
+         "element" === mt.kind ? (0, xt.q)(mt.element, Tt, Np(Lt)) : Tt && (0, xt.q)(null, Tt, Np(Lt))
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1768` → after: `L1416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L1416) · [Before (L1768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L1768)

```diff
-         "element" === PP.kind && (0, QP.l)(PP.element, JP, eJ(RP))
+         "element" === tt.kind && (0, xt.q)(tt.element, pt, Np(ht))
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1787` → after: `L1435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L1435) · [Before (L1787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L1787)

```diff
-         return 0 !== (0, yP.i)(PP, .2).y
+         return 0 !== (0, rt.l)(tt, .2).y
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1807` → after: `L1455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L1455) · [Before (L1807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L1807)

```diff
-     var CJ = RP(11030);
+     var cp = ht(11300);
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1840` → after: `L1488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L1488) · [Before (L1840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L1840)

```diff
-         return PP = (0, IP.j)("inventory"), !uJ.map(IP.j).includes(PP) && !(0, yP.D)(PP);
+         return tt = (0, kt.e)("inventory"), !ph.map(kt.e).includes(tt) && !(0, rt.O)(tt);
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1887` → after: `L1535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L1535) · [Before (L1887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L1887)

```diff
-               for (const RP of gP.querySelectorAll(`${DJ}:first-child`)) {
+               for (const ht of mt.querySelectorAll(`${Bp}:first-child`)) {
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1905` → after: `L1553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L1553) · [Before (L1905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L1905)

```diff
-                   xP = pP && !fP.has(pP.container) ? pP : null;
+                   it = Kt && !Rt.has(Kt.container) ? Kt : null;
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1910` → after: `L1558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L1558) · [Before (L1910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L1910)

```diff
-                   scrollGroup: null !== (GP = null === xP || void 0 === xP ? void 0 : xP.group) && void 0 !== GP ? GP : null,
+                   scrollGroup: null !== (Ut = null === it || void 0 === it ? void 0 : it.group) && void 0 !== Ut ? Ut : null,
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1912` → after: `L1560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L1560) · [Before (L1912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L1912)

```diff
-                   clip: null !== (lP = null === xP || void 0 === xP ? void 0 : xP.box) && void 0 !== lP ? lP : null,
+                   clip: null !== (Gt = null === it || void 0 === it ? void 0 : it.box) && void 0 !== Gt ? Gt : null,
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1916` → after: `L1564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L1564) · [Before (L1916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L1916)

```diff
-                   scrollContainer: null !== (wP = null === xP || void 0 === xP ? void 0 : xP.container) && void 0 !== wP ? wP : null
+                   scrollContainer: null !== (et = null === it || void 0 === it ? void 0 : it.container) && void 0 !== et ? et : null
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1964-L1965` → after: `L1612-L1613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1612-L1613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L1612-L1613) · [Before (L1964-L1965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L1964-L1965)

```diff
-           this.focused = null, this.focusTarget = null, this.lastRect = null, this.panelMemory = new Map, this.reopenSlotIdx = null, this.dpadTimers = new Map(yP.y.map((PP => [PP, (0, zP.c)(yP.C)]))), this.stickRepeat = new yP.d((0, zP.c)(yP._)), this.pageUpTimer = (0, zP.c)(yP.U … [truncated]
-             this.endInteraction((0, VP.g)()), (0, VP.i)() || this.forgetSurface()
+           this.focused = null, this.focusTarget = null, this.lastRect = null, this.panelMemory = new Map, this.reopenSlotIdx = null, this.dpadTimers = new Map(rt.I.map((tt => [tt, (0, ft.e)(rt.L)]))), this.stickRepeat = new rt.d((0, ft.e)(rt.hb)), this.pageUpTimer = (0, ft.e)(rt. … [truncated]
+             this.endInteraction((0, St.f)()), (0, St.g)() || this.forgetSurface()
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1968` → after: `L1616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L1616) · [Before (L1968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L1968)

```diff
-             this.reopenSlotIdx = null !== (PP = this.focused ? OJ(this.focused).idx : null) && void 0 !== PP ? PP : this.reopenSlotIdx, this.focused = null, this.focusTarget = null, this.lastRect = null, this.placeAfterCategory = null, (0, VP.r)(), this.panelMemory.clear(), this. … [truncated]
+             this.reopenSlotIdx = null !== (tt = this.focused ? dp(this.focused).idx : null) && void 0 !== tt ? tt : this.reopenSlotIdx, this.focused = null, this.focusTarget = null, this.lastRect = null, this.placeAfterCategory = null, (0, St.s)(), this.panelMemory.clear(), this. … [truncated]
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1973-L1974` → after: `L1621-L1622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1621-L1622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L1621-L1622) · [Before (L1973-L1974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L1973-L1974)

```diff
-           }, this.shouldBlockRealPointer = PP => PP.isTrusted && !(0, xP.r)(PP) && this.isShowing(), this.noteRealPointer = PP => {
-             PP instanceof MouseEvent && PP.isTrusted && !(0, xP.r)(PP) && (this.lastRealPointer ??= {
+           }, this.shouldBlockRealPointer = tt => tt.isTrusted && !(0, it.o)(tt) && this.isShowing(), this.noteRealPointer = tt => {
+             tt instanceof MouseEvent && tt.isTrusted && !(0, it.o)(tt) && (this.lastRealPointer ??= {
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1980` → after: `L1628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L1628) · [Before (L1980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L1980)

```diff
-             return PP === (0, IP.j)("inventoryClose") ? !(null !== (JP = (0, VP.g)()) && void 0 !== JP && JP.isHolding()) : !(PP !== (0, IP.j)("inventory") || !PR()) || ((0, yP.D)(PP) ? this.isNavButton(PP) : EJ.some((JP => (0, IP.j)(JP) === PP)))
+             return tt === (0, kt.e)("inventoryClose") ? !(null !== (pt = (0, St.f)()) && void 0 !== pt && pt.isHolding()) : !(tt !== (0, kt.e)("inventory") || !hh()) || ((0, rt.O)(tt) ? this.isNavButton(tt) : th.some((pt => (0, kt.e)(pt) === tt)))
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1985-L1987` → after: `L1633-L1635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1633-L1635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L1633-L1635) · [Before (L1985-L1987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L1985-L1987)

```diff
-           const SP = (0, VP.g)();
-           if (!(0, vP.j)()) return void(this.wasShowing && (this.endInteraction(SP), this.rehoverRealPointer()));
-           this.wasShowing = !0, this.applyFocusRequest(), PP.wokeDevice && this.focusWakePointer(!(null === SP || void 0 === SP || !SP.isHolding())), this.applyCategoryPlace(), this.ensureFocus(), "cursor" !== (0, jP.k)().inventoryNavigation || this.pointer || this.engagePointer( … [truncated]
+           const bt = (0, St.f)();
+           if (!(0, Ot.g)()) return void(this.wasShowing && (this.endInteraction(bt), this.rehoverRealPointer()));
+           this.wasShowing = !0, this.applyFocusRequest(), tt.wokeDevice && this.focusWakePointer(!(null === bt || void 0 === bt || !bt.isHolding())), this.applyCategoryPlace(), this.ensureFocus(), "cursor" !== (0, Tt.i)().inventoryNavigation || this.pointer || this.engagePointer( … [truncated]
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1994` → after: `L1642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L1642) · [Before (L1994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L1994)

```diff
-             yP = null !== (JP = null === (RP = wP.actionElement) || void 0 === RP ? void 0 : RP.querySelector(".DoCraftItem")) && void 0 !== JP ? JP : wP.actionElement;
+             rt = null !== (pt = null === (ht = et.actionElement) || void 0 === ht ? void 0 : ht.querySelector(".DoCraftItem")) && void 0 !== pt ? pt : et.actionElement;
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2005` → after: `L1653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L1653) · [Before (L2005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L2005)

```diff
-             pressed: PP.isHeld((0, IP.j)("inventoryPrimary"))
+             pressed: tt.isHeld((0, kt.e)("inventoryPrimary"))
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2021` → after: `L1669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L1669) · [Before (L2021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L2021)

```diff
-             pressHints: null !== (AP = null === (fP = wP.press) || void 0 === fP ? void 0 : fP.hints) && void 0 !== AP ? AP : null,
+             pressHints: null !== (Lt = null === (Rt = et.press) || void 0 === Rt ? void 0 : Rt.hints) && void 0 !== Lt ? Lt : null,
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2037` → after: `L1685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L1685) · [Before (L2037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L2037)

```diff
-           this.setFocus(null !== (JP = LJ(RP, AP)) && void 0 !== JP ? JP : PP ? zJ(RP, AP, (PP => {
+           this.setFocus(null !== (pt = op(ht, Lt)) && void 0 !== pt ? pt : tt ? Kp(ht, Lt, (tt => {
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2044` → after: `L1692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L1692) · [Before (L2044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L2044)

```diff
-           })) : null, !1), "cursor" === (0, jP.k)().inventoryNavigation && (this.pointer = {
+           })) : null, !1), "cursor" === (0, Tt.i)().inventoryNavigation && (this.pointer = {
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2052` → after: `L1700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L1700) · [Before (L2052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L2052)

```diff
-           if (!PP || "keyboardMouse" !== lP.e.get("activeInputDevice")) return;
+           if (!tt || "keyboardMouse" !== Gt.b.get("activeInputDevice")) return;
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2054` → after: `L1702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L1702) · [Before (L2054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L2054)

```diff
-           JP && (0, QP.l)(null, JP, PP)
+           pt && (0, xt.q)(null, pt, tt)
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2067` → after: `L1715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L1715) · [Before (L2067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L2067)

```diff
-           return this.focused && null !== (PP = this.getTargets().byElement.get(this.focused)) && void 0 !== PP ? PP : null
+           return this.focused && null !== (tt = this.getTargets().byElement.get(this.focused)) && void 0 !== tt ? tt : null
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2095` → after: `L1743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L1743) · [Before (L2095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L2095)

```diff
-               })(JP, (0, VP.g)()),
+               })(pt, (0, St.f)()),
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2098` → after: `L1746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L1746) · [Before (L2098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L2098)

```diff
-             fP = null !== PP || void 0 !== GP, AP = null !== (sP = null !== (SP = null !== PP && void 0 !== PP ? PP : GP) && void 0 !== SP ? SP : lP && RP.get(lP)) && void 0 !== sP ? sP : HJ(JP)
+             Rt = null !== tt || void 0 !== Ut, Lt = null !== (At = null !== (bt = null !== tt && void 0 !== tt ? tt : Ut) && void 0 !== bt ? bt : Gt && ht.get(Gt)) && void 0 !== At ? At : Ip(pt)
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2113` → after: `L1761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L1761) · [Before (L2113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L2113)

```diff
-             if ("cursor" === (0, jP.k)().inventoryNavigation) {
+             if ("cursor" === (0, Tt.i)().inventoryNavigation) {
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2141` → after: `L1789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L1789) · [Before (L2141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L2141)

```diff
-           this.focusTarget = JP, (null === JP || void 0 === JP ? void 0 : JP.element) !== this.focused && (this.focused = null !== (PP = null === JP || void 0 === JP ? void 0 : JP.element) && void 0 !== PP ? PP : null, JP && (this.panelMemory.set(JP.panel, JP.element), this.lastR … [truncated]
+           this.focusTarget = pt, (null === pt || void 0 === pt ? void 0 : pt.element) !== this.focused && (this.focused = null !== (tt = null === pt || void 0 === pt ? void 0 : pt.element) && void 0 !== tt ? tt : null, pt && (this.panelMemory.set(pt.panel, pt.element), this.lastR … [truncated]
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2145` → after: `L1793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L1793) · [Before (L2145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L2145)

```diff
-             AP = RP && (0, jP.k)().cursorMagnetism ? GJ(pJ(RP)) : null;
+             Lt = ht && (0, Tt.i)().cursorMagnetism ? Gp(ip(ht)) : null;
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2148` → after: `L1796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L1796) · [Before (L2148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L2148)

```diff
-             moveDeadzone: (0, jP.k)().moveDeadzone,
+             moveDeadzone: (0, Tt.i)().moveDeadzone,
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2151` → after: `L1799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L1799) · [Before (L2151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L2151)

```diff
-             cursorSpeedPercent: (0, jP.k)().cursorSpeed,
+             cursorSpeedPercent: (0, Tt.i)().cursorSpeed,
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2184` → after: `L1832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L1832) · [Before (L2184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L2184)

```diff
-             return null !== (AP = yJ(fP, JP, RP)) && void 0 !== AP ? AP : zJ(PP, JP)
+             return null !== (Lt = fp(Rt, pt, ht)) && void 0 !== Lt ? Lt : Kp(tt, pt)
```

#### 111. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2189` → after: `L1837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L1837) · [Before (L2189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L2189)

```diff
-           return !VJ.some((JP => (0, IP.j)(JP) === PP)) && !(PP === (0, IP.j)("inventory") && PR())
+           return !Jp.some((pt => (0, kt.e)(pt) === tt)) && !(tt === (0, kt.e)("inventory") && hh())
```

#### 112. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2192` → after: `L1840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L1840) · [Before (L2192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L2192)

```diff
-           const RP = (0, jP.k)().inventoryNavigation,
+           const ht = (0, Tt.i)().inventoryNavigation,
```

#### 113. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2198` → after: `L1846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L1846) · [Before (L2198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L2198)

```diff
-           for (const lP of yP.y) {
+           for (const Gt of rt.I) {
```

#### 114. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2202` → after: `L1850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L1850) · [Before (L2202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L2202)

```diff
-           const sP = this.stickGate.update(PP.leftStick, (0, jP.k)().moveDeadzone);
+           const At = this.stickGate.update(tt.leftStick, (0, Tt.i)().moveDeadzone);
```

#### 115. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2204-L2205` → after: `L1852-L1853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1852-L1853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L1852-L1853) · [Before (L2204-L2205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L2204-L2205)

```diff
-             const JP = ((PP, JP, RP, AP) => "hybrid" !== PP ? "cursor" === PP : !AP && (JP || RP))(RP, null !== this.pointer, sP, null !== fP);
-             return JP && !this.pointer && this.engagePointer(), void(this.pointer && this.moveCursor(PP, "cursor" === RP ? AP : {
+             const pt = ((tt, pt, ht, Lt) => "hybrid" !== tt ? "cursor" === tt : !Lt && (pt || ht))(ht, null !== this.pointer, At, null !== Rt);
+             return pt && !this.pointer && this.engagePointer(), void(this.pointer && this.moveCursor(tt, "cursor" === ht ? Lt : {
```

#### 116. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2210-L2211` → after: `L1858-L1859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1858-L1859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L1858-L1859) · [Before (L2210-L2211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L2210-L2211)

```diff
-           const SP = (0, yP.i)(PP.leftStick, (0, jP.k)().moveDeadzone),
-             GP = this.stickRepeat.update(sP ? (0, yP.$)(SP) : null, JP);
+           const bt = (0, rt.l)(tt.leftStick, (0, Tt.i)().moveDeadzone),
+             Ut = this.stickRepeat.update(At ? (0, rt.ib)(bt) : null, pt);
```

#### 117. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2222-L2223` → after: `L1870-L1871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1870-L1871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L1870-L1871) · [Before (L2222-L2223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L2222-L2223)

```diff
-           const PP = (0, VP.r)();
-           PP && (this.targets.invalidate(), this.setFocus((0, VP.e)(this.getTargets().targets, PP)))
+           const tt = (0, St.s)();
+           tt && (this.targets.invalidate(), this.setFocus((0, St.c)(this.getTargets().targets, tt)))
```

#### 118. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2227-L2228` → after: `L1875-L1876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1875-L1876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L1875-L1876) · [Before (L2227-L2228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L2227-L2228)

```diff
-           const fP = PP.wasPressed((0, IP.j)("inventoryPanelPrevious")),
-             sP = PP.wasPressed((0, IP.j)("inventoryPanelNext"));
+           const Rt = tt.wasPressed((0, kt.e)("inventoryPanelPrevious")),
+             At = tt.wasPressed((0, kt.e)("inventoryPanelNext"));
```

#### 119. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2240` → after: `L1888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L1888) · [Before (L2240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L2240)

```diff
-           })(SP, aJ), wP = null !== (JP = null === (RP = this.focusTarget) || void 0 === RP ? void 0 : RP.panel) && void 0 !== JP ? JP : null, gP = sP ? 1 : -1, 0 === lP.length ? null : lP[lJ(null === wP ? -1 : lP.indexOf(wP), lP.length, gP)]);
+           })(bt, Cp), et = null !== (pt = null === (ht = this.focusTarget) || void 0 === ht ? void 0 : ht.panel) && void 0 !== pt ? pt : null, mt = At ? 1 : -1, 0 === Gt.length ? null : Gt[ep(null === et ? -1 : Gt.indexOf(et), Gt.length, mt)]);
```

#### 120. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2245` → after: `L1893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L1893) · [Before (L2245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L2245)

```diff
-             yP = null !== (AP = vP.find((PP => PP.element === jP && PP.visible))) && void 0 !== AP ? AP : RR(vP, (0, VP.g)());
+             rt = null !== (Lt = Ot.find((tt => tt.element === Tt && tt.visible))) && void 0 !== Lt ? Lt : Rh(Ot, (0, St.f)());
```

#### 121. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2249-L2250` → after: `L1897-L1898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1897-L1898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L1897-L1898) · [Before (L2249-L2250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L2249-L2250)

```diff
-           const RP = (0, IP.j)("menuPageUp"),
-             AP = (0, IP.j)("menuPageDown"),
+           const ht = (0, kt.e)("menuPageUp"),
+             Lt = (0, kt.e)("menuPageDown"),
```

#### 122. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2255` → after: `L1903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L1903) · [Before (L2255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L2255)

```diff
-           if (!PP.wasPressed(sP ? AP : RP) && this.hasCategories) return;
+           if (!tt.wasPressed(At ? Lt : ht) && this.hasCategories) return;
```

#### 123. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2261` → after: `L1909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L1909) · [Before (L2261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L2261)

```diff
-               return (0, QP.j)(AP, (0, QP.z)(AP)), !0
+               return (0, xt.p)(Lt, (0, xt.E)(Lt)), !0
```

#### 124. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2265` → after: `L1913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L1913) · [Before (L2265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L2265)

```diff
-             const PP = null !== (GP = null === (lP = this.focusTarget) || void 0 === lP ? void 0 : lP.scrollGroup) && void 0 !== GP ? GP : null,
+             const tt = null !== (Ut = null === (Gt = this.focusTarget) || void 0 === Gt ? void 0 : Gt.scrollGroup) && void 0 !== Ut ? Ut : null,
```

#### 125. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2274` → after: `L1922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L1922) · [Before (L2274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L2274)

```diff
-           } = this.getTargets(), gP = this.currentTarget(), jP = gP && cJ(gP) ? gP : wP.find((PP => cJ(PP) && PP.visible));
+           } = this.getTargets(), mt = this.currentTarget(), Tt = mt && np(mt) ? mt : et.find((tt => np(tt) && tt.visible));
```

#### 126. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2280` → after: `L1928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L1928) · [Before (L2280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L2280)

```diff
-               SP = fP.y + ("Down" === RP ? AP : -AP);
+               bt = Rt.y + ("Down" === ht ? Lt : -Lt);
```

#### 127. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2292` → after: `L1940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L1940) · [Before (L2292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L2292)

```diff
-           this.setFocus(null !== vP && void 0 !== vP ? vP : jP)
+           this.setFocus(null !== Ot && void 0 !== Ot ? Ot : Tt)
```

#### 128. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2299` → after: `L1947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L1947) · [Before (L2299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L2299)

```diff
-           } = this.getTargets(), lP = this.pointer, wP = !lP && this.focusTarget && cJ(this.focusTarget) ? this.focusTarget.scrollContainer : null, IP = lP && (null === (JP = GP.find((PP => PP.clip && xJ(PP.clip, lP)))) || void 0 === JP ? void 0 : JP.scrollContainer), gP = null ! … [truncated]
+           } = this.getTargets(), Gt = this.pointer, et = !Gt && this.focusTarget && np(this.focusTarget) ? this.focusTarget.scrollContainer : null, kt = Gt && (null === (pt = Ut.find((tt => tt.clip && qp(tt.clip, Gt)))) || void 0 === pt ? void 0 : pt.scrollContainer), mt = null ! … [truncated]
```

#### 129. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2319` → after: `L1967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L1967) · [Before (L2319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L2319)

```diff
-           }, AP = this.focused ? WJ(this.focused) : null, fP = AP ? (0, CJ.d)(AP) : null;
+           }, Lt = this.focused ? Xp(this.focused) : null, Rt = Lt ? (0, cp.b)(Lt) : null;
```

#### 130. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2335` → after: `L1983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L1983) · [Before (L2335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L2335)

```diff
-               const sP = (0, IP.j)(fP);
+               const At = (0, kt.e)(Rt);
```

#### 131. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2348-L2349` → after: `L1996-L1997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1996-L1997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L1996-L1997) · [Before (L2348-L2349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L2348-L2349)

```diff
-           const AP = PP.wasPressed((0, IP.j)("inventoryPrimary")) || PP.wasPressed((0, IP.j)("inventoryHotbarSwap"));
-           if (!AP && !PP.wasPressed((0, IP.j)("inventoryClose")) && !JP.isHolding()) return !(PP.wasPressed((0, IP.j)("inventory")) && PR());
+           const Lt = tt.wasPressed((0, kt.e)("inventoryPrimary")) || tt.wasPressed((0, kt.e)("inventoryHotbarSwap"));
+           if (!Lt && !tt.wasPressed((0, kt.e)("inventoryClose")) && !pt.isHolding()) return !(tt.wasPressed((0, kt.e)("inventory")) && hh());
```

#### 132. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2360` → after: `L2008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2008) · [Before (L2360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L2360)

```diff
-           } = this.getTargets(), fP = document.querySelector(UJ), sP = null !== (JP = fP && AP.get(fP)) && void 0 !== JP ? JP : RP.find((PP => "hotbar" === PP.panel));
+           } = this.getTargets(), Rt = document.querySelector(ap), At = null !== (pt = Rt && Lt.get(Rt)) && void 0 !== pt ? pt : ht.find((tt => "hotbar" === tt.panel));
```

#### 133. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2370` → after: `L2018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2018) · [Before (L2370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L2370)

```diff
-           const AP = (0, IP.j)("inventoryDrop");
+           const Lt = (0, kt.e)("inventoryDrop");
```

#### 134. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2378` → after: `L2026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2026) · [Before (L2378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L2378)

```diff
-             return void(PP && (this.dropFrom(PP, !1, RP), this.dropLatch.press(PP, this.focusKey(), JP, pP.c[(0, jP.k)().tapHoldTime].dropStackMs), this.afterAction()))
+             return void(tt && (this.dropFrom(tt, !1, ht), this.dropLatch.press(tt, this.focusKey(), pt, Kt.b[(0, Tt.i)().tapHoldTime].dropStackMs), this.afterAction()))
```

#### 135. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2382` → after: `L2030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2030) · [Before (L2382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L2382)

```diff
-           sP && ((PP, JP, RP) => "held" === PP.kind ? JP : !JP && RP(PP.idx))(sP, RP.isHolding(), RP.hasItemAt) && (this.dropFrom(sP, !0, RP), this.afterAction())
+           At && ((tt, pt, ht) => "held" === tt.kind ? pt : !pt && ht(tt.idx))(At, ht.isHolding(), ht.hasItemAt) && (this.dropFrom(At, !0, ht), this.afterAction())
```

#### 136. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2405` → after: `L2053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2053) · [Before (L2405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L2405)

```diff
-           switch (sP && JR.has(PP) && (0, xP.y)(sP), PP) {
+           switch (At && Lh.has(tt) && (0, it.v)(At), tt) {
```

#### 137. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2423` → after: `L2071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2071) · [Before (L2423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L2423)

```diff
-               (0, QP.j)(sP, (0, QP.z)(sP));
+               (0, xt.p)(At, (0, xt.E)(At));
```

#### 138. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2426` → after: `L2074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2074) · [Before (L2426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L2426)

```diff
-               (0, QP.J)(sP) && (0, QP.H)(sP);
+               (0, xt.Q)(At) && (0, xt.N)(At);
```

#### 139. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2457` → after: `L2105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2105) · [Before (L2457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L2457)

```diff
-           })(PP, this.state) || (this.state = PP, wP.m.lg(kJ.e, PP))
+           })(tt, this.state) || (this.state = tt, et.m.bm(Zp.e, tt))
```

#### 140. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2461-L2464` → after: `L2109-L2112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2109-L2112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2109-L2112) · [Before (L2461-L2464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L2461-L2464)

```diff
-     var SR = RP(11032),
-       GR = RP(445),
-       lR = RP(1993),
-       wR = RP(10532);
+     var Gh = ht(11302),
+       eh = ht(424),
+       kh = ht(1982),
+       mh = ht(10801);
```

#### 141. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2466` → after: `L2114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2114) · [Before (L2466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L2466)

```diff
-       gR = PP => PP instanceof HTMLElement && (0, EP.p)(PP) && !(0, EP.u)(PP),
+       Oh = tt => tt instanceof HTMLElement && (0, Jt.p)(tt) && !(0, Jt.v)(tt),
```

#### 142. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2470` → after: `L2118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2118) · [Before (L2470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L2470)

```diff
-         for (const fP of null !== (RP = null === (AP = PP.parentElement) || void 0 === AP ? void 0 : AP.children) && void 0 !== RP ? RP : []) {
+         for (const Rt of null !== (ht = null === (Lt = tt.parentElement) || void 0 === Lt ? void 0 : Lt.children) && void 0 !== ht ? ht : []) {
```

#### 143. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2529` → after: `L2177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2177) · [Before (L2529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L2529)

```diff
-           AP[RP] && !(fP ? sP : SP) || GP.add(RP)
+           Lt[ht] && !(Rt ? At : bt) || Ut.add(ht)
```

#### 144. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2598-L2600` → after: `L2246-L2248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2246-L2248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2246-L2248) · [Before (L2598-L2600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L2598-L2600)

```diff
-     var iR = RP(2080),
-       WR = RP(11037),
-       mR = RP(11046);
+     var Xh = ht(2093),
+       sh = ht(11308),
+       dh = ht(11316);
```

#### 145. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2602-L2609` → after: `L2250-L2257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2250-L2257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2250-L2257) · [Before (L2602-L2609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L2602-L2609)

```diff
-         if ("death" !== PP || "inGame" !== lP.e.get("gameState") || "off" === (0, jP.k)().quickChat || null === (0, iR.b)()) return !1;
-         const JP = (0, IP.j)("chat");
-         return JP !== (0, IP.j)("menuConfirm") && JP !== (0, IP.j)("menuBack")
-       },
-       rR = new WR.b;
-     var XR = RP(5809),
-       oR = RP(11053),
-       NR = RP(11056);
+         if ("death" !== tt || "inGame" !== Gt.b.get("gameState") || "off" === (0, Tt.i)().quickChat || null === (0, Xh.d)()) return !1;
+         const pt = (0, kt.e)("chat");
+         return pt !== (0, kt.e)("menuConfirm") && pt !== (0, kt.e)("menuBack")
+       },
+       uh = new sh.e;
+     var Ph = ht(6042),
+       gh = ht(11320),
+       Fh = ht(11327);
```

#### 146. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2637` → after: `L2285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2285) · [Before (L2637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L2637)

```diff
-         })([...RP.querySelectorAll("[data-pad-tab]")].filter((PP => (0, EP.p)(PP) && !(0, EP.u)(PP))), AP);
+         })([...ht.querySelectorAll("[data-pad-tab]")].filter((tt => (0, Jt.p)(tt) && !(0, Jt.v)(tt))), Lt);
```

#### 147. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2639` → after: `L2287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2287) · [Before (L2639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L2639)

```diff
-         const SP = null !== (fP = null === PP || void 0 === PP ? void 0 : PP.getFocused()) && void 0 !== fP ? fP : null,
+         const bt = null !== (Rt = null === tt || void 0 === tt ? void 0 : tt.getFocused()) && void 0 !== Rt ? Rt : null,
```

#### 148. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2648-L2649` → after: `L2296-L2297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2296-L2297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2296-L2297) · [Before (L2648-L2649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L2648-L2649)

```diff
-         const RP = oP(null !== (JP = iP(PP, "x")) && void 0 !== JP ? JP : PP),
-           AP = (0, EP.e)(PP).filter((PP => !(0, EP.u)(PP))),
+         const ht = ut(null !== (pt = jt(tt, "x")) && void 0 !== pt ? pt : tt),
+           Lt = (0, Jt.f)(tt).filter((tt => !(0, Jt.v)(tt))),
```

#### 149. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2651` → after: `L2299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2299) · [Before (L2651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L2651)

```diff
-         return (fP.length > 0 ? fP : AP).sort(((PP, JP) => aR(PP.getBoundingClientRect(), JP.getBoundingClientRect())))
+         return (Rt.length > 0 ? Rt : Lt).sort(((tt, pt) => jh(tt.getBoundingClientRect(), pt.getBoundingClientRect())))
```

#### 150. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2677` → after: `L2325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2325) · [Before (L2677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L2677)

```diff
-         const sP = null !== (AP = null === PP || void 0 === PP ? void 0 : PP.getFocused()) && void 0 !== AP ? AP : null,
+         const At = null !== (Lt = null === tt || void 0 === tt ? void 0 : tt.getFocused()) && void 0 !== Lt ? Lt : null,
```

#### 151. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2679` → after: `L2327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2327) · [Before (L2679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L2679)

```diff
-           GP = null !== (fP = sP ? iP(sP, SP, JP) : null) && void 0 !== fP ? fP : mP(JP, SP);
+           Ut = null !== (Rt = At ? jt(At, bt, pt) : null) && void 0 !== Rt ? Rt : Xt(pt, bt);
```

#### 152. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2681` → after: `L2329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2329) · [Before (L2681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L2681)

```diff
-         const lP = sP ? (0, QP.z)(sP) : null;
+         const Gt = At ? (0, xt.E)(At) : null;
```

#### 153. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2698` → after: `L2346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2346) · [Before (L2698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L2698)

```diff
-           GP = hR((0, QP.z)(sP), SP.map((PP => PP.getBoundingClientRect()))),
+           Ut = Ch((0, xt.E)(At), bt.map((tt => tt.getBoundingClientRect()))),
```

#### 154. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2700` → after: `L2348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2348) · [Before (L2700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L2700)

```diff
-         return PP.setFocus(null !== lP && void 0 !== lP && lP.isConnected ? lP : null !== (AP = SP[GP]) && void 0 !== AP ? AP : null, {
+         return tt.setFocus(null !== Gt && void 0 !== Gt && Gt.isConnected ? Gt : null !== (Lt = bt[Ut]) && void 0 !== Lt ? Lt : null, {
```

#### 155. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2705-L2706` → after: `L2353-L2354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2353-L2354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2353-L2354) · [Before (L2705-L2706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L2705-L2706)

```diff
-         const JP = (0, IP.j)(PP);
-         return (0, yP.D)(JP) || wR.u.some((PP => (0, IP.j)(PP) === JP)) ? null : JP
+         const pt = (0, kt.e)(tt);
+         return (0, rt.O)(pt) || mh.y.some((tt => (0, kt.e)(tt) === pt)) ? null : pt
```

#### 156. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2716` → after: `L2364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2364) · [Before (L2716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L2716)

```diff
-             return null !== (JP = null === (RP = cR(PP)) || void 0 === RP ? void 0 : RP.querySelector("[data-pad-tab][data-pad-selected='true']")) && void 0 !== JP ? JP : null
+             return null !== (pt = null === (ht = nh(tt)) || void 0 === ht ? void 0 : ht.querySelector("[data-pad-tab][data-pad-selected='true']")) && void 0 !== pt ? pt : null
```

#### 157. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2719` → after: `L2367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2367) · [Before (L2719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L2719)

```diff
-         (0, SR.b)(), RP === GR.r.SETTINGS && (0, lR.k)(lP.e.get("openEverythingMenuName")) ? lP.e.set({
+         (0, Gh.b)(), ht === eh.q.SETTINGS && (0, kh.i)(Gt.b.get("openEverythingMenuName")) ? Gt.b.set({
```

#### 158. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2721` → after: `L2369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2369) · [Before (L2721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L2721)

```diff
-         }) : (0, lR.E)((0, NR.c)("padMenuShortcut"), RP, AP), PP && sP && fP && FR(PP, JP, sP, fP.closest("[data-pad-tabs]"))
+         }) : (0, kh.I)((0, Fh.d)("padMenuShortcut"), ht, Lt), tt && At && Rt && vh(tt, pt, At, Rt.closest("[data-pad-tabs]"))
```

#### 159. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2724-L2726` → after: `L2372-L2374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2372-L2374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2372-L2374) · [Before (L2724-L2726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L2724-L2726)

```diff
-       tR = PP => null !== (0, oR.d)() && "popup" !== PP.layer.kind && !cR(PP.root) && !UR(PP.root),
-       bR = (0, zP.c)(yP.U),
-       VR = (0, zP.c)(yP.U),
+       Eh = tt => null !== (0, gh.b)() && "popup" !== tt.layer.kind && !nh(tt.root) && !ah(tt.root),
+       Sh = (0, ft.e)(rt.cb),
+       Jh = (0, ft.e)(rt.cb),
```

#### 160. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2729-L2730` → after: `L2377-L2378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2377-L2378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2377-L2378) · [Before (L2729-L2730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L2729-L2730)

```diff
-             const RP = (0, IP.j)("chat");
-             return OR(JP) && PP.isHeld(RP) ? "hold" === rR.update(PP.wasPressed(RP), PP.isHeld(RP), performance.now(), pP.c[(0, jP.k)().tapHoldTime].wheelMs) && (gP.d.consumeButton(RP), wP.m.lg(mR.q), !0) : (rR.release(), !1)
+             const ht = (0, kt.e)("chat");
+             return Wh(pt) && tt.isHeld(ht) ? "hold" === uh.update(tt.wasPressed(ht), tt.isHeld(ht), performance.now(), Kt.b[(0, Tt.i)().tapHoldTime].wheelMs) && (mt.d.consumeButton(ht), et.m.bm(dh.q), !0) : (uh.release(), !1)
```

#### 161. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2737` → after: `L2385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2385) · [Before (L2737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L2737)

```diff
-           if (JP.wasPressed((0, IP.j)(SP))) {
+           if (pt.wasPressed((0, kt.e)(bt))) {
```

#### 162. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2743` → after: `L2391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2391) · [Before (L2743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L2743)

```diff
-               null !== (fP = (0, oR.d)()) && void 0 !== fP && fP(GP) && PP && JP && FR(PP, AP, JP, null)
+               null !== (Rt = (0, gh.b)()) && void 0 !== Rt && Rt(Ut) && tt && pt && vh(tt, Lt, pt, null)
```

#### 163. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2750` → after: `L2398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2398) · [Before (L2750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L2750)

```diff
-           const RP = (0, IP.j)(SP);
+           const ht = (0, kt.e)(bt);
```

#### 164. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2754` → after: `L2402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2402) · [Before (L2754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L2754)

```diff
-         return CR(JP, "pause") ? (sP || (0, lR.p)() && "menu" !== RP.layer.kind || MR(PP, AP, (0, lR.p)() ? GR.r.SETTINGS : (0, XR.c)()), !0) : !!CR(JP, "leaderboard") && ("home" === RP.layer.kind ? (PP => {
+         return ch(pt, "pause") ? (At || (0, kh.s)() && "menu" !== ht.layer.kind || zh(tt, Lt, (0, kh.s)() ? eh.q.SETTINGS : (0, Ph.c)()), !0) : !!ch(pt, "leaderboard") && ("home" === ht.layer.kind ? (tt => {
```

#### 165. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2757` → after: `L2405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2405) · [Before (L2757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L2757)

```diff
-         })(AP) : sP || MR(PP, AP, GR.r.LOBBY_LEADERBOARD, "inGame" === lP.e.get("gameState")), !0)
+         })(Lt) : At || zh(tt, Lt, eh.q.LOBBY_LEADERBOARD, "inGame" === Gt.b.get("gameState")), !0)
```

#### 166. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2762` → after: `L2410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2410) · [Before (L2762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L2762)

```diff
-         if (JP.wasPressed((0, IP.j)("menuSecondary"))) {
+         if (pt.wasPressed((0, kt.e)("menuSecondary"))) {
```

#### 167. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2768` → after: `L2416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2416) · [Before (L2768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L2768)

```diff
-             return JP && (0, EP.q)(JP, RP.root) ? (PP.setFocus(JP, {
+             return pt && (0, Jt.r)(pt, ht.root) ? (tt.setFocus(pt, {
```

#### 168. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2770` → after: `L2418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2418) · [Before (L2770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L2770)

```diff
-             }), (0, QP.c)(JP)) : lP.e.set({
+             }), (0, xt.c)(pt)) : Gt.b.set({
```

#### 169. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2778` → after: `L2426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2426) · [Before (L2778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L2778)

```diff
-           if (!fP || !(0, EP.p)(fP)) return void(0, lR.E)((0, NR.c)("padMenuShortcut"), GR.r.SOCIAL);
+           if (!Rt || !(0, Jt.p)(Rt)) return void(0, kh.I)((0, Fh.d)("padMenuShortcut"), eh.q.SOCIAL);
```

#### 170. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2780` → after: `L2428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2428) · [Before (L2780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L2780)

```diff
-           const sP = null !== (RP = null === (AP = fP.querySelector("[data-pad-friends-start]")) || void 0 === AP ? void 0 : AP.getBoundingClientRect().top) && void 0 !== RP ? RP : -1 / 0,
+           const At = null !== (ht = null === (Lt = Rt.querySelector("[data-pad-friends-start]")) || void 0 === Lt ? void 0 : Lt.getBoundingClientRect().top) && void 0 !== ht ? ht : -1 / 0,
```

#### 171. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2783` → after: `L2431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2431) · [Before (L2783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L2783)

```diff
-             lP = GP.length > 0 ? GP : SP,
+             Gt = Ut.length > 0 ? Ut : bt,
```

#### 172. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2792` → after: `L2440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2440) · [Before (L2792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L2792)

```diff
-         const fP = (0, QP.A)(PP);
+         const Rt = (0, xt.I)(tt);
```

#### 173. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2794-L2795` → after: `L2442-L2443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2442-L2443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2442-L2443) · [Before (L2794-L2795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L2794-L2795)

```diff
-         const sP = (null !== (JP = null !== (RP = null !== (AP = PP.getAttribute("aria-label")) && void 0 !== AP ? AP : PP.getAttribute("title")) && void 0 !== RP ? RP : PP.textContent) && void 0 !== JP ? JP : "").replace(/\s+/g, " ").trim();
-         return sP ? `${PP.tagName}:${sP.slice(0,100)}` : null
+         const At = (null !== (pt = null !== (ht = null !== (Lt = tt.getAttribute("aria-label")) && void 0 !== Lt ? Lt : tt.getAttribute("title")) && void 0 !== ht ? ht : tt.textContent) && void 0 !== pt ? pt : "").replace(/\s+/g, " ").trim();
+         return At ? `${tt.tagName}:${At.slice(0,100)}` : null
```

#### 174. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2816` → after: `L2464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2464) · [Before (L2816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L2816)

```diff
-           sP = (0, QP.A)(JP),
+           At = (0, xt.I)(pt),
```

#### 175. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2840` → after: `L2488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2488) · [Before (L2840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L2840)

```diff
-         return null !== (RP = null !== (AP = SP[fP.ordinal]) && void 0 !== AP ? AP : SP[0]) && void 0 !== RP ? RP : null
+         return null !== (ht = null !== (Lt = bt[Rt.ordinal]) && void 0 !== Lt ? Lt : bt[0]) && void 0 !== ht ? ht : null
```

#### 176. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2846` → after: `L2494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2494) · [Before (L2846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L2846)

```diff
-     var RA = RP(1521);
+     var RL = ht(1490);
```

#### 177. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2861` → after: `L2509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2509) · [Before (L2861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L2861)

```diff
-             const RP = (null !== (AP = PP[sP]) && void 0 !== AP ? AP : 0) - (null !== (fP = JP[sP]) && void 0 !== fP ? fP : 0);
+             const ht = (null !== (Lt = tt[At]) && void 0 !== Lt ? Lt : 0) - (null !== (Rt = pt[At]) && void 0 !== Rt ? Rt : 0);
```

#### 178. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2874` → after: `L2522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2522) · [Before (L2874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L2874)

```diff
-         return null !== (RP = fA(PP.root, JP.root)) && void 0 !== RP ? RP : PP.order > JP.order
+         return null !== (ht = bL(tt.root, pt.root)) && void 0 !== ht ? ht : tt.order > pt.order
```

#### 179. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2883` → after: `L2531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2531) · [Before (L2883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L2883)

```diff
-           RP = "number" === typeof JP ? JP : null;
+           ht = "number" === typeof pt ? pt : null;
```

#### 180. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2900` → after: `L2548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2548) · [Before (L2900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L2900)

```diff
-         for (const SP of fP)(0, RA.i)(SP);
+         for (const bt of Rt)(0, RL.h)(bt);
```

#### 181. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2909` → after: `L2557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2557) · [Before (L2909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L2909)

```diff
-         return null !== (PP = null === (JP = IA()) || void 0 === JP ? void 0 : JP.root) && void 0 !== PP ? PP : null
+         return null !== (tt = null === (pt = TL()) || void 0 === pt ? void 0 : pt.root) && void 0 !== tt ? tt : null
```

#### 182. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2917` → after: `L2565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2565) · [Before (L2917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L2917)

```diff
-       pA = (0, jP.k)().menuNavigation,
+       qL = (0, Tt.i)().menuNavigation,
```

#### 183. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2921-L2922` → after: `L2569-L2570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2569-L2570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2569-L2570) · [Before (L2921-L2922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L2921-L2922)

```diff
-     wP.m.subscribe(jP.h, (() => {
-       const PP = (0, jP.k)().menuNavigation;
+     et.m.subscribe(Tt.e, (() => {
+       const tt = (0, Tt.i)().menuNavigation;
```

#### 184. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2927` → after: `L2575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2575) · [Before (L2927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L2927)

```diff
-         return null !== (PP = yA) && void 0 !== PP ? PP : (0, jP.k)().menuNavigation
+         return null !== (tt = KL) && void 0 !== tt ? tt : (0, Tt.i)().menuNavigation
```

#### 185. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2954` → after: `L2602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2602) · [Before (L2954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L2954)

```diff
-           has: (0, EP.k)(PP)
+           has: (0, Jt.m)(tt)
```

#### 186. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2980-L2981` → after: `L2628-L2629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2628-L2629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2628-L2629) · [Before (L2980-L2981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L2980-L2981)

```diff
-     var mA = RP(6186),
-       OA = RP(7105);
+     var dL = ht(6459),
+       WL = ht(7347);
```

#### 187. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2983` → after: `L2631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2631) · [Before (L2983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L2983)

```diff
-       XA = `${rA}, [data-pad-back]`,
+       PL = `${uL}, [data-pad-back]`,
```

#### 188. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3014-L3015` → after: `L2662-L2663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2662-L2663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2662-L2663) · [Before (L3014-L3015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L3014-L3015)

```diff
-         const RP = PP.querySelector(`${kA}[data-pad-selected='true']`);
-         return RP && JP.includes(RP) ? RP : null
+         const ht = tt.querySelector(`${ZL}[data-pad-selected='true']`);
+         return ht && pt.includes(ht) ? ht : null
```

#### 189. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3031` → after: `L2679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2679) · [Before (L3031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L3031)

```diff
-         if (GP && GP !== SP) return SP || (this.contentReturn = new WeakRef(PP)), null !== (lP = qA(GP, RP)) && void 0 !== lP ? lP : JP;
+         if (Ut && Ut !== bt) return bt || (this.contentReturn = new WeakRef(tt)), null !== (Gt = yL(Ut, ht)) && void 0 !== Gt ? Gt : pt;
```

#### 190. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3035` → after: `L2683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2683) · [Before (L3035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L3035)

```diff
-         return IP && wP.contains(IP) && RP.includes(IP) ? IP : null !== (sP = this.pickRegionStart(wP, iP(JP, "y", AP), RP)) && void 0 !== sP ? sP : JP
+         return kt && et.contains(kt) && ht.includes(kt) ? kt : null !== (At = this.pickRegionStart(et, jt(pt, "y", Lt), ht)) && void 0 !== At ? At : pt
```

#### 191. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3043` → after: `L2691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2691) · [Before (L3043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L3043)

```diff
-         return RP.some((PP => sP.contains(PP) && !PP.closest(XA))) || !JP.closest(XA) ? sP : null
+         return ht.some((tt => At.contains(tt) && !tt.closest(PL))) || !pt.closest(PL) ? At : null
```

#### 192. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3092-L3093` → after: `L2740-L2741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2740-L2741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2740-L2741) · [Before (L3092-L3093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L3092-L3093)

```diff
-           if (RP) return JP === PP || JP.querySelectorAll(EP.c).length <= 1 ? RP : null;
-           if (JP !== PP && JP.querySelectorAll(EP.c).length > 1) return null
+           if (ht) return pt === tt || pt.querySelectorAll(Jt.e).length <= 1 ? ht : null;
+           if (pt !== tt && pt.querySelectorAll(Jt.e).length > 1) return null
```

#### 193. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3098` → after: `L2746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2746) · [Before (L3098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L3098)

```diff
-         (0, QP.l)(PP, JP, RP);
+         (0, xt.q)(tt, pt, ht);
```

#### 194. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3101` → after: `L2749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2749) · [Before (L3101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L3101)

```diff
-         AP !== fP && (0, QP.l)(AP, fP, fP ? (0, QP.z)(fP) : RP, {
+         Lt !== Rt && (0, xt.q)(Lt, Rt, Rt ? (0, xt.E)(Rt) : ht, {
```

#### 195. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3116` → after: `L2764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2764) · [Before (L3116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L3116)

```diff
-         this.focused = null, this.layerKey = null, this.layerRoot = null, this.memory = new JA, this.tabStripNav = new dA, this.movedInLayer = !1, this.scrolledInLayer = !1, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1, this.confirmPressedOn = null, this.confirmRepe … [truncated]
+         this.focused = null, this.layerKey = null, this.layerRoot = null, this.memory = new LL, this.tabStripNav = new wL, this.movedInLayer = !1, this.scrolledInLayer = !1, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1, this.confirmPressedOn = null, this.confirmRepe … [truncated]
```

#### 196. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3124` → after: `L2772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2772) · [Before (L3124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L3124)

```diff
-             isActive: () => (0, vP.j)() && "focus" === YA(),
+             isActive: () => (0, Ot.g)() && "focus" === lL(),
```

#### 197. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3131` → after: `L2779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2779) · [Before (L3131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L3131)

```diff
-             wakePressActs: PP => (0, gP.h)(PP) || PP === (0, IP.j)("menuConfirm") && (0, QP.E)((0, vP.b)())
+             wakePressActs: tt => (0, mt.h)(tt) || tt === (0, kt.e)("menuConfirm") && (0, xt.M)((0, Ot.b)())
```

#### 198. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3133-L3134` → after: `L2781-L2782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2781-L2782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2781-L2782) · [Before (L3133-L3134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L3133-L3134)

```diff
-           JP = (0, RA.j)((PP => {
-             const JP = (0, RA.p)(PP);
+           pt = (0, RL.l)((tt => {
+             const pt = (0, RL.o)(tt);
```

#### 199. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3138-L3139` → after: `L2786-L2787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2786-L2787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2786-L2787) · [Before (L3138-L3139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L3138-L3139)

```diff
-         const AP = SP.g.onFrame((PP => {
-             (0, vP.j)() || PP.timestampMs - RP < 100 || (RP = PP.timestampMs, IA())
+         const Lt = bt.h.onFrame((tt => {
+             (0, Ot.g)() || tt.timestampMs - ht < 100 || (ht = tt.timestampMs, TL())
```

#### 200. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3142` → after: `L2790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2790) · [Before (L3142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L3142)

```diff
-             PP.isTrusted && PP.target instanceof Element && SP.g.getActivePad() && this.noteChosenStop(PP.target)
+             tt.isTrusted && tt.target instanceof Element && bt.h.getActivePad() && this.noteChosenStop(tt.target)
```

#### 201. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3152` → after: `L2800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2800) · [Before (L3152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L3152)

```diff
-         const fP = null !== (JP = null === (RP = PP.closest(".Dropdown-root")) || void 0 === RP ? void 0 : RP.querySelector(".Dropdown-control")) && void 0 !== JP ? JP : PP,
+         const Rt = null !== (pt = null === (ht = tt.closest(".Dropdown-root")) || void 0 === ht ? void 0 : ht.querySelector(".Dropdown-control")) && void 0 !== pt ? pt : tt,
```

#### 202. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3155` → after: `L2803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2803) · [Before (L3155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L3155)

```diff
-         const SP = (0, RA.p)(AP.layer);
+         const bt = (0, RL.o)(Lt.layer);
```

#### 203. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3159` → after: `L2807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2807) · [Before (L3159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L3159)

```diff
-         }) : (this.pendingFocus = null, this.movedInLayer = !0, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1, this.focused = sP, this.lastFocusedCentre = (0, QP.z)(sP), this.rememberFocus(sP), this.notify())
+         }) : (this.pendingFocus = null, this.movedInLayer = !0, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1, this.focused = At, this.lastFocusedCentre = (0, xt.E)(At), this.rememberFocus(At), this.notify())
```

#### 204. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3180` → after: `L2828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2828) · [Before (L3180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L3180)

```diff
-           this.stickRepeat.reset(), null !== (PP = this.focused) && void 0 !== PP && PP.isConnected && tA(this.focused, null, (0, QP.z)(this.focused)), this.notify()
+           this.stickRepeat.reset(), null !== (tt = this.focused) && void 0 !== tt && tt.isConnected && EL(this.focused, null, (0, xt.E)(this.focused)), this.notify()
```

#### 205. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3200` → after: `L2848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2848) · [Before (L3200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L3200)

```diff
-           const JP = (0, QP.z)(PP);
+           const pt = (0, xt.E)(tt);
```

#### 206. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3202` → after: `L2850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2850) · [Before (L3202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L3202)

```diff
-         } else fP && tA(fP, null, (0, QP.z)(fP));
+         } else Rt && EL(Rt, null, (0, xt.E)(Rt));
```

#### 207. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3217` → after: `L2865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2865) · [Before (L3217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L3217)

```diff
-         const sP = (0, RA.p)(JP.layer);
+         const At = (0, RL.o)(pt.layer);
```

#### 208. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3236` → after: `L2884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2884) · [Before (L3236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L3236)

```diff
-         return (0, EP.e)(PP).filter((PP => !(0, EP.u)(PP)))
+         return (0, Jt.f)(tt).filter((tt => !(0, Jt.v)(tt)))
```

#### 209. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3242` → after: `L2890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2890) · [Before (L3242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L3242)

```diff
-         const AP = null !== (JP = this.findOpenDropdown(RP)) && void 0 !== JP ? JP : RP,
+         const Lt = null !== (pt = this.findOpenDropdown(ht)) && void 0 !== pt ? pt : ht,
```

#### 210. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3244` → after: `L2892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2892) · [Before (L3244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L3244)

```diff
-           sP = (0, RA.p)(AP.layer);
+           At = (0, RL.o)(Lt.layer);
```

#### 211. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3247` → after: `L2895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2895) · [Before (L3247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L3247)

```diff
-           if (null !== this.layerKey && AP.root === this.layerRoot && JP && (0, EP.q)(JP, AP.root)) this.continueLayer(sP, JP), this.wasActive || this.resume(AP.root, fP);
+           if (null !== this.layerKey && Lt.root === this.layerRoot && pt && (0, Jt.r)(pt, Lt.root)) this.continueLayer(At, pt), this.wasActive || this.resume(Lt.root, Rt);
```

#### 212. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3252` → after: `L2900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2900) · [Before (L3252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L3252)

```diff
-             "popup" !== AP.layer.kind || AP !== RP || GP ? "menu" === AP.layer.kind && SP && "inGame" === lP.e.get("gameState") && !(0, SR.f)(3e3) && (this.pressGuardExtends = !0, this.pressGuardUntilMs = fP + mA.c) : (this.pressGuardExtends = JP, this.pressGuardUntilMs = fP + (J … [truncated]
+             "popup" !== Lt.layer.kind || Lt !== ht || Ut ? "menu" === Lt.layer.kind && bt && "inGame" === Gt.b.get("gameState") && !(0, Gh.c)(3e3) && (this.pressGuardExtends = !0, this.pressGuardUntilMs = Rt + dL.b) : (this.pressGuardExtends = pt, this.pressGuardUntilMs = Rt + (p … [truncated]
```

#### 213. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3255` → after: `L2903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2903) · [Before (L3255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L3255)

```diff
-         if (this.layerKind = AP.layer.kind, this.wasActive || (this.wasActive = !0, this.notify()), PP.wokeDevice && this.focusPointedStop(AP.root), this.validateFocus(AP, fP), fP < this.pressGuardUntilMs && this.pressGuardExtends && (PP.wasPressed((0, IP.j)("menuConfirm")) || PP … [truncated]
+         if (this.layerKind = Lt.layer.kind, this.wasActive || (this.wasActive = !0, this.notify()), tt.wokeDevice && this.focusPointedStop(Lt.root), this.validateFocus(Lt, Rt), Rt < this.pressGuardUntilMs && this.pressGuardExtends && (tt.wasPressed((0, kt.e)("menuConfirm")) || tt … [truncated]
```

#### 214. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3259` → after: `L2907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2907) · [Before (L3259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L3259)

```diff
-             return JP !== HA && (HA = JP, LA.lock()), LA.update(PP, (0, jP.k)().moveDeadzone)
+             return pt !== QL && (QL = pt, IL.lock()), IL.update(tt, (0, Tt.i)().moveDeadzone)
```

#### 215. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3273` → after: `L2921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2921) · [Before (L3273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L3273)

```diff
-             (0, QP.h)(JP)
+             (0, xt.l)(pt)
```

#### 216. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3302` → after: `L2950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2950) · [Before (L3302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L3302)

```diff
-         this.restoredFromMemory = null !== RP, this.setFocus(null !== RP && void 0 !== RP ? RP : this.pickInitial(PP, {
+         this.restoredFromMemory = null !== ht, this.setFocus(null !== ht && void 0 !== ht ? ht : this.pickInitial(tt, {
```

#### 217. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3314` → after: `L2962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2962) · [Before (L3314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L3314)

```diff
-         AP && EA(AP, PP) ? this.takeOver(PP, AP, JP) : null !== (RP = this.focused) && void 0 !== RP && RP.isConnected && tA(null, this.focused, (0, QP.z)(this.focused))
+         Lt && tR(Lt, tt) ? this.takeOver(tt, Lt, pt) : null !== (ht = this.focused) && void 0 !== ht && ht.isConnected && EL(null, this.focused, (0, xt.E)(this.focused))
```

#### 218. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3318` → after: `L2966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2966) · [Before (L3318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L3318)

```diff
-         return null !== (JP = this.layerKey ? this.findRemembered(PP, this.layerKey) : null) && void 0 !== JP ? JP : this.pickInitial(PP, {
+         return null !== (pt = this.layerKey ? this.findRemembered(tt, this.layerKey) : null) && void 0 !== pt ? pt : this.pickInitial(tt, {
```

#### 219. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3330` → after: `L2978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2978) · [Before (L3330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L3330)

```diff
-           point: AP ? (0, QP.z)(AP) : null !== (RP = this.lastFocusedCentre) && void 0 !== RP ? RP : this.getLayerStartPoint(fP),
+           point: Lt ? (0, xt.E)(Lt) : null !== (ht = this.lastFocusedCentre) && void 0 !== ht ? ht : this.getLayerStartPoint(Rt),
```

#### 220. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3343` → after: `L2991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2991) · [Before (L3343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L3343)

```diff
-         return (0, QP.z)(null !== JP && void 0 !== JP ? JP : PP)
+         return (0, xt.E)(null !== pt && void 0 !== pt ? pt : tt)
```

#### 221. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3350` → after: `L2998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2998) · [Before (L3350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L3350)

```diff
-         } = JP, SP = AP instanceof HTMLElement && (0, EP.q)(AP, PP) ? AP : null;
+         } = pt, bt = Lt instanceof HTMLElement && (0, Jt.r)(Lt, tt) ? Lt : null;
```

#### 222. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3356` → after: `L3004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L3004) · [Before (L3356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L3356)

```diff
-           }) : this.focusNearest(PP, sP), void(this.focused && this.focused === JP && this.focused.isConnected && tA(null, this.focused, (0, QP.z)(this.focused)))
+           }) : this.focusNearest(tt, At), void(this.focused && this.focused === pt && this.focused.isConnected && EL(null, this.focused, (0, xt.E)(this.focused)))
```

#### 223. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3365` → after: `L3013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L3013) · [Before (L3365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L3365)

```diff
-           IP = wP >= 0 ? wP : hR(sP, lP);
+           kt = et >= 0 ? et : Ch(At, Gt);
```

#### 224. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3382` → after: `L3030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L3030) · [Before (L3382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L3382)

```diff
-         const AP = [...PP.querySelectorAll(KA)].filter((AP => (null === RP || void 0 === RP || !RP.has(AP)) && (JP ? (0, EP.x)(AP, PP) : (0, EP.q)(AP, PP)))),
+         const Lt = [...tt.querySelectorAll(xL)].filter((Lt => (null === ht || void 0 === ht || !ht.has(Lt)) && (pt ? (0, Jt.w)(Lt, tt) : (0, Jt.r)(Lt, tt)))),
```

#### 225. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3406` → after: `L3054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L3054) · [Before (L3406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L3406)

```diff
-         const sP = PP => JP ? (0, EP.e)(PP) : this.getEnabledCandidates(PP);
+         const At = tt => pt ? (0, Jt.f)(tt) : this.getEnabledCandidates(tt);
```

#### 226. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3417` → after: `L3065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L3065) · [Before (L3417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L3417)

```diff
-           IP = wP.length > 0 ? wP : SP,
+           kt = et.length > 0 ? et : bt,
```

#### 227. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3425` → after: `L3073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L3073) · [Before (L3425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L3425)

```diff
-           if (fP && (0, EP.q)(fP, PP.root)) return this.pendingFocus = null, void this.setFocus(fP, {
+           if (Rt && (0, Jt.r)(Rt, tt.root)) return this.pendingFocus = null, void this.setFocus(Rt, {
```

#### 228. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3431-L3432` → after: `L3079-L3080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3079-L3080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L3079-L3080) · [Before (L3431-L3432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L3431-L3432)

```diff
-           sP = !!fP && (0, EP.q)(fP, PP.root);
-         if (!(!sP && fP && fP === this.lastActivated && JP - this.lastActivatedAtMs < 5e3 && PP.root.contains(fP) && (0, EP.p)(fP) && (0, EP.u)(fP))) {
+           At = !!Rt && (0, Jt.r)(Rt, tt.root);
+         if (!(!At && Rt && Rt === this.lastActivated && pt - this.lastActivatedAtMs < 5e3 && tt.root.contains(Rt) && (0, Jt.p)(Rt) && (0, Jt.v)(Rt))) {
```

#### 229. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3437` → after: `L3085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L3085) · [Before (L3437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L3437)

```diff
-                 AP = null !== RP && void 0 !== RP ? RP : this.restoredFromMemory ? null : this.pickDefault(PP.root);
+                 Lt = null !== ht && void 0 !== ht ? ht : this.restoredFromMemory ? null : this.pickDefault(tt.root);
```

#### 230. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3449-L3451` → after: `L3097-L3099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3097-L3099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L3097-L3099) · [Before (L3449-L3451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L3449-L3451)

```diff
-         if (PP.wasPressed((0, IP.j)("menuToggleCursor"))) return nA(this.getHandoff()), !0;
-         if (PP.wasPressed((0, IP.j)("menuBack"))) {
-           const PP = (0, QP.h)(JP.root);
+         if (tt.wasPressed((0, kt.e)("menuToggleCursor"))) return BL(this.getHandoff()), !0;
+         if (tt.wasPressed((0, kt.e)("menuBack"))) {
+           const tt = (0, xt.l)(pt.root);
```

#### 231. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3454` → after: `L3102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L3102) · [Before (L3454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L3454)

```diff
-           }) : BR(this, JP.root) || ((0, QP.f)(JP.root) ? this.returnToOpener(JP.root) : this.backToStrip(JP.root) || gA()), !0
+           }) : Hh(this, pt.root) || ((0, xt.g)(pt.root) ? this.returnToOpener(pt.root) : this.backToStrip(pt.root) || OL()), !0
```

#### 232. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3456` → after: `L3104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L3104) · [Before (L3456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L3456)

```diff
-         const RP = (0, IP.j)("menuConfirm");
+         const ht = (0, kt.e)("menuConfirm");
```

#### 233. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3458` → after: `L3106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L3106) · [Before (L3458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L3458)

```diff
-         PP.wasPressed(RP) && (this.confirmPressedOn = this.focused, this.confirmRepeatKey = null !== (AP = null === (fP = this.focused) || void 0 === fP ? void 0 : fP.getAttribute("data-pad-repeat")) && void 0 !== AP ? AP : null, this.confirmRepeated = PP.wokeDevice, this.confirm … [truncated]
+         tt.wasPressed(ht) && (this.confirmPressedOn = this.focused, this.confirmRepeatKey = null !== (Lt = null === (Rt = this.focused) || void 0 === Rt ? void 0 : Rt.getAttribute("data-pad-repeat")) && void 0 !== Lt ? Lt : null, this.confirmRepeated = tt.wokeDevice, this.confirm … [truncated]
```

#### 234. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3461` → after: `L3109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L3109) · [Before (L3461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L3461)

```diff
-           if (this.confirmPressedOn = null, PP && !this.confirmRepeated && PP === this.focused && PP.isConnected && !(0, EP.u)(PP)) {
+           if (this.confirmPressedOn = null, tt && !this.confirmRepeated && tt === this.focused && tt.isConnected && !(0, Jt.v)(tt)) {
```

#### 235. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3471` → after: `L3119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L3119) · [Before (L3471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L3471)

```diff
-         RP && null !== this.confirmRepeatKey && PP.isHeld(JP) && (RP === this.focused && RP.isConnected && !(0, EP.u)(RP) && RP.getAttribute("data-pad-repeat") === this.confirmRepeatKey ? RP.hasAttribute("data-pad-repeat-wait") || this.confirmRepeat.update(!0, performance.now())  … [truncated]
+         ht && null !== this.confirmRepeatKey && tt.isHeld(pt) && (ht === this.focused && ht.isConnected && !(0, Jt.v)(ht) && ht.getAttribute("data-pad-repeat") === this.confirmRepeatKey ? ht.hasAttribute("data-pad-repeat-wait") || this.confirmRepeat.update(!0, performance.now())  … [truncated]
```

#### 236. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3475` → after: `L3123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L3123) · [Before (L3475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L3475)

```diff
-         if (!(0, jP.k)().menuBackToCategories) return !1;
+         if (!(0, Tt.i)().menuBackToCategories) return !1;
```

#### 237. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3485` → after: `L3133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/controller.js#L3133) · [Before (L3485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/controller.js#L3485)

```diff
-           return null !== (RP = this.getEnabledCandidates(PP).find((PP => (0, QP.A)(PP) === JP))) && void 0 !== RP ? RP : null
+           return null !== (ht = this.getEnabledCandidates(tt).find((tt => (0, xt.I)(tt) === pt))) && void 0 !== ht ? ht : null
```
