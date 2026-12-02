# Changed — Bundle Modifications Report (Part 014 / 083)

- **Updated at**: `2026-12-03T00:33 JST`
- **Part**: `14 / 83` (**298** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 013](part-013.md) · [Part 015 →](part-015.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/243.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/243.js` (41 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7)

#### 21. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L186-L213` → after: `L648-L652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L648-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/243.js#L648-L652) · [Before (L186-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/243.js#L186-L213)

```diff
-     async function mV(VV, XV, PV, tV) {
-       if (AV) return !1;
-       let pV;
-       AV = !0;
-       try {
-         pV = await async function(VV) {
-           const {
-             newPlayerDeal: XV,
-             counted: PV
-           } = await (0, sV.postJsonWithMetricsCookiesAndJsonResponse)(`${eV.clientSideServerUrls.indexUrl}/index/new-player-deal/shown`, {
-             shownCount: VV
-           }, {
-             retries: 1
-           });
-           return {
-             newPlayerDeal: XV,
- ... (12 more removed lines; see GitHub link above)
+ 
+     function dU(UU, oU) {
+       return BU(18, oU, ((oU, yU) => {
+         oU.fillStyle = UU, oU.beginPath(), oU.moveTo(yU / 2, 0), oU.lineTo(.85 * yU, .55 * yU), oU.lineTo(yU / 2, yU), oU.lineTo(.2 * yU, .45 * yU), oU.closePath(), oU.fill(), oU.fillStyle = "rgba(255,255,255,0.55)", oU.beginPath(), oU.moveTo(yU / 2, 0), oU.lineTo(.6 * yU, .5 * y … [truncated]
+       }))
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L217-L291` → after: `L655-L662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L655-L662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/243.js#L655-L662) · [Before (L217-L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/243.js#L217-L291)

```diff
-     function XX(VV, XV, PV, pV, fV) {
-       var IV;
-       const {
-         gameState: SV
-       } = (0, kV.k)(["gameState"]), bV = "landingPage" === SV, {
-         pointing: LV
-       } = (0, lV.f)(), TV = (0, tV.useRef)(LV);
-       TV.current = LV;
-       const wV = (0, tV.useRef)(VV);
-       wV.current = VV;
-       const eV = (0, tV.useRef)(XV);
-       eV.current = XV;
-       const sV = (0, tV.useRef)(PV);
-       sV.current = PV;
-       const [YV, EV] = (0, tV.useState)(null), OV = (0, tV.useRef)(0), FV = (0, tV.useRef)(0), KV = (0, tV.useRef)(!1), rV = (0, tV.useCallback)((VV => {
-         "open" === function(VV) {
- ... (59 more removed lines; see GitHub link above)
+     function uU(UU, oU) {
+       return BU(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 20, oU, ((oU, yU) => {
+         const qU = yU / 2;
+         oU.fillStyle = UU, oU.beginPath();
+         for (let UU = 0; UU < 10; UU++) {
+           const yU = UU % 2 === 0 ? qU : .45 * qU,
+             RU = -Math.PI / 2 + UU * Math.PI / 5;
+           oU.lineTo(qU + Math.cos(RU) * yU, qU + Math.sin(RU) * yU)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L293` → after: `L664-L665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L664-L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/243.js#L664-L665) · [Before (L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/243.js#L293)

```diff
-       }), [YV, dV, pV])
+         oU.closePath(), oU.fill()
+       }))
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L296-L385` → after: `L668-L672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L668-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/243.js#L668-L672) · [Before (L296-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/243.js#L296-L385)

```diff
-     function PX() {
-       const {
-         userContext: VV
-       } = (0, KV.d)(), XV = (0, LV.usePurchasesAllowed)(), [PV, fV] = (0, tV.useState)(dV.m);
-       (0, tV.useEffect)((() => (fV((0, dV.m)()), (0, dV.o)(fV))), []);
-       const IV = (0, WV.d)(VV);
-       ! function(VV, XV, PV) {
-         const [fV, IV] = (0, tV.useState)(0);
-         (0, tV.useEffect)((() => {
-           if (!XV || null === VV) return;
-           if (null !== PV) return void(0, WV.I)(VV, (0, dV.e)());
-           if (null !== (0, WV.l)(VV)) return;
-           let tV, fV = !1;
-           return (0, wV.getBillingClient)().getOfferings(pV).then((XV => {
-             let {
-               offering: PV
- ... (74 more removed lines; see GitHub link above)
+     function XU(UU, oU) {
+       return BU(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24, oU, ((oU, yU) => {
+         const qU = oU.createRadialGradient(yU / 2, yU / 2, 0, yU / 2, yU / 2, yU / 2);
+         qU.addColorStop(0, "rgba(255,255,255,1)"), qU.addColorStop(.25, UU), qU.addColorStop(1, "rgba(0,0,0,0)"), oU.fillStyle = qU, oU.fillRect(0, 0, yU, yU)
+       }))
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L387-L404` → after: `L674-L744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L674-L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/243.js#L674-L744) · [Before (L387-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/243.js#L387-L404)

```diff
-   },
-   36508: (VV, XV, PV) => {
-     PV.d(XV, {
-       d: () => LV,
-       h: () => wV
-     });
-     PV(36515);
-     var tV = PV(70),
-       pV = PV(1250),
-       fV = PV.n(pV),
-       IV = PV(1338),
-       SV = PV(1736),
-       gV = PV(3972),
-       jV = PV(1596),
-       ZV = PV(3688),
-       cV = PV(4763),
- ... (2 more removed lines; see GitHub link above)
+     const EU = {
+       classic: UU => [jU("#e63946", UU), jU("#ffffff", UU), jU("#ffd166", UU), jU("#2a9d8f", UU), uU("#ffd166", UU, 14)],
+       blocks: UU => [SU("#6abe30", "#8a5a33", UU), SU("#8a5a33", "#6d4426", UU), SU("#9da3a6", "#7b8083", UU), SU("#7ff3f0", "#3fb7c0", UU)],
+       gems: UU => [dU("#b673ff", UU), dU("#ff7ad9", UU), dU("#6fe0ff", UU), dU("#ffffff", UU)],
+       stars: UU => [uU("#fff6b0", UU), uU("#ffffff", UU, 14), uU("#9fd0ff", UU, 12), XU("#9fd0ff", UU, 16)],
+       legend: UU => [jU("#ffc83d", UU), jU("#ff5d8f", UU), jU("#5ab8ff", UU), jU("#7cf29a", UU), uU("#ffc83d", UU), uU("#fff4c2", UU, 14)],
+       sweater: UU => [XU("#ffffff", UU, 18), XU("#dff3ff", UU, 12), uU("#ffffff", UU, 12)],
+       festive: UU => ["\ud83c\udf84", "\u26c4", "\ud83c\udf81", "\u2744\ufe0f", "\u2b50"].map((oU => function(UU, oU) {
+         return BU(26, oU, ((oU, yU) => {
+           oU.font = `${Math.round(.8*yU)}px sans-serif`, oU.textAlign = "center", oU.textBaseline = "middle", oU.fillText(UU, yU / 2, yU / 2 + .05 * yU)
+         }))
+       }(oU, UU)))
+     };
+     const WU = {
+       classic: {
+         gravity: 1e3,
+ ... (55 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L407-L418` → after: `L747-L748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L747-L748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/243.js#L747-L748) · [Before (L407-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/243.js#L407-L418)

```diff
-       let {
-         endsAt: XV,
-         className: PV
-       } = VV;
-       return (0, kV.jsxs)("span", {
-         className: fV()("NewPlayerDealClock", PV),
-         children: [(0, kV.jsx)(jV.e, {
-           name: "hourglass"
-         }), (0, kV.jsx)(gV.d, {
-           toTime: XV
-         })]
-       })
+       let [oU, yU] = UU;
+       return oU + Math.random() * (yU - oU)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L422-L469` → after: `L752-L812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L752-L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/243.js#L752-L812) · [Before (L422-L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/243.js#L422-L469)

```diff
-       let {
-         offered: XV,
-         needsLogin: PV,
-         busy: tV,
-         highlight: pV,
-         onBuy: gV
-       } = VV;
-       const {
-         t: jV
-       } = (0, IV.F)(), {
-         pack: LV
-       } = XV, TV = (0, cV.f)(XV.package);
-       return (0, kV.jsxs)("div", {
-         className: fV()("NewPlayerDealPack", {
-           NewPlayerDealPackHighlight: pV
-         }),
- ... (32 more removed lines; see GitHub link above)
+       return UU[Math.floor(Math.random() * UU.length)]
+     }
+     class fU {
+       constructor(UU, oU) {
+         var yU, qU, RU;
+         this.canvas = UU, this.options = oU, this.context = void 0, this.sprites = void 0, this.particles = [], this.scale = void 0, this.frame = 0, this.lastAt = 0, this.embersUntil = 0, this.embersX = 0, this.rainUntil = 0, this.spawnCarry = 0, this.stopped = !1, this.frameMs = … [truncated]
+           const oU = Math.min(UU - this.lastAt, 50);
+           this.lastAt = UU, this.spawnLingering(oU), this.step(oU), this.draw();
+           const yU = UU < this.embersUntil || UU < this.rainUntil;
+           this.frame = this.particles.length > 0 || yU ? requestAnimationFrame(this.NT) : 0, 0 === this.frame && (this.canvas.style.visibility = "hidden")
+         }, this.context = UU.getContext("2d"), this.scale = Math.min(window.devicePixelRatio || 1, oU.phone ? 1.5 : 2), this.sprites = (yU = oU.wrap, qU = IU[oU.tier], RU = this.scale, {
+           burst: EU[yU](RU),
+           spark: XU(qU, RU),
+           rain: [uU("#ffc83d", RU, 16), jU("#ffc83d", RU), jU("#fff1b8", RU)]
+         }), this.resize()
+       }
+ ... (45 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L471-L472` → after: `L814-L932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L814-L932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/243.js#L814-L932) · [Before (L471-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/243.js#L471-L472)

```diff
-         })]
-       })
+         }
+       }
+       burst(UU, oU, yU, qU) {
+         const RU = WU[this.options.wrap];
+         for (let DU = 0; DU < this.count(yU); DU++) {
+           const yU = -Math.PI / 2 + (Math.random() - .5) * Math.PI * 1.5,
+             DU = cU(RU.speed);
+           this.add({
+             sprite: iU(this.sprites.burst),
+             x: UU + 30 * (Math.random() - .5),
+             y: oU,
+             xI: Math.cos(yU) * DU,
+             vy: Math.sin(yU) * DU,
+             gravity: RU.gravity,
+             drag: RU.drag,
+             spin: 14 * (Math.random() - .5),
+ ... (103 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L477-L481` → after: `L943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/243.js#L943) · [Before (L477-L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/243.js#L477-L481)

```diff
-         view: XV,
-         needsLogin: PV,
-         busy: pV,
-         highlight: SV,
-         onBuy: gV
+         request: oU
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L485-L492` → after: `L947-L1168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L947-L1168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/243.js#L947-L1168) · [Before (L485-L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/243.js#L485-L492)

```diff
-       } = (0, IV.F)();
-       return (0, kV.jsxs)("div", {
-         className: fV()("NewPlayerDealPacks", XV.packs.length > 1 ? "NewPlayerDealPacksTwo" : "NewPlayerDealPacksOne"),
-         children: [XV.packs.map(((VV, XV) => (0, kV.jsxs)(tV.Fragment, {
-           children: [XV > 0 && (0, kV.jsx)("div", {
-             className: "NewPlayerDealDivider",
-             "aria-hidden": !0,
-             children: (0, kV.jsx)("i", {})
+       } = (0, VU.J)(), {
+         userContext: RU
+       } = (0, CU.c)(), {
+         gift: FU,
+         preview: rU
+       } = oU, {
+         isTouchScreen: aU
+       } = (0, kU.q)(["isTouchScreen"]), OU = function(UU) {
+         var oU;
+         const yU = sU.l.find((oU => oU.id === UU));
+         return null !== (oU = null === yU || void 0 === yU ? void 0 : yU.id) && void 0 !== oU ? oU : "classic"
+       }(FU.wrap), AU = (HU = FU.gems) >= tU[3] ? 3 : HU >= tU[2] ? 2 : 1;
+       var HU;
+       const bU = `${OU}:t${AU}`,
+         [NU] = (0, qU.useState)((() => function(UU, oU) {
+           const [yU] = UU.cosmeticPacks;
+ ... (206 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L494-L499` → after: `L1170-L1179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R1170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L1170-L1179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/243.js#L1170-L1179) · [Before (L494-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/243.js#L494-L499)

```diff
-             offered: VV,
-             needsLogin: PV,
-             busy: pV,
-             highlight: SV === VV.pack.packageId,
-             onBuy: () => {
-               gV(VV)
+             gift: FU,
+             shown: "card" === zU || "done" === zU
+           }), "done" !== zU && (0, KU.jsx)("button", {
+             type: "button",
+             className: "GiftOpeningTap",
+             "data-pad-default-focus": !0,
+             "aria-label": yU("giftOpening:tapToOpen"),
+             onClick: () => {
+               var UU;
+               ("wait" !== zU || Zo) && (null === (UU = iU.current) || void 0 === UU || UU.tap())
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L502-L508` → after: `L1196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R1196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L1196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/243.js#L1196) · [Before (L502-L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/243.js#L502-L508)

```diff
-         }, VV.pack.packageId))), (0, kV.jsx)("div", {
-           className: "NewPlayerDealUnder",
-           children: (0, kV.jsx)("span", {
-             className: "NewPlayerDealLimit",
-             children: jV("newPlayerDeal:limit")
-           })
-         })]
+         })
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L512` → after: `L1200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R1200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L1200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/243.js#L1200) · [Before (L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/243.js#L512)

```diff
-   36524: (VV, XV, PV) => {
+   36505: (UU, oU, yU) => {
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L515` → after: `L1204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R1204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L1204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/243.js#L1204) · [Before (L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/243.js#L515)

```diff
-       g: () => EV
+       e: () => TU
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L517-L535` → after: `L1206-L1233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R1206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L1206-L1233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/243.js#L1206-L1233) · [Before (L517-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/243.js#L517-L535)

```diff
-     PV(36515);
-     var tV = PV(4753),
-       pV = PV(1763),
-       fV = PV(4740),
-       IV = PV(4718),
-       SV = PV(4226),
-       gV = PV(4237),
-       jV = PV(1338),
-       ZV = PV(1634),
-       cV = PV(1270),
-       bV = PV(1736),
-       kV = PV(1596),
-       LV = PV(3688),
-       TV = PV(3997),
-       wV = PV(3945),
-       nV = PV(3954),
- ... (3 more removed lines; see GitHub link above)
+     var qU = yU(1913);
+ 
+     function RU(UU) {
+       var oU;
+       return {
+         ...kU.store,
+         yaw: kU.store.yaw + (null !== (oU = qU.c[UU].previewYaw) && void 0 !== oU ? oU : 0)
+       }
+     }
+     const DU = {
+         yaw: .61 * Math.PI,
+         pitch: Math.PI / 2.05,
+         radius: 30,
+         target: [0, 0, 0]
+       },
+       VU = {
+ ... (12 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L538-L541` → after: `L1236-L1260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R1236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L1236-L1260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/243.js#L1236-L1260) · [Before (L538-L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/243.js#L538-L541)

```diff
-       null !== VV && (0, wV.r)(VV) || ((0, pV.reportAnalyticsClick)({
-         id: "store.purchase_done",
-         value: `self:${XV.pack.packageId}`
-       }), null !== VV && (0, wV.y)(VV), CV(XV.pack.gems))
+       UU instanceof Promise ? UU.then(oU).catch((UU => {
+         console.error("Couldn't open the preview", UU)
+       })) : oU(UU)
+     }
+     class ZU {
+       constructor(UU) {
+         this.opened = null, this.view = null, this.size = null, this.closed = !1, MU(UU, (UU => {
+           this.closed ? UU.close() : (this.opened = UU, null !== this.size && UU.resize(this.size.width, this.size.height), null !== this.view && UU.show(this.view))
+         }))
+       }
+       show(UU) {
+         var oU;
+         this.view = UU, null === (oU = this.opened) || void 0 === oU || oU.show(UU)
+       }
+       resize(UU, oU) {
+         var yU;
+ ... (9 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L545-L552` → after: `L1389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R1389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L1389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/243.js#L1389) · [Before (L545-L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/243.js#L545-L552)

```diff
-       ZV.NotificationProvider.showCustomPopup({
-         body: XV => (0, sV.jsx)(lV, {
-           gems: VV,
-           close: XV
-         }),
-         middleScreenPopupClassName: "NewPlayerDealAddedPopup",
-         disableExitButton: !0
-       })
+       return UU === (0, RU.g)().FW ? (0, RU.g)().zW : UU
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L555-L579` → after: `L1392-L1394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R1392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L1392-L1394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/243.js#L1392-L1394) · [Before (L555-L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/243.js#L555-L579)

```diff
-     function lV(VV) {
-       let {
-         gems: XV,
-         close: PV
-       } = VV;
-       const {
-         t: tV
-       } = (0, jV.F)();
-       return (0, sV.jsxs)("div", {
-         className: "NewPlayerDealAdded",
-         children: [(0, sV.jsxs)("div", {
-           className: "NewPlayerDealAddedHead",
-           children: [(0, sV.jsx)(kV.e, {
-             name: "circle-check"
-           }), (0, sV.jsx)(LV.e, {
-             amount: XV
- ... (9 more removed lines; see GitHub link above)
+     function VU(UU, oU) {
+       const yU = DU(oU);
+       return String(yU) === String(UU.zW) ? UU.zW : yU
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L583-L627` → after: `L1398-L1603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R1398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L1398-L1603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/243.js#L1398-L1603) · [Before (L583-L627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/243.js#L583-L627)

```diff
-       let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
-       const {
-         userContext: PV
-       } = (0, cV.d)(), pV = (VV, PV) => {
-         XV(), (0, fV.b)(VV, PV, {
-           newPlayerDeal: !0
-         })
-       }, {
-         purchaseUnderWay: SV,
-         notice: jV,
-         buy: ZV
-       } = (0, IV.c)(pV), bV = (0, gV.usePageBillingEligible)(PV), kV = (0, nV.m)(), LV = null === kV ? !bV : kV.guest && !PV.isLoggedIn();
-       return {
-         purchaseUnderWay: SV,
-         notice: jV,
-         needsLogin: LV,
- ... (29 more removed lines; see GitHub link above)
+       return !(0, qU.P)(UU) && DU(UU) === (0, RU.g)().zW
+     }
+     const MU = "gravity";
+ 
+     function ZU() {
+       return (0, RU.g)().physics[MU][1]
+     }
+   },
+   39235: (UU, oU, yU) => {
+     yU.d(oU, {
+       b: () => OU
+     });
+     var qU = yU(39243),
+       RU = yU(224),
+       DU = yU(6353),
+       VU = yU(39252),
+ ... (190 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L629-L630` → after: `L1605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R1605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L1605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/243.js#L1605) · [Before (L629-L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/243.js#L629-L630)

```diff
-             }(VV, PV, fV)
-           })) : LV ? pV(fV.pack.packageId, null) : UV((0, wV.d)(PV), fV)
+             })) return rU
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L634-L635` → after: `L1657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R1657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L1657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/243.js#L1657) · [Before (L634-L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/243.js#L634-L635)

```diff
-   },
-   36515: () => {}
+   }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/244.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/244.js` (35 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/244.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7cR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7c) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/244.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/244.js#L2)

```diff
- export const ids = [244, 628];
+ export const ids = [244];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/244.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7c) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/244.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/244.js#L4-L6)

```diff
-   55063: (VV, XV, PV) => {
-     PV.r(XV), PV.d(XV, {
-       CharacterCustomisationUI: () => SX
+   55772: (UU, oU, yU) => {
+     yU.d(oU, {
+       c: () => DU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/244.js` (Changed code · before: `L8-L135` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7cR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7c) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/244.js#L8-L9) · [Before (L8-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/244.js#L8-L135)

```diff
-     var tV = PV(70),
-       pV = PV(3354),
-       fV = PV(5307),
-       IV = PV(5282),
-       SV = PV(1270),
-       gV = PV(1272),
-       jV = PV(1250),
-       ZV = PV.n(jV),
-       cV = PV(1400),
-       bV = PV(663),
-       kV = PV(653),
-       LV = PV(1338),
-       TV = PV(3413),
-       wV = PV(1850),
-       nV = PV(3929),
-       eV = PV(36548),
- ... (112 more removed lines; see GitHub link above)
+     var qU = yU(68),
+       RU = yU(4404);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/244.js` (Changed code · before: `L137-L235` → after: `L11-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7cR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7c) · [After (L11-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/244.js#L11-L26) · [Before (L137-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/244.js#L137-L235)

```diff
-     function MV(VV) {
-       let {
-         wornOutfit: XV,
-         onApply: PV,
-         onOverwrite: pV,
-         onDelete: fV
-       } = VV;
-       const {
-         t: IV
-       } = (0, LV.F)(), {
-         accountId: gV,
-         data: jV
-       } = (0, FV.f)(aV, !1), {
-         userContext: cV
-       } = (0, SV.d)();
- 
- ... (83 more removed lines; see GitHub link above)
+     function DU(UU, oU, yU) {
+       const DU = (0, qU.useRef)(null),
+         {
+           width: VU,
+           height: kU
+         } = (0, RU.e)(UU);
+       (0, qU.useEffect)((() => {
+         const yU = oU(UU.current);
+         return DU.current = yU, () => {
+           yU.close(), DU.current = null
+         }
+       }), [UU, oU]), (0, qU.useEffect)((() => {
+         VU <= 0 || kU <= 0 || DU.current.resize(VU, kU)
+       }), [VU, kU]), (0, qU.useEffect)((() => {
+         DU.current.show(yU)
+       }), [yU])
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/244.js` (Changed code · before: `L237-L238` → after: `L28-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7cR28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7c) · [After (L28-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/244.js#L28-L36) · [Before (L237-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/244.js#L237-L238)

```diff
-     var AV = PV(411),
-       yV = PV(1639);
+   },
+   55768: (UU, oU, yU) => {
+     yU.d(oU, {
+       c: () => hU,
+       f: () => TU,
+       g: () => MU
+     });
+     var qU = yU(40044),
+       RU = yU(41635);
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/244.js` (Changed code · before: `L240-L245` → after: `L38-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7cR38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7c) · [After (L38-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/244.js#L38-L46) · [Before (L240-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/244.js#L240-L245)

```diff
-     function xV() {
-       (0, lV.q)({
-         mode: "self",
-         source: "characterCustomisation",
-         openItem: "superRank"
-       })
+     function DU(UU, oU) {
+       let [yU, qU, RU] = UU;
+       return [0, .5, 1].map((UU => ({
+         timeFraction: UU,
+         rotation: {
+           Ro: "catmull-rom-spline",
+           point: [yU, qU, RU + (.5 === UU ? oU : 0)]
+         }
+       })))
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/244.js` (Changed code · before: `L248-L276` → after: `L49-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7cR49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7c) · [After (L49-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/244.js#L49-L61) · [Before (L248-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/244.js#L248-L276)

```diff
-     function HV(VV) {
-       let {
-         af: XV,
-         zf: PV,
-         missingRanks: tV,
-         playerRanks: pV,
-         canBuy: fV,
-         closePopup: IV
-       } = VV;
-       const {
-         t: SV
-       } = (0, LV.F)(), gV = (0, EV.r)(Date.now()), jV = kV.q.find((VV => pV.includes(VV.rank))), ZV = SV((void 0 === jV ? gV : (0, EV.m)(jV.id)).nameKey), {
-         title: cV,
-         subtitle: TV,
-         textOpts: wV,
-         soldRankUnlocks: nV
- ... (13 more removed lines; see GitHub link above)
+     function VU(UU, oU, yU) {
+       return {
+         fU: 3200,
+         loop: !0,
+         oo: {
+           Root: {
+             timeline: [0, .5, 1].map((UU => ({
+               timeFraction: UU,
+               position: {
+                 Ro: "catmull-rom-spline",
+                 point: [0, .5 === UU ? .18 : 0, 0]
+               }
+             })))
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/244.js` (Changed code · before: `L278-L291` → after: `L63-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7cR63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7c) · [After (L63-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/244.js#L63-L70) · [Before (L278-L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/244.js#L278-L291)

```diff
-           soldRankUnlocks: !1
-         };
-         const fV = {
-           rank: bV.l[pV].chatTag[0].str
-         };
-         return {
-           title: "homePage:creatorCape",
-           subtitle: XV.some(bV.t) ? "homePage:creatorCapeOtherTier" : "homePage:creatorCapeHow",
-           textOpts: {
-             title: fV,
-             subtitle: {
-               ...fV,
-               tierRank: tV
-             }
+           HeadMesh: {
+             timeline: [0, .25, .75, 1].map((UU => ({
+               timeFraction: UU,
+               rotation: {
+                 Ro: "catmull-rom-spline",
+                 point: [0, .25 === UU ? .12 : .75 === UU ? -.12 : 0, 0]
+               }
+             })))
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/244.js` (Changed code · before: `L293-L304` → after: `L72-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7cR72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7c) · [After (L72-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/244.js#L72-L76) · [Before (L293-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/244.js#L293-L304)

```diff
-           soldRankUnlocks: !1
-         }
-       }(tV, pV, gV, ZV), eV = fV && nV;
-       return (0, RV.jsx)(yV.i, {
-         className: "RankLockedCosmeticPopup",
-         title: cV,
-         subtitle: TV,
-         textOpts: wV,
-         confirm: eV ? {
-           text: "general:getItNow",
-           onClick: () => {
-             IV(), xV()
+           ArmLeftMesh: {
+             timeline: DU(UU, yU)
+           },
+           ArmRightMesh: {
+             timeline: DU(oU, -yU)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/244.js` (Changed code · before: `L306-L321` → after: `L78-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7cR78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7c) · [After (L78-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/244.js#L78-L79) · [Before (L306-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/244.js#L306-L321)

```diff
-         } : {
-           text: "general:ok",
-           onClick: IV
-         },
-         cancel: eV ? {
-           text: "general:cancel",
-           onClick: IV
-         } : void 0,
-         children: (0, RV.jsx)("div", {
-           className: "RankLockedCosmeticPicture",
-           children: (0, RV.jsx)(qV.e, {
-             af: XV,
-             zf: PV
-           })
-         })
-       })
+         }
+       }
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/244.js` (Changed code · before: `L323-L343` → after: `L81-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7cR81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7c) · [After (L81-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/244.js#L81-L93) · [Before (L323-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/244.js#L323-L343)

```diff
-     var mV = PV(36532),
-       VX = PV(36539),
-       XX = PV(3475);
-     const PX = {
-       skin: "homePage:getTriedOnSkin",
-       hat: "homePage:getTriedOnHat",
-       head: "homePage:getTriedOnHead",
-       eyebrows: "homePage:getTriedOnEyebrows",
-       eyes: "homePage:getTriedOnEyes",
-       back: "homePage:getTriedOnBack",
-       body: "homePage:getTriedOnBody",
-       legs: "homePage:getTriedOnLegs",
-       shoes: "homePage:getTriedOnShoes",
-       cape: "homePage:getTriedOnCape",
-       nameColour: "homePage:getTriedOnNameColour",
-       profileEffect: "homePage:getTriedOnProfileEffect",
- ... (5 more removed lines; see GitHub link above)
+     const kU = VU([0, 0, 0], [0, 0, 0], .07),
+       MU = (0, RU.d)((0, qU.h)(kU), "mobIdle"),
+       ZU = VU([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
+       nU = VU([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
+       TU = (0, RU.d)((0, qU.h)(ZU), "gunReady"),
+       hU = (0, RU.d)((0, qU.h)(nU), "gunAimed")
+   },
+   41635: (UU, oU, yU) => {
+     yU.d(oU, {
+       d: () => RU,
+       h: () => DU
+     });
+     const qU = new WeakMap;
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/244.js` (Changed code · before: `L345-L371` → after: `L95-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7cR95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7c) · [After (L95-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/244.js#L95-L96) · [Before (L345-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/244.js#L345-L371)

```diff
-     function tX(VV) {
-       let {
-         gets: XV
-       } = VV;
-       const {
-         t: PV
-       } = (0, LV.F)();
-       return (0, RV.jsx)("div", {
-         className: "CharCustomisationGetTriedOn",
-         children: XV.map((VV => {
-           let {
-             kind: XV,
-             pack: tV
-           } = VV;
-           return (0, RV.jsxs)(CV.k, {
-             className: "CharCustomisationGetPiece",
- ... (11 more removed lines; see GitHub link above)
+     function RU(UU, oU) {
+       return qU.set(UU, oU), UU
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/244.js` (Changed code · before: `L376-L406` → after: `L100-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7cR100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7c) · [After (L100-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/244.js#L100-L101) · [Before (L376-L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/244.js#L376-L406)

```diff
-       let {
-         pack: XV,
-         ownedPacks: PV,
-         showStoreLink: tV = !1,
-         children: pV
-       } = VV;
-       const {
-         t: fV
-       } = (0, LV.F)(), IV = zV.e[XV].purchasable && !PV.includes(XV) && zV.t.includes(XV), SV = vV.i[XV];
-       return (0, RV.jsxs)("div", {
-         className: ZV()("CosmeticPackGroup", {
-           CosmeticPackGroupLocked: IV
-         }),
-         children: [SV && (0, RV.jsx)(SV, {}), (0, RV.jsxs)("div", {
-           className: "CosmeticPackGroupLabel",
-           children: [(0, RV.jsx)("span", {
- ... (15 more removed lines; see GitHub link above)
+       var oU;
+       return null !== (oU = qU.get(UU)) && void 0 !== oU ? oU : null
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/244.js` (Changed code · before: `L410-L430` → after: `L113-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7cR113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7c) · [After (L113-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/244.js#L113-L116) · [Before (L410-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/244.js#L410-L430)

```diff
-       let {
-         equippedEmoteIds: XV,
-         ownedPacks: PV,
-         canBuy: tV,
-         onUpdateLoadout: pV,
-         onEmoteSelected: fV,
-         onEquipPreviewSkin: IV
-       } = VV;
-       const {
-         t: SV
-       } = (0, LV.F)(), gV = new Set(XV), jV = new Map, bV = Object.keys(TV.h.emote).sort(((VV, XV) => {
-         var PV, tV, pV, fV;
-         return (null !== (PV = null === (tV = (0, TV.o)("emote", VV)) || void 0 === tV ? void 0 : tV.clientIdx) && void 0 !== PV ? PV : 0) - (null !== (pV = null === (fV = (0, TV.o)("emote", XV)) || void 0 === fV ? void 0 : fV.clientIdx) && void 0 !== pV ? pV : 0)
-       })).filter((VV => {
-         const XV = (0, TV.r)("emote", VV),
-           pV = (0, uV.G)("emote", VV, PV);
- ... (5 more removed lines; see GitHub link above)
+       var oU;
+       return {
+         ...kU.store,
+         yaw: kU.store.yaw + (null !== (oU = qU.c[UU].previewYaw) && void 0 !== oU ? oU : 0)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/244.js` (Changed code · before: `L519-L545` → after: `L119-L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7cR119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7c) · [After (L119-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/244.js#L119-L137) · [Before (L519-L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/244.js#L519-L545)

```diff
-     const SX = (0, tV.memo)((function(VV) {
-       var XV, PV;
-       let {
-         selectedTab: jV
-       } = VV;
-       const sV = "characters" === jV ? "skin" : jV,
-         {
-           t: lV
-         } = (0, LV.F)(),
-         {
-           userContext: FV,
-           isUserContextUpdating: KV
-         } = (0, SV.d)(),
-         rV = (0, pV.c)(),
-         {
-           gameState: WV
- ... (11 more removed lines; see GitHub link above)
+     const DU = {
+         yaw: .61 * Math.PI,
+         pitch: Math.PI / 2.05,
+         radius: 30,
+         target: [0, 0, 0]
+       },
+       VU = {
+         ...DU,
+         radius: 33,
+         target: [0, 3.9, 0]
+       },
+       kU = {
+         player: DU,
+         store: VU,
+         showcase: {
+           ...VU,
+ ... (3 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/244.js` (Changed code · before: `L547-L552` → after: `L139-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7cR139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7c) · [After (L139-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/244.js#L139-L148) · [Before (L547-L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/244.js#L547-L552)

```diff
-       function LX() {
-         null !== bX.current && (clearTimeout(bX.current), bX.current = null);
-         const VV = kX.current;
-         null !== VV && (kX.current = null, (0, mV.b)(FV, [
-           ["emote", VV]
-         ]))
+     function MU(UU, oU) {
+       UU instanceof Promise ? UU.then(oU).catch((UU => {
+         console.error("Couldn't open the preview", UU)
+       })) : oU(UU)
+     }
+     class ZU {
+       constructor(UU) {
+         this.opened = null, this.view = null, this.size = null, this.closed = !1, MU(UU, (UU => {
+           this.closed ? UU.close() : (this.opened = UU, null !== this.size && UU.resize(this.size.width, this.size.height), null !== this.view && UU.show(this.view))
+         }))
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/244.js` (Changed code · before: `L554-L571` → after: `L150-L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7cR150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7c) · [After (L150-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/244.js#L150-L152) · [Before (L554-L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/244.js#L554-L571)

```diff
- 
-       function TX(VV, XV, PV) {
-         var tV, pV, fV;
-         gX.current = {
-           ...gX.current,
-           [VV]: XV
-         }, rV(), PV && ((0, mV.b)(FV, [
-           [VV, XV]
-         ]), XX(null));
-         const IV = (0, TV.o)(VV, XV);
-         if (null !== IV && void 0 !== IV && IV.colourGroup && null !== (tV = zV.e[IV.cosmeticPack].colourGroups) && void 0 !== tV && null !== (pV = tV[IV.colourGroup]) && void 0 !== pV && pV.showSwatchSelector) {
-           const PV = (0, TV.k)(XV);
-           PV && JV((XV => ({
-             ...XV,
-             [`${IV.cosmeticPack}_${VV}_${IV.colourGroup}`]: parseInt(PV[1])
-           })))
- ... (2 more removed lines; see GitHub link above)
+       show(UU) {
+         var oU;
+         this.view = UU, null === (oU = this.opened) || void 0 === oU || oU.show(UU)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/244.js` (Changed code · before: `L573-L579` → after: `L154-L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7cR154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7c) · [After (L154-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/244.js#L154-L169) · [Before (L573-L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/244.js#L573-L579)

```diff
- 
-       function wX(VV) {
-         vV((XV => {
-           const PV = {
-             ...XV
-           };
-           return delete PV[VV], PV
+       resize(UU, oU) {
+         var yU;
+         this.size = {
+           width: UU,
+           height: oU
+         }, null === (yU = this.opened) || void 0 === yU || yU.resize(UU, oU)
+       }
+       close() {
+         var UU;
+         this.closed = !0, null === (UU = this.opened) || void 0 === UU || UU.close(), this.opened = null
+       }
+     }
+     class nU {
+       constructor(UU) {
+         this.ready = void 0, this.opened = null, this.size = null, this.closed = !1, this.ready = Promise.resolve(UU).then((UU => UU.ready)), MU(UU, (UU => {
+           this.closed ? UU.close() : (this.opened = UU, null !== this.size && UU.resize(...this.size))
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/244.js` (Changed code · before: `L582-L635` → after: `L172-L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7cR172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7c) · [After (L172-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/244.js#L172-L179) · [Before (L582-L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/244.js#L582-L635)

```diff
- 
-       function nX(VV, XV) {
-         let {
-           undoable: PV
-         } = XV;
-         Object.keys(dV).length > 0 && vV({});
-         const tV = (0, VX.j)(VV, gX.current, eX, ((VV, XV) => (0, pX.h)(sX, VV, XV)));
-         PV ? tV.length > 0 && XX({
-           kind: "worn",
-           outfit: (0, eV.l)(gX.current)
-         }) : XX(null);
-         for (const [pV, fV] of tV) TX(pV, fV, !1);
-         tV.length > 0 && (0, mV.b)(FV, tV)
-       }(0, UV.c)("cosmeticsUpdated", (VV => {
-         let XV = !1;
-         for (const {
- ... (38 more removed lines; see GitHub link above)
+       get dev() {
+         return this.opened.dev
+       }
+       isReady() {
+         var UU, oU;
+         return null !== (UU = null === (oU = this.opened) || void 0 === oU ? void 0 : oU.isReady()) && void 0 !== UU && UU
+       }
+       setCosmetic(UU, oU) {
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/244.js` (Changed code · before: `L637-L638` → after: `L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7cR181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7c) · [After (L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/244.js#L181) · [Before (L637-L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/244.js#L637-L638)

```diff
-         const VV = null === (KX = (0, TV.o)(sV, tV)) || void 0 === KX ? void 0 : KX.cosmeticPack;
-         FX.has(VV) || FX.set(VV, []), FX.get(VV).push(tV)
+         null === (yU = this.opened) || void 0 === yU || yU.setCosmetic(UU, oU)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/244.js` (Changed code · before: `L640-L682` → after: `L183-L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7cR183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7c) · [After (L183-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/244.js#L183-L185) · [Before (L640-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/244.js#L640-L682)

```diff
-       const rX = function(VV, XV) {
-           const PV = new Set,
-             tV = new Set;
-           for (const [pV, fV] of Object.entries(TV.h[VV])) {
-             if (void 0 === fV.colourGroup) continue;
-             const IV = `${fV.cosmeticPack}_${fV.colourGroup}`;
-             ((0, VX.p)(VV, pV, XV) ? tV : PV).add(IV)
-           }
-           return new Set([...PV].filter((VV => tV.has(VV))))
-         }(sV, eX),
-         WX = new Map;
-       for (const [tV, pV] of FX) {
-         const VV = [],
-           XV = new Map;
-         for (const tV of pV) {
-           var dX, aX;
- ... (27 more removed lines; see GitHub link above)
+       setNametag(UU) {
+         var oU;
+         null === (oU = this.opened) || void 0 === oU || oU.setNametag(UU)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/244.js` (Changed code · before: `L684-L690` → after: `L187-L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7cR187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7c) · [After (L187-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/244.js#L187-L189) · [Before (L684-L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/244.js#L684-L690)

```diff
-       const iX = Array.from(FX.keys()),
-         zX = new Map;
-       for (const [tV, pV] of Object.entries(wV.c)) {
-         const VV = zV.e[pV.cosmeticPack],
-           XV = (0, uV.C)(pV.cosmetics, eX) || (0, VX.w)(pV.cosmetics, eX),
-           PV = void 0 !== (0, VX.f)(tV);
-         (VV.clientSelectable || PV || XV) && ((!VV.purchasable && !PV || XV || YX) && (zX.has(pV.cosmeticPack) || zX.set(pV.cosmeticPack, []), zX.get(pV.cosmeticPack).push([tV, pV])))
+       playEmote(UU) {
+         var oU;
+         null === (oU = this.opened) || void 0 === oU || oU.playEmote(UU)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/244.js` (Changed code · before: `L692-L768` → after: `L191-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7cR191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7c) · [After (L191-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/244.js#L191-L193) · [Before (L692-L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/244.js#L692-L768)

```diff
-       const uX = Array.from(zX.keys()),
-         vX = YX ? (0, VX.m)(jV, dV, eX) : [],
-         [DX, BX] = (0, tV.useState)(!1);
- 
-       function QX(VV, XV) {
-         const PV = XV === gX.current[VV],
-           tV = dV[VV] === XV,
-           pV = (0, VX.p)(VV, XV, eX),
-           fV = !pV && (0, pX.h)(sX, VV, XV),
-           IV = pV || fV,
-           SV = IV || PV ? [] : function(VV, XV, PV) {
-             if ("cape" === VV) {
-               const {
-                 needsSuperRankPerks: VV,
-                 rank: tV
-               } = bV.i[XV];
- ... (61 more removed lines; see GitHub link above)
+       setOrbit(UU) {
+         var oU;
+         null === (oU = this.opened) || void 0 === oU || oU.setOrbit(UU)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/244.js` (Changed code · before: `L770-L1231` → after: `L195-L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7cR195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7c) · [After (L195-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/244.js#L195-L209) · [Before (L770-L1231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/244.js#L770-L1231)

```diff
-       return !DX && (vX.length > 0 || null !== yV) && BX(!0), (0, RV.jsxs)("div", {
-         className: "CharCustomisationBody",
-         children: [("cape" === sV || "nameColour" === sV) && !(0, kV.d)(UX) && (0, RV.jsxs)("div", {
-           className: "CharCustomisationBodyHeader",
-           children: [(0, RV.jsx)(EV.j, {}), lV((0, EV.r)(Date.now()).unlockWithKey), YX && (0, RV.jsx)(CV.k, {
-             onClick: () => {
-               xV()
-             },
-             children: lV("general:getItNow")
-           })]
-         }), (0, RV.jsxs)("div", {
-           className: "CharCustomisationBodyInner",
-           children: ["characters" === jV && (0, RV.jsxs)("div", {
-             className: "CharCustomisPartSelectorWrapper",
-             children: [!1, (0, RV.jsx)(MV, {
-               wornOutfit: (0, eV.l)(gX.current),
- ... (446 more removed lines; see GitHub link above)
+       resetCamera() {
+         var UU;
+         null === (UU = this.opened) || void 0 === UU || UU.resetCamera()
+       }
+       async untilDrawn(UU) {
+         var oU;
+         await this.ready, await (null === (oU = this.opened) || void 0 === oU ? void 0 : oU.untilDrawn(UU))
+       }
+       resize() {
+         for (var UU, oU = arguments.length, yU = new Array(oU), qU = 0; qU < oU; qU++) yU[qU] = arguments[qU];
+         this.size = yU, null === (UU = this.opened) || void 0 === UU || UU.resize(...yU)
+       }
+       close() {
+         var UU;
+         this.closed = !0, null === (UU = this.opened) || void 0 === UU || UU.close(), this.opened = null
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/244.js` (Changed code · before: `L1282` → after: `L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7cR214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7c) · [After (L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/244.js#L214) · [Before (L1282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/244.js#L1282)

```diff
-         this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1
+         this.host = null, this.makeDefault = null
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/244.js` (Changed code · before: `L1284-L1293` → after: `L216-L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7cR216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7c) · [After (L216-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/244.js#L216-L217) · [Before (L1284-L1293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/244.js#L1284-L1293)

```diff
-       save(VV, XV) {
-         VV !== this.userContext && this.sendHeld(), this.userContext = VV;
-         for (const [tV, pV] of XV) this.pending.set(tV, pV);
-         if (null !== this.timer) return;
-         const PV = this.lastSentAt + 1100 - Date.now();
-         PV <= 0 ? this.send(VV) : (this.timer = setTimeout((() => {
-           this.sendHeld()
-         }), PV), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
-           "hidden" === document.visibilityState && this.sendHeld()
-         }))))
+       setHost(UU) {
+         this.host = UU
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/244.js` (Changed code · before: `L1295-L1296` → after: `L219-L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7cR219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7c) · [After (L219-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/244.js#L219-L220) · [Before (L1295-L1296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/244.js#L1295-L1296)

```diff
-       sendHeld() {
-         null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
+       setDefaultHost(UU) {
+         this.makeDefault = UU
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/244.js` (Changed code · before: `L1298-L1308` → after: `L222-L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7cR222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7c) · [After (L222-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/244.js#L222-L242) · [Before (L1298-L1308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/244.js#L1298-L1308)

```diff
-       send(VV) {
-         const XV = Array.from(this.pending, (VV => {
-           let [XV, PV] = VV;
-           return {
-             af: XV,
-             zf: PV
-           }
-         }));
-         this.pending.clear(), this.lastSentAt = Date.now(), pV.e.updateCosmetics(VV, XV).catch((VV => {
-           console.error("Failed to update cosmetics", VV)
-         }))
+       current() {
+         if (null === this.host) {
+           if (null === this.makeDefault) throw new Error("no preview host");
+           this.host = this.makeDefault()
+         }
+         return this.host
+       }
+       openMob(UU) {
+         return new ZU(this.current().openMob(UU))
+       }
+       openPet(UU) {
+         return new ZU(this.current().openPet(UU))
+       }
+       openMobLineup(UU) {
+         return new ZU(this.current().openMobLineup(UU))
+       }
+ ... (5 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/244.js` (Changed code · before: `L1322` → after: `L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7cR246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7c) · [After (L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/244.js#L246) · [Before (L1322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/244.js#L1322)

```diff
-   36539: (VV, XV, PV) => {
+   36501: (UU, oU, yU) => {
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/244.js` (Changed code · before: `L1324-L1331` → after: `L248-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7cR248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7c) · [After (L248-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/244.js#L248-L250) · [Before (L1324-L1331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/244.js#L1324-L1331)

```diff
-       c: () => bV,
-       f: () => LV,
-       j: () => ZV,
-       m: () => nV,
-       p: () => jV,
-       r: () => cV,
-       s: () => TV,
-       w: () => kV
+       b: () => qU.c,
+       d: () => qU.d,
+       f: () => qU.e
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/244.js` (Changed code · before: `L1333-L1359` → after: `L252-L261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7cR252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7c) · [After (L252-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/244.js#L252-L261) · [Before (L1333-L1359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/244.js#L1333-L1359)

```diff
-     var tV = PV(3407),
-       pV = PV(1845),
-       fV = PV(3413),
-       IV = PV(1850),
-       SV = PV(36548),
-       gV = PV(1400);
- 
-     function jV(VV, XV, PV) {
-       return !(0, tV.u)(VV, XV) && !(0, tV.G)(VV, XV, PV)
-     }
- 
-     function ZV(VV, XV, PV, tV) {
-       return Object.entries(VV).filter((VV => {
-         let [pV, fV] = VV;
-         return XV[pV] !== fV && !jV(pV, fV, PV) && !tV(pV, fV)
-       }))
- ... (11 more removed lines; see GitHub link above)
+     var qU = yU(36505);
+     class RU {
+       constructor(UU) {
+         this.load = UU, this.loaded = null, this.loading = null
+       }
+       run(UU) {
+         return null !== this.loaded ? UU(this.loaded) : (this.loading ??= this.load().then((UU => (this.loaded = UU, UU)), (UU => {
+           throw this.loading = null, UU
+         })), this.loading.then(UU))
+       }
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/244.js` (Changed code · before: `L1361-L1366` → after: `L263-L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7cR263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7c) · [After (L263-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/244.js#L263-L278) · [Before (L1361-L1366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/244.js#L1361-L1366)

```diff
- 
-     function kV(VV, XV) {
-       return cV(VV, XV) && bV(VV).some((VV => {
-         let [PV, pV] = VV;
-         return (0, tV.G)(PV, pV, XV)
-       }))
+     class DU {
+       constructor() {
+         this.sharesCharacter = !0, this.mobScene = new RU((() => Promise.all([yU.e(90), yU.e(290), yU.e(289), yU.e(315), yU.e(121), yU.e(316), yU.e(94), yU.e(91), yU.e(95), yU.e(313), yU.e(92), yU.e(93), yU.e(323), yU.e(317), yU.e(322), yU.e(320), yU.e(312), yU.e(338), yU.e(286), … [truncated]
+       }
+       openMob(UU) {
+         return this.mobScene.run((oU => oU.openMobPreview(UU)))
+       }
+       openPet(UU) {
+         return this.mobScene.run((oU => oU.openPetPreview(UU)))
+       }
+       openMobLineup(UU) {
+         return this.mobScene.run((oU => oU.openMobLineupPreview(UU)))
+       }
+       openCharacter(UU, oU) {
+         return this.characterScene.run((yU => yU.openCharacterPreview(UU, oU)))
+       }
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/244.js` (Changed code · before: `L1370-L1374` → after: `L295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7cR295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7c) · [After (L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/244.js#L295) · [Before (L1370-L1374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/244.js#L1370-L1374)

```diff
-       return pV.q.find((XV => (0, pV.h)(XV) === VV))
-     }
- 
-     function TV(VV, XV) {
-       return pV.t.includes(VV) && null === (0, tV.m)(VV, XV)
+       return VU.f.openMobLineup(UU)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/244.js` (Changed code · before: `L1376-L1393` → after: `L297-L313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7cR297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7c) · [After (L297-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/244.js#L297-L313) · [Before (L1376-L1393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/244.js#L1376-L1393)

```diff
- 
-     function wV(VV, XV, PV) {
-       var pV;
-       if (!jV(VV, XV, PV)) return null;
-       const IV = (0, fV.o)(VV, XV).cosmeticPack;
-       return TV(IV, PV) ? IV : null !== (pV = (0, tV.e)(VV, XV).find((VV => TV(VV, PV)))) && void 0 !== pV ? pV : null
-     }
- 
-     function nV(VV, XV, PV) {
-       const fV = function(VV, XV) {
-           for (const [pV, fV] of Object.entries(IV.c)) {
-             var PV;
-             if (!(0, SV.c)(fV.cosmetics, VV) || !cV(fV.cosmetics, XV)) continue;
-             const IV = null !== (PV = LV(pV)) && void 0 !== PV ? PV : fV.cosmeticPack;
-             if (Object.entries(fV.cosmetics).every((VV => {
-                 let [PV, pV] = VV;
- ... (2 more removed lines; see GitHub link above)
+     const TU = (0, qU.memo)((function(UU) {
+       let {
+         players: oU,
+         className: yU
+       } = UU;
+       const RU = (0, qU.useRef)(null),
+         VU = (0, qU.useMemo)((() => oU.map((UU => {
+           let {
+             cosmetics: oU,
+             size: yU,
+             heldGun: qU
+           } = UU;
+           return {
+             cosmetics: oU,
+             size: yU,
+             sG: qU.name,
+ ... (1 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/244.js` (Changed code · before: `L1395-L1416` → after: `L315-L341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7cR315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7c) · [After (L315-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/244.js#L315-L341) · [Before (L1395-L1416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/244.js#L1395-L1416)

```diff
-           return null
-         }(XV, PV),
-         ZV = null === fV ? [] : [{
-           kind: "characters",
-           pack: fV
-         }],
-         bV = "characters" === VV ? gV.y : [VV, ...gV.y.filter((XV => XV !== VV))];
-       for (const IV of bV) {
-         const VV = XV[IV];
-         if (void 0 === VV || null !== fV && (0, tV.c)(fV, IV, VV)) continue;
-         const SV = wV(IV, VV, PV);
-         if (null === SV) continue;
-         const gV = void 0 === (0, pV.h)(SV) ? -1 : ZV.findIndex((VV => VV.pack === SV)); - 1 === gV ? ZV.push({
-           kind: IV,
-           pack: SV
-         }) : ZV[gV] = {
- ... (6 more removed lines; see GitHub link above)
+         }))), [oU]),
+         TU = function(UU) {
+           const [oU, yU] = (0, qU.useState)([]);
+           return (0, qU.useEffect)((() => {
+             yU(UU.map((() => !1)));
+             const oU = UU.map(((UU, oU) => {
+               let {
+                 showAfterMs: qU
+               } = UU;
+               return window.setTimeout((() => {
+                 yU((UU => UU.map(((UU, yU) => UU || yU === oU))))
+               }), qU)
+             }));
+             return () => {
+               for (const UU of oU) window.clearTimeout(UU)
+             }
+ ... (11 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/245.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/245.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-450d163292eddbdaad32f246223d671a6b93a668b9dcde03c07c8a9c54ab19ad)

#### 1. `bundles/preprod.bloxd.io/chunks/js/245.js` (Changed code · before: `L4` → after: `L4-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-450d163292eddbdaad32f246223d671a6b93a668b9dcde03c07c8a9c54ab19adR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-450d163292eddbdaad32f246223d671a6b93a668b9dcde03c07c8a9c54ab19ad) · [After (L4-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/245.js#L4-L63) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/245.js#L4)

```diff
-   36604: (VV, XV, PV) => {
+   55979: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       MobPreview: () => TU
+     });
+     var qU = yU(68),
+       RU = yU(1350),
+       DU = yU.n(RU),
+       VU = yU(55772),
+       kU = yU(36501),
+       MU = yU(55768),
+       ZU = yU(1548);
+ 
+     function nU(UU) {
+       return kU.f.openMob(UU)
+     }
+     const TU = (0, qU.memo)((function(UU) {
+ ... (44 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/245.js` (Changed code · before: `L10-L42` → after: `L69-L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-450d163292eddbdaad32f246223d671a6b93a668b9dcde03c07c8a9c54ab19adR69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-450d163292eddbdaad32f246223d671a6b93a668b9dcde03c07c8a9c54ab19ad) · [After (L69-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/245.js#L69-L120) · [Before (L10-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/245.js#L10-L42)

```diff
-     let tV = "/";
- 
-     function pV(VV) {
-       tV = VV
-     }
- 
-     function fV() {
-       return tV
-     }
-     let IV = !1;
-     async function SV(VV, XV) {
-       if (!IV) {
-         IV = !0;
-         try {
-           const [{
-             reloadBloxd: tV
- ... (17 more removed lines; see GitHub link above)
+     var qU = yU(40044),
+       RU = yU(41635);
+ 
+     function DU(UU, oU) {
+       let [yU, qU, RU] = UU;
+       return [0, .5, 1].map((UU => ({
+         timeFraction: UU,
+         rotation: {
+           Ro: "catmull-rom-spline",
+           point: [yU, qU, RU + (.5 === UU ? oU : 0)]
+         }
+       })))
+     }
+ 
+     function VU(UU, oU, yU) {
+       return {
+ ... (36 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/245.js` (Changed code · before: `L44` → after: `L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-450d163292eddbdaad32f246223d671a6b93a668b9dcde03c07c8a9c54ab19adR122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-450d163292eddbdaad32f246223d671a6b93a668b9dcde03c07c8a9c54ab19ad) · [After (L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/245.js#L122) · [Before (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/245.js#L44)

```diff
-   44042: (VV, XV, PV) => {
+   36505: (UU, oU, yU) => {
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/245.js` (Changed code · before: `L46-L66` → after: `L124-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-450d163292eddbdaad32f246223d671a6b93a668b9dcde03c07c8a9c54ab19adR124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-450d163292eddbdaad32f246223d671a6b93a668b9dcde03c07c8a9c54ab19ad) · [After (L124-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/245.js#L124-L128) · [Before (L46-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/245.js#L46-L66)

```diff
-       e: () => ZV,
-       i: () => IV,
-       m: () => gV,
-       o: () => fV,
-       s: () => SV,
-       t: () => jV
-     });
-     let tV = null,
-       pV = null;
- 
-     function fV(VV, XV) {
-       return tV = VV, pV = null, SV(XV), () => {
-         tV === VV && (tV = null, pV = null)
-       }
-     }
- 
- ... (5 more removed lines; see GitHub link above)
+       c: () => kU,
+       d: () => RU,
+       e: () => TU
+     });
+     var qU = yU(1913);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/245.js` (Changed code · before: `L70-L82` → after: `L132-L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-450d163292eddbdaad32f246223d671a6b93a668b9dcde03c07c8a9c54ab19adR132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-450d163292eddbdaad32f246223d671a6b93a668b9dcde03c07c8a9c54ab19ad) · [After (L132-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/245.js#L132-L155) · [Before (L70-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/245.js#L70-L82)

```diff
-       null !== (XV = tV) && void 0 !== XV && XV(VV) && (pV = {
-         ...VV
-       })
-     }
- 
-     function gV() {
-       return "undefined" === typeof location ? null : function(VV) {
-         const XV = new URLSearchParams(VV).get("renderDistanceMax");
-         if (null === XV || !/^\d{1,2}$/.test(XV)) return null;
-         const PV = Number(XV);
-         return PV >= 1 && PV <= 64 ? PV : null
-       }(location.search)
-     }
+       return {
+         ...kU.store,
+         yaw: kU.store.yaw + (null !== (oU = qU.c[UU].previewYaw) && void 0 !== oU ? oU : 0)
+       }
+     }
+     const DU = {
+         yaw: .61 * Math.PI,
+         pitch: Math.PI / 2.05,
+         radius: 30,
+         target: [0, 0, 0]
+       },
+       VU = {
+         ...DU,
+         radius: 33,
+         target: [0, 3.9, 0]
+       },
+ ... (8 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/245.js` (Changed code · before: `L85-L95` → after: `L158-L261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-450d163292eddbdaad32f246223d671a6b93a668b9dcde03c07c8a9c54ab19adR158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-450d163292eddbdaad32f246223d671a6b93a668b9dcde03c07c8a9c54ab19ad) · [After (L158-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/245.js#L158-L261) · [Before (L85-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/245.js#L85-L95)

```diff
-       return null === XV ? VV : {
-         horizontal: Math.min(VV.horizontal, XV),
-         vertical: VV.vertical
-       }
-     }
- 
-     function ZV(VV, XV) {
-       return null === XV ? VV : jV(null !== VV && void 0 !== VV ? VV : {
-         horizontal: 1 / 0,
-         vertical: 1 / 0
-       }, XV)
+       UU instanceof Promise ? UU.then(oU).catch((UU => {
+         console.error("Couldn't open the preview", UU)
+       })) : oU(UU)
+     }
+     class ZU {
+       constructor(UU) {
+         this.opened = null, this.view = null, this.size = null, this.closed = !1, MU(UU, (UU => {
+           this.closed ? UU.close() : (this.opened = UU, null !== this.size && UU.resize(this.size.width, this.size.height), null !== this.view && UU.show(this.view))
+         }))
+       }
+       show(UU) {
+         var oU;
+         this.view = UU, null === (oU = this.opened) || void 0 === oU || oU.show(UU)
+       }
+       resize(UU, oU) {
+         var yU;
+ ... (88 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/245.js` (Changed code · before: `L98` → after: `L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-450d163292eddbdaad32f246223d671a6b93a668b9dcde03c07c8a9c54ab19adR264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-450d163292eddbdaad32f246223d671a6b93a668b9dcde03c07c8a9c54ab19ad) · [After (L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/245.js#L264) · [Before (L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/245.js#L98)

```diff
-   44056: (VV, XV, PV) => {
+   36501: (UU, oU, yU) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/245.js` (Changed code · before: `L100-L163` → after: `L266-L298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-450d163292eddbdaad32f246223d671a6b93a668b9dcde03c07c8a9c54ab19adR266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-450d163292eddbdaad32f246223d671a6b93a668b9dcde03c07c8a9c54ab19ad) · [After (L266-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/245.js#L266-L298) · [Before (L100-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/245.js#L100-L163)

```diff
-       e: () => pV,
-       i: () => fV
-     });
-     let tV = null;
- 
-     function pV(VV, XV) {
-       tV = {
-         conn: VV,
-         reason: XV
-       }
-     }
- 
-     function fV(VV) {
-       var XV;
-       const PV = (null === (XV = tV) || void 0 === XV ? void 0 : XV.conn) === VV ? tV.reason : null;
-       return tV = null, PV
- ... (48 more removed lines; see GitHub link above)
+       b: () => qU.c,
+       d: () => qU.d,
+       f: () => qU.e
+     });
+     var qU = yU(36505);
+     class RU {
+       constructor(UU) {
+         this.load = UU, this.loaded = null, this.loading = null
+       }
+       run(UU) {
+         return null !== this.loaded ? UU(this.loaded) : (this.loading ??= this.load().then((UU => (this.loaded = UU, UU)), (UU => {
+           throw this.loading = null, UU
+         })), this.loading.then(UU))
+       }
+     }
+     class DU {
+ ... (17 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/246.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/246.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768)

#### 1. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L4` → after: `L4-L388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L4-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/246.js#L4-L388) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/246.js#L4)

```diff
-   36645: (VV, XV, PV) => {
+   39223: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       default: () => yo
+     });
+     var qU = yU(68);
+     const RU = "newPlayerDeal",
+       DU = 36e5,
+       VU = [4, 12, 20, 20, 30];
+     const kU = 12 * DU;
+ 
+     function MU(UU) {
+       return UU - kU
+     }
+ 
+     function ZU(UU, oU, yU) {
+       const qU = MU(yU);
+ ... (369 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L7` → after: `L391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/246.js#L391) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/246.js#L7)

```diff
-       h: () => fV
+       g: () => CU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L9-L27` → after: `L393-L509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L393-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/246.js#L393-L509) · [Before (L9-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/246.js#L9-L27)

```diff
-     var tV = PV(5070);
- 
-     function pV() {
-       if ("undefined" === typeof BroadcastChannel) return null;
-       const VV = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
-       try {
-         const XV = new BroadcastChannel(tV.k);
-         XV.postMessage({
-           stored: VV
-         }), XV.close()
-       } catch {
-         return null
-       }
-       return VV
-     }
- 
- ... (3 more removed lines; see GitHub link above)
+     yU(36518);
+     var qU = yU(68),
+       RU = yU(1350),
+       DU = yU.n(RU),
+       VU = yU(1440),
+       kU = yU(1799),
+       MU = yU(4020),
+       ZU = yU(1721),
+       nU = yU(3711),
+       TU = yU(4781),
+       hU = yU(3396),
+       PU = yU(1548);
+ 
+     function pU(UU) {
+       let {
+         endsAt: oU,
+ ... (101 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L30` → after: `L512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/246.js#L512) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/246.js#L30)

```diff
-   36638: (VV, XV, PV) => {
+   36523: (UU, oU, yU) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L32-L34` → after: `L514-L515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L514-L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/246.js#L514-L515) · [Before (L32-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/246.js#L32-L34)

```diff
-       c: () => IV,
-       d: () => pV,
-       f: () => fV
+       b: () => sU,
+       c: () => aU
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L36-L46` → after: `L517-L551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L517-L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/246.js#L517-L551) · [Before (L36-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/246.js#L36-L46)

```diff
-     var tV = PV(5070);
-     async function pV(VV, XV, PV) {
-       let pV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
-       const fV = IV(await VV.getItem(tV.h, XV));
-       if (null === fV || pV()) return null;
-       const SV = await VV.getItem(tV.i, XV);
-       return pV() ? null : (await async function(VV) {
-         await Promise.all([VV.removeItem(tV.h), VV.removeItem(tV.i)])
-       }(VV).catch(PV), {
-         pack: fV,
-         source: "string" === typeof SV ? SV : null
+     yU(36518);
+     var qU = yU(4769),
+       RU = yU(1833),
+       DU = yU(4754),
+       VU = yU(4738),
+       kU = yU(4260),
+       MU = yU(4275),
+       ZU = yU(1440),
+       nU = yU(1687),
+       TU = yU(1369),
+       hU = yU(1799),
+       PU = yU(1721),
+       pU = yU(3711),
+       mU = yU(4044),
+       CU = yU(4003),
+       wU = yU(4008),
+ ... (19 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L51-L198` → after: `L556-L630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L556-L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/246.js#L556-L630) · [Before (L51-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/246.js#L51-L198)

```diff
-       return (0, tV.r)() ? Promise.resolve(null) : pV(VV, !1, (VV => {
-         console.error("Error removing temporary texture pack: ", VV)
-       }), tV.r)
-     }
- 
-     function IV(VV) {
-       if ("object" !== typeof VV || null === VV) return null;
-       const XV = VV.metaData;
-       return "object" !== typeof XV || null === XV || "string" !== typeof XV.id ? null : VV
-     }
-   },
-   56372: (VV, XV, PV) => {
-     function tV(VV) {
-       return null === VV.gameSource ? "player" : "customGame"
-     }
-     PV.d(XV, {
- ... (132 more removed lines; see GitHub link above)
+       let {
+         gems: oU,
+         close: yU
+       } = UU;
+       const {
+         t: qU
+       } = (0, ZU.J)();
+       return (0, FU.jsxs)("div", {
+         className: "NewPlayerDealAdded",
+         children: [(0, FU.jsxs)("div", {
+           className: "NewPlayerDealAddedHead",
+           children: [(0, FU.jsx)(PU.c, {
+             name: "circle-check"
+           }), (0, FU.jsx)(pU.c, {
+             amount: oU
+           }), (0, FU.jsx)("span", {
+ ... (59 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L201-L459` → after: `L633-L635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L633-L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/246.js#L633-L635) · [Before (L201-L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/246.js#L201-L459)

```diff
-       onPlayerPackChange(VV) {
-         return this.ownListeners.add(VV), () => {
-           this.ownListeners.delete(VV)
-         }
-       }
-       isUsingCustomGameTexturePack(VV) {
-         return (0, cV.e)(this.state, VV)
-       }
-       setGamePackConfirm(VV) {
-         this.confirmGamePack = VV
-       }
-       subscribe(VV) {
-         return this.listeners.set(VV, null), this.ready.then((() => {
-           this.deliver(VV)
-         })), () => {
-           this.listeners.delete(VV)
- ... (243 more removed lines; see GitHub link above)
+     }
+   },
+   36518: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/247.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/247.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0)

#### 1. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L4-L9` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/247.js#L4-L6) · [Before (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/247.js#L4-L9)

```diff
-   36653: (VV, XV, PV) => {
-     PV.r(XV), PV.d(XV, {
-       packDisplayName: () => TV,
-       packModelMessage: () => wV,
-       packModelSummary: () => eV,
-       refusedPackModels: () => nV
+   36526: (UU, oU, yU) => {
+     yU.d(oU, {
+       d: () => qU
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L11-L162` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/247.js#L8) · [Before (L11-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/247.js#L11-L162)

```diff
-     var tV = PV(36655),
-       pV = PV(36659);
-     const fV = "DRACO",
-       IV = 0,
-       SV = 1,
-       gV = 0,
-       jV = 1,
-       ZV = 32768;
- 
-     function cV(VV) {
-       const XV = new DataView(VV.buffer, VV.byteOffset, VV.byteLength);
-       let PV = 0;
-       const tV = () => {
-           if (PV >= VV.byteLength) throw new RangeError("past the stream");
-           return VV[PV++]
-         },
- ... (136 more removed lines; see GitHub link above)
+     const qU = 10
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/248.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/248.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016)

#### 1. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/248.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/248.js#L2)

```diff
- export const ids = [248];
+ export const ids = [247, 248];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L4` → after: `L4-L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L4-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/248.js#L4-L276) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/248.js#L4)

```diff
-   36655: (VV, XV, PV) => {
+   39100: (UU, oU, yU) => {
+     yU.d(oU, {
+       c: () => CU,
+       e: () => PU,
+       g: () => mU
+     });
+     var qU = yU(1350),
+       RU = yU.n(qU),
+       DU = yU(39140),
+       VU = yU(39131),
+       kU = yU(39156),
+       MU = yU(1440),
+       ZU = yU(39105),
+       nU = yU(39149),
+       TU = yU(1548);
+ 
+ ... (257 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L7-L74` → after: `L279-L290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L279-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/248.js#L279-L290) · [Before (L7-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/248.js#L7-L74)

```diff
-       f: () => dV,
-       h: () => WV
-     });
-     var tV = PV(36659);
-     const pV = {
-         fileBytes: 4194304,
-         vertices: 65535,
-         indices: 196608,
-         accessorElements: 196608,
-         primitives: 64,
-         nodes: 128,
-         meshes: 64,
-         materials: 8,
-         images: 8,
-         imageSide: 1024
-       },
- ... (52 more removed lines; see GitHub link above)
+       h: () => MU,
+       l: () => TU,
+       m: () => ZU,
+       n: () => VU,
+       q: () => kU
+     });
+     var qU = yU(39131),
+       RU = yU(39110),
+       DU = yU(39140);
+ 
+     function VU(UU) {
+       return UU.achRecent.length > 0 || UU.achSets.some((UU => UU.achUnlocked > 0))
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L95-L379` → after: `L295-L305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L295-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/248.js#L295-L305) · [Before (L95-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/248.js#L95-L379)

```diff
-       return `${VV.normalized?"normalized ":""}${null!==(XV=tV.d[VV.componentType])&&void 0!==XV?XV:VV.componentType} ${VV.type}`
-     }
- 
-     function lV(VV) {
-       const XV = XV => {
-         var PV;
-         return null !== (PV = VV[XV]) && void 0 !== PV ? PV : -1
-       };
-       return 255 === XV(0) && 216 === XV(1) ? "JPEG" : 82 === XV(0) && 73 === XV(1) && 87 === XV(8) && 69 === XV(9) ? "WebP" : 171 === XV(0) && 75 === XV(1) && 84 === XV(2) && 88 === XV(3) ? "KTX2" : "non-PNG"
-     }
- 
-     function EV(VV) {
-       return VV.length >= 24 && [137, 80, 78, 71, 13, 10, 26, 10].every(((XV, PV) => VV[PV] === XV)) && 73 === VV[12] && 72 === VV[13] && 68 === VV[14] && 82 === VV[15]
-     }
- 
-     function OV(VV) {
- ... (269 more removed lines; see GitHub link above)
+       return oU || (null !== (yU = UU.achXp) && void 0 !== yU ? yU : 0) > 0 || VU(UU)
+     }
+ 
+     function MU(UU) {
+       let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : qU.g;
+       const yU = [],
+         VU = [];
+       let kU = 0;
+       for (const qU of UU) {
+         const UU = oU.getDefinition(qU);
+         UU && (oU.isClaimableIn(qU, []) ? (yU.push(qU), kU += (0, RU.Z)(UU)) : VU.push((0, DU.k)(qU).scope))
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L381-L394` → after: `L307-L313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L307-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/248.js#L307-L313) · [Before (L381-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/248.js#L381-L394)

```diff
-     }
- 
-     function aV(VV) {
-       const XV = WV(VV.byteLength);
-       if (XV) return XV;
-       try {
-         const {
-           json: XV,
-           bin: PV
-         } = (0, tV.B)(VV);
-         return dV(XV, PV)
-       } catch (PV) {
-         if (PV instanceof tV.m) return PV.reason;
-         throw PV
+       if (0 === yU.length && 0 === VU.length) return null;
+       const MU = new Set(VU);
+       return {
+         keys: yU,
+         xp: kU,
+         inGames: VU.length,
+         inGameScope: 1 === MU.size ? [...MU][0] : null
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L398` → after: `L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/248.js#L330) · [Before (L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/248.js#L398)

```diff
-   36659: (VV, XV, PV) => {
+   36526: (UU, oU, yU) => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L400-L531` → after: `L332-L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L332-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/248.js#L332-L334) · [Before (L400-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/248.js#L400-L531)

```diff
-       c: () => LV,
-       d: () => kV,
-       g: () => wV,
-       i: () => IV,
-       m: () => fV,
-       q: () => TV,
-       r: () => cV,
-       u: () => bV,
-       x: () => SV,
-       B: () => ZV
-     });
-     const tV = 1179937895,
-       pV = 1313821514;
-     class fV extends Error {
-       constructor(VV) {
-         super(`GLB refused: it ${VV}`), this.reason = VV, this.name = "GlbRefused"
- ... (116 more removed lines; see GitHub link above)
+       d: () => qU
+     });
+     const qU = 10
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/249.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/249.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/249.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559bR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559b) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/249.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/249.js#L2)

```diff
- export const ids = [249];
+ export const ids = [247, 249];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/249.js` (Changed code · before: `L4` → after: `L4-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559b) · [After (L4-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/249.js#L4-L109) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/249.js#L4)

```diff
-   36663: (VV, XV, PV) => {
+   39100: (UU, oU, yU) => {
+     yU.d(oU, {
+       c: () => CU,
+       e: () => PU,
+       g: () => mU
+     });
+     var qU = yU(1350),
+       RU = yU.n(qU),
+       DU = yU(39140),
+       VU = yU(39131),
+       kU = yU(39156),
+       MU = yU(1440),
+       ZU = yU(39105),
+       nU = yU(39149),
+       TU = yU(1548);
+ 
+ ... (90 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/249.js` (Changed code · before: `L6-L15` → after: `L111-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559bR111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559b) · [After (L111-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/249.js#L111-L112) · [Before (L6-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/249.js#L6-L15)

```diff
-       animatedBlockTextures: () => gV,
-       armourAtlasUrl: () => IV,
-       averageColors: () => jV,
-       blockAtlasUrls: () => fV,
-       blockAtlasWidth: () => tV,
-       buildHash: () => cV,
-       builtTextureIndexFingerprint: () => ZV,
-       imagesPerAtlas: () => pV,
-       outputHash: () => bV,
-       rotatedBlockTextures: () => SV
+       PlayerProfileAchievements: () => rU,
+       default: () => sU
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/249.js` (Changed code · before: `L17-L10950` → after: `L114-L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559bR114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559b) · [After (L114-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/249.js#L114-L385) · [Before (L17-L10950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/249.js#L17-L10950)

```diff
-     const tV = 8,
-       pV = [256, 256, 256, 256, 256, 256, 130],
-       fV = [PV(36672), PV(36680), PV(36682), PV(36690), PV(36694), PV(36699), PV(36706)],
-       IV = PV(36715),
-       SV = {
-         "alloy_kiln_top[rot[1": PV(36720),
-         "alloy_kiln_top[rot[2": PV(36728),
-         "alloy_kiln_top[rot[3": PV(36735),
-         "alloy_kiln_top[rot[4": PV(36742),
-         "auto_bench_top[rot[1": PV(36746),
-         "auto_bench_top[rot[2": PV(36754),
-         "auto_bench_top[rot[3": PV(36759),
-         "auto_bench_top[rot[4": PV(36762),
-         "belt_tunnel_exit_top[rot[1": PV(36768),
-         "belt_tunnel_exit_top[rot[2": PV(36771),
-         "belt_tunnel_exit_top[rot[3": PV(36779),
- ... (10918 more removed lines; see GitHub link above)
+     yU(39094);
+     var qU = yU(68),
+       RU = yU(39184),
+       DU = yU(1440),
+       VU = yU(44394);
+     const kU = 64;
+     var MU = yU(1860),
+       ZU = yU(1377),
+       nU = yU(5495),
+       TU = yU(39166);
+     async function hU(UU) {
+       const oU = await ZU.userContextManager.getCurrentUserContext(),
+         yU = [];
+       try {
+         for (let qU = 0; qU < UU.length; qU += kU) {
+           const RU = {
+ ... (256 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/250.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/250.js` (27 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/250.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437bR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437b) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/250.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/250.js#L2)

```diff
- export const ids = [250];
+ export const ids = [247, 250];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/250.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437b) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/250.js#L4-L7) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/250.js#L4-L6)

```diff
-   38682: (VV, XV, PV) => {
-     PV.r(XV), PV.d(XV, {
-       WasmTextureWorker: () => eV
+   44375: (UU, oU, yU) => {
+     yU.d(oU, {
+       e: () => PU,
+       h: () => TU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/250.js` (Changed code · before: `L8-L11` → after: `L9-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437bR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437b) · [After (L9-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/250.js#L9-L17) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/250.js#L8-L11)

```diff
-     var tV = PV(670),
-       pV = PV(5020),
-       fV = PV(38690),
-       IV = PV.n(fV);
+     yU(44379);
+     var qU = yU(1350),
+       RU = yU.n(qU),
+       DU = yU(1440),
+       VU = yU(39105),
+       kU = yU(44363),
+       MU = yU(39149),
+       ZU = yU(44387),
+       nU = yU(1548);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/250.js` (Changed code · before: `L14` → after: `L20-L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437bR20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437b) · [After (L20-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/250.js#L20-L137) · [Before (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/250.js#L14)

```diff
-       return IV()('(()=>{var VV={d:(XV,PV)=>{for(var tV in PV)VV.o(PV,tV)&&!VV.o(XV,tV)&&Object.defineProperty(XV,tV,{enumerable:!0,get:PV[tV]})},o:(VV,XV)=>Object.prototype.hasOwnProperty.call(VV,XV),r:VV=>{"undefined"!==typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(V … [truncated]
+       const {
+         t: UU
+       } = (0, DU.J)();
+       return (0, nU.jsx)("span", {
+         className: "AchievementUnverifiedBadge",
+         title: UU("achievements:unverifiedHint"),
+         children: UU("achievements:unverified")
+       })
+     }
+ 
+     function hU(UU) {
+       let {
+         snapshot: oU
+       } = UU;
+       const {
+         t: yU,
+ ... (102 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/250.js` (Changed code · before: `L23` → after: `L141-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437bR141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437b) · [After (L141-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/250.js#L141-L160) · [Before (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/250.js#L23)

```diff
-       return "" === VV ? [] : VV.split("\0")
+       let {
+         difficulty: oU,
+         labelShown: yU = !0
+       } = UU;
+       const {
+         t: MU
+       } = (0, RU.J)(), ZU = qU.h.indexOf(oU) + 1;
+       return (0, VU.jsxs)("span", {
+         className: `AchievementDifficultyPips ${kU(oU)}`,
+         children: [(0, VU.jsx)("span", {
+           className: "AchievementDifficultyPipRow",
+           "aria-hidden": !0,
+           children: qU.h.map(((UU, oU) => (0, VU.jsx)("span", {
+             className: oU < ZU ? "AchievementDifficultyPip Filled" : "AchievementDifficultyPip"
+           }, UU)))
+         }), (0, VU.jsx)("span", {
+ ... (4 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/250.js` (Changed code · before: `L27-L28` → after: `L173-L228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437bR173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437b) · [After (L173-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/250.js#L173-L228) · [Before (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/250.js#L27-L28)

```diff
-       if ("" !== VV)
-         for (const XV of VV.split("\n")) console.error(XV)
+       let {
+         value: oU,
+         target: yU,
+         compact: qU = !1
+       } = UU;
+       const {
+         t: kU,
+         selectedLanguage: MU
+       } = (0, DU.J)(), ZU = kU("achievements:progress", {
+         value: oU.toLocaleString(MU.code),
+         target: yU.toLocaleString(MU.code)
+       });
+       return (0, VU.jsxs)("div", {
+         className: RU()("AchievementProgress", {
+           Compact: qU
+         }),
+ ... (40 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/250.js` (Changed code · before: `L32-L41` → after: `L232-L281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437bR232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437b) · [After (L232-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/250.js#L232-L281) · [Before (L32-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/250.js#L32-L41)

```diff
-       return async function(VV, XV) {
-         const PV = Object.keys(VV),
-           tV = [],
-           pV = new Map,
-           fV = new Uint32Array(PV.length);
-         for (const [IV, SV] of PV.entries()) {
-           const {
-             url: XV
-           } = VV[SV];
-           pV.has(XV) || (pV.set(XV, tV.length), tV.push(XV)), fV[IV] = pV.get(XV)
+       return "unlocks" === UU.kind && "unlocks" === oU.kind ? {
+         kind: "unlocks",
+         events: [...UU.events, ...oU.events]
+       } : "claimed" === UU.kind && "claimed" === oU.kind ? {
+         kind: "claimed",
+         claimed: (0, MU.d)(UU.claimed, oU.claimed)
+       } : null
+     }
+     var TU = yU(2267),
+       hU = (yU(39094), yU(1350)),
+       PU = yU.n(hU),
+       pU = yU(236),
+       mU = yU(39140),
+       CU = yU(39131),
+       wU = yU(39110),
+       KU = yU(1440),
+ ... (34 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/250.js` (Changed code · before: `L44-L46` → after: `L359-L367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437bR359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437b) · [After (L359-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/250.js#L359-L367) · [Before (L44-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/250.js#L44-L46)

```diff
-           sources: await XV(tV),
-           names: PV.join("\0"),
-           sourceOfName: fV
+           name: VU.title,
+           happened: (0, YU.jsxs)(YU.Fragment, {
+             children: [(0, YU.jsx)(OU.c, {
+               difficulty: VU.difficulty,
+               labelShown: !1
+             }), oU]
+           }),
+           gains: ZU,
+           description: `${(0,JU.q)(UU,VU.scope)} \xb7 ${VU.description}`
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/250.js` (Changed code · before: `L48-L76` → after: `L369-L387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437bR369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437b) · [After (L369-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/250.js#L369-L387) · [Before (L48-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/250.js#L48-L76)

```diff
-       }(VV, (async VV => {
-         const PV = await async function(VV, XV) {
-           const PV = new AbortController,
-             tV = () => {
-               PV.abort()
-             };
-           XV.addEventListener("abort", tV);
-           try {
-             const XV = await Promise.all(VV.map((async VV => {
-               try {
-                 const XV = await fetch(VV, {
-                   signal: PV.signal
-                 });
-                 if (!XV.ok) throw new Error(`HTTP ${XV.status}`);
-                 return [VV, await XV.blob()]
-               } catch (XV) {
- ... (13 more removed lines; see GitHub link above)
+       }
+       const nU = (0, JU.x)(UU, oU, qU.map((UU => UU.title)));
+       return {
+         name: (0, YU.jsxs)("span", {
+           className: "AchievementNotificationToastTitles",
+           children: [(0, YU.jsx)("span", {
+             className: "AchievementNotificationToastTitlesNamed",
+             children: nU.named
+           }), null !== nU.more && (0, YU.jsx)("span", {
+             className: "AchievementNotificationToastTitlesMore",
+             children: nU.more
+           })]
+         }),
+         happened: UU("achievements:toastMany", {
+           count: qU.length.toLocaleString(oU)
+         }),
+ ... (3 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/250.js` (Changed code · before: `L80-L81` → after: `L391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437bR391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437b) · [After (L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/250.js#L391) · [Before (L80-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/250.js#L80-L81)

```diff
-       const PV = ZV.p.from(VV, XV ? ZV.l.Optional : ZV.l.Error);
-       return PV.code !== ZV.l.Fetch && PV.code !== ZV.l.Error && (0, jV.f)(PV.message), PV
+       return "claimed" !== UU.kind && ZU(UU).some((UU => oU.claimable.includes(UU)))
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/250.js` (Changed code · before: `L85-L87` → after: `L395-L478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437bR395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437b) · [After (L395-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/250.js#L395-L478) · [Before (L85-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/250.js#L85-L87)

```diff
-       return VV.message ? new Error(`the texture worker failed: ${VV.message}`) : new ZV.p(ZV.l.Load, "the texture worker failed to start")
-     }
-     class eV {
+       const oU = function(UU, oU) {
+         const yU = ZU(UU).flatMap((UU => {
+           var yU;
+           return oU.claimable.includes(UU) && null !== (yU = QU(UU, oU)) && void 0 !== yU ? yU : []
+         }));
+         return yU.length > 0 ? AU(yU).key : null
+       }(UU, VU.achievementClientState.getSnapshot());
+       null !== oU && (0, sU.i)(oU), DU.e.set({
+         openEverythingMenuName: RU.B
+       })
+     }(0, TU.h)({
+       View: function(UU) {
+         let {
+           toastKey: oU,
+           card: yU,
+           showKeys: RU,
+ ... (68 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/250.js` (Changed code · before: `L89-L91` → after: `L480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437bR480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437b) · [After (L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/250.js#L480) · [Before (L89-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/250.js#L89-L91)

```diff
-         this.worker = VV, this.failure = void 0, this.abandonStep = null, VV.addEventListener("error", (VV => {
-           VV.preventDefault(), this.failure ??= nV(VV)
-         }))
+         this.options = UU, this.pending = [], this.flushTimeout = null, this.AZ = [], this.isHeld = !1
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/250.js` (Changed code · before: `L93-L202` → after: `L482-L494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437bR482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437b) · [After (L482-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/250.js#L482-L494) · [Before (L93-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/250.js#L93-L202)

```diff
-       static async generateRequired(VV, XV, PV, fV) {
-         let IV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : ZV.b,
-           jV = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
-         const bV = (0, gV.k)();
-         if (null !== bV) throw wV(new ZV.p(ZV.l.Load, bV), !1);
-         let kV;
-         const nV = new AbortController;
-         try {
-           kV = new eV(function() {
-             try {
-               return new SV
-             } catch (VV) {
-               throw new ZV.p(ZV.l.Load, `the texture worker failed to start: ${(0,cV.h)(VV)}`)
-             }
-           }());
-           const bV = (0, gV.b)().catch((VV => {
- ... (94 more removed lines; see GitHub link above)
+       attach(UU) {
+         const oU = [UU.onUnlock((UU => {
+           this.push(UU)
+         })), UU.onBackfill((UU => {
+           this.pushBackfill(UU)
+         })), UU.onClaimed((UU => {
+           this.pushClaimed(UU)
+         })), UU.subscribe((() => {
+           !0 === UU.getSnapshot().hidden && this.clear()
+         }))];
+         return () => {
+           for (const UU of oU) UU();
+           this.clear()
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/250.js` (Changed code · before: `L205-L214` → after: `L497-L501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437bR497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437b) · [After (L497-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/250.js#L497-L501) · [Before (L205-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/250.js#L205-L214)

```diff
-       async generateOptional() {
-         let VV;
-         try {
-           VV = await this.request({
-             type: "optional"
-           }, [])
-         } catch (XV) {
-           throw wV(XV, !0)
-         } finally {
-           this.terminate()
+       setHeld(UU) {
+         if (this.isHeld = UU, !UU) {
+           const UU = this.AZ;
+           this.AZ = [];
+           for (const oU of UU) this.show(oU)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/250.js` (Changed code · before: `L233-L235` → after: `L504-L532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437bR504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437b) · [After (L504-L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/250.js#L504-L532) · [Before (L233-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/250.js#L233-L235)

```diff
-       terminate() {
-         var VV;
-         this.worker.terminate(), null === (VV = this.abandonStep) || void 0 === VV || VV.call(this)
+       achievementsMenuOpened() {
+         this.pending = [], this.AZ = this.AZ.filter((UU => "claimed" === UU.kind)), kU.g.hideAchievements((UU => "claimed" !== UU.kind))
+       }
+       push(UU) {
+         this.pending.push(UU), this.flushTimeout ??= setTimeout((() => {
+           this.flushTimeout = null, this.flush()
+         }), 250)
+       }
+       pushBackfill(UU) {
+         !this.options.isAchievementsMenuOpen() && UU.keys.some(this.options.isAnnounceable) && this.show({
+           kind: "backfill",
+           backfill: UU
+         })
+       }
+       pushClaimed(UU) {
+         UU.keys.some(this.options.isAnnounceable) && this.show({
+ ... (13 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/250.js` (Changed code · before: `L237-L276` → after: `L534-L538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437bR534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437b) · [After (L534-L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/250.js#L534-L538) · [Before (L237-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/250.js#L237-L276)

```diff
-       request(VV, XV, PV) {
-         return new Promise(((tV, pV) => {
-           if (void 0 !== this.failure) return void pV(this.failure);
-           let fV = ZV.s.None,
-             IV = 0,
-             SV = null;
-           const gV = () => {
-             var VV;
-             null === (VV = SV) || void 0 === VV || VV.stop(), this.abandonStep = null, this.worker.onmessage = null, this.worker.onerror = null, this.worker.onmessageerror = null
-           };
-           this.abandonStep = () => {
-             gV(), pV(new Error("the texture worker was terminated"))
-           }, this.worker.onmessage = XV => {
-             let {
-               data: jV
-             } = XV;
- ... (24 more removed lines; see GitHub link above)
+       show(UU) {
+         if (this.isHeld) {
+           for (const [oU, yU] of this.AZ.entries()) {
+             const qU = nU(yU, UU);
+             if (qU) return void(this.AZ[oU] = qU)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/250.js` (Changed code · before: `L278` → after: `L540-L541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437bR540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437b) · [After (L540-L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/250.js#L540-L541) · [Before (L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/250.js#L278)

```diff
-         }))
+           this.AZ.push(UU)
+         } else kU.g.showAchievement(UU, (oU => nU(oU, UU)))
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/250.js` (Changed code · before: `L280` → after: `L543-L546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437bR543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437b) · [After (L543-L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/250.js#L543-L546) · [Before (L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/250.js#L280)

```diff
-     }
+     }({
+       isAchievementsMenuOpen: () => DU.e.get("openEverythingMenuName") === RU.B,
+       isAnnounceable: UU => null !== QU(UU, VU.achievementClientState.getSnapshot())
+     });
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/250.js` (Changed code · before: `L282-L283` → after: `L548-L557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437bR548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437b) · [After (L548-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/250.js#L548-L557) · [Before (L282-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/250.js#L282-L283)

```diff
-     function sV(VV, XV) {
-       return XV > 0 ? `${VV}, its module's memory ${Math.round(XV/2**20)} MiB` : VV
+     function vU() {
+       const {
+         openEverythingMenuName: UU,
+         loadingOverlayVisible: oU
+       } = (0, DU.q)(["openEverythingMenuName", "loadingOverlayVisible"]), yU = UU === RU.B;
+       return (0, qU.useEffect)((() => {
+         zU.setHeld(oU || yU)
+       }), [oU, yU]), (0, qU.useEffect)((() => zU.attach(VU.achievementClientState)), []), (0, qU.useEffect)((() => {
+         yU && zU.achievementsMenuOpened()
+       }), [yU]), null
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/250.js` (Changed code · before: `L286` → after: `L560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437bR560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437b) · [After (L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/250.js#L560) · [Before (L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/250.js#L286)

```diff
-   38710: (VV, XV, PV) => {
+   44314: (UU, oU, yU) => {
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/250.js` (Changed code · before: `L290-L291` → after: `L564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437bR564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437b) · [After (L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/250.js#L564) · [Before (L290-L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/250.js#L290-L291)

```diff
-       h: () => fV,
-       l: () => IV
+       h: () => PU
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/250.js` (Changed code · before: `L293-L294` → after: `L566-L567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437bR566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437b) · [After (L566-L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/250.js#L566-L567) · [Before (L293-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/250.js#L293-L294)

```diff
-     const tV = 1024,
-       pV = 1024 * tV;
+     var qU = yU(68),
+       RU = yU(44273);
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/250.js` (Changed code · before: `L297` → after: `L570-L642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437bR570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437b) · [After (L570-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/250.js#L570-L642) · [Before (L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/250.js#L297)

```diff
-       return 2 ** Math.floor(Math.log2(Math.max(1, VV / pV)))
+       let {
+         achRarities: oU
+       } = UU;
+       return new Map(Object.entries(oU).map((UU => {
+         let [oU, {
+           achPercent: yU,
+           achTier: qU
+         }] = UU;
+         return [oU, {
+           percent: yU,
+           tier: qU
+         }]
+       })))
+     }
+     var VU = yU(1860),
+       kU = yU(1377),
+ ... (57 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/250.js` (Changed code · before: `L301` → after: `L655-L666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437bR655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437b) · [After (L655-L666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/250.js#L655-L666) · [Before (L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/250.js#L301)

```diff
-       return (VV / pV).toFixed(1)
+       RU = {
+         key: UU,
+         atMs: performance.now()
+       }
+     }
+ 
+     function VU() {
+       return RU && performance.now() - RU.atMs < qU ? RU.key : null
+     }
+ 
+     function kU() {
+       RU = null
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/250.js` (Changed code · before: `L304-L313` → after: `L669-L707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437bR669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437b) · [After (L669-L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/250.js#L669-L707) · [Before (L304-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/250.js#L304-L313)

```diff
-   38690: VV => {
-     VV.exports = function(VV, XV, PV, tV) {
-       var pV = self || window;
-       try {
-         try {
-           var fV;
-           try {
-             fV = new pV.Blob([VV])
-           } catch (jV) {
-             (fV = new(pV.BlobBuilder || pV.WebKitBlobBuilder || pV.MozBlobBuilder || pV.MSBlobBuilder)).append(VV), fV = fV.getBlob()
+   44387: (UU, oU, yU) => {
+     yU.d(oU, {
+       b: () => VU,
+       d: () => DU
+     });
+     var qU = yU(39140);
+ 
+     function RU(UU, oU) {
+       let yU = 0;
+       for (const DU in UU.unlocks) {
+         var RU;
+         (null === (RU = (0, qU.k)(DU)) || void 0 === RU ? void 0 : RU.scope) === oU && yU++
+       }
+       return yU
+     }
+ 
+ ... (23 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/250.js` (Changed code · before: `L315-L324` → after: `L709-L717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437bR709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437b) · [After (L709-L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/250.js#L709-L717) · [Before (L315-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/250.js#L315-L324)

```diff
-           var IV = pV.URL || pV.webkitURL,
-             SV = IV.createObjectURL(fV),
-             gV = new pV[XV](SV, PV);
-           return IV.revokeObjectURL(SV), gV
-         } catch (jV) {
-           return new pV[XV]("data:application/javascript,".concat(encodeURIComponent(VV)), PV)
-         }
-       } catch (jV) {
-         if (!tV) throw Error("Inline worker is not supported");
-         return new pV[XV](tV, PV)
+         }));
+         yU.push({
+           scope: DU,
+           name: VU,
+           current: !0,
+           unlocked: RU(UU, DU),
+           total: kU.length,
+           achievements: [...kU.filter((UU => null !== UU.unlockedAt)), ...kU.filter((UU => null === UU.unlockedAt))]
+         })
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/250.js` (Changed code · before: `L327` → after: `L729-L746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437bR729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437b) · [After (L729-L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/250.js#L729-L746) · [Before (L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/250.js#L327)

```diff
-   }
+ 
+     function VU(UU, oU) {
+       const yU = (0, qU.k)(oU);
+       if (!yU || !(0, qU.g)(yU.scope)) return null;
+       const [RU] = DU(UU), VU = null !== RU && void 0 !== RU && RU.current && RU.scope === yU.scope ? RU.achievements.find((UU => UU.key === oU)) : void 0;
+       return VU ? {
+         ...VU,
+         gameName: RU.name
+       } : null
+     }
+   },
+   36526: (UU, oU, yU) => {
+     yU.d(oU, {
+       d: () => qU
+     });
+     const qU = 10
+ ... (2 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/251.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/251.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e)

#### 1. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L3` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/251.js#L2) · [Before (L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/251.js#L3)

```diff
- export const ids = [251];
+ export const ids = [247, 251];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L5-L12` → after: `L4-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L4-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/251.js#L4-L27) · [Before (L5-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/251.js#L5-L12)

```diff
-   42779: (VV, XV, PV) => {
-     function tV() {
-       return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
-     }
- 
-     function pV(VV) {
-       return VV instanceof Uint8Array && (!tV() || !Buffer.isBuffer(VV))
-     }
+   53844: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       GameAchievementsPanel: () => JU,
+       default: () => OU
+     });
+     yU(39094);
+     var qU = yU(68),
+       RU = yU(1350),
+       DU = yU.n(RU),
+       VU = yU(1331),
+       kU = yU(39131),
+       MU = yU(44299),
+       ZU = yU(1440),
+       nU = yU(44289),
+       TU = yU(1799),
+       hU = yU(1721),
+ ... (8 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L15` → after: `L30-L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L30-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/251.js#L30-L94) · [Before (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/251.js#L15)

```diff
-       return VV instanceof ArrayBuffer
+       let {
+         view: oU,
+         context: yU
+       } = UU;
+       const {
+         t: qU,
+         selectedLanguage: RU
+       } = (0, ZU.J)(), VU = null === oU.unlockedAt, kU = (0, KU.h)(qU, oU), MU = VU || oU.toClaim ? (0, KU.G)(qU, RU.code, oU.xp) : null, nU = yU.rarities.get(oU.key);
+       return (0, eU.jsxs)("div", {
+         className: DU()("AchievementRow", (0, CU.e)(oU.difficulty), {
+           Locked: VU
+         }),
+         children: [(0, eU.jsx)(mU.b, {
+           className: "AchievementRowIcon",
+           scope: oU.scope,
+           id: oU.id,
+ ... (49 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L19-L105` → after: `L98-L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L98-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/251.js#L98-L133) · [Before (L19-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/251.js#L19-L105)

```diff
-       return !!tV() && Buffer.isBuffer(VV)
-     }
-     var SV = PV(42784).d,
-       gV = PV(42786).c,
-       jV = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
-     XV.e = function(VV) {
-       if (!pV(VV) && !fV(VV) && !IV(VV)) throw new TypeError(jV);
-       var XV = !1,
-         PV = !1;
-       pV(VV) ? XV = !0 : fV(VV) && (PV = !0, VV = new Uint8Array(VV));
-       var tV, SV, ZV, cV = new gV(VV),
-         bV = cV.maxCompressedLength();
-       if (XV ? (tV = new Uint8Array(bV), ZV = cV.compressToBuffer(tV)) : PV ? (tV = new ArrayBuffer(bV), SV = new Uint8Array(tV), ZV = cV.compressToBuffer(SV)) : (tV = Buffer.alloc(bV), ZV = cV.compressToBuffer(tV)), !tV.slice) {
-         var kV = new Uint8Array(Array.prototype.slice.call(tV, 0, ZV));
-         if (XV) return kV;
-         if (PV) return kV.buffer;
- ... (71 more removed lines; see GitHub link above)
+       let {
+         secrets: oU
+       } = UU;
+       const {
+         t: yU,
+         selectedLanguage: qU
+       } = (0, ZU.J)();
+       return (0, eU.jsxs)("div", {
+         className: "AchievementRow Locked AchievementSecretsRow",
+         children: [(0, eU.jsx)(mU.b, {
+           className: "AchievementRowIcon",
+           scope: oU[0].scope,
+           id: oU[0].id,
+           locked: !0,
+           hidden: !0
+         }), (0, eU.jsxs)("div", {
+ ... (20 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L133-L182` → after: `L140-L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L140-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/251.js#L140-L144) · [Before (L133-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/251.js#L133-L182)

```diff
-       for (fV = 0; fV < pV; fV++) PV[tV + fV] = VV[XV + fV]
-     }
- 
-     function pV(VV, XV, PV, tV) {
-       var pV;
-       for (pV = 0; pV < tV; pV++) VV[XV + pV] = VV[XV - PV + pV]
-     }
- 
-     function fV(VV) {
-       this.array = VV, this.pos = 0
-     }
-     fV.prototype.readUncompressedLength = function() {
-       for (var VV, XV, PV = 0, tV = 0; tV < 32 && this.pos < this.array.length;) {
-         if (VV = this.array[this.pos], this.pos += 1, (XV = 127 & VV) << tV >>> tV !== XV) return -1;
-         if (PV |= XV << tV, VV < 128) return PV;
-         tV += 7
- ... (34 more removed lines; see GitHub link above)
+       let {
+         gameNameWithVariation: yU,
+         inEventPanel: qU
+       } = UU;
+       const RU = function(UU) {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L184-L199` → after: `L146-L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L146-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/251.js#L146-L156) · [Before (L184-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/251.js#L184-L199)

```diff
-           try {
-             fV = new pV.Blob([VV])
-           } catch (jV) {
-             (fV = new(pV.BlobBuilder || pV.WebKitBlobBuilder || pV.MozBlobBuilder || pV.MSBlobBuilder)).append(VV), fV = fV.getBlob()
-           }
-           var IV = pV.URL || pV.webkitURL,
-             SV = IV.createObjectURL(fV),
-             gV = new pV[XV](SV, PV);
-           return IV.revokeObjectURL(SV), gV
-         } catch (jV) {
-           return new pV[XV]("data:application/javascript,".concat(encodeURIComponent(VV)), PV)
-         }
-       } catch (jV) {
-         if (!tV) throw Error("Inline worker is not supported");
-         return new pV[XV](tV, PV)
-       }
+           return null !== (oU = kU.g.getAchievementSetsForGame((0, VU.f)(UU, !0))[0]) && void 0 !== oU ? oU : null
+         }(yU),
+         DU = (0, rU.g)(RU && {
+           achScope: RU.scope
+         }),
+         ZU = "loaded" === DU.status ? DU.response : null;
+       return RU && null !== (null === ZU || void 0 === ZU ? void 0 : ZU.achView) && (0, MU.i)(null !== (oU = null === ZU || void 0 === ZU ? void 0 : ZU.achReleasedScopes) && void 0 !== oU ? oU : MU.e.releasedSets, RU.scope) ? (0, eU.jsx)(JU, {
+         set: RU,
+         response: ZU,
+         inEventPanel: qU
+       }) : null
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L201-L2952` → after: `L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/251.js#L158) · [Before (L201-L2952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/251.js#L201-L2952)

```diff
-   },
-   42916: (VV, XV, PV) => {
-     PV.d(XV, {
-       d: () => fV,
-       f: () => pV,
-       i: () => jV,
-       m: () => kV,
-       n: () => IV,
-       q: () => LV
-     });
-     var tV = PV(42922);
-     const pV = [96e3, 88200, 64e3, 48e3, 44100, 32e3, 24e3, 22050, 16e3, 12e3, 11025, 8e3, 7350],
-       fV = [-1, 1, 2, 3, 4, 5, 6, 8],
-       IV = VV => {
-         if (!VV || VV.byteLength < 2) throw new TypeError("AAC description must be at least 2 bytes long.");
-         const XV = new tV.d(VV),
- ... (2736 more removed lines; see GitHub link above)
+ 
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L2954-L4184` → after: `L160-L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L160-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/251.js#L160-L209) · [Before (L2954-L4184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/251.js#L2954-L4184)

```diff
-       if (!VV) throw new Error("Assertion failed.")
-     }
-     PV.d(XV, {
-       $b: () => qX,
-       $c: () => xV,
-       Ad: () => CV,
-       B: () => yV,
-       Bc: () => kX,
-       Cc: () => AV,
-       Cd: () => UX,
-       D: () => FX,
-       Db: () => sX,
-       Dc: () => LV,
-       Dd: () => rX,
-       E: () => OX,
-       Ec: () => IV,
- ... (1215 more removed lines; see GitHub link above)
+       let {
+         set: oU,
+         response: yU,
+         inEventPanel: RU
+       } = UU;
+       const {
+         t: VU,
+         selectedLanguage: kU
+       } = (0, ZU.J)(), [mU, CU] = (0, qU.useState)(!1), wU = (0, qU.useMemo)((() => function(UU) {
+         var oU, yU, qU, RU, DU, VU, kU, ZU;
+         return (0, nU.b)({
+           hasRecord: null !== UU,
+           releasedScopes: null !== (oU = null === UU || void 0 === UU ? void 0 : UU.achReleasedScopes) && void 0 !== oU ? oU : MU.e.releasedSets,
+           scopes: [],
+           rewardScopes: [],
+           unlocks: null !== (yU = null === UU || void 0 === UU || null === (qU = UU.achOwnSet) || void 0 === qU ? void 0 : qU.achUnlocks) && void 0 !== yU ? yU : {},
+ ... (34 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L4186-L4534` → after: `L211-L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L211-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/251.js#L211-L223) · [Before (L4186-L4534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/251.js#L4186-L4534)

```diff
-             } else PV.push({
-               key: "trkn",
-               value: DV("data", [FV(0), FV(0), lV(0), lV(pV), lV(VV.tracksTotal ?? 0), lV(0)])
-             });
-             break;
-           case "discNumber":
-             XV || PV.push({
-               key: "disc",
-               value: DV("data", [FV(0), FV(0), lV(0), lV(pV), lV(VV.discsTotal ?? 0), lV(0)])
-             });
-             break;
-           case "tracksTotal":
-           case "discsTotal":
-           case "raw":
-             break;
-           default:
- ... (333 more removed lines; see GitHub link above)
+             })]
+           }), (0, eU.jsxs)("div", {
+             className: "GameAchievementsPanelList",
+             children: [(mU ? rU : rU.slice(0, aU)).map((UU => (0, eU.jsx)(lU, {
+               view: UU,
+               context: GU
+             }, UU.key))), mU && OU.length > 0 && (0, eU.jsx)(sU, {
+               secrets: OU
+             })]
+           }), YU && (0, eU.jsx)(TU.S, {
+             className: "GameAchievementsPanelMore SmallTextLight",
+             onClick: () => {
+               CU(!mU)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L4536-L5087` → after: `L225-L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L225-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/251.js#L225-L226) · [Before (L4536-L5087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/251.js#L4536-L5087)

```diff
-             timescale: gV,
-             samples: [],
-             sampleQueue: [],
-             timestampProcessingQueue: [],
-             timeToSampleTable: [],
-             compositionTimeOffsetTable: [],
-             lastTimescaleUnits: null,
-             lastSample: null,
-             startTimestampOffset: null,
-             finalizedChunks: [],
-             currentChunk: null,
-             compactlyCodedChunkTable: [],
-             closed: !1,
-             avgBitrate: VV.source._nominalBitrate ?? VV.metadata.averageBitrate ?? 0,
-             maxBitrate: VV.source._nominalBitrate ?? VV.metadata.bitrate ?? 0
-           };
- ... (536 more removed lines; see GitHub link above)
+             children: mU ? VU("achievements:showLess") : VU("achievements:showAll", {
+               count: KU.length.toLocaleString(kU.code)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L5089-L6437` → after: `L228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/251.js#L228) · [Before (L5089-L6437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/251.js#L5089-L6437)

```diff
-           } else this.formatOptions.onMoov && this.writer.startTrackingWrites(), this.boxWriter.writeBox(PV);
-           if (this.formatOptions.onMoov) {
-             const {
-               data: VV,
-               start: XV
-             } = this.writer.stopTrackingWrites();
-             this.formatOptions.onMoov(VV, XV)
-           }
-         }
-         var XV;
-         VV()
-       }
-     }
-     class TP {
-       constructor(VV) {
-         this.value = VV
- ... (1333 more removed lines; see GitHub link above)
+           })]
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L6439-L6611` → after: `L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/251.js#L230) · [Before (L6439-L6611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/251.js#L6439-L6611)

```diff
-       }
-       async _getInitTarget() {
-         if ((0, tV.K)(null !== this._initTarget), this._initTarget instanceof SV.f) return this._initTarget;
-         const VV = await this._initTarget();
-         return "canceled" === this.state ? await VV._close() : this._rememberTarget(VV), VV
-       }
-       _hasInitTarget() {
-         return null !== this._initTarget
-       }
-       _getRootTarget() {
-         if (this._rootTarget) return this._rootTarget;
-         if (this._rootTargetPromise) return this._rootTargetPromise;
-         if (this.Wc instanceof SV.f) return this._emit("target", {
-           target: this.Wc,
-           request: null,
-           isRoot: !0
- ... (157 more removed lines; see GitHub link above)
+       })
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L6614` → after: `L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/251.js#L233) · [Before (L6614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/251.js#L6614)

```diff
-   42963: (VV, XV, PV) => {
+   36526: (UU, oU, yU) => {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L6619-L8304` → after: `L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/251.js#L237) · [Before (L6619-L8304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/251.js#L6619-L8304)

```diff
-     var tV = PV(42897);
-     const pV = new Uint8Array(0);
-     class fV {
-       constructor(VV, XV, PV, tV) {
-         let fV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
-           IV = arguments.length > 5 ? arguments[5] : void 0,
-           SV = arguments.length > 6 ? arguments[6] : void 0;
-         if (this.data = VV, this.type = XV, this.timestamp = PV, this.duration = tV, this.sequenceNumber = fV, VV === pV && void 0 === IV) throw new Error("Internal error: byteLength must be explicitly provided when constructing metadata-only packets.");
-         if (void 0 === IV && (IV = VV.byteLength), !(VV instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
-         if ("key" !== XV && "delta" !== XV) throw new TypeError('type must be either "key" or "delta".');
-         if (!Number.isFinite(PV)) throw new TypeError("timestamp must be a number.");
-         if (!Number.isFinite(tV) || tV < 0) throw new TypeError("duration must be a non-negative number.");
-         if (!Number.isFinite(fV)) throw new TypeError("sequenceNumber must be a number.");
-         if (!Number.isInteger(IV) || IV < 0) throw new TypeError("byteLength must be a non-negative integer.");
-         if (void 0 !== SV && ("object" !== typeof SV || !SV)) throw new TypeError("sideData, when provided, must be an object.");
-         if (void 0 !== SV?.alpha && !(SV.alpha instanceof Uint8Array)) throw new TypeError("sideData.alpha, when provided, must be a Uint8Array.");
- ... (1670 more removed lines; see GitHub link above)
+     const qU = 10
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/252.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/252.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af)

#### 1. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/252.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/252.js#L2)

```diff
- export const ids = [252];
+ export const ids = [252, 642];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/252.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/252.js#L4)

```diff
-   44285: (VV, XV, PV) => {
+   55729: (UU, oU, yU) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/252.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/252.js#L6)

```diff
-       default: () => fV
+       CharacterCustomisationUI: () => ko
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L8-L9` → after: `L8-L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L8-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/252.js#L8-L238) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/252.js#L8-L9)

```diff
-     var tV = PV(38690),
-       pV = PV.n(tV);
+     var qU = yU(68),
+       RU = yU(3383),
+       DU = yU(5366),
+       VU = yU(5336),
+       kU = yU(1369),
+       MU = yU(1377),
+       ZU = yU(1350),
+       nU = yU.n(ZU),
+       TU = yU(1493),
+       hU = yU(718),
+       PU = yU(703),
+       pU = yU(1440),
+       mU = yU(3444),
+       CU = yU(1913),
+       wU = yU(3990),
+       KU = yU(36544),
+ ... (215 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L12` → after: `L241-L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L241-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/252.js#L241-L245) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/252.js#L12)

```diff
-       return pV()('/*! For license information please see replayMoments.worker.9f3b5b06.worker.js.LICENSE.txt */\n(()=>{var VV={13:(VV,XV,PV)=>{var tV=PV(22),pV=PV(37);VV.exports={Protocol:tV.Service,assemble:tV.assembleProtocol},pV.copyOwnProperties(tV,VV.exports)},22:(VV,XV,PV) … [truncated]
+       (0, rU.m)({
+         mode: "self",
+         source: "characterCustomisation",
+         openItem: "superRank"
+       })
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L14-L19` → after: `L247-L659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L247-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/252.js#L247-L659) · [Before (L14-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/252.js#L14-L19)

```diff
-   },
-   38690: VV => {
-     VV.exports = function(VV, XV, PV, tV) {
-       var pV = self || window;
-       try {
-         try {
+ 
+     function iU(UU) {
+       let {
+         hR: oU,
+         PR: yU,
+         missingRanks: qU,
+         playerRanks: RU,
+         canBuy: DU,
+         closePopup: VU
+       } = UU;
+       const {
+         t: kU
+       } = (0, pU.J)(), MU = (0, aU.s)(Date.now()), ZU = PU.s.find((UU => RU.includes(UU.rank))), nU = kU((void 0 === ZU ? MU : (0, aU.m)(ZU.id)).nameKey), {
+         title: TU,
+         subtitle: mU,
+         textOpts: CU,
+ ... (397 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L21-L31` → after: `L661-L1412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L661-L1412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/252.js#L661-L1412) · [Before (L21-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/252.js#L21-L31)

```diff
-           try {
-             fV = new pV.Blob([VV])
-           } catch (jV) {
-             (fV = new(pV.BlobBuilder || pV.WebKitBlobBuilder || pV.MozBlobBuilder || pV.MSBlobBuilder)).append(VV), fV = fV.getBlob()
-           }
-           var IV = pV.URL || pV.webkitURL,
-             SV = IV.createObjectURL(fV),
-             gV = new pV[XV](SV, PV);
-           return IV.revokeObjectURL(SV), gV
-         } catch (jV) {
-           return new pV[XV]("data:application/javascript,".concat(encodeURIComponent(VV)), PV)
+           const RU = oU.get(UU),
+             DU = UU ? null === (yU = xU.b[qU].colourGroups) || void 0 === yU ? void 0 : yU[UU] : void 0,
+             VU = !0 === (null === DU || void 0 === DU ? void 0 : DU.showSwatchSelector) && !Qo.has(`${qU}_${UU}`);
+           if (VU && DU) {
+             var kU;
+             const oU = null !== (kU = jU[`${qU}_${FU}_${UU}`]) && void 0 !== kU ? kU : (0, xU.h)(DU.colours);
+             return {
+               groupName: UU,
+               showSwatch: VU,
+               cosmetics: RU.filter((UU => {
+                 const yU = (0, mU.k)(UU);
+                 return !yU || oU.toString() === yU[1].toString()
+               }))
+             }
+           }
+           return {
+ ... (736 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/253.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/253.js` (21 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L4-L7` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/253.js#L4-L8) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/253.js#L4-L7)

```diff
-   55306: (VV, XV, PV) => {
-     PV.r(XV), PV.d(XV, {
-       loadGlbAsset: () => FX,
-       loadGlbTree: () => OX
+   36592: (UU, oU, yU) => {
+     yU.d(oU, {
+       c: () => kU,
+       d: () => DU,
+       g: () => RU
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L9-L11` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/253.js#L10) · [Before (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/253.js#L9-L11)

```diff
-     var tV = PV(40790),
-       pV = PV(146),
-       fV = PV(1353);
+     let qU = "/";
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L14` → after: `L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/253.js#L13) · [Before (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/253.js#L14)

```diff
-       return (0, pV.isDiscordClient)() ? `https://${fV.d.discordDomain}/${VV.href}` : VV.href
+       qU = UU
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L25` → after: `L17-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L17-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/253.js#L17-L41) · [Before (L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/253.js#L25)

```diff
-       return ZV()('(()=>{class VV extends Error{}function XV(XV,PV){const tV=XV._malloc(PV);if(0===tV)throw new VV(`Draco: the decoder\'s heap refused ${PV} bytes`);return tV}function PV(PV,tV,pV,fV){let IV=null,SV=null,gV=null;try{IV=new PV.Decoder,SV=new PV.DecoderBuffer,SV.Ini … [truncated]
+       return qU
+     }
+     let VU = !1;
+     async function kU(UU, oU) {
+       if (!VU) {
+         VU = !0;
+         try {
+           const [{
+             reloadBloxd: qU
+           }, {
+             NotificationProvider: RU
+           }] = await Promise.all([Promise.resolve().then((() => yU(2105))), Promise.resolve().then((() => yU(1687)))]);
+           if (!UU || !0 === await RU.showPromptPopup({
+               title: "Unsaved changes",
+               subtitle: "Exit and lose your unsaved changes?",
+               confirmText: "Exit",
+ ... (9 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L27-L31` → after: `L43-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L43-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/253.js#L43-L52) · [Before (L27-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/253.js#L27-L31)

```diff
-     var bV = PV(112),
-       kV = PV(5661),
-       LV = PV(371);
-     const TV = 2;
-     const wV = 1e3;
+   },
+   44124: (UU, oU, yU) => {
+     yU.d(oU, {
+       c: () => nU,
+       d: () => VU,
+       g: () => MU,
+       k: () => DU,
+       o: () => kU,
+       r: () => ZU
+     });
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L82-L135` → after: `L57-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L57-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/253.js#L57-L58) · [Before (L82-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/253.js#L82-L135)

```diff
-       VV.busy = !0, VV.releaseTimer && (clearTimeout(VV.releaseTimer), VV.releaseTimer = null);
-       VV.worker.then((PV => {
-         const tV = UV++;
-         PV.onmessage = pV => {
-           let {
-             data: fV
-           } = pV;
-           if (("decoded" === fV.id || "decodeError" === fV.id) && fV.seq === tV) {
-             if (PV.onmessage = null, PV.onerror = null, "decoded" === fV.id) return CV.decodes++, XV.resolve({
-               indices: fV.indices,
-               attributes: fV.attributes,
-               totalVertices: fV.totalVertices
-             }), void(() => {
-               const XV = YV.shift();
-               XV ? FV(VV, XV) : (VV.busy = !1, VV.releaseTimer = setTimeout((() => {
-                 const XV = sV.indexOf(VV); - 1 !== XV && sV.splice(XV, 1), VV.worker.then((VV => {
- ... (38 more removed lines; see GitHub link above)
+       return qU = UU, RU = null, kU(oU), () => {
+         qU === UU && (qU = null, RU = null)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L139-L359` → after: `L62-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L62-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/253.js#L62-L64) · [Before (L139-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/253.js#L139-L359)

```diff
-     function rV(VV, XV, PV) {
-       return new Promise(((tV, pV) => {
-         KV({
-           data: new Int8Array(VV.buffer, VV.byteOffset, VV.byteLength).slice(),
-           attributeIds: XV,
-           expected: PV,
-           resolve: tV,
-           reject: pV
-         })
-       }))
-     }
-     var WV = PV(40276),
-       dV = PV(40289),
-       aV = PV(36659),
-       iV = PV(36655);
-     const zV = {
- ... (205 more removed lines; see GitHub link above)
+     function VU() {
+       return null === RU ? null : {
+         ...RU
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L365` → after: `L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/253.js#L68) · [Before (L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/253.js#L365)

```diff
-     function BV(VV, XV) {
+     function kU(UU) {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L367-L368` → after: `L70-L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L70-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/253.js#L70-L72) · [Before (L367-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/253.js#L367-L368)

```diff
-       const tV = null !== (PV = DV.get(VV)) && void 0 !== PV ? PV : XV(VV);
-       return DV.set(VV, tV), tV
+       null !== (oU = qU) && void 0 !== oU && oU(UU) && (RU = {
+         ...UU
+       })
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L371-L376` → after: `L75-L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L75-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/253.js#L75-L81) · [Before (L371-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/253.js#L371-L376)

```diff
-     function QV(VV) {
-       const XV = VV.bufferView,
-         PV = 5125 === VV.componentType ? Uint32Array : Uint16Array,
-         tV = XV.bytes.buffer,
-         pV = XV.bytes.byteOffset + (VV.byteOffset || 0);
-       return pV % PV.BYTES_PER_ELEMENT !== 0 ? new PV(tV.slice(pV, pV + VV.count * PV.BYTES_PER_ELEMENT), 0) : new PV(tV, pV, VV.count)
+     function MU() {
+       return "undefined" === typeof location ? null : function(UU) {
+         const oU = new URLSearchParams(UU).get("renderDistanceMax");
+         if (null === oU || !/^\d{1,2}$/.test(oU)) return null;
+         const yU = Number(oU);
+         return yU >= 1 && yU <= 64 ? yU : null
+       }(location.search)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L380-L427` → after: `L85-L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L85-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/253.js#L85-L88) · [Before (L380-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/253.js#L380-L427)

```diff
-       if (VV.min && VV.max) return [new Float64Array(VV.min), new Float64Array(VV.max)];
-       const PV = XV.find((VV => {
-           let {
-             kind: XV
-           } = VV;
-           return "position" === XV
-         })),
-         tV = PV ? (0, dV.g)(PV, VV.count) : new Float32Array(0);
-       return (0, dV.q)(tV.length / 3, ((VV, XV) => tV[3 * VV + XV]))
-     }
- 
-     function hV(VV) {
-       const XV = VV.attributes.map((VV => {
-           var XV, PV;
-           let {
-             kind: tV,
- ... (32 more removed lines; see GitHub link above)
+       return null === oU ? UU : {
+         horizontal: Math.min(UU.horizontal, oU),
+         vertical: UU.vertical
+       }
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L432-L461` → after: `L92-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L92-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/253.js#L92-L95) · [Before (L432-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/253.js#L432-L461)

```diff
-       const PV = XV.attributes.map((VV => {
-         let {
-           kind: XV,
-           data: PV,
-           size: tV,
-           byteOffset: pV,
-           byteStride: fV,
-           normalized: IV
-         } = VV;
-         return {
-           kind: XV,
-           data: PV,
-           offset: pV,
-           stride: fV,
-           components: tV,
-           glType: 5120 + qV.indexOf(PV.constructor),
- ... (14 more removed lines; see GitHub link above)
+       return null === oU ? UU : ZU(null !== UU && void 0 !== UU ? UU : {
+         horizontal: 1 / 0,
+         vertical: 1 / 0
+       }, oU)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L464-L477` → after: `L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/253.js#L105) · [Before (L464-L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/253.js#L464-L477)

```diff
-     function RV(VV) {
-       return VV.name || `node${VV.index}`
-     }
-     const MV = {
-         rotation: [0, 1, 0, 0],
-         scale: [1, 1, -1]
-       },
-       AV = {
-         9728: 12,
-         9729: 2,
-         9984: 9,
-         9985: 11,
-         9986: 10
-       },
+     function RU(UU, oU) {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L479-L490` → after: `L107-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L107-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/253.js#L107-L109) · [Before (L479-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/253.js#L479-L490)

```diff
-         9728: 1,
-         9729: 7,
-         9984: 4,
-         9985: 5,
-         9986: 8,
-         9987: 6
-       };
- 
-     function xV(VV) {
-       var XV, PV, tV, pV;
-       const fV = null !== (XV = VV.minFilter) && void 0 !== XV ? XV : 9987;
-       return 9729 === (null !== (PV = VV.magFilter) && void 0 !== PV ? PV : 9729) ? null !== (tV = AV[fV]) && void 0 !== tV ? tV : 3 : null !== (pV = yV[fV]) && void 0 !== pV ? pV : 4
+         conn: UU,
+         reason: oU
+       }
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L499-L503` → after: `L114-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L114-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/253.js#L114-L115) · [Before (L499-L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/253.js#L499-L503)

```diff
-       return null !== (XV = HV[null !== VV && void 0 !== VV ? VV : 10497]) && void 0 !== XV ? XV : 1
-     }
- 
-     function VX(VV) {
-       return 9728 === VV.minFilter || 9729 === VV.minFilter
+       const yU = (null === (oU = qU) || void 0 === oU ? void 0 : oU.conn) === UU ? qU.reason : null;
+       return qU = null, yU
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L506-L513` → after: `L130-L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L130-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/253.js#L130-L131) · [Before (L506-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/253.js#L506-L513)

```diff
-     function XX(VV) {
-       var XV, PV, tV;
-       const pV = Float64Array.from(null !== (XV = VV.scale) && void 0 !== XV ? XV : [1, 1, 1]);
-       return VV.hasCamera && (pV[0] = -1), {
-         translation: Float64Array.from(null !== (PV = VV.translation) && void 0 !== PV ? PV : [0, 0, 0]),
-         rotation: Float64Array.from(null !== (tV = VV.rotation) && void 0 !== tV ? tV : [0, 0, 0, 1]),
-         scale: pV
-       }
+     function kU() {
+       return RU
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L516-L695` → after: `L134-L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L134-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/253.js#L134-L135) · [Before (L516-L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/253.js#L516-L695)

```diff
-     function PX(VV, XV) {
-       let {
-         translation: PV,
-         rotation: tV,
-         scale: pV
-       } = VV;
-       const fV = new Float32Array(16);
-       return (0, WV.d)(pV, 0, tV, 0, PV, 0, fV), XV && (0, WV.p)(fV, XV, 0, fV), fV
-     }
-     class tX {
-       constructor(VV, XV, PV, tV) {
-         this.model = VV, this.decode = XV, this.fileInfo = PV, this.uniqueRootUrl = tV, this.primitives = void 0, this.parents = new Map, this.uses = new Map, this.own = new Map;
-         const pV = new Set,
-           fV = (XV, PV) => {
-             const tV = VV.nodes[XV];
-             if (this.parents.has(tV)) throw new aV.i(`/nodes/${XV}: Invalid recursive node hierarchy`);
- ... (164 more removed lines; see GitHub link above)
+     function MU() {
+       return DU
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L702-L707` → after: `L139-L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L139-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/253.js#L139-L140) · [Before (L702-L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/253.js#L702-L707)

```diff
-       if (null === VV || void 0 === VV || !VV.min || !VV.max) return null;
-       const [XV, PV, tV] = VV.min, [pV, fV, IV] = VV.max, {
-         BoundingInfo: SV,
-         hL: gV
-       } = (0, fX.b)();
-       return new SV(new gV(XV, PV, tV), new gV(pV, fV, IV))
+       RU = UU, DU++, (0, qU.e)();
+       for (const oU of VU) oU()
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L711-L816` → after: `L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/253.js#L144) · [Before (L711-L816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/253.js#L711-L816)

```diff
-       (0, IX.e)(VV) || (VV.geometry && VV.geometry.useBoundingInfoFromGeometry ? VV._updateBoundingInfo() : VV.refreshBoundingInfo(!0, !0))
-     }
-     class ZX {
-       constructor(VV, XV) {
-         this.RT = VV, this.decode = XV, this.bufferData = Promise.resolve(), this.viewData = new Map, this.viewBuffers = new Map, this.vertexBuffers = new Map, this.dracoGeometry = new Map
-       }
-       viewBytes(VV) {
-         let XV = this.viewData.get(VV.index);
-         return XV || (XV = this.bufferData.then((() => VV.bytes)), this.viewData.set(VV.index, XV)), XV
-       }
-       viewBuffer(VV) {
-         let XV = this.viewBuffers.get(VV.index);
-         return XV || (XV = this.viewBytes(VV).then((VV => new((0, fX.b)().Vc)(this.RT.QL(), VV, !1))), this.viewBuffers.set(VV.index, XV)), XV
-       }
-       vertexBuffer(VV, XV) {
-         const {
- ... (90 more removed lines; see GitHub link above)
+       VU.add(UU)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L819-L1027` → after: `L157-L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L157-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/253.js#L157-L158) · [Before (L819-L1027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/253.js#L819-L1027)

```diff
-     function UX(VV, XV) {
-       XV.position = VV.translation ? kX.hL.FromArray(VV.translation) : kX.hL.Zero(), XV.rotationQuaternion = VV.rotation ? kX.Quaternion.FromArray(VV.rotation) : kX.Quaternion.Identity(), XV.Ec = VV.scale ? kX.hL.FromArray(VV.scale) : kX.hL.One()
-     }
-     class CX {
-       constructor(VV, XV) {
-         if (this.RT = VV, this.meshes = [], this.transformNodes = [], this.geometries = [], this.materials = [], this.textures = [], this.rootNodes = [], this.release = null, XV) {
-           const XV = VV.QL(),
-             PV = VV.HJ.add((() => {
-               this.dispose()
-             })),
-             tV = XV.BL.add((() => {
-               for (const VV of [...this.geometries, ...this.meshes, ...this.textures]) VV._rebuild()
-             }));
-           this.release = () => {
-             VV.HJ.remove(PV), XV.BL.remove(tV)
-           }
- ... (193 more removed lines; see GitHub link above)
+     function RU(UU) {
+       qU = UU
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L1031-L1080` → after: `L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/253.js#L162) · [Before (L1031-L1080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/253.js#L1031-L1080)

```diff
-       bX.f.dracoDecodes = CV.decodes, bX.f.dracoWorkersStarted = CV.workersStarted, bX.f.dracoMostWorkers = CV.mostWorkers
-     }
-     async function OX(VV, XV, PV, pV, fV) {
-       try {
-         return await async function(VV, XV, PV, pV, fV, IV) {
-           var SV;
-           let gV;
-           const jV = null === (SV = (0, nX.f)()) || void 0 === SV ? void 0 : SV.Fc,
-             ZV = null !== jV && void 0 !== jV && jV.ST && XV === jV.xJ() ? jV : null,
-             cV = fV && !ZV;
-           return await pX(VV, XV, PV, pV, tV.b, (VV => (gV = new CX(XV, cV), new lX(VV, XV, gV, cV, new ZX(XV, pV), IV, ZV).load())), !fV), gV
-         }(VV, XV, PV, rV, pV, fV)
-       } finally {
-         EX()
-       }
-     }
- ... (34 more removed lines; see GitHub link above)
+       return qU
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/254.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/254.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ce)

#### 1. `bundles/preprod.bloxd.io/chunks/js/254.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ceR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ce) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/254.js#L4-L7) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/254.js#L4-L6)

```diff
-   55318: (VV, XV, PV) => {
-     PV.r(XV), PV.d(XV, {
-       default: () => fV
+   36623: (UU, oU, yU) => {
+     yU.d(oU, {
+       d: () => RU,
+       f: () => DU
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/254.js` (Changed code · before: `L8-L9` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ceR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ce) · [After (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/254.js#L9) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/254.js#L8-L9)

```diff
-     var tV = PV(38690),
-       pV = PV.n(tV);
+     var qU = yU(5101);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/254.js` (Changed code · before: `L12` → after: `L12-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ceR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ce) · [After (L12-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/254.js#L12-L27) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/254.js#L12)

```diff
-       return pV()('/*! For license information please see e4gpbt.procGen.worker.f3c60be5.worker.js.LICENSE.txt */\n(()=>{var VV={52:VV=>{const XV="object"===typeof performance&&performance&&"function"===typeof performance.now?performance:Date,PV=()=>XV.now(),tV=VV=>VV===1/0||(VV= … [truncated]
+       if ("undefined" === typeof BroadcastChannel) return null;
+       const UU = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
+       try {
+         const oU = new BroadcastChannel(qU.h);
+         oU.postMessage({
+           stored: UU
+         }), oU.close()
+       } catch {
+         return null
+       }
+       return UU
+     }
+ 
+     function DU(UU) {
+       const oU = "object" === typeof UU && null !== UU ? UU.stored : null;
+       return "string" === typeof oU ? oU : null
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/254.js` (Changed code · before: `L15-L18` → after: `L30-L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ceR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ce) · [After (L30-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/254.js#L30-L253) · [Before (L15-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/254.js#L15-L18)

```diff
-   38690: VV => {
-     VV.exports = function(VV, XV, PV, tV) {
-       var pV = self || window;
-       try {
+   36621: (UU, oU, yU) => {
+     yU.d(oU, {
+       d: () => VU,
+       e: () => RU,
+       f: () => DU
+     });
+     var qU = yU(5101);
+     async function RU(UU, oU, yU) {
+       let RU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
+       const DU = VU(await UU.getItem(qU.c, oU));
+       if (null === DU || RU()) return null;
+       const kU = await UU.getItem(qU.e, oU);
+       return RU() ? null : (await async function(UU) {
+         await Promise.all([UU.removeItem(qU.c), UU.removeItem(qU.e)])
+       }(UU).catch(yU), {
+         pack: DU,
+ ... (208 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/254.js` (Changed code · before: `L20` → after: `L255-L409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ceR255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ce) · [After (L255-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/254.js#L255-L409) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/254.js#L20)

```diff
-           var fV;
+           const UU = await Promise.race([oU.packKey(MU), pU.passed]);
+           if (null !== UU && this.onGamePack && this.state.gameSource === UU) return void kU();
+           if (null !== UU && UU === this.skippedKey) return void(this.Np || this.picks !== DU || this.usePlayerPack());
+           TU = null === UU ? null : await Promise.race([mU(MU, UU, oU), pU.passed])
+         } catch (KU) {
+           const UU = !this.Np && this.picks === DU && this.holdsOtherGamePack(MU);
+           this.host.warn(`the texture pack of ${MU} didn't load: ${UU?"the player's own shows":"the pack in play stays"}`, KU), UU && this.usePlayerPack(), kU(), PU = {
+             error: KU
+           }
+         } finally {
+           pU.clear()
+         }
+         if (null !== PU) return void(VU() || this.isUsingCustomGameTexturePack(MU) || !await this.retryAfterFailure(MU, PU.error) || VU() || await this.packForGame(UU, oU, void 0, RU));
+         if (VU()) return void kU();
+         null !== TU && (0, ZU.f)(TU.pack) && (this.host.warn(`the texture pack of ${MU} names files on other sites: the player's own shows`, null), TU = null);
+         const CU = null !== TU && null !== this.playerPack && (0, hU.b)(TU.pack, this.playerPack),
+ ... (139 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/254.js` (Changed code · before: `L22` → after: `L411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ceR411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ce) · [After (L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/254.js#L411) · [Before (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/254.js#L22)

```diff
-             fV = new pV.Blob([VV])
+             UU(this.state)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/254.js` (Changed code · before: `L24` → after: `L413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ceR413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ce) · [After (L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/254.js#L413) · [Before (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/254.js#L24)

```diff
-             (fV = new(pV.BlobBuilder || pV.WebKitBlobBuilder || pV.MozBlobBuilder || pV.MSBlobBuilder)).append(VV), fV = fV.getBlob()
+             this.host.warn("a texture pack listener threw", oU)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/255.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/255.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/255.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525d) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/255.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/255.js#L4)

```diff
-   55331: (VV, XV, PV) => {
+   36626: (UU, oU, yU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/255.js` (Changed code · before: `L6` → after: `L6-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525dR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525d) · [After (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/255.js#L6-L9) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/255.js#L6)

```diff
-       default: () => fV
+       packDisplayName: () => mU,
+       packModelMessage: () => CU,
+       packModelSummary: () => KU,
+       refusedPackModels: () => wU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/255.js` (Changed code · before: `L8-L9` → after: `L11-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525dR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525d) · [After (L11-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/255.js#L11-L18) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/255.js#L8-L9)

```diff
-     var tV = PV(38690),
-       pV = PV.n(tV);
+     var qU = yU(36631),
+       RU = yU(36635);
+     const DU = "DRACO",
+       VU = 0,
+       kU = 1,
+       MU = 0,
+       ZU = 1,
+       nU = 32768;
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/255.js` (Changed code · before: `L11-L17` → after: `L20-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525dR20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525d) · [After (L20-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/255.js#L20-L39) · [Before (L11-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/255.js#L11-L17)

```diff
-     function fV() {
-       return pV()('(()=>{var VV={13:(VV,XV,PV)=>{VV.exports=PV.p+"static/media/bloxd_wasm_bg.7156aaa18c4cac036743.wasm"},17:(VV,XV,PV)=>{VV.exports=PV.p+"static/media/bloxd_wasm_textures_bg.ba9723aa4455c7c0b0c1.wasm"},10:(VV,XV,PV)=>{VV.exports=PV.p+"static/media/zstdDecodeWorker … [truncated]
-     }
-   },
-   38690: VV => {
-     VV.exports = function(VV, XV, PV, tV) {
-       var pV = self || window;
+     function TU(UU) {
+       const oU = new DataView(UU.buffer, UU.byteOffset, UU.byteLength);
+       let yU = 0;
+       const qU = () => {
+           if (yU >= UU.byteLength) throw new RangeError("past the stream");
+           return UU[yU++]
+         },
+         RU = () => {
+           if (yU + 4 > UU.byteLength) throw new RangeError("past the stream");
+           const qU = oU.getUint32(yU, !0);
+           return yU += 4, qU
+         },
+         TU = () => {
+           let UU = 0;
+           for (let oU = 0; oU < 35; oU += 7) {
+             const yU = qU();
+ ... (4 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/255.js` (Changed code · before: `L19-L24` → after: `L41-L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525dR41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525d) · [After (L41-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/255.js#L41-L81) · [Before (L19-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/255.js#L19-L24)

```diff
-         try {
-           var fV;
-           try {
-             fV = new pV.Blob([VV])
-           } catch (jV) {
-             (fV = new(pV.BlobBuilder || pV.WebKitBlobBuilder || pV.MozBlobBuilder || pV.MSBlobBuilder)).append(VV), fV = fV.getBlob()
+         for (let UU = 0; UU < DU.length; UU++)
+           if (qU() !== DU.charCodeAt(UU)) return null;
+         const oU = qU(),
+           hU = qU(),
+           PU = qU(),
+           pU = qU(),
+           mU = qU() | qU() << 8;
+         if (2 !== oU) return null;
+         0 !== (mU & nU) && function(UU, oU, yU) {
+           const qU = () => {
+               oU(yU())
+             },
+             RU = () => {
+               let yU = 1,
+                 RU = !0;
+               for (; yU > 0;) {
+ ... (25 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/255.js` (Changed code · before: `L33-L35` → after: `L84-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525dR84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525d) · [After (L84-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/255.js#L84-L93) · [Before (L33-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/255.js#L33-L35)

```diff
-       } catch (jV) {
-         if (!tV) throw Error("Inline worker is not supported");
-         return new pV[XV](tV, PV)
+         if (pU !== ZU) return null;
+         qU(), hU < 2 && TU();
+         const wU = TU();
+         return {
+           faces: TU(),
+           vertices: wU,
+           minor: hU
+         }
+       } catch {
+         return null
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/256.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/256.js` (38 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L4-L19` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/256.js#L4) · [Before (L4-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/256.js#L4-L19)

```diff
-   38789: (VV, XV, PV) => {
-     function tV(VV, XV, PV) {
-       if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(VV, XV).getContext("2d", PV);
-       const tV = document.createElement("canvas");
-       return tV.width = VV, tV.height = XV, tV.getContext("2d", PV)
-     }
- 
-     function pV(VV, XV) {
-       return VV.getContext("2d", XV)
-     }
-     PV.d(XV, {
-       c: () => pV,
-       d: () => tV
-     })
-   },
-   39027: (VV, XV, PV) => {
+   36631: (UU, oU, yU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L21` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/256.js#L6-L8) · [Before (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/256.js#L21)

```diff
-       b: () => SV
+       b: () => HU,
+       e: () => AU,
+       h: () => QU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L23-L26` → after: `L10-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L10-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/256.js#L10-L67) · [Before (L23-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/256.js#L23-L26)

```diff
-     const tV = 1 << 20,
-       pV = 1 << 21,
-       fV = 1024,
-       IV = 2048;
+     var qU = yU(36635);
+     const RU = {
+         fileBytes: 4194304,
+         vertices: 65535,
+         indices: 196608,
+         accessorElements: 196608,
+         primitives: 64,
+         nodes: 128,
+         meshes: 64,
+         materials: 8,
+         images: 8,
+         imageSide: 1024
+       },
+       DU = {
+         items: 1024,
+         perFile: 1024,
+ ... (42 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L28-L32` → after: `L69-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L69-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/256.js#L69-L70) · [Before (L28-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/256.js#L28-L32)

```diff
-     function SV(VV, XV, PV) {
-       const SV = VV + tV,
-         gV = XV + fV,
-         jV = PV + tV;
-       return SV < 0 || SV >= pV || jV < 0 || jV >= pV || gV < 0 || gV >= IV ? -1 : (SV * pV + jV) * IV + gV
+     function CU(UU) {
+       return UU.toLocaleString("en-US")
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L49` → after: `L73-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L73-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/256.js#L73-L75) · [Before (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/256.js#L49)

```diff
-     function tV(VV) {}
+     function wU(UU, oU, yU) {
+       return UU > oU ? `has ${CU(UU)} ${yU} (the limit is ${CU(oU)})` : null
+     }
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L51` → after: `L77-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L77-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/256.js#L77-L79) · [Before (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/256.js#L51)

```diff
-     function pV(VV) {}
+     function KU(UU, oU) {
+       return Number.isInteger(UU) && UU >= 0 && UU < (null !== oU && void 0 !== oU ? oU : 0)
+     }
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L53` → after: `L81-L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L81-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/256.js#L81-L83) · [Before (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/256.js#L53)

```diff
-     function fV(VV) {}
+     function FU(UU) {
+       return Number.isInteger(UU) && UU >= 0
+     }
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L55` → after: `L85-L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L85-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/256.js#L85-L87) · [Before (L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/256.js#L55)

```diff
-     function IV(VV) {}
+     function eU(UU, oU) {
+       return void 0 !== UU && (!Array.isArray(UU) || UU.length > oU)
+     }
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L57` → after: `L89-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L89-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/256.js#L89-L91) · [Before (L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/256.js#L57)

```diff
-     function SV(VV) {}
+     function lU(UU, oU) {
+       return "object" === typeof UU && null !== UU && Object.keys(UU).length > oU
+     }
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L59` → after: `L93-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L93-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/256.js#L93-L96) · [Before (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/256.js#L59)

```diff
-     function gV(VV, XV, PV) {}
+     function sU(UU) {
+       var oU;
+       return `${UU.normalized?"normalized ":""}${null!==(oU=qU.f[UU.componentType])&&void 0!==oU?oU:UU.componentType} ${UU.type}`
+     }
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L61` → after: `L98-L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L98-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/256.js#L98-L104) · [Before (L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/256.js#L61)

```diff
-     function jV(VV) {}
+     function rU(UU) {
+       const oU = oU => {
+         var yU;
+         return null !== (yU = UU[oU]) && void 0 !== yU ? yU : -1
+       };
+       return 255 === oU(0) && 216 === oU(1) ? "JPEG" : 82 === oU(0) && 73 === oU(1) && 87 === oU(8) && 69 === oU(9) ? "WebP" : 171 === oU(0) && 75 === oU(1) && 84 === oU(2) && 88 === oU(3) ? "KTX2" : "non-PNG"
+     }
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L63-L181` → after: `L106-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L106-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/256.js#L106-L107) · [Before (L63-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/256.js#L63-L181)

```diff
-     function ZV(VV) {}
-   },
-   39012: (VV, XV, PV) => {
-     PV.d(XV, {
-       e: () => UV,
-       h: () => wV,
-       j: () => yV,
-       l: () => WV,
-       p: () => RV,
-       t: () => iV,
-       v: () => zV,
-       w: () => YV,
-       A: () => eV,
-       E: () => sV,
-       H: () => rV,
-       J: () => GV,
- ... (103 more removed lines; see GitHub link above)
+     function aU(UU) {
+       return UU.length >= 24 && [137, 80, 78, 71, 13, 10, 26, 10].every(((oU, yU) => UU[yU] === oU)) && 73 === UU[12] && 72 === UU[13] && 68 === UU[14] && 82 === UU[15]
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L186-L189` → after: `L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/256.js#L111) · [Before (L186-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/256.js#L186-L189)

```diff
-       if (0 === VV) return SV;
-       const XV = new fV.b(tV.fc);
-       for (let PV = 0; PV < tV.fc; PV++) XV[PV] = VV >>> 8 * PV & 255;
-       return XV
+       return /^[aeiou]/i.test(UU) ? `an ${UU}` : `a ${UU}`
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L191-L213` → after: `L113-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L113-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/256.js#L113-L116) · [Before (L191-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/256.js#L191-L213)

```diff
-     class jV {
-       constructor(VV, XV) {
-         this.input = void 0, this.net = void 0, this.worker = void 0, this.cmd = void 0, this.input = new IV(XV, {
-           ptr: () => VV.jb(),
-           yc: () => VV.ZIV(),
-           reserve: XV => VV.zIV(XV)
-         }), this.net = new IV(XV, {
-           ptr: () => VV.YIV(),
-           yc: () => VV.sIV(),
-           reserve: XV => VV.uIV(XV)
-         }), this.worker = new IV(XV, {
-           ptr: () => VV.ZSV(),
-           yc: () => VV.jSV(),
-           reserve: XV => VV.vIV(XV)
-         }), this.cmd = new IV(XV, {
-           ptr: () => VV.RfV(),
- ... (7 more removed lines; see GitHub link above)
+ 
+     function JU(UU) {
+       const oU = UU.byteStride;
+       return void 0 === oU || Number.isInteger(oU) && oU >= 4 && oU <= 252 && oU % 4 === 0
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L240-L253` → after: `L119-L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L119-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/256.js#L119-L124) · [Before (L240-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/256.js#L240-L253)

```diff
-     function uV(VV, XV) {
-       VV.forEachWorkerOut(((PV, pV, fV) => {
-         if ((0, tV.te)(PV)) try {
-           var IV;
-           null === (IV = XV.worldgen) || void 0 === IV || IV.take(PV, fV)
-         } catch (gV) {
-           VV.crash(EV, gV)
-         } else try {
-           var SV;
-           null === (SV = XV.mesh) || void 0 === SV || SV.take(PV, pV, fV)
-         } catch (gV) {
-           VV.crash(zV, gV)
-         }
-       }))
+     function GU(UU, oU, yU) {
+       var qU, RU;
+       const DU = null === (qU = UU.bufferViews) || void 0 === qU ? void 0 : qU[yU];
+       if (!DU || !oU || 0 !== DU.buffer) return null;
+       const VU = null !== (RU = DU.byteOffset) && void 0 !== RU ? RU : 0;
+       return !FU(VU) || !FU(DU.byteLength) || VU + DU.byteLength > oU.byteLength ? null : oU.subarray(VU, VU + DU.byteLength)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L258-L264` → after: `L128-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L128-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/256.js#L128-L139) · [Before (L258-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/256.js#L258-L264)

```diff
-       let PV = !1;
-       const tV = () => {
-         PV = !1, XV()
-       };
-       return () => {
-         !PV && VV.cursor >= vV && (PV = !0, queueMicrotask(tV))
-       }
+       var yU, RU, DU;
+       const VU = qU.v[oU.type],
+         kU = qU.d[oU.componentType];
+       if (!VU || !kU || !Number.isInteger(oU.count) || oU.count < 0) return !1;
+       if (void 0 === oU.bufferView) return !0;
+       const MU = null === (yU = UU.bufferViews) || void 0 === yU ? void 0 : yU[oU.bufferView],
+         ZU = null !== (RU = oU.byteOffset) && void 0 !== RU ? RU : 0;
+       if (!MU || !FU(ZU) || ZU % kU !== 0) return !1;
+       const nU = VU * kU,
+         TU = null !== (DU = MU.byteStride) && void 0 !== DU ? DU : nU;
+       if (TU < nU) return !1;
+       return (0 === oU.count ? 0 : ZU + TU * (oU.count - 1) + nU) <= MU.byteLength
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L269` → after: `L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/256.js#L143) · [Before (L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/256.js#L269)

```diff
-       return aV.has(VV.site) ? VV.error instanceof WebAssembly.RuntimeError || (0, pV.i)(VV.error) : !BV.has(VV.site) && VV.error instanceof Error
+       return UU > RU.fileBytes ? `is ${(UU/VU).toFixed(1)} MiB (the limit is ${RU.fileBytes/VU} MiB)` : null
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L285-L368` → after: `L147-L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L147-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/256.js#L147-L245) · [Before (L285-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/256.js#L285-L368)

```diff
-       const {
-         site: PV,
-         error: pV,
-         header: fV
-       } = VV, IV = fV ? (0, tV.qe)(fV.lastError) : "noFrame", SV = `CORE-${PV===nV?IV:PV}`, gV = null === pV || void 0 === pV ? "" : ` ${(0,cV.k)(pV)}`, jV = {
-         site: PV,
-         wasmBuild: XV.wasm,
-         clientVersion: XV.client
-       };
-       return fV && (jV.status = String(fV.status), jV.lastError = IV, jV.lastErrorCode = String(fV.lastError), jV.lastErrorDetail = String(fV.lastErrorDetail), jV.errorCount = String(fV.errorCount), jV.frameIndex = String(fV.frameIndex), jV.tickIndex = String(fV.tickIndex)), {
-         code: SV,
-         message: `core ${PV}, last error ${IV};${gV}`,
-         details: jV
-       }
-     }
-     class yV {
- ... (68 more removed lines; see GitHub link above)
+       try {
+         return function(UU, oU) {
+           var yU, VU, TU, CU, FU, QU, AU, HU, bU, xU, NU, zU, vU, tU, gU, LU, IU;
+           const BU = Array.isArray(UU.extensionsUsed) && UU.extensionsUsed.includes("KHR_draco_mesh_compression");
+           if (function(UU, oU) {
+               var yU, qU;
+               const {
+                 items: RU,
+                 perFile: VU,
+                 surfaces: kU,
+                 few: MU,
+                 bounds: ZU,
+                 attributeMembers: nU
+               } = DU;
+               if (eU(UU.extensionsRequired, MU) || eU(UU.animations, 1 / 0) || eU(UU.skins, 1 / 0)) return !0;
+               if (null !== (yU = UU.animations) && void 0 !== yU && yU.length || null !== (qU = UU.skins) && void 0 !== qU && qU.length) return !1;
+ ... (83 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L370-L371` → after: `L247-L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L247-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/256.js#L247-L248) · [Before (L370-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/256.js#L370-L371)

```diff
-               if (UV ??= null === (pV = this.gameHost) || void 0 === pV ? void 0 : pV.takeFault(), void 0 === UV && !this.takeSends(lV)) return tV.K.Fatal;
-               PV = this.core.Zn()
+               if (!KU(UU, iU.length) || Ro.has(UU)) return kU;
+               Ro.add(UU)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L373-L377` → after: `L250-L257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L250-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/256.js#L250-L257) · [Before (L373-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/256.js#L373-L377)

```diff
-             return PV
-           }))
-         } catch (GV) {
-           CV = {
-             error: GV
+           const Vo = new Set,
+             ko = UU => {
+               var oU;
+               return !Vo.has(UU) && (Vo.add(UU), (null !== (oU = iU[UU].children) && void 0 !== oU ? oU : []).every(ko))
+             };
+           for (const qU of null !== (Mo = WU[0].nodes) && void 0 !== Mo ? Mo : []) {
+             var Mo;
+             if (!KU(qU, iU.length) || Ro.has(qU) || !ko(qU)) return kU
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L379-L414` → after: `L259-L270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L259-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/256.js#L259-L270) · [Before (L379-L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/256.js#L379-L414)

```diff
-         }
-         UV ??= null === (PV = this.gameHost) || void 0 === PV ? void 0 : PV.takeFault();
-         const EV = this.stopped || null !== CV || void 0 !== UV;
-         this.rings.reset(EV ? IV.cursor : TV, EV ? gV.cursor : eV, EV ? jV.cursor : sV);
-         const KV = null === CV && void 0 === UV,
-           rV = KV && !this.stopped && bV === tV.K.Fatal && 0 === this.core.hk(),
-           WV = KV && !rV ? this.headerView() : null,
-           dV = rV ? {
-             ...null !== (aV = this.lastHeader) && void 0 !== aV ? aV : (0, tV.Me)(new Uint32Array(tV.ib)),
-             status: tV.K.Fatal,
-             lastError: tV.J.CoreBusy,
-             lastErrorDetail: 0
-           } : null === WV ? null : (0, tV.Me)(WV);
-         var aV;
-         null !== dV && (this.lastHeader = dV);
-         const iV = null !== dV && bV !== tV.K.Fatal,
- ... (20 more removed lines; see GitHub link above)
+           for (const qU of iU) {
+             if (void 0 !== qU.matrix) return "uses node matrices";
+             if (void 0 !== qU.skin) return "uses skins";
+             if (void 0 !== qU.weights) return "uses morph targets";
+             if (void 0 !== qU.mesh && !KU(qU.mesh, fU.length)) return kU;
+             const UU = [
+               [qU.translation, 3],
+               [qU.rotation, 4],
+               [qU.scale, 3]
+             ];
+             for (const [oU, yU] of UU)
+               if (void 0 !== oU && (!Array.isArray(oU) || oU.length !== yU || !oU.every((UU => Number.isFinite(UU))))) return kU
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L416-L424` → after: `L272-L335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L272-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/256.js#L272-L335) · [Before (L416-L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/256.js#L416-L424)

```diff
-           return this.handEnvEvents()
-         }
-         for (const tV of BV) {
-           if (this.stopped) return !1;
-           try {
-             var oV, qV;
-             null === (oV = (qV = this.handlers).onNetEvent) || void 0 === oV || oV.call(qV, tV)
-           } catch (GV) {
-             return this.crashOn(FV, GV), !1
+           let Zo = -1,
+             no = 0,
+             To = 0,
+             ho = null;
+           for (const RU of fU) {
+             if (void 0 !== RU.weights) return "uses morph targets";
+             if (0 === RU.primitives.length) return kU;
+             for (const yU of RU.primitives) {
+               var Po, po;
+               const RU = null !== (Po = yU.mode) && void 0 !== Po ? Po : 4;
+               var mo;
+               if (4 !== RU && 0 !== RU) return `uses ${null!==(mo=pU[RU])&&void 0!==mo?mo:`mode ${RU}`} primitives`;
+               if (void 0 !== yU.targets) return "uses morph targets";
+               if (void 0 !== yU.material && !KU(yU.material, Uo.length)) return kU;
+               const DU = BU ? null === (po = yU.extensions) || void 0 === po ? void 0 : po.KHR_draco_mesh_compression : void 0;
+               if (DU) {
+ ... (48 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L426-L436` → after: `L337-L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L337-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/256.js#L337-L343) · [Before (L426-L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/256.js#L426-L436)

```diff
-         }
-         return this.handEnvEvents()
-       }
-       handEnvEvents() {
-         for (const fV of this.graceEvents) {
-           if (this.stopped) return !1;
-           try {
-             var VV, XV;
-             null === (VV = (XV = this.handlers).onReconnectGrace) || void 0 === VV || VV.call(XV, fV)
-           } catch (pV) {
-             return this.crashOn(FV, pV), !1
+           let wo = 0,
+             Ko = 0,
+             Fo = 0;
+           for (let qU = 0; qU < iU.length; qU++) {
+             const UU = iU[qU].mesh;
+             if (void 0 !== UU && Vo.has(qU))
+               for (const oU of fU[UU].primitives) Fo++, wo += EU[oU.attributes.POSITION].count, void 0 !== oU.indices && (Ko += EU[oU.indices].count)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L438-L441` → after: `L345-L347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L345-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/256.js#L345-L347) · [Before (L438-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/256.js#L438-L441)

```diff
-         }
-         for (const fV of this.envEvents) {
-           if (this.stopped) return !1;
-           try {
+           const eo = null !== (LU = null !== (IU = wU(wo, RU.vertices, "vertices")) && void 0 !== IU ? IU : wU(Ko, RU.indices, "indices")) && void 0 !== LU ? LU : wU(Fo, RU.primitives, "primitives");
+           if (eo) return eo;
+           for (const qU of Uo) {
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L443-L468` → after: `L349-L358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L349-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/256.js#L349-L358) · [Before (L443-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/256.js#L443-L468)

```diff
-             null === (PV = (tV = this.handlers).onEnvEvent) || void 0 === PV || PV.call(tV, fV)
-           } catch (pV) {
-             return this.crashOn(KV, pV), !1
-           }
-         }
-         return !this.stopped
-       }
-       setEventWalker(VV) {
-         this.eventWalker = VV
-       }
-       writePendingInput() {
-         if (this.stopped) return !1;
-         const {
-           input: VV
-         } = this.rings;
-         try {
- ... (10 more removed lines; see GitHub link above)
+             if (void 0 !== qU.emissiveTexture) return "uses an emissive texture";
+             const oU = null !== (so = qU.alphaMode) && void 0 !== so ? so : "OPAQUE";
+             if ("OPAQUE" !== oU && "MASK" !== oU && "BLEND" !== oU) return kU;
+             const yU = null === (ro = qU.pbrMetallicRoughness) || void 0 === ro ? void 0 : ro.baseColorTexture;
+             if (yU) {
+               var ao, Oo, Jo, Go, Yo;
+               const oU = null !== (ao = UU.extensionsUsed) && void 0 !== ao && ao.includes("KHR_texture_transform") ? null === (Oo = yU.extensions) || void 0 === Oo ? void 0 : Oo.KHR_texture_transform : void 0;
+               if (0 !== (null !== (Jo = yU.texCoord) && void 0 !== Jo ? Jo : 0) || 0 !== (null !== (Go = null === oU || void 0 === oU ? void 0 : oU.texCoord) && void 0 !== Go ? Go : 0)) return "uses a second UV set";
+               const qU = oo[yU.index];
+               if (!qU || !KU(qU.source, yo.length) || void 0 !== qU.sampler && !KU(qU.sampler, null === (Yo = UU.samplers) || void 0 === Yo ? void 0 : Yo.length)) return kU
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L477-L718` → after: `L361-L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L361-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/256.js#L361-L374) · [Before (L477-L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/256.js#L477-L718)

```diff
-           fV > 0 && this.unsentOptions.splice(0, fV)
-         } catch (XV) {
-           return this.crash(sV, XV), !1
-         }
-         return !0
-       }
-       setHoldDraws(VV) {
-         this.drawsHeld = VV
-       }
-       setUiPrefs(VV) {
-         this.unsentUiPrefs = {
-           ...VV
-         }
-       }
-       setEnvPrefs(VV) {
-         this.unsentEnvPrefs = {
- ... (226 more removed lines; see GitHub link above)
+           for (const qU of yo) {
+             if (void 0 !== qU.uri) return MU;
+             if (void 0 === qU.bufferView) return kU;
+             const yU = GU(UU, oU, qU.bufferView);
+             if (!yU) return kU;
+             if ("image/png" !== qU.mimeType) {
+               var Qo, Ao, Ho;
+               return `has ${OU(null!==(Qo=null!==(Ao={"image/jpeg":"JPEG","image/webp":"WebP","image/ktx2":"KTX2"}[null!==(Ho=qU.mimeType)&&void 0!==Ho?Ho:""])&&void 0!==Ao?Ao:qU.mimeType)&&void 0!==Qo?Qo:"untyped")} image`
+             }
+             if (!aU(yU)) return `has ${OU(rU(yU))} image`;
+             const DU = new DataView(yU.buffer, yU.byteOffset, yU.byteLength),
+               VU = DU.getUint32(16),
+               ZU = DU.getUint32(20);
+             if (VU > RU.imageSide || ZU > RU.imageSide) return `has a ${VU} \xd7 ${ZU} image (the limit is ${RU.imageSide})`
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L720-L721` → after: `L376-L378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L376-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/256.js#L376-L378) · [Before (L720-L721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/256.js#L720-L721)

```diff
-           ZV = VV + (0, tV.Ie)(gV)
-         }
+           return null
+         }(UU, oU)
+       } catch {
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L843-L845` → after: `L384-L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L384-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/256.js#L384-L385) · [Before (L843-L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/256.js#L843-L845)

```diff
-       pV = {
-         scanned: !1
-       };
+       const oU = QU(UU.byteLength);
+       if (oU) return oU;
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L847-L849` → after: `L387-L394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L387-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/256.js#L387-L394) · [Before (L847-L849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/256.js#L847-L849)

```diff
-         return VV()
-       } finally {
-         pV = null
+         const {
+           json: oU,
+           bin: yU
+         } = (0, qU.J)(UU);
+         return AU(oU, yU)
+       } catch (yU) {
+         if (yU instanceof qU.r) return yU.reason;
+         throw yU
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L860-L881` → after: `L398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/256.js#L398) · [Before (L860-L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/256.js#L860-L881)

```diff
-   39124: (VV, XV, PV) => {
-     PV.d(XV, {
-       b: () => tV
-     });
-     const tV = {
-       webgpu: "rust_webgpu",
-       webgl: "rust_webgl2",
-       webgl1: "rust_webgl1"
-     }
-   },
-   38898: (VV, XV, PV) => {
-     function tV() {
-       return PV(38900)
-     }
- 
-     function pV() {
- ... (6 more removed lines; see GitHub link above)
+   36635: (UU, oU, yU) => {
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L884-L893` → after: `L401-L409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L401-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/256.js#L401-L409) · [Before (L884-L893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/256.js#L884-L893)

```diff
-       e: () => tV,
-       g: () => pV
-     })
-   },
-   38715: (VV, XV, PV) => {
-     PV.d(XV, {
-       b: () => SV,
-       d: () => jV,
-       g: () => IV,
-       k: () => cV
+       f: () => PU,
+       j: () => CU,
+       n: () => VU,
+       r: () => DU,
+       v: () => mU,
+       y: () => TU,
+       B: () => hU,
+       F: () => kU,
+       J: () => nU
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L895-L902` → after: `L411-L416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L411-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/256.js#L411-L416) · [Before (L895-L902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/256.js#L895-L902)

```diff
-     var tV = PV(38707),
-       pV = PV(11);
-     const fV = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;
- 
-     function IV(VV) {
-       if (VV instanceof WebAssembly.RuntimeError) return !0;
-       const XV = VV instanceof Error ? VV.stack : void 0;
-       return "string" === typeof XV && fV.test(XV)
+     const qU = 1179937895,
+       RU = 1313821514;
+     class DU extends Error {
+       constructor(UU) {
+         super(`GLB refused: it ${UU}`), this.reason = UU, this.name = "GlbRefused"
+       }
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L904-L912` → after: `L418-L421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L418-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/256.js#L418-L421) · [Before (L904-L912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/256.js#L904-L912)

```diff
- 
-     function SV(VV, XV, PV) {
-       var pV;
-       const IV = VV instanceof Error ? VV.name : "thrown",
-         SV = (VV instanceof Error && null !== (pV = VV.stack) && void 0 !== pV ? pV : "").split("\n").filter((VV => fV.test(VV))).slice(0, 8).map((VV => VV.trim())),
-         gV = null === XV ? "wasm memory unknown" : `wasm memory ${Math.round(XV/2**20)} MB`,
-         jV = null === PV.panic ? "" : `, panic: ${(0,tV.f)(PV.panic)}`,
-         ZV = `${IV}: ${VV instanceof Error?VV.message:String(VV)}`;
-       return `${(0,tV.j)(PV.kind,PV.refusedBytes)} ${ZV} (${gV})${jV}${SV.length>0?` | ${SV.join(" < ")}`:""}`
+     class VU extends Error {
+       constructor(UU) {
+         super(UU), this.name = "GlbError"
+       }
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L917-L925` → after: `L425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/256.js#L425) · [Before (L917-L925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/256.js#L917-L925)

```diff
-       var XV;
-       let PV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
-       if (!(VV instanceof Error) || !gV.test(VV.message)) return {};
-       if (!("detached" in PV)) return {
-         arrayBufferDetached: "absent"
-       };
-       return {
-         arrayBufferDetached: (0, pV.E)(null === (XV = (0, pV.A)(PV, "detached")) || void 0 === XV ? void 0 : XV.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
-       }
+       return Reflect.get(UU, "scene")
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L927` → after: `L427-L428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L427-L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/256.js#L427-L428) · [Before (L927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/256.js#L927)

```diff
-     const ZV = 500;
+     const MU = 5130562,
+       ZU = "is not a binary glTF 2.0 file";
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L930-L939` → after: `L431-L471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L431-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/256.js#L431-L471) · [Before (L930-L939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/256.js#L930-L939)

```diff
-       let XV = "[object Object]";
-       try {
-         XV = String(VV)
-       } catch {}
-       if ("[object Object]" !== XV) return XV;
-       try {
-         var PV, tV;
-         return null !== (PV = null === (tV = JSON.stringify(VV)) || void 0 === tV ? void 0 : tV.slice(0, ZV)) && void 0 !== PV ? PV : XV
-       } catch {
-         return XV
+       var oU;
+       const yU = UU instanceof Uint8Array ? UU : new Uint8Array(UU),
+         VU = function(UU) {
+           const oU = new DataView(UU.buffer, UU.byteOffset, UU.byteLength);
+           if (UU.byteLength < 20 || oU.getUint32(0, !0) !== qU || 2 !== oU.getUint32(4, !0)) return null;
+           const yU = Math.min(oU.getUint32(8, !0), UU.byteLength),
+             DU = oU.getUint32(12, !0);
+           if (oU.getUint32(16, !0) !== RU || 20 + DU > yU) return null;
+           let VU;
+           try {
+             VU = JSON.parse((new TextDecoder).decode(UU.subarray(20, 20 + DU)))
+           } catch {
+             return null
+           }
+           return "object" === typeof VU && null !== VU ? {
+             json: VU,
+ ... (25 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L979-L981` → after: `L474-L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L474-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/256.js#L474-L476) · [Before (L979-L981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/256.js#L979-L981)

```diff
-         kind: tV,
-         panic: fV > 0 ? null : pV,
-         refusedBytes: fV
+         json: kU,
+         bin: mU,
+         fileBytes: yU.byteLength
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L987` → after: `L481-L487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L481-L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/256.js#L481-L487) · [Before (L987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/256.js#L987)

```diff
-       return VV.replace(/\s*\n\s*/g, " / ").slice(0, SV)
+       const oU = UU.slice(UU.indexOf(",") + 1),
+         yU = Uint8Array.fromBase64;
+       if (yU) return yU(oU).buffer;
+       const qU = atob(oU),
+         RU = new Uint8Array(qU.length);
+       for (let DU = 0; DU < qU.length; DU++) RU[DU] = qU.charCodeAt(DU);
+       return RU.buffer
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/257.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/257.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775)

#### 1. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/257.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/257.js#L4)

```diff
-   38760: (VV, XV, PV) => {
+   36643: (UU, oU, yU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L6-L10` → after: `L6-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L6-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/257.js#L6-L15) · [Before (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/257.js#L6-L10)

```diff
-       ITEM_FILES_WITHOUT_SPRITE: () => SV,
-       ITEM_SPRITES: () => fV,
-       ITEM_SPRITES_WITHOUT_FILE: () => IV,
-       ITEM_SPRITE_RUNS: () => pV,
-       MAX_SPRITE_ITEM_ID: () => tV
+       animatedBlockTextures: () => MU,
+       armourAtlasUrl: () => VU,
+       averageColors: () => ZU,
+       blockAtlasUrls: () => DU,
+       blockAtlasWidth: () => qU,
+       buildHash: () => TU,
+       builtTextureIndexFingerprint: () => nU,
+       imagesPerAtlas: () => RU,
+       outputHash: () => hU,
+       rotatedBlockTextures: () => kU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L12-L16` → after: `L17-L11103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L17-L11103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/257.js#L17-L11103) · [Before (L12-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/257.js#L12-L16)

```diff
-     const tV = 10117,
-       pV = "$######$################################################%=####################################################################################################################################################$########################################$#################### … [truncated]
-       fV = "unloaded|dirt|coarse_dirt|sand|clay|gravel|snow|log_maple|log_pine|log_plum|log_cedar|log_aspen|log_jungle|planks_maple|planks_aspen|planks_plum|planks_jungle|planks_pine|planks_cedar|stripped_maple_log|stripped_aspen_log|stripped_plum_log|stripped_jungle_log|stripped … [truncated]
-       IV = "############################################################################################################################################4+##&###############%####$##3########################0######&#####&####$%###############<#####$#&###%##########'*######G%#####-$ … [truncated]
-       SV = "amethite_armour_2|astral_armour_2|beetroot_plant_stage0|beetroot_plant_stage1|beetroot_plant_stage2|berry_bush_stage0|book_page|camel_painting_option2|carrot_plant_stage0|carrot_plant_stage1|carrot_plant_stage2|crimson_trapdoor|cursemetal_armour_2|date_pudding_option2 … [truncated]
+     const qU = 8,
+       RU = [256, 256, 256, 256, 256, 256, 130],
+       DU = [yU(36651), yU(36656), yU(36663), yU(36667), yU(36669), yU(36677), yU(36680)],
+       VU = yU(36684),
+       kU = {
+         "alloy_kiln_top[rot[1": yU(36690),
+         "alloy_kiln_top[rot[2": yU(36693),
+         "alloy_kiln_top[rot[3": yU(36702),
+         "alloy_kiln_top[rot[4": yU(36709),
+         "auto_bench_top[rot[1": yU(36714),
+         "auto_bench_top[rot[2": yU(36720),
+         "auto_bench_top[rot[3": yU(36725),
+         "auto_bench_top[rot[4": yU(36731),
+         "belt_tunnel_exit_top[rot[1": yU(36735),
+         "belt_tunnel_exit_top[rot[2": yU(36739),
+         "belt_tunnel_exit_top[rot[3": yU(36747),
+ ... (11071 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/258.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/258.js` (28 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44)

#### 1. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/258.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/258.js#L4-L7)

```diff
-   44087: (VV, XV, PV) => {
-     PV.d(XV, {
-       b: () => IV,
-       e: () => fV
+   38575: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       WasmTextureWorker: () => KU
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L9-L10` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/258.js#L8-L11) · [Before (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/258.js#L9-L10)

```diff
-     var tV = PV(2637),
-       pV = PV(1232);
+     var qU = yU(727),
+       RU = yU(5038),
+       DU = yU(38577),
+       VU = yU.n(DU);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L12-L13` → after: `L13-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L13-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/258.js#L13-L14) · [Before (L12-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/258.js#L12-L13)

```diff
-     function fV(VV, XV) {
-       return null !== VV.gameSource && (0, tV.k)(XV, VV.gameSource)
+     function kU() {
+       return VU()('(()=>{var UU={d:(oU,yU)=>{for(var qU in yU)UU.o(yU,qU)&&!UU.o(oU,qU)&&Object.defineProperty(oU,qU,{enumerable:!0,get:yU[qU]})},o:(UU,oU)=>Object.prototype.hasOwnProperty.call(UU,oU),r:UU=>{"undefined"!==typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(U … [truncated]
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L16-L92` → after: `L22-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L22-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/258.js#L22-L23) · [Before (L16-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/258.js#L16-L92)

```diff
-     function IV(VV, XV) {
-       if (null === VV.gameSource || "" === VV.gameSource || null === XV) return !0;
-       const PV = (0, pV.k)(XV) ? (0, pV.p)(XV) : null;
-       return null !== PV && fV(VV, PV)
-     }
-   },
-   44064: (VV, XV, PV) => {
-     PV.d(XV, {
-       c: () => SV
-     });
-     var tV = PV(670),
-       pV = PV(44069),
-       fV = PV(39108);
-     async function IV(VV) {
-       const XV = await (0, pV.g)({
-         Helmet: PV(40855),
- ... (61 more removed lines; see GitHub link above)
+     function PU(UU) {
+       return "" === UU ? [] : UU.split("\0")
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L130-L145` → after: `L27-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/258.js#L27-L28) · [Before (L130-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/258.js#L130-L145)

```diff
-       const XV = (0, tV.m)();
-       XV.catch((() => {}));
-       let pV = null;
-       return {
-         glbUrl: VV,
-         lifeformAtlasUrl: async VV => (await XV).lifeformAtlasUrl(VV),
-         armourAtlasUrl: async () => (await PV.e(249).then((() => PV(36663)))).armourAtlasUrl,
-         capeUrl: async VV => (await XV).capeUrl(VV),
-         attachmentImageUrl: async VV => (await XV).attachmentImageUrl(VV),
-         blockImageUrl: async VV => (await XV).blockImageUrl(VV),
-         groupAtlasUrl: async VV => (await XV).groupAtlasUrl(VV),
-         particleTextureUrl: async VV => (await XV).particleTextureUrl(VV),
-         particleItemUrl: async VV => (pV ??= PV.e(48).then((() => PV(56415))).catch((VV => {
-           throw pV = null, VV
-         })), (await pV).particleItemUrl(VV))
-       }
+       if ("" !== UU)
+         for (const oU of UU.split("\n")) console.error(oU)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L147-L174` → after: `L30-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L30-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/258.js#L30-L37) · [Before (L147-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/258.js#L147-L174)

```diff
-     class wV {
-       constructor(VV, XV) {
-         var PV, IV, SV, gV;
-         let jV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-         this.sources = VV, this.onFailure = XV, this.loading = new Map, this.glbImages = new Map, this.glbWrittenImages = new Map, this.glbTakenCount = new Map, this.answered = new Map, this.ready = [], this.load = void 0, this.release = void 0, this.fetchFile = void 0, this.grey … [truncated]
-       }
-       get waiting() {
-         return this.ready.length
-       }
-       get inFlight() {
-         return this.loading.size
-       }
-       glbWritten(VV, XV) {
-         this.glbWrittenImages.set(VV, lV(XV))
-       }
-       glbTaken(VV, XV) {
- ... (12 more removed lines; see GitHub link above)
+ 
+     function mU(UU, oU) {
+       return async function(UU, oU) {
+         const yU = Object.keys(UU),
+           qU = [],
+           RU = new Map,
+           DU = new Uint32Array(yU.length);
+         for (const [VU, kU] of yU.entries()) {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L176-L179` → after: `L39-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L39-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/258.js#L39-L41) · [Before (L176-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/258.js#L176-L179)

```diff
-             key: XV,
-             id: PV
-           } = this.ready[pV];
-           XV.kind === ZV.Glb && XV.word === VV && (this.ready.splice(pV, 1), null !== PV && (this.answered.delete(PV), this.release(PV)), tV.push(XV))
+             url: oU
+           } = UU[kU];
+           RU.has(oU) || (RU.set(oU, qU.length), qU.push(oU)), DU[VU] = RU.get(oU)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L181-L276` → after: `L43-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L43-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/258.js#L43-L46) · [Before (L181-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/258.js#L181-L276)

```diff
-         this.loadAgain(tV)
-       }
-       onEvent(VV) {
-         if (this.KL) return;
-         const XV = new DataView(VV.buffer, VV.byteOffset, VV.byteLength);
-         for (let PV = 0; PV + 8 <= VV.byteLength; PV += 8) {
-           const VV = XV.getUint8(PV),
-             tV = XV.getUint32(PV + 4, !0);
-           if (VV === jV) {
-             this.answered.delete(tV), this.release(tV);
-             continue
-           }
-           const pV = {
-             kind: XV.getUint8(PV + 1),
-             index: XV.getUint8(PV + 2),
-             word: tV
- ... (80 more removed lines; see GitHub link above)
+         return {
+           sources: await oU(qU),
+           names: yU.join("\0"),
+           sourceOfName: DU
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L278-L284` → after: `L48-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L48-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/258.js#L48-L54) · [Before (L278-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/258.js#L278-L284)

```diff
-       }
-       async glbImage(VV) {
-         var XV;
-         let PV = this.glbImages.get(VV.word);
-         if (void 0 === PV) {
-           const XV = this.glbTakenCount.get(VV.word),
-             tV = eV(await this.sources.glbUrl(VV.word), VV);
+       }(UU, (async UU => {
+         const yU = await async function(UU, oU) {
+           const yU = new AbortController,
+             qU = () => {
+               yU.abort()
+             };
+           oU.addEventListener("abort", qU);
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L286-L290` → after: `L56-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L56-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/258.js#L56-L69) · [Before (L286-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/258.js#L286-L290)

```diff
-             PV = lV(await this.fetchFile(tV))
-           } catch (pV) {
-             throw new fV.d("fetch", tV, {
-               cause: pV
-             })
+             const oU = await Promise.all(UU.map((async UU => {
+               try {
+                 const oU = await fetch(UU, {
+                   signal: yU.signal
+                 });
+                 if (!oU.ok) throw new Error(`HTTP ${oU.status}`);
+                 return [UU, await oU.blob()]
+               } catch (oU) {
+                 throw yU.abort(), new nU.m(nU.j.Fetch, `fetching ${UU} failed: ${(0,TU.c)(oU)}`)
+               }
+             })));
+             return new Map(oU)
+           } finally {
+             oU.removeEventListener("abort", qU)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L292-L308` → after: `L71-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L71-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/258.js#L71-L76) · [Before (L292-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/258.js#L292-L308)

```diff
-           this.glbTakenCount.get(VV.word) === XV && this.glbImages.set(VV.word, PV)
-         }
-         const tV = null === (XV = PV) || void 0 === XV ? void 0 : XV[VV.index];
-         if (!tV) throw new fV.d("decode", `image ${VV.index} of file ${2147483647&VV.word}`, {
-           cause: null
-         });
-         return tV
-       }
-     }
- 
-     function nV(VV) {
-       let {
-         kind: XV,
-         index: PV,
-         word: tV
-       } = VV;
- ... (1 more removed lines; see GitHub link above)
+         }(UU.filter((UU => !UU.startsWith("data:"))), oU);
+         return Promise.all(UU.map((UU => {
+           var oU;
+           return (0, hU.c)(null !== (oU = yU.get(UU)) && void 0 !== oU ? oU : UU)
+         })))
+       }))
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L312-L322` → after: `L80-L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L80-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/258.js#L80-L81) · [Before (L312-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/258.js#L312-L322)

```diff
-       if (null === VV) throw new fV.d("fetch", `no URL for image ${nV(XV)}`, {
-         cause: null
-       });
-       return VV
-     }
- 
-     function sV(VV, XV, PV) {
-       var tV, pV, fV;
-       const IV = new Uint8Array(16),
-         SV = new DataView(IV.buffer);
-       return SV.setUint8(0, VV.kind), SV.setUint8(1, VV.index), SV.setUint8(2, XV), SV.setUint32(4, VV.word, !0), SV.setUint32(8, null !== (tV = null === PV || void 0 === PV ? void 0 : PV.id) && void 0 !== tV ? tV : 0, !0), SV.setUint16(12, Math.min(null !== (pV = null === PV ||  … [truncated]
+       const yU = nU.m.from(UU, oU ? nU.j.Optional : nU.j.Error);
+       return yU.code !== nU.j.Fetch && yU.code !== nU.j.Error && (0, ZU.f)(yU.message), yU
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L329-L349` → after: `L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/258.js#L85) · [Before (L329-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/258.js#L329-L349)

```diff
-       var XV;
-       const PV = new DataView(VV.buffer, VV.byteOffset, VV.byteLength);
-       if (VV.byteLength < 20 || PV.getUint32(0, !0) !== YV || PV.getUint32(16, !0) !== UV) return [];
-       let tV, pV = 20 + PV.getUint32(12, !0);
-       try {
-         tV = JSON.parse((new TextDecoder).decode(VV.subarray(20, pV)))
-       } catch {
-         return []
-       }
-       for (; pV + 8 <= VV.byteLength && PV.getUint32(pV + 4, !0) !== CV;) pV += 8 + PV.getUint32(pV, !0);
-       const fV = null !== (XV = tV.images) && void 0 !== XV ? XV : [];
-       if (0 === fV.length || pV + 8 > VV.byteLength) return fV.map((() => null));
-       const IV = VV.subarray(pV + 8, Math.min(VV.byteLength, pV + 8 + PV.getUint32(pV, !0)));
-       return fV.map((VV => {
-         var XV, PV, pV;
-         const fV = void 0 === VV.bufferView || null === (XV = tV.bufferViews) || void 0 === XV ? void 0 : XV[VV.bufferView];
- ... (5 more removed lines; see GitHub link above)
+       return UU.message ? new Error(`the texture worker failed: ${UU.message}`) : new nU.m(nU.j.Load, "the texture worker failed to start")
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L351-L370` → after: `L87-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L87-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/258.js#L87-L90) · [Before (L351-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/258.js#L351-L370)

```diff
-   },
-   44078: (VV, XV, PV) => {
-     PV.d(XV, {
-       d: () => ZV,
-       f: () => fV,
-       h: () => cV,
-       j: () => IV
-     });
-     var tV = PV(44061),
-       pV = PV(39094);
-     const fV = new class {
-       constructor() {
-         this.page = null, this.session = void 0, this.follower = null, this.isWanted = !1, this.listeners = new Set, this.pageListeners = new Set, this.wantedListeners = new Set
-       }
-       get current() {
-         return void 0 === this.session ? this.page : this.session
- ... (4 more removed lines; see GitHub link above)
+     class KU {
+       constructor(UU) {
+         this.worker = UU, this.failure = void 0, this.abandonStep = null, UU.addEventListener("error", (UU => {
+           UU.preventDefault(), this.failure ??= wU(UU)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L373-L403` → after: `L93-L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L93-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/258.js#L93-L202) · [Before (L373-L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/258.js#L373-L403)

```diff
-       setSessionFiles(VV) {
-         const XV = void 0 !== this.session && void 0 === VV;
-         if (this.change((() => {
-             this.session = VV
-           })), XV)
-           for (const PV of [...this.pageListeners]) PV()
-       }
-       showsPage() {
-         return void 0 === this.session
-       }
-       onPageShown(VV) {
-         return this.pageListeners.add(VV), () => {
-           this.pageListeners.delete(VV)
-         }
-       }
-       setFollower(VV) {
- ... (15 more removed lines; see GitHub link above)
+       static async generateRequired(UU, oU, yU, DU) {
+         let VU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : nU.e,
+           ZU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
+         const hU = (0, MU.o)();
+         if (null !== hU) throw CU(new nU.m(nU.j.Load, hU), !1);
+         let PU;
+         const wU = new AbortController;
+         try {
+           PU = new KU(function() {
+             try {
+               return new kU
+             } catch (UU) {
+               throw new nU.m(nU.j.Load, `the texture worker failed to start: ${(0,TU.c)(UU)}`)
+             }
+           }());
+           const hU = (0, MU.e)().catch((UU => {
+ ... (94 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L406-L516` → after: `L205-L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L205-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/258.js#L205-L206) · [Before (L406-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/258.js#L406-L516)

```diff
-       startFollower() {
-         const VV = this.follower;
-         this.isWanted && null !== VV && (this.follower = null, VV((() => {
-           this.follower = VV
-         })))
-       }
-       change(VV) {
-         const XV = this.current;
-         if (VV(), this.current !== XV)
-           for (const PV of this.listeners) PV()
-       }
-     };
- 
-     function IV(VV, XV) {
-       return {
-         ...VV,
- ... (95 more removed lines; see GitHub link above)
+       async generateOptional() {
+         let UU;
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L518` → after: `L208-L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L208-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/258.js#L208-L210) · [Before (L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/258.js#L518)

```diff
-           PV()
+           UU = await this.request({
+             type: "optional"
+           }, [])
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L520` → after: `L212-L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L212-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/258.js#L212-L214) · [Before (L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/258.js#L520)

```diff
-           console.warn("[bloxd-wasm-client] prepareForUnloadWithoutConfirmation threw: leaving plainly", tV), window.onbeforeunload = null
+           throw CU(oU, !0)
+         } finally {
+           this.terminate()
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L522-L597` → after: `L216-L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L216-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/258.js#L216-L278) · [Before (L522-L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/258.js#L522-L597)

```diff
-         VV()
-       }), (() => {
-         window.onbeforeunload = null, VV()
-       })) : VV()
-     }
-   },
-   43989: (VV, XV, PV) => {
-     PV.d(XV, {
-       e: () => gV,
-       i: () => jV
-     });
-     var tV = PV(38746),
-       pV = PV(43974),
-       fV = PV(5661),
-       IV = PV(371),
-       SV = PV(38967);
- ... (60 more removed lines; see GitHub link above)
+         return pU(UU.warnings),
+           function(UU) {
+             let {
+               blocks: oU,
+               counts: yU,
+               values: qU
+             } = UU;
+             const RU = {};
+             let DU = 0;
+             for (const [VU, kU] of PU(oU).entries()) {
+               const UU = [];
+               for (let oU = 0; oU < yU[VU]; oU++, DU += 3) UU.push([qU[DU], qU[DU + 1], qU[DU + 2]]);
+               RU[kU] = UU
+             }
+             return RU
+           }(UU)
+ ... (47 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L601-L609` → after: `L282-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L282-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/258.js#L282-L283) · [Before (L601-L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/258.js#L601-L609)

```diff
-     function nV() {
-       if (0 === jV.length) return;
-       const VV = jV;
-       jV = [];
-       for (const PV of VV) try {
-         PV()
-       } catch (XV) {
-         console.warn("[bloxd-previews] an after-draw callback threw", XV)
-       }
+     function FU(UU, oU) {
+       return oU > 0 ? `${UU}, its module's memory ${Math.round(oU/2**20)} MiB` : UU
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L612` → after: `L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/258.js#L286) · [Before (L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/258.js#L612)

```diff
-   44022: (VV, XV, PV) => {
+   38595: (UU, oU, yU) => {
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L618-L619` → after: `L291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/258.js#L291) · [Before (L618-L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/258.js#L618-L619)

```diff
-       m: () => YV,
-       n: () => lV
+       m: () => VU
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L621-L658` → after: `L293-L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L293-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/258.js#L293-L294) · [Before (L621-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/258.js#L621-L658)

```diff
-     var tV = PV(196),
-       pV = PV(24),
-       fV = PV(32),
-       IV = PV(4535),
-       SV = PV(1470),
-       gV = PV(36353),
-       jV = PV(336),
-       ZV = PV(112),
-       cV = PV(193);
- 
-     function bV() {
-       var VV;
-       const XV = (0, IV.L)(),
-         PV = function(VV, XV) {
-           return {
-             sampleCount: VV.antiAliasing ? 4 : 1,
- ... (22 more removed lines; see GitHub link above)
+     const qU = 1024,
+       RU = 1024 * qU;
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L661-L663` → after: `L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/258.js#L297) · [Before (L661-L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/258.js#L661-L663)

```diff
-       const XV = (0, IV.o)(),
-         [PV, tV] = eV().size(XV);
-       return (0, IV.i)(PV, tV, XV, VV.n)
+       return 2 ** Math.floor(Math.log2(Math.max(1, UU / RU)))
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L667-L691` → after: `L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/258.js#L301) · [Before (L667-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/258.js#L667-L691)

```diff
-       var XV, PV, tV, pV;
-       const fV = (0, IV.o)(),
-         [gV, jV] = eV().size(fV);
-       if (gV <= 0 || jV <= 0) return null;
-       const ZV = (0, IV.i)(gV, jV, fV, bV().n);
-       return (0, IV.f)(VV, ZV), VV.style.left = `${null!==(XV=null===(PV=wV)||void 0===PV?void 0:PV.rect.left)&&void 0!==XV?XV:0}px`, VV.style.top = `${null!==(tV=null===(pV=wV)||void 0===pV?void 0:pV.rect.top)&&void 0!==tV?tV:0}px`, (0, SV.Z)(VV.style, wV), ZV
-     }
- 
-     function UV(VV) {
-       wV = VV, eV(), (0, SV.Q)(LV.style, VV, ""), nV()
-     }
- 
-     function CV(VV, XV) {
-       VV.style.imageRendering = (0, IV.P)(XV.pixelated)
-     }
- 
- ... (9 more removed lines; see GitHub link above)
+       return (UU / RU).toFixed(1)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L694-L778` → after: `L304-L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L304-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/258.js#L304-L306) · [Before (L694-L778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/258.js#L694-L778)

```diff
-   44081: (VV, XV, PV) => {
-     PV.d(XV, {
-       e: () => fV
-     });
-     var tV = PV(44087),
-       pV = PV(44078);
-     const fV = new class {
-       constructor(VV) {
-         this.pack = VV, this.game = void 0, this.settle = null, this.hold = null, this.endedWhileHeld = !1, this.gameListeners = new Set, VV.onWanted((() => {
-           this.release()
-         }))
-       }
-       setGame(VV) {
-         if (void 0 === VV && null !== this.hold) return void(this.endedWhileHeld = !0);
-         this.hold = null, this.endedWhileHeld = !1;
-         const XV = this.inGame();
- ... (69 more removed lines; see GitHub link above)
+   38577: UU => {
+     UU.exports = function(UU, oU, yU, qU) {
+       var RU = self || window;
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L780-L787` → after: `L308-L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L308-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/258.js#L308-L321) · [Before (L780-L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/258.js#L780-L787)

```diff
-         const XV = new Blob([VV.slice()], {
-           type: "image/png"
-         });
-         return await createImageBitmap(XV, {
-           premultiplyAlpha: "none",
-           colorSpaceConversion: "none",
-           imageOrientation: PV
-         })
+         try {
+           var DU;
+           try {
+             DU = new RU.Blob([UU])
+           } catch (ZU) {
+             (DU = new(RU.BlobBuilder || RU.WebKitBlobBuilder || RU.MozBlobBuilder || RU.MSBlobBuilder)).append(UU), DU = DU.getBlob()
+           }
+           var VU = RU.URL || RU.webkitURL,
+             kU = VU.createObjectURL(DU),
+             MU = new RU[oU](kU, yU);
+           return VU.revokeObjectURL(kU), MU
+         } catch (ZU) {
+           return new RU[oU]("data:application/javascript,".concat(encodeURIComponent(UU)), yU)
+         }
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L789-L899` → after: `L323-L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L323-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/258.js#L323-L324) · [Before (L789-L899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/258.js#L789-L899)

```diff
-         throw new SV("decode", null !== XV && void 0 !== XV ? XV : `${VV.byteLength} bytes`, {
-           cause: tV
-         })
-       }
-     }
-     let cV = null;
-     const bV = new Map;
-     let kV = 1;
-     const LV = new Map;
- 
-     function TV(VV) {
-       var XV;
-       if (cV = VV, null !== VV) {
-         null === (XV = VV.FfV) || void 0 === XV || XV.call(VV, eV);
-         for (const [XV, PV] of bV) wV(VV, XV, PV);
-         bV.clear()
- ... (95 more removed lines; see GitHub link above)
+         if (!qU) throw Error("Inline worker is not supported");
+         return new RU[oU](qU, yU)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/259.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/259.js` (47 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd)

#### 1. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L4-L12` → after: `L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/259.js#L5) · [Before (L4-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/259.js#L4-L12)

```diff
-   38915: (VV, XV, PV) => {
-     PV.d(XV, {
-       d: () => SV,
-       e: () => IV
-     });
-     var tV = PV(5104);
-     let pV = null,
-       fV = null;
- 
+   42847: (UU, oU, yU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L14-L36` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/259.js#L7) · [Before (L14-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/259.js#L14-L36)

```diff
-       return fV ??= PV.e(257).then((() => PV(38760))).then((VV => {
-         let {
-           ITEM_SPRITES: XV,
-           ITEM_SPRITES_WITHOUT_FILE: PV,
-           ITEM_FILES_WITHOUT_SPRITE: fV
-         } = VV;
-         pV = function(VV, XV, PV) {
-           const pV = new Set,
-             fV = (0, tV.x)(XV);
-           let IV = 0;
-           for (const [tV, SV] of VV.entries()) tV === fV[IV] ? IV++ : pV.add(SV);
-           if ("" !== PV)
-             for (const SV of PV.split(tV.r)) pV.add(SV);
-           return pV
-         }(XV.split(tV.r), PV, fV)
-       }), (VV => {
- ... (7 more removed lines; see GitHub link above)
+       return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L86-L101` → after: `L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/259.js#L11) · [Before (L86-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/259.js#L86-L101)

```diff
-       return `team-${VV.iconName}`
-     }
-     const EV = new Map;
-     for (const [dV, aV] of Object.entries(UV)) {
-       const VV = lV(aV),
-         XV = YV.L[dV];
-       XV && EV.set(XV.toLowerCase(), {
-         icon: VV,
-         mainRGB: "transparent",
-         chatTag: [],
-         nameTag: {
-           iconRGB: "white",
-           iconShadowRGB: "black"
-         },
-         visible: !0
-       })
+       return UU instanceof Uint8Array && (!qU() || !Buffer.isBuffer(UU))
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L107-L110` → after: `L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/259.js#L15) · [Before (L107-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/259.js#L107-L110)

```diff
-       if (VV !== OV) {
-         OV = VV;
-         for (const VV of FV) VV()
-       }
+       return UU instanceof ArrayBuffer
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L114-L115` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/259.js#L19) · [Before (L114-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/259.js#L114-L115)

```diff
-       var XV;
-       return "string" === typeof VV && OV && null !== (XV = EV.get(VV.toLowerCase())) && void 0 !== XV ? XV : null
+       return !!qU() && Buffer.isBuffer(UU)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L117-L120` → after: `L21-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L21-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/259.js#L21-L35) · [Before (L117-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/259.js#L117-L120)

```diff
- 
-     function WV(VV) {
-       return FV.add(VV), () => {
-         FV.delete(VV)
+     var kU = yU(42849).d,
+       MU = yU(42851).e,
+       ZU = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
+     oU.e = function(UU) {
+       if (!RU(UU) && !DU(UU) && !VU(UU)) throw new TypeError(ZU);
+       var oU = !1,
+         yU = !1;
+       RU(UU) ? oU = !0 : DU(UU) && (yU = !0, UU = new Uint8Array(UU));
+       var qU, kU, nU, TU = new MU(UU),
+         hU = TU.maxCompressedLength();
+       if (oU ? (qU = new Uint8Array(hU), nU = TU.compressToBuffer(qU)) : yU ? (qU = new ArrayBuffer(hU), kU = new Uint8Array(qU), nU = TU.compressToBuffer(kU)) : (qU = Buffer.alloc(hU), nU = TU.compressToBuffer(qU)), !qU.slice) {
+         var PU = new Uint8Array(Array.prototype.slice.call(qU, 0, nU));
+         if (oU) return PU;
+         if (yU) return PU.buffer;
+         throw new Error("Not implemented")
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L124-L137` → after: `L40-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L40-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/259.js#L40-L41) · [Before (L124-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/259.js#L124-L137)

```diff
-   38806: (VV, XV, PV) => {
-     function tV(VV) {
-       const [XV, PV, , , tV] = VV.icon;
-       return {
-         width: XV,
-         height: PV,
-         path: "string" === typeof tV ? tV : tV.join(" ")
-       }
-     }
-     PV.d(XV, {
-       c: () => tV,
-       f: () => fV
-     });
-     const pV = new Map([]);
+   42851: (UU, oU) => {
+     var yU = new Array(15);
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L139-L141` → after: `L43-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L43-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/259.js#L43-L44) · [Before (L139-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/259.js#L139-L141)

```diff
-     function fV(VV) {
-       var XV;
-       return null !== (XV = pV.get(VV)) && void 0 !== XV ? XV : null
+     function qU(UU, oU) {
+       return 506832829 * UU >>> oU
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L156-L157` → after: `L47-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L47-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/259.js#L47-L48) · [Before (L156-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/259.js#L156-L157)

```diff
-     function SV() {
-       return pV
+     function RU(UU, oU) {
+       return UU[oU] + (UU[oU + 1] << 8) + (UU[oU + 2] << 16) + (UU[oU + 3] << 24)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L160-L161` → after: `L51-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L51-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/259.js#L51-L52) · [Before (L160-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/259.js#L160-L161)

```diff
-     function gV() {
-       return fV
+     function DU(UU, oU, yU) {
+       return UU[oU] === UU[yU] && UU[oU + 1] === UU[yU + 1] && UU[oU + 2] === UU[yU + 2] && UU[oU + 3] === UU[yU + 3]
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L164-L166` → after: `L55-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L55-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/259.js#L55-L60) · [Before (L164-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/259.js#L164-L166)

```diff
-     function jV(VV) {
-       pV = VV, fV++, (0, tV.d)();
-       for (const XV of IV) XV()
+     function VU(UU, oU, yU, qU, RU) {
+       return yU <= 60 ? (qU[RU] = yU - 1 << 2, RU += 1) : yU < 256 ? (qU[RU] = 240, qU[RU + 1] = yU - 1, RU += 2) : (qU[RU] = 244, qU[RU + 1] = yU - 1 & 255, qU[RU + 2] = yU - 1 >>> 8, RU += 3),
+         function(UU, oU, yU, qU, RU) {
+           var DU;
+           for (DU = 0; DU < RU; DU++) yU[qU + DU] = UU[oU + DU]
+         }(UU, oU, qU, RU, yU), RU + yU
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L169-L170` → after: `L63-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L63-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/259.js#L63-L64) · [Before (L169-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/259.js#L169-L170)

```diff
-     function ZV(VV) {
-       IV.add(VV)
+     function kU(UU, oU, yU, qU) {
+       return qU < 12 && yU < 2048 ? (UU[oU] = 1 + (qU - 4 << 2) + (yU >>> 8 << 5), UU[oU + 1] = 255 & yU, oU + 2) : (UU[oU] = 2 + (qU - 1 << 2), UU[oU + 1] = 255 & yU, UU[oU + 2] = yU >>> 8, oU + 3)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L182-L185` → after: `L67-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L67-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/259.js#L67-L69) · [Before (L182-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/259.js#L182-L185)

```diff
-     function IV() {
-       return pV ??= PV.e(78).then((() => PV(44289))).catch((VV => {
-         throw pV = null, VV
-       })), pV
+     function MU(UU, oU, yU, qU) {
+       for (; qU >= 68;) oU = kU(UU, oU, yU, 64), qU -= 64;
+       return qU > 64 && (oU = kU(UU, oU, yU, 60), qU -= 60), kU(UU, oU, yU, qU)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L188-L194` → after: `L72-L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L72-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/259.js#L72-L105) · [Before (L188-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/259.js#L188-L194)

```diff
-     function SV() {
-       return fV ??= Promise.all([IV(), (0, tV.e)()]).then((VV => {
-         let [XV] = VV;
-         return XV
-       }), (VV => {
-         throw fV = null, VV
-       })), fV
+     function ZU(UU, oU, kU, ZU, nU) {
+       for (var TU = 1; 1 << TU <= kU && TU <= 14;) TU += 1;
+       var hU = 32 - (TU -= 1);
+       "undefined" === typeof yU[TU] && (yU[TU] = new Uint16Array(1 << TU));
+       var PU, pU = yU[TU];
+       for (PU = 0; PU < pU.length; PU++) pU[PU] = 0;
+       var mU, CU, wU, KU, FU, eU, lU, sU, rU, aU, OU = oU + kU,
+         JU = oU,
+         GU = oU,
+         YU = !0;
+       if (kU >= 15)
+         for (mU = OU - 15, wU = qU(RU(UU, oU += 1), hU); YU;) {
+           eU = 32, KU = oU;
+           do {
+             if (CU = wU, lU = eU >>> 5, eU += 1, KU = (oU = KU) + lU, oU > mU) {
+               YU = !1;
+ ... (18 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L224-L229` → after: `L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/259.js#L109) · [Before (L224-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/259.js#L224-L229)

```diff
-       return "object" !== typeof VV || null === VV || Array.isArray(VV) ? void 0 : VV
-     }
-     const wV = new Set(tV.b);
- 
-     function nV(VV, XV) {
-       return "string" === typeof VV ? (0, gV.v)(VV, XV) : XV
+       this.array = UU
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L232-L233` → after: `L131-L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L131-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/259.js#L131-L133) · [Before (L232-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/259.js#L232-L233)

```diff
-     function eV(VV) {
-       return nV(VV.width, ZV)
+     function qU(UU, oU, yU, qU, RU) {
+       var DU;
+       for (DU = 0; DU < RU; DU++) yU[qU + DU] = UU[oU + DU]
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L236` → after: `L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/259.js#L136) · [Before (L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/259.js#L236)

```diff
-     function sV(VV, XV) {
+     function RU(UU, oU, yU, qU) {
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L238-L239` → after: `L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/259.js#L138) · [Before (L238-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/259.js#L238-L239)

```diff
-       const tV = null !== (PV = VV.applyTo) && void 0 !== PV ? PV : "both";
-       return "both" === tV || tV === XV
+       for (RU = 0; RU < qU; RU++) UU[oU + RU] = UU[oU - yU + RU]
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L243-L244` → after: `L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/259.js#L142) · [Before (L243-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/259.js#L243-L244)

```diff
-       const XV = eV(VV);
-       return "glow" === VV.style ? XV * cV : Math.ceil(XV / 2) + 1
+       this.array = UU, this.pos = 0
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L246-L276` → after: `L144-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L144-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/259.js#L144-L148) · [Before (L246-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/259.js#L246-L276)

```diff
- 
-     function UV(VV, XV, PV) {
-       var tV, ZV;
-       const UV = null !== (tV = TV(VV.info)) && void 0 !== tV ? tV : {},
-         CV = "string" === typeof VV.name ? VV.name : "",
-         lV = UV.subtitle;
-       if (Array.isArray(UV.content) && 0 === UV.content.length && !(Array.isArray(lV) && lV.length > 0)) return null;
-       const EV = "number" === typeof VV.hideNameSeed ? VV.hideNameSeed : null,
-         OV = "" === CV || !0 === VV.mesh ? CV : (0, pV.c)(CV, !PV.canSeeRealPlayerNames, EV);
-       if (!OV && !UV.content) return null;
-       const FV = "string" === typeof VV.colour ? VV.colour : "default",
-         KV = Object.hasOwn(fV.y, FV) ? fV.y[FV] : void 0,
-         rV = UV.content ? (0, gV.h)(UV.content, gV.b.DEFAULT_FONT_SIZE, PV, KV) : [{
-           kind: "text",
-           text: OV,
-           size: gV.b.DEFAULT_FONT_SIZE,
- ... (15 more removed lines; see GitHub link above)
+     DU.prototype.readUncompressedLength = function() {
+       for (var UU, oU, yU = 0, qU = 0; qU < 32 && this.pos < this.array.length;) {
+         if (UU = this.array[this.pos], this.pos += 1, (oU = 127 & UU) << qU >>> qU !== oU) return -1;
+         if (yU |= oU << qU, UU < 128) return yU;
+         qU += 7
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L278-L342` → after: `L150-L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L150-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/259.js#L150-L156) · [Before (L278-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/259.js#L278-L342)

```diff
-       WV.push(...rV);
-       const iV = dV && "" !== CV ? PV.socialBadge(CV) : null;
-       null !== iV && WV.push({
-         kind: "rank",
-         rank: IV.h[iV]
-       }), "number" === typeof VV.FI && WV.push({
-         kind: "text",
-         text: ` ${VV.FI}m`,
-         size: gV.b.DEFAULT_FONT_SIZE,
-         colour: "#cef3ff"
-       });
-       const zV = lV ? (0, gV.h)(lV, gV.b.DEFAULT_SUBTITLE_FONT_SIZE, PV) : null,
-         uV = "string" === typeof UV.backgroundColor ? UV.backgroundColor : "#22283b",
-         vV = "string" === typeof UV.subtitleBackgroundColor ? UV.subtitleBackgroundColor : "#1a1e2d",
-         DV = TV(UV.healthbar),
-         BV = TV(UV.border),
- ... (49 more removed lines; see GitHub link above)
+       return -1
+     }, DU.prototype.uncompressToBuffer = function(UU) {
+       for (var oU, DU, VU, kU, MU = this.array, ZU = MU.length, nU = this.pos, TU = 0; nU < MU.length;)
+         if (oU = MU[nU], nU += 1, 0 === (3 & oU)) {
+           if ((DU = 1 + (oU >>> 2)) > 60) {
+             if (nU + 3 >= ZU) return !1;
+             VU = DU - 60, DU = 1 + ((DU = MU[nU] + (MU[nU + 1] << 8) + (MU[nU + 2] << 16) + (MU[nU + 3] << 24)) & yU[VU]), nU += VU
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L344-L386` → after: `L158-L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L158-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/259.js#L158-L187) · [Before (L344-L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/259.js#L344-L386)

```diff
-           if (BV) {
-             const XV = [];
-             sV(BV, "nametag") && XV.push({
-               x: PX,
-               y: tX,
-               width: XX,
-               height: hV.height + (zV ? qV.height : 0)
-             }), tV && sV(BV, "healthbar") && XV.push(tV), XV.length > 0 && function(VV, XV, PV) {
-               const tV = eV(XV),
-                 pV = tV / 2,
-                 fV = VV => VV.width > 0 && VV.height > 0,
-                 IV = PV.map((VV => ({
-                   x: VV.x + pV,
-                   y: VV.y + pV,
-                   width: VV.width - tV,
-                   height: VV.height - tV
- ... (27 more removed lines; see GitHub link above)
+           if (nU + DU > ZU) return !1;
+           qU(MU, nU, UU, TU, DU), nU += DU, TU += DU
+         } else {
+           switch (3 & oU) {
+             case 1:
+               DU = 4 + (oU >>> 2 & 7), kU = MU[nU] + (oU >>> 5 << 8), nU += 1;
+               break;
+             case 2:
+               if (nU + 1 >= ZU) return !1;
+               DU = 1 + (oU >>> 2), kU = MU[nU] + (MU[nU + 1] << 8), nU += 2;
+               break;
+             case 3:
+               if (nU + 3 >= ZU) return !1;
+               DU = 1 + (oU >>> 2), kU = MU[nU] + (MU[nU + 1] << 8) + (MU[nU + 2] << 16) + (MU[nU + 3] << 24), nU += 4
+           }
+           if (0 === kU || kU > TU) return !1;
+ ... (14 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L392` → after: `L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/259.js#L202) · [Before (L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/259.js#L392)

```diff
-   38804: (VV, XV, PV) => {
+   42966: (UU, oU, yU) => {
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L394` → after: `L204-L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L204-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/259.js#L204-L205) · [Before (L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/259.js#L394)

```diff
-       b: () => SV,
+       d: () => DU,
+       e: () => RU,
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L396-L401` → after: `L207-L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L207-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/259.js#L207-L209) · [Before (L396-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/259.js#L396-L401)

```diff
-       h: () => TV,
-       l: () => lV,
-       n: () => CV,
-       r: () => UV,
-       v: () => cV,
-       x: () => kV
+       g: () => PU,
+       i: () => VU,
+       m: () => pU
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L403-L464` → after: `L211-L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L211-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/259.js#L211-L244) · [Before (L403-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/259.js#L403-L464)

```diff
-     var tV = PV(663),
-       pV = PV(396),
-       fV = PV(2452),
-       IV = PV(38806);
-     const SV = {
-         DEFAULT_FONT_SIZE: 47,
-         DEFAULT_SUBTITLE_FONT_SIZE: 30,
-         HORIZONTAL_PADDING: 30,
-         VERTICAL_PADDING: 22,
-         TEXT_SHADOW_WIDTH: 2,
-         LINE_SPACING: 8,
-         EFFECT_ICON_SIZE: 70
-       },
-       gV = 41;
- 
-     function jV(VV) {
- ... (46 more removed lines; see GitHub link above)
+     var qU = yU(42974);
+     const RU = [96e3, 88200, 64e3, 48e3, 44100, 32e3, 24e3, 22050, 16e3, 12e3, 11025, 8e3, 7350],
+       DU = [-1, 1, 2, 3, 4, 5, 6, 8],
+       VU = UU => {
+         if (!UU || UU.byteLength < 2) throw new TypeError("AAC description must be at least 2 bytes long.");
+         const oU = new qU.b(UU),
+           yU = kU(oU),
+           {
+             frequencyIndex: RU,
+             sampleRate: VU
+           } = MU(oU),
+           ZU = oU.readBits(4);
+         let nU = null;
+         ZU >= 1 && ZU <= 7 && (nU = DU[ZU]);
+         let TU = yU,
+           hU = !1,
+ ... (18 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L466-L473` → after: `L246-L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L246-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/259.js#L246-L258) · [Before (L466-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/259.js#L466-L473)

```diff
-         if (ZV(jV) && (0, pV.vb)(jV)) {
-           fV.push({
-             kind: "text",
-             text: "",
-             size: XV,
-             colour: tV
-           });
-           continue
+       },
+       kU = UU => {
+         const oU = UU.readBits(5);
+         return 31 === oU ? 32 + UU.readBits(6) : oU
+       },
+       MU = UU => {
+         const oU = UU.readBits(4);
+         return 15 === oU ? {
+           frequencyIndex: oU,
+           sampleRate: UU.readBits(24)
+         } : {
+           frequencyIndex: oU,
+           sampleRate: oU < RU.length ? RU[oU] : null
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L475-L493` → after: `L260-L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L260-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/259.js#L260-L297) · [Before (L475-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/259.js#L475-L493)

```diff
-         let VV, kV;
-         ZV(jV) && (0, pV.tb)(jV) ? (VV = PV.keyBindingText(String(jV.action)), kV = bV(jV.style)) : ZV(jV) && "str" in jV ? (VV = jV.str, kV = bV(jV.style)) : VV = jV;
-         const TV = cV(null === (IV = kV) || void 0 === IV ? void 0 : IV.fontSize, XV),
-           wV = null !== (gV = (0, pV.Yb)(kV)) && void 0 !== gV ? gV : tV;
-         if (ZV(VV) && "string" === typeof VV.translationKey) {
-           const XV = PV.translate(VV.translationKey, VV.params);
-           if (XV.some((VV => "string" !== typeof VV))) {
-             for (const VV of XV) fV.push("string" === typeof VV ? {
-               kind: "text",
-               text: VV,
-               size: TV,
-               colour: wV
-             } : {
-               kind: "icon",
-               icon: VV.icon,
-               size: TV
- ... (3 more removed lines; see GitHub link above)
+       },
+       ZU = UU => {
+         const oU = 5 === UU.objectType || 29 === UU.objectType,
+           yU = 29 === UU.objectType,
+           RU = oU ? UU.outputSampleRate / 2 : UU.outputSampleRate,
+           VU = yU ? 1 : UU.outputNumberOfChannels,
+           kU = DU.indexOf(VU);
+         if (-1 === kU) throw new TypeError(`Unsupported number of channels: ${UU.outputNumberOfChannels}`);
+         let MU = 16;
+         UU.objectType >= 32 && (MU += 6), 15 === hU(RU) && (MU += 24), oU && (MU += 9, 15 === hU(UU.outputSampleRate) && (MU += 24));
+         const ZU = Math.ceil(MU / 8),
+           PU = new Uint8Array(ZU),
+           pU = new qU.b(PU);
+         return nU(pU, UU.objectType), TU(pU, RU), pU.writeBits(4, kU), oU && (TU(pU, UU.outputSampleRate), nU(pU, 2)), pU.writeBits(3, 0), PU
+       },
+       nU = (UU, oU) => {
+ ... (22 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L495-L500` → after: `L299-L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L299-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/259.js#L299-L301) · [Before (L495-L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/259.js#L495-L500)

```diff
-         fV.push({
-           kind: "text",
-           text: LV(VV, PV),
-           size: TV,
-           colour: wV
-         })
+       },
+       pU = (UU, oU) => {
+         UU.pos = 30, UU.writeBits(13, oU)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L502-L541` → after: `L303-L310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L303-L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/259.js#L303-L310) · [Before (L502-L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/259.js#L502-L541)

```diff
-       return fV
-     }
- 
-     function wV(VV) {
-       return void 0 !== VV && "rank" !== VV.kind
-     }
- 
-     function nV(VV, XV) {
-       const PV = wV(VV),
-         tV = wV(XV);
-       return void 0 === VV && !tV || !PV && void 0 === XV ? 0 : PV !== tV ? .5 * SV.HORIZONTAL_PADDING : 0
-     }
- 
-     function eV(VV) {
-       return "rank" === VV.kind ? SV.DEFAULT_FONT_SIZE : VV.size
-     }
- ... (24 more removed lines; see GitHub link above)
+   },
+   42974: (UU, oU, yU) => {
+     yU.d(oU, {
+       b: () => qU
+     });
+     class qU {
+       constructor(UU) {
+         this.bytes = UU, this.pos = 0
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L543-L546` → after: `L312-L313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L312-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/259.js#L312-L313) · [Before (L543-L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/259.js#L543-L546)

```diff
-       return {
-         width: fV,
-         height: tV + SV.VERTICAL_PADDING,
-         sizes: pV
+       seekToByte(UU) {
+         this.pos = 8 * UU
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L548-L554` → after: `L315-L320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L315-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/259.js#L315-L320) · [Before (L548-L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/259.js#L548-L554)

```diff
-     }
- 
-     function UV(VV, XV, PV, tV, pV, fV, IV) {
-       XV += nV(void 0, VV[0]);
-       for (let SV = 0; SV < VV.length; SV++) {
-         const gV = CV(VV[SV], XV, PV, tV, pV, fV, IV);
-         XV += 0 === gV ? 0 : gV + nV(VV[SV], VV[SV + 1])
+       readBit() {
+         const UU = Math.floor(this.pos / 8),
+           oU = this.bytes[UU] ?? 0,
+           yU = 7 - (7 & this.pos),
+           qU = (oU & 1 << yU) >> yU;
+         return this.pos++, qU
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L556-L612` → after: `L322-L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L322-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/259.js#L322-L334) · [Before (L556-L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/259.js#L556-L612)

```diff
-     }
- 
-     function CV(VV, XV, PV, pV, ZV, cV, bV, kV) {
-       var LV;
-       if ("icon" === VV.kind) {
-         const tV = (0, IV.f)(VV.icon);
-         var TV;
-         if (tV) return function(VV, XV, PV, tV, pV, fV) {
-           const IV = tV / Math.max(VV.width, VV.height);
-           EV(fV, new Path2D(VV.path), XV + (tV - VV.width * IV) / 2, PV + (tV - VV.height * IV) / 2, IV, pV, "black")
-         }(tV, XV, PV + SV.VERTICAL_PADDING / 2, VV.size, null !== (TV = VV.colour) && void 0 !== TV ? TV : "white", ZV), VV.size;
-         const pV = cV.iconImage(VV.icon);
-         return pV && bV.push({
-           image: pV,
-           x: XV,
-           y: PV + SV.VERTICAL_PADDING / 2,
- ... (41 more removed lines; see GitHub link above)
+       readBits(UU) {
+         if (1 === UU) return this.readBit();
+         let oU = 0;
+         for (let yU = 0; yU < UU; yU++) oU <<= 1, oU |= this.readBit();
+         return oU
+       }
+       writeBits(UU, oU) {
+         const yU = this.pos + UU;
+         for (let qU = this.pos; qU < yU; qU++) {
+           const UU = Math.floor(qU / 8);
+           let RU = this.bytes[UU];
+           const DU = 7 - (7 & qU);
+           RU &= ~(1 << DU), RU |= (oU & 1 << yU - qU - 1) >> yU - qU - 1 << DU, this.bytes[UU] = RU
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L614-L625` → after: `L336-L359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L336-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/259.js#L336-L359) · [Before (L614-L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/259.js#L614-L625)

```diff
-         of VV) XV.imageSmoothingEnabled = !1, XV.drawImage(PV, tV, pV, fV, fV)
-     }
- 
-     function EV(VV, XV, PV, tV, pV, fV, IV) {
-       const gV = SV.TEXT_SHADOW_WIDTH;
-       for (const SV of [-1, 1])
-         for (const fV of [-1, 1]) OV(VV, XV, PV + gV * SV, tV + gV * fV, pV, IV);
-       OV(VV, XV, PV, tV, pV, fV)
-     }
- 
-     function OV(VV, XV, PV, tV, pV, fV) {
-       VV.save(), VV.translate(PV, tV), VV.scale(pV, pV), VV.fillStyle = fV, VV.fill(XV), VV.restore()
+         this.pos = yU
+       }
+       copyBits(UU, oU) {
+         let yU = 0;
+         for (; yU < UU - 7; yU += 8) this.writeBits(8, oU.readBits(8));
+         const qU = UU - yU;
+         qU > 0 && this.writeBits(qU, oU.readBits(qU))
+       }
+       readAlignedByte() {
+         if (this.pos % 8 !== 0) throw new Error("Bitstream is not byte-aligned.");
+         const UU = this.pos / 8,
+           oU = this.bytes[UU] ?? 0;
+         return this.pos += 8, oU
+       }
+       skipBits(UU) {
+         this.pos += UU
+ ... (8 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L628` → after: `L362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/259.js#L362) · [Before (L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/259.js#L628)

```diff
-   38888: (VV, XV, PV) => {
+   42981: (UU, oU, yU) => {
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L633-L638` → after: `L368-L392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L368-L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/259.js#L368-L392) · [Before (L633-L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/259.js#L633-L638)

```diff
-       l: () => HV,
-       o: () => mV,
-       p: () => VX,
-       s: () => ZX,
-       v: () => xV,
-       w: () => MV
+       m: () => ZU,
+       n: () => jU,
+       q: () => po,
+       u: () => wU,
+       x: () => KU,
+       z: () => cU,
+       B: () => lU,
+       D: () => vU,
+       E: () => EU,
+       K: () => BU,
+       G: () => FU,
+       O: () => GU,
+       P: () => pU,
+       R: () => JU,
+       S: () => LU,
+       W: () => hU,
+ ... (9 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L640-L665` → after: `L394-L422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L394-L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/259.js#L394-L422) · [Before (L640-L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/259.js#L640-L665)

```diff
-     var tV = PV(5781),
-       pV = PV(5803),
-       fV = PV(36454),
-       IV = PV(5095),
-       SV = PV(5088),
-       gV = PV(1616),
-       jV = PV(38789),
-       ZV = PV(112),
-       cV = PV(1422),
-       bV = PV(38824),
-       kV = PV(38892),
-       LV = PV(411),
-       TV = PV(38898);
-     const wV = "Jetbrains Mono",
-       nV = "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2190-2193,U+2212,U+2215,U+2248,U+26A1,U+2713,U+FEFF,U+FFFD",
-       eV = "U+0100-0130,U+0132-0151,U+0154-017F,U+018F-0190,U+0192,U+019B,U+01A0-01A1,U+01AF-01B0,U+01CD-01CE,U+01D0,U+01D2,U+01D4,U+01D6,U+01D8,U+01DA,U+01DC,U+01E6-01E7,U+01EA-01EB,U+01F4-01F5,U+01FC-01FF,U+0218-021B,U+0232-0233,U+0237,U+0259,U+02B9-02BA,U+02C7,U+02C9,U+02D8-02 … [truncated]
- ... (10 more removed lines; see GitHub link above)
+     var qU = yU(42977),
+       RU = yU(42948),
+       DU = yU(42990);
+     const VU = [48e3, 44100, 32e3],
+       kU = [24e3, 22050, 16e3];
+     var MU, ZU, nU = yU(42974),
+       TU = yU(42994);
+     ! function(UU) {
+       UU[UU.NON_IDR_SLICE = 1] = "NON_IDR_SLICE", UU[UU.SLICE_DPA = 2] = "SLICE_DPA", UU[UU.SLICE_DPB = 3] = "SLICE_DPB", UU[UU.SLICE_DPC = 4] = "SLICE_DPC", UU[UU.IDR = 5] = "IDR", UU[UU.SEI = 6] = "SEI", UU[UU.SPS = 7] = "SPS", UU[UU.PPS = 8] = "PPS", UU[UU.AUD = 9] = "AUD", UU … [truncated]
+     }(MU || (MU = {})),
+     function(UU) {
+       UU[UU.RASL_N = 8] = "RASL_N", UU[UU.RASL_R = 9] = "RASL_R", UU[UU.BLA_W_LP = 16] = "BLA_W_LP", UU[UU.RSV_IRAP_VCL23 = 23] = "RSV_IRAP_VCL23", UU[UU.VPS_NUT = 32] = "VPS_NUT", UU[UU.SPS_NUT = 33] = "SPS_NUT", UU[UU.PPS_NUT = 34] = "PPS_NUT", UU[UU.AUD_NUT = 35] = "AUD_NUT",  … [truncated]
+     }(ZU || (ZU = {}));
+     const hU = function*(UU) {
+         let oU = 0,
+           yU = -1;
+ ... (13 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L667-L755` → after: `L424-L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L424-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/259.js#L424-L432) · [Before (L667-L755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/259.js#L667-L755)

```diff
-       UV = new RegExp(`[${YV.rest.map((VV=>{let[XV,PV]=VV;return`\\u{${XV.toString(16)}}-\\u{${PV.toString(16)}}`})).join("")}]`, "u");
- 
-     function CV(VV) {
-       return XV => {
-         console.warn(`[bloxd-wasm-client] the text font's ${VV} file did not load`, XV)
-       }
-     }
-     const lV = ["latin", "rest"];
-     const EV = new Set,
-       OV = new Set;
-     let FV = !1;
-     var KV = PV(38913),
-       rV = PV(9879),
-       WV = PV(9311),
-       dV = PV(9454),
-       aV = PV(9586),
- ... (73 more removed lines; see GitHub link above)
+       PU = function*(UU, oU) {
+         let yU = 0;
+         const qU = new DataView(UU.buffer, UU.byteOffset, UU.byteLength);
+         for (; yU + oU <= UU.length;) {
+           let UU;
+           1 === oU ? UU = qU.getUint8(yU) : 2 === oU ? UU = qU.getUint16(yU, !1) : 3 === oU ? UU = (0, RU.Fb)(qU, yU, !1) : ((0, RU.S)(4 === oU), UU = qU.getUint32(yU, !1)), yU += oU, yield {
+             offset: yU,
+             length: UU
+           }, yU += UU
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L757-L814` → after: `L434-L4417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L434-L4417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/259.js#L434-L4417) · [Before (L757-L814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/259.js#L757-L814)

```diff
-         return this.latin
-       }
-       land(VV) {
-         this.landed.add(VV), this.loaded(VV)
-       }
-       drawsWithout(VV, XV) {
-         return !this.landed.has(VV) && ("latin" === VV || UV.test(XV) || XV.includes("\\u"))
-       }
-       loadRest() {
-         var VV;
-         this.restWanted || (this.restWanted = !0, null === (VV = this.rest) || void 0 === VV || VV.load())
-       }
-       async untilLoadedFor(VV) {
-         await this.load(), this.loadFor(VV), await document.fonts.load(`16px '${wV}'`, VV).catch((XV => {
-           console.warn("[bloxd-wasm-client] the text font did not load for", VV, XV)
-         }))
- ... (42 more removed lines; see GitHub link above)
+       },
+       pU = UU => 31 & UU,
+       mU = UU => {
+         const oU = [],
+           yU = UU.length;
+         for (let qU = 0; qU < yU; qU++) qU + 2 < yU && 0 === UU[qU] && 0 === UU[qU + 1] && 3 === UU[qU + 2] ? (oU.push(0, 0), qU += 2) : oU.push(UU[qU]);
+         return new Uint8Array(oU)
+       },
+       CU = new Uint8Array([0, 0, 0, 1]),
+       wU = UU => {
+         const oU = UU.reduce(((UU, oU) => UU + CU.byteLength + oU.byteLength), 0),
+           yU = new Uint8Array(oU);
+         let qU = 0;
+         for (const RU of UU) yU.set(CU, qU), qU += CU.byteLength, yU.set(RU, qU), qU += RU.byteLength;
+         return yU
+       },
+ ... (3968 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L816-L821` → after: `L4419-L4985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR4419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L4419-L4985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/259.js#L4419-L4985) · [Before (L816-L821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/259.js#L816-L821)

```diff
-       return PX.set(pV, IV), XV().then((async VV => {
-         if (null === VV) return null;
-         const XV = new Image;
-         XV.crossOrigin = "anonymous", XV.src = VV, await XV.decode();
-         const tV = await createImageBitmap(XV);
-         if (!PV) return tV;
+     class Cy extends pU {
+       constructor(UU, oU) {
+         super(UU), this.writer = null, this.boxWriter = null, this.initWriter = null, this.initBoxWriter = null, this.auxTarget = new ny.c, this.auxWriter = new Zy.d(this.auxTarget, !1), this.auxBoxWriter = new FU(this.auxWriter), this.mdat = null, this.ftypSize = null, this.trac … [truncated]
+           ...oU._options
+         }, this.isQuickTime = oU instanceof gy, this.isCmaf = oU instanceof ty, this.minimumFragmentDuration = this.formatOptions.minimumFragmentDuration ?? (oU instanceof ty ? 1 / 0 : 1), this.auxWriter.start()
+       }
+       async start() {
+         const UU = await this.mutex.acquire();
+         if (this.isCmaf ? (this.fastStart = "fragmented", this.isFragmented = !0) : (this.writer = await this.output._getRootWriter((UU => void 0 !== this.formatOptions.fastStart ? "fragmented" === this.formatOptions.fastStart : UU instanceof ny.c)), this.boxWriter = new FU(this. … [truncated]
+           if (!this.output._hasInitTarget()) throw new Error("CMAF outputs require the initTarget field in OutputOptions to be set; the init segment will be written to it.");
+           const UU = await this.output._getInitTarget(),
+             oU = new Zy.d(UU, !0);
+           oU.start(), this.initWriter = oU, this.initBoxWriter = new FU(oU)
+         }
+         const oU = this.output.tracks.some((UU => UU.isVideoTrack() && "avc" === UU.source._codec));
+         {
+ ... (551 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L823-L830` → after: `L4987-L4988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR4987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L4987-L4988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/259.js#L4987-L4988) · [Before (L823-L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/259.js#L823-L830)

```diff
-           return function(VV, XV) {
-             let [PV, tV, pV] = XV;
-             const fV = (0, jV.d)(VV.width, VV.height),
-               {
-                 canvas: IV
-               } = fV;
-             return fV.drawImage(VV, 0, 0), fV.globalCompositeOperation = "multiply", fV.fillStyle = `rgb(${PV}, ${tV}, ${pV})`, fV.fillRect(0, 0, IV.width, IV.height), fV.globalCompositeOperation = "destination-in", fV.drawImage(VV, 0, 0), IV
-           }(tV, PV)
+           for (const UU of this.trackDatas) "subtitle" === UU.type && "webvtt" === UU.track.source._codec && await this.processWebVTTCues(UU, 1 / 0), this.processTimestamps(UU);
+           await this.interleaveSamples(!0), await this.finalizeFragment()
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L832-L850` → after: `L4990-L6611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR4990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L4990-L6611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/259.js#L4990-L6611) · [Before (L832-L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/259.js#L832-L850)

```diff
-           tV.close()
-         }
-       })).then((VV => {
-         PX.get(pV) === IV && tX.delete(pV), VV !== IV.image && (IV.image = VV, xV(!1))
-       }), (XV => {
-         console.warn(`[bloxd-wasm-client] text icon ${VV} did not load`, XV), PX.get(pV) === IV && (PX.delete(pV), tX.delete(pV), null !== IV.image && xV(!1))
-       })), IV.image
-     }(0, kV.c)((() => {
-       tX.clear();
-       for (const [VV, {
-           image: XV
-         }] of PX) null !== XV && tX.set(VV, XV);
-       PX.clear(), xV(!1)
-     }));
-     const fX = new Set(tV.b),
-       IX = new Set(["CubeBlock", "SlabBlock", "StairsBlock"]);
- ... (3 more removed lines; see GitHub link above)
+           UU()
+         }
+       }
+       async finalize() {
+         const UU = await this.mutex.acquire();
+         this.allTracksKnown.resolve(), this.ensureOneEnabledTrack(), this.mdat || "reserve" !== this.fastStart || await this.createFastStartReserveMdat();
+         for (const yU of this.trackDatas) yU.closed = !0, "subtitle" === yU.type && "webvtt" === yU.track.source._codec && await this.processWebVTTCues(yU, 1 / 0), this.processTimestamps(yU);
+         if (this.isFragmented) await this.interleaveSamples(!0), await this.finalizeFragment(!1);
+         else
+           for (const yU of this.trackDatas) {
+             await this.finalizeCurrentChunk(yU);
+             const UU = my(yU);
+             if (UU > 0) {
+               let oU = 0;
+               for (const UU of yU.samples) oU += UU.size;
+               yU.avgBitrate = Math.round(8 * oU / UU)
+ ... (1606 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L852-L857` → after: `L6613-L6693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR6613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L6613-L6693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/259.js#L6613-L6693) · [Before (L852-L857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/259.js#L852-L857)

```diff
- 
-     function gX(VV) {
-       return fX.has(VV) ? pX(`icon:${VV}`, (async () => {
-         var XV, PV;
-         return null !== (XV = null === (PV = (0, kV.i)()) || void 0 === PV ? void 0 : PV.textureUrl(VV)) && void 0 !== XV ? XV : (await (0, KV.c)()).ingameIconUrl(VV)
-       })) : null
+   },
+   43027: (UU, oU, yU) => {
+     yU.d(oU, {
+       b: () => DU,
+       d: () => RU
+     });
+     var qU = yU(42948);
+     const RU = new Uint8Array(0);
+     class DU {
+       constructor(UU, oU, yU, qU) {
+         let DU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
+           VU = arguments.length > 5 ? arguments[5] : void 0,
+           kU = arguments.length > 6 ? arguments[6] : void 0;
+         if (this.data = UU, this.type = oU, this.timestamp = yU, this.duration = qU, this.sequenceNumber = DU, UU === RU && void 0 === VU) throw new Error("Internal error: byteLength must be explicitly provided when constructing metadata-only packets.");
+         if (void 0 === VU && (VU = UU.byteLength), !(UU instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
+         if ("key" !== oU && "delta" !== oU) throw new TypeError('type must be either "key" or "delta".');
+ ... (65 more added lines; see GitHub link above)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L859-L862` → after: `L6695-L7493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR6695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L6695-L7493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/259.js#L6695-L7493) · [Before (L859-L862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/259.js#L859-L862)

```diff
-     let jX = "unasked";
-     const ZX = {
-       get canSeeRealPlayerNames() {
-         return ZV.featureFlags.canSeeRealPlayerNames
+   },
+   43037: (UU, oU, yU) => {
+     yU.d(oU, {
+       e: () => HU,
+       i: () => PU,
+       l: () => LU,
+       n: () => tU,
+       r: () => lU
+     });
+     var qU = yU(42948),
+       RU = yU(42990),
+       DU = function(UU, oU, yU) {
+         if (null !== oU && void 0 !== oU) {
+           if ("object" !== typeof oU && "function" !== typeof oU) throw new TypeError("Object expected.");
+           var qU, RU;
+           if (yU) {
+ ... (783 more added lines; see GitHub link above)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L864-L865` → after: `L7495-L7510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR7495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L7495-L7510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/259.js#L7495-L7510) · [Before (L864-L865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/259.js#L864-L865)

```diff
-       get canSeePlayerWrittenText() {
-         return ZV.featureFlags.canSeePlayerWrittenText
+       OU = (UU, oU) => {
+         const yU = {
+             left: 0,
+             top: 0,
+             width: UU.codedWidth,
+             height: UU.codedHeight
+           },
+           qU = oU.rect,
+           RU = JU(yU, qU, UU.codedWidth, UU.codedHeight, UU.format),
+           DU = oU.layout;
+         let VU;
+         if (oU.format && oU.format !== UU.format) {
+           if (!["RGBA", "RGBX", "BGRA", "BGRX"].includes(oU.format)) throw new Error("NotSupportedError: Invalid destination format.");
+           VU = oU.format
+         } else VU = UU.format;
+         return YU(RU, VU, DU)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L867` → after: `L7512-L7522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR7512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L7512-L7522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/259.js#L7512-L7522) · [Before (L867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/259.js#L867)

```diff
-       get localPlayerDbId() {
+       JU = (UU, oU, yU, qU, RU) => {
+         const DU = {
+           ...UU
+         };
+         if (void 0 !== oU) {
+           if (0 === oU.width || 0 === oU.height) throw new TypeError("visibleRect dimensions cannot be zero.");
+           if ((oU.x || 0) + (oU.width || 0) > yU) throw new TypeError("visibleRect exceeds codedWidth.");
+           if ((oU.y || 0) + (oU.height || 0) > qU) throw new TypeError("visibleRect exceeds codedHeight.");
+           DU.x = oU.x || 0, DU.y = oU.y || 0, DU.width = oU.width || 0, DU.height = oU.height || 0
+         }
+         if (!GU(RU, DU)) throw new TypeError("visibleRect alignment is invalid for the format.");
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L870-L915` → after: `L7525-L8302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR7525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L7525-L8302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/259.js#L7525-L8302) · [Before (L870-L915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/259.js#L870-L915)

```diff
-       shownPlayerName: VV => (0, cV.g)(VV, GV.hiddenNames),
-       translate: (VV, XV) => {
-         const PV = "object" === typeof XV && null !== XV ? XV : void 0;
-         return GV.translate(VV, (0, cV.k)(PV, GV.hiddenNames))
-       },
-       keyBindingText: VV => GV.keyBindingText(VV),
-       socialBadge: VV => GV.socialBadge(VV, GV.hiddenNames),
-       iconImage: function(VV) {
-         if (fX.has(VV)) return gX(VV);
-         if ("unasked" === jX && (jX = "loading", (0, SV.g)().then((() => {
-             jX = "in", xV(!1)
-           }), (VV => {
-             jX = "failed", console.warn("[bloxd-wasm-client] the item sprite table did not load, so text item icons stay blank", VV)
-           }))), "in" !== jX) return null;
-         const XV = (0, IV.d)(VV),
-           PV = void 0 === XV ? void 0 : (0, fV.itemTypeNameOf)(XV);
- ... (30 more removed lines; see GitHub link above)
+       GU = (UU, oU) => {
+         if (null === UU) return !0;
+         const yU = aU(UU);
+         for (let qU = 0; qU < yU.length; qU++) {
+           const UU = yU[qU],
+             RU = UU.widthDivisor,
+             DU = UU.heightDivisor;
+           if ((oU.x || 0) % RU !== 0) return !1;
+           if ((oU.y || 0) % DU !== 0) return !1
+         }
+         return !0
+       },
+       YU = (UU, oU, yU) => {
+         const qU = aU(oU),
+           RU = qU.length;
+         if (void 0 !== yU && yU.length !== RU) throw new TypeError(`Layout must have ${RU} planes.`);
+ ... (762 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/260.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/260.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dc)

#### 1. `bundles/preprod.bloxd.io/chunks/js/260.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dcR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dc) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/260.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/260.js#L4-L7)

```diff
-   42764: (VV, XV, PV) => {
-     PV.d(XV, {
-       c: () => tV,
-       f: () => pV
+   44549: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       default: () => DU
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/260.js` (Changed code · before: `L9-L260` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dcR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dc) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/260.js#L8-L9) · [Before (L9-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/260.js#L9-L260)

```diff
-     const tV = "The world isn't loaded, so no blocks can be seen.",
-       pV = "The world isn't loaded, so nothing in it can be seen."
-   },
-   42053: (VV, XV, PV) => {
-     function tV(VV) {
-       return !(!VV.lobbyLeaderboardInfo && !VV.lobbyManage)
-     }
-     PV.d(XV, {
-       d: () => tV
-     })
-   },
-   39674: (VV, XV, PV) => {
-     PV.d(XV, {
-       e: () => pV,
-       f: () => tV
-     });
- ... (236 more removed lines; see GitHub link above)
+     var qU = yU(38577),
+       RU = yU.n(qU);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/260.js` (Changed code · before: `L263-L264` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dcR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dc) · [After (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/260.js#L12) · [Before (L263-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/260.js#L263-L264)

```diff
-       var VV, XV;
-       return null !== (VV = null === (XV = (0, tV.g)()) || void 0 === XV ? void 0 : XV.itemBridgeSources) && void 0 !== VV ? VV : fV.c
+       return RU()('/*! For license information please see replayMoments.worker.66662c32.worker.js.LICENSE.txt */\n(()=>{var UU={6:(UU,oU,yU)=>{var qU=yU(15),RU=yU(32);UU.exports={Protocol:qU.Service,assemble:qU.assembleProtocol},RU.copyOwnProperties(qU,UU.exports)},15:(UU,oU,yU)= … [truncated]
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/260.js` (Changed code · before: `L563-L730` → after: `L15-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dcR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dc) · [After (L15-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/260.js#L15-L19) · [Before (L563-L730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/260.js#L563-L730)

```diff
-   43899: (VV, XV, PV) => {
-     PV.d(XV, {
-       d: () => OV,
-       g: () => EV,
-       i: () => FV,
-       m: () => lV,
-       n: () => UV
-     });
-     var tV = PV(42199),
-       pV = PV(1379),
-       fV = PV(2323),
-       IV = PV(2334),
-       SV = PV(5095),
-       gV = PV(39680),
-       jV = PV(1559),
-       ZV = PV(39051),
- ... (152 more removed lines; see GitHub link above)
+   38577: UU => {
+     UU.exports = function(UU, oU, yU, qU) {
+       var RU = self || window;
+       try {
+         try {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/260.js` (Changed code · before: `L732-L739` → after: `L21-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dcR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dc) · [After (L21-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/260.js#L21-L31) · [Before (L732-L739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/260.js#L732-L739)

```diff
-           let {
-             pos: PV,
-             fS: tV
-           } = VV;
-           null === (XV = (0, ZV.g)()) || void 0 === XV || XV.send(kV.e.OpenIronChest, (0, kV.N)({
-             Rt: PV,
-             fS: tV
-           }))
+           try {
+             DU = new RU.Blob([UU])
+           } catch (ZU) {
+             (DU = new(RU.BlobBuilder || RU.WebKitBlobBuilder || RU.MozBlobBuilder || RU.MSBlobBuilder)).append(UU), DU = DU.getBlob()
+           }
+           var VU = RU.URL || RU.webkitURL,
+             kU = VU.createObjectURL(DU),
+             MU = new RU[oU](kU, yU);
+           return VU.revokeObjectURL(kU), MU
+         } catch (ZU) {
+           return new RU[oU]("data:application/javascript,".concat(encodeURIComponent(UU)), yU)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/260.js` (Changed code · before: `L817` → after: `L34-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dcR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dc) · [After (L34-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/260.js#L34-L35) · [Before (L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/260.js#L817)

```diff
-         console.error("[bloxd-wasm-client] the game chunk's listener failed", PV)
+         if (!qU) throw Error("Inline worker is not supported");
+         return new RU[oU](qU, yU)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/261.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/261.js` (68 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa)

#### 1. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L4-L9` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/261.js#L4-L7) · [Before (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/261.js#L4-L9)

```diff
-   55393: (VV, XV, PV) => {
-     PV.d(XV, {
-       d: () => wV,
-       f: () => SV,
-       i: () => IV,
-       m: () => jV
+   55957: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       loadGlbAsset: () => Go,
+       loadGlbTree: () => Jo
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L11-L13` → after: `L9-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/261.js#L9-L11) · [Before (L11-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/261.js#L11-L13)

```diff
-     var tV = PV(40082),
-       pV = PV(41701),
-       fV = PV(41695);
+     var qU = yU(40832),
+       RU = yU(142),
+       DU = yU(1456);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L15-L33` → after: `L13-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L13-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/261.js#L13-L14) · [Before (L15-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/261.js#L15-L33)

```diff
-     function IV(VV, XV, PV, tV) {
-       const pV = fV.t;
-       XV.fill(0), VV.gravity.toArray(XV, pV.gravity), VV.colorDead.toArray(XV, pV.colorDead), PV[pV.ramp] = VV.useRampGradients ? 1 : 0;
-       const IV = VV.getColorGradients(),
-         SV = bV(VV, IV, "colour", tV);
-       PV[pV.colorCount] = SV;
-       for (let fV = 0; fV < SV; fV++) {
-         var gV;
-         const VV = IV[kV(IV, fV)];
-         XV[pV.colorPositions + fV] = VV.gradient, VV.color1.toArray(XV, pV.color1 + 4 * fV), (null !== (gV = VV.color2) && void 0 !== gV ? gV : VV.color1).toArray(XV, pV.color2 + 4 * fV)
-       }
-       const jV = VV.getVelocityGradients(),
-         ZV = bV(VV, jV, "sw", tV);
-       PV[pV.velocityCount] = ZV;
-       for (let fV = 0; fV < ZV; fV++) eV(XV, pV.sw + 4 * fV, jV[kV(jV, fV)]);
-       const cV = VV.useRampGradients ? VV.getColorRemapGradients() : null,
- ... (3 more removed lines; see GitHub link above)
+     function VU(UU) {
+       return (0, RU.isDiscordClient)() ? `https://${DU.b.discordDomain}/${UU.href}` : UU.href
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L37-L49` → after: `L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/261.js#L25) · [Before (L37-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/261.js#L37-L49)

```diff
-       return {
-         key: [],
-         texels: new Uint8Array(4 * fV.i)
-       }
-     }
-     const gV = [];
- 
-     function jV(VV, XV) {
-       return ZV(VV, gV), !nV(gV, XV.key) && (XV.key.length = 0, XV.key.push(...gV), XV.key.length > 0 && function(VV, XV) {
-         for (let PV = 0; PV < fV.i; PV++) pV.l.GetCurrentGradient(PV / fV.i, VV, ((VV, XV, PV) => {
-           tV.Color3.LerpToRef(VV.color, XV.color, PV, cV)
-         })), XV[4 * PV] = 255 * cV.r, XV[4 * PV + 1] = 255 * cV.g, XV[4 * PV + 2] = 255 * cV.b, XV[4 * PV + 3] = 255
-       }(VV.getRampGradients(), XV.texels), !0)
+       return nU()('(()=>{class UU extends Error{}function oU(oU,yU){const qU=oU._malloc(yU);if(0===qU)throw new UU(`Draco: the decoder\'s heap refused ${yU} bytes`);return qU}function yU(yU,qU,RU,DU){let VU=null,kU=null,MU=null;try{VU=new yU.Decoder,kU=new yU.DecoderBuffer,kU.Ini … [truncated]
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L52-L58` → after: `L44-L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L44-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/261.js#L44-L72) · [Before (L52-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/261.js#L52-L58)

```diff
-     function ZV(VV, XV) {
-       XV.length = 0;
-       const PV = VV.useRampGradients ? VV.getRampGradients() : null;
-       if (null !== PV && void 0 !== PV && PV.length) {
-         XV.push(PV.length);
-         for (const VV of PV) XV.push(VV.gradient, VV.color.r, VV.color.g, VV.color.b)
-       }
+     function aU() {
+       if (!wU) return Promise.reject(new Error("Draco: configureDracoPool was not called"));
+       const {
+         scriptUrl: UU,
+         wasmBinaryUrl: oU
+       } = wU;
+       return KU ??= (0, MU.P)(oU), KU.catch((() => {
+         KU = null
+       })), sU.workersStarted++, Promise.all([KU, (0, pU.p)()]).then((oU => {
+         let [yU] = oU;
+         return new Promise(((oU, qU) => {
+           const RU = new TU;
+           RU.onerror = UU => {
+             RU.onmessage = null, RU.onerror = null, RU.terminate(), qU(new Error("Draco: the decode worker failed to start" + (UU.message ? `: ${UU.message}` : " (its script did not load)")))
+           }, RU.onmessage = UU => {
+             let {
+ ... (13 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L62-L63` → after: `L75-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L75-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/261.js#L75-L78) · [Before (L62-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/261.js#L62-L63)

```diff
-     function bV(VV, XV, PV, tV) {
-       return XV ? XV.length > fV.c ? (tV(`particleStops:${PV}`, `GPU particles use the first 2 and last ${fV.c-2} of more than ${fV.c} ${PV} gradient stops (${VV.name})`), fV.c) : XV.length : 0
+     function OU(UU) {
+       const oU = FU.indexOf(UU); - 1 !== oU && FU.splice(oU, 1);
+       const yU = eU.shift();
+       yU && GU(yU)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L67` → after: `L82-L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L82-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/261.js#L82-L117) · [Before (L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/261.js#L67)

```diff
-       return XV < 2 || VV.length <= fV.c ? XV : VV.length - fV.c + XV
+       UU.busy = !0, UU.releaseTimer && (clearTimeout(UU.releaseTimer), UU.releaseTimer = null);
+       UU.worker.then((yU => {
+         const qU = lU++;
+         yU.onmessage = RU => {
+           let {
+             data: DU
+           } = RU;
+           if (("decoded" === DU.id || "decodeError" === DU.id) && DU.seq === qU) {
+             if (yU.onmessage = null, yU.onerror = null, "decoded" === DU.id) return sU.decodes++, oU.resolve({
+               indices: DU.indices,
+               attributes: DU.attributes,
+               totalVertices: DU.totalVertices
+             }), void(() => {
+               const oU = eU.shift();
+               oU ? JU(UU, oU) : (UU.busy = !1, UU.releaseTimer = setTimeout((() => {
+                 const oU = FU.indexOf(UU); - 1 !== oU && FU.splice(oU, 1), UU.worker.then((UU => {
+ ... (20 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L72-L73` → after: `L120-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L120-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/261.js#L120-L136) · [Before (L72-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/261.js#L72-L73)

```diff
-     function wV(VV, XV, PV) {
-       return IV(VV, LV, TV, PV), XV && nV(TV, XV) ? null : TV.slice()
+     function GU(UU) {
+       const oU = FU.find((UU => !UU.busy));
+       if (oU) JU(oU, UU);
+       else {
+         if (rU ??= (0, PU.f)() ? 1 : function(UU, oU) {
+             const yU = UU ? Math.max(1, Math.min(Math.floor(.5 * UU), 4)) : 1;
+             return oU ? Math.min(yU, mU) : yU
+           }("object" === typeof navigator ? navigator.hardwareConcurrency : void 0, (0, hU.isMobile)()), FU.length < rU) {
+           const oU = {
+             worker: aU(),
+             busy: !0,
+             releaseTimer: null
+           };
+           return FU.push(oU), sU.mostWorkers = Math.max(sU.mostWorkers, FU.length), void JU(oU, UU)
+         }
+         eU.push(UU)
+ ... (1 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L76-L80` → after: `L139-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L139-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/261.js#L139-L148) · [Before (L76-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/261.js#L76-L80)

```diff
-     function nV(VV, XV) {
-       if (VV.length !== XV.length) return !1;
-       for (let PV = 0; PV < VV.length; PV++)
-         if (VV[PV] !== XV[PV]) return !1;
-       return !0
+     function YU(UU, oU, yU) {
+       return new Promise(((qU, RU) => {
+         GU({
+           data: new Int8Array(UU.buffer, UU.byteOffset, UU.byteLength).slice(),
+           attributeIds: oU,
+           expected: yU,
+           resolve: qU,
+           reject: RU
+         })
+       }))
```
