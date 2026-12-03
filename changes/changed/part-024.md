# Changed — Bundle Modifications Report (Part 024 / 090)

- **Updated at**: `2026-12-04T01:06 JST`
- **Part**: `24 / 90` (**285** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 023](part-023.md) · [Part 025 →](part-025.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/306.js` (rnibpp.06cc369f → gn1nl.b9ab5dee · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/306.js` (124 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4)

#### 118. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L2382-L2399` → after: `L2314-L2410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R2314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L2314-L2410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/306.js#L2314-L2410) · [Before (L2382-L2399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/306.js#L2382-L2399)

```diff
-         }), (0, VU.jsxs)("div", {
-           className: "MatchDeathWho",
-           children: [yU && (0, VU.jsx)("div", {
-             className: "MatchDeathEyebrow SmallTextBold",
-             children: yU
-           }), (0, VU.jsx)("div", {
-             className: "MatchDeathName FullyFancyText",
-             children: kU
-           }), MU && (0, VU.jsx)("div", {
-             className: "MatchDeathDetail SmallTextBold",
-             children: MU
-           })]
-         }), (0, VU.jsx)(RU.c, {
-           secondsLeft: ZU.secondsLeft,
-           totalSeconds: ZU.totalSeconds,
-           done: ZU.alive || ZU.secondsLeft <= 0
- ... (2 more removed lines; see GitHub link above)
+         },
+         CU = (UU, uU) => {
+           bU = null, nU.pressGift(UU.at, uU)
+         },
+         vU = (UU, uU, FU) => {
+           const tU = [0, 0, 0];
+           FU && UU.readDrawnPosition(uU.target, tU) ? uU.first ? CU(uU, function(UU, uU, FU, tU) {
+             const aU = FU[0] - UU[0],
+               gU = FU[1] - UU[1],
+               pU = FU[2] - UU[2],
+               nU = Math.hypot(aU, gU, pU);
+             return 0 === nU || tU <= 0 ? {
+               distance: nU,
+               awaySpeed: 0
+             } : {
+               distance: nU,
+ ... (81 more added lines; see GitHub link above)
```

#### 119. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L2402` → after: `L2413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R2413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L2413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/306.js#L2413) · [Before (L2402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/306.js#L2402)

```diff
-   42272: (UU, oU, yU) => {
+   42528: (UU, uU, FU) => {
```

#### 120. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L2406-L2409` → after: `L2416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R2416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L2416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/306.js#L2416) · [Before (L2406-L2409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/306.js#L2406-L2409)

```diff
-       f: () => pU,
-       j: () => hU,
-       l: () => PU,
-       p: () => nU
+       g: () => gU
```

#### 121. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L2411-L2471` → after: `L2418-L2465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R2418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L2418-L2465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/306.js#L2418-L2465) · [Before (L2411-L2471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/306.js#L2411-L2471)

```diff
-     var qU = yU(68),
-       RU = yU(1350),
-       DU = yU.n(RU),
-       VU = yU(2385),
-       kU = yU(3673),
-       MU = yU(1517),
-       ZU = yU(1548);
- 
-     function nU() {
-       const UU = (0, VU.i)("hiddenPlayerNames");
-       return (0, qU.useCallback)((oU => "" === oU ? "" : (0, MU.h)(oU, UU)), [UU])
-     }
- 
-     function TU(UU) {
-       var oU;
-       let {
- ... (45 more removed lines; see GitHub link above)
+     const tU = 1 / .6,
+       aU = {
+         kind: "smokePuff"
+       };
+     class gU {
+       constructor(UU, uU, FU) {
+         this.style = UU, this.capacity = uU, this.half = FU, this.particles = null, this.lastFrame = -1
+       }
+       emit(UU, uU, FU) {
+         let gU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
+         return FU !== this.lastFrame && (this.lastFrame = FU, this.particles || (this.particles = UU.createParticles(function(UU, uU) {
+           const [
+             [FU, gU, pU],
+             [nU, NU, dU]
+           ] = UU.colours;
+           return {
+ ... (32 more added lines; see GitHub link above)
```

#### 122. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L2474` → after: `L2468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R2468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L2468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/306.js#L2468) · [Before (L2474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/306.js#L2474)

```diff
-   42319: (UU, oU, yU) => {
+   42266: (UU, uU, FU) => {
```

#### 123. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L2478-L2479` → after: `L2472-L2473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R2472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L2472-L2473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/306.js#L2472-L2473) · [Before (L2478-L2479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/306.js#L2478-L2479)

```diff
-     var qU = yU(68),
-       RU = yU(3796);
+     const tU = 1400,
+       aU = .45;
```

#### 124. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L2482-L2571` → after: `L2476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R2476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L2476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/306.js#L2476) · [Before (L2482-L2571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/306.js#L2482-L2571)

```diff
-       (0, qU.useEffect)((() => {
-         if (!UU) return;
-         const oU = (0, RU.J)(RU.E);
-         return () => {
-           oU(), (0, RU.n)()
-         }
-       }), [UU])
-     }
-   },
-   42335: (UU, oU, yU) => {
-     yU.d(oU, {
-       e: () => DU
-     });
-     var qU = yU(68);
-     const RU = 3e3;
- 
- ... (74 more removed lines; see GitHub link above)
+       return UU < tU ? Math.pow(tU / UU, aU) : 1
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/307.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/preprod.bloxd.io/chunks/js/307.js` (45 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710)

#### 1. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/307.js#L4-L7) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/307.js#L4-L6)

```diff
-   42728: (UU, oU, yU) => {
-     yU.r(oU), yU.d(oU, {
-       default: () => so
+   44679: (UU, uU, FU) => {
+     FU.d(uU, {
+       e: () => gU,
+       h: () => pU
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L8-L22` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/307.js#L9-L10) · [Before (L8-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/307.js#L8-L22)

```diff
-     const qU = 2.5,
-       RU = 1500,
-       DU = {
-         jingle: 3,
-         scatter: 2,
-         reindeer: 0,
-         mistletoe: 0
-       };
-     var VU = yU(68),
-       kU = yU(3796),
-       MU = yU(1350),
-       ZU = yU.n(MU),
-       nU = yU(39550),
-       TU = yU(1440),
-       hU = yU(1793);
+     var tU = FU(2408);
+     let aU = !1;
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L24-L31` → after: `L12-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L12-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/307.js#L12-L13) · [Before (L24-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/307.js#L24-L31)

```diff
-     function PU(UU, oU) {
-       (0, VU.useLayoutEffect)((() => {
-         if (!oU) return;
-         const yU = document.documentElement.classList;
-         return yU.add(UU), () => {
-           yU.remove(UU)
-         }
-       }), [UU, oU])
+     function gU() {
+       aU = !0
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L33-L130` → after: `L15-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L15-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/307.js#L15-L17) · [Before (L33-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/307.js#L33-L130)

```diff
-     var pU = yU(39579),
-       mU = yU(28);
-     const CU = "fortsRoundChanged",
-       wU = "fortsSelfChanged",
-       KU = "fortsToastChanged",
-       FU = "fortsMarkersChanged",
-       eU = "fortsRoundEndChanged",
-       lU = "fortsFrozenByChanged",
-       sU = "fortsItemChanged",
-       rU = "fortsBoardChanged";
-     class aU {
-       constructor() {
-         this.round = {
-           wire: ["none"],
-           endsAt: 0
-         }, this.self = {
- ... (82 more removed lines; see GitHub link above)
+ 
+     function pU() {
+       aU && (aU = !1, (0, tU.e)())
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L132` → after: `L19-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L19-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/307.js#L19-L27) · [Before (L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/307.js#L132)

```diff
-     var OU = yU(1548);
+   },
+   44674: (UU, uU, FU) => {
+     FU.d(uU, {
+       d: () => pU,
+       f: () => gU,
+       j: () => nU
+     });
+     var tU = FU(44372),
+       aU = FU(39375);
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L135-L161` → after: `L30-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L30-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/307.js#L30-L59) · [Before (L135-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/307.js#L135-L161)

```diff
-       let {
-         className: oU
-       } = UU;
-       return (0, OU.jsx)("svg", {
-         className: oU,
-         viewBox: "-12 -12 24 24",
-         "aria-hidden": !0,
-         children: (0, OU.jsx)("g", {
-           stroke: "currentColor",
-           strokeWidth: "2.2",
-           strokeLinecap: "round",
-           fill: "none",
-           children: [0, 60, 120].map((UU => (0, OU.jsxs)("g", {
-             transform: `rotate(${UU})`,
-             children: [(0, OU.jsx)("line", {
-               x1: "0",
- ... (11 more removed lines; see GitHub link above)
+       if (UU.queries.drawCensus() < tU.Gb.BYTES) return null;
+       const uU = UU.memoryData(UU.scratch(), tU.Gb.BYTES, 4, "the draw census");
+       return null === uU ? null : {
+         terrainOpaque: tU.Gb.terrainOpaque(uU, 0),
+         terrainTransparent: tU.Gb.terrainTransparent(uU, 0),
+         terrainPack: tU.Gb.terrainPack(uU, 0),
+         earthSky: tU.Gb.earthSky(uU, 0),
+         skyMeshes: tU.Gb.skyMeshes(uU, 0),
+         regular: tU.Gb.regular(uU, 0),
+         thin: tU.Gb.thin(uU, 0),
+         line: tU.Gb.line(uU, 0),
+         text: tU.Gb.text(uU, 0),
+         particles: tU.Gb.particles(uU, 0),
+         terrainParts: tU.Gb.terrainParts(uU, 0),
+         terrainCompiling: tU.Gb.terrainCompiling(uU, 0),
+         ringCopiesMax: tU.Gb.ringCopiesMax(uU, 0),
+ ... (14 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L165-L166` → after: `L63-L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L63-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/307.js#L63-L72) · [Before (L165-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/307.js#L165-L166)

```diff
-       let {
-         className: oU
+       const {
+         terrainOpaque: uU,
+         terrainTransparent: FU,
+         earthSky: tU,
+         skyMeshes: aU,
+         regular: gU,
+         thin: pU,
+         line: nU,
+         text: NU,
+         particles: dU
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L168-L208` → after: `L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/307.js#L74) · [Before (L168-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/307.js#L168-L208)

```diff
-       return (0, OU.jsxs)("svg", {
-         className: oU,
-         viewBox: "0 0 24 28",
-         "aria-hidden": !0,
-         children: [(0, OU.jsx)("circle", {
-           cx: "12",
-           cy: "19",
-           r: "7.5",
-           fill: "currentColor"
-         }), (0, OU.jsx)("circle", {
-           cx: "12",
-           cy: "8.5",
-           r: "5",
-           fill: "currentColor"
-         }), (0, OU.jsx)("rect", {
-           x: "7",
- ... (25 more removed lines; see GitHub link above)
+       return uU + FU + tU + aU + gU + pU + nU + NU + dU
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L211-L241` → after: `L77-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L77-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/307.js#L77-L110) · [Before (L211-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/307.js#L211-L241)

```diff
-     function YU(UU) {
-       let {
-         className: oU
-       } = UU;
-       return (0, OU.jsxs)("svg", {
-         className: oU,
-         viewBox: "0 0 24 24",
-         "aria-hidden": !0,
-         children: [(0, OU.jsx)("rect", {
-           x: "3",
-           y: "9",
-           width: "18",
-           height: "13",
-           fill: "#d7263d"
-         }), (0, OU.jsx)("rect", {
-           x: "2",
- ... (15 more removed lines; see GitHub link above)
+     function nU() {
+       const UU = (0, aU.l)();
+       return !0 === (null === UU || void 0 === UU ? void 0 : UU.isCoreRunning) ? function(UU) {
+         const uU = gU(UU);
+         if (null === uU) return [];
+         const {
+           terrainOpaque: FU,
+           terrainTransparent: tU,
+           terrainPack: aU,
+           earthSky: nU,
+           skyMeshes: NU,
+           regular: dU,
+           thin: AU,
+           line: oU,
+           text: WU,
+           particles: KU
+ ... (18 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L245-L257` → after: `L129-L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L129-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/307.js#L129-L143) · [Before (L245-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/307.js#L245-L257)

```diff
-       let {
-         className: oU
-       } = UU;
-       return (0, OU.jsx)("svg", {
-         className: oU,
-         viewBox: "0 0 24 24",
-         "aria-hidden": !0,
-         children: (0, OU.jsx)("path", {
-           d: "M12 2 L14.9 8.6 L22 9.3 L16.6 14 L18.2 21 L12 17.3 L5.8 21 L7.4 14 L2 9.3 L9.1 8.6 Z",
-           fill: "#ffd23f",
-           stroke: "#12202e",
-           strokeWidth: "1.4",
-           strokeLinejoin: "round"
+       const uU = (0, gU.l)();
+       return null !== uU && +UU === uU.api.localId
+     }
+ 
+     function WU() {
+       AU || (AU = !0, (0, NU.m)(pU.l, (UU => {
+         var uU, FU;
+         const tU = (0, nU.f)(pU.l, UU);
+         if (!(0, nU.d)(tU)) return;
+         const aU = tU;
+         oU(aU.Xu) && KU(aU.Ru, {
+           icon: aU.lu,
+           level: aU.Tu,
+           displayName: null !== (uU = aU.fu) && void 0 !== uU ? uU : null,
+           durationMs: null !== (FU = aU.Ou) && void 0 !== FU ? FU : null
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L259` → after: `L145-L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L145-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/307.js#L145-L158) · [Before (L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/307.js#L259)

```diff
-       })
+       })), (0, NU.m)(pU.K, (UU => {
+         const uU = (0, nU.f)(pU.K, UU);
+         if (!(0, nU.d)(uU)) return;
+         const FU = uU;
+         oU(FU.Xu) && tU.c.remove(FU.Ru)
+       })), (0, NU.h)((() => {
+         tU.c.clear()
+       })))
+     }
+ 
+     function KU(UU, uU) {
+       tU.c.update(UU, uU), dU.forEach((uU => {
+         uU(UU)
+       }))
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L262-L537` → after: `L161-L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L161-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/307.js#L161-L162) · [Before (L262-L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/307.js#L262-L537)

```diff
-       gift: {
-         Icon: YU,
-         fill: "Gold"
-       },
-       crate: {
-         Icon: function(UU) {
-           let {
-             className: oU
-           } = UU;
-           return (0, OU.jsxs)("svg", {
-             className: oU,
-             viewBox: "0 0 24 24",
-             "aria-hidden": !0,
-             children: [(0, OU.jsx)("rect", {
-               x: "3",
-               y: "4",
- ... (260 more removed lines; see GitHub link above)
+       localEffectUpdated: {
+         watch: UU => dU.add(UU)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L556` → after: `L165-L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L165-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/307.js#L165-L176) · [Before (L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/307.js#L556)

```diff
-     var bU = yU(36608);
+   },
+   44668: (UU, uU, FU) => {
+     FU.d(uU, {
+       c: () => AU
+     });
+     var tU = FU(6434),
+       aU = FU(6432),
+       gU = FU(44420),
+       pU = FU(44438);
+     const nU = new Set(tU.P),
+       NU = tU.P.map((UU => (new TextEncoder).encode(UU))),
+       dU = new Map;
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L558-L578` → after: `L178-L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L178-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/307.js#L178-L187) · [Before (L558-L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/307.js#L558-L578)

```diff
-     function xU(UU) {
-       const [oU, yU] = (0, VU.useState)(null);
-       return (0, VU.useLayoutEffect)((() => {
-         if (!UU) return;
-         const oU = [bU.e, bU.h].map((UU => document.querySelector(`.${UU}`))).filter((UU => null !== UU)),
-           qU = () => {
-             const qU = UU.getBoundingClientRect();
-             let RU = null;
-             for (const UU of oU) {
-               const oU = UU.getBoundingClientRect();
-               var DU;
-               if (oU.width > 0 && qU.left < oU.right + bU.d && qU.right > oU.left - bU.d) RU = Math.max(null !== (DU = RU) && void 0 !== DU ? DU : 0, Math.ceil(oU.bottom) + bU.d / 2)
-             }
-             yU(RU)
-           };
-         qU();
- ... (5 more removed lines; see GitHub link above)
+     function AU(UU, uU) {
+       var FU;
+       return null === (FU = dU.get(UU)) || void 0 === FU ? void 0 : FU[uU]
+     }(0, pU.m)(tU.nc.NewOtherEntitySettings, (UU => {
+       UU.payloadKind === aU.mc.Msgpack && NU.some((uU => function(UU, uU) {
+         const FU = uU[0];
+         for (let tU = UU.indexOf(FU); - 1 !== tU && tU + uU.length <= UU.length; tU = UU.indexOf(FU, tU + 1)) {
+           let FU = 1;
+           for (; FU < uU.length && UU[tU + FU] === uU[FU];) FU++;
+           if (FU === uU.length) return !0
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L580-L594` → after: `L189-L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L189-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/307.js#L189-L198) · [Before (L580-L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/307.js#L580-L594)

```diff
-       }), [UU]), oU
-     }
-     const NU = {
-         victory: "snowballFortsHud:victory",
-         defeat: "snowballFortsHud:defeat",
-         draw: "snowballFortsHud:draw"
-       },
-       zU = {
-         freezer: {
-           title: "snowballFortsHud:topFreezer",
-           count: "snowballFortsHud:freezes"
-         },
-         thawer: {
-           title: "snowballFortsHud:bestFriend",
-           count: "snowballFortsHud:thaws"
+         return !1
+       }(UU.payload, uU))) && function(UU) {
+         if (null === UU || "object" !== typeof UU || null === UU.settings || "object" !== typeof UU.settings) return;
+         const uU = String(UU.eId),
+           FU = UU.settings;
+         let tU = dU.get(uU);
+         for (const aU in FU) {
+           if (!nU.has(aU)) continue;
+           const UU = FU[aU];
+           null === UU || void 0 === UU ? tU && delete tU[aU] : (tU ??= {}, tU[aU] = UU)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L596-L654` → after: `L200-L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L200-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/307.js#L200-L219) · [Before (L596-L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/307.js#L596-L654)

```diff
-       };
- 
-     function vU(UU) {
-       let {
-         toast: oU,
-         team: yU
-       } = UU;
-       const {
-         t: qU
-       } = (0, TU.J)(), RU = function(UU) {
-         const [, oU] = (0, VU.useState)(0);
-         return (0, VU.useEffect)((() => {
-           const yU = UU ? UU.until - performance.now() : 0;
-           if (yU <= 0) return;
-           const qU = window.setTimeout((() => {
-             oU((UU => UU + 1))
- ... (43 more removed lines; see GitHub link above)
+         tU && dU.set(uU, tU)
+       }((0, gU.d)(UU.payload))
+     })), (0, pU.h)((() => {
+       dU.clear()
+     }))
+   },
+   44658: (UU, uU, FU) => {
+     FU.d(uU, {
+       d: () => KU,
+       g: () => dU,
+       j: () => oU
+     });
+     var tU = FU(42374),
+       aU = FU(2406),
+       gU = FU(1567),
+       pU = FU(44406),
+ ... (4 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L657-L669` → after: `L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/307.js#L222) · [Before (L657-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/307.js#L657-L669)

```diff
-       let {
-         icon: oU,
-         text: yU
-       } = UU;
-       return (0, OU.jsxs)("div", {
-         className: "FortsStep",
-         children: [(0, OU.jsx)(HU, {
-           icon: oU,
-           className: "FortsStepBadge"
-         }), (0, OU.jsx)("span", {
-           children: yU
-         })]
-       })
+       return AU[UU]
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L671-L746` → after: `L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/307.js#L224) · [Before (L671-L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/307.js#L671-L746)

```diff
-     const gU = (0, VU.memo)((function(UU) {
-       let {
-         store: oU
-       } = UU;
-       const {
-         t: yU
-       } = (0, TU.J)(), qU = (0, hU.l)(eU, oU.roundEnd), RU = Math.max(0, Math.ceil((0, pU.i)(qU.nextAt))), DU = "roundEnd" === qU.wire[0];
-       if (PU("FortsStateRoundOver", DU), !DU) return null;
-       const [, VU, kU, MU, nU, mU, , CU] = qU.wire;
-       return (0, OU.jsxs)("div", {
-         className: ZU()("FortsRoundEnd", `Result-${VU}`, kU && `Winner-${kU}`),
-         children: [(0, OU.jsx)("div", {
-           className: "FortsRibbonWrap",
-           children: (0, OU.jsx)("div", {
-             className: "FortsRibbon",
-             children: (0, OU.jsx)("span", {
- ... (60 more removed lines; see GitHub link above)
+     const WU = new gU.d;
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L749-L783` → after: `L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/307.js#L227) · [Before (L749-L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/307.js#L749-L783)

```diff
-       let {
-         store: oU
-       } = UU;
-       const {
-         t: yU
-       } = (0, TU.J)(), [qU, RU] = (0, hU.l)(rU, oU.board);
-       return qU || 0 !== RU.length ? (0, OU.jsxs)("div", {
-         className: "FortsStarBoard",
-         children: [qU && (0, OU.jsxs)("div", {
-           className: "FortsStarBoardNext",
-           children: [yU("snowballFortsHud:nextMapLabel"), (0, OU.jsx)("b", {
-             children: qU
-           })]
-         }), RU.length > 0 && (0, OU.jsxs)("div", {
-           className: "FortsStarBoardTitle",
-           children: [(0, OU.jsx)(QU, {
- ... (19 more removed lines; see GitHub link above)
+       return WU.add(UU)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L799-L915` → after: `L231-L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L231-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/307.js#L231-L262) · [Before (L799-L915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/307.js#L799-L915)

```diff
-       let {
-         store: oU
-       } = UU;
-       const {
-         t: yU
-       } = (0, TU.J)(), qU = (0, hU.l)(sU, oU.item), RU = (0, pU.i)(qU.endsAt);
-       if (!qU.item || RU <= 0) return null;
-       const VU = DU[qU.item];
-       return (0, OU.jsxs)("div", {
-         className: ZU()("FortsItemChip", `Item-${qU.item}`),
-         children: [(0, OU.jsx)(HU, {
-           icon: qU.item,
-           className: "FortsItemBadge"
-         }), (0, OU.jsxs)("div", {
-           className: "FortsItemBody",
-           children: [(0, OU.jsxs)("div", {
- ... (101 more removed lines; see GitHub link above)
+       WU.callEach(UU, "a roster listener")
+     }(0, NU.m)(pU.R, (UU => {
+       const uU = (0, nU.f)(pU.R, UU);
+       if (void 0 === uU) return;
+       const FU = uU.Lt.some((UU => {
+           let {
+             et: uU,
+             bt: FU
+           } = UU;
+           return null !== FU && dU.has(uU) && dU.getName(uU) !== FU
+         })),
+         {
+           added: tU,
+           removed: gU,
+           settingChanges: NU
+         } = dU.apply(uU),
+ ... (16 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L917-L935` → after: `L264-L270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L264-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/307.js#L264-L270) · [Before (L917-L935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/307.js#L917-L935)

```diff
-     }
-     const EU = (0, VU.memo)((function(UU) {
-       let {
-         round: oU,
-         markers: yU
-       } = UU;
-       const {
-         t: qU
-       } = (0, TU.J)(), [RU, DU] = (0, VU.useState)(null), kU = xU(RU), MU = "round" === oU.wire[0] ? oU.wire[5] : null;
-       if ((0, VU.useLayoutEffect)((() => {
-           if (!RU) return;
-           const UU = RU.querySelector(".FortsClock"),
-             oU = () => {
-               yU.setTopBarBottom((null !== UU && void 0 !== UU ? UU : RU).getBoundingClientRect().bottom), yU.refreshRootFont()
-             };
-           oU();
- ... (3 more removed lines; see GitHub link above)
+     })), (0, NU.m)(pU.G, (UU => {
+       const uU = (0, nU.f)(pU.G, UU);
+       if (void 0 !== uU) {
+         for (const {
+             PU: UU,
+             hU: FU,
+             EU: tU
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L937-L978` → after: `L272-L289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L272-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/307.js#L272-L289) · [Before (L937-L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/307.js#L937-L978)

```diff
-         }), [RU, kU, MU, yU]), "round" !== oU.wire[0]) return null;
-       const [, nU, hU, PU, , pU] = oU.wire, mU = hU / PU * 100;
-       return (0, OU.jsxs)("div", {
-         ref: DU,
-         className: ZU()("FortsTopBar", `You-${nU}`, `Phase-${pU}`),
-         style: null === kU ? void 0 : {
-           top: kU
-         },
-         children: [(0, OU.jsxs)("div", {
-           className: "FortsCrest Ice",
-           children: [(0, OU.jsx)(JU, {
-             className: "FortsCrestIcon"
-           }), (0, OU.jsx)("span", {
-             children: qU("snowballFortsHud:ice")
-           }), "Ice" === nU && (0, OU.jsx)("em", {
-             children: qU("snowballFortsHud:you")
- ... (26 more removed lines; see GitHub link above)
+           of uU) AU[UU] = {
+           ...AU[UU],
+           [FU]: tU
+         };
+         xU({
+           kind: "cosmetics",
+           updates: uU
+         })
+       }
+     })), (0, NU.h)((() => {
+       dU.clear(), AU = {}, aU.b.clear(), xU({
+         kind: "reset",
+         resume: !1
+       })
+     })), (0, NU.l)((() => {
+       dU.clear(), xU({
+ ... (2 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L980` → after: `L291-L310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L291-L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/307.js#L291-L310) · [Before (L980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/307.js#L980)

```diff
-     }));
+     }))
+   },
+   44671: (UU, uU, FU) => {
+     FU.d(uU, {
+       c: () => yU,
+       f: () => eU,
+       j: () => SU,
+       k: () => ZU
+     });
+     var tU = FU(1518),
+       aU = FU(708),
+       gU = FU(101),
+       pU = FU(6434),
+       nU = FU(44372),
+       NU = FU(44398),
+       dU = FU(39375),
+ ... (4 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L984` → after: `L314-L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L314-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/307.js#L314-L318) · [Before (L984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/307.js#L984)

```diff
-         round: oU
+         deadEId: uU,
+         killerEId: FU,
+         killerLifeformType: tU,
+         withItem: aU,
+         killstreak: gU
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L986-L994` → after: `L320-L323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L320-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/307.js#L320-L323) · [Before (L986-L994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/307.js#L986-L994)

```diff
-       const {
-         t: yU
-       } = (0, TU.J)(), qU = Math.max(0, Math.ceil((0, pU.i)(oU.endsAt)));
-       if ("round" !== oU.wire[0]) return null;
-       const RU = oU.wire[5],
-         DU = "starting" === RU ? Math.ceil(oU.wire[4] / 1e3) : qU;
-       return (0, OU.jsxs)("div", {
-         className: ZU()("FortsClock", {
-           Urgent: "starting" !== RU && qU <= 10
+       return {
+         killer: vU({
+           eId: FU,
+           lifeformType: tU
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L996-L1006` → after: `L325-L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L325-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/307.js#L325-L330) · [Before (L996-L1006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/307.js#L996-L1006)

```diff
-         children: ["blizzard" === RU && (0, OU.jsx)("span", {
-           className: "FortsClockTag",
-           children: yU("snowballFortsHud:blizzard")
-         }), "suddenDeath" === RU && (0, OU.jsx)("span", {
-           className: "FortsClockTag",
-           children: yU("snowballFortsHud:suddenDeath")
-         }), (0, OU.jsxs)("span", {
-           className: "FortsClockTime",
-           children: [Math.floor(DU / 60), ":", String(DU % 60).padStart(2, "0")]
-         })]
-       })
+         victim: vU({
+           eId: uU
+         }),
+         withItem: aU,
+         killstreak: gU
+       }
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L1044-L1049` → after: `L335-L337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L335-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/307.js#L335-L337) · [Before (L1044-L1049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/307.js#L1044-L1049)

```diff
-         self: oU
-       } = UU;
-       const {
-         frost: yU,
-         frostMax: qU,
-         frozenEndsAt: RU
+         killer: uU,
+         victim: FU,
+         withItem: tU
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L1051-L1069` → after: `L339-L344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L339-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/307.js#L339-L344) · [Before (L1051-L1069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/307.js#L1051-L1069)

```diff
-       return yU <= 0 || 0 !== RU ? null : (0, OU.jsxs)(OU.Fragment, {
-         children: [(0, OU.jsx)("div", {
-           className: "FortsChill",
-           style: {
-             opacity: yU / qU
-           }
-         }), (0, OU.jsx)("div", {
-           className: ZU()("FortsFrostBar", {
-             Danger: yU >= qU - 1
-           }),
-           children: Array.from({
-             length: qU
-           }, ((UU, oU) => (0, OU.jsx)("span", {
-             className: ZU()({
-               Filled: oU < yU
-             })
- ... (3 more removed lines; see GitHub link above)
+       return {
+         killer: vU(uU),
+         victim: vU(FU),
+         withItem: tU,
+         killstreak: 0
+       }
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L1073-L1125` → after: `L348-L355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L348-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/307.js#L348-L355) · [Before (L1073-L1125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/307.js#L1073-L1125)

```diff
-       let {
-         self: oU,
-         frozenByName: yU,
-         markers: qU
-       } = UU;
-       const {
-         t: RU
-       } = (0, TU.J)(), DU = (0, pU.i)(oU.frozenEndsAt), VU = 0 !== oU.frozenEndsAt && DU > 0, kU = (0, pU.i)(oU.protectedEndsAt) > 0 && 0 !== oU.protectedEndsAt;
-       return PU("FortsStateFrozen", VU), VU ? (0, OU.jsxs)("div", {
-         className: ZU()("FortsFrozen", {
-           Thawing: oU.thawing
-         }),
-         children: [(0, OU.jsx)("div", {
-           className: "FortsFrost"
-         }), (0, OU.jsxs)("div", {
-           className: "FortsFrozenCard",
- ... (37 more removed lines; see GitHub link above)
+       PU && EU((() => "killed" === UU.kind ? xU(UU.body) : LU(UU.body)))
+     }
+     const bU = "#2727f1",
+       qU = "#912c2c";
+ 
+     function CU(UU, uU) {
+       var FU;
+       return oU.g.has(UU) ? null === (FU = oU.g.getSettings(UU)) || void 0 === FU ? void 0 : FU[uU] : (0, AU.c)(UU, uU)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L1229-L1230` → after: `L361-L364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L361-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/307.js#L361-L364) · [Before (L1229-L1230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/307.js#L1229-L1230)

```diff
-         toast: oU,
-         className: yU
+         eId: WU,
+         name: KU,
+         colour: xU,
+         lifeformType: LU
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L1232-L1373` → after: `L366-L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L366-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/307.js#L366-L374) · [Before (L1232-L1373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/307.js#L1232-L1373)

```diff
-       const qU = function(UU) {
-         const [, oU] = (0, VU.useState)(0);
-         (0, VU.useEffect)((() => {
-           if (!UU) return;
-           const yU = [UU.until, UU.until + oo].map((UU => window.setTimeout((() => {
-             oU((UU => UU + 1))
-           }), Math.max(0, UU - performance.now()))));
-           return () => {
-             for (const UU of yU) window.clearTimeout(UU)
-           }
-         }), [UU]);
-         const yU = performance.now();
-         if (!UU || yU >= UU.until + oo) return "hidden";
-         return yU >= UU.until ? "leaving" : "shown"
-       }(oU);
-       if ("hidden" === qU || !oU) return null;
- ... (126 more removed lines; see GitHub link above)
+       if (void 0 === WU || null === WU || "" === WU) {
+         const UU = KU || null;
+         return {
+           id: null,
+           shownName: UU,
+           lifeformType: null === UU && null !== LU && void 0 !== LU ? LU : null,
+           colour: xU || null,
+           local: !1,
+           realName: null
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L1380-L1393` → after: `L377-L386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L377-L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/307.js#L377-L386) · [Before (L1380-L1393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/307.js#L1380-L1393)

```diff
-       runThaw(UU, oU, yU, qU, DU, VU) {
-         let kU = this.thaw.get(UU);
-         kU || (kU = {
-           shownPct: 0,
-           enteredAt: 0,
-           inRange: !1,
-           seconds: ""
-         }, this.thaw.set(UU, kU)), yU && !kU.inRange && (kU.enteredAt = VU);
-         let MU = 0;
-         var ZU;
-         (DU && (MU = qU + (VU - this.store.markersAt) / RU * 100), yU && (MU = Math.max(MU, (VU - kU.enteredAt) / RU * 100)), MU = yU || DU ? Math.min(100, Math.max(MU, kU.shownPct)) : 0, yU !== kU.inRange && (kU.inRange = yU, oU.marker.classList.toggle("InRange", yU)), Math.roun … [truncated]
-         kU.shownPct = MU;
-         const nU = Mo(MU);
-         return oU.seconds && nU !== kU.seconds && (kU.seconds = nU, oU.seconds.textContent = nU), MU
+       const eU = String(WU),
+         vU = null === (uU = (0, dU.l)()) || void 0 === uU ? void 0 : uU.api,
+         iU = void 0 !== vU && String(vU.localId) === eU,
+         sU = null !== (FU = oU.g.getName(eU)) && void 0 !== FU ? FU : null,
+         GU = null !== (pU = CU(eU, "hideNameSeed")) && void 0 !== pU ? pU : null;
+       let PU = null === sU ? null : (0, tU.b)(sU, !gU.featureFlags.canSeeRealPlayerNames, GU) || null,
+         hU = null;
+       if (null === PU && void 0 !== vU) {
+         const UU = vU.getEntityType(eU);
+         "Player" !== UU && (PU = (0, NU.f)(vU, +eU) || null), hU = aU.n.includes(UU) ? UU : null
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L1395-L1397` → after: `L388-L394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L388-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/307.js#L388-L394) · [Before (L1395-L1397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/307.js#L1395-L1397)

```diff
-       showFlags(UU, oU, yU, qU) {
-         const RU = (yU ? 1 : 0) | (qU ? 2 : 0);
-         this.shownFlags.get(UU) === RU && this.shownMarkerEls.get(UU) === oU || (this.shownFlags.set(UU, RU), this.shownMarkerEls.set(UU, oU), oU.classList.toggle("AtEdge", yU), oU.classList.toggle("NearCentre", qU))
+       return {
+         id: eU,
+         shownName: PU,
+         lifeformType: null === PU && null !== (nU = null !== (AU = hU) && void 0 !== AU ? AU : LU) && void 0 !== nU ? nU : null,
+         colour: xU || CU(eU, "killfeedColour") || (iU ? bU : qU),
+         local: iU,
+         realName: sU
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L1399-L1408` → after: `L396-L439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L396-L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/307.js#L396-L439) · [Before (L1399-L1408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/307.js#L1399-L1408)

```diff
-       spreadOnScreen(UU) {
-         const {
-           width: oU,
-           height: yU
-         } = this.viewport;
-         for (let qU = 0; qU < 4; qU++) {
-           const qU = this.screenPlaced.find((qU => Math.hypot((qU.x - UU.x) / 100 * oU, (qU.y - UU.y) / 100 * yU) < 52));
-           if (!qU) break;
-           const RU = UU.x >= qU.x ? 1 : -1;
-           UU.x = Math.max(2, Math.min(98, qU.x + RU * (60 / oU) * 100))
+     }
+     const iU = 32;
+     let sU = [],
+       GU = null,
+       PU = !1,
+       hU = !1;
+ 
+     function EU(UU) {
+       null === GU ? (sU.length === iU && sU.shift(), sU.push(UU)) : GU(UU())
+     }
+ 
+     function yU() {
+       hU || (hU = !0, (0, KU.m)(pU.nc.PlayerKilled, (UU => {
+         const uU = (0, WU.j)(UU);
+         (0, WU.d)(uU) && EU((() => xU(uU)))
+       })), (0, KU.m)(pU.nc.CustomKillfeed, (UU => {
+ ... (28 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L1410-L1422` → after: `L441-L454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L441-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/307.js#L441-L454) · [Before (L1410-L1422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/307.js#L1410-L1422)

```diff
-         this.screenPlaced.push({
-           x: UU.x,
-           y: UU.y
-         })
-       }
-       spreadOnEdge(UU) {
-         const {
-           width: oU,
-           height: yU
-         } = this.viewport, qU = Math.abs(UU.x - 50) / 100 >= Math.abs(UU.y - 50) / 100 - .001 && (UU.x < 10 || UU.x > 90);
-         for (let RU = 0; RU < 6; RU++) {
-           if (!this.edgePlaced.some((qU => Math.hypot((qU.x - UU.x) / 100 * oU, (qU.y - UU.y) / 100 * yU) < 48))) break;
-           qU ? UU.y = Math.min(90, UU.y + 48 / yU * 100) : UU.x = Math.min(90, UU.x + 48 / oU * 100)
+       },
+       ZU = {
+         localPos() {
+           const UU = (0, dU.l)();
+           if (null === UU) return cU;
+           const uU = UU.api.apiView;
+           for (let FU = 0; FU < 3; FU++) zU[FU] = nU.x.localPos(uU, 0, FU);
+           return zU
+         },
+         targetedBlockPos() {
+           const UU = (0, dU.l)();
+           if (null === UU || nU.x.targetBlockId(UU.api.apiView, 0) === nU.cd) return null;
+           for (let uU = 0; uU < 3; uU++) JU[uU] = nU.x.targetBlock(UU.api.apiView, 0, uU);
+           return JU
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L1440-L1456` → after: `L457-L484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L457-L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/307.js#L457-L484) · [Before (L1440-L1456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/307.js#L1440-L1456)

```diff
-       keepThawFor(UU) {
-         UU !== this.shownCount && (this.shownCount = UU, this.thaw.clear())
-       }
-       drawRing(UU, oU, yU, RU, DU, VU) {
-         var kU;
-         const MU = this.rings.get(UU);
-         if (!MU) return;
-         const ZU = VU <= qU;
-         MU.group.classList.contains("InRange") !== ZU && MU.group.classList.toggle("InRange", ZU);
-         let nU = "";
-         if (VU <= 24) {
-           let UU = !1;
-           for (let VU = 0; VU <= 40; VU++) {
-             const kU = VU / 40 * Math.PI * 2;
-             this.target[0] = yU + Math.cos(kU) * qU, this.target[1] = RU + .06, this.target[2] = DU + Math.sin(kU) * qU;
-             const MU = oU.projectWorldPosToViewport(this.target);
- ... (1 more removed lines; see GitHub link above)
+   },
+   42374: (UU, uU, FU) => {
+     FU.d(uU, {
+       b: () => tU
+     });
+     class tU {
+       constructor() {
+         this.members = new Map
+       }
+       apply(UU) {
+         const uU = {
+           added: [],
+           removed: [],
+           settingChanges: []
+         };
+         for (const tU of UU.Lt) {
+ ... (12 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L1459-L1516` → after: `L487-L495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L487-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/307.js#L487-L495) · [Before (L1459-L1516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/307.js#L1459-L1516)

```diff
-         if ((null === (kU = MU.paths[0]) || void 0 === kU ? void 0 : kU.getAttribute("d")) !== nU)
-           for (const qU of MU.paths) qU.setAttribute("d", nU)
-       }
-       turnArrow(UU) {
-         const [oU, yU, qU] = this.store.frozenBy;
-         if (!this.arrow || !oU || !this.api.checkValid(this.localPlayerId)) return;
-         const RU = this.api.SF(this.localPlayerId),
-           DU = Math.round(180 * (Math.atan2(yU - RU[0], qU - RU[2]) - UU) / Math.PI);
-         DU !== this.shownArrowDeg && (this.shownArrowDeg = DU, this.arrow.style.transform = `rotate(${DU}deg)`)
-       }
-     }
-     const ko = () => parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
-       Mo = UU => `${Math.max(0,(100-UU)/100*1.5).toFixed(1)}s`,
-       Zo = "FortsHudActive";
-     class no {
-       constructor(UU, oU, yU) {
- ... (42 more removed lines; see GitHub link above)
+         for (const tU of UU.st) {
+           const UU = this.members.get(tU);
+           var FU;
+           if (UU) this.members.delete(tU), uU.removed.push({
+             playerId: tU,
+             name: null !== (FU = UU.name) && void 0 !== FU ? FU : void 0
+           })
+         }
+         return uU
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L1518-L1520` → after: `L497-L498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L497-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/307.js#L497-L498) · [Before (L1518-L1520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/307.js#L1518-L1520)

```diff
-       dispose() {
-         for (const UU of this.timers.values()) window.clearTimeout(UU);
-         document.body.classList.remove(Zo), this.element = null
+       has(UU) {
+         return this.members.has(UU)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L1522-L1526` → after: `L500-L501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L500-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/307.js#L500-L501) · [Before (L1522-L1526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/307.js#L1522-L1526)

```diff
-       flash(UU, oU) {
-         const yU = this.element;
-         yU && (yU.classList.remove(UU), yU.offsetWidth, yU.classList.add(UU), window.clearTimeout(this.timers.get(UU)), this.timers.set(UU, window.setTimeout((() => {
-           yU.classList.remove(UU)
-         }), oU)))
+       ids() {
+         return [...this.members.keys()]
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L1528-L1545` → after: `L503-L505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L503-L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/307.js#L503-L505) · [Before (L1528-L1545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/307.js#L1528-L1545)

```diff
-     }
-     var To = yU(3363),
-       ho = yU(99);
-     const Po = [22, 7, 22],
-       po = [6, 8],
-       mo = .35,
-       Co = 1 / .6,
-       wo = {
-         light: 30,
-         heavy: 120
-       },
-       Ko = {
-         light: 12,
-         heavy: 50
-       };
-     class Fo {
- ... (2 more removed lines; see GitHub link above)
+       getName(UU) {
+         var uU, FU;
+         return null !== (uU = null === (FU = this.members.get(UU)) || void 0 === FU ? void 0 : FU.name) && void 0 !== uU ? uU : void 0
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L1547` → after: `L507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/307.js#L507) · [Before (L1547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/307.js#L1547)

```diff
-       onAfterRender(UU, oU) {
+       getSettings(UU) {
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L1549-L1559` → after: `L509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/307.js#L509) · [Before (L1549-L1559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/307.js#L1549-L1559)

```diff
-         const qU = performance.now(),
-           RU = 0 === this.lastMs ? 0 : Math.min(qU - this.lastMs, 250) / 1e3;
-         this.lastMs = qU;
-         const DU = this.perS();
-         if (DU <= 0 || !UU.particlesEnabled()) return void(this.budget = 0);
-         this.budget = Math.min(this.budget + DU * RU, DU / 4);
-         const VU = Math.floor(this.budget);
-         if (VU < 1) return;
-         this.budget -= VU, this.at[0] = oU[0], this.at[1] = oU[1] + 10, this.at[2] = oU[2];
-         const kU = null !== (yU = this.system) && void 0 !== yU ? yU : this.create(UU);
-         kU.moveTo(this.at, Po), kU.emit(VU)
+         return null === (uU = this.members.get(UU)) || void 0 === uU ? void 0 : uU.settings
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L1561` → after: `L511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/307.js#L511) · [Before (L1561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/307.js#L1561)

```diff
-       dispose() {
+       getSetting(UU, uU) {
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L1563-L1638` → after: `L513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/307.js#L513) · [Before (L1563-L1638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/307.js#L1563-L1638)

```diff
-         null === (UU = this.system) || void 0 === UU || UU.dispose(), this.system = null
-       }
-       perS() {
-         const UU = this.store.round.wire;
-         return "round" !== UU[0] ? 0 : "blizzard" === UU[5] || "suddenDeath" === UU[5] ? this.tier.heavy : this.tier.light
-       }
-       create(UU) {
-         return this.system = UU.createParticles({
-           texture: "square_particle",
-           capacity: Math.ceil(this.tier.heavy * po[1]),
-           minLifeTime: po[0] / Co,
-           maxLifeTime: po[1] / Co,
-           minEmitPower: 2 * Co,
-           maxEmitPower: 2 * Co * 1.3,
-           minSize: .07,
-           maxSize: .15,
- ... (60 more removed lines; see GitHub link above)
+         return null === (FU = this.members.get(UU)) || void 0 === FU ? void 0 : FU.settings[uU]
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L1640-L1704` → after: `L515-L516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L515-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/307.js#L515-L516) · [Before (L1640-L1704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/307.js#L1640-L1704)

```diff
-     }
-     const so = function(UU, oU, yU, qU) {
-       let {
-         localPlayerId: RU
-       } = qU;
-       const DU = new aU;
-       let MU = null,
-         ZU = null,
-         nU = null;
-       const TU = new Fo(DU);
-       let hU = null,
-         PU = null;
-       return {
-         onCreate: UU => {
-           hU = UU, MU = new no(UU, RU, DU), ZU = new Vo(UU, RU, DU), nU = new eo(UU), PU = (0, kU.T)((0, VU.createElement)(XU, {
-             store: DU,
- ... (49 more removed lines; see GitHub link above)
+       clear() {
+         this.members.clear()
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/308.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/preprod.bloxd.io/chunks/js/308.js` (50 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/308.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/308.js#L4-L6)

```diff
-   42911: (UU, oU, yU) => {
-     yU.d(oU, {
-       c: () => ZU
+   43129: (UU, uU, FU) => {
+     FU.r(uU), FU.d(uU, {
+       default: () => iu
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L8-L9` → after: `L8-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L8-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/308.js#L8-L22) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/308.js#L8-L9)

```diff
-     var qU = yU(6109);
-     const RU = ["recordings", "videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail"];
+     const tU = 2.5,
+       aU = 1500,
+       gU = {
+         jingle: 3,
+         scatter: 2,
+         reindeer: 0,
+         mistletoe: 0
+       };
+     var pU = FU(55),
+       nU = FU(3919),
+       NU = FU(1331),
+       dU = FU.n(NU),
+       AU = FU(39947),
+       oU = FU(1424),
+       WU = FU(1789);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L11-L16` → after: `L24-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L24-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/308.js#L24-L29) · [Before (L11-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/308.js#L11-L16)

```diff
-     function DU(UU) {
-       return new Promise(((oU, yU) => {
-         UU.onsuccess = () => {
-           oU(UU.result)
-         }, UU.onerror = () => {
-           yU(UU.error)
+     function KU(UU, uU) {
+       (0, pU.useLayoutEffect)((() => {
+         if (!uU) return;
+         const FU = document.documentElement.classList;
+         return FU.add(UU), () => {
+           FU.remove(UU)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L18` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/308.js#L31) · [Before (L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/308.js#L18)

```diff
-       }))
+       }), [UU, uU])
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L22-L31` → after: `L135-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L135-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/308.js#L135-L161) · [Before (L22-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/308.js#L22-L31)

```diff
-       return new Promise(((oU, yU) => {
-         UU.oncomplete = () => {
-           oU()
-         }, UU.onerror = () => {
-           yU(UU.error)
-         }, UU.onabort = () => {
-           var oU;
-           yU(null !== (oU = UU.error) && void 0 !== oU ? oU : new Error("IndexedDB transaction aborted"))
-         }
-       }))
+       let {
+         className: uU
+       } = UU;
+       return (0, hU.jsx)("svg", {
+         className: uU,
+         viewBox: "-12 -12 24 24",
+         "aria-hidden": !0,
+         children: (0, hU.jsx)("g", {
+           stroke: "currentColor",
+           strokeWidth: "2.2",
+           strokeLinecap: "round",
+           fill: "none",
+           children: [0, 60, 120].map((UU => (0, hU.jsxs)("g", {
+             transform: `rotate(${UU})`,
+             children: [(0, hU.jsx)("line", {
+               x1: "0",
+ ... (11 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L35` → after: `L165-L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L165-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/308.js#L165-L208) · [Before (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/308.js#L35)

```diff
-       return IDBKeyRange.bound([UU], [UU, []])
+       let {
+         className: uU
+       } = UU;
+       return (0, hU.jsxs)("svg", {
+         className: uU,
+         viewBox: "0 0 24 28",
+         "aria-hidden": !0,
+         children: [(0, hU.jsx)("circle", {
+           cx: "12",
+           cy: "19",
+           r: "7.5",
+           fill: "currentColor"
+         }), (0, hU.jsx)("circle", {
+           cx: "12",
+           cy: "8.5",
+           r: "5",
+ ... (28 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L38-L39` → after: `L211-L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L211-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/308.js#L211-L241) · [Before (L38-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/308.js#L38-L39)

```diff
-     function MU(UU, oU) {
-       return IDBKeyRange.bound([UU, oU], [UU, oU, []])
+     function cU(UU) {
+       let {
+         className: uU
+       } = UU;
+       return (0, hU.jsxs)("svg", {
+         className: uU,
+         viewBox: "0 0 24 24",
+         "aria-hidden": !0,
+         children: [(0, hU.jsx)("rect", {
+           x: "3",
+           y: "9",
+           width: "18",
+           height: "13",
+           fill: "#d7263d"
+         }), (0, hU.jsx)("rect", {
+           x: "2",
+ ... (15 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L41-L65` → after: `L243-L302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L243-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/308.js#L243-L302) · [Before (L41-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/308.js#L41-L65)

```diff
-     class ZU {
-       constructor() {
-         this.db = null, this.opening = null, this.failed = !1, this.tailRecordings = new Set
-       }
-       get working() {
-         return !this.failed
-       }
-       static get supported() {
-         try {
-           return "undefined" !== typeof indexedDB
-         } catch {
-           return !1
-         }
-       }
-       putRecording(UU) {
-         this.write(["recordings"], (oU => {
- ... (9 more removed lines; see GitHub link above)
+ 
+     function zU(UU) {
+       let {
+         className: uU
+       } = UU;
+       return (0, hU.jsx)("svg", {
+         className: uU,
+         viewBox: "0 0 24 24",
+         "aria-hidden": !0,
+         children: (0, hU.jsx)("path", {
+           d: "M12 2 L14.9 8.6 L22 9.3 L16.6 14 L18.2 21 L12 17.3 L5.8 21 L7.4 14 L2 9.3 L9.1 8.6 Z",
+           fill: "#ffd23f",
+           stroke: "#12202e",
+           strokeWidth: "1.4",
+           strokeLinejoin: "round"
+         })
+ ... (44 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L67-L170` → after: `L304-L310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L304-L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/308.js#L304-L310) · [Before (L67-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/308.js#L67-L170)

```diff
-         }))
-       }
-       appendVideo(UU, oU) {
-         this.write(["videoHeaders", "videoChunks"], (yU => {
-           yU.objectStore("videoHeaders").put(UU);
-           const qU = yU.objectStore("videoChunks");
-           for (const UU of oU) qU.put(UU)
-         }))
-       }
-       putVideoProgress(UU, oU) {
-         this.write(["videoProgress", "videoChunks"], (yU => {
-           if (yU.objectStore("videoProgress").put(UU), oU > 0) {
-             const {
-               recordingId: qU,
-               segmentId: RU
-             } = UU;
- ... (88 more removed lines; see GitHub link above)
+         },
+         fill: "Gold"
+       },
+       jingle: {
+         Icon: function(UU) {
+           let {
+             className: uU
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L172-L247` → after: `L312-L537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L312-L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/308.js#L312-L537) · [Before (L172-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/308.js#L172-L247)

```diff
-         yU.objectStore("recordings").put(UU);
-         for (const RU of oU.videoSegmentIds) yU.objectStore("videoHeaders").delete([qU, RU]), yU.objectStore("videoChunks").delete(MU(qU, RU)), yU.objectStore("videoSequences").delete([qU, RU]), yU.objectStore("videoProgress").delete([qU, RU]);
-         for (const RU of oU.telemetrySequences) yU.objectStore("telemetry").delete([qU, RU]);
-         for (const RU of oU.domSequences) yU.objectStore("dom").delete([qU, RU]);
-         for (const RU of oU.domTailChunks) yU.objectStore("domTail").delete(MU(qU, RU));
-         await VU(yU)
-       }
-       write(UU, oU) {
-         let yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : UU => {
-           this.fail(UU)
-         };
-         if (this.failed) return;
-         const qU = qU => {
-           try {
-             var RU;
-             const DU = qU.transaction(UU, "readwrite");
- ... (60 more removed lines; see GitHub link above)
+           return (0, hU.jsxs)("svg", {
+             className: uU,
+             viewBox: "0 0 24 24",
+             "aria-hidden": !0,
+             children: [(0, hU.jsx)("path", {
+               d: "M12 3 C7.5 3 6.5 7 6.5 11 L6 15.5 L4 18 L20 18 L18 15.5 L17.5 11 C17.5 7 16.5 3 12 3 Z",
+               fill: "#ffcc4d",
+               stroke: "#12202e",
+               strokeWidth: "1.4",
+               strokeLinejoin: "round"
+             }), (0, hU.jsx)("path", {
+               d: "M9 6.5 C8.4 8 8.3 10 8.3 12",
+               stroke: "#fff3c4",
+               strokeWidth: "1.4",
+               strokeLinecap: "round",
+               fill: "none"
+ ... (210 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L249-L258` → after: `L539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/308.js#L539) · [Before (L249-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/308.js#L249-L258)

```diff
-     }
-   },
-   42888: (UU, oU, yU) => {
-     yU.d(oU, {
-       d: () => MU,
-       h: () => DU,
-       j: () => kU
-     });
-     var qU = yU(42875);
-     const RU = new TextEncoder;
+     };
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L260-L262` → after: `L541-L553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L541-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/308.js#L541-L553) · [Before (L260-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/308.js#L260-L262)

```diff
-     function DU(UU, oU) {
-       return new Blob([RU.encode(`${JSON.stringify(UU)}\n`), oU], {
-         type: "text/plain"
+     function SU(UU) {
+       let {
+         icon: uU,
+         className: FU
+       } = UU;
+       if (!uU || !(uU in JU)) return null;
+       const {
+         Icon: tU,
+         fill: aU
+       } = JU[uU];
+       return (0, hU.jsx)("div", {
+         className: `FortsBadge Fill-${aU}${FU?` ${FU}`:""}`,
+         children: (0, hU.jsx)(tU, {})
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L265-L283` → after: `L556-L571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L556-L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/308.js#L556-L571) · [Before (L265-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/308.js#L265-L283)

```diff
-     class VU {
-       constructor(UU, oU) {
-         let yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
-         this.token = UU, this.relay = oU, this.nowMs = yU, this.refused = !1, this.skipUntilMs = 0
-       }
-       async send(UU, oU, yU, RU, VU) {
-         if (this.goesDirect(oU, yU)) return null;
-         const kU = DU({
-             token: this.token,
-             contentType: yU,
-             target: UU
-           }, oU),
-           MU = {
-             method: "POST",
-             headers: {
-               "Content-Type": "text/plain"
- ... (3 more removed lines; see GitHub link above)
+     var ZU = FU(36932);
+ 
+     function jU(UU) {
+       const [uU, FU] = (0, pU.useState)(null);
+       return (0, pU.useLayoutEffect)((() => {
+         if (!UU) return;
+         const uU = [ZU.e, ZU.f].map((UU => document.querySelector(`.${UU}`))).filter((UU => null !== UU)),
+           tU = () => {
+             const tU = UU.getBoundingClientRect();
+             let aU = null;
+             for (const UU of uU) {
+               const uU = UU.getBoundingClientRect();
+               var gU;
+               if (uU.width > 0 && tU.left < uU.right + ZU.b && tU.right > uU.left - ZU.b) aU = Math.max(null !== (gU = aU) && void 0 !== gU ? gU : 0, Math.ceil(uU.bottom) + ZU.b / 2)
+             }
+             FU(aU)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L285-L292` → after: `L573-L578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L573-L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/308.js#L573-L578) · [Before (L285-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/308.js#L285-L292)

```diff
-         let ZU;
-         try {
-           const UU = oU.byteLength <= qU.b ? await qU.d.fetch(this.relay.url, MU, kU.size, yU) : await fetch(this.relay.url, MU);
-           if (!UU.ok) throw new Error(`HTTP ${UU.status}`);
-           if (ZU = await UU.json(), "refused" !== ZU.outcome && ("forwarded" !== ZU.outcome || !Number.isInteger(ZU.status))) throw new Error(`Unexpected relay answer ${JSON.stringify(ZU)}`)
-         } catch (nU) {
-           if (!0 === (null === VU || void 0 === VU ? void 0 : VU.aborted)) throw nU;
-           return console.warn("Session replay couldn't relay an upload through the part joiner; uploading straight to storage.", nU), this.skipUntilMs = this.nowMs() + 12e4, null
+         tU();
+         const aU = new ResizeObserver(tU);
+         aU.observe(UU);
+         for (const UU of uU) aU.observe(UU);
+         return window.addEventListener("resize", tU), () => {
+           aU.disconnect(), window.removeEventListener("resize", tU)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L294-L307` → after: `L580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/308.js#L580) · [Before (L294-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/308.js#L294-L307)

```diff
-         return "refused" === ZU.outcome ? (console.info(`Session replay's part joiner refused to relay (${ZU.reason}); uploading straight to storage.`), this.refused = !0, null) : ZU.status
-       }
-       beacon(UU, oU, yU, qU) {
-         if (this.goesDirect(oU, yU)) return null;
-         const RU = DU({
-           token: this.token,
-           contentType: yU,
-           target: UU
-         }, oU);
-         return qU.sendUploadBeacon(this.relay.url, RU, RU.size)
-       }
-       goesDirect(UU, oU) {
-         return this.refused || this.nowMs() < this.skipUntilMs || UU.byteLength > this.relay.maxBytes || "video/mp4" === oU
-       }
+       }), [UU]), uU
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L311` → after: `L599-L653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L599-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/308.js#L599-L653) · [Before (L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/308.js#L311)

```diff
-       return void 0 === (null === UU || void 0 === UU ? void 0 : UU.relay) ? null : new VU(UU.token, UU.relay)
+       let {
+         toast: uU,
+         team: FU
+       } = UU;
+       const {
+         t: tU
+       } = (0, oU.C)(), aU = function(UU) {
+         const [, uU] = (0, pU.useState)(0);
+         return (0, pU.useEffect)((() => {
+           const FU = UU ? UU.until - performance.now() : 0;
+           if (FU <= 0) return;
+           const tU = window.setTimeout((() => {
+             uU((UU => UU + 1))
+           }), FU);
+           return () => {
+             window.clearTimeout(tU)
+ ... (39 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L313-L320` → after: `L655-L669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L655-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/308.js#L655-L669) · [Before (L313-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/308.js#L313-L320)

```diff
-     class MU {
-       constructor() {
-         this.relays = new Map
-       }
-       for (UU) {
-         let oU = this.relays.get(UU.recordingId);
-         return void 0 === oU && (oU = kU(UU.partJoiner), this.relays.set(UU.recordingId, oU)), oU
-       }
+ 
+     function kU(UU) {
+       let {
+         icon: uU,
+         text: FU
+       } = UU;
+       return (0, hU.jsxs)("div", {
+         className: "FortsStep",
+         children: [(0, hU.jsx)(SU, {
+           icon: uU,
+           className: "FortsStepBadge"
+         }), (0, hU.jsx)("span", {
+           children: FU
+         })]
+       })
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L322-L332` → after: `L671-L746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L671-L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/308.js#L671-L746) · [Before (L322-L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/308.js#L322-L332)

```diff
-   },
-   42899: (UU, oU, yU) => {
-     yU.d(oU, {
-       b: () => pU,
-       e: () => PU,
-       i: () => MU
-     });
-     var qU = yU(42875),
-       RU = yU(1460),
-       DU = yU(42894);
-     const VU = 1024;
+     const BU = (0, pU.memo)((function(UU) {
+       let {
+         store: uU
+       } = UU;
+       const {
+         t: FU
+       } = (0, oU.C)(), tU = (0, WU.h)(vU, uU.roundEnd), aU = Math.max(0, Math.ceil((0, xU.g)(tU.nextAt))), gU = "roundEnd" === tU.wire[0];
+       if (KU("FortsStateRoundOver", gU), !gU) return null;
+       const [, pU, nU, NU, AU, LU, , eU] = tU.wire;
+       return (0, hU.jsxs)("div", {
+         className: dU()("FortsRoundEnd", `Result-${pU}`, nU && `Winner-${nU}`),
+         children: [(0, hU.jsx)("div", {
+           className: "FortsRibbonWrap",
+           children: (0, hU.jsx)("div", {
+             className: "FortsRibbon",
+             children: (0, hU.jsx)("span", {
+ ... (60 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L335` → after: `L749-L783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L749-L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/308.js#L749-L783) · [Before (L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/308.js#L335)

```diff
-       return 6e4 + Math.ceil(UU / 16384 * 1e3)
+       let {
+         store: uU
+       } = UU;
+       const {
+         t: FU
+       } = (0, oU.C)(), [tU, aU] = (0, WU.h)(GU, uU.board);
+       return tU || 0 !== aU.length ? (0, hU.jsxs)("div", {
+         className: "FortsStarBoard",
+         children: [tU && (0, hU.jsxs)("div", {
+           className: "FortsStarBoardNext",
+           children: [FU("snowballFortsHud:nextMapLabel"), (0, hU.jsx)("b", {
+             children: tU
+           })]
+         }), aU.length > 0 && (0, hU.jsxs)("div", {
+           className: "FortsStarBoardTitle",
+           children: [(0, hU.jsx)(zU, {
+ ... (19 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L338-L347` → after: `L798-L839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L798-L839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/308.js#L798-L839) · [Before (L338-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/308.js#L338-L347)

```diff
-     function MU(UU, oU, yU) {
-       const RU = new FormData;
-       let DU = oU.byteLength + VU;
-       for (const [VU, kU] of Object.entries(UU.fields)) RU.append(VU, kU), DU += (0, qU.f)(VU) + (0, qU.f)(kU);
-       return RU.append("file", new Blob([oU], {
-         type: yU
-       })), {
-         form: RU,
-         byteLength: DU
-       }
+     function fU(UU) {
+       let {
+         store: uU
+       } = UU;
+       const {
+         t: FU
+       } = (0, oU.C)(), tU = (0, WU.h)(sU, uU.item), aU = (0, xU.g)(tU.endsAt);
+       if (!tU.item || aU <= 0) return null;
+       const pU = gU[tU.item];
+       return (0, hU.jsxs)("div", {
+         className: dU()("FortsItemChip", `Item-${tU.item}`),
+         children: [(0, hU.jsx)(SU, {
+           icon: tU.item,
+           className: "FortsItemBadge"
+         }), (0, hU.jsxs)("div", {
+           className: "FortsItemBody",
+ ... (26 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L350-L351` → after: `L870-L916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L870-L916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/308.js#L870-L916) · [Before (L350-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/308.js#L350-L351)

```diff
-     function ZU(UU, oU, yU) {
-       return new DU.e(`Segment ${UU} failed with ${oU}${null===yU?"":` (${yU})`}`, oU, yU)
+     function HU(UU) {
+       let {
+         store: uU,
+         reticle: FU,
+         markers: tU
+       } = UU;
+       const aU = (0, WU.h)(eU, uU.round),
+         gU = (0, WU.h)(bU, uU.self),
+         pU = (0, WU.h)(qU, uU.toasts),
+         nU = (0, WU.h)(CU, uU.markers),
+         NU = (0, WU.h)(iU, uU.frozenBy),
+         dU = "roundEnd" === (0, WU.h)(vU, uU.roundEnd).wire[0],
+         oU = "round" === aU.wire[0] ? aU.wire[1] : null;
+       return (0, hU.jsxs)(hU.Fragment, {
+         children: [(0, hU.jsx)(Uu, {
+           wire: nU,
+ ... (31 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L355` → after: `L983-L1006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L983-L1006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/308.js#L983-L1006) · [Before (L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/308.js#L355)

```diff
-       if (UU < 200 || UU > 299) throw ZU("POST", UU, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
+       let {
+         round: uU
+       } = UU;
+       const {
+         t: FU
+       } = (0, oU.C)(), tU = Math.max(0, Math.ceil((0, xU.g)(uU.endsAt)));
+       if ("round" !== uU.wire[0]) return null;
+       const aU = uU.wire[5],
+         gU = "starting" === aU ? Math.ceil(uU.wire[4] / 1e3) : tU;
+       return (0, hU.jsxs)("div", {
+         className: dU()("FortsClock", {
+           Urgent: "starting" !== aU && tU <= 10
+         }),
+         children: ["blizzard" === aU && (0, hU.jsx)("span", {
+           className: "FortsClockTag",
+           children: FU("snowballFortsHud:blizzard")
+ ... (8 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L358-L359` → after: `L1042-L1069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR1042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L1042-L1069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/308.js#L1042-L1069) · [Before (L358-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/308.js#L358-L359)

```diff
-     function TU(UU, oU) {
-       if ((UU < 200 || UU > 299) && (!oU || 412 !== UU)) throw ZU("PUT", UU, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
+     function VU(UU) {
+       let {
+         self: uU
+       } = UU;
+       const {
+         frost: FU,
+         frostMax: tU,
+         frozenEndsAt: aU
+       } = uU;
+       return FU <= 0 || 0 !== aU ? null : (0, hU.jsxs)(hU.Fragment, {
+         children: [(0, hU.jsx)("div", {
+           className: "FortsChill",
+           style: {
+             opacity: FU / tU
+           }
+         }), (0, hU.jsx)("div", {
+ ... (12 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L361-L370` → after: `L1071-L1125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR1071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L1071-L1125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/308.js#L1071-L1125) · [Before (L361-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/308.js#L361-L370)

```diff
-     async function hU(UU) {
-       var oU, yU;
-       if (UU.ok) return null;
-       let qU;
-       try {
-         qU = await UU.text()
-       } catch (RU) {
-         return console.warn("Session replay couldn't read storage's error answer", RU), null
-       }
-       return null !== (oU = null === (yU = /<Code>([^<]+)<\/Code>/.exec(qU)) || void 0 === yU ? void 0 : yU[1]) && void 0 !== oU ? oU : null
+ 
+     function DU(UU) {
+       let {
+         self: uU,
+         frozenByName: FU,
+         markers: tU
+       } = UU;
+       const {
+         t: aU
+       } = (0, oU.C)(), gU = (0, xU.g)(uU.frozenEndsAt), pU = 0 !== uU.frozenEndsAt && gU > 0, nU = (0, xU.g)(uU.protectedEndsAt) > 0 && 0 !== uU.protectedEndsAt;
+       return KU("FortsStateFrozen", pU), pU ? (0, hU.jsxs)("div", {
+         className: dU()("FortsFrozen", {
+           Thawing: uU.thawing
+         }),
+         children: [(0, hU.jsx)("div", {
+           className: "FortsFrost"
+ ... (39 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L372-L423` → after: `L1127-L1131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR1127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L1127-L1131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/308.js#L1127-L1131) · [Before (L372-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/308.js#L372-L423)

```diff
-     class PU {
-       constructor(UU) {
-         var oU;
-         let yU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-         this.segmentUploadUrl = UU, this.deadline = void 0, this.relay = void 0, this.deadline = yU.deadline, this.relay = null !== (oU = yU.relay) && void 0 !== oU ? oU : null
-       }
-       requestPutUrl(UU) {
-         return this.presign(UU)
-       }
-       requestPostTargets(UU) {
-         return this.presign(UU)
-       }
-       async presign(UU) {
-         const oU = await fetch(this.segmentUploadUrl, {
-           method: "POST",
-           headers: {
- ... (36 more removed lines; see GitHub link above)
+     const Uu = (0, pU.memo)((function(UU) {
+         let {
+           wire: uU,
+           markers: FU
+         } = UU;
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L425-L473` → after: `L1133-L1225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR1133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L1133-L1225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/308.js#L1133-L1225) · [Before (L425-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/308.js#L425-L473)

```diff
-           form: DU,
-           byteLength: VU
-         } = MU(UU, oU, yU), ZU = {
-           method: "POST",
-           body: DU,
-           signal: this.signal(kU(VU))
-         }, TU = VU <= qU.b ? await qU.d.fetch(UU.url, ZU, VU, yU) : await fetch(UU.url, ZU);
-         nU(TU.status, await hU(TU))
-       }
-       async sendThroughRelay(UU, oU, yU) {
-         return null === this.relay ? null : await this.relay.send(UU, oU, yU, this.signal(kU(oU.byteLength)), this.deadline)
-       }
-       signal(UU) {
-         const oU = (0, RU.y)(UU);
-         return void 0 === this.deadline ? oU : (0, RU.q)([this.deadline, oU])
-       }
- ... (33 more removed lines; see GitHub link above)
+           t: tU
+         } = (0, oU.C)();
+         return (0, hU.jsxs)("div", {
+           ref: FU.bindRoot,
+           className: "FortsMarkers",
+           children: [(0, hU.jsxs)("div", {
+             ref: FU.bindThawBar,
+             className: "FortsThawBar",
+             children: [(0, hU.jsx)("span", {
+               children: tU("snowballFortsHud:thawingFriend")
+             }), (0, hU.jsx)("div", {
+               className: "FortsThawBarTrack",
+               children: (0, hU.jsx)("div", {
+                 className: "FortsThawBarFill"
+               })
+             }), (0, hU.jsx)("b", {
+ ... (77 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L475-L476` → after: `L1227-L1272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR1227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L1227-L1272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/308.js#L1227-L1272) · [Before (L475-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/308.js#L475-L476)

```diff
-     function DU() {
-       return RU()('(()=>{var UU={11:(UU,oU,yU)=>{function qU(){return"object"===typeof process&&"object"===typeof process.versions&&"undefined"!==typeof process.versions.node}function RU(UU){return UU instanceof Uint8Array&&(!qU()||!Buffer.isBuffer(UU))}function DU(UU){return UU  … [truncated]
+     function Fu(UU) {
+       let {
+         toast: uU,
+         className: FU
+       } = UU;
+       const tU = function(UU) {
+         const [, uU] = (0, pU.useState)(0);
+         (0, pU.useEffect)((() => {
+           if (!UU) return;
+           const FU = [UU.until, UU.until + uu].map((UU => window.setTimeout((() => {
+             uU((UU => UU + 1))
+           }), Math.max(0, UU - performance.now()))));
+           return () => {
+             for (const UU of FU) window.clearTimeout(UU)
+           }
+         }), [UU]);
+ ... (30 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L479-L501` → after: `L1283-L1393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR1283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L1283-L1393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/308.js#L1283-L1393) · [Before (L479-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/308.js#L479-L501)

```diff
-       constructor() {
-         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1e4;
-         this.quietMs = UU, this.worker = null, this.failure = null, this.nextId = 0, this.waiting = new Map, this.watchdog = null, this.rearmed = !1
-       }
-       pack(UU) {
-         return new Promise(((oU, yU) => {
-           var qU;
-           const RU = null !== (qU = this.worker) && void 0 !== qU ? qU : this.start();
-           if (null === RU) return void yU(this.failure);
-           const DU = this.nextId++;
-           this.waiting.set(DU, {
-             resolve: oU,
-             reject: yU
-           });
-           const VU = {
-             id: DU,
- ... (7 more removed lines; see GitHub link above)
+       constructor(UU, uU, FU) {
+         this.api = UU, this.localPlayerId = uU, this.store = FU, this.markers = new Map, this.rings = new Map, this.refs = new Map, this.ringRefs = new Map, this.thaw = new Map, this.arrow = null, this.root = null, this.shownSelfFrozen = !1, this.bar = null, this.barShownPct = -1 … [truncated]
+           width: window.innerWidth,
+           height: window.innerHeight
+         }, this.target = [0, 0, 0], this.shownMarkers = null, this.shownCount = 0, this.shownFlags = new Map, this.topBarBottom = 0, this.rootFontPx = nu(), this.touch = window.matchMedia("(pointer: coarse)").matches, this.bindThawBar = UU => {
+           this.bar = UU ? {
+             root: UU,
+             fill: UU.querySelector(".FortsThawBarFill"),
+             seconds: UU.querySelector(".FortsThawBarSeconds")
+           } : null, this.barShownPct = -1
+         }, this.bindRoot = UU => {
+           this.root = UU, this.shownSelfFrozen = !1
+         }, this.bindArrow = UU => {
+           this.arrow = UU, this.shownArrowDeg = NaN
+         }, this.shownMarkerEls = new Map, this.shownEdgeDeg = new Map, this.edgePlaced = [], this.screenPlaced = [], this.eC = () => {
+           this.viewport = {
+ ... (95 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L503-L504` → after: `L1395-L1397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR1395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L1395-L1397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/308.js#L1395-L1397) · [Before (L503-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/308.js#L503-L504)

```diff
-       close() {
-         this.fail(new Error("page recording packer closed"))
+       showFlags(UU, uU, FU, tU) {
+         const aU = (FU ? 1 : 0) | (tU ? 2 : 0);
+         this.shownFlags.get(UU) === aU && this.shownMarkerEls.get(UU) === uU || (this.shownFlags.set(UU, aU), this.shownMarkerEls.set(UU, uU), uU.classList.toggle("AtEdge", FU), uU.classList.toggle("NearCentre", tU))
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L506-L511` → after: `L1399-L1408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR1399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L1399-L1408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/308.js#L1399-L1408) · [Before (L506-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/308.js#L506-L511)

```diff
-       start() {
-         if (null !== this.failure) return null;
-         try {
-           this.worker = new DU
-         } catch (UU) {
-           return this.broke(`didn't start: ${String(UU)}`), null
+       spreadOnScreen(UU) {
+         const {
+           width: uU,
+           height: FU
+         } = this.viewport;
+         for (let tU = 0; tU < 4; tU++) {
+           const tU = this.screenPlaced.find((tU => Math.hypot((tU.x - UU.x) / 100 * uU, (tU.y - UU.y) / 100 * FU) < 52));
+           if (!tU) break;
+           const aU = UU.x >= tU.x ? 1 : -1;
+           UU.x = Math.max(2, Math.min(98, tU.x + aU * (60 / uU) * 100))
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L513-L527` → after: `L1410-L1413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR1410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L1410-L1413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/308.js#L1410-L1413) · [Before (L513-L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/308.js#L513-L527)

```diff
-         return this.worker.onmessage = UU => {
-           const {
-             id: oU,
-             bytes: yU,
-             inflatedBytes: qU
-           } = UU.data, RU = this.waiting.get(oU);
-           this.waiting.delete(oU), this.stopWatchdog(), this.waiting.size > 0 && (this.watchdog = this.startWatchdog()), null === RU || void 0 === RU || RU.resolve({
-             bytes: yU,
-             inflatedBytes: qU
-           })
-         }, this.worker.onerror = UU => {
-           this.broke(UU.message || "it didn't load")
-         }, this.worker.onmessageerror = () => {
-           this.broke("a reply couldn't be read")
-         }, this.worker
+         this.screenPlaced.push({
+           x: UU.x,
+           y: UU.y
+         })
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L529-L534` → after: `L1415-L1427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR1415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L1415-L1427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/308.js#L1415-L1427) · [Before (L529-L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/308.js#L529-L534)

```diff
-       startWatchdog() {
-         const UU = performance.now();
-         return setTimeout((() => {
-           if (!this.rearmed && performance.now() - UU > this.quietMs + 2e3) return this.rearmed = !0, void(this.watchdog = this.startWatchdog());
-           this.watchdog = null, this.broke(`no reply in ${this.quietMs} ms`)
-         }), this.quietMs)
+       spreadOnEdge(UU) {
+         const {
+           width: uU,
+           height: FU
+         } = this.viewport, tU = Math.abs(UU.x - 50) / 100 >= Math.abs(UU.y - 50) / 100 - .001 && (UU.x < 10 || UU.x > 90);
+         for (let aU = 0; aU < 6; aU++) {
+           if (!this.edgePlaced.some((tU => Math.hypot((tU.x - UU.x) / 100 * uU, (tU.y - UU.y) / 100 * FU) < 48))) break;
+           tU ? UU.y = Math.min(90, UU.y + 48 / FU * 100) : UU.x = Math.min(90, UU.x + 48 / uU * 100)
+         }
+         this.edgePlaced.push({
+           x: UU.x,
+           y: UU.y
+         })
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L536-L537` → after: `L1429-L1438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR1429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L1429-L1438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/308.js#L1429-L1438) · [Before (L536-L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/308.js#L536-L537)

```diff
-       stopWatchdog() {
-         this.rearmed = !1, null !== this.watchdog && (clearTimeout(this.watchdog), this.watchdog = null)
+       showBar(UU) {
+         var uU;
+         if (!this.bar) return;
+         const FU = Math.round(UU);
+         if (FU === this.barShownPct) return;
+         const tU = FU >= 0;
+         if (tU !== this.barShownPct >= 0 && this.bar.root.classList.toggle("Shown", tU), this.barShownPct = FU, FU < 0) return;
+         null === (uU = this.bar.fill) || void 0 === uU || uU.style.setProperty("transform", `scaleX(${FU/100})`);
+         const aU = Nu(UU);
+         this.bar.seconds && aU !== this.barSeconds && (this.barSeconds = aU, this.bar.seconds.textContent = aU)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L539-L540` → after: `L1440-L1441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR1440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L1440-L1441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/308.js#L1440-L1441) · [Before (L539-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/308.js#L539-L540)

```diff
-       broke(UU) {
-         console.warn(`Session replay: page recording worker failed, packing on the main thread: ${UU}`), this.fail(new Error(`page recording worker failed: ${UU}`))
+       keepThawFor(UU) {
+         UU !== this.shownCount && (this.shownCount = UU, this.thaw.clear())
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L542` → after: `L1443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR1443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L1443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/308.js#L1443) · [Before (L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/308.js#L542)

```diff
-       fail(UU) {
+       drawRing(UU, uU, FU, aU, gU, pU) {
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L544-L546` → after: `L1445-L1456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR1445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L1445-L1456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/308.js#L1445-L1456) · [Before (L544-L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/308.js#L544-L546)

```diff
-         this.failure ??= UU, this.stopWatchdog(), null === (oU = this.worker) || void 0 === oU || oU.terminate(), this.worker = null;
-         for (const {
-             reject: yU
+         const NU = this.rings.get(UU);
+         if (!NU) return;
+         const dU = pU <= tU;
+         NU.group.classList.contains("InRange") !== dU && NU.group.classList.toggle("InRange", dU);
+         let AU = "";
+         if (pU <= 24) {
+           let UU = !1;
+           for (let pU = 0; pU <= 40; pU++) {
+             const nU = pU / 40 * Math.PI * 2;
+             this.target[0] = FU + Math.cos(nU) * tU, this.target[1] = aU + .06, this.target[2] = gU + Math.sin(nU) * tU;
+             const NU = uU.projectWorldPosToViewport(this.target);
+             NU ? (AU += `${UU?"L":"M"}${NU.x.toFixed(2)} ${NU.y.toFixed(2)}`, UU = !0) : UU = !1
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L548-L563` → after: `L1458-L1460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR1458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L1458-L1460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/308.js#L1458-L1460) · [Before (L548-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/308.js#L548-L563)

```diff
-           of this.waiting.values()) yU(UU);
-         this.waiting.clear()
-       }
-     }
-   },
-   42840: (UU, oU, yU) => {
-     yU.d(oU, {
-       e: () => RU
-     });
-     var qU = yU(42847);
- 
-     function RU(UU) {
-       const oU = (new TextEncoder).encode(UU);
-       return {
-         bytes: (0, qU.e)(oU),
-         inflatedBytes: oU.byteLength
+         }
+         if ((null === (nU = NU.paths[0]) || void 0 === nU ? void 0 : nU.getAttribute("d")) !== AU)
+           for (const tU of NU.paths) tU.setAttribute("d", AU)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L565-L590` → after: `L1462-L1467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR1462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L1462-L1467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/308.js#L1462-L1467) · [Before (L565-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/308.js#L565-L590)

```diff
-     }
-   },
-   42860: (UU, oU, yU) => {
-     yU.d(oU, {
-       d: () => DU
-     });
-     const qU = 20;
-     let RU = Date.now() - performance.now();
- 
-     function DU() {
-       const UU = performance.now(),
-         oU = Date.now();
-       return Math.abs(oU - (UU + RU)) > qU && (RU = oU - UU), UU + RU
-     }
-   },
-   42865: (UU, oU, yU) => {
- ... (10 more removed lines; see GitHub link above)
+       turnArrow(UU) {
+         const [uU, FU, tU] = this.store.frozenBy;
+         if (!this.arrow || !uU || !this.api.checkValid(this.localPlayerId)) return;
+         const aU = this.api.mC(this.localPlayerId),
+           gU = Math.round(180 * (Math.atan2(FU - aU[0], tU - aU[2]) - UU) / Math.PI);
+         gU !== this.shownArrowDeg && (this.shownArrowDeg = gU, this.arrow.style.transform = `rotate(${gU}deg)`)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L593-L626` → after: `L1470-L1516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR1470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L1470-L1516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/308.js#L1470-L1516) · [Before (L593-L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/308.js#L593-L626)

```diff
-   },
-   42875: (UU, oU, yU) => {
-     yU.d(oU, {
-       b: () => qU,
-       d: () => DU,
-       f: () => RU
-     });
-     const qU = 32768;
- 
-     function RU(UU) {
-       return (new TextEncoder).encode(UU).byteLength
-     }
-     const DU = new class {
-       constructor() {
-         this.inFlightBytes = 0, this.inFlightLabels = new Map
-       }
- ... (18 more removed lines; see GitHub link above)
+     const nu = () => parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
+       Nu = UU => `${Math.max(0,(100-UU)/100*1.5).toFixed(1)}s`,
+       du = "FortsHudActive";
+     class Au {
+       constructor(UU, uU, FU) {
+         this.api = UU, this.localPlayerId = uU, this.store = FU, this.element = null, this.frostElement = null, this.shownFill = -1, this.shownReady = null, this.shownFrozen = null, this.timers = new Map, this.bindElement = UU => {
+           this.element = UU, this.shownFill = -1, this.shownReady = null, this.shownFrozen = null
+         }, this.bindFrost = UU => {
+           this.frostElement = UU
+         }, document.body.classList.add(du)
+       }
+       frame() {
+         const UU = this.element;
+         if (!UU) return;
+         const uU = performance.now(),
+           {
+ ... (31 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L628-L630` → after: `L1518-L1520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR1518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L1518-L1520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/308.js#L1518-L1520) · [Before (L628-L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/308.js#L628-L630)

```diff
-       isInFlight(UU) {
-         var oU;
-         return (null !== (oU = this.inFlightLabels.get(UU)) && void 0 !== oU ? oU : 0) > 0
+       dispose() {
+         for (const UU of this.timers.values()) window.clearTimeout(UU);
+         document.body.classList.remove(du), this.element = null
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L632-L636` → after: `L1522-L1526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR1522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L1522-L1526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/308.js#L1522-L1526) · [Before (L632-L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/308.js#L632-L636)

```diff
-       sendBeacon(UU, oU) {
-         const yU = RU(oU);
-         return !(this.inFlightBytes + yU > 57344) && this.beaconSent(navigator.sendBeacon(UU, new Blob([oU], {
-           type: "text/plain"
-         })), yU)
+       flash(UU, uU) {
+         const FU = this.element;
+         FU && (FU.classList.remove(UU), FU.offsetWidth, FU.classList.add(UU), window.clearTimeout(this.timers.get(UU)), this.timers.set(UU, window.setTimeout((() => {
+           FU.classList.remove(UU)
+         }), uU)))
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L638-L639` → after: `L1528-L1545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR1528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L1528-L1545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/308.js#L1528-L1545) · [Before (L638-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/308.js#L638-L639)

```diff
-       sendUploadBeacon(UU, oU, yU) {
-         return !(this.inFlightBytes + yU > 40960) && this.beaconSent(navigator.sendBeacon(UU, oU), yU)
+     }
+     var ou = FU(3436),
+       Wu = FU(101);
+     const Ku = [22, 7, 22],
+       xu = [6, 8],
+       Lu = .35,
+       eu = 1 / .6,
+       bu = {
+         light: 30,
+         heavy: 120
+       },
+       qu = {
+         light: 12,
+         heavy: 50
+       };
+     class Cu {
+ ... (2 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L641` → after: `L1547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR1547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L1547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/308.js#L1547) · [Before (L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/308.js#L641)

```diff
-       countLabel(UU, oU) {
+       onAfterRender(UU, uU) {
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L643-L648` → after: `L1549-L1600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR1549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L1549-L1600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/308.js#L1549-L1600) · [Before (L643-L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/308.js#L643-L648)

```diff
-         void 0 !== UU && this.inFlightLabels.set(UU, (null !== (yU = this.inFlightLabels.get(UU)) && void 0 !== yU ? yU : 0) + oU)
-       }
-       beaconSent(UU, oU) {
-         return UU && (this.inFlightBytes += oU, setTimeout((() => {
-           this.inFlightBytes -= oU
-         }), 1e4)), UU
+         const tU = performance.now(),
+           aU = 0 === this.lastMs ? 0 : Math.min(tU - this.lastMs, 250) / 1e3;
+         this.lastMs = tU;
+         const gU = this.perS();
+         if (gU <= 0 || !UU.particlesEnabled()) return void(this.budget = 0);
+         this.budget = Math.min(this.budget + gU * aU, gU / 4);
+         const pU = Math.floor(this.budget);
+         if (pU < 1) return;
+         this.budget -= pU, this.at[0] = uU[0], this.at[1] = uU[1] + 10, this.at[2] = uU[2];
+         const nU = null !== (FU = this.system) && void 0 !== FU ? FU : this.create(UU);
+         nU.moveTo(this.at, Ku), nU.emit(pU)
+       }
+       dispose() {
+         var UU;
+         null === (UU = this.system) || void 0 === UU || UU.dispose(), this.system = null
+       }
+ ... (36 more added lines; see GitHub link above)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L651-L676` → after: `L1603-L1638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR1603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L1603-L1638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/308.js#L1603-L1638) · [Before (L651-L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/308.js#L651-L676)

```diff
-   },
-   42877: (UU, oU, yU) => {
-     yU.d(oU, {
-       d: () => VU
-     });
-     var qU = yU(42875),
-       RU = yU(1460);
-     const DU = 6e4;
-     async function VU(UU, oU) {
-       const yU = JSON.stringify(oU);
-       try {
-         const oU = await qU.d.fetch(UU, {
-           method: "POST",
-           headers: {
-             "Content-Type": "text/plain"
-           },
- ... (10 more removed lines; see GitHub link above)
+     class vu {
+       constructor(UU) {
+         this.api = UU, this.root = document.createElement("div"), this.splats = [], this.target = [0, 0, 0], this.root.className = "FortsSplats", document.body.append(this.root)
+       }
+       add(UU, uU, FU) {
+         const tU = document.createElement("div");
+         tU.className = FU ? "FortsSplat Froze" : "FortsSplat", tU.hidden = !0;
+         for (let aU = 0; aU < 8; aU++) {
+           const UU = document.createElement("i");
+           UU.style.rotate = 45 * aU + "deg", tU.append(UU)
+         }
+         if (FU) {
+           const UU = document.createElement("b");
+           UU.textContent = "FROZEN!", tU.append(UU)
+         }
+         this.root.append(tU), this.splats.push({
+ ... (20 more added lines; see GitHub link above)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L679-L701` → after: `L1641-L1658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR1641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L1641-L1658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/308.js#L1641-L1658) · [Before (L679-L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/308.js#L679-L701)

```diff
-   },
-   42881: (UU, oU, yU) => {
-     yU.d(oU, {
-       b: () => kU,
-       e: () => MU
-     });
-     var qU = yU(42875);
-     const RU = 16384,
-       DU = 100,
-       VU = (0, qU.f)(',"domSegments":[]');
- 
-     function kU(UU, oU) {
-       let yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : RU;
-       const {
-         domSegments: kU,
-         ...MU
- ... (7 more removed lines; see GitHub link above)
+     const iu = function(UU, uU, FU, tU) {
+       let {
+         localPlayerId: aU
+       } = tU;
+       const gU = new PU;
+       let NU = null,
+         dU = null,
+         AU = null;
+       const oU = new Cu(gU);
+       let WU = null,
+         KU = null;
+       return {
+         onCreate: UU => {
+           WU = UU, NU = new Au(UU, aU, gU), dU = new pu(UU, aU, gU), AU = new vu(UU), KU = (0, nU.O)((0, pU.createElement)(HU, {
+             store: gU,
+             reticle: NU,
+ ... (2 more added lines; see GitHub link above)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L703-L707` → after: `L1660-L1662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR1660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L1660-L1662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/308.js#L1660-L1662) · [Before (L703-L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/308.js#L703-L707)

```diff
-         creatorGrants: []
-       }), nU = (0, qU.f)(JSON.stringify(ZU())), TU = [];
-       let hU = {
-           request: ZU(),
-           items: []
+         onClose: () => {
+           var UU, uU, FU, tU;
+           null === (UU = KU) || void 0 === UU || UU(), null === (uU = NU) || void 0 === uU || uU.dispose(), NU = null, null === (FU = dU) || void 0 === FU || FU.dispose(), dU = null, null === (tU = AU) || void 0 === tU || tU.dispose(), AU = null, oU.dispose(), WU = null
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L709-L710` → after: `L1664-L1668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR1664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L1664-L1668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/308.js#L1664-L1668) · [Before (L709-L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/308.js#L709-L710)

```diff
-         PU = nU;
-       const pU = (UU, oU) => {
+         onAfterRender: (UU, uU) => {
+           var FU, tU, gU;
+           null === (FU = NU) || void 0 === FU || FU.frame(), null === (tU = dU) || void 0 === tU || tU.frame(uU), null === (gU = AU) || void 0 === gU || gU.frame(uU), WU && oU.onAfterRender(WU, WU.getPositionView(aU))
+         },
+         onPlayerClick: UU => {
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L712` → after: `L1670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR1670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L1670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/308.js#L1670) · [Before (L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/308.js#L712)

```diff
-           return "domSegments" === oU ? null !== (yU = UU.manifest.domSegments) && void 0 !== yU ? yU : [] : "creatorGrants" === oU ? UU.creatorGrants : UU.manifest[oU]
+           UU === aU && (null === (uU = NU) || void 0 === uU || uU.tapped())
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L714-L781` → after: `L1672-L1704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR1672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L1672-L1704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/308.js#L1672-L1704) · [Before (L714-L781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/308.js#L714-L781)

```diff
-         mU = (UU, oU, yU) => yU + (UU.length > 0 ? 1 : "domSegments" === oU.list ? VU : 0);
-       for (const RU of oU) {
-         const UU = (0, qU.f)(JSON.stringify(RU.value));
-         let oU = pU(hU.request, RU.list);
-         hU.items.length > 0 && (PU + mU(oU, RU, UU) > yU || oU.length >= DU) && (TU.push(hU), hU = {
-           request: ZU(),
-           items: []
-         }, PU = nU, oU = pU(hU.request, RU.list)), PU += mU(oU, RU, UU), "domSegments" === RU.list && (hU.request.manifest.domSegments = oU), oU.push(RU.value), hU.items.push(RU)
-       }
-       return TU.push(hU), TU
-     }
- 
-     function MU(UU) {
-       let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : RU;
-       return kU(UU, function(UU) {
-         var oU;
- ... (52 more removed lines; see GitHub link above)
+         onReceivedMessageFromServer: (UU, uU) => {
+           switch (UU) {
+             case "fortsRound":
+               gU.receiveRound(uU);
+               break;
+             case "fortsSelf":
+               gU.receiveSelf(uU);
+               break;
+             case "fortsToast":
+               gU.receiveToast(uU);
+               break;
+             case "fortsHit": {
+               var FU, tU;
+               const UU = uU;
+               null === (FU = NU) || void 0 === FU || FU.hit(UU), null === (tU = AU) || void 0 === tU || tU.add(UU[4], [UU[5], UU[6], UU[7]], UU[1]);
+               break
+ ... (17 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/309.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/preprod.bloxd.io/chunks/js/309.js` (76 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd)

#### 1. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/309.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/309.js#L4)

```diff
-   42928: (UU, oU, yU) => {
+   43316: (UU, uU, FU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/309.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/309.js#L6-L7)

```diff
-       b: () => KZ,
-       d: () => XP
+       e: () => dU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L9-L131` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/309.js#L8-L9) · [Before (L9-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/309.js#L9-L131)

```diff
-     const qU = "0.9.4",
-       RU = {
-         DEBUG: !1,
-         LIB_VERSION: "1.438.7",
-         LIB_NAME: "web",
-         JS_SDK_VERSION: qU
-       };
-     var DU = RU;
-     const VU = "$early_access_features",
-       kU = "$active_feature_flags",
-       MU = "$feature_flag_details",
-       ZU = "$feature_flag_errors",
-       nU = "$feature_flag_evaluated_at",
-       TU = "$feature_flag_request_id",
-       hU = "$minimal_flag_called_events",
-       PU = "$enabled_feature_flags",
- ... (107 more removed lines; see GitHub link above)
+     var tU = FU(6238);
+     const aU = ["recordings", "videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail"];
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L133-L134` → after: `L11-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L11-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/309.js#L11-L18) · [Before (L133-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/309.js#L133-L134)

```diff
-     function py(UU, oU) {
-       return -1 !== UU.indexOf(oU)
+     function gU(UU) {
+       return new Promise(((uU, FU) => {
+         UU.onsuccess = () => {
+           uU(UU.result)
+         }, UU.onerror = () => {
+           FU(UU.error)
+         }
+       }))
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L144-L159` → after: `L22-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L22-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/309.js#L22-L29) · [Before (L144-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/309.js#L144-L159)

```diff
-       var oU;
-       const yU = [];
-       return null !== (oU = JSON.stringify(UU, (function(UU, oU) {
-         if ("bigint" == typeof oU) return oU.toString();
-         if ("function" != typeof oU && "symbol" != typeof oU) {
-           if (oU instanceof Error) return {
-             name: oU.name,
-             message: oU.message,
-             stack: oU.stack
-           };
-           if (oU && "object" == typeof oU) {
-             for (; yU.length > 0 && yU[yU.length - 1] !== this;) yU.pop();
-             if (yU.includes(oU)) return "[Circular]";
-             yU.push(oU)
-           }
-           return oU
+       return new Promise(((uU, FU) => {
+         UU.oncomplete = () => {
+           uU()
+         }, UU.onerror = () => {
+           FU(UU.error)
+         }, UU.onabort = () => {
+           var uU;
+           FU(null !== (uU = UU.error) && void 0 !== uU ? uU : new Error("IndexedDB transaction aborted"))
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L161` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/309.js#L31) · [Before (L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/309.js#L161)

```diff
-       }))) && void 0 !== oU ? oU : "null"
+       }))
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L191` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/309.js#L35) · [Before (L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/309.js#L191)

```diff
-       return null === UU || "object" != typeof UU
+       return IDBKeyRange.bound([UU], [UU, []])
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L195` → after: `L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/309.js#L39) · [Before (L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/309.js#L195)

```diff
-       return {}.toString.call(UU) === `[object ${oU}]`
+       return IDBKeyRange.bound([UU, uU], [UU, uU, []])
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L197-L207` → after: `L41-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L41-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/309.js#L41-L43) · [Before (L197-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/309.js#L197-L207)

```diff
- 
-     function ty(UU) {
-       switch ({}.toString.call(UU)) {
-         case "[object Error]":
-         case "[object Exception]":
-         case "[object DOMException]":
-         case "[object DOMError]":
-         case "[object WebAssembly.Exception]":
-           return !0;
-         default:
-           return Ly(UU, Error)
+     class dU {
+       constructor() {
+         this.db = null, this.opening = null, this.failed = !1, this.tailRecordings = new Set
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L209-L219` → after: `L45-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L45-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/309.js#L45-L46) · [Before (L209-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/309.js#L209-L219)

```diff
-     }
- 
-     function gy(UU) {
-       return "u" > typeof Event && Ly(UU, Event)
-     }
- 
-     function Ly(UU, oU) {
-       try {
-         return UU instanceof oU
-       } catch (UU) {
-         return !1
+       get working() {
+         return !this.failed
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L221-L231` → after: `L48-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L48-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/309.js#L48-L53) · [Before (L221-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/309.js#L221-L231)

```diff
-     }
-     const Iy = [!0, "true", 1, "1", "yes"],
-       By = UU => py(Iy, UU),
-       jy = [!1, "false", 0, "0", "no"];
- 
-     function Sy(UU, oU, yU, qU, RU, DU, VU) {
-       try {
-         var kU = UU[DU](VU),
-           MU = kU.value
-       } catch (UU) {
-         return void yU(UU)
+       static get supported() {
+         try {
+           return "undefined" !== typeof indexedDB
+         } catch {
+           return !1
+         }
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L233-L248` → after: `L55-L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L55-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/309.js#L55-L83) · [Before (L233-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/309.js#L233-L248)

```diff
-       kU.done ? oU(MU) : Promise.resolve(MU).then(qU, RU)
-     }
- 
-     function dy(UU) {
-       return function() {
-         var oU = this,
-           yU = arguments;
-         return new Promise((function(qU, RU) {
-           var DU = UU.apply(oU, yU);
- 
-           function VU(UU) {
-             Sy(DU, qU, RU, VU, kU, "next", UU)
-           }
- 
-           function kU(UU) {
-             Sy(DU, qU, RU, VU, kU, "throw", UU)
+       putRecording(UU) {
+         this.write(["recordings"], (uU => {
+           uU.objectStore("recordings").put(UU)
+         }))
+       }
+       putVideoSequence(UU, uU, FU) {
+         this.write(["recordings", "videoSequences"], (tU => {
+           tU.objectStore("recordings").put(UU), tU.objectStore("videoSequences").put({
+             recordingId: UU.recordingId,
+             segmentId: uU,
+             sequence: FU
+           })
+         }))
+       }
+       appendVideo(UU, uU) {
+         this.write(["videoHeaders", "videoChunks"], (FU => {
+ ... (13 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L253-L279` → after: `L87-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L87-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/309.js#L87-L95) · [Before (L253-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/309.js#L253-L279)

```diff
-     }
-     const uy = ["amazonbot", "amazonproductbot", "app.hypefactors.com", "applebot", "archive.org_bot", "awariobot", "backlinksextendedbot", "baiduspider", "bingbot", "bingpreview", "chrome-lighthouse", "dataforseobot", "deepscan", "duckduckbot", "facebookexternal", "facebookcatal … [truncated]
-       Xy = new Map,
-       Ey = function(UU) {
-         let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
-         if (!UU) return !1;
-         const yU = function(UU, oU) {
-             let yU = "";
-             for (let qU = 0; oU.length > qU; qU++) {
-               const UU = oU[qU];
-               yU += UU.length + ":" + UU
-             }
-             return UU.length + ":" + UU + "|" + oU.length + ":" + yU
-           }(UU, oU),
-           qU = Xy.get(yU);
-         if (void 0 !== qU) return qU;
- ... (11 more removed lines; see GitHub link above)
+       removeVideoChunks(UU, uU) {
+         this.write(["videoChunks"], (FU => {
+           FU.objectStore("videoChunks").delete(NU(UU, uU))
+         }))
+       }
+       removeVideo(UU, uU) {
+         this.write(["videoHeaders", "videoChunks", "videoSequences", "videoProgress"], (FU => {
+           FU.objectStore("videoHeaders").delete([UU, uU]), FU.objectStore("videoChunks").delete(NU(UU, uU)), FU.objectStore("videoSequences").delete([UU, uU]), FU.objectStore("videoProgress").delete([UU, uU])
+         }))
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L281-L283` → after: `L97-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L97-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/309.js#L97-L100) · [Before (L281-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/309.js#L281-L283)

```diff
-       _applyRefill(UU, oU) {
-         const yU = Math.floor((oU - UU.lastAccess) / this._refillInterval);
-         yU > 0 && (UU.tokens = Math.min(UU.tokens + yU * this._refillRate, this._bucketSize), UU.lastAccess = UU.lastAccess + yU * this._refillInterval)
+       putTelemetry(UU) {
+         this.write(["telemetry"], (uU => {
+           uU.objectStore("telemetry").put(UU)
+         }))
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L285-L293` → after: `L102-L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L102-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/309.js#L102-L124) · [Before (L285-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/309.js#L285-L293)

```diff
-       consumeRateLimit(UU) {
-         var oU;
-         const yU = Date.now(),
-           qU = String(UU);
-         let RU = this._buckets[qU];
-         return RU ? this._applyRefill(RU, yU) : (RU = {
-           tokens: this._bucketSize,
-           lastAccess: yU
-         }, this._buckets[qU] = RU), 0 === RU.tokens || (RU.tokens--, 0 === RU.tokens && (null === (oU = this._onBucketRateLimited) || void 0 === oU || oU.call(this, UU)), 0 === RU.tokens)
+       removeTelemetry(UU, uU) {
+         this.write(["telemetry"], (FU => {
+           FU.objectStore("telemetry").delete([UU, uU])
+         }))
+       }
+       putDom(UU) {
+         this.write(["dom"], (uU => {
+           uU.objectStore("dom").put(UU)
+         }))
+       }
+       queueDom(UU, uU, FU) {
+         this.write(["recordings", "dom", "domTail"], (tU => {
+           tU.objectStore("recordings").put(UU), tU.objectStore("dom").put(uU), tU.objectStore("domTail").delete(NU(uU.recordingId, FU))
+         }), (tU => {
+           console.warn(`Session replay couldn't journal page recording chunk ${uU.sequence}; a closing tab may lose it.`, tU), this.write(["recordings", "domTail"], (tU => {
+             tU.objectStore("recordings").put(UU), tU.objectStore("domTail").delete(NU(uU.recordingId, FU))
+ ... (7 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L295-L296` → after: `L126-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L126-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/309.js#L126-L138) · [Before (L295-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/309.js#L295-L296)

```diff
-       stop() {
-         this._buckets = {}
+       removeDomTail(UU, uU) {
+         this.write(["domTail"], (FU => {
+           FU.objectStore("domTail").delete(NU(UU, uU))
+         }))
+       }
+       removeDom(UU, uU) {
+         this.write(["dom"], (FU => {
+           FU.objectStore("dom").delete([UU, uU])
+         }))
+       }
+       async listRecordings() {
+         const UU = await this.open();
+         return await gU(UU.transaction("recordings", "readonly").objectStore("recordings").getAll())
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L298-L404` → after: `L140-L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L140-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/309.js#L140-L158) · [Before (L298-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/309.js#L298-L404)

```diff
-     };
-     const iy = "Mobile",
-       fy = "Android",
-       Uq = "Tablet",
-       oq = "Android Tablet",
-       yq = "iPad",
-       qq = "Apple Watch",
-       Rq = "Safari",
-       Dq = "BlackBerry",
-       Vq = "Samsung Internet",
-       kq = "Chrome",
-       Mq = "Chrome iOS",
-       Zq = "Internet Explorer",
-       nq = "Internet Explorer Mobile",
-       Tq = "Opera",
-       hq = "Microsoft Edge",
- ... (91 more removed lines; see GitHub link above)
+       async read(UU) {
+         const uU = (await this.open()).transaction(["videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail"], "readonly"),
+           FU = nU(UU.recordingId),
+           tU = UU => gU(uU.objectStore(UU).getAll(FU)),
+           [aU, pU, NU, dU, AU, oU, WU] = await Promise.all([tU("videoHeaders"), tU("videoChunks"), tU("videoSequences"), tU("videoProgress"), tU("telemetry"), tU("dom"), tU("domTail")]);
+         return {
+           recording: UU,
+           telemetry: AU,
+           dom: oU,
+           domTails: WU,
+           video: aU.map((UU => {
+             var uU, FU, tU;
+             return {
+               header: UU,
+               sequence: null !== (uU = null === (FU = NU.find((uU => uU.segmentId === UU.segmentId))) || void 0 === FU ? void 0 : FU.sequence) && void 0 !== uU ? uU : null,
+               progress: null !== (tU = dU.find((uU => uU.segmentId === UU.segmentId))) && void 0 !== tU ? tU : null,
+ ... (3 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L406-L419` → after: `L160-L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L160-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/309.js#L160-L190) · [Before (L406-L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/309.js#L406-L419)

```diff
-         return null
-       },
-       cq = [
-         [new RegExp("Xbox; Xbox (.*?)[);]", "i"), UU => [wq, UU && UU[1] || ""]],
-         [new RegExp(mq, "i"), [mq, ""]],
-         [new RegExp(Cq, "i"), [Cq, ""]],
-         [dq, [Dq, ""]],
-         [new RegExp(eq, "i"), (UU, oU) => {
-           if (/Phone/.test(oU) || /WPDesktop/.test(oU)) return [lq, ""];
-           if (new RegExp(iy).test(oU) && !/IEMobile\b/.test(oU)) return ["Windows Mobile", ""];
-           const yU = /Windows NT ([0-9.]+)/i.exec(oU);
-           if (yU && yU[1]) {
-             let UU = uq[yU[1]] || "";
-             return /arm/i.test(oU) && (UU = "RT"), [eq, UU]
+       }
+       async deleteRecording(UU) {
+         const uU = (await this.open()).transaction([...aU], "readwrite");
+         uU.objectStore("recordings").delete(UU);
+         for (const FU of aU.slice(1)) uU.objectStore(FU).delete(nU(UU));
+         await pU(uU)
+       }
+       async forgetSent(UU, uU) {
+         const FU = (await this.open()).transaction([...aU], "readwrite"),
+           {
+             recordingId: tU
+           } = UU;
+         FU.objectStore("recordings").put(UU);
+         for (const aU of uU.videoSegmentIds) FU.objectStore("videoHeaders").delete([tU, aU]), FU.objectStore("videoChunks").delete(NU(tU, aU)), FU.objectStore("videoSequences").delete([tU, aU]), FU.objectStore("videoProgress").delete([tU, aU]);
+         for (const aU of uU.telemetrySequences) FU.objectStore("telemetry").delete([tU, aU]);
+         for (const aU of uU.domSequences) FU.objectStore("dom").delete([tU, aU]);
+ ... (15 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L421-L483` → after: `L192-L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L192-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/309.js#L192-L210) · [Before (L421-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/309.js#L421-L483)

```diff
-           return [eq, ""]
-         }],
-         [/((iPhone|iPad|iPod).*?OS (\d+)_(\d+)_?(\d+)?|iPhone)/, UU => UU && UU[3] ? ["iOS", [UU[3], UU[4], UU[5] || "0"].join(".")] : ["iOS", ""]],
-         [/(watch.*\/(\d+\.\d+\.\d+)|watch os,(\d+\.\d+),)/i, UU => {
-           let oU = "";
-           return UU && UU.length >= 3 && (oU = Oy(UU[2]) ? UU[3] : UU[2]), ["watchOS", oU]
-         }],
-         [new RegExp("(Android (\\d+)\\.(\\d+)\\.?(\\d+)?|Android)", "i"), UU => UU && UU[2] ? [fy, [UU[2], UU[3], UU[4] || "0"].join(".")] : [fy, ""]],
-         [/Mac OS X (\d+)[_.](\d+)[_.]?(\d+)?/i, UU => {
-           const oU = ["Mac OS X", ""];
-           return UU && UU[1] && (oU[1] = [UU[1], UU[2], UU[3] || "0"].join(".")), oU
-         }],
-         [/Mac/i, ["Mac OS X", ""]],
-         [/CrOS/, ["Chrome OS", ""]],
-         [/Linux|debian/i, ["Linux", ""]]
-       ],
- ... (47 more removed lines; see GitHub link above)
+         };
+         null === this.db ? this.open().then(tU, (UU => {
+           this.fail(UU)
+         })) : tU(this.db)
+       }
+       fail(UU) {
+         this.failed || (this.failed = !0, console.warn("Session replay can't keep its upload journal; what a closing tab leaves unsent will be lost.", UU), this.dropTails())
+       }
+       dropTails() {
+         if (null === this.db || 0 === this.tailRecordings.size) return;
+         const UU = UU => {
+           console.warn("Session replay couldn't drop its page recording tails from its upload journal.", UU)
+         };
+         try {
+           const uU = this.db.transaction(["domTail"], "readwrite");
+           for (const UU of this.tailRecordings) uU.objectStore("domTail").delete(nU(UU));
+ ... (3 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L486` → after: `L213-L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L213-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/309.js#L213-L248) · [Before (L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/309.js#L486)

```diff
-       return oU
+       open() {
+         return this.opening ??= new Promise(((UU, uU) => {
+           const FU = indexedDB.open(tU.k, 4);
+           FU.onupgradeneeded = UU => {
+             const uU = FU.result;
+             UU.oldVersion < 1 && (uU.createObjectStore("recordings", {
+               keyPath: "recordingId"
+             }), uU.createObjectStore("videoHeaders", {
+               keyPath: ["recordingId", "segmentId"]
+             }), uU.createObjectStore("videoChunks", {
+               keyPath: ["recordingId", "segmentId", "index"]
+             }), uU.createObjectStore("videoSequences", {
+               keyPath: ["recordingId", "segmentId"]
+             }), uU.createObjectStore("telemetry", {
+               keyPath: ["recordingId", "sequence"]
+             })), UU.oldVersion < 2 && uU.createObjectStore("videoProgress", {
+ ... (20 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L490-L495` → after: `L261-L268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L261-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/309.js#L261-L268) · [Before (L490-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/309.js#L490-L495)

```diff
-       if (!oU) return UU;
-       let yU = [];
-       try {
-         yU = Object.keys(oU)
-       } catch (UU) {
-         yU = []
+       return new Blob([aU.encode(`${JSON.stringify(UU)}\n`), uU], {
+         type: "text/plain"
+       })
+     }
+     class pU {
+       constructor(UU, uU) {
+         let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
+         this.token = UU, this.relay = uU, this.nowMs = FU, this.refused = !1, this.skipUntilMs = 0
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L497` → after: `L270-L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L270-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/309.js#L270-L284) · [Before (L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/309.js#L497)

```diff
-       for (const qU of yU) {
+       async send(UU, uU, FU, aU, pU) {
+         if (this.goesDirect(uU, FU)) return null;
+         const nU = gU({
+             token: this.token,
+             contentType: FU,
+             target: UU
+           }, uU),
+           NU = {
+             method: "POST",
+             headers: {
+               "Content-Type": "text/plain"
+             },
+             body: nU,
+             signal: aU
+           };
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L500` → after: `L287-L289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L287-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/309.js#L287-L289) · [Before (L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/309.js#L500)

```diff
-           yU = oU[qU]
+           const UU = uU.byteLength <= tU.b ? await tU.d.fetch(this.relay.url, NU, nU.size, FU) : await fetch(this.relay.url, NU);
+           if (!UU.ok) throw new Error(`HTTP ${UU.status}`);
+           if (dU = await UU.json(), "refused" !== dU.outcome && ("forwarded" !== dU.outcome || !Number.isInteger(dU.status))) throw new Error(`Unexpected relay answer ${JSON.stringify(dU)}`)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L502` → after: `L291-L292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L291-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/309.js#L291-L292) · [Before (L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/309.js#L502)

```diff
-           yU = RR
+           if (!0 === (null === pU || void 0 === pU ? void 0 : pU.aborted)) throw AU;
+           return console.warn("Session replay couldn't relay an upload through the part joiner; uploading straight to storage.", AU), this.skipUntilMs = this.nowMs() + 12e4, null
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L504-L533` → after: `L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/309.js#L294) · [Before (L504-L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/309.js#L504-L533)

```diff
-         Object.defineProperty(UU, qU, {
-           value: yU,
-           enumerable: !0,
-           writable: !0,
-           configurable: !0
-         })
-       }
-       return UU
-     }
-     Date, Date;
-     const kR = 3e5;
-     var MR = class {
-       record(UU) {
-         if ("too-large" === UU.kind) return;
-         if ("retry-later" !== UU.kind) return void this.reset();
-         if (!UU.retryAfterMs) return;
- ... (14 more removed lines; see GitHub link above)
+         return "refused" === dU.outcome ? (console.info(`Session replay's part joiner refused to relay (${dU.reason}); uploading straight to storage.`), this.refused = !0, null) : dU.status
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L535-L536` → after: `L296-L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L296-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/309.js#L296-L303) · [Before (L535-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/309.js#L535-L536)

```diff
-       reset() {
-         this._until = 0, this._installedAt = 0
+       beacon(UU, uU, FU, tU) {
+         if (this.goesDirect(uU, FU)) return null;
+         const aU = gU({
+           token: this.token,
+           contentType: FU,
+           target: UU
+         }, uU);
+         return tU.sendUploadBeacon(this.relay.url, aU, aU.size)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L538-L539` → after: `L305-L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L305-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/309.js#L305-L306) · [Before (L538-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/309.js#L538-L539)

```diff
-       constructor() {
-         this._until = 0, this._installedAt = 0
+       goesDirect(UU, uU) {
+         return this.refused || this.nowMs() < this.skipUntilMs || UU.byteLength > this.relay.maxBytes || "video/mp4" === uU
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L563` → after: `L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/309.js#L311) · [Before (L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/309.js#L563)

```diff
-       return UU ? UU.split("#")[0] : UU
+       return void 0 === (null === UU || void 0 === UU ? void 0 : UU.relay) ? null : new pU(UU.token, UU.relay)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L565-L570` → after: `L313-L319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L313-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/309.js#L313-L319) · [Before (L565-L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/309.js#L565-L570)

```diff
- 
-     function PR(UU) {
-       try {
-         return UU()
-       } catch (UU) {
-         return
+     class NU {
+       constructor() {
+         this.relays = new Map
+       }
+       for (UU) {
+         let uU = this.relays.get(UU.recordingId);
+         return void 0 === uU && (uU = nU(UU.partJoiner), this.relays.set(UU.recordingId, uU)), uU
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L573-L600` → after: `L322-L332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L322-L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/309.js#L322-L332) · [Before (L573-L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/309.js#L573-L600)

```diff
- 
-     function pR(UU, oU) {
-       const yU = setTimeout(UU, oU);
-       return null != yU && yU.unref && (null == yU || yU.unref()), yU
-     }
- 
-     function mR(UU, oU, yU) {
-       return CR.apply(this, arguments)
-     }
- 
-     function CR() {
-       return (CR = dy((function*(UU, oU, yU) {
-         let qU;
-         try {
-           return yield Promise.race([UU, new Promise(((UU, RU) => {
-             qU = pR((() => {
- ... (12 more removed lines; see GitHub link above)
+   },
+   43303: (UU, uU, FU) => {
+     FU.d(uU, {
+       e: () => xU,
+       i: () => KU,
+       j: () => NU
+     });
+     var tU = FU(43277),
+       aU = FU(1448),
+       gU = FU(43301);
+     const pU = 1024;
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L603-L607` → after: `L335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/309.js#L335) · [Before (L603-L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/309.js#L603-L607)

```diff
-       return wR = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
-         return typeof UU
-       } : function(UU) {
-         return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
-       }, wR(UU)
+       return 6e4 + Math.ceil(UU / 16384 * 1e3)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L611-L637` → after: `L339-L346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L339-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/309.js#L339-L346) · [Before (L611-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/309.js#L611-L637)

```diff
-       return (oU = function(UU) {
-         var oU = function(UU) {
-           if ("object" != wR(UU) || !UU) return UU;
-           var oU = UU[Symbol.toPrimitive];
-           if (void 0 !== oU) {
-             var yU = oU.call(UU, "string");
-             if ("object" != wR(yU)) return yU;
-             throw new TypeError("@@toPrimitive must return a primitive value.")
-           }
-           return String(UU)
-         }(UU);
-         return "symbol" == wR(oU) ? oU : oU + ""
-       }(oU)) in UU ? Object.defineProperty(UU, oU, {
-         value: yU,
-         enumerable: !0,
-         configurable: !0,
- ... (11 more removed lines; see GitHub link above)
+       const aU = new FormData;
+       let gU = uU.byteLength + pU;
+       for (const [pU, nU] of Object.entries(UU.fields)) aU.append(pU, nU), gU += (0, tU.f)(pU) + (0, tU.f)(nU);
+       return aU.append("file", new Blob([uU], {
+         type: FU
+       })), {
+         form: aU,
+         byteLength: gU
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L642-L651` → after: `L350-L351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L350-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/309.js#L350-L351) · [Before (L642-L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/309.js#L642-L651)

```diff
-     function eR(UU) {
-       for (var oU = 1; arguments.length > oU; oU++) {
-         var yU = null != arguments[oU] ? arguments[oU] : {};
-         oU % 2 ? FR(Object(yU), !0).forEach((function(oU) {
-           KR(UU, oU, yU[oU])
-         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(yU)) : FR(Object(yU)).forEach((function(oU) {
-           Object.defineProperty(UU, oU, Object.getOwnPropertyDescriptor(yU, oU))
-         }))
-       }
-       return UU
+     function dU(UU, uU, FU) {
+       return new gU.c(`Segment ${UU} failed with ${uU}${null===FU?"":` (${FU})`}`, uU, FU)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L656-L684` → after: `L355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/309.js#L355) · [Before (L656-L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/309.js#L656-L684)

```diff
-       var oU;
-       const yU = globalThis._posthogChunkIds,
-         qU = globalThis._debugIds;
-       if (!yU && !qU) return;
-       const RU = yU ? Object.keys(yU) : [],
-         DU = qU ? Object.keys(qU) : [];
-       if (aR && JR(yU, RU, sR) && JR(qU, DU, rR)) return aR;
-       sR = yU ? eR({}, yU) : void 0, rR = qU ? eR({}, qU) : void 0, aR = {}, null !== (oU = lR) && void 0 !== oU || (lR = {});
-       const VU = (oU, yU) => {
-         for (const RU of oU) {
-           const oU = yU[RU];
-           if (!oU) continue;
-           const DU = null == lR ? void 0 : lR[RU];
-           if (DU) {
-             aR[DU] = oU;
-             continue
- ... (13 more removed lines; see GitHub link above)
+       if (UU < 200 || UU > 299) throw dU("POST", UU, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L687-L688` → after: `L358-L359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L358-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/309.js#L358-L359) · [Before (L687-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/309.js#L687-L688)

```diff
-     function JR(UU, oU, yU) {
-       return UU && yU ? oU.length === Object.keys(yU).length && oU.every((oU => UU[oU] === yU[oU])) : UU === yU
+     function oU(UU, uU) {
+       if ((UU < 200 || UU > 299) && (!uU || 412 !== UU)) throw dU("PUT", UU, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L690-L693` → after: `L361-L368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L361-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/309.js#L361-L368) · [Before (L690-L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/309.js#L690-L693)

```diff
-     var GR = class {
-       constructor(UU, oU) {
-         let yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
-         this.coercers = UU, this.stackParser = oU, this.modifiers = yU
+     async function WU(UU) {
+       var uU, FU;
+       if (UU.ok) return null;
+       let tU;
+       try {
+         tU = await UU.text()
+       } catch (aU) {
+         return console.warn("Session replay couldn't read storage's error answer", aU), null
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L695` → after: `L370-L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L370-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/309.js#L370-L374) · [Before (L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/309.js#L695)

```diff
-       buildFromUnknown(UU) {
+       return null !== (uU = null === (FU = /<Code>([^<]+)<\/Code>/.exec(tU)) || void 0 === FU ? void 0 : FU[1]) && void 0 !== uU ? uU : null
+     }
+     class KU {
+       constructor(UU) {
+         var uU;
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L697-L707` → after: `L376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/309.js#L376) · [Before (L697-L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/309.js#L697-L707)

```diff
-         const yU = oU && oU.mechanism || {
-             handled: !0,
-             type: "generic"
-           },
-           qU = this.buildCoercingContext(yU, oU, 0).apply(UU),
-           RU = this.buildParsingContext(oU),
-           DU = this.parseStacktrace(qU, RU);
-         return {
-           $exception_list: this.convertToExceptionList(DU, yU),
-           $exception_level: "error"
-         }
+         this.segmentUploadUrl = UU, this.deadline = void 0, this.relay = void 0, this.deadline = FU.deadline, this.relay = null !== (uU = FU.relay) && void 0 !== uU ? uU : null
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L709-L714` → after: `L378-L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L378-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/309.js#L378-L379) · [Before (L709-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/309.js#L709-L714)

```diff
-       modifyFrames(UU) {
-         var oU = this;
-         return dy((function*() {
-           for (const yU of UU) yU.stacktrace && yU.stacktrace.frames && ly(yU.stacktrace.frames) && (yU.stacktrace.frames = yield oU.applyModifiers(yU.stacktrace.frames));
-           return UU
-         }))()
+       requestPutUrl(UU) {
+         return this.presign(UU)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L716-L723` → after: `L381-L382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L381-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/309.js#L381-L382) · [Before (L716-L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/309.js#L716-L723)

```diff
-       coerceFallback(UU) {
-         var oU;
-         return {
-           type: "Error",
-           value: "Unknown error",
-           stack: null === (oU = UU.syntheticException) || void 0 === oU ? void 0 : oU.stack,
-           synthetic: !0
-         }
+       requestPostTargets(UU) {
+         return this.presign(UU)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L725-L735` → after: `L384-L415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L384-L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/309.js#L384-L415) · [Before (L725-L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/309.js#L725-L735)

```diff
-       parseStacktrace(UU, oU) {
-         var yU;
-         let qU, RU;
-         if (null != UU.cause && (qU = this.parseStacktrace(UU.cause, oU)), "" != UU.stack && null != UU.stack) try {
-           RU = this.applyChunkIds(this.stackParser(UU.stack, UU.synthetic ? oU.skipFirstLines : 0), oU.chunkIdMap)
-         } catch (UU) {}
-         return eR(eR({}, UU), {}, {
-           cause: qU,
-           stack: RU,
-           errors: null === (yU = UU.errors) || void 0 === yU ? void 0 : yU.map((UU => this.parseStacktrace(UU, oU)))
-         })
+       async presign(UU) {
+         const uU = await fetch(this.segmentUploadUrl, {
+           method: "POST",
+           headers: {
+             "Content-Type": "application/json"
+           },
+           body: JSON.stringify(UU),
+           signal: this.signal(6e4)
+         });
+         if (!uU.ok) throw new gU.c(`Segment presign failed with ${uU.status}`, uU.status);
+         return await uU.json()
+       }
+       async put(UU, uU, FU, aU) {
+         const gU = await this.sendThroughRelay({
+           method: "PUT",
+           url: UU,
+ ... (16 more added lines; see GitHub link above)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L737-L738` → after: `L417-L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L417-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/309.js#L417-L432) · [Before (L737-L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/309.js#L737-L738)

```diff
-       applyChunkIds(UU, oU) {
-         return UU.map((UU => (UU.filename && oU && (UU.chunk_id = oU[UU.filename]), UU)))
+       async post(UU, uU, FU) {
+         const aU = await this.sendThroughRelay({
+           method: "POST",
+           url: UU.url,
+           fields: UU.fields
+         }, uU, FU);
+         if (null !== aU) return void AU(aU);
+         const {
+           form: gU,
+           byteLength: pU
+         } = NU(UU, uU, FU), dU = {
+           method: "POST",
+           body: gU,
+           signal: this.signal(nU(pU))
+         }, oU = pU <= tU.b ? await tU.d.fetch(UU.url, dU, pU, FU) : await fetch(UU.url, dU);
+         AU(oU.status, await WU(oU))
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L740-L743` → after: `L434-L435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L434-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/309.js#L434-L435) · [Before (L740-L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/309.js#L740-L743)

```diff
-       applyCoercers(UU, oU) {
-         for (const yU of this.coercers)
-           if (yU.match(UU)) return yU.coerce(UU, oU);
-         return this.coerceFallback(oU)
+       async sendThroughRelay(UU, uU, FU) {
+         return null === this.relay ? null : await this.relay.send(UU, uU, FU, this.signal(nU(uU.byteLength)), this.deadline)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L745-L751` → after: `L437-L439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L437-L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/309.js#L437-L439) · [Before (L745-L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/309.js#L745-L751)

```diff
-       applyModifiers(UU) {
-         var oU = this;
-         return dy((function*() {
-           let yU = UU;
-           for (const UU of oU.modifiers) yU = yield UU(yU);
-           return yU
-         }))()
+       signal(UU) {
+         const uU = (0, aU.t)(UU);
+         return void 0 === this.deadline ? uU : (0, aU.n)([this.deadline, uU])
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L753-L785` → after: `L441-L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L441-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/309.js#L441-L447) · [Before (L753-L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/309.js#L753-L785)

```diff
-       convertToExceptionList(UU, oU) {
-         const yU = [],
-           qU = (UU, RU, DU) => {
-             var VU;
-             const kU = yU.length,
-               MU = void 0 === RU ? eR(eR({
-                 type: "string" == typeof oU.type && oU.type.length > 0 ? oU.type : "generic"
-               }, "boolean" == typeof oU.handled ? {
-                 handled: oU.handled
-               } : void 0 === oU.handled ? {
-                 handled: !0
-               } : {}), {}, {
-                 synthetic: "boolean" == typeof oU.synthetic ? oU.synthetic : UU.synthetic,
-                 exception_id: kU
-               }) : {
-                 type: "chained",
- ... (17 more removed lines; see GitHub link above)
+     }
+     class xU {
+       async requestPutUrl(UU) {
+         return {
+           uploadUrl: "",
+           ifNoneMatch: !1
+         }
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L787-L788` → after: `L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/309.js#L449) · [Before (L787-L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/309.js#L787-L788)

```diff
-       buildParsingContext(UU) {
-         var oU;
+       async requestPostTargets(UU) {
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L790-L791` → after: `L451-L457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L451-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/309.js#L451-L457) · [Before (L790-L791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/309.js#L790-L791)

```diff
-           chunkIdMap: OR(this.stackParser),
-           skipFirstLines: null !== (oU = UU.skipFirstLines) && void 0 !== oU ? oU : 1
+           targets: Array.from({
+             length: UU.parts.count
+           }, (() => ({
+             url: "",
+             fields: {}
+           }))),
+           expiresInSecs: 900
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L794-L808` → after: `L460-L461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L460-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/309.js#L460-L461) · [Before (L794-L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/309.js#L794-L808)

```diff
-       getAggregateErrors(UU) {
-         try {
-           if (ty(UU)) {
-             let yU = Object.getPrototypeOf(UU);
-             for (let qU = 0; yU && 100 > qU; qU++) {
-               var oU;
-               const qU = null === (oU = Object.getOwnPropertyDescriptor(yU, "constructor")) || void 0 === oU ? void 0 : oU.value;
-               if ("function" == typeof qU && "AggregateError" === qU.name) {
-                 const oU = UU.errors;
-                 return ly(oU) ? oU : void 0
-               }
-               yU = Object.getPrototypeOf(yU)
-             }
-           }
-         } catch (UU) {}
+       put() {
+         return Promise.resolve()
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L810-L885` → after: `L463-L464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L463-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/309.js#L463-L464) · [Before (L810-L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/309.js#L810-L885)

```diff
-       buildCoercingContext(UU, oU) {
-         var yU = this;
-         let qU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
-           RU = 0,
-           DU = 0,
-           VU = !1;
-         const kU = new Set,
-           MU = [],
-           ZU = {},
-           nU = function(UU, oU) {
-             let qU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-             const nU = TU(oU, qU),
-               hU = nU.apply;
-             if (nU.apply = oU => {
-                 MU.push(UU);
-                 try {
- ... (60 more removed lines; see GitHub link above)
+       post() {
+         return Promise.resolve()
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L897-L904` → after: `L475-L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L475-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/309.js#L475-L476) · [Before (L897-L904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/309.js#L897-L904)

```diff
-     function HR(UU, oU, yU, qU, RU) {
-       const DU = {
-         platform: UU,
-         filename: oU,
-         function: "<anonymous>" === yU ? "?" : yU,
-         in_app: AR(oU)
-       };
-       return Oy(qU) || (DU.lineno = qU), Oy(RU) || (DU.colno = RU), DU
+     function gU() {
+       return aU()('(()=>{var UU={7:(UU,uU,FU)=>{function tU(){return"object"===typeof process&&"object"===typeof process.versions&&"undefined"!==typeof process.versions.node}function aU(UU){return UU instanceof Uint8Array&&(!tU()||!Buffer.isBuffer(UU))}function gU(UU){return UU i … [truncated]
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L906-L927` → after: `L478-L511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L478-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/309.js#L478-L511) · [Before (L906-L927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/309.js#L906-L927)

```diff
-     const bR = (UU, oU) => {
-         const yU = -1 !== UU.indexOf("safari-extension"),
-           qU = -1 !== UU.indexOf("safari-web-extension");
-         return yU || qU ? [-1 !== UU.indexOf("@") ? UU.split("@")[0] : "?", yU ? `safari-extension:${oU}` : `safari-web-extension:${oU}`] : [UU, oU]
-       },
-       xR = /^\s*at (\S+?)(?::(\d+))(?::(\d+))\s*$/i,
-       NR = /^\s*at (?:(.+?\)(?: \[.+\])?|.*?) ?\((?:address at )?)?(?:async )?((?:<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
-       zR = /\((\S*)(?::(\d+))(?::(\d+))\)/,
-       vR = (UU, oU) => {
-         const yU = xR.exec(UU);
-         if (yU) {
-           const [, UU, qU, RU] = yU;
-           return HR(oU, UU, "?", +qU, +RU)
-         }
-         const qU = NR.exec(UU);
-         if (qU) {
- ... (6 more removed lines; see GitHub link above)
+     class pU {
+       constructor() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1e4;
+         this.quietMs = UU, this.worker = null, this.failure = null, this.nextId = 0, this.waiting = new Map, this.watchdog = null, this.rearmed = !1
+       }
+       pack(UU) {
+         return new Promise(((uU, FU) => {
+           var tU;
+           const aU = null !== (tU = this.worker) && void 0 !== tU ? tU : this.start();
+           if (null === aU) return void FU(this.failure);
+           const gU = this.nextId++;
+           this.waiting.set(gU, {
+             resolve: uU,
+             reject: FU
+           });
+           const pU = {
+ ... (18 more added lines; see GitHub link above)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L929-L937` → after: `L513-L546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L513-L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/309.js#L513-L546) · [Before (L929-L937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/309.js#L929-L937)

```diff
-       },
-       tR = /^\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:[-a-z]+)?:\/.*?|\[native code\]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
-       gR = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
-       LR = (UU, oU) => {
-         const yU = tR.exec(UU);
-         if (yU) {
-           if (yU[3] && yU[3].indexOf(" > eval") > -1) {
-             const UU = gR.exec(yU[3]);
-             UU && (yU[1] = yU[1] || "eval", yU[3] = UU[1], yU[4] = UU[2], yU[5] = "")
+         return this.worker.onmessage = UU => {
+           const {
+             id: uU,
+             bytes: FU,
+             inflatedBytes: tU
+           } = UU.data, aU = this.waiting.get(uU);
+           this.waiting.delete(uU), this.stopWatchdog(), this.waiting.size > 0 && (this.watchdog = this.startWatchdog()), null === aU || void 0 === aU || aU.resolve({
+             bytes: FU,
+             inflatedBytes: tU
+           })
+         }, this.worker.onerror = UU => {
+           this.broke(UU.message || "it didn't load")
+         }, this.worker.onmessageerror = () => {
+           this.broke("a reply couldn't be read")
+         }, this.worker
+       }
+ ... (18 more added lines; see GitHub link above)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L939-L947` → after: `L548-L550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L548-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/309.js#L548-L550) · [Before (L939-L947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/309.js#L939-L947)

```diff
-           let UU = yU[3],
-             qU = yU[1] || "?";
-           return [qU, UU] = bR(qU, UU), HR(oU, UU, qU, yU[4] ? +yU[4] : void 0, yU[5] ? +yU[5] : void 0)
-         }
-       },
-       IR = /\(error: (.*)\)/;
- 
-     function BR(UU, oU) {
-       return UU.filename === oU.filename && UU.function === oU.function && UU.module === oU.module && UU.lineno === oU.lineno && UU.colno === oU.colno
+           of this.waiting.values()) FU(UU);
+         this.waiting.clear()
+       }
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L951-L965` → after: `L560-L563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L560-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/309.js#L560-L563) · [Before (L951-L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/309.js#L951-L965)

```diff
-       for (let oU = 1; 10 >= oU; oU++) {
-         const yU = UU.length - 2 * oU;
-         if (0 > yU) break;
-         let qU = !0;
-         for (let RU = 0; oU > RU; RU++)
-           if (!BR(UU[yU + RU], UU[yU + oU + RU])) {
-             qU = !1;
-             break
-           } if (qU) {
-           for (let qU = 0; oU > qU; qU++) UU[yU + qU] = UU[yU + oU + qU];
-           return UU.length = yU + oU, {
-             start: yU,
-             length: oU
-           }
-         }
+       const uU = (new TextEncoder).encode(UU);
+       return {
+         bytes: (0, tU.e)(uU),
+         inflatedBytes: uU.byteLength
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L969-L978` → after: `L574-L577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L574-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/309.js#L574-L577) · [Before (L969-L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/309.js#L969-L978)

```diff
-     function SR(UU, oU) {
-       const yU = oU.start + oU.length,
-         qU = uR(UU, oU);
-       qU && UU.splice(yU + qU === UU.length ? yU : oU.start, qU)
-     }
- 
-     function dR(UU, oU) {
-       let yU = oU.start;
-       for (; yU > 0 && BR(UU[yU - 1], UU[yU - 1 + oU.length]);) yU--;
-       return oU.start - yU
+     function gU() {
+       const UU = performance.now(),
+         uU = Date.now();
+       return Math.abs(uU - (UU + aU)) > tU && (aU = uU - UU), UU + aU
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L981-L1120` → after: `L587-L590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L587-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/309.js#L587-L590) · [Before (L981-L1120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/309.js#L981-L1120)

```diff
-     function uR(UU, oU) {
-       const yU = oU.start + oU.length;
-       let qU = yU;
-       for (; UU.length > qU && BR(UU[qU], UU[qU - oU.length]);) qU++;
-       return qU - yU
-     }
- 
-     function XR(UU, oU) {
-       const yU = oU[0];
-       let qU = UU.length - (yU ? dR(UU, yU) : 0);
-       for (const RU of oU) qU -= uR(UU, RU);
-       return qU
-     }
- 
-     function ER(UU, oU, yU) {
-       for (let qU = 0; UU.length > qU; qU++) {
- ... (124 more removed lines; see GitHub link above)
+     function gU() {
+       return {
+         segmentUploadUrl: `${aU.clientSideServerUrls.indexUrl}${tU.k}`,
+         manifestUrl: `${aU.clientSideServerUrls.indexUrl}${tU.h}`
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L1124-L1245` → after: `L593-L601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L593-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/309.js#L593-L601) · [Before (L1124-L1245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/309.js#L1124-L1245)

```diff
-     var qD = class {
-         match(UU) {
-           return "object" == typeof UU && null !== UU
-         }
-         coerce(UU, oU) {
-           var yU, qU;
-           const RU = this.getErrorPropertyFromObject(UU);
-           return RU ? oU.apply(RU) : {
-             type: this.getType(UU),
-             value: this.getValue(UU),
-             stack: null !== (yU = this.getStack(UU)) && void 0 !== yU ? yU : null === (qU = oU.syntheticException) || void 0 === qU ? void 0 : qU.stack,
-             level: this.isSeverityLevel(UU.level) ? UU.level : "error",
-             synthetic: !0
-           }
-         }
-         getType(UU) {
- ... (106 more removed lines; see GitHub link above)
+   },
+   43277: (UU, uU, FU) => {
+     FU.d(uU, {
+       b: () => aU,
+       d: () => pU,
+       f: () => gU
+     });
+     var tU = FU(2044);
+     const aU = 32768;
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L1248-L1318` → after: `L604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/309.js#L604) · [Before (L1248-L1318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/309.js#L1248-L1318)

```diff
-       var oU;
-       return UU ? {
-         enabled: null !== (oU = UU.enabled) && void 0 !== oU ? oU : nD.enabled,
-         max_bytes: PD(UU.max_bytes, nD.max_bytes)
-       } : eR({}, nD)
-     }
-     var hD = class {
-       constructor(UU) {
-         this._entries = [], this._totalBytes = 0, this._config = TD(UU)
-       }
-       setConfig(UU) {
-         this._config = TD(UU), this._trimToMaxBytes()
-       }
-       add(UU) {
-         const oU = function(UU) {
-           let oU;
- ... (55 more removed lines; see GitHub link above)
+       return (new TextEncoder).encode(UU).byteLength
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L1320-L1325` → after: `L606-L608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L606-L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/309.js#L606-L608) · [Before (L1320-L1325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/309.js#L1320-L1325)

```diff
-     const pD = UU => {
-       if ("string" != typeof UU) return UU;
-       try {
-         return JSON.parse(UU)
-       } catch (RU) {
-         return UU
+     const pU = new class {
+       constructor() {
+         this.inFlightBytes = 0, this.inFlightLabels = new Map
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L1327-L1375` → after: `L610-L616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L610-L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/309.js#L610-L616) · [Before (L1327-L1375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/309.js#L1327-L1375)

```diff
-     };
- 
-     function mD(UU) {
-       return "string" == typeof UU || UU
-     }
- 
-     function CD(UU) {
-       return "string" == typeof UU ? UU : void 0
-     }
-     const wD = ["$feature_flag", "$feature_flag_response", "$feature_flag_has_experiment", "$feature_flag_id", "$feature_flag_version", "$feature_flag_reason", "$feature_flag_request_id", "$feature_flag_evaluated_at", "$feature_flag_error", "locally_evaluated", "$groups", "$proce … [truncated]
-       KD = "NativeGzipValidationError",
-       FD = UU => UU.length >= 2 && 31 === UU[0] && 139 === UU[1],
-       eD = (UU, oU) => UU === Ty.GZipJS || oU === Ty.GZipJS || "gzip" === oU,
-       lD = UU => !(!UU || "object" != typeof UU) && "NotReadableError" === ("name" in UU ? String(UU.name) : "");
-     let sD;
-     const rD = UU => {
- ... (33 more removed lines; see GitHub link above)
+       async fetch(UU, uU, FU, aU) {
+         if (this.inFlightBytes + FU > 49152) return await fetch(UU, uU);
+         this.inFlightBytes += FU, this.countLabel(aU, 1);
+         const gU = () => {
+           this.inFlightBytes -= FU, this.countLabel(aU, -1)
+         };
+         let pU;
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L1377-L1390` → after: `L618-L621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L618-L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/309.js#L618-L621) · [Before (L1377-L1390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/309.js#L1377-L1390)

```diff
-           const oU = (new TextEncoder).encode(UU),
-             yU = new globalThis.CompressionStream("gzip"),
-             RU = yU.writable.getWriter(),
-             DU = RU.write(oU).then((() => RU.close())).catch((qU = dy((function*(UU) {
-               try {
-                 yield RU.abort(UU)
-               } catch (UU) {}
-               throw UU
-             })), function(UU) {
-               return qU.apply(this, arguments)
-             })),
-             VU = new Response(yU.readable).blob(),
-             [kU] = yield Promise.all([VU, DU]);
-           return yield aD(kU, oU), kU
+           pU = await fetch(UU, {
+             ...uU,
+             keepalive: !0
+           })
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L1392-L1393` → after: `L623-L625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L623-L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/309.js#L623-L625) · [Before (L1392-L1393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/309.js#L1392-L1393)

```diff
-           if (null == yU ? void 0 : yU.rethrow) throw UU;
-           return oU && console.error("Failed to gzip compress data", UU), null
+           var nU;
+           if (gU(), null !== (nU = uU.signal) && void 0 !== nU && nU.aborted || (0, tU.c)()) throw NU;
+           return console.info("Session replay keepalive request failed; retrying without keepalive.", NU), await fetch(UU, uU)
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L1395-L1470` → after: `L627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/309.js#L627) · [Before (L1395-L1470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/309.js#L1395-L1470)

```diff
-         var qU
-       })), JD.apply(this, arguments)
-     }
- 
-     function GD(UU, oU) {
-       if (null == UU) return {};
-       var yU, qU, RU = function(UU, oU) {
-         if (null == UU) return {};
-         var yU = {};
-         for (var qU in UU)
-           if ({}.hasOwnProperty.call(UU, qU)) {
-             if (oU.includes(qU)) continue;
-             yU[qU] = UU[qU]
-           } return yU
-       }(UU, oU);
-       if (Object.getOwnPropertySymbols) {
- ... (60 more removed lines; see GitHub link above)
+         return gU(), pU
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L1472-L1475` → after: `L629-L631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L629-L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/309.js#L629-L631) · [Before (L1472-L1475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/309.js#L1472-L1475)

```diff
-       return {
-         changed: qU,
-         lastFieldSensitive: RU,
-         serialized: yU.toString()
+       isInFlight(UU) {
+         var uU;
+         return (null !== (uU = this.inFlightLabels.get(UU)) && void 0 !== uU ? uU : 0) > 0
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L1477-L1487` → after: `L633-L637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L633-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/309.js#L633-L637) · [Before (L1477-L1487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/309.js#L1477-L1487)

```diff
-     }
- 
-     function DV(UU, oU) {
-       if (!UU.includes("=")) return {
-         value: VV(UU, oU),
-         lastFieldSensitive: !1
-       };
-       const yU = RV(UU, oU);
-       return {
-         value: yU.changed ? yU.serialized : UU,
-         lastFieldSensitive: yU.lastFieldSensitive
+       sendBeacon(UU, uU) {
+         const FU = gU(uU);
+         return !(this.inFlightBytes + FU > 57344) && this.beaconSent(navigator.sendBeacon(UU, new Blob([uU], {
+           type: "text/plain"
+         })), FU)
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L1489-L1523` → after: `L639-L640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L639-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/309.js#L639-L640) · [Before (L1489-L1523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/309.js#L1489-L1523)

```diff
-     }
- 
-     function VV(UU, oU) {
-       return oU ? ZV(UU, {
-         allowNestedUrls: !1,
-         stripPunctuation: !0
-       }) : gD.test(UU) ? YD : UU
-     }
- 
-     function kV(UU, oU, yU) {
-       return "#" === UU ? !oU.fragment && (oU.fragment = !0) : "?" === UU && (oU.fragment ? "=" !== yU && !oU.fragmentQuery && (oU.fragmentQuery = !0) : !oU.query && (oU.query = !0))
-     }
- 
-     function MV(UU, oU) {
-       var yU;
-       if (UU.length > 8192 && ID.test(UU)) return YD;
- ... (19 more removed lines; see GitHub link above)
+       sendUploadBeacon(UU, uU, FU) {
+         return !(this.inFlightBytes + FU > 40960) && this.beaconSent(navigator.sendBeacon(UU, uU), FU)
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L1525-L1598` → after: `L642-L644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L642-L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/309.js#L642-L644) · [Before (L1525-L1598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/309.js#L1525-L1598)

```diff
-       const VU = DU.search.slice(1),
-         kU = "" !== DU.hash,
-         MU = function(UU) {
-           const oU = UU.slice(1),
-             yU = oU.indexOf("?");
-           return 0 > yU ? {
-             head: oU,
-             tail: null
-           } : {
-             head: oU.slice(0, yU),
-             tail: oU.slice(yU + 1)
-           }
-         }(DU.hash);
-       if (yV(VU) || yV(MU.head) || yV(null !== (yU = MU.tail) && void 0 !== yU ? yU : "")) return YD + RU;
-       let ZU = !1;
-       (DU.username || DU.password) && (DU.username = YD, DU.password = "", ZU = !0);
- ... (58 more removed lines; see GitHub link above)
+       countLabel(UU, uU) {
+         var FU;
+         void 0 !== UU && this.inFlightLabels.set(UU, (null !== (FU = this.inFlightLabels.get(UU)) && void 0 !== FU ? FU : 0) + uU)
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L1600-L1617` → after: `L646-L649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L646-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/309.js#L646-L649) · [Before (L1600-L1617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/309.js#L1600-L1617)

```diff
-       return oU % 10 == 0
-     }
- 
-     function hV(UU) {
-       const oU = [];
-       for (let DU = iD.exec(UU); null !== DU; DU = iD.exec(UU)) oU.push({
-         digits: DU[0],
-         start: DU.index,
-         end: DU.index + DU[0].length
-       });
-       let yU = "",
-         qU = 0,
-         RU = 0;
-       for (; oU.length > RU;) {
-         let DU = "",
-           VU = -1;
- ... (2 more removed lines; see GitHub link above)
+       beaconSent(UU, uU) {
+         return UU && (this.inFlightBytes += uU, setTimeout((() => {
+           this.inFlightBytes -= uU
+         }), 1e4)), UU
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L1621-L1623` → after: `L652-L661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L652-L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/309.js#L652-L661) · [Before (L1621-L1623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/309.js#L1621-L1623)

```diff
-     const PV = {}.propertyIsEnumerable;
- 
-     function pV(UU, oU) {
+   },
+   43286: (UU, uU, FU) => {
+     FU.d(uU, {
+       e: () => pU
+     });
+     var tU = FU(43277),
+       aU = FU(1448);
+     const gU = 6e4;
+     async function pU(UU, uU) {
+       const FU = JSON.stringify(uU);
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L1625-L1726` → after: `L663-L675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L663-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/309.js#L663-L675) · [Before (L1625-L1726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/309.js#L1625-L1726)

```diff
-         return wV(UU, oU, {
-           ancestors: new WeakSet,
-           remainingNodes: 1e4
-         }, 0)
-       } catch (UU) {
-         return []
-       }
-     }
- 
-     function mV(UU, oU, yU, qU) {
-       if (0 >= yU.remainingNodes) return {
-         stringValue: qR
-       };
-       if (yU.remainingNodes--, by(UU)) return {
-         boolValue: UU
-       };
- ... (86 more removed lines; see GitHub link above)
+         const uU = await tU.d.fetch(UU, {
+           method: "POST",
+           headers: {
+             "Content-Type": "text/plain"
+           },
+           body: FU,
+           signal: (0, aU.t)(gU)
+         }, (0, tU.f)(FU));
+         return await async function(UU) {
+           if (!UU.ok) return 413 === UU.status ? "refused" : "retryLater";
+           const uU = await UU.json();
+           return "rejected" in uU ? (console.warn(`Session replay manifest refused: ${uU.reason}`), uU.retryable ? "retryLater" : "refused") : "uploaded"
+         }(uU)
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L1728-L1730` → after: `L677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/309.js#L677) · [Before (L1728-L1730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/309.js#L1728-L1730)

```diff
-         RU.push({
-           stringValue: RR
-         })
+         return console.warn("Session replay manifest upload failed.", pU), "retryLater"
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L1779` → after: `L680-L689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L680-L689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/309.js#L680-L689) · [Before (L1779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/309.js#L1779)

```diff
-     const FV = ["service.name", "deployment.environment", "service.version", "telemetry.sdk.name", "telemetry.sdk.version"];
+   },
+   43295: (UU, uU, FU) => {
+     FU.d(uU, {
+       b: () => nU,
+       d: () => NU
+     });
+     var tU = FU(43277);
+     const aU = 16384,
+       gU = 100,
+       pU = (0, tU.f)(',"domSegments":[]');
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L1782-L1820` → after: `L692-L713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L692-L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/309.js#L692-L713) · [Before (L1782-L1820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/309.js#L1782-L1820)

```diff
-       const yU = VR({}, UU),
-         qU = {};
-       for (const RU of FV)({}).hasOwnProperty.call(yU, RU) && (qU[RU] = yU[RU], delete yU[RU]);
-       return [...pV(yU, oU), ...pV(qU, oU)]
-     }
-     const lV = {
-         darwin: "macOS",
-         win32: "Windows",
-         cygwin: "Windows",
-         linux: "Linux",
-         android: "Android",
-         freebsd: "FreeBSD",
-         openbsd: "OpenBSD",
-         netbsd: "NetBSD",
-         sunos: "SunOS",
-         aix: "AIX",
- ... (23 more removed lines; see GitHub link above)
+       let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : aU;
+       const {
+         domSegments: nU,
+         ...NU
+       } = UU.manifest, dU = () => ({
+         ...UU,
+         manifest: {
+           ...NU,
+           videoSegments: [],
+           telemetrySegments: [],
+           games: []
+         },
+         creatorGrants: []
+       }), AU = (0, tU.f)(JSON.stringify(dU())), oU = [];
+       let WU = {
+           request: dU(),
+ ... (6 more added lines; see GitHub link above)
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L1822-L1832` → after: `L715-L750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L715-L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/309.js#L715-L750) · [Before (L1822-L1832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/309.js#L1822-L1832)

```diff
-         fatal: {
-           text: "FATAL",
-           number: 21
-         }
-       },
-       rV = sV.info;
- 
-     function aV(UU) {
-       try {
-         return DR(String(UU))
-       } catch (UU) {
+         LU = (UU, uU, FU) => FU + (UU.length > 0 ? 1 : "domSegments" === uU.list ? pU : 0);
+       for (const aU of uU) {
+         const UU = (0, tU.f)(JSON.stringify(aU.value));
+         let uU = xU(WU.request, aU.list);
+         WU.items.length > 0 && (KU + LU(uU, aU, UU) > FU || uU.length >= gU) && (oU.push(WU), WU = {
+           request: dU(),
+           items: []
+         }, KU = AU, uU = xU(WU.request, aU.list)), KU += LU(uU, aU, UU), "domSegments" === aU.list && (WU.request.manifest.domSegments = uU), uU.push(aU.value), WU.items.push(aU)
+       }
+       return oU.push(WU), oU
+     }
+ 
+     function NU(UU) {
+       let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : aU;
+       return nU(UU, function(UU) {
+         var uU;
+ ... (20 more added lines; see GitHub link above)
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L1837-L1871` → after: `L779-L782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L779-L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/309.js#L779-L782) · [Before (L1837-L1871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/309.js#L1837-L1871)

```diff
-     function OV(UU, oU, yU, qU) {
-       const RU = UU.level || "info",
-         {
-           text: DU,
-           number: VU
-         } = sV[RU] || rV,
-         kU = function() {
-           let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now();
-           return String(UU) + "000000"
-         }(Ay(qU) ? qU : void 0),
-         MU = {};
-       oU.distinctId && (MU.posthogDistinctId = oU.distinctId), oU.sessionId && (MU.sessionId = oU.sessionId), oU.windowId && (MU["window.id"] = oU.windowId), Qy(oU.sessionStartTimestamp) || (MU.sessionStartTimestamp = String(oU.sessionStartTimestamp)), Qy(oU.lastActivityTimestamp … [truncated]
-       const ZU = eR({}, MU),
-         nU = UU.attributes;
-       if (nU) {
-         let UU = [];
- ... (19 more removed lines; see GitHub link above)
+     function pU(UU) {
+       return {
+         count: Math.ceil(UU.segmentDurationMs / UU.partDurationMs) + 1,
+         maxBytes: Math.ceil(1.5 * UU.bitrate / 8 * (UU.partDurationMs / 1e3)) + 32768
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L1885-L12783` → after: `L785-L786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L785-L786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/309.js#L785-L786) · [Before (L1885-L12783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/309.js#L1885-L12783)

```diff
- 
-     function JV(UU, oU, yU) {
-       return KV(UU, oU, yU)
-     }
- 
-     function GV(UU, oU, yU, qU) {
-       return {
-         resourceLogs: [{
-           resource: {
-             attributes: eV(oU)
-           },
-           scopeLogs: [{
-             scope: {
-               name: yU,
-               version: qU
-             },
- ... (10883 more removed lines; see GitHub link above)
+     const nU = 24576,
+       NU = (Math.ceil(nU / 3), 432e5)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/310.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/preprod.bloxd.io/chunks/js/310.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6)

#### 1. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/310.js#L4-L7) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/310.js#L4-L6)

```diff
-   43200: (UU, oU, yU) => {
-     yU.r(oU), yU.d(oU, {
-       playDocsSound: () => MU
+   43337: (UU, uU, FU) => {
+     FU.d(uU, {
+       c: () => sd,
+       d: () => YK
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L8-L12` → after: `L9-L895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L9-L895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/310.js#L9-L895) · [Before (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/310.js#L8-L12)

```diff
-     var qU = yU(6353),
-       RU = yU(39243),
-       DU = yU(1449),
-       VU = yU(39252);
-     const kU = new Map;
+     const tU = "0.9.4",
+       aU = {
+         DEBUG: !1,
+         LIB_VERSION: "1.438.7",
+         LIB_NAME: "web",
+         JS_SDK_VERSION: tU
+       };
+     var gU = aU;
+     const pU = "$early_access_features",
+       nU = "$active_feature_flags",
+       NU = "$feature_flag_details",
+       dU = "$feature_flag_errors",
+       AU = "$feature_flag_evaluated_at",
+       oU = "$feature_flag_request_id",
+       WU = "$minimal_flag_called_events",
+       KU = "$enabled_feature_flags",
+ ... (871 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L15-L19` → after: `L898-L1368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L898-L1368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/310.js#L898-L1368) · [Before (L15-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/310.js#L15-L19)

```diff
-       let nU, TU = 0;
-       if (oU) nU = new qU.Howl({
-         src: [`${DU.clientSideServerUrls.staticUrl}/sounds/music/${UU}.mp3`],
-         html5: !0,
-         volume: yU
+       const gU = {
+         platform: UU,
+         filename: uU,
+         function: "<anonymous>" === FU ? "?" : FU,
+         in_app: za(uU)
+       };
+       return GF(tU) || (gU.lineno = tU), GF(aU) || (gU.colno = aU), gU
+     }
+     const Sa = (UU, uU) => {
+         const FU = -1 !== UU.indexOf("safari-extension"),
+           tU = -1 !== UU.indexOf("safari-web-extension");
+         return FU || tU ? [-1 !== UU.indexOf("@") ? UU.split("@")[0] : "?", FU ? `safari-extension:${uU}` : `safari-web-extension:${uU}`] : [UU, uU]
+       },
+       Za = /^\s*at (\S+?)(?::(\d+))(?::(\d+))\s*$/i,
+       ja = /^\s*at (?:(.+?\)(?: \[.+\])?|.*?) ?\((?:address at )?)?(?:async )?((?:<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
+       Qa = /\((\S*)(?::(\d+))(?::(\d+))\)/,
+ ... (455 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L21-L32` → after: `L1370-L1517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R1370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L1370-L1517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/310.js#L1370-L1517) · [Before (L21-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/310.js#L21-L32)

```diff
-       else {
-         const oU = (0, RU.v)(UU);
-         TU = oU.ms / 1e3, nU = kU.get(UU), nU || (nU = new qU.Howl({
-           src: [...oU.src],
-           volume: 1
-         }), kU.set(UU, nU))
-       }
-       const hU = oU ? nU.play() : nU.play(VU.b);
-       nU.volume(yU, hU), MU > 0 && nU.seek(MU, hU);
-       const PU = () => {
-         const UU = nU.duration();
-         return oU || UU > 0 ? UU : TU
+     var Pg;
+ 
+     function hg() {
+       return hg = fF((function*(UU) {
+         let uU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
+           FU = arguments.length > 2 ? arguments[2] : void 0;
+         try {
+           const uU = (new TextEncoder).encode(UU),
+             FU = new globalThis.CompressionStream("gzip"),
+             aU = FU.writable.getWriter(),
+             gU = aU.write(uU).then((() => aU.close())).catch((tU = fF((function*(UU) {
+               try {
+                 yield aU.abort(UU)
+               } catch (UU) {}
+               throw UU
+             })), function(UU) {
+ ... (132 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L35-L48` → after: `L1540-L1686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R1540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L1540-L1686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/310.js#L1540-L1686) · [Before (L35-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/310.js#L35-L48)

```diff
-       const mU = UU => {
-           pU || (pU = !0, nU.off("play", CU, hU), nU.off("end", wU, hU), nU.off("loaderror", FU), nU.off("playerror", KU, hU), oU && nU.unload(), ZU.onEnd(UU))
-         },
-         CU = () => {
-           ZU.onPlay(PU())
-         },
-         wU = () => {
-           mU(!1)
-         },
-         KU = (oU, yU) => {
-           console.error(`Could not play docs sound ${UU}`, yU), mU(!0)
-         },
-         FU = (yU, qU) => {
-           oU || kU.get(UU) !== nU || (kU.delete(UU), nU.unload()), KU(yU, qU)
+       (gU.username || gU.password) && (gU.username = yg, gU.password = "", dU = !0);
+       const AU = ap(pU, uU.allowNestedUrls);
+       AU.changed && (gU.search = AU.serialized, dU = !0);
+       const oU = gp(NU.head, uU.allowNestedUrls),
+         WU = null === NU.tail ? null : (KU = NU.tail, oU.lastFieldSensitive ? {
+           value: "" === KU ? "" : yg,
+           lastFieldSensitive: !0
+         } : gp(KU, uU.allowNestedUrls));
+       var KU;
+       const xU = null === WU ? oU.value : `${oU.value}?${WU.value}`;
+       xU !== gU.hash.slice(1) && (gU.hash = xU, dU = !0);
+       const LU = nU ? null != WU ? WU : oU : AU;
+       return (dU ? Ap(gU.toString()) : tU) + (LU.lastFieldSensitive ? "" : aU)
+     }
+ 
+     function dp(UU, uU) {
+ ... (131 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L50-L52` → after: `L1688-L1804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R1688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L1688-L1804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/310.js#L1688-L1804) · [Before (L50-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/310.js#L50-L52)

```diff
-       return nU.on("play", CU, hU), nU.once("end", wU, hU), nU.once("loaderror", FU), nU.once("playerror", KU, hU), {
-         pause: () => {
-           nU.pause(hU)
+         if (UU instanceof Date) {
+           const uU = UU.getTime(),
+             FU = Number.isFinite(uU) ? UU.toISOString() : String(UU);
+           return {
+             stringValue: "string" == typeof FU ? aa(FU) : String(FU)
+           }
+         }
+         FU.ancestors.add(UU);
+         try {
+           try {
+             const aU = UU.toJSON;
+             if ("function" == typeof aU) return Lp(aU.call(UU), uU, FU, tU + 1)
+           } catch (UU) {}
+           return CF(UU) ? {
+             arrayValue: {
+               values: ep(UU, uU, FU, tU + 1)
+ ... (101 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L54-L55` → after: `L1806-L1808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R1806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L1806-L1808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/310.js#L1806-L1808) · [Before (L54-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/310.js#L54-L55)

```diff
-         resume: () => {
-           nU.play(hU)
+         debug: {
+           text: "DEBUG",
+           number: 5
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L57-L60` → after: `L1810-L1812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R1810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L1810-L1812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/310.js#L1810-L1812) · [Before (L57-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/310.js#L57-L60)

```diff
-         seek: UU => {
-           const oU = PU(),
-             yU = Math.max(UU, 0);
-           nU.seek(oU > 0 ? Math.min(yU, oU) : yU, hU)
+         info: {
+           text: "INFO",
+           number: 9
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L62-L64` → after: `L1814-L1816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R1814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L1814-L1816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/310.js#L1814-L1816) · [Before (L62-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/310.js#L62-L64)

```diff
-         SF: () => {
-           const UU = nU.seek(hU);
-           return "number" === typeof UU ? Math.max(0, UU) : 0
+         warn: {
+           text: "WARN",
+           number: 13
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L66-L68` → after: `L1818-L1820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R1818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L1818-L1820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/310.js#L1818-L1820) · [Before (L66-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/310.js#L66-L68)

```diff
-         getDuration: PU,
-         setVolume: UU => {
-           nU.volume(UU, hU)
+         error: {
+           text: "ERROR",
+           number: 17
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L70-L71` → after: `L1822-L1824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R1822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L1822-L1824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/310.js#L1822-L1824) · [Before (L70-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/310.js#L70-L71)

```diff
-         stop: () => {
-           pU || (nU.stop(hU), mU(!1))
+         fatal: {
+           text: "FATAL",
+           number: 21
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/311.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/preprod.bloxd.io/chunks/js/311.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/311.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/311.js#L4)

```diff
-   43212: (UU, oU, yU) => {
+   43592: (UU, uU, FU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/311.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/311.js#L6)

```diff
-       default: () => XU
+       playDocsSound: () => NU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L8-L66` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/311.js#L8-L12) · [Before (L8-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/311.js#L8-L66)

```diff
-     yU(7922);
-     var qU = yU(68),
-       RU = yU(43215),
-       DU = yU(43468),
-       VU = yU(43575),
-       kU = yU(43623),
-       MU = yU(43636),
-       ZU = yU(40080),
-       nU = yU(39972),
-       TU = yU(43776),
-       hU = yU(43829),
-       PU = (yU(43862), yU(1477)),
-       pU = yU(224),
-       mU = yU(1440),
-       CU = yU(21),
-       wU = yU(4404),
- ... (43 more removed lines; see GitHub link above)
+     var tU = FU(6491),
+       aU = FU(39651),
+       gU = FU(1437),
+       pU = FU(39653);
+     const nU = new Map;
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L68-L130` → after: `L14-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L14-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/311.js#L14-L32) · [Before (L68-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/311.js#L68-L130)

```diff
-     function XU(UU) {
-       let {
-         heatmap: oU,
-         scale: yU,
-         fullyOpaqueFrom: bU,
-         bounds: tU,
-         fitBounds: gU,
-         schematic: LU,
-         controls: IU,
-         onStepTime: BU,
-         onShowAllTime: jU,
-         onTogglePlaying: SU,
-         getReadout: uU = null
-       } = UU;
-       const {
-         t: XU
- ... (47 more removed lines; see GitHub link above)
+     function NU(UU, uU, FU, NU, dU) {
+       let AU, oU = 0;
+       if (uU) AU = new tU.Howl({
+         src: [`${gU.clientSideServerUrls.staticUrl}/sounds/music/${UU}.mp3`],
+         html5: !0,
+         volume: FU
+       });
+       else {
+         const uU = (0, aU.t)(UU);
+         oU = uU.ms / 1e3, AU = nU.get(UU), AU || (AU = new tU.Howl({
+           src: [...uU.src],
+           volume: 1
+         }), nU.set(UU, AU))
+       }
+       const WU = uU ? AU.play() : AU.play(pU.b);
+       AU.volume(FU, WU), NU > 0 && AU.seek(NU, WU);
+ ... (3 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L132-L249` → after: `L34-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L34-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/311.js#L34-L71) · [Before (L132-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/311.js#L132-L249)

```diff
-       const Io = (0, qU.useMemo)((() => {
-           if (!so) return null;
-           const UU = (UU, yU, qU) => {
-               var RU, DU, VU;
-               return null !== (RU = null === (DU = oU.frequencies[UU + Qo[0]]) || void 0 === DU || null === (VU = DU[yU + Qo[1]]) || void 0 === VU ? void 0 : VU[qU + Qo[2]]) && void 0 !== RU ? RU : 0
-             },
-             qU = function(UU, oU, yU, qU) {
-               let RU = 0,
-                 DU = 1 / 0;
-               for (const TU of [0, 1, 2]) {
-                 if (0 === oU[TU]) {
-                   if (UU[TU] < 0 || UU[TU] > yU[TU]) return null;
-                   continue
-                 }
-                 const qU = (0 - UU[TU]) / oU[TU],
-                   VU = (yU[TU] - UU[TU]) / oU[TU];
- ... (102 more removed lines; see GitHub link above)
+       let xU = !1;
+       const LU = UU => {
+           xU || (xU = !0, AU.off("play", eU, WU), AU.off("end", bU, WU), AU.off("loaderror", CU), AU.off("playerror", qU, WU), uU && AU.unload(), dU.onEnd(UU))
+         },
+         eU = () => {
+           dU.onPlay(KU())
+         },
+         bU = () => {
+           LU(!1)
+         },
+         qU = (uU, FU) => {
+           console.error(`Could not play docs sound ${UU}`, FU), LU(!0)
+         },
+         CU = (FU, tU) => {
+           uU || nU.get(UU) !== AU || (nU.delete(UU), AU.unload()), qU(FU, tU)
+         };
+ ... (22 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/312.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/preprod.bloxd.io/chunks/js/312.js` (17 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5)

#### 1. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/312.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/312.js#L4-L7)

```diff
-   43587: (UU, oU, yU) => {
-     yU.d(oU, {
-       d: () => CU,
-       g: () => FU
+   43601: (UU, uU, FU) => {
+     FU.r(uU), FU.d(uU, {
+       default: () => HU
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L9-L6585` → after: `L8-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L8-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/312.js#L8-L136) · [Before (L9-L6585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/312.js#L9-L6585)

```diff
-     var qU = yU(43384),
-       RU = yU(43388),
-       DU = yU(43497),
-       VU = yU(40003),
-       kU = yU(39975),
-       MU = yU(43595),
-       ZU = yU(41680),
-       nU = yU(40021),
-       TU = yU(43262),
-       hU = yU(41034),
-       PU = yU(40653),
-       pU = yU(43345),
-       mU = yU(43411);
-     let CU = (() => {
-       var UU;
-       let oU, yU, nU, CU, wU, KU, FU, eU, lU, sU, rU, aU, OU, JU, GU, YU, QU, AU, HU = MU.b,
- ... (6561 more removed lines; see GitHub link above)
+     FU(8125);
+     var tU = FU(55),
+       aU = FU(43605),
+       gU = FU(43845),
+       pU = FU(43964),
+       nU = FU(44014),
+       NU = FU(44034),
+       dU = FU(40512),
+       AU = FU(40392),
+       oU = FU(44174),
+       WU = FU(44235),
+       KU = (FU(44266), FU(1471)),
+       xU = FU(221),
+       LU = FU(1424),
+       eU = FU(22),
+       bU = FU(4527),
+ ... (113 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L6587-L6608` → after: `L138-L407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L138-L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/312.js#L138-L407) · [Before (L6587-L6608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/312.js#L6587-L6608)

```diff
-             oU = UU(DU.n.PositionKind, this.positions),
-             yU = (yU, qU) => {
-               const RU = UU(yU, qU);
-               if (RU !== oU) throw new Error("The " + yU + "s element count (" + RU + ") does not match the positions count (" + oU + ")")
-             };
-           this.normals && yU(DU.n.NormalKind, this.normals), this.tangents && yU(DU.n.TangentKind, this.tangents), this.uvs && yU(DU.n.UVKind, this.uvs), this.uvs2 && yU(DU.n.UV2Kind, this.uvs2), this.uvs3 && yU(DU.n.UV3Kind, this.uvs3), this.uvs4 && yU(DU.n.UV4Kind, this.uvs4),  … [truncated]
-         }
-         clone() {
-           const oU = this.serialize();
-           return UU.Parse(oU)
-         }
-         serialize() {
-           const UU = {};
-           if (this.positions && (UU.positions = Array.from(this.positions)), this.normals && (UU.normals = Array.from(this.normals)), this.tangents && (UU.tangents = Array.from(this.tangents)), this.uvs && (UU.uvs = Array.from(this.uvs)), this.uvs2 && (UU.uvs2 = Array.from(this.u … [truncated]
-             UU.materialInfos = [];
-             for (const oU of this.materialInfos) {
- ... (6 more removed lines; see GitHub link above)
+             tU = function(UU, uU, FU, tU) {
+               let aU = 0,
+                 gU = 1 / 0;
+               for (const oU of [0, 1, 2]) {
+                 if (0 === uU[oU]) {
+                   if (UU[oU] < 0 || UU[oU] > FU[oU]) return null;
+                   continue
+                 }
+                 const tU = (0 - UU[oU]) / uU[oU],
+                   pU = (FU[oU] - UU[oU]) / uU[oU];
+                 aU = Math.max(aU, Math.min(tU, pU)), gU = Math.min(gU, Math.max(tU, pU))
+               }
+               if (aU > gU) return null;
+               const pU = [0, 1, 2].map((tU => Math.min(FU[tU] - 1, Math.max(0, Math.floor(UU[tU] + uU[tU] * aU))))),
+                 nU = [0, 1, 2].map((UU => Math.sign(uU[UU]))),
+                 NU = [0, 1, 2].map((FU => {
+ ... (254 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L6610-L6801` → after: `L409-L490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L409-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/312.js#L409-L490) · [Before (L6610-L6801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/312.js#L6610-L6801)

```diff
-               UU.materialInfos.push(yU)
-             }
-           }
-           return UU
-         }
-         static ExtractFromMesh(oU, yU, qU) {
-           return UU._ExtractFrom(oU, yU, qU)
-         }
-         static ExtractFromGeometry(oU, yU, qU) {
-           return UU._ExtractFrom(oU, yU, qU)
-         }
-         static _ExtractFrom(oU, yU, qU) {
-           const RU = new UU;
-           if (oU.isVerticesDataPresent(DU.n.PositionKind) && (RU.positions = oU.getVerticesData(DU.n.PositionKind, yU, qU)), oU.isVerticesDataPresent(DU.n.NormalKind) && (RU.normals = oU.getVerticesData(DU.n.NormalKind, yU, qU)), oU.isVerticesDataPresent(DU.n.TangentKind) && (RU. … [truncated]
-             const UU = oU.geometry || oU,
-               VU = UU.getVertexBuffer(DU.n.ColorKind),
- ... (176 more removed lines; see GitHub link above)
+             yu(Fu(ru, Qu, ju, FU))
+           },
+           onTurn: (UU, uU) => {
+             yu((FU => function(UU, uU, FU, tU) {
+               return tu(UU, uU, {
+                 heading: UU.heading + FU * OU,
+                 pitch: Math.max(-IU, Math.min(IU, UU.pitch + tU * OU))
+               })
+             }(null !== FU && void 0 !== FU ? FU : Bu.current.fittedView, au(ru), UU, uU)))
+           },
+           onFlip: () => {
+             yu((UU => function(UU, uU) {
+               return tu(UU, uU, {
+                 heading: UU.heading + Math.PI,
+                 pitch: -UU.pitch
+               })
+ ... (66 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L6803-L6874` → after: `L492-L557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L492-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/312.js#L492-L557) · [Before (L6803-L6874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/312.js#L6803-L6874)

```diff
-           return yU
-         }
-         static ImportVertexData(oU, yU) {
-           const qU = UU.Parse(oU);
-           yU.setAllVerticesData(qU, oU.updatable)
-         }
-       }, (() => {
-         const RU = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
-         oU = [ZU.g.filter((function() {
-           return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
-         }))], yU = [ZU.g.filter((function() {
-           return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
-         }))], pU = [ZU.g.filter((function() {
-           return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
-         }))], mU = [ZU.g.filter((function() {
-           return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
- ... (56 more removed lines; see GitHub link above)
+         },
+         onPointerMove: UU => {
+           const uU = NU.current;
+           if (null === uU || uU.pointerId !== UU.pointerId) return;
+           const FU = UU.clientX - uU.x,
+             tU = UU.clientY - uU.y;
+           uU.x = UU.clientX, uU.y = UU.clientY, uU.travel += Math.abs(FU) + Math.abs(tU), uU.travel >= TU && gU(FU, tU)
+         },
+         onPointerUp: UU => {
+           const uU = NU.current;
+           NU.current = null, null === uU || uU.pointerId !== UU.pointerId || uU.travel >= TU || (null !== uU.side ? aU(uU.side) : uU.isOnMiddle && pU())
+         },
+         onPointerCancel: () => {
+           NU.current = null
+         },
+         children: [KU.map(((UU, uU) => {
+ ... (50 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L6877-L6878` → after: `L560-L582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L560-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/312.js#L560-L582) · [Before (L6877-L6878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/312.js#L6877-L6878)

```diff
-       const oU = UU.bakedVertexAnimationManager?.texture?.getInternalTexture()?._bufferView;
-       return oU instanceof Float32Array || oU instanceof Uint16Array
+       var uU, FU, tU;
+       const {
+         chunkGridOrigin: aU,
+         camera: gU
+       } = UU;
+       if (null === aU) return;
+       const pU = [gU.position.x, gU.position.y, gU.position.z],
+         nU = [0, 2].map((UU => Math.floor((pU[UU] + aU[UU]) / xU.e.Eo))),
+         NU = UU.chunkGridCentre;
+       if (null !== NU && NU.every(((UU, uU) => UU === nU[uU]))) return;
+       const oU = null === (uU = null === (FU = UU.chunkGrid) || void 0 === FU ? void 0 : FU.isVisible) || void 0 === uU || uU;
+       null === (tU = UU.chunkGrid) || void 0 === tU || tU.dispose();
+       const [KU, LU] = [0, 2].map(((UU, uU) => {
+         const FU = [];
+         for (let tU = nU[uU] - jU; tU <= nU[uU] + jU + 1; tU++) FU.push(tU * xU.e.Eo - aU[UU]);
+         return FU
+ ... (7 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L6882-L6888` → after: `L586-L593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L586-L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/312.js#L586-L593) · [Before (L6882-L6888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/312.js#L6882-L6888)

```diff
-       yU.jyU(Number.POSITIVE_INFINITY), qU.jyU(Number.NEGATIVE_INFINITY);
-       for (let RU = 0; RU < 3 * oU; RU += 3) {
-         const oU = UU[RU],
-           DU = UU[RU + 1],
-           VU = UU[RU + 2];
-         oU < yU.x && (yU.x = oU), DU < yU.y && (yU.y = DU), VU < yU.z && (yU.z = VU), oU > qU.x && (qU.x = oU), DU > qU.y && (qU.y = DU), VU > qU.z && (qU.z = VU)
-       }
+       UU.IFU("matrix", function(UU, uU) {
+         const FU = new Float32Array(16 * uU);
+         for (let tU = 0; tU < uU; tU++) {
+           const uU = 16 * tU;
+           FU[uU] = 1, FU[uU + 5] = 1, FU[uU + 10] = 1, FU[uU + 12] = UU[3 * tU], FU[uU + 13] = UU[3 * tU + 1], FU[uU + 14] = UU[3 * tU + 2], FU[uU + 15] = 1
+         }
+         return FU
+       }(uU, tU), 16, !0), UU.IFU("color", FU, 4, !0), UU.isVisible = tU > 0
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L6891-L6892` → after: `L596-L616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L596-L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/312.js#L596-L616) · [Before (L6891-L6892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/312.js#L6891-L6892)

```diff
-     function TU(UU, oU, yU) {
-       yU && (UU.x -= UU.x * yU.x + yU.y, UU.y -= UU.y * yU.x + yU.y, UU.z -= UU.z * yU.x + yU.y, oU.x += oU.x * yU.x + yU.y, oU.y += oU.y * yU.x + yU.y, oU.z += oU.z * yU.x + yU.y)
+     function VU(UU) {
+       const {
+         camera: uU,
+         translucent: FU
+       } = UU, tU = [uU.position.x, uU.position.y, uU.position.z], aU = UU.translucentSortedFrom;
+       if (null !== aU && Math.hypot(tU[0] - aU[0], tU[1] - aU[1], tU[2] - aU[2]) < ZU) return;
+       UU.translucentSortedFrom = tU;
+       const gU = new Float64Array(FU.count),
+         pU = new Uint32Array(FU.count);
+       for (let dU = 0; dU < FU.count; dU++) {
+         const UU = FU.ze[3 * dU] - tU[0],
+           uU = FU.ze[3 * dU + 1] - tU[1],
+           aU = FU.ze[3 * dU + 2] - tU[2];
+         gU[dU] = UU * UU + uU * uU + aU * aU, pU[dU] = dU
+       }
+       pU.sort(((UU, uU) => gU[uU] - gU[UU]));
+ ... (5 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L6895-L6900` → after: `L619-L624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L619-L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/312.js#L619-L624) · [Before (L6895-L6900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/312.js#L6895-L6900)

```diff
-     function hU(UU, oU, yU, RU, DU) {
-       const VU = qU.l.cp[7],
-         kU = qU.l.cp[8];
-       for (let MU = 0; MU < 2; ++MU)
-         for (let ZU = 0; ZU < 2; ++ZU)
-           for (let nU = 0; nU < 2; ++nU) VU.set(MU ? oU.x : UU.x, ZU ? oU.y : UU.y, nU ? oU.z : UU.z), qU.q.TransformCoordinatesToRef(VU, yU, kU), RU.minimizeInPlace(kU), DU.maximizeInPlace(kU)
+     function DU(UU, uU) {
+       const FU = (FU, tU, aU) => new AU.tL(0 === FU ? UU[0] : uU[0], 0 === tU ? UU[1] : uU[1], 0 === aU ? UU[2] : uU[2]),
+         tU = [];
+       for (const aU of [0, 1])
+         for (const UU of [0, 1]) tU.push([FU(0, aU, UU), FU(1, aU, UU)], [FU(aU, 0, UU), FU(aU, 1, UU)], [FU(aU, UU, 0), FU(aU, UU, 1)]);
+       return tU
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L6903-L6905` → after: `L627-L632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L627-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/312.js#L627-L632) · [Before (L6903-L6905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/312.js#L6903-L6905)

```diff
-     function PU(UU, oU, yU, RU, DU) {
-       const VU = qU.l.cp[7];
-       for (let kU = 0; kU < 3 * oU; kU += 3) qU.q.TransformCoordinatesFromFloatsToRef(UU[kU], UU[kU + 1], UU[kU + 2], yU, VU), RU.minimizeInPlace(VU), DU.maximizeInPlace(VU)
+     function Uu(UU) {
+       return [Math.sin(UU.heading) * Math.cos(UU.pitch), -Math.sin(UU.pitch), Math.cos(UU.heading) * Math.cos(UU.pitch)]
+     }
+ 
+     function uu(UU) {
+       return [Math.cos(UU), 0, -Math.sin(UU)]
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L7675-L7682` → after: `L636-L657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L636-L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/312.js#L636-L657) · [Before (L7675-L7682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/312.js#L7675-L7682)

```diff
-       const qU = ZU.c.Parse((() => new mU(UU.name, oU)), UU, oU, yU);
-       if (UU.localMatrix ? qU.setPreTransformMatrix(TU.e.FromArray(UU.localMatrix)) : UU.pivotMatrix && qU.setPivotMatrix(TU.e.FromArray(UU.pivotMatrix)), qU.KJ(UU.isEnabled), qU._waitingParsedUniqueId = UU.uniqueId, void 0 !== UU.parentId && (qU._waitingParentId = UU.parentId),  … [truncated]
-         for (let oU = 0; oU < UU.animations.length; oU++) {
-           const yU = UU.animations[oU],
-             RU = (0, PU.b)("BABYLON.Animation");
-           RU && qU.animations.push(RU.Parse(yU))
-         }
-         hU.b.ParseAnimationRanges(qU, UU, oU)
+       let tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
+         heading: kU,
+         pitch: BU
+       };
+       const aU = [UU.max[0] - UU.min[0], UU.max[1] - UU.min[1], UU.max[2] - UU.min[2]],
+         gU = Uu(tU),
+         pU = uu(tU.heading),
+         nU = du(gU, pU),
+         NU = Math.tan(FU / 2),
+         dU = NU * uU;
+       let AU = 1;
+       for (const oU of [-aU[0] / 2, aU[0] / 2])
+         for (const UU of [-aU[1] / 2, aU[1] / 2])
+           for (const uU of [-aU[2] / 2, aU[2] / 2]) {
+             const FU = [oU, UU, uU],
+               tU = Nu(FU, gU);
+ ... (6 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L7694-L7700` → after: `L662-L669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L662-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/312.js#L662-L669) · [Before (L7694-L7700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/312.js#L7694-L7700)

```diff
-       try {
-         const qU = UU.next();
-         qU.done ? oU(qU) : qU.value ? qU.value.then((() => {
-           qU.value = void 0, oU(qU)
-         }), yU) : oU(qU)
-       } catch (qU) {
-         yU(qU)
+       const tU = gu(UU),
+         aU = gu(FU),
+         gU = pu(UU.position, nu(uU, -1)),
+         pU = [0, 1, 2].reduce(((UU, uU) => pu(UU, nu(aU[uU], Nu(gU, tU[uU])))), [0, 0, 0]);
+       return {
+         position: pu(uU, pU),
+         heading: FU.heading,
+         pitch: FU.pitch
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L7704-L7711` → after: `L673-L674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L673-L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/312.js#L673-L674) · [Before (L7704-L7711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/312.js#L7704-L7711)

```diff
-     function RU() {
-       let UU, oU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 25;
-       return (yU, RU, DU) => {
-         const VU = performance.now();
-         void 0 === UU || VU - UU > oU ? (UU = VU, setTimeout((() => {
-           qU(yU, RU, DU)
-         }), 0)) : qU(yU, RU, DU)
-       }
+     function au(UU) {
+       return nu(pu(UU.min, UU.max), .5)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L7714-L7724` → after: `L677-L684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L677-L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/312.js#L677-L684) · [Before (L7714-L7724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/312.js#L7714-L7724)

```diff
-     function DU(UU, oU, yU, qU, RU) {
-       const DU = () => {
-         let VU;
-         const kU = UU => {
-           UU.done ? yU(UU.value) : void 0 === VU ? VU = !0 : DU()
-         };
-         do {
-           VU = void 0, RU && RU.aborted ? qU(new Error("Aborted")) : oU(UU, kU, qU), void 0 === VU && (VU = !1)
-         } while (VU)
-       };
-       DU()
+     function gu(UU) {
+       const uU = Uu(UU),
+         FU = uu(UU.heading);
+       return [uU, FU, du(uU, FU)]
+     }
+ 
+     function pu(UU, uU) {
+       return [UU[0] + uU[0], UU[1] + uU[1], UU[2] + uU[2]]
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L7728-L7731` → after: `L688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/312.js#L688) · [Before (L7728-L7731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/312.js#L7728-L7731)

```diff
-       let yU;
-       return DU(UU, qU, (UU => yU = UU), (UU => {
-         throw UU
-       }), oU), yU
+       return [UU[0] * uU, UU[1] * uU, UU[2] * uU]
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L7733-L7736` → after: `L690-L692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L690-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/312.js#L690-L692) · [Before (L7733-L7736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/312.js#L7733-L7736)

```diff
-     async function kU(UU, oU, yU) {
-       return await new Promise(((qU, RU) => {
-         DU(UU, oU, qU, RU, yU)
-       }))
+ 
+     function Nu(UU, uU) {
+       return UU[0] * uU[0] + UU[1] * uU[1] + UU[2] * uU[2]
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L7740-L7742` → after: `L696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/312.js#L696) · [Before (L7740-L7742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/312.js#L7740-L7742)

```diff
-       return function() {
-         return VU(UU(...arguments), oU)
-       }
+       return [UU[1] * uU[2] - UU[2] * uU[1], UU[2] * uU[0] - UU[0] * uU[2], UU[0] * uU[1] - UU[1] * uU[0]]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/313.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/preprod.bloxd.io/chunks/js/313.js` (521 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207)

#### 1. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L4)

```diff
-   43520: (UU, oU, yU) => {
+   43972: (UU, uU, FU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6-L9` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L6-L7) · [Before (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L6-L9)

```diff
-       e: () => kU,
-       h: () => mU,
-       k: () => ZU,
-       n: () => MU
+       d: () => eU,
+       f: () => CU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L11-L56` → after: `L9-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L9-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L9-L52) · [Before (L11-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L11-L56)

```diff
-     var qU = yU(43312),
-       RU = yU(41680),
-       DU = yU(43449),
-       VU = yU(43359);
-     class kU {
-       get FQ() {
-         return this._isDisposed
-       }
-       constructor(UU, oU, yU) {
-         let RU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
-           DU = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
-           kU = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
-           MU = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
-           ZU = arguments.length > 7 ? arguments[7] : void 0,
-           nU = arguments.length > 8 ? arguments[8] : void 0;
-         this._isAlreadyOwned = !1, this._isDisposed = !1, (0, VU.b)(), UU && UU.iW ? this._engine = UU.iW().Ep() : this._engine = UU, this._updatable = yU, this._instanced = kU, this._divisor = ZU || 1, this._label = nU, oU instanceof qU.c ? (this._data = null, this._buffer = oU) … [truncated]
- ... (30 more removed lines; see GitHub link above)
+     var tU = FU(43768),
+       aU = FU(43775),
+       gU = FU(43867),
+       pU = FU(40427),
+       nU = FU(40401),
+       NU = FU(43979),
+       dU = FU(42047),
+       AU = FU(40440),
+       oU = FU(43658),
+       WU = FU(41436),
+       KU = FU(41077),
+       xU = FU(43733),
+       LU = FU(43795);
+     let eU = (() => {
+       var UU;
+       let uU, FU, AU, eU, bU, qU, CU, vU, iU, sU, GU, PU, hU, EU, yU, cU, zU, JU, SU = NU.b,
+ ... (28 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L58-L119` → after: `L54-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L54-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L54-L55) · [Before (L58-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L58-L119)

```diff
-       }
-       update(UU) {
-         this.create(UU)
-       }
-       updateDirectly(UU, oU, yU) {
-         let qU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-         this._buffer && this._updatable && (this._engine.updateDynamicVertexBuffer(this._buffer, UU, qU ? oU : oU * Float32Array.BYTES_PER_ELEMENT, yU ? yU * this.byteStride : void 0), this._data = 0 === oU && void 0 === yU ? UU : null)
-       }
-       _increaseReferences() {
-         this._buffer && (this._isAlreadyOwned ? this._buffer.references++ : this._isAlreadyOwned = !0)
-       }
-       dispose() {
-         this._buffer && this._engine._releaseBuffer(this._buffer) && (this._isDisposed = !0, this._data = null, this._buffer = null)
-       }
-     }
-     class MU {
- ... (46 more removed lines; see GitHub link above)
+         set position(UU) {
+           this._position = UU
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L121-L278` → after: `L57-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L57-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L57-L58) · [Before (L121-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L121-L278)

```diff
-       }
-       _computeHashCode() {
-         this.hashCode = (MU._GetTypeHashIndex(this.type) | 0) + ((this.normalized ? 1 : 0) << 3) + (this._size - 1 << 4) + ((this._instanced ? 1 : 0) << 6) + (this.byteStride << 12)
-       }
-       _rebuild() {
-         this._buffer?._rebuild()
-       }
-       getKind() {
-         return this._kind
-       }
-       isUpdatable() {
-         return this._buffer.isUpdatable()
-       }
-       getData() {
-         return this._buffer.getData()
-       }
- ... (142 more removed lines; see GitHub link above)
+         set upVector(UU) {
+           this._upVector = UU
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L280-L286` → after: `L60-L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L60-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L60-L297) · [Before (L280-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L280-L286)

```diff
-         const ZU = (UU, oU) => {
-           if (-1 !== this.thinInstanceIndex) {
-             const yU = UU._thinInstanceDataStorage.matrixData,
-               RU = this.thinInstanceIndex << 4;
-             if (yU && yU.length > RU) {
-               const UU = qU.l.Matrix[0];
-               qU.e.FromArrayToRef(yU, RU, UU), qU.q.TransformNormalToRef(oU, UU, oU)
+         get upVector() {
+           return this._upVector
+         }
+         get screenArea() {
+           let uU, FU;
+           if (this.mode === UU.PERSPECTIVE_CAMERA) this.fovMode === UU.FOVMODE_VERTICAL_FIXED ? (FU = 2 * this.minZ * Math.tan(this.fov / 2), uU = this.uL().getAspectRatio(this) * FU) : (uU = 2 * this.minZ * Math.tan(this.fov / 2), FU = uU / this.uL().getAspectRatio(this));
+           else {
+             const UU = this.uL().getRenderWidth() / 2,
+               tU = this.uL().getRenderHeight() / 2;
+             uU = (this.orthoRight ?? UU) - (this.orthoLeft ?? -UU), FU = (this.orthoTop ?? tU) - (this.orthoBottom ?? -tU)
+           }
+           return uU * FU
+         }
+         set orthoLeft(UU) {
+           this._orthoLeft = UU;
+           for (const uU of this._rigCameras) uU.orthoLeft = UU
+ ... (222 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L289-L357` → after: `L300-L302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L300-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L300-L302) · [Before (L289-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L289-L357)

```diff
-           let yU = UU.getWorldMatrix();
-           UU.nonUniformScaling && (qU.l.Matrix[0].Av(yU), yU = qU.l.Matrix[0], yU.setTranslationFromFloats(0, 0, 0), yU.invert(), yU.transposeToRef(qU.l.Matrix[1]), yU = qU.l.Matrix[1]), qU.q.TransformNormalToRef(oU, yU, oU)
-         };
-         if (UU && ZU(this.pickedMesh, yU), this.ray) {
-           const oU = qU.l.cp[0].Av(yU);
-           UU || ZU(this.pickedMesh, oU), qU.q.Dot(oU, this.ray.direction) > 0 && yU.negateInPlace()
-         }
-         return yU.normalize(), yU
-       }
-       getTextureCoordinates() {
-         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : RU.n.UVKind;
-         if (!this.pickedMesh || !this.pickedMesh.isVerticesDataPresent(UU)) return null;
-         const oU = this.pickedMesh.IVU();
-         if (!oU) return null;
-         const yU = this.pickedMesh.getVerticesData(UU);
-         if (!yU) return null;
- ... (53 more removed lines; see GitHub link above)
+           let tU = this.customRenderTargets.length;
+           for (; --tU >= 0;) this.customRenderTargets[tU].dispose();
+           this.customRenderTargets.length = 0, this._activeMeshes.dispose(), this.vY().uL().releaseRenderPassId(this.renderPassId), super.dispose(uU, FU)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L359-L680` → after: `L304-L305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L304-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L304-L305) · [Before (L359-L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L359-L680)

```diff
-       }
-       getMSAARenderBuffer() {
-         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
-         return this._MSAARenderBuffers?.[UU] ?? null
-       }
-       release() {
-         this.releaseMSAARenderBuffers(), this._webGLTexture && this._context.deleteTexture(this._webGLTexture), this.reset()
-       }
-     }
-   },
-   43281: (UU, oU, yU) => {
-     yU.d(oU, {
-       d: () => KU
-     });
-     var qU = yU(40003),
-       RU = yU(43240),
- ... (306 more removed lines; see GitHub link above)
+         get isLeftCamera() {
+           return this._isLeftCamera
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L682-L694` → after: `L307-L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L307-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L307-L308) · [Before (L682-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L682-L694)

```diff
-       }
-       _rebuildInternalTextures() {
-         const UU = this._internalTexturesCache.slice();
-         for (const oU of UU) oU._rebuild()
-       }
-       _rebuildRenderTargetWrappers() {
-         const UU = this._renderTargetWrapperCache.slice();
-         for (const oU of UU) oU.textures?.some((UU => 15 === UU.source)) || oU._rebuild()
-       }
-       _rebuildEffects() {
-         for (const UU in this._compiledEffects) {
-           const oU = this._compiledEffects[UU];
-           oU._pipelineContext = null, oU._prepareEffect()
+         get isRightCamera() {
+           return this._isRightCamera
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L696-L741` → after: `L310-L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L310-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L310-L311) · [Before (L696-L741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L696-L741)

```diff
-         RU.e.ResetCache()
-       }
-       _rebuildGraphicsResources() {
-         this.wipeCaches(!0), this._rebuildEffects(), this._rebuildComputeEffects?.(), this._rebuildBuffers(), this._rebuildInternalTextures(), this._rebuildTextures(), this._rebuildRenderTargetWrappers(), this.wipeCaches(!0)
-       }
-       _flagContextRestored() {
-         VU.d.Warn(this.name + " context successfully restored."), this.Xp.notifyObservers(this), this._contextWasLost = !1
-       }
-       _restoreEngineAfterContextLost(UU) {
-         setTimeout((() => {
-           this._clearEmptyResources();
-           const oU = this._depthCullingState.depthTest,
-             yU = this._depthCullingState.depthFunc,
-             qU = this._depthCullingState.depthMask,
-             RU = this._stencilState.stencilTest;
-           UU(), this._rebuildGraphicsResources(), this._depthCullingState.depthTest = oU, this._depthCullingState.depthFunc = yU, this._depthCullingState.depthMask = qU, this._stencilState.stencilTest = RU, this._flagContextRestored()
- ... (30 more removed lines; see GitHub link above)
+         get leftCamera() {
+           return this._rigCameras.length < 1 ? null : this._rigCameras[0]
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L743-L773` → after: `L313-L314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L313-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L313-L314) · [Before (L743-L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L743-L773)

```diff
-         return this._emptyCubeTexture
-       }
-       set framebufferDimensionsObject(UU) {
-         this._framebufferDimensionsObject = UU
-       }
-       get activeRenderLoops() {
-         return this._activeRenderLoops
-       }
-       stopRenderLoop(UU) {
-         if (!UU) return this._activeRenderLoops.length = 0, void this._cancelFrame();
-         const oU = this._activeRenderLoops.indexOf(UU);
-         oU >= 0 && (this._activeRenderLoops.splice(oU, 1), 0 == this._activeRenderLoops.length && this._cancelFrame())
-       }
-       _cancelFrame() {
-         if (this.customAnimationFrameRequester) {
-           if (0 !== this._frameHandler) {
- ... (15 more removed lines; see GitHub link above)
+         get rightCamera() {
+           return this._rigCameras.length < 2 ? null : this._rigCameras[1]
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L775-L796` → after: `L316-L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L316-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L316-L317) · [Before (L775-L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L775-L796)

```diff
-       }
-       WG() {
-         this.onBeginFrameObservable.notifyObservers(this)
-       }
-       QT() {
-         this._frameId++, this.onEndFrameObservable.notifyObservers(this)
-       }
-       get maxFPS() {
-         return this._maxFPS
-       }
-       set maxFPS(UU) {
-         this._maxFPS = UU, void 0 !== UU && (this._minFrameTime = UU <= 0 ? Number.MAX_VALUE : 1e3 / UU)
-       }
-       _isOverFrameTime(UU) {
-         if (!UU || void 0 === this._maxFPS) return !1;
-         const oU = UU - this._lastFrameTime;
- ... (6 more removed lines; see GitHub link above)
+         getLeftTarget() {
+           return this._rigCameras.length < 1 ? null : this._rigCameras[0].getTarget()
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L798-L804` → after: `L319-L320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L319-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L319-L320) · [Before (L798-L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L798-L804)

```diff
-       }
-       _renderLoop(UU) {
-         this._processFrame(UU), this._activeRenderLoops.length > 0 && 0 === this._frameHandler && this._queueNewFrameForRenderLoop()
-       }
-       _renderFrame() {
-         for (let UU = 0; UU < this._activeRenderLoops.length; UU++) {
-           (0, this._activeRenderLoops[UU])()
+         getRightTarget() {
+           return this._rigCameras.length < 2 ? null : this._rigCameras[1].getTarget()
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L806-L930` → after: `L322-L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L322-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L322-L326) · [Before (L806-L930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L806-L930)

```diff
-       }
-       _renderViews() {
-         return !1
-       }
-       _queueNewFrame(UU, oU) {
-         return wU(UU, oU)
-       }
-       _queueNewFrameForRenderLoop() {
-         this.customAnimationFrameRequester ? (this.customAnimationFrameRequester.ip = this._queueNewFrame(this.customAnimationFrameRequester.renderFunction || this._boundRenderFunction, this.customAnimationFrameRequester), this._frameHandler = this.customAnimationFrameRequester.i … [truncated]
-       }
-       runRenderLoop(UU) {
-         -1 === this._activeRenderLoops.indexOf(UU) && (this._activeRenderLoops.push(UU), 1 === this._activeRenderLoops.length && 0 === this._frameHandler && this._queueNewFrameForRenderLoop())
-       }
-       getDepthBuffer() {
-         return this._depthCullingState.depthTest
-       }
- ... (109 more removed lines; see GitHub link above)
+         setCameraRigMode(uU, FU) {
+           if (this.cameraRigMode !== uU) {
+             for (; this._rigCameras.length > 0;) {
+               const UU = this._rigCameras.pop();
+               UU && UU.dispose()
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L932-L1044` → after: `L328-L332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L328-L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L328-L332) · [Before (L932-L1044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L932-L1044)

```diff
-           }), void 0, qU ? qU.offlineProvider : void 0, !0, ((UU, oU) => {
-             QU("Unable to load " + (UU && UU.responseURL, oU))
-           }))
-         } else {
-           const yU = UU => {
-             lU && !this._doNotHandleContextLost && (rU._buffer = UU), ZU(rU, JU, qU, UU, rU.invertY, oU, !1, nU, RU)
-           };
-           !eU || sU ? TU && ("string" === typeof TU.decoding || TU.close) ? yU(TU) : KU._FileToolsLoadImage(UU || "", yU, QU, qU ? qU.offlineProvider : null, CU, rU.invertY && this._features.needsInvertingBitmap ? {
-             imageOrientation: "flipY"
-           } : void 0, this) : "string" === typeof TU || TU instanceof ArrayBuffer || ArrayBuffer.isView(TU) || TU instanceof Blob ? KU._FileToolsLoadImage(TU, yU, QU, qU ? qU.offlineProvider : null, CU, rU.invertY && this._features.needsInvertingBitmap ? {
-             imageOrientation: "flipY"
-           } : void 0, this) : TU && yU(TU)
-         }
-         return rU
-       }
-       _rebuildBuffers() {
- ... (97 more removed lines; see GitHub link above)
+             if (this.cameraRigMode = uU, this._cameraRigParams = {}, this._cameraRigParams.interaxialDistance = FU.interaxialDistance || .0637, this._cameraRigParams.stereoHalfAngle = this._cameraRigParams.interaxialDistance / .0637 * (Math.PI / 180), this.cameraRigMode !== UU.RI … [truncated]
+               const UU = this.createRigCamera(this.name + "_L", 0);
+               UU && (UU._isLeftCamera = !0);
+               const uU = this.createRigCamera(this.name + "_R", 1);
+               uU && (uU._isRightCamera = !0), UU && uU && (this._rigCameras.push(UU), this._rigCameras.push(uU))
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1049-L1144` → after: `L337-L339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L337-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L337-L339) · [Before (L1049-L1144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L1049-L1144)

```diff
-         return !0
-       }
-       createRawTexture(UU, oU, yU, qU, RU, DU, VU, kU, MU, ZU, nU, TU) {
-         throw (0, PU.k)("engine.rawTexture")
-       }
-       createRawCubeTexture(UU, oU, yU, qU, RU, DU, VU, kU) {
-         throw (0, PU.k)("engine.rawTexture")
-       }
-       createRawTexture3D(UU, oU, yU, qU, RU, DU, VU, kU, MU, ZU, nU) {
-         throw (0, PU.k)("engine.rawTexture")
-       }
-       createRawTexture2DArray(UU, oU, yU, qU, RU, DU, VU, kU, MU, ZU, nU, TU) {
-         throw (0, PU.k)("engine.rawTexture")
-       }
-       _sharedInit(UU) {
-         this._renderingCanvas = UU
- ... (80 more removed lines; see GitHub link above)
+         _setRigMode(UU) {}
+         _getVRProjectionMatrix() {
+           return nU.e.PerspectiveFovLHToRef(this._cameraRigParams.vrMetrics.aspectRatioFov, this._cameraRigParams.vrMetrics.aspectRatio, this.minZ, this.ignoreCameraMaxZ ? 0 : this.maxZ, this._cameraRigParams.vrWorkMatrix, !0, this.uL().isNDCHalfZRange), this._cameraRigParams.vrW … [truncated]
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1146-L1208` → after: `L341-L342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L341-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L341-L342) · [Before (L1146-L1208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L1146-L1208)

```diff
-       }
-       static GetCompatibleTextureLoader(UU, oU) {
-         return null
-       }
-     }
-     KU._RenderPassIdCounter = 0, KU._RescalePostProcessFactory = null, KU.CollisionsEpsilon = .001, KU.QueueNewFrame = wU
-   },
-   43243: (UU, oU, yU) => {
-     yU.d(oU, {
-       c: () => qU
-     });
-     class qU {
-       static GetShadersRepository() {
-         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? qU.ShadersRepository : qU.ShadersRepositoryWGSL
-       }
-       static GetShadersStore() {
- ... (47 more removed lines; see GitHub link above)
+         setCameraRigParameter(UU, uU) {
+           this._cameraRigParams || (this._cameraRigParams = {}), this._cameraRigParams[UU] = uU, "interaxialDistance" === UU && (this._cameraRigParams.stereoHalfAngle = uU / .0637 * (Math.PI / 180))
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1210-L1230` → after: `L344-L345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L344-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L344-L345) · [Before (L1210-L1230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L1210-L1230)

```diff
-         RU.forEach(((UU, oU) => {
-           DU[UU] = oU
-         }));
-         for (const nU of MU.getAttributes(this, VU)) kU.push(nU)
-       }
-       dispose() {
-         this._uniforms = {}, this._isDisposed = !0
-       }
-       _cacheMatrix(UU, oU) {
-         const yU = this._valueCache[UU],
-           qU = oU.updateFlag;
-         if (void 0 !== yU && yU === qU) return !1;
-         const RU = oU.LVU();
-         let DU = this._matrixValueCache[UU];
-         if (void 0 !== yU && null !== yU && void 0 !== DU) {
-           let oU = !0;
- ... (5 more removed lines; see GitHub link above)
+         createRigCamera(UU, uU) {
+           return null
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1232-L2050` → after: `L347-L349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L347-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L347-L349) · [Before (L1232-L2050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L1232-L2050)

```diff
-         return void 0 === DU && (DU = this._matrixValueCache[UU] = new Float32Array(16)), DU.set(RU), this._valueCache[UU] = qU, !0
-       }
-       _cacheFloat2(UU, oU, yU) {
-         let qU = this._valueCache[UU];
-         if (!qU || 2 !== qU.length) return qU = [oU, yU], this._valueCache[UU] = qU, !0;
-         let RU = !1;
-         return qU[0] !== oU && (qU[0] = oU, RU = !0), qU[1] !== yU && (qU[1] = yU, RU = !0), RU
-       }
-       _cacheFloat3(UU, oU, yU, qU) {
-         let RU = this._valueCache[UU];
-         if (!RU || 3 !== RU.length) return RU = [oU, yU, qU], this._valueCache[UU] = RU, !0;
-         let DU = !1;
-         return RU[0] !== oU && (RU[0] = oU, DU = !0), RU[1] !== yU && (RU[1] = yU, DU = !0), RU[2] !== qU && (RU[2] = qU, DU = !0), DU
-       }
-       _cacheFloat4(UU, oU, yU, qU, RU) {
-         let DU = this._valueCache[UU];
- ... (803 more removed lines; see GitHub link above)
+         _updateRigCameras() {
+           for (let UU = 0; UU < this._rigCameras.length; UU++) this._rigCameras[UU].minZ = this.minZ, this._rigCameras[UU].maxZ = this.ignoreCameraMaxZ ? 0 : this.maxZ, this._rigCameras[UU].fov = this.fov, this._rigCameras[UU].upVector.XM(this.upVector);
+           this.cameraRigMode === UU.RIG_MODE_STEREOSCOPIC_ANAGLYPH && (this._rigCameras[0].viewport = this._rigCameras[1].viewport = this.viewport)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L2052-L2066` → after: `L351-L378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L351-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L351-L378) · [Before (L2052-L2066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L2052-L2066)

```diff
-         this._bindIndexBufferWithCache(oU)
-       }
-       _unbindVertexArrayObject() {
-         this._cachedVertexArrayObject && (this._cachedVertexArrayObject = null, this._gl.bindVertexArray(null))
-       }
-       bindBuffers(UU, oU, yU, qU) {
-         this._cachedVertexBuffers === UU && this._cachedEffectForVertexBuffers === yU || (this._cachedVertexBuffers = UU, this._cachedEffectForVertexBuffers = yU, this._bindVertexBuffersAttributes(UU, yU, qU)), this._bindIndexBufferWithCache(oU)
-       }
-       unbindInstanceAttributes() {
-         let UU;
-         for (let oU = 0, yU = this._currentInstanceLocations.length; oU < yU; oU++) {
-           const yU = this._currentInstanceBuffers[oU];
-           UU != yU && yU.references && (UU = yU, this.bindArrayBuffer(yU));
-           const qU = this._currentInstanceLocations[oU];
-           this._gl.vertexAttribDivisor(qU, 0)
+         _setupInputs() {}
+         serialize() {
+           const UU = LU.b.Serialize(this);
+           return UU.uniqueId = this.uniqueId, UU.type = this.getClassName(), this.parent && this.parent._serializeAsParent(UU), this.inputs && this.inputs.serialize(UU), LU.b.AppendSerializedAnimations(this, UU), UU.Ie = this.serializeAnimationRanges(), UU.isEnabled = this.isEnab … [truncated]
+         }
+         clone(uU) {
+           let FU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
+           const tU = LU.b.Clone(UU.GetConstructorFromName(this.getClassName(), uU, this.vY(), this.interaxialDistance, this.isStereoscopicSideBySide), this);
+           return tU.name = uU, tU.parent = FU, this.onClonedObservable.notifyObservers(tU), tU
+         }
+         YUU(UU) {
+           const uU = nU.p.Zero();
+           return this.getDirectionToRef(UU, uU), uU
+         }
+         get absoluteRotation() {
+           return this.getWorldMatrix().decompose(void 0, this._absoluteRotation), this._absoluteRotation
+ ... (12 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L2068-L2097` → after: `L380-L381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L380-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L380-L381) · [Before (L2068-L2097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L2068-L2097)

```diff
-         this._currentInstanceBuffers.length = 0, this._currentInstanceLocations.length = 0
-       }
-       releaseVertexArrayObject(UU) {
-         this._gl.deleteVertexArray(UU)
-       }
-       _releaseBuffer(UU) {
-         return UU.references--, 0 === UU.references && (this._deleteBuffer(UU), !0)
-       }
-       _deleteBuffer(UU) {
-         this._gl.deleteBuffer(UU.underlyingResource)
-       }
-       updateAndBindInstancesBuffer(UU, oU, yU) {
-         if (this.bindArrayBuffer(UU), oU && this._gl.bufferSubData(this._gl.ARRAY_BUFFER, 0, oU), void 0 !== yU[0].index) this.bindInstancesBuffer(UU, yU, !0);
-         else
-           for (let qU = 0; qU < 4; qU++) {
-             const oU = yU[qU];
- ... (14 more removed lines; see GitHub link above)
+         computeWorldMatrix() {
+           return this.getWorldMatrix()
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L2099-L2203` → after: `L383-L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L383-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L383-L385) · [Before (L2099-L2203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L2099-L2203)

```diff
-       }
-       disableInstanceAttributeByName(UU) {
-         if (!this._currentEffect) return;
-         const oU = this._currentEffect.getAttributeLocationByName(UU);
-         this.disableInstanceAttribute(oU)
-       }
-       disableInstanceAttribute(UU) {
-         let oU, yU = !1;
-         for (; - 1 !== (oU = this._currentInstanceLocations.indexOf(UU));) this._currentInstanceLocations.splice(oU, 1), this._currentInstanceBuffers.splice(oU, 1), yU = !0;
-         yU && (this._gl.vertexAttribDivisor(UU, 0), this.disableAttributeByIndex(UU))
-       }
-       disableAttributeByIndex(UU) {
-         this._gl.disableVertexAttribArray(UU), this._vertexAttribArraysEnabled[UU] = !1, this._currentBufferPointers[UU].active = !1
-       }
-       draw(UU, oU, yU, qU) {
-         this.drawElementsType(UU ? 0 : 1, oU, yU, qU)
- ... (89 more removed lines; see GitHub link above)
+         _calculateHandednessMultiplier() {
+           let UU = this.vY().useRightHandedSystem ? -1 : 1;
+           return this.parent && this.parent._getWorldMatrixDeterminant() < 0 && (UU *= -1), UU
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L2205-L5220` → after: `L387-L614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L387-L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L387-L614) · [Before (L2205-L5220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L2205-L5220)

```diff
-         const oU = (0, RU.p)(this._gl, UU);
-         return oU.engine = this, oU
-       }
-       createMaterialContext() {}
-       createDrawContext() {}
-       _finalizePipelineContext(UU) {
-         return (0, RU.i)(UU, this._gl, this.validateShaderPrograms)
-       }
-       _preparePipelineContextAsync(UU, oU, yU, qU, DU, VU, kU, MU, ZU, nU, TU) {
-         const hU = (0, RU.A)(this._gl);
-         return hU._contextWasLost = this._contextWasLost, hU.validateShaderPrograms = this.validateShaderPrograms, hU._createShaderProgramInjection = this._createShaderProgram.bind(this), hU.createRawShaderProgramInjection = this.createRawShaderProgram.bind(this), hU.createShader … [truncated]
-       }
-       _createShaderProgram(UU, oU, yU, qU) {
-         let DU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
-         return (0, RU.d)(UU, oU, yU, qU, DU)
-       }
- ... (3000 more removed lines; see GitHub link above)
+       }, (() => {
+         const gU = "function" === typeof Symbol && Symbol.metadata ? Object.create(SU[Symbol.metadata] ?? null) : void 0;
+         uU = [(0, aU.I)("position")], FU = [(0, aU.I)("upVector")], AU = [(0, aU.K)()], eU = [(0, aU.K)()], bU = [(0, aU.K)()], qU = [(0, aU.K)()], CU = [(0, aU.K)()], vU = [(0, aU.K)()], iU = [(0, aU.K)()], sU = [(0, aU.K)()], GU = [(0, aU.K)()], PU = [(0, aU.K)()], hU = [(0, aU … [truncated]
+           kind: "getter",
+           name: "orthoLeft",
+           static: !1,
+           private: !1,
+           access: {
+             has: UU => "orthoLeft" in UU,
+             get: UU => UU.orthoLeft
+           },
+           metadata: gU
+         }, null, ZU), (0, tU.j)(UU, null, eU, {
+           kind: "getter",
+           name: "orthoRight",
+           static: !1,
+ ... (212 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5222-L5224` → after: `L616-L634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L616-L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L616-L634) · [Before (L5222-L5224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L5222-L5224)

```diff
-     function AU(UU) {
-       const oU = lU.c.Parse((() => new YU), UU, null, null);
-       return void 0 !== UU.vignetteCentreX && (oU.vignetteCenterX = UU.vignetteCentreX), void 0 !== UU.vignetteCentreY && (oU.vignetteCenterY = UU.vignetteCentreY), oU
+     function bU(UU, uU) {
+       const FU = UU.type,
+         tU = eU.GetConstructorFromName(FU, UU.name, uU, UU.interaxial_distance, UU.isStereoscopicSideBySide),
+         aU = LU.b.Parse(tU, UU, uU);
+       if (void 0 !== UU.parentId && (aU._waitingParentId = UU.parentId), void 0 !== UU.parentInstanceIndex && (aU._waitingParentInstanceIndex = UU.parentInstanceIndex), aU.inputs && (aU.inputs.parse(UU), aU._setupInputs()), UU.upVector && (aU.upVector = nU.p.FromArray(UU.upVector … [truncated]
+         const uU = UU.interaxial_distance ? {
+           interaxialDistance: UU.interaxial_distance
+         } : {};
+         aU.setCameraRigMode(UU.cameraRigMode, uU)
+       }
+       if (UU.animations) {
+         for (let uU = 0; uU < UU.animations.length; uU++) {
+           const FU = UU.animations[uU],
+             tU = (0, AU.c)("BABYLON.Animation");
+           tU && aU.animations.push(tU.Parse(FU))
+         }
+ ... (3 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5228` → after: `L639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L639) · [Before (L5228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L5228)

```diff
-       QU || (QU = !0, YU.Parse = AU, lU.c._ImageProcessingConfigurationParser = AU, (0, GU.e)("BABYLON.ImageProcessingConfiguration", YU))
+       qU || (qU = !0, eU.Parse = bU)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5231` → after: `L642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L642) · [Before (L5231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L5231)

```diff
-   43514: (UU, oU, yU) => {
+   43994: (UU, uU, FU) => {
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5233` → after: `L644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L644) · [Before (L5233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L5233)

```diff
-       c: () => DU
+       e: () => aU
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5235-L5236` → after: `L646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L646) · [Before (L5235-L5236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L5235-L5236)

```diff
-     var qU = yU(41680),
-       RU = yU(43483);
+     var tU = FU(40401);
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5238-L5639` → after: `L648-L694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L648-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L648-L694) · [Before (L5238-L5639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L5238-L5639)

```diff
-       constructor(UU, oU) {
-         let yU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-           qU = arguments.length > 3 ? arguments[3] : void 0,
-           RU = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
-           DU = arguments.length > 5 ? arguments[5] : void 0;
-         this._uniformNames = [], this._valueCache = {}, this._engine = UU, this._noUBO = !UU.supportsUniformBuffers || RU, this._dynamic = yU, this._name = qU ?? "no-name", this._data = oU || [], this._uniformLocations = {}, this._uniformSizes = {}, this._uniformArraySizes = {},  … [truncated]
-       }
-       get useUbo() {
-         return !this._noUBO
-       }
-       get isSync() {
-         return !this._needSync
-       }
-       isDynamic() {
-         return this._dynamic
-       }
- ... (386 more removed lines; see GitHub link above)
+       constructor(UU, uU, FU) {
+         this._cameraPosition = uU, this._behavior = FU, this.activeInput = !1, this.speed = 1, this.CUU = 1, this.panSpeed = 1, this.rotationXSpeed = 1, this.rotationYSpeed = 1, this._zoomSpeedMultiplier = 1, this._panSpeedMultiplier = 1, this.zoomInertia = .9, this.panInertia =  … [truncated]
+       }
+       computeCurrentFrameDeltas() {
+         const UU = this._scene.uL().getDeltaTime(),
+           uU = this._getEffectiveDeltaMs(UU);
+         if (0 === this._zoomVelocity && 0 === this.zoomAccumulatedPixels && 0 === this._panVelocity.x && 0 === this._panVelocity.y && 0 === this._panVelocity.z && 0 === this.panAccumulatedPixels.x && 0 === this.panAccumulatedPixels.y && 0 === this.panAccumulatedPixels.z && 0 ===  … [truncated]
+         this.panDeltaCurrentFrame.xFU(0), this.rotationDeltaCurrentFrame.xFU(0), this.zoomDeltaCurrentFrame = 0;
+         (this.panAccumulatedPixels.lengthSquared() > 0 || this.rotationAccumulatedPixels.lengthSquared() > 0 || 0 !== this.zoomAccumulatedPixels) && this._behavior?.isInterpolating && this._behavior.stopAllAnimations(), this._panVelocity.lFU(this._calculateCurrentVelocity(this._p … [truncated]
+       }
+       resetRotationVelocity() {
+         this._rotationVelocity.xFU(0), this.rotationAccumulatedPixels.xFU(0)
+       }
+       resetPanVelocity() {
+         this._panVelocity.xFU(0), this.panAccumulatedPixels.xFU(0)
+       }
+ ... (31 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5641-L5642` → after: `L696-L704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L696-L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L696-L704) · [Before (L5641-L5642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L5641-L5642)

```diff
-       setTexture(UU, oU) {
-         this._currentEffect.setTexture(UU, oU)
+     }
+   },
+   44001: (UU, uU, FU) => {
+     FU.d(uU, {
+       b: () => tU
+     });
+     class tU {
+       constructor(UU, uU) {
+         this.inputMap = [], this.handlers = UU, this._createDefaultEntries = uU, this.resetInputMap()
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5644-L5645` → after: `L706-L709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L706-L709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L706-L709) · [Before (L5644-L5645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L5644-L5645)

```diff
-       setTextureArray(UU, oU) {
-         this._currentEffect.setTextureArray(UU, oU)
+       resolveInteraction(UU, uU) {
+         for (const FU of this.inputMap)
+           if (FU.source === UU && this._entryMatches(FU, uU)) return FU;
+         return null
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5647-L5648` → after: `L711-L712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L711-L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L711-L712) · [Before (L5647-L5648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L5647-L5648)

```diff
-       bindTexture(UU, oU) {
-         this._currentEffect._bindTexture(UU, oU)
+       resetInputMap() {
+         this.inputMap = this._createDefaultEntries?.() ?? []
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5650-L5651` → after: `L714-L719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L714-L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L714-L719) · [Before (L5650-L5651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L5650-L5651)

```diff
-       updateUniformDirectly(UU, oU) {
-         this.updateUniform(UU, oU, oU.length), this.update()
+       getEntry(UU, uU, FU) {
+         const tU = this.inputMap;
+         for (let aU = 0; aU < tU.length; aU++) {
+           const gU = tU[aU];
+           if (gU.source === UU && gU.interaction === uU && this._entryConditionsMatch(gU, FU)) return gU
+         }
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5653-L5654` → after: `L721-L728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L721-L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L721-L728) · [Before (L5653-L5654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L5653-L5654)

```diff
-       bindToEffect(UU, oU) {
-         this._currentEffect = UU, this._currentEffectName = oU
+       getEntries(UU, uU, FU) {
+         const tU = [],
+           aU = this.inputMap;
+         for (let gU = 0; gU < aU.length; gU++) {
+           const pU = aU[gU];
+           pU.source === UU && pU.interaction === uU && this._entryConditionsMatch(pU, FU) && tU.push(pU)
+         }
+         return tU
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5656-L5657` → after: `L730-L759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L730-L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L730-L759) · [Before (L5656-L5657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L5656-L5657)

```diff
-       bindUniformBuffer() {
-         !this._noUBO && this._buffer && this._currentEffect && this._currentEffect.bindUniformBuffer(this._buffer, this._currentEffectName)
+       addEntry(UU) {
+         const uU = this._entrySpecificity(UU);
+         let FU = this.inputMap.length;
+         for (let tU = 0; tU < this.inputMap.length; tU++)
+           if (this._entrySpecificity(this.inputMap[tU]) < uU) {
+             FU = tU;
+             break
+           } this.inputMap.splice(FU, 0, UU)
+       }
+       setInteraction(UU, uU, FU) {
+         const tU = this.resolveInteraction(UU, uU);
+         return tU && this._entryCoversAllConditionsOf(tU, uU) ? (tU.interaction = FU, !0) : (this.addEntry({
+           source: UU,
+           ...uU ?? {},
+           interaction: FU
+         }), !0)
+ ... (14 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5659-L5660` → after: `L761-L768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L761-L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L761-L768) · [Before (L5659-L5660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L5659-L5660)

```diff
-       unbindEffect() {
-         this._currentEffect = void 0, this._currentEffectName = void 0
+       setInteractions(UU, uU, FU) {
+         let tU = 0;
+         const aU = this.inputMap;
+         for (let gU = 0; gU < aU.length; gU++) {
+           const pU = aU[gU];
+           pU.source === UU && this._entryMatches(pU, uU) && (pU.interaction = FU, tU++)
+         }
+         return tU
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5662-L5665` → after: `L770-L796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L770-L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L770-L796) · [Before (L5662-L5665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L5662-L5665)

```diff
-       setDataBuffer(UU) {
-         if (!this._buffers) return this._buffer === UU;
-         for (let oU = 0; oU < this._buffers.length; ++oU) {
-           if (this._buffers[oU][0] === UU) return this._bufferIndex = oU, this._buffer = UU, this._createBufferOnWrite = !1, this._currentEffect = void 0, this._buffers.length > 1 && this._buffers[oU][1] && (this._bufferData.set(this._buffers[oU][1]), this._dataGeneration++), thi … [truncated]
+       _entryMatches(UU, uU) {
+         switch (UU.source) {
+           case "pointer":
+             return (void 0 === UU.button || UU.button === uU?.button) && this._matchModifiers(UU.modifiers, uU?.modifiers);
+           case "wheel":
+             return this._matchModifiers(UU.modifiers, uU?.modifiers);
+           case "touch":
+             return void 0 === UU.touchCount || UU.touchCount === uU?.touchCount;
+           case "keyboard":
+             return (void 0 === UU.key || (Array.isArray(UU.key) ? -1 !== UU.key.indexOf(uU?.key ?? -1) : UU.key === uU?.key)) && this._matchModifiers(UU.modifiers, uU?.modifiers)
+         }
+       }
+       _entryConditionsMatch(UU, uU) {
+         if (!uU) return !0;
+         switch (UU.source) {
+           case "pointer":
+ ... (11 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5669-L5670` → after: `L799-L801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L799-L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L799-L801) · [Before (L5669-L5670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L5669-L5670)

```diff
-       has(UU) {
-         return void 0 !== this._uniformLocations[UU]
+       _entrySpecificity(UU) {
+         let uU = 0;
+         return "button" in UU && void 0 !== UU.button && uU++, "key" in UU && void 0 !== UU.key && uU++, "touchCount" in UU && void 0 !== UU.touchCount && uU++, "modifiers" in UU && UU.modifiers && uU++, uU
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5672-L5683` → after: `L803-L808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L803-L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L803-L808) · [Before (L5672-L5683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L5672-L5683)

```diff
-       dispose() {
-         if (this._noUBO) return;
-         const UU = this._engine._uniformBuffers,
-           oU = UU.indexOf(this);
-         if (-1 !== oU && (UU[oU] = UU[UU.length - 1], UU.pop()), this._trackUBOsInFrame && this._buffers) {
-           this._resetOwnerSlots();
-           for (let UU = 0; UU < this._buffers.length; ++UU) {
-             const oU = this._buffers[UU][0];
-             this._engine._releaseBuffer(oU)
-           }
-           this._buffers = [], this._buffer = null, this._bufferIndex = -1
-         } else this._buffer && this._engine._releaseBuffer(this._buffer) && (this._buffer = null)
+       _matchModifiers(UU, uU) {
+         return !UU || (void 0 === UU.ctrl || UU.ctrl === (uU?.ctrl ?? !1)) && ((void 0 === UU.shift || UU.shift === (uU?.shift ?? !1)) && (void 0 === UU.alt || UU.alt === (uU?.alt ?? !1)))
+       }
+       _entryModifiersMatch(UU, uU) {
+         if (!uU) return !UU;
+         return void 0 !== uU.ctrl || void 0 !== uU.shift || void 0 !== uU.alt ? (void 0 === uU.ctrl || UU?.ctrl === uU.ctrl) && ((void 0 === uU.shift || UU?.shift === uU.shift) && (void 0 === uU.alt || UU?.alt === uU.alt)) : !UU || void 0 === UU.ctrl && void 0 === UU.shift && voi … [truncated]
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5688` → after: `L812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L812) · [Before (L5688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L5688)

```diff
-   43304: (UU, oU, yU) => {
+   43968: (UU, uU, FU) => {
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5690` → after: `L814-L815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L814-L815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L814-L815) · [Before (L5690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L5690)

```diff
-       d: () => RU
+       d: () => bU,
+       e: () => LU
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5692-L5699` → after: `L817-L1071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L817-L1071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L817-L1071) · [Before (L5692-L5699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L5692-L5699)

```diff
-     var qU = yU(43312);
-     class RU extends qU.c {
-       constructor(UU) {
-         super(), this._buffer = UU
-       }
-       get underlyingResource() {
-         return this._buffer
-       }
+     var tU = FU(43768),
+       aU = FU(43775),
+       gU = FU(43972),
+       pU = FU(40401),
+       nU = FU(40409),
+       NU = FU(43986),
+       dU = FU(43979),
+       AU = FU(43994),
+       oU = FU(44001);
+     class WU extends AU.e {
+       constructor(UU, uU, FU) {
+         super(UU, uU, FU), this.input = new oU.b({
+           translate: (UU, uU, FU) => {
+             this.panAccumulatedPixels.x += UU, this.panAccumulatedPixels.y += uU, this.panAccumulatedPixels.z += FU
+           },
+           rotate: (UU, uU) => {
+ ... (239 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5702` → after: `L1074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L1074) · [Before (L5702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L5702)

```diff
-   43395: (UU, oU, yU) => {
+   43730: (UU, uU, FU) => {
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5704-L5705` → after: `L1076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L1076) · [Before (L5704-L5705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L5704-L5705)

```diff
-       c: () => MU,
-       d: () => ZU
+       b: () => gU
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5707-L5729` → after: `L1078-L1079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1078-L1079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L1078-L1079) · [Before (L5707-L5729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L5707-L5729)

```diff
-     const qU = "__bjs_serializable__",
-       RU = new WeakMap;
- 
-     function DU(UU, oU) {
-       return Object.prototype.hasOwnProperty.call(UU, oU)
-     }
-     const VU = function() {
-       let UU = Symbol.metadata;
-       return UU || (UU = Symbol("Symbol.metadata"), Object.defineProperty(Symbol, "metadata", {
-         configurable: !0,
-         writable: !0,
-         value: UU
-       })), UU
-     }();
- 
-     function kU(UU) {
- ... (7 more removed lines; see GitHub link above)
+     var tU = FU(43673);
+     let aU = !1;
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5731-L5745` → after: `L1081-L1096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1081-L1096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L1081-L1096) · [Before (L5731-L5745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L5731-L5745)

```diff
-     function ZU(UU) {
-       const oU = kU(UU),
-         yU = oU ? oU[VU] : void 0;
-       if (!yU) return {};
-       const MU = RU.get(yU);
-       if (MU) return MU;
-       const ZU = {},
-         nU = [];
-       let TU = yU;
-       for (; TU;) nU.push(TU), TU = Object.getPrototypeOf(TU);
-       for (const RU of nU)
-         if (DU(RU, qU)) {
-           const UU = RU[qU];
-           for (const oU in UU) ZU[oU] = UU[oU]
-         } return RU.set(yU, ZU), ZU
+     function gU() {
+       aU || (aU = !0, tU.b.prototype.getInputElement = function() {
+         return this._renderingCanvas
+       }, tU.b.prototype.getRenderingCanvasClientRect = function() {
+         return this._renderingCanvas ? this._renderingCanvas.getBoundingClientRect() : null
+       }, tU.b.prototype.getInputElementClientRect = function() {
+         return this._renderingCanvas ? this.getInputElement().getBoundingClientRect() : null
+       }, tU.b.prototype.getAspectRatio = function(UU) {
+         let uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         const FU = UU.viewport;
+         return this.getRenderWidth(uU) * FU.width / (this.getRenderHeight(uU) * FU.height)
+       }, tU.b.prototype.getScreenAspectRatio = function() {
+         return this.getRenderWidth(!0) / this.getRenderHeight(!0)
+       }, tU.b.prototype._verifyPointerLock = function() {
+         this._onPointerLockChange?.()
+       })
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5748` → after: `L1099-L1116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1099-L1116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L1099-L1116) · [Before (L5748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L5748)

```diff
-   43388: (UU, oU, yU) => {
+   43805: (UU, uU, FU) => {
+     var tU = FU(43673),
+       aU = FU(43811);
+     let gU = !1;
+     gU || (gU = !0, (0, aU.t)(), tU.b.prototype._loadFileAsync = async function(UU, uU, FU) {
+       return await new Promise(((tU, aU) => {
+         this._loadFile(UU, (UU => {
+           tU(UU)
+         }), void 0, uU, FU, ((UU, uU) => {
+           aU(uU)
+         }))
+       }))
+     })
+   },
+   43799: (UU, uU, FU) => {
+     (0, FU(43733).b)()
+ ... (2 more added lines; see GitHub link above)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5750-L5763` → after: `L1118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L1118) · [Before (L5750-L5763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L5750-L5763)

```diff
-       B: () => kU,
-       F: () => nU,
-       J: () => TU,
-       L: () => VU,
-       b: () => FU,
-       f: () => DU,
-       g: () => KU,
-       i: () => PU,
-       m: () => MU,
-       q: () => pU,
-       r: () => ZU,
-       u: () => CU,
-       y: () => hU,
-       z: () => mU
+       b: () => gU
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5765-L5777` → after: `L1120-L1121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1120-L1121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L1120-L1121) · [Before (L5765-L5777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L5765-L5777)

```diff
-     var qU = yU(43395);
- 
-     function RU(UU, oU) {
-       return (yU, RU) => {
-         if (!RU.metadata) return;
-         const DU = String(RU.name),
-           VU = (0, qU.c)(RU.metadata);
-         VU[DU] || (VU[DU] = {
-           type: UU,
-           sourceName: oU
-         })
-       }
-     }
+     var tU = FU(43673);
+     let aU = !1;
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5779-L5793` → after: `L1123-L1140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1123-L1140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L1123-L1140) · [Before (L5779-L5793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L5779-L5793)

```diff
-     function DU(UU) {
-       return function(UU) {
-         let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-         return (yU, qU) => {
-           const RU = oU || "_" + String(qU.name);
-           return {
-             init(UU) {
-               return void 0 === UU && RU in this || (this[RU] = UU), UU
-             },
-             get() {
-               return this[RU]
-             },
-             set(oU) {
-               "function" === typeof this[RU]?.equals && this[RU].equals(oU) || this[RU] !== oU && (this[RU] = oU, this[UU]())
-             }
+     function gU() {
+       aU || (aU = !0, tU.b.prototype.getRenderPassNames = function() {
+         return this._renderPassNames
+       }, tU.b.prototype.getCurrentRenderPassName = function() {
+         return this._renderPassNames[this.currentRenderPassId]
+       }, tU.b.prototype.createRenderPassId = function(UU) {
+         const uU = ++tU.b._RenderPassIdCounter;
+         return this._renderPassNames[uU] = UU ?? "NONAME", uU
+       }, tU.b.prototype.releaseRenderPassId = function(UU) {
+         this._renderPassNames[UU] = void 0;
+         for (let uU = 0; uU < this.scenes.length; ++uU) {
+           const FU = this.scenes[uU];
+           for (let uU = 0; uU < FU.meshes.length; ++uU) {
+             const tU = FU.meshes[uU];
+             if (tU._releaseRenderPassId(UU), tU.LJ)
+               for (let uU = 0; uU < tU.LJ.length; ++uU) {
+ ... (2 more added lines; see GitHub link above)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5796-L5859` → after: `L1143-L1144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1143-L1144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L1143-L1144) · [Before (L5796-L5859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L5796-L5859)

```diff
-       }(UU, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
-     }
- 
-     function VU(UU) {
-       return RU(0, UU)
-     }
- 
-     function kU(UU) {
-       return RU(1, UU)
-     }
- 
-     function MU(UU) {
-       return RU(2, UU)
-     }
- 
-     function ZU(UU) {
- ... (48 more removed lines; see GitHub link above)
+         this._onReleaseRenderPassObservable?.notifyObservers(UU)
+       })
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5862-L5871` → after: `L1160-L1167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1160-L1167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L1160-L1167) · [Before (L5862-L5871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L5862-L5871)

```diff
-     function FU(UU) {
-       let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-       return (yU, qU) => {
-         const RU = oU || "_" + String(qU.name);
-         return {
-           get() {
-             return this[RU]?.value
-           },
-           set(oU) {
-             "function" === typeof this[RU]?.value?.equals && this[RU].value.equals(oU) || this[RU].value !== oU && (this[RU].value = oU, this[UU]())
+     function gU() {
+       aU || (aU = !0, tU.ThinEngine.prototype.setAlphaMode = function(UU) {
+         let uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+           FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+         if (this._alphaMode[FU] === UU) {
+           if (!uU) {
+             const uU = 0 === UU;
+             this.depthCullingState.depthMask !== uU && (this.depthCullingState.depthMask = uU)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5874-L5880` → after: `L1171-L1173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1171-L1173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L1171-L1173) · [Before (L5874-L5880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L5874-L5880)

```diff
-       }
-     }
-     KU.filter = function(UU) {
-       return (oU, yU) => wU(oU, yU, ((oU, yU) => function() {
-         for (var qU = arguments.length, RU = new Array(qU), DU = 0; DU < qU; DU++) RU[DU] = arguments[DU];
-         return UU(...RU) ? oU(...RU) : yU.apply(this, RU)
-       }))
+         const tU = 0 === UU;
+         this._alphaState.setAlphaBlend(!tU, FU), this._alphaState.setAlphaMode(UU, FU), uU || (this.depthCullingState.depthMask = tU), this._alphaMode[FU] = UU
+       })
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5883-L5921` → after: `L1176-L1191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1176-L1191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L1176-L1191) · [Before (L5883-L5921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L5883-L5921)

```diff
-   43411: (UU, oU, yU) => {
-     yU.d(oU, {
-       c: () => ZU
-     });
-     var qU = yU(43262),
-       RU = yU(43416),
-       DU = yU(40088),
-       VU = yU(39975),
-       kU = yU(43395);
-     const MU = function(UU, oU, yU) {
-       let qU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
-       const DU = UU();
-       RU.e && RU.e.HasTags(oU) && RU.e.AddTagsTo(DU, RU.e.GetTags(oU, !0));
-       const VU = (0, kU.d)(DU),
-         MU = {};
-       for (const RU in VU) {
- ... (23 more removed lines; see GitHub link above)
+   43746: (UU, uU, FU) => {
+     var tU = FU(43616),
+       aU = FU(42047),
+       gU = FU(43626),
+       pU = FU(43750),
+       nU = FU(43714);
+     class NU extends pU.b {
+       setDepthStencilTexture(UU) {
+         let uU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         if (super.setDepthStencilTexture(UU, uU), !UU) return;
+         const FU = this._engine,
+           tU = this._context,
+           aU = UU._hardwareTexture;
+         if (aU && UU._autoMSAAManagement && this._MSAAFramebuffer) {
+           const uU = FU._currentFramebuffer;
+           FU._bindUnboundFramebuffer(this._MSAAFramebuffer), tU.framebufferRenderbuffer(tU.FRAMEBUFFER, (0, nU.d)(UU.format) ? tU.DEPTH_STENCIL_ATTACHMENT : tU.DEPTH_ATTACHMENT, tU.RENDERBUFFER, aU.getMSAARenderBuffer()), FU._bindUnboundFramebuffer(uU)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5924-L5934` → after: `L1194-L1195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1194-L1195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L1194-L1195) · [Before (L5924-L5934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L5924-L5934)

```diff
-       return DU
-     };
-     class ZU {
-       static AppendSerializedAnimations(UU, oU) {
-         if (UU.animations) {
-           oU.animations = [];
-           for (let yU = 0; yU < UU.animations.length; yU++) {
-             const qU = UU.animations[yU];
-             oU.animations.push(qU.serialize())
-           }
-         }
+       constructor(UU, uU, FU, tU, aU) {
+         super(UU, uU, FU, tU), this._framebuffer = null, this._depthStencilBuffer = null, this._MSAAFramebuffer = null, this._colorTextureArray = null, this._depthStencilTextureArray = null, this._disposeOnlyFramebuffers = !1, this._currentLOD = 0, this._context = aU
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5936-L5966` → after: `L1197-L1246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1197-L1246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L1197-L1246) · [Before (L5936-L5966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L5936-L5966)

```diff
-       static Serialize(UU, oU) {
-         oU || (oU = {}), RU.e && (oU.tags = RU.e.GetTags(UU));
-         const yU = (0, kU.d)(UU);
-         for (const qU in yU) {
-           const RU = yU[qU],
-             DU = RU.sourceName || qU,
-             VU = RU.type,
-             kU = UU[qU];
-           if (void 0 !== kU && null !== kU && ("uniqueId" !== qU || ZU.AllowLoadingUniqueId)) switch (VU) {
-             case 0:
-               Array.isArray(kU) ? oU[DU] = kU.slice() : oU[DU] = kU;
-               break;
-             case 1:
-             case 3:
-             case 7:
-             case 9:
- ... (15 more removed lines; see GitHub link above)
+       _cloneRenderTargetWrapper() {
+         let UU;
+         return this._colorTextureArray && this._depthStencilTextureArray ? (UU = this._engine.createMultiviewRenderTargetTexture(this.width, this.height), UU.texture.isReady = !0) : UU = super._cloneRenderTargetWrapper(), UU
+       }
+       _swapRenderTargetWrapper(UU) {
+         super._swapRenderTargetWrapper(UU), UU._framebuffer = this._framebuffer, UU._depthStencilBuffer = this._depthStencilBuffer, UU._MSAAFramebuffer = this._MSAAFramebuffer, UU._colorTextureArray = this._colorTextureArray, UU._depthStencilTextureArray = this._depthStencilTextu … [truncated]
+       }
+       createDepthStencilTexture() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+           uU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
+           FU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+           tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
+           aU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 14,
+           gU = arguments.length > 5 ? arguments[5] : void 0;
+         if (this._depthStencilBuffer) {
+           const UU = this._engine,
+ ... (34 more added lines; see GitHub link above)
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5968` → after: `L1248-L1252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1248-L1252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L1248-L1252) · [Before (L5968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L5968)

```diff
-         return oU
+         if (UU._autoMSAAManagement && this._MSAAFramebuffer) {
+           const UU = this._context;
+           pU._bindUnboundFramebuffer(this._MSAAFramebuffer), UU.framebufferRenderbuffer(UU.FRAMEBUFFER, NU, UU.RENDERBUFFER, aU.getMSAARenderBuffer())
+         }
+         pU._bindUnboundFramebuffer(nU)
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5970-L6022` → after: `L1254-L1264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1254-L1264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L1254-L1264) · [Before (L5970-L6022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L5970-L6022)

```diff
-       static ParseProperties(UU, oU, yU, qU) {
-         qU || (qU = "");
-         const RU = (0, kU.d)(oU);
-         for (const kU in RU) {
-           const MU = RU[kU],
-             nU = UU[MU.sourceName || kU],
-             TU = MU.type;
-           if (void 0 !== nU && null !== nU && ("uniqueId" !== kU || ZU.AllowLoadingUniqueId)) {
-             const UU = oU;
-             switch (TU) {
-               case 0:
-                 UU[kU] = nU;
-                 break;
-               case 1:
-                 yU && (UU[kU] = ZU._TextureParser(nU, yU, qU));
-                 break;
- ... (37 more removed lines; see GitHub link above)
+       setTexture(UU) {
+         let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+           FU = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
+         super.setTexture(UU, uU, FU), this._bindTextureRenderTarget(UU, uU)
+       }
+       setLayerAndFaceIndices(UU, uU) {
+         if (super.setLayerAndFaceIndices(UU, uU), !this.textures || !this.layerIndices || !this.faceIndices) return;
+         const FU = this._attachments?.length ?? this.textures.length;
+         for (let tU = 0; tU < FU; tU++) {
+           const UU = this.textures[tU];
+           UU && (UU.is2DArray || UU.is3D ? this._bindTextureRenderTarget(UU, tU, this.layerIndices[tU]) : UU.isCube ? this._bindTextureRenderTarget(UU, tU, this.faceIndices[tU]) : this._bindTextureRenderTarget(UU, tU))
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6025-L6028` → after: `L1267-L1273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1267-L1273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L1267-L1273) · [Before (L6025-L6028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L6025-L6028)

```diff
-       static Parse(UU, oU, yU) {
-         let qU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
-         const DU = UU();
-         return RU.e && RU.e.AddTagsTo(DU, oU.tags), ZU.ParseProperties(oU, DU, yU, qU), DU
+       setLayerAndFaceIndex() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+           uU = arguments.length > 1 ? arguments[1] : void 0,
+           FU = arguments.length > 2 ? arguments[2] : void 0;
+         if (super.setLayerAndFaceIndex(UU, uU, FU), !this.textures || !this.layerIndices || !this.faceIndices) return;
+         const tU = this.textures[UU];
+         tU.is2DArray || tU.is3D ? this._bindTextureRenderTarget(this.textures[UU], UU, this.layerIndices[UU]) : tU.isCube && this._bindTextureRenderTarget(this.textures[UU], UU, this.faceIndices[UU])
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6030-L6031` → after: `L1275-L1278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1275-L1278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L1275-L1278) · [Before (L6030-L6031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L6030-L6031)

```diff
-       static Clone(UU, oU) {
-         return MU(UU, oU, !1, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {})
+       resolveMSAATextures() {
+         const UU = this._engine,
+           uU = UU._currentFramebuffer;
+         UU._bindUnboundFramebuffer(this._MSAAFramebuffer), super.resolveMSAATextures(), UU._bindUnboundFramebuffer(uU)
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6033-L6034` → after: `L1280-L1283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1280-L1283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L1280-L1283) · [Before (L6033-L6034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L6033-L6034)

```diff
-       static Instanciate(UU, oU) {
-         return MU(UU, oU, !0)
+       dispose() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._disposeOnlyFramebuffers;
+         const uU = this._context;
+         UU || (this._colorTextureArray && (this._context.deleteTexture(this._colorTextureArray), this._colorTextureArray = null), this._depthStencilTextureArray && (this._context.deleteTexture(this._depthStencilTextureArray), this._depthStencilTextureArray = null)), this._framebu … [truncated]
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6037-L6045` → after: `L1286-L1361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1286-L1361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L1286-L1361) · [Before (L6037-L6045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L6037-L6045)

```diff
-     ZU.AllowLoadingUniqueId = !1, ZU._ImageProcessingConfigurationParser = UU => {
-       throw (0, qU.k)("ImageProcessingConfiguration")
-     }, ZU._FresnelParametersParser = UU => {
-       throw (0, qU.k)("FresnelParameters")
-     }, ZU._ColorCurvesParser = UU => {
-       throw (0, qU.k)("ColorCurves")
-     }, ZU._TextureParser = (UU, oU, yU) => {
-       throw (0, qU.k)("Texture")
-     }
+     let dU = !1;
+     dU || (dU = !0, gU.ThinEngine.prototype._createHardwareRenderTargetWrapper = function(UU, uU, FU) {
+       const tU = new NU(UU, uU, FU, this, this._gl);
+       return this._renderTargetWrapperCache.push(tU), tU
+     }, gU.ThinEngine.prototype.createRenderTargetTexture = function(UU, uU) {
+       const FU = this._createHardwareRenderTargetWrapper(!1, !1, UU);
+       let tU, aU, gU = !0,
+         pU = !1,
+         nU = !1,
+         NU = 1;
+       void 0 !== uU && "object" === typeof uU && (gU = uU.generateDepthBuffer ?? !0, pU = !!uU.generateStencilBuffer, nU = !!uU.noColorAttachment, tU = uU.colorAttachment, NU = uU.samples ?? 1, aU = uU.label);
+       const dU = tU || (nU ? null : this._createInternalTexture(UU, uU, !0, 5)),
+         AU = UU.width || UU,
+         oU = UU.height || UU,
+         WU = this._currentFramebuffer,
+         KU = this._gl,
+ ... (60 more added lines; see GitHub link above)
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6047` → after: `L1363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L1363) · [Before (L6047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L6047)

```diff
-   43340: (UU, oU, yU) => {
+   43605: (UU, uU, FU) => {
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6049` → after: `L1365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L1365) · [Before (L6049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L6049)

```diff
-       c: () => RU
+       d: () => tU.b
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6051-L6054` → after: `L1367-L1604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1367-L1604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L1367-L1604) · [Before (L6051-L6054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L6051-L6054)

```diff
-     var qU = yU(43290);
-     class RU {
-       get min() {
-         return this._min
+     var tU = FU(43614);
+     (0, FU(43739).e)();
+     var aU = FU(43626);
+     let gU = !1;
+     ! function() {
+       if (gU) return;
+       gU = !0;
+       const UU = new WeakMap,
+         uU = new WeakMap,
+         FU = new WeakMap,
+         tU = new WeakMap;
+       aU.ThinEngine.prototype.getAlphaToCoverage = function() {
+         return UU.get(this) ?? !1
+       }, aU.ThinEngine.prototype.setAlphaToCoverage = function(FU) {
+         (UU.get(this) !== FU || this._gl && uU.get(this) !== this._gl) && (UU.set(this, FU), this._gl && (FU ? this._gl.enable(this._gl.SAMPLE_ALPHA_TO_COVERAGE) : this._gl.disable(this._gl.SAMPLE_ALPHA_TO_COVERAGE), uU.set(this, this._gl)))
+       }, Object.defineProperty(aU.ThinEngine.prototype, "currentSampleCount", {
+ ... (222 more added lines; see GitHub link above)
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6056-L6057` → after: `L1606-L1816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1606-L1816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L1606-L1816) · [Before (L6056-L6057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L6056-L6057)

```diff
-       get max() {
-         return this._max
+     });
+     FU(43746);
+     let KU = !1;
+     KU || (KU = !0, aU.ThinEngine.prototype.setDepthStencilTexture = function(UU, uU, FU, tU) {
+       void 0 !== UU && (uU && (this._boundUniforms[UU] = uU), FU && FU.depthStencilTexture ? this._setTexture(UU, FU, !1, !0, tU) : this._setTexture(UU, null, void 0, void 0, tU))
+     });
+     let xU = !1;
+     xU || (xU = !0, aU.ThinEngine.prototype.createRenderTargetCubeTexture = function(UU, uU) {
+       const FU = this._createHardwareRenderTargetWrapper(!1, !0, UU),
+         tU = {
+           generateMipMaps: !0,
+           generateDepthBuffer: !0,
+           generateStencilBuffer: !1,
+           type: 0,
+           samplingMode: 3,
+           format: 5,
+ ... (195 more added lines; see GitHub link above)
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6059-L6060` → after: `L1818-L1841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1818-L1841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L1818-L1841) · [Before (L6059-L6060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L6059-L6060)

```diff
-       get average() {
-         return this._average
+       return this._createDepthStencilTexture(UU, uU, FU)
+     });
+     FU(43805), FU(43836);
+     let EU = !1;
+     EU || (EU = !0, aU.ThinEngine.prototype.enableScissor = function(UU, uU, FU, tU) {
+       const aU = this._gl;
+       aU.enable(aU.SCISSOR_TEST), aU.scissor(UU, uU, FU, tU)
+     }, aU.ThinEngine.prototype.disableScissor = function() {
+       const UU = this._gl;
+       UU.disable(UU.SCISSOR_TEST)
+     })
+   },
+   43614: (UU, uU, FU) => {
+     FU.d(uU, {
+       b: () => iU
+     });
+ ... (8 more added lines; see GitHub link above)
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6062-L6063` → after: `L1843-L1851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1843-L1851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L1843-L1851) · [Before (L6062-L6063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L6062-L6063)

```diff
-       get lastSecAverage() {
-         return this._lastSecAverage
+       sampleFrame() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : pU.b.Now;
+         if (this._enabled) {
+           if (null != this._lastFrameTimeMs) {
+             const uU = UU - this._lastFrameTimeMs;
+             this._rollingFrameTime.add(uU)
+           }
+           this._lastFrameTimeMs = UU
+         }
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6065-L6066` → after: `L1853-L1854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1853-L1854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L1853-L1854) · [Before (L6065-L6066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L6065-L6066)

```diff
-       get current() {
-         return this._current
+       get averageFrameTime() {
+         return this._rollingFrameTime.average
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6068-L6069` → after: `L1856-L1857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1856-L1857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L1856-L1857) · [Before (L6068-L6069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L6068-L6069)

```diff
-       get total() {
-         return this._totalAccumulated
+       get averageFrameTimeVariance() {
+         return this._rollingFrameTime.variance
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6071-L6072` → after: `L1859-L1860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1859-L1860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L1859-L1860) · [Before (L6071-L6072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L6071-L6072)

```diff
-       get count() {
-         return this._totalValueCount
+       get instantaneousFrameTime() {
+         return this._rollingFrameTime.history(0)
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6074-L6075` → after: `L1862-L1863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1862-L1863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L1862-L1863) · [Before (L6074-L6075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L6074-L6075)

```diff
-       constructor() {
-         this._startMonitoringTime = 0, this._min = 0, this._max = 0, this._hasResult = !1, this._hasCurrentValue = !1, this._average = 0, this._lastSecAverage = 0, this._current = 0, this._totalValueCount = 0, this._totalAccumulated = 0, this._lastSecAccumulated = 0, this._lastSe … [truncated]
+       get averageFPS() {
+         return 1e3 / this._rollingFrameTime.average
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6077-L6078` → after: `L1865-L1867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1865-L1867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L1865-L1867) · [Before (L6077-L6078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L6077-L6078)

```diff
-       fetchNewFrame() {
-         this._totalValueCount++, this._current = 0, this._hasCurrentValue = RU.Enabled, this._lastSecValueCount++
+       get instantaneousFPS() {
+         const UU = this._rollingFrameTime.history(0);
+         return 0 === UU ? 0 : 1e3 / UU
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6080-L6081` → after: `L1869-L1870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1869-L1870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L1869-L1870) · [Before (L6080-L6081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L6080-L6081)

```diff
-       addCount(UU, oU) {
-         RU.Enabled && (this._current += UU, this._hasCurrentValue = !0, oU && this._fetchResult())
+       get isSaturated() {
+         return this._rollingFrameTime.isSaturated()
```
