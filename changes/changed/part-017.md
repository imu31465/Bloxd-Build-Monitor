# Changed — Bundle Modifications Report (Part 017 / 090)

- **Updated at**: `2026-12-04T01:06 JST`
- **Part**: `17 / 90` (**310** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 016](part-016.md) · [Part 018 →](part-018.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/241.js` (rnibpp.06cc369f → gn1nl.b9ab5dee · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/241.js` (53 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774)

#### 14. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L5285-L5691` → after: `L281-L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L281-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/241.js#L281-L324) · [Before (L5285-L5691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/241.js#L5285-L5691)

```diff
-         return "residential" === oU.kind ? [{
-           name: oU.name,
-           x: yU,
-           z: qU
-         }] : []
-       })),
-       WR = [...TR.eastWest, ...TR.northSouth],
-       cR = {
-         "--greenville-sewers-fog": 32 / (2 * Cq) * 100 + "%"
-       },
-       iR = {
-         "--greenville-map-tile": 2 / gR * 100 + "cqw"
-       };
- 
-     function fR(UU, oU) {
-       return {
- ... (391 more removed lines; see GitHub link above)
+         const NU = 0 === gU ? null !== (tU = null === (aU = this.noGain) || void 0 === aU ? void 0 : aU.backoffMs) && void 0 !== tU ? tU : 0 : this.downBackoffMs[gU],
+           dU = 0 === NU ? SU : nU ? NU : Math.min(2 * NU, ZU),
+           AU = Math.max(pU, uU);
+         this.downBackoffMs[gU] = dU, this.downUntilMs[gU] = FU + dU, this.noGainFps[gU] = AU, 0 === gU && (this.noGain = {
+           untilMs: FU + dU,
+           backoffMs: dU,
+           fps: AU
+         }, this.hooks.noGain(this.noGain)), this.watchAt(gU), this.setStep(gU, uU, FU, "no_gain")
+       }
+       spoilTrial(UU, uU, FU) {
+         UU.probe && (this.probeUntilMs[this.step] = FU + LU.failWaitsMs[0]), this.watchAt(UU.from), this.setStep(UU.from, uU, FU, "spoiled")
+       }
+       failTrialOf(UU, uU, FU) {
+         if (!UU.probe) return void this.failUp(this.step, UU.from, uU, FU);
+         const tU = LU.failWaitsMs;
+         this.climbing = !1, this.lenientUpFps[this.step] = 0, this.probeUntilMs[this.step] = FU + tU[Math.min(++this.probeFailures[this.step], tU.length) - 1], this.watchAt(UU.from), this.setStep(UU.from, uU, FU, "up_failed")
+ ... (28 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L5693-L5774` → after: `L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/241.js#L326) · [Before (L5693-L5774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/241.js#L5693-L5774)

```diff
-       }) : null
-     }
- 
-     function CD(UU) {
-       let {
-         mood: oU
-       } = UU;
-       const {
-         t: yU
-       } = (0, GU.J)(), qU = function(UU) {
-         const [, oU] = (0, RU.useState)(0);
-         return (0, RU.useEffect)((() => {
-           const yU = UU - performance.now();
-           if (yU <= 0) return;
-           const qU = window.setTimeout((() => {
-             oU((UU => UU + 1))
- ... (66 more removed lines; see GitHub link above)
+       }
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L5777-L5785` → after: `L337-L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L337-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/241.js#L337-L338) · [Before (L5777-L5785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/241.js#L5777-L5785)

```diff
-     function wD(UU) {
-       let {
-         controller: oU
-       } = UU;
-       (0, KU.l)(Rq, null);
-       const yU = oU.getPlace();
-       return "hudHome" !== (null === yU || void 0 === yU ? void 0 : yU.kind) || null === yU.runStartedAt ? null : (0, eU.jsx)(KD, {
-         startedAt: yU.runStartedAt
-       })
+     function fU() {
+       return (0, NU.R)(aU.d.get("clientEscMenuOptions").pixelScale) * (0, NU.K)()
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L5788-L5800` → after: `L341-L342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L341-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/241.js#L341-L342) · [Before (L5788-L5800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/241.js#L5788-L5800)

```diff
-     function KD(UU) {
-       let {
-         startedAt: oU
-       } = UU;
-       const yU = Math.max(0, Math.floor(-(0, Bq.i)(oU)));
-       return (0, eU.jsx)("div", {
-         className: "GreenvilleMarketCountdown",
-         role: "timer",
-         children: (0, eU.jsxs)("div", {
-           className: "GreenvilleMarketCountdownTime FullyFancyText",
-           children: [Math.floor(yU / 60), ":", String(yU % 60).padStart(2, "0")]
-         })
-       })
+     function lU() {
+       return (0, NU.z)(fU())
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L5802-L5841` → after: `L344-L355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L344-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/241.js#L344-L355) · [Before (L5802-L5841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/241.js#L5802-L5841)

```diff
-     const FD = "greenvilleSmugglerView",
-       eD = {
-         open: !1,
-         deals: [],
-         soldOutSlots: [],
-         selected: 0,
-         rotatesAtMs: 0,
-         statusKey: null,
-         boughtSlot: null
-       };
-     class lD extends no {
-       constructor(UU, oU, yU, qU) {
-         super(eD, UU, oU), this.onBought = qU, this.purchases = void 0, this.day = 0, this.select = UU => {
-           this.set({
-             ...this.getView(),
-             selected: UU
- ... (24 more removed lines; see GitHub link above)
+     let OU = null;
+ 
+     function TU() {
+       if (null === OU) {
+         const UU = new URLSearchParams(window.location.search).get("stepProbe"),
+           {
+             keepShare: uU,
+             weakKeepShare: FU
+           } = dU.e.probe;
+         if (null === UU) OU = {
+           share: (0, AU.e)() ? FU : 0,
+           byUrl: !1
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L5843-L5846` → after: `L357-L364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L357-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/241.js#L357-L364) · [Before (L5843-L5846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/241.js#L5843-L5846)

```diff
-         null === DU ? this.show(nU) : this.set(nU), null !== kU && this.onBought()
-       }
-       dropPresses() {
-         this.purchases.clear()
+         else {
+           const tU = Number(UU),
+             aU = 1 === tU ? (0, rU.e)() ? FU : uU : tU > .5 && tU < 1 ? tU : 0;
+           0 !== tU && 0 === aU && console.warn(`?stepProbe=${UU} is not 0, 1 or a share over 0.5 and under 1: the probe is off`), OU = {
+             share: aU,
+             byUrl: aU > 0
+           }
+         }
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L5856-L5867` → after: `L369-L370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L369-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/241.js#L369-L370) · [Before (L5856-L5867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/241.js#L5856-L5867)

```diff
-     function aD(UU) {
-       let {
-         deal: oU
-       } = UU;
-       const {
-         t: yU
-       } = (0, GU.J)(), [qU, RU] = oU;
-       return (0, eU.jsxs)(eU.Fragment, {
-         children: [(0, eU.jsx)(eo, {
-           item: qU
-         }), RU > 1 && ` ${yU("greenvilleGame:smugglerAmount",{amount:RU})}`]
-       })
+     function HU() {
+       return TU().share
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L5870-L5871` → after: `L373-L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L373-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/241.js#L373-L374) · [Before (L5870-L5871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/241.js#L5870-L5871)

```diff
-     function OD(UU, oU) {
-       return UU.boughtSlot === oU ? "bought" : UU.soldOutSlots.includes(oU) ? "soldOut" : "forSale"
+     function mU() {
+       return TU().byUrl ? MU : BU
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L5874-L5889` → after: `L377-L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L377-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/241.js#L377-L379) · [Before (L5874-L5889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/241.js#L5874-L5889)

```diff
-     function JD(UU) {
-       let {
-         state: oU
-       } = UU;
-       const {
-         t: yU
-       } = (0, GU.J)();
-       return (0, eU.jsxs)(eU.Fragment, {
-         children: ["bought" === oU && (0, eU.jsx)("span", {
-           className: "GreenvilleBoardBadge",
-           children: yU("greenvilleGame:smugglerJustBought")
-         }), "soldOut" === oU && (0, eU.jsx)("span", {
-           className: "GreenvilleBoardBadge Muted",
-           children: yU("greenvilleGame:smugglerSoldOut")
-         })]
-       })
+     function wU() {
+       const UU = oU.g.getItem(mU());
+       return "object" !== typeof UU || null === UU || "string" !== typeof UU.gpu ? null : UU
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L5898-L5941` → after: `L383-L387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L383-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/241.js#L383-L387) · [Before (L5898-L5941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/241.js#L5898-L5941)

```diff
-       let {
-         view: oU,
-         gold: yU,
-         controller: qU
-       } = UU;
-       const {
-         t: RU
-       } = (0, GU.J)(), DU = oU.selected, VU = oU.deals[DU], [kU, , MU] = VU, ZU = OD(oU, DU), nU = MU > yU;
-       return (0, eU.jsxs)(Go, {
-         icon: (0, eU.jsx)(so, {
-           item: kU
-         }),
-         name: (0, eU.jsx)(aD, {
-           deal: VU
-         }),
-         badges: (0, eU.jsx)(JD, {
- ... (28 more removed lines; see GitHub link above)
+       return {
+         untilEpochMs: Date.now() + (UU.untilMs - performance.now()),
+         backoffMs: UU.backoffMs,
+         fps: UU.fps
+       }
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L5945-L6003` → after: `L391-L404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L391-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/241.js#L391-L404) · [Before (L5945-L6003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/241.js#L5945-L6003)

```diff
-       var oU;
-       let {
-         controller: yU
-       } = UU;
-       const qU = (0, KU.l)(FD, yU.getView()),
-         RU = fU(),
-         {
-           t: DU
-         } = (0, GU.J)(),
-         VU = (0, sD.c)(rD, qU.rotatesAtMs, qU.open);
-       return 0 === qU.deals.length ? null : (0, eU.jsxs)(ro, {
-         open: qU.open,
-         onDismiss: yU.dismiss,
-         title: DU("greenvilleGame:smugglerTitle"),
-         className: "GreenvilleSmugglerBoard",
-         headerExtra: (0, eU.jsx)(fo, {
- ... (43 more removed lines; see GitHub link above)
+       return void 0 === UU || "number" !== typeof UU.fps ? null : {
+         untilMs: performance.now() + (UU.untilEpochMs - Date.now()),
+         backoffMs: UU.backoffMs,
+         fps: UU.fps
+       }
+     }
+     let DU = null;
+ 
+     function Uu() {
+       if (null === DU) {
+         const UU = new URLSearchParams(window.location.search).get("msaa");
+         DU = aU.d.get("clientEscMenuOptions").antiAliasing && ("0" === UU || "1" !== UU && !(0, nU.g)("antiAliasing") && (0, rU.e)())
+       }
+       return DU
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L6021` → after: `L408-L414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L408-L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/241.js#L408-L414) · [Before (L6021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/241.js#L6021)

```diff
-       return UU ? `${UU.number}|${UU.street.name}` : ""
+       const uU = "number" === typeof UU ? Date.now() - UU : -1;
+       return uU >= 0 && uU < XU
+     }
+     let Fu = null;
+ 
+     function tu() {
+       return Fu ??= (0, gU.getDeviceDefaultPixelScale)(), au(Fu)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L6025-L6078` → after: `L418-L425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L418-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/241.js#L418-L425) · [Before (L6025-L6078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/241.js#L6025-L6078)

```diff
-       let {
-         address: oU,
-         large: yU,
-         rootRef: qU
-       } = UU;
-       const DU = function(UU) {
-           switch (UU.kind) {
-             case "junction":
-               return [{
-                 street: UU.along,
-                 number: null
-               }, {
-                 street: UU.cross,
-                 number: null
-               }];
-             case "plot":
- ... (38 more removed lines; see GitHub link above)
+       const uU = aU.d.get("clientEscMenuOptions");
+       return uU.pixelSmoothing && !(0, nU.g)("pixelScale") && uU.pixelScale === UU
+     }
+     let gu = null,
+       pu = 0;
+ 
+     function nu() {
+       if (null === gu || pu !== fU()) {
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L6080-L6107` → after: `L427-L435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L427-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/241.js#L427-L435) · [Before (L6080-L6107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/241.js#L6080-L6107)

```diff
-         const oU = qU.current,
-           RU = TU.current;
-         TU.current = {
-           large: yU,
-           top: oU.offsetTop,
-           height: oU.offsetHeight
-         }, RU.large === yU || 0 === RU.height || 0 === oU.offsetHeight || (0, nU.d)() || (null === (UU = PU.current) || void 0 === UU || UU.cancel(), PU.current = oU.animate([{
-           transform: `translateY(${RU.top-oU.offsetTop}px) scale(${RU.height/oU.offsetHeight})`
-         }, {
-           transform: "none"
-         }], {
-           duration: 260,
-           easing: "ease-out"
-         }))
-       }), [yU, VU, bD(DU[0]), bD(DU[1])]), (0, RU.useEffect)((() => {
-         const UU = qU.current,
- ... (12 more removed lines; see GitHub link above)
+         pu = fU();
+         const uU = Number(null !== (UU = new URLSearchParams(window.location.search).get(RU)) && void 0 !== UU ? UU : ""),
+           FU = lU();
+         if (uU > 0 && uU <= 1) gu = (0, NU.H)(FU, FU[0] / uU);
+         else {
+           const UU = wU(),
+             uU = Nu(FU, fU()),
+             tU = !(0, rU.l)() && uu(null === UU || void 0 === UU ? void 0 : UU.heldAt) && (null === UU || void 0 === UU ? void 0 : UU.heldTarget) === fU() ? null === UU || void 0 === UU ? void 0 : UU.heldN : void 0;
+           gu = "number" === typeof tU ? Math.min(uU, (0, NU.H)(FU, tU)) : uU
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L6109-L6132` → after: `L437-L438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L437-L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/241.js#L437-L438) · [Before (L6109-L6132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/241.js#L6109-L6132)

```diff
-       }), [qU]);
-       const [mU, CU] = DU;
-       return (0, eU.jsxs)("div", {
-         ref: qU,
-         className: pU()("GreenvilleNavSign", {
-           Large: yU
-         }),
-         children: [(0, eU.jsxs)("div", {
-           className: "GreenvilleNavBlade",
-           children: [null !== VU && (0, eU.jsx)("span", {
-             className: "GreenvilleNavHeader",
-             children: VU
-           }), (0, eU.jsx)(ND, {
-             blade: mU,
-             textRef: kU
-           })]
- ... (8 more removed lines; see GitHub link above)
+       }
+       return gu
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L6135-L6153` → after: `L441-L442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L441-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/241.js#L441-L442) · [Before (L6135-L6153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/241.js#L6135-L6153)

```diff
-     function ND(UU) {
-       let {
-         blade: oU,
-         textRef: yU
-       } = UU;
-       return (0, eU.jsxs)("span", {
-         ref: yU,
-         className: "GreenvilleNavBladeText",
-         children: [null !== oU.number && (0, eU.jsx)("span", {
-           className: "GreenvilleNavNumber",
-           children: oU.number
-         }), (0, eU.jsxs)("span", {
-           className: "GreenvilleNavStreet",
-           children: [oU.street.shortName, " ", (0, eU.jsx)("span", {
-             className: "GreenvilleNavSuffix",
-             children: oU.street.suffix
- ... (3 more removed lines; see GitHub link above)
+     function Nu(UU, uU) {
+       return (0, NU.H)(UU, (0, NU.I)(uU))
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L6179-L6285` → after: `L445-L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L445-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/241.js#L445-L447) · [Before (L6179-L6285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/241.js#L6179-L6285)

```diff
-     function LD(UU) {
-       var oU;
-       let {
-         controller: yU,
-         nav: qU
-       } = UU;
-       (0, KU.l)(Rq, null), (0, KU.l)(xR, null);
-       const {
-         t: DU
-       } = (0, GU.J)(), VU = (0, wU.b)(), kU = (0, RU.useRef)(null), MU = (0, RU.useRef)(null), ZU = (0, RU.useRef)(null), TU = (0, RU.useRef)(null), hU = (0, RU.useRef)(null), PU = (0, RU.useRef)(null), pU = (0, Wo.i)("hiddenPlayerNames"), mU = yU.getPlace(), CU = qU.getAddress() … [truncated]
-         if (qU) return {
-           key: "sewers",
-           name: UU("greenvilleGame:placeSewers"),
-           eyebrow: null
-         };
-         switch (oU.kind) {
- ... (91 more removed lines; see GitHub link above)
+     function du(UU, uU, FU) {
+       const tU = UU.length - 1;
+       return !(0, gU.isMobile)() || HU() > 0 && ((0, rU.e)() || (0, AU.e)()) ? tU : Math.min(tU, Math.max(FU, Nu(UU, uU) + dU.e.pixels.mobileRungsBelowStart))
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L6288-L6313` → after: `L450-L456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L450-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/241.js#L450-L456) · [Before (L6288-L6313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/241.js#L6288-L6313)

```diff
-     function ID(UU) {
-       let {
-         title: oU,
-         tagRef: yU,
-         job: qU,
-         home: RU,
-         sewers: DU
-       } = UU;
-       return (0, eU.jsxs)("div", {
-         ref: yU,
-         className: pU()("GreenvillePlaceTag", {
-           Sewers: DU
-         }),
-         role: "status",
-         children: [null !== oU.eyebrow && (0, eU.jsx)("span", {
-           className: "GreenvillePlaceTagEyebrow",
- ... (10 more removed lines; see GitHub link above)
+     function Au(UU, uU) {
+       var FU;
+       const tU = uU.indexOf(null !== (FU = UU.failedUpN) && void 0 !== FU ? FU : -1);
+       return tU >= 0 && uu(UU.failedUpAt) ? {
+         step: tU,
+         untilMs: performance.now() + dU.e.stepUp.failWaitsMs[0]
+       } : null
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L6316-L6362` → after: `L463-L464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L463-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/241.js#L463-L464) · [Before (L6316-L6362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/241.js#L6316-L6362)

```diff
-     function BD(UU) {
-       let {
-         job: oU
-       } = UU;
-       const {
-         t: yU
-       } = (0, GU.J)(), {
-         level: qU,
-         expInto: RU,
-         expNeeded: DU
-       } = oU, VU = 0 === DU;
-       return (0, eU.jsxs)("div", {
-         className: "GreenvillePlaceTagRow",
-         children: [(0, eU.jsx)("span", {
-           className: "GreenvillePlaceTagJob",
-           "aria-hidden": "true",
- ... (31 more removed lines; see GitHub link above)
+     function Lu() {
+       for (const UU of xu) UU()
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L6365-L6410` → after: `L467-L468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L467-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/241.js#L467-L468) · [Before (L6365-L6410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/241.js#L6365-L6410)

```diff
-     function jD(UU) {
-       let {
-         status: oU
-       } = UU;
-       const {
-         t: yU
-       } = (0, GU.J)();
-       switch (oU.kind) {
-         case "hudTier":
-           return (0, eU.jsxs)("span", {
-             className: pU()("GreenvillePlaceChip", {
-               Locked: oU.locked
-             }),
-             children: [oU.locked && (0, eU.jsx)(po.c, {
-               name: "lock"
-             }), yU(`greenvilleGame:${oU.tierKey}`)]
- ... (30 more removed lines; see GitHub link above)
+     function eu() {
+       return Wu ? null : (Eu(), null === ou ? (null !== Fu || null !== (0, gU.peekGpuVendor)() ? tu() : au(1)) ? nu() : null : tu() ? ou.currentStep() : null)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L6413-L6434` → after: `L471-L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L471-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/241.js#L471-L476) · [Before (L6413-L6434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/241.js#L6413-L6434)

```diff
-     function SD(UU) {
-       let {
-         home: oU
-       } = UU;
-       const {
-         t: yU
-       } = (0, GU.J)();
-       return oU.pvp || oU.parkour || !oU.visitorsAllowed ? (0, eU.jsxs)("div", {
-         className: "GreenvillePlaceTagRow GreenvillePlaceTagChips",
-         children: [oU.pvp && (0, eU.jsx)("span", {
-           className: "GreenvillePlaceChip Danger",
-           children: yU("greenvilleGame:houseChipPvp")
-         }), oU.parkour && (0, eU.jsx)("span", {
-           className: "GreenvillePlaceChip",
-           children: yU("greenvilleGame:houseChipParkour")
-         }), !oU.visitorsAllowed && (0, eU.jsxs)("span", {
- ... (6 more removed lines; see GitHub link above)
+     function bu() {
+       const UU = eu();
+       if (null === UU) return null;
+       const uU = lU(),
+         FU = uU[Math.min(UU, uU.length - 1)];
+       return FU === qu() ? null : FU
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L6446-L6447` → after: `L479-L480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L479-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/241.js#L479-L480) · [Before (L6446-L6447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/241.js#L6446-L6447)

```diff
-     function cD(UU) {
-       return null === UU ? "" : "jobs" === UU.kind ? UU.kind : `${UU.owner}|${UU.lineKey}|${UU.action}`
+     function qu() {
+       return (0, NU.D)(aU.d.get("clientEscMenuOptions").pixelScale, (0, NU.K)())
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L6449-L6634` → after: `L482-L484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L482-L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/241.js#L482-L484) · [Before (L6449-L6634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/241.js#L6449-L6634)

```diff
-     class iD {
-       constructor(UU, oU, yU, qU, RU) {
-         this.markers = UU, this.MT = oU, this.send = yU, this.celebrate = qU, this.nav = RU, this.view = WD, this.tries = void 0, this.confirmedHouse = "", this.pressed = new Map, this.moveInTimer = null, this.go = () => {
-           this.press({
-             tutorialAction: "go",
-             tutorialPlace: null
-           })
-         }, this.goTo = UU => {
-           this.press({
-             tutorialAction: "go",
-             tutorialPlace: UU
-           })
-         }, this.skip = UU => {
-           this.press({
-             tutorialAction: "skip",
-             tutorialOwner: UU
- ... (170 more removed lines; see GitHub link above)
+ 
+     function Cu() {
+       return null !== ou && null !== bu()
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L6638` → after: `L487-L491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L487-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/241.js#L487-L491) · [Before (L6638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/241.js#L6638)

```diff
-     function UV() {}
+     function vu() {
+       if (null === ou) return !1;
+       const UU = bu();
+       return null !== UU && UU > qu()
+     }
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L6640-L6662` → after: `L493-L494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L493-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/241.js#L493-L494) · [Before (L6640-L6662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/241.js#L6640-L6662)

```diff
-     function oV(UU) {
-       let {
-         controller: oU
-       } = UU;
-       (0, KU.l)(dD, null);
-       const yU = oU.getView().picker;
-       return (0, eU.jsx)(Fo.e, {
-         show: null !== yU,
-         forcePointerUnlock: null !== yU,
-         close: UV,
-         globallyUniqueKey: "greenvilleHousePicker",
-         escDoesExit: !1,
-         closeOnPressBackground: !1,
-         padBackCloses: !1,
-         doGameplayStartStopOnShow: !0,
-         cameraKeeper: !0,
- ... (7 more removed lines; see GitHub link above)
+     function iu() {
+       Lu()
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L6666-L6718` → after: `L498-L500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L498-L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/241.js#L498-L500) · [Before (L6666-L6718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/241.js#L6666-L6718)

```diff
-       let {
-         picker: oU,
-         controller: yU
-       } = UU;
-       const {
-         t: qU
-       } = (0, GU.J)();
-       return (0, eU.jsxs)("section", {
-         className: "GreenvilleHousePicker",
-         role: "dialog",
-         "aria-modal": "true",
-         "aria-labelledby": fD,
-         children: [(0, eU.jsx)("h2", {
-           id: fD,
-           className: "GreenvilleHousePickerTitle",
-           children: qU("greenvilleGame:tutPickerTitle")
- ... (37 more removed lines; see GitHub link above)
+       return xu.add(UU), () => {
+         xu.delete(UU)
+       }
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L6729-L6745` → after: `L503-L516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L503-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/241.js#L503-L516) · [Before (L6729-L6745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/241.js#L6729-L6745)

```diff
-     function DV(UU) {
-       let {
-         controller: oU,
-         hud: yU
-       } = UU;
-       (0, KU.l)(dD, null);
-       const qU = oU.getView().card;
-       return (0, eU.jsxs)(eU.Fragment, {
-         children: ["step" === (null === qU || void 0 === qU ? void 0 : qU.kind) && (0, eU.jsx)(VV, {
-           card: qU,
-           controller: oU,
-           hud: yU
-         }), "jobs" === (null === qU || void 0 === qU ? void 0 : qU.kind) && (0, eU.jsx)(kV, {
-           card: qU,
-           controller: oU
-         })]
- ... (1 more removed lines; see GitHub link above)
+     function Gu(UU, uU, FU) {
+       var aU;
+       if (null !== ou || Wu || (0, rU.l)()) return;
+       const gU = (0, QU.e)(UU, uU, FU);
+       null !== gU && ((0, rU.o)(gU.vendor), "" !== gU.renderer && (0, tU.m)(gU.vendor, gU.renderer)), Ku = `${UU}:${(null===gU||void 0===gU?void 0:gU.renderer)||(null===gU||void 0===gU?void 0:gU.vendor)||""}`, (null === (aU = wU()) || void 0 === aU ? void 0 : aU.gpu) !== Ku && (o … [truncated]
+         gpu: Ku
+       }), gu = null), hu(), document.addEventListener("visibilitychange", (() => {
+         if (document.hidden) try {
+           var UU;
+           null === (UU = ou) || void 0 === UU || UU.hidden()
+         } catch (uU) {
+           Qu(), console.error("The quality steps stopped", uU)
+         }
+       }))
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L6748-L6786` → after: `L520-L561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L520-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/241.js#L520-L561) · [Before (L6748-L6786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/241.js#L6748-L6786)

```diff
-     function VV(UU) {
-       let {
-         card: oU,
-         controller: yU,
-         hud: qU
-       } = UU;
-       const {
-         t: RU
-       } = (0, GU.J)(), {
-         isTouchScreen: DU
-       } = (0, OU.q)(["isTouchScreen"]);
-       (0, KU.l)(Rq, null);
-       const VU = qU.getPlace(),
-         kU = "hudJob" === (null === VU || void 0 === VU ? void 0 : VU.kind) && "quarry" === VU.place,
-         MU = RU(`greenvilleGame:${oU.lineKey}${oU.byDevice&&DU?"Touch":""}`, {
-           count: (0, XU.g)(oU.count),
- ... (23 more removed lines; see GitHub link above)
+     function hu() {
+       var UU;
+       const uU = null !== (UU = wU()) && void 0 !== UU ? UU : {
+           gpu: Ku
+         },
+         FU = lU();
+       Pu = fU();
+       const tU = nu();
+       ou = new jU({
+           changed: Lu,
+           oo: () => {
+             yu({
+               heldN: void 0
+             })
+           },
+           ld: UU => {
+ ... (26 more added lines; see GitHub link above)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L6788-L6795` → after: `L563-L587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L563-L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/241.js#L563-L587) · [Before (L6788-L6795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/241.js#L6788-L6795)

```diff
-         compactAction: nU,
-         children: [ZU && (0, eU.jsx)("div", {
-           className: "GreenvilleTutorialCardBar",
-           "aria-hidden": "true",
-           children: (0, eU.jsx)("span", {
-             style: {
-               width: `${Math.min(100,100*oU.count/oU.goal)}%`
-             }
+         function(UU) {
+           const uU = {
+             get step() {
+               return UU.currentStep()
+             },
+             get n() {
+               var UU;
+               return null !== (UU = bu()) && void 0 !== UU ? UU : qu()
+             },
+             get scale() {
+               var UU;
+               return lU()[0] / (null !== (UU = bu()) && void 0 !== UU ? UU : qu())
+             },
+             get msaaOff() {
+               return Uu()
+             },
+ ... (9 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L6797-L6804` → after: `L589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/241.js#L589) · [Before (L6797-L6804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/241.js#L6797-L6804)

```diff
-         }), (nU || oU.skippable) && (0, eU.jsxs)("div", {
-           className: "GreenvilleTutorialCardActions",
-           children: [nU, oU.skippable && (0, eU.jsx)(MV, {
-             owner: oU.owner,
-             controller: yU
-           })]
-         })]
-       })
+         }(ou), Lu()
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L6807-L6850` → after: `L592-L593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L592-L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/241.js#L592-L593) · [Before (L6807-L6850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/241.js#L6807-L6850)

```diff
-     function kV(UU) {
-       let {
-         card: oU,
-         controller: yU
-       } = UU;
-       const {
-         t: qU
-       } = (0, GU.J)();
-       return (0, eU.jsxs)(ZV, {
-         heading: (0, eU.jsx)("span", {
-           className: "GreenvilleTutorialCardLine",
-           children: qU("greenvilleGame:tutJobsTitle")
-         }),
-         children: [(0, eU.jsx)("ul", {
-           className: "GreenvilleTutorialCardJobs",
-           children: oU.places.map((UU => (0, eU.jsxs)("li", {
- ... (28 more removed lines; see GitHub link above)
+     function Eu() {
+       null !== ou && fU() !== Pu && (gu = null, hu())
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L6854-L6867` → after: `L597-L600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L597-L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/241.js#L597-L600) · [Before (L6854-L6867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/241.js#L6854-L6867)

```diff
-       let {
-         owner: oU,
-         controller: yU
-       } = UU;
-       const {
-         t: qU
-       } = (0, GU.J)();
-       return (0, eU.jsx)(mo.g, {
-         className: "GreenvilleTutorialCardSkip",
-         touchPressOn: "pointerup",
-         onClick: () => {
-           yU.skip(oU)
-         },
-         children: qU("guide" === oU ? "greenvilleGame:tutSkip" : "greenvilleGame:tutKnowThis")
+       oU.g.setItem(mU(), {
+         ...wU(),
+         ...UU,
+         gpu: Ku
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L6871-L6900` → after: `L608-L609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L608-L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/241.js#L608-L609) · [Before (L6871-L6900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/241.js#L6871-L6900)

```diff
-     function ZV(UU) {
-       let {
-         heading: oU,
-         compactAction: yU,
-         children: qU
-       } = UU;
-       const DU = (0, qV.d)(),
-         [VU, kU] = (0, RU.useState)(!1),
-         MU = DU && !VU;
-       return (0, eU.jsxs)("div", {
-         className: pU()("GreenvilleTrackerCard GreenvilleTutorialCard", {
-           Compact: MU
-         }),
-         children: [(0, eU.jsxs)("div", {
-           className: "GreenvilleTutorialCardHead",
-           children: [DU && (0, eU.jsxs)("button", {
- ... (14 more removed lines; see GitHub link above)
+     function Zu() {
+       cu++
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L6903-L6934` → after: `L612-L614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L612-L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/241.js#L612-L614) · [Before (L6903-L6934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/241.js#L6903-L6934)

```diff
-     function nV(UU) {
-       let {
-         controller: oU
-       } = UU;
-       (0, KU.l)(dD, null), (0, KU.l)(NR, null);
-       const {
-         isTouchScreen: yU
-       } = (0, OU.q)(["isTouchScreen"]), {
-         t: qU
-       } = (0, GU.J)(), RU = oU.getTarget(), DU = oU.getShownHome();
-       return null === RU && null === DU ? null : (0, eU.jsxs)("div", {
-         className: "GreenvilleMarketWaypoints",
-         children: [null !== RU && (0, eU.jsx)(UR, {
-           bind: oU.markers.bindMarker(uD),
-           house: !0,
-           label: qU(RU.labelKey),
- ... (16 more removed lines; see GitHub link above)
+     function ju(UU, uU, FU) {
+       let tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
+       Eu(), null !== ou && (UU - Ju >= 1e3 && (Su = cu - zu > dU.e.sceneChange.meshesPerSecond, zu = cu, Ju = UU), kU.d.isHeld() || IU.c.isHeld() ? ou.paused(UU) : ou.frame(UU, uU, FU && !document.hidden && tu(), Su || tU > 0 || (0, pU.n)()))
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L6936-L7032` → after: `L616-L620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L616-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/241.js#L616-L620) · [Before (L6936-L7032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/241.js#L6936-L7032)

```diff
-     const TV = function(UU, oU, yU, qU) {
-       let nU, {
-         localPlayerId: PU
-       } = qU;
-       const pU = new Hq((UU => {
-           DU.m.MT(Aq, UU)
-         })),
-         mU = new hU((UU => {
-           DU.m.MT(TU, UU)
-         }), pU.holdFor),
-         CU = {
-           onGain: () => {
-             nU.playSound(PU, "rpgHandleCoins1", .5, .9 + .3 * Math.random())
-           },
-           onCoinLanded: (UU, oU) => {
-             nU.playSound(PU, "pickUp", .3, 1 + .5 * UU / Math.max(1, oU - 1))
- ... (81 more removed lines; see GitHub link above)
+ 
+     function Qu() {
+       if (!Wu) {
+         Wu = !0, null !== ou && (ou = null, yu({
+           noGain: void 0
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L7034-L7119` → after: `L622-L625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L622-L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/241.js#L622-L625) · [Before (L7034-L7119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/241.js#L7034-L7119)

```diff
-       wU.push(FU, eU, lU, YU, QU, AU, OU);
-       let HU = null,
-         bU = null,
-         xU = null;
-       return {
-         onCreate: UU => {
-           nU = UU, aU.start(UU), JU = new qR(sU), GU = new iD(new ZU.b(yR, "greenvilleGame:marketDistance"), (UU => {
-             DU.m.MT(dD, UU)
-           }), (oU => {
-             UU.sendMessageToServer("greenvilleTutorialAction", oU)
-           }), pU.celebrate, aU), HU = (0, MU.T)((0, RU.createElement)(RU.Fragment, null, (0, RU.createElement)(jU, {
-             controller: mU
-           }), (0, RU.createElement)(zq, {
-             controller: pU
-           }), (0, RU.createElement)(iq, {
-             market: sU,
- ... (70 more removed lines; see GitHub link above)
+         try {
+           Lu()
+         } catch (UU) {
+           console.error("The quality steps' resize to the player's n failed", UU)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L7123-L7126` → after: `L629-L632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L629-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/241.js#L629-L632) · [Before (L7123-L7126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/241.js#L7123-L7126)

```diff
-   },
-   42564: (UU, oU, yU) => {
-     function qU(UU) {
-       return document.querySelector(`.HotBar [data-inven-idx="${UU}"]`)
+ 
+     function ru() {
+       var UU;
+       null === (UU = ou) || void 0 === UU || UU.resized(performance.now())
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L7132` → after: `L635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/241.js#L635) · [Before (L7132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/241.js#L7132)

```diff
-   42575: (UU, oU, yU) => {
+   36657: (UU, uU, FU) => {
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L7134-L7135` → after: `L637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/241.js#L637) · [Before (L7134-L7135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/241.js#L7134-L7135)

```diff
-       d: () => kU,
-       f: () => VU
+       e: () => gU
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L7137-L7170` → after: `L639-L664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L639-L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/241.js#L639-L664) · [Before (L7137-L7170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/241.js#L7137-L7170)

```diff
-     var qU = yU(11120);
-     const RU = {
-         Water: [63, 118, 228],
-         Lava: [232, 110, 30]
-       },
-       DU = [150, 150, 150],
-       VU = -2147483648;
-     class kU {
-       constructor(UU) {
-         this.averages = UU, this.byId = new Map
-       }
-       get(UU) {
-         var oU, yU, VU, kU, MU;
-         const ZU = this.byId.get(UU);
-         if (void 0 !== ZU) return ZU;
-         const nU = null !== (oU = null === (yU = qU.i[UU]) || void 0 === yU ? void 0 : yU.name) && void 0 !== oU ? oU : "",
- ... (18 more removed lines; see GitHub link above)
+     var tU = FU(101),
+       aU = FU(139);
+ 
+     function gU(UU, uU, FU) {
+       if ("webgpu" === UU) return FU ? ((0, tU.seedGpuVendor)(FU), {
+         vendor: FU,
+         renderer: ""
+       }) : null;
+       try {
+         const FU = function(UU, uU) {
+           if ("transferControlToOffscreen" in uU) return "webgl" === UU ? uU.getContext("webgl2") : uU.getContext("webgl");
+           return uU.getContext("webgl2")
+         }(UU, uU);
+         "webgl" === UU && FU && (0, aU.y)(FU);
+         const gU = null === FU || void 0 === FU ? void 0 : FU.getExtension("WEBGL_debug_renderer_info");
+         if (FU && gU) {
+ ... (10 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/242.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/preprod.bloxd.io/chunks/js/242.js` (35 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0)

#### 1. `bundles/preprod.bloxd.io/chunks/js/242.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/242.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/242.js#L2)

```diff
- export const ids = [242, 270];
+ export const ids = [242];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/242.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/242.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/242.js#L4)

```diff
-   38654: (UU, oU, yU) => {
+   36762: (UU, uU, FU) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/242.js` (Changed code · before: `L6-L10` → after: `L6-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0) · [After (L6-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/242.js#L6-L29) · [Before (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/242.js#L6-L10)

```diff
-       capturePreviewPicture: () => SU,
-       holdPreviewsLow: () => VU.g,
-       openLiveFigure: () => jU,
-       pageRenderBackend: () => zU.D,
-       rasterNametag: () => EU
+       MAX_BLOCK_ID: () => tU,
+       armourReductionOf: () => XU,
+       clipSizeOf: () => MU,
+       creativeAltNames: () => pu,
+       creativeCategoryOf: () => VU,
+       creativeItemCategories: () => nU,
+       creativeItemCategoryIcons: () => NU,
+       creativeItemIds: () => YU,
+       descriptionOf: () => IU,
+       displayNameOf: () => rU,
+       dropsNothing: () => lU,
+       enchantmentPerksOf: () => mU,
+       gunTypeOf: () => fU,
+       harvestsNullLevelOf: () => OU,
+       isDevOnlyItem: () => Fu,
+       itemIsDisabled: () => au,
+ ... (8 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/242.js` (Changed code · before: `L12-L73` → after: `L31-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0) · [After (L31-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/242.js#L31-L35) · [Before (L12-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/242.js#L12-L73)

```diff
-     var qU = yU(1493),
-       RU = yU(3990),
-       DU = yU(36501),
-       VU = yU(38659),
-       kU = yU(38664),
-       MU = yU(4317),
-       ZU = yU(38666),
-       nU = yU(38671),
-       TU = yU(38765),
-       hU = yU(5333);
-     var PU = yU(5358);
-     var pU = yU(5342);
-     const mU = new(yU(38802).d)(new URL(yU.p + yU.u(43), yU.b), {
-       name: "figurePictureWorker",
-       type: "module"
-     });
- ... (46 more removed lines; see GitHub link above)
+     const tU = 8629,
+       aU = "''WL&M3GT%cM)MK$YE1aM2'I+F+O_*c^*=%'%%%%%%%K>F>%%)K=H=%%[*W5_5['[R$ZW$S%[X&NH&L5C$W$5,KS&%]]&I%^Z&NM&b7TK$Y6G,Y>%M%M7P6$WD%Vc$LZ$OY$%+Q[&;S$/G$N&W%F$W%F$S$N&G'.F$c%`'1+%)41(1(+49$(2=b$/`N,RN,K/CO-%%%HK1Q0EC$O(''P`&O$%-%%^R2-*)&%;NV/ZT%IT%3XM$%%%%%_U$%b73.%%`-T-%%%%%%L … [truncated]
+       gU = "S-$SW$$R&$bK2$)$'$)$4$)$X*$I6$-$%$%$PH1$EI1$%%%$]5$b7$aL4$%$%$%$%$%$%$%$%$%$)$N+$EG&$ZT%$IT%$3$XM$$%$%$%$%$%$Z1$Y[$$^C1$'$'$'$-&+&%&)&4&1&(&1*(*+&4&9&$&(&2&=&E$&'&%&%&%&1%_%$cZ3$%$D.$$$Uc&$S$$S$$S$$S$$S$$S$$S$&S$&S$$S$$S$$S$$S$$S$$S$$S$$^1$S$$]I($%$M/$+$N-$%$Z$$%$I6$3 … [truncated]
+       pU = "Crafting Table|Cauldron|Sign|Iron Nugget|Gold Nugget|Diamond Nugget|Moonstone Nugget|Iron Ingot|Gold Ingot|Draugr Knight Sword|Cooked Potato|Cooked Beef|Raw Lamb|Cooked Lamb|Gold Watermelon Stag Antlers|Bear Fur|Cave Golem Eye|Frost Golem Eye|Draugr Knight Heart|Fur B … [truncated]
+       nU = ["building", "colours", "nature", "decoration", "utility", "tools", "combat", "food", "mobs", "materials", "worldTools"],
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/242.js` (Changed code · before: `L75-L78` → after: `L37-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0) · [After (L37-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/242.js#L37-L47) · [Before (L75-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/242.js#L75-L78)

```diff
-         page: "bloxd-figure-picture-page",
-         snapshot: "bloxd-figure-picture-snapshot",
-         worker: "bloxd-figure-picture-worker",
-         keep: "bloxd-figure-picture-keep"
+         building: "Stone Bricks",
+         colours: "Magenta Wool",
+         nature: "Grass Block",
+         decoration: "Lantern",
+         utility: "Workbench",
+         tools: "Iron Pickaxe",
+         combat: "Iron Sword",
+         food: "Apple",
+         mobs: "Pig Spawn Orb",
+         materials: "Iron Bar",
+         worldTools: "Code Block"
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/242.js` (Changed code · before: `L80-L88` → after: `L49-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0) · [After (L49-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/242.js#L49-L51) · [Before (L80-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/242.js#L80-L88)

```diff
- 
-     function AU(UU, oU) {
-       try {
-         performance.measure(UU, {
-           start: oU,
-           end: performance.now()
-         })
-       } catch {}
-     }
+     var dU = FU(5294),
+       AU = FU(5300);
+     const oU = Object.freeze([]);
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/242.js` (Changed code · before: `L91-L95` → after: `L54-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0) · [After (L54-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/242.js#L54-L57) · [Before (L91-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/242.js#L91-L95)

```diff
-       const oU = Math.min(UU.width, Math.round(UU.height * hU.e));
-       return {
-         canvas: UU,
-         x: Math.round((UU.width - oU) / 2),
-         width: oU
+       let uU = null;
+       return FU => {
+         var tU;
+         return uU ??= (0, AU.z)(UU, 10201), null !== (tU = uU[FU]) && void 0 !== tU ? tU : 0
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/242.js` (Changed code · before: `L99-L196` → after: `L61-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0) · [After (L61-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/242.js#L61-L68) · [Before (L99-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/242.js#L99-L196)

```diff
-     function bU(UU, oU, yU, qU) {
-       return new Promise((RU => {
-         let DU = !1;
-         const kU = qU => {
-           (0, VU.c)((() => {
-             if (!oU() || !UU.isConnected) return void RU();
-             const VU = HU(UU),
-               MU = xU(VU);
-             if (null === MU) return void RU();
-             const ZU = yU.wanted(MU.height);
-             if ("take" !== ZU) return "TT" === ZU && yU.TT(), void RU();
-             const nU = (0, pU.p)(),
-               TU = () => {
-                 qU > 1 && oU() ? kU(qU - 1) : RU()
-               },
-               hU = UU => {
- ... (82 more removed lines; see GitHub link above)
+     function KU(UU, uU, FU) {
+       const tU = WU(UU);
+       let aU = null,
+         gU = [];
+       return UU => {
+         const pU = tU(UU);
+         if (0 !== pU) return null === aU && (aU = uU.split(AU.s), gU = new Array(aU.length)), gU[pU - 1] ??= FU(aU[pU - 1])
+       }
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/242.js` (Changed code · before: `L200-L209` → after: `L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0) · [After (L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/242.js#L72) · [Before (L200-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/242.js#L200-L209)

```diff
-       let {
-         canvas: oU,
-         width: yU
-       } = UU;
-       if (0 === yU || 0 === oU.height) return null;
-       const qU = Math.min(1, YU / oU.height);
-       return {
-         width: Math.max(1, Math.round(yU * qU)),
-         height: Math.max(1, Math.round(oU.height * qU))
-       }
+       return UU
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/242.js` (Changed code · before: `L213-L228` → after: `L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0R76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0) · [After (L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/242.js#L76) · [Before (L213-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/242.js#L213-L228)

```diff
-       const oU = xU(UU);
-       if (null === oU) return null;
-       const {
-         canvas: yU,
-         x: qU,
-         width: RU
-       } = UU, DU = document.createElement("canvas");
-       DU.width = oU.width, DU.height = oU.height;
-       const VU = DU.getContext("2d", {
-         willReadFrequently: !0
-       });
-       return VU ? (VU.drawImage(yU, qU, 0, RU, yU.height, 0, 0, DU.width, DU.height), function(UU) {
-         for (let oU = 3; oU < UU.length; oU += 4)
-           if (0 !== UU[oU]) return !0;
-         return !1
-       }(VU.getImageData(0, 0, DU.width, DU.height).data) ? DU.toDataURL("image/webp", .85) : null) : null
+       return UU === AU.h ? null : (0, AU.C)(UU)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/242.js` (Changed code · before: `L230-L240` → after: `L78-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0R78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0) · [After (L78-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/242.js#L78-L82) · [Before (L230-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/242.js#L230-L240)

```diff
-     var zU = yU(38811);
-     const vU = 16,
-       tU = {
-         minGapMs: 250,
-         now: () => performance.now(),
-         skip: VU.v
-       },
-       gU = 30,
-       LU = 1e4,
-       IU = kU.c * hU.e / hU.d,
-       BU = 40;
+     const eU = KU("T$$#&#$T'#$F$#$$%$B#$>#$##=$$1$.)$*#$(&$)#)$N$#$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$+##$&#$$%$*/$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$T$&$($$$*$(#$$1$$1$$1$$1$$1$$1$$)$$)$$)$$)$$)$*)$N2#$.($$1$$)$T$$$,#$4#$)##$V'#$)#[$$+#$#$($$'#%$&$$N)*$4#$ … [truncated]
+       bU = KU("$J$#$&$$F&$23$$J$$$A$$c$$,^'$&H2$$'$$'$$0$*9$$R$#49$$($$&$$%$$$#,C(##$$#$&U)#$#$$($B+#2R$$1#7$%#+$6#$$)$J$O$#*-$1#M1$$a$$&'#%$&)$$4$.&$(;$*%$$$$$#$$#$,Z/$$T&$&V$$$Z-$###$%/V$O$$&2$*5#X$#$V%.$&2$&#$*&$$5$$E$#c2R1$&$$cc$c]$$$R%$*G=$]/=$2:$J5-$b*#G$$,S%#%$+##$#4+#+##$ … [truncated]
+       qU = new Map,
+       CU = new Map;
+     let vU = -1;
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/242.js` (Changed code · before: `L242-L389` → after: `L84-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0) · [After (L84-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/242.js#L84-L101) · [Before (L242-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/242.js#L242-L389)

```diff
-     function jU(UU, oU, yU, ZU) {
-       let nU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => ({
-         dx: 0,
-         dy: 0
-       });
-       const TU = DU.f.openCharacter(UU, "player");
-       let hU = !1,
-         pU = !1,
-         mU = null;
-       const CU = {
-         alpha: DU.b.player.yaw,
-         beta: DU.b.player.pitch
-       };
-       let wU = CU,
-         KU = null;
-       const FU = () => {
- ... (132 more removed lines; see GitHub link above)
+     function iU(UU, uU, FU) {
+       vU !== (0, dU.i)() && (vU = (0, dU.i)(), qU.clear(), CU.clear());
+       let tU = UU.get(uU);
+       return void 0 === tU && (tU = FU(), void 0 !== tU && UU.set(uU, tU)), tU
+     }
+     const sU = KU("_$XP+###Y$#b'#%$=%/#I'%##7%))+%[%(#%9##%)(#%9(#%?(I$%'('%%('%%('%%('%#(%%%('%%('%%('%#(%%%('%#('%%('%%('%%('%%('%#(%%#(%%#(%%%('%#(%%%(#%I%##%%)M&%A)A%A)b&%b&(Q.%)(#%)(W%%#(1%#(-%#(#%#(Q$%#(G(%/(#%1('%I%$O&%+$+&3(-$%%+$+&3(-$%%+$+&3(-$%%+$+&3(-$?&#%#$3(-$+&#%#$ … [truncated]
+       GU = KU("J,##O$##$#%/$#%/$#%/$-%9$1%#$)%A$#%b&$1%-$[+%S%$%%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%9$M2#+%-$#%/$#%/$#%/$#%%$-&/$-%+$9%3$-%E$$b%%I%$A%#$%%=$b(&-$-&#%/$#%/$#%/$#%%$-&)%'$-%#$7%M'$E+%#$%%#$?%K)$5%#$-&#%%$#%+$#%/$#%/$#%/$#%%$-&Q$%#$-& … [truncated]
+       PU = KU(".__+#%#%#%#%#%#%#%#%%%#%#%#%%%#%#%#", "30|20|16|1|2|5|7|12|8|100|21|24|22|75", Number),
+       hU = KU("&WQ+#####%####################$#%#,#%#####,%&#)#,#.#%#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1$HD$'#*#/#,#&$8'#*#/#,#&$8'#*#/#,#&$8'#*#/#,#&$1'#*# … [truncated]
+       EU = KU(">__+#%#)$)%9$", "none|sniper", xU),
+       yU = KU("*__+#%#%#%#%$%#)&%(%%%$%%)$)'%&", "semi_automatic|submachine|rifle|pistol|shotgun", xU),
+       cU = WU("]%SX+#c&M.$4E2$44$44$44$49$4/$4/$4/$"),
+       zU = WU("$a&#$9$Z$K?$&;$$[($(c($6Y&$$)$$$$&G%$*$$$*$(V*$Z$V$$$#$$#$&+$$#$$%$$$$$$$$$$&$$$#$$($,E0$$T&$&V$$D$`-$(%$6*$$%$T$M$$$L%$6;$$$$$2$$W:$*D^%$$N%$BB$BB$BB$BB$BB$BB$BB$BB$BB$BB$BB$2O'$2*$2*$2*$2*$2*$2*$2*$2*$2*$:*$0=$&^$$$N$$(Q$$$]$$.#$&6$$K%$:.$*I$$*&$*S+$V$,$H&&$"),
+       JU = KU("$KQ+#######%#$ZD$$#%#&#'%(#$#%#&#'%(#$#%#&#'%(#$#%#&#'%(#$#%#&#'%(#$#%#&#'%($]$(.1($'(.1($'(.1($'(.1($2(.+($((.+($((.+($((.+($C&($@$", "1|2|3|4|5", (UU => "" === UU ? null : Number(UU))),
+       SU = KU("$F(#$%$$&#$)%$)%$0$$,$$%$$&$$6$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$@$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$'$$I$%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$.#$'&$'&$'&$'&$'&$'&$'&$'&$'&$'&$' … [truncated]
+       ZU = KU(",XP+####$/#+#+###+#4####1+##S(+$$#2A#$H%#$%0$%0$%0$%0$%0$%0$%0$%0$%0$U.0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0:C/(:.($Y$$#&#'#(#*++#0$%0&&(&$($$$#&#'#(#*++#0$%0&&(&$($$$#&#'#(#*++#0$%0&&(&$($$$#&#'#(#*++#0$%0&&(&$(?+$#(#0$%0&&(&#(,#+$#(#0$%0&&(&#(,#+$#(#0$%0 … [truncated]
+ ... (2 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/242.js` (Changed code · before: `L391-L400` → after: `L103-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0R103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0) · [After (L103-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/242.js#L103-L107) · [Before (L391-L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/242.js#L391-L400)

```diff
-     function SU(UU, oU) {
-       return new Promise((yU => {
-         const qU = RU => {
-           (0, VU.c)((() => {
-             if (!oU()) return void yU(null);
-             const DU = UU.isConnected ? NU(HU(UU)) : null;
-             null !== DU || RU <= 1 || !UU.isConnected ? yU(DU) : qU(RU - 1)
-           }))
-         };
-         qU(gU)
+     function rU(UU) {
+       const uU = eU(UU);
+       return null !== uU ? uU : iU(qU, UU, (() => {
+         const uU = (0, dU.f)(UU);
+         return void 0 === uU ? void 0 : (0, AU.F)(uU)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/242.js` (Changed code · before: `L405-L422` → after: `L111-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0R111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0) · [After (L111-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/242.js#L111-L116) · [Before (L405-L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/242.js#L405-L422)

```diff
-     function uU(UU, oU) {
-       let {
-         canvas: yU,
-         x: qU,
-         width: RU
-       } = UU;
-       if (0 === RU || 0 === yU.height) return null;
-       if (dU ??= document.createElement("canvas").getContext("2d", {
-           willReadFrequently: !0
-         }), null === dU) return null;
-       const DU = dU.canvas;
-       DU.height = Math.min(yU.height, oU), DU.width = Math.max(1, Math.round(RU * DU.height / yU.height));
-       const VU = dU;
-       return VU.imageSmoothingQuality = "high", VU.drawImage(yU, qU, 0, RU, yU.height, 0, 0, DU.width, DU.height), {
-         cols: DU.width,
-         rows: DU.height,
- ... (2 more removed lines; see GitHub link above)
+     function IU(UU) {
+       const uU = bU(UU);
+       return null !== uU ? uU : iU(CU, UU, (() => {
+         var uU;
+         return null !== (uU = (0, AU.D)(rU(UU))) && void 0 !== uU ? uU : void 0
+       }))
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/242.js` (Changed code · before: `L426-L428` → after: `L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0R120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0) · [After (L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/242.js#L120) · [Before (L426-L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/242.js#L426-L428)

```diff
-       for (let oU = 3; oU < UU.length; oU += 4)
-         if (0 !== UU[oU]) return !0;
-       return !1
+       return sU(UU)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/242.js` (Changed code · before: `L465-L469` → after: `L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0R124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0) · [After (L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/242.js#L124) · [Before (L465-L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/242.js#L465-L469)

```diff
-       var oU;
-       return {
-         ...kU.store,
-         yaw: kU.store.yaw + (null !== (oU = qU.c[UU].previewYaw) && void 0 !== oU ? oU : 0)
-       }
+       return GU(UU)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/242.js` (Changed code · before: `L491-L630` → after: `L127-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0R127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0) · [After (L127-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/242.js#L127-L128) · [Before (L491-L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/242.js#L491-L630)

```diff
-     function MU(UU, oU) {
-       UU instanceof Promise ? UU.then(oU).catch((UU => {
-         console.error("Couldn't open the preview", UU)
-       })) : oU(UU)
-     }
-     class ZU {
-       constructor(UU) {
-         this.opened = null, this.view = null, this.size = null, this.closed = !1, MU(UU, (UU => {
-           this.closed ? UU.close() : (this.opened = UU, null !== this.size && UU.resize(this.size.width, this.size.height), null !== this.view && UU.show(this.view))
-         }))
-       }
-       show(UU) {
-         var oU;
-         this.view = UU, null === (oU = this.opened) || void 0 === oU || oU.show(UU)
-       }
-       resize(UU, oU) {
- ... (124 more removed lines; see GitHub link above)
+     function MU(UU) {
+       return PU(UU)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/242.js` (Changed code · before: `L642-L645` → after: `L131-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0R131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0) · [After (L131-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/242.js#L131-L132) · [Before (L642-L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/242.js#L642-L645)

```diff
-     function DU(UU, oU, yU) {
-       let [DU, VU] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [UU, oU], kU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : qU, MU = Math.min(Number.isFinite(yU) && yU > 0 ? yU : 1, RU);
-       const ZU = Math.max(0, DU, UU) * Math.max(0, VU, oU) * MU * MU;
-       return ZU > kU && (MU *= Math.sqrt(kU / ZU)), [Math.max(1, Math.floor(Math.max(0, UU) * MU)), Math.max(1, Math.floor(Math.max(0, oU) * MU))]
+     function XU(UU) {
+       return hU(UU)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/242.js` (Changed code · before: `L667-L672` → after: `L135-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0R135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0) · [After (L135-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/242.js#L135-L136) · [Before (L667-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/242.js#L667-L672)

```diff
-     function nU() {
-       0 === DU && (VU = !1, kU = !1), DU++;
-       let UU = !1;
-       return () => {
-         UU || (UU = !0, DU--)
-       }
+     function RU(UU) {
+       return EU(UU)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/242.js` (Changed code · before: `L676` → after: `L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0R140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0) · [After (L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/242.js#L140) · [Before (L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/242.js#L676)

```diff
-       UU && (kU = !0)
+       return yU(UU)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/242.js` (Changed code · before: `L679-L680` → after: `L143-L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0R143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0) · [After (L143-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/242.js#L143-L144) · [Before (L679-L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/242.js#L679-L680)

```diff
-     function hU() {
-       return kU
+     function lU(UU) {
+       return 0 !== zU(UU)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/242.js` (Changed code · before: `L684` → after: `L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0R148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0) · [After (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/242.js#L148) · [Before (L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/242.js#L684)

```diff
-       VU = UU
+       return JU(UU)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/242.js` (Changed code · before: `L687-L688` → after: `L151-L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0R151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0) · [After (L151-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/242.js#L151-L152) · [Before (L687-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/242.js#L687-L688)

```diff
-     function pU() {
-       return DU > 0
+     function TU(UU) {
+       return 0 !== cU(UU)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/242.js` (Changed code · before: `L692` → after: `L156-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0R156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0) · [After (L156-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/242.js#L156-L159) · [Before (L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/242.js#L692)

```diff
-       return !(DU > 0 && (VU || UU - MU < 1e3 / qU - RU)) && (MU = UU, !0)
+       const uU = SU(UU);
+       if (void 0 === uU || uU.startsWith(AU.r)) return null === uU || void 0 === uU ? void 0 : uU.slice(AU.r.length);
+       const FU = (0, dU.f)(UU);
+       return void 0 === FU ? void 0 : `${FU}${AU.s}${uU}`
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/242.js` (Changed code · before: `L696-L698` → after: `L163-L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0R163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0) · [After (L163-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/242.js#L163-L164) · [Before (L696-L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/242.js#L696-L698)

```diff
-       return ZU.push(UU), () => {
-         ZU = ZU.filter((oU => oU !== UU))
-       }
+       var uU;
+       return null !== (uU = ZU(UU)) && void 0 !== uU ? uU : oU
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/242.js` (Changed code · before: `L702-L708` → after: `L169-L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0R169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0) · [After (L169-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/242.js#L169-L174) · [Before (L702-L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/242.js#L702-L708)

```diff
-       if (0 === ZU.length) return;
-       const UU = ZU;
-       ZU = [];
-       for (const yU of UU) try {
-         yU()
-       } catch (oU) {
-         console.warn("[bloxd-previews] an after-draw callback threw", oU)
+       if (null === wU) {
+         const UU = [],
+           uU = new AU.v(aU);
+         let FU = 0;
+         for (; !uU.done;) FU += (0, AU.G)(uU.next()), UU.push(FU);
+         wU = Object.freeze(UU)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/242.js` (Changed code · before: `L711-L712` → after: `L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0R178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0) · [After (L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/242.js#L178) · [Before (L711-L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/242.js#L711-L712)

```diff
-   },
-   39029: (UU, oU, yU) => {
+ 
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/242.js` (Changed code · before: `L714` → after: `L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0R180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0) · [After (L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/242.js#L180) · [Before (L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/242.js#L714)

```diff
-       return "fetch" === UU || "timeout" === UU || "integrity" === UU ? "download" : "browser"
+       return jU(UU)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/242.js` (Changed code · before: `L729-L753` → after: `L184-L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0R184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0) · [After (L184-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/242.js#L184-L185) · [Before (L729-L753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/242.js#L729-L753)

```diff
-       return "download" === UU ? {
-         icon: "wifi",
-         title: "wasmScreens:downloadFailedTitle",
-         help: "wasmScreens:downloadFailedHelp",
-         helpValues: {},
-         discordLink: !1,
-         confirm: "general:tryAgain",
-         cancel: "general:back"
-       } : "memory" === UU || "noContext" === UU || "graphicsLost" === UU ? {
-         icon: "face-dizzy",
-         title: `wasmUnsupported:${UU}Title`,
-         help: `wasmUnsupported:${UU}Help${oU?"App":""}`,
-         helpValues: {},
-         discordLink: !1,
-         confirm: "general:tryAgain",
-         cancel: "general:back"
- ... (9 more removed lines; see GitHub link above)
+       var FU;
+       return 0 !== ((null !== (FU = QU(UU)) && void 0 !== FU ? FU : 0) & uU)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/242.js` (Changed code · before: `L756-L760` → after: `L188-L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0R188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0) · [After (L188-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/242.js#L188-L189) · [Before (L756-L760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/242.js#L756-L760)

```diff
-     function VU(UU, oU) {
-       return {
-         ...DU(UU, oU),
-         help: oU ? "wasmUnsupported:stillBlockedHelpApp" : `wasmUnsupported:${UU}StillHelp`
-       }
+     function Uu(UU) {
+       return DU(UU, AU.d.OnlyInSearch)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/242.js` (Changed code · before: `L764-L772` → after: `L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0R193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0) · [After (L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/242.js#L193) · [Before (L764-L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/242.js#L764-L772)

```diff
-       return {
-         icon: "face-dizzy",
-         title: `wasmUnsupported:${UU}Title`,
-         help: "wasmScreens:noContextHelp",
-         helpValues: {},
-         discordLink: !1,
-         confirm: "general:tryAgain",
-         cancel: "general:back"
-       }
+       return DU(UU, AU.d.OnlyInCategory)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/242.js` (Changed code · before: `L775-L786` → after: `L196-L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0R196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0) · [After (L196-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/242.js#L196-L197) · [Before (L775-L786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/242.js#L775-L786)

```diff
-     function MU(UU, oU) {
-       return {
-         icon: "face-dizzy",
-         title: "wasmScreens:crashTitle",
-         help: oU ? "wasmScreens:crashHelp" : "wasmScreens:crashHelpNoDiscord",
-         helpValues: {
-           code: UU.code
-         },
-         discordLink: oU,
-         confirm: "general:reload",
-         cancel: "general:back"
-       }
+     function Fu(UU) {
+       return DU(UU, AU.d.DevOnly)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/242.js` (Changed code · before: `L789-L798` → after: `L200-L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0R200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0) · [After (L200-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/242.js#L200-L201) · [Before (L789-L798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/242.js#L789-L798)

```diff
-     function ZU() {
-       return {
-         icon: "face-dizzy",
-         title: "wasmScreens:turnstilePageTitle",
-         help: "wasmScreens:turnstilePageHelp",
-         helpValues: {},
-         discordLink: !1,
-         confirm: "general:ok",
-         cancel: null
-       }
+     function tu(UU) {
+       return !DU(UU, AU.d.HiddenByDefault) && void 0
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/242.js` (Changed code · before: `L801-L812` → after: `L204-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0R204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0) · [After (L204-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/242.js#L204-L207) · [Before (L801-L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/242.js#L801-L812)

```diff
-     function nU(UU, oU, yU) {
-       return {
-         icon: "wifi",
-         title: "wasmScreens:disconnectedTitle",
-         help: yU ? "wasmScreens:reconnectingHelp" : "wasmScreens:disconnectedHelp",
-         helpValues: {
-           reason: UU.reason
-         },
-         discordLink: null === UU.name,
-         confirm: oU ? "general:reconnect" : UU.requiresRefresh ? "general:reload" : "general:ok",
-         cancel: null
-       }
+     function au(UU, uU, FU, tU) {
+       var aU;
+       const gU = null !== (aU = QU(UU)) && void 0 !== aU ? aU : 0;
+       return 0 !== (gU & AU.d.DisabledInPublicLobbies) && uU || 0 !== (gU & AU.d.DisabledInProduction) && !0 || !FU || !tU && 0 !== (gU & AU.d.DevOnly)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/242.js` (Changed code · before: `L814-L892` → after: `L209-L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0R209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0) · [After (L209-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/242.js#L209-L221) · [Before (L814-L892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/242.js#L814-L892)

```diff
-   },
-   38802: (UU, oU, yU) => {
-     yU.d(oU, {
-       d: () => RU
-     });
-     const qU = {
-       wait: function(UU) {
-         return new Promise((oU => {
-           setTimeout(oU, UU)
-         }))
-       },
-       stallMs: 2e4
-     };
-     class RU {
-       constructor(UU) {
-         let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
- ... (63 more removed lines; see GitHub link above)
+     let gu = null;
+ 
+     function pu() {
+       if (null === gu) {
+         const UU = pU.split(AU.s),
+           uU = new Map,
+           FU = new AU.v(gU);
+         let tU = 0,
+           aU = 0;
+         for (; !FU.done;) {
+           tU += (0, AU.G)(FU.next());
+           const gU = FU.next();
+           uU.set(tU, Object.freeze(UU.slice(aU, aU + gU))), aU += gU
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/243.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/preprod.bloxd.io/chunks/js/243.js` (84 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7)

#### 1. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L4-L6` → after: `L4-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L4-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/243.js#L4-L48) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/243.js#L4-L6)

```diff
-   39230: (UU, oU, yU) => {
-     yU.r(oU), yU.d(oU, {
-       GiftOpening: () => Vo
+   42789: (UU, uU, FU) => {
+     var tU = {
+       "./breach-zero-uncaught.webp": 42797,
+       "./breach-zero.webp": 42806,
+       "./brood-father-uncaught.webp": 42810,
+       "./brood-father.webp": 42814,
+       "./carousel-uncaught.webp": 42818,
+       "./carousel.webp": 42820,
+       "./deadlock-uncaught.webp": 42825,
+       "./deadlock.webp": 42828,
+       "./doom-warlord-uncaught.webp": 42833,
+       "./doom-warlord.webp": 42842,
+       "./frost-revenant-uncaught.webp": 42847,
+       "./frost-revenant.webp": 42855,
+       "./hollow-choir-uncaught.webp": 42863,
+       "./hollow-choir.webp": 42870,
+ ... (29 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L8-L9` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/243.js#L50) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/243.js#L8-L9)

```diff
-     var qU = yU(68),
-       RU = yU(1350),
+     var tU = FU(1331),
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L31` → after: `L56-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L56-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/243.js#L56-L109) · [Before (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/243.js#L31)

```diff
-         wrap: oU,
+         owned: uU,
+         total: FU
+       } = UU;
+       return FU <= 1 ? null : (0, gU.jsx)("span", {
+         className: "TierPips",
+         children: Array.from({
+           length: FU
+         }, ((UU, FU) => (0, gU.jsx)("span", {
+           className: aU()("TierPip", {
+             Filled: FU < uU
+           })
+         }, FU)))
+       })
+     }
+   },
+   42783: (UU, uU, FU) => {
+ ... (38 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L33-L36` → after: `L111-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L111-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/243.js#L111-L115) · [Before (L33-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/243.js#L33-L36)

```diff
-         rootRef: qU,
-         bodyRef: RU,
-         lidRef: VU,
-         seamRef: kU
+         decor: gU,
+         headerExtra: pU,
+         status: nU,
+         statusRefused: NU = !1,
+         children: AU
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L38-L86` → after: `L117-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L117-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/243.js#L117-L139) · [Before (L38-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/243.js#L38-L86)

```diff
-       const MU = FU[oU];
-       return (0, KU.jsxs)("div", {
-         className: DU()("GiftBox", `GiftBoxWrap_${oU}`, yU),
-         ref: qU,
-         children: [(0, KU.jsx)("div", {
-           className: "GiftBoxPlinth"
-         }), (0, KU.jsxs)("div", {
-           className: "GiftBoxBody",
-           ref: RU,
-           children: [(0, KU.jsxs)("div", {
-             className: "GiftBoxCube",
-             children: [(0, KU.jsxs)("div", {
-               className: "GiftBoxFace GiftBoxFront",
-               children: [MU && (0, KU.jsx)("span", {
-                 className: "GiftBoxPrint",
-                 children: MU
- ... (33 more removed lines; see GitHub link above)
+       const oU = `${aU}Title`;
+       return (0, PU.jsx)(WU.c, {
+         show: uU,
+         close: FU,
+         togglePointerLock: !1,
+         className: "ContainmentBoardOverlay",
+         children: (0, PU.jsxs)("section", {
+           className: dU()("ContainmentBoardPanel", aU),
+           role: "dialog",
+           "aria-modal": "true",
+           "aria-labelledby": oU,
+           children: [gU && (0, PU.jsx)("div", {
+             className: "BoardDecor",
+             "aria-hidden": "true",
+             children: gU
+           }), (0, PU.jsxs)("header", {
+ ... (7 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L89-L90` → after: `L142-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L142-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/243.js#L142-L148) · [Before (L89-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/243.js#L89-L90)

```diff
-             className: "GiftBoxSeam",
-             ref: kU
+             className: "BoardBody",
+             children: AU
+           }), void 0 !== nU && (0, PU.jsx)("footer", {
+             className: dU()("BoardStatus", {
+               Refused: NU
+             }),
+             children: nU
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L92` → after: `L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/243.js#L150) · [Before (L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/243.js#L92)

```diff
-         })]
+         })
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L99-L106` → after: `L154-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L154-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/243.js#L154-L160) · [Before (L99-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/243.js#L99-L106)

```diff
-     function aU(UU, oU) {
-       const [yU] = oU.cosmeticPacks;
-       return void 0 !== yU ? (0, rU.g)(yU) : oU.superDays > 0 ? UU("paymentHistory:superRankDays", {
-         count: oU.superDays
-       }) : oU.hyperDays > 0 ? UU("paymentHistory:hyperRankDays", {
-         count: oU.hyperDays
-       }) : UU("paymentHistory:premiumCurrency", {
-         count: oU.premiumCurrency
+     function cU(UU) {
+       let {
+         itemName: uU
+       } = UU;
+       return (0, PU.jsx)(LU.e, {
+         itemName: uU,
+         amount: 0
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L111-L119` → after: `L165-L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L165-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/243.js#L165-L173) · [Before (L111-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/243.js#L111-L119)

```diff
-       var oU, yU;
-       const {
-         t: qU
-       } = (0, VU.J)(), RU = sU.k.find((oU => oU.id === UU.message));
-       return {
-         message: void 0 === RU ? null : qU(RU.key, {
-           name: UU.recipientName,
-           level: null !== (oU = UU.senderLevel) && void 0 !== oU ? oU : 1,
-           tier: null !== (yU = UU.tierLabel) && void 0 !== yU ? yU : ""
+       let {
+         anomalyId: uU,
+         caught: FU
+       } = UU;
+       const aU = (0, tU.useRef)(null);
+       return (0, KU.d)(aU, !FU), (0, PU.jsx)("span", {
+         ref: aU,
+         className: dU()("BoardMugshot", {
+           Uncaught: !FU
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L121-L122` → after: `L175-L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L175-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/243.js#L175-L178) · [Before (L121-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/243.js#L121-L122)

```diff
-         level: null === UU.senderLevel || "levelFlex" === (null === RU || void 0 === RU ? void 0 : RU.kind) ? null : qU("giftOpening:gifterLevel", {
-           level: UU.senderLevel
+         children: (0, PU.jsx)("img", {
+           src: GU(uU, FU),
+           alt: "",
+           draggable: !1
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L124` → after: `L180-L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L180-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/243.js#L180-L211) · [Before (L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/243.js#L124)

```diff
-       }
+       })
+     }
+ 
+     function JU(UU) {
+       let {
+         itemName: uU,
+         amount: FU,
+         ld: tU,
+         inTile: aU = !1
+       } = UU;
+       return (0, PU.jsx)(eU.e, {
+         delayShow: 200,
+         hoverOnly: aU,
+         placement: "top",
+         tooltipClassName: "BoardChipTooltipBox",
+         tooltipInner: (0, PU.jsx)(ZU, {
+ ... (16 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L129-L130` → after: `L218-L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L218-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/243.js#L218-L220) · [Before (L129-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/243.js#L129-L130)

```diff
-         gift: oU,
-         shown: yU
+         itemName: FU,
+         amount: tU,
+         ld: aU
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L134-L137` → after: `L224-L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L224-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/243.js#L224-L240) · [Before (L134-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/243.js#L134-L137)

```diff
-       } = (0, VU.J)(), {
-         message: RU,
-         level: kU
-       } = OU(oU);
+       } = (0, oU.C)(), pU = (0, qU.g)("itemInfo", (UU => UU[FU])), {
+         lore: nU,
+         droppedBy: NU
+       } = function(UU) {
+         if ("string" !== typeof UU) return {
+           lore: UU,
+           droppedBy: null
+         };
+         const uU = SU.exec(UU);
+         return null === uU ? {
+           lore: UU,
+           droppedBy: null
+         } : {
+           lore: "" === uU[1] ? void 0 : uU[1],
+           droppedBy: uU[2]
+         }
+ ... (1 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L139-L150` → after: `L242-L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L242-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/243.js#L242-L286) · [Before (L139-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/243.js#L139-L150)

```diff
-         className: DU()("GiftOpeningCard", {
-           GiftOpeningCardShown: yU
-         }),
-         children: [(0, KU.jsx)("div", {
-           className: "GiftOpeningItem SmallTextBold",
-           children: aU(qU, oU.items)
-         }), null !== RU && (0, KU.jsx)("div", {
-           className: "GiftOpeningCardMessage SmallTextLight",
-           children: RU
-         }), (0, KU.jsxs)("div", {
-           className: "GiftOpeningFrom SmallTextLight",
-           children: [oU.senderName, null !== kU && ` \xb7 ${kU}`]
+         className: "BoardChipTooltip",
+         children: [(0, PU.jsxs)("div", {
+           className: "BoardChipTooltipHeader",
+           children: [(0, PU.jsx)("span", {
+             className: "BoardChipTooltipIcon",
+             children: (0, PU.jsx)(cU, {
+               itemName: FU
+             })
+           }), (0, PU.jsx)(bU.c, {
+             text: null !== (uU = null === pU || void 0 === pU ? void 0 : pU.displayName) && void 0 !== uU ? uU : FU,
+             className: "BoardChipTooltipName"
+           })]
+         }), (void 0 !== nU || null !== NU) && (0, PU.jsxs)("div", {
+           className: "BoardChipTooltipBody",
+           children: [void 0 !== nU && (0, PU.jsx)(bU.c, {
+             text: nU,
+ ... (29 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L157` → after: `L293-L300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L293-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/243.js#L293-L300) · [Before (L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/243.js#L157)

```diff
-         gift: oU
+         icon: uU,
+         name: FU,
+         selected: tU,
+         locked: aU,
+         className: gU,
+         buttonRef: pU,
+         onSelect: nU,
+         children: NU
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L159-L168` → after: `L302-L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L302-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/243.js#L302-L311) · [Before (L159-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/243.js#L159-L168)

```diff
-       const {
-         message: yU,
-         level: qU
-       } = OU(oU);
-       return (0, KU.jsxs)(KU.Fragment, {
-         children: [null !== yU && (0, KU.jsx)("div", {
-           className: "GiftOpeningIntroMessage SmallTextLight",
-           children: `"${yU}"`
-         }), null !== qU && (0, KU.jsx)("div", {
-           className: "GiftOpeningIntroLevel SmallTextBold",
+       return (0, PU.jsxs)("button", {
+         ref: pU,
+         type: "button",
+         className: dU()("BoardTile", gU, {
+           Selected: tU,
+           Locked: aU
+         }),
+         onClick: nU,
+         children: [(0, PU.jsx)("span", {
+           className: "BoardTileIcon",
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L170` → after: `L313-L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L313-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/243.js#L313-L316) · [Before (L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/243.js#L170)

```diff
-         })]
+         }), (0, PU.jsx)("span", {
+           className: "BoardTileName",
+           children: FU
+         }), NU]
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L176-L180` → after: `L322-L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L322-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/243.js#L322-L324) · [Before (L176-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/243.js#L176-L180)

```diff
-         gift: oU,
-         preview: yU,
-         analyticsValue: qU,
-         onReplay: RU,
-         onClose: DU
+         icon: uU,
+         name: FU,
+         children: tU
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L182-L212` → after: `L326-L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L326-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/243.js#L326-L338) · [Before (L182-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/243.js#L182-L212)

```diff
-       const {
-         t: ZU
-       } = (0, VU.J)(), {
-         gameState: nU
-       } = (0, kU.q)(["gameState"]), PU = !yU && oU.items.cosmeticPacks.length > 0 && !(0, kU.h)(nU);
-       return (0, KU.jsxs)("div", {
-         className: "GiftOpeningButtons",
-         children: [yU && (0, KU.jsxs)(TU.e, {
-           className: "GiftOpeningButton",
-           touchPressOn: "pointerup",
-           onClick: RU,
-           children: [(0, KU.jsx)(hU.c, {
-             name: "rotate-right"
-           }), " ", ZU("giftOpening:replay")]
-         }), PU && (0, KU.jsx)(TU.e, {
-           className: "GiftOpeningButton",
- ... (15 more removed lines; see GitHub link above)
+       return (0, PU.jsxs)("header", {
+         className: "BoardDetailHeader",
+         children: [(0, PU.jsx)("span", {
+           className: "BoardDetailIcon",
+           children: uU
+         }), (0, PU.jsxs)("div", {
+           className: "BoardDetailHeading",
+           children: [(0, PU.jsx)("h3", {
+             children: FU
+           }), (0, PU.jsx)("span", {
+             className: "BoardDetailStatus",
+             children: tU
+           })]
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L238-L244` → after: `L343-L354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L343-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/243.js#L343-L354) · [Before (L238-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/243.js#L238-L244)

```diff
-     function NU(UU, oU) {
-       let yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-       try {
-         QU.b.play(xU(UU, oU), bU[UU]).rate(Math.pow(2, 2 * yU / 12))
-       } catch (qU) {
-         console.warn("[gift-opening] a sound failed to play", qU)
-       }
+     function rU(UU) {
+       let {
+         coins: uU,
+         children: FU
+       } = UU;
+       return (0, PU.jsxs)("div", {
+         className: "BoardWallet",
+         children: [(0, PU.jsx)(JU, {
+           itemName: EU,
+           amount: uU
+         }), FU]
+       })
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L246-L303` → after: `L356-L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L356-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/243.js#L356-L361) · [Before (L246-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/243.js#L246-L303)

```diff
-     const zU = "cubic-bezier(0.22, 1, 0.36, 1)";
-     class vU {
-       constructor(UU, oU) {
-         this.parts = UU, this.options = oU, this.phase = "arrive", this.timers = [], this.animations = [], this.opened = !1, this.popped = !1
-       }
-       setPhase(UU) {
-         this.phase = UU, this.options.onPhase(UU)
-       }
-       at(UU, oU) {
-         this.timers.push(setTimeout(oU, UU))
-       }
-       animate(UU, oU, yU) {
-         this.animations.push(UU.animate(oU, {
-           fill: "forwards",
-           ...yU
-         }))
- ... (42 more removed lines; see GitHub link above)
+     var IU = FU(41883);
+     const kU = "containmentCodexView";
+     class BU extends IU.c {
+       constructor() {
+         super(...arguments), this.entries = [], this.selectedId = "", this.snapshot = this.buildSnapshot(), this.select = UU => {
+           this.selectedId = UU, this.emit()
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L306-L398` → after: `L364-L365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L364-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/243.js#L364-L365) · [Before (L306-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/243.js#L306-L398)

```diff
-       openQuietly() {
-         this.setPhase("reveal"), this.markOpened(), this.animate(this.parts.body, [{
-           opacity: 1
-         }, {
-           opacity: 0
-         }], {
-           duration: 300
-         }), this.animate(this.parts.character, [{
-           opacity: 0,
-           transform: "scale(0.95)"
-         }, {
-           opacity: 1,
-           transform: "none"
-         }], {
-           duration: 300
-         }), NU("sting", this.options.tier), this.at(300, (() => {
- ... (77 more removed lines; see GitHub link above)
+       ro(UU) {
+         this.entries = UU.codexEntries, this.selectedId = this.entries[0].codexEntryId, this.showOrRefresh()
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L400-L401` → after: `L367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/243.js#L367) · [Before (L400-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/243.js#L400-L401)

```diff
-       boxCentre() {
-         const UU = this.parts.box.getBoundingClientRect();
+       buildSnapshot() {
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L403-L504` → after: `L369-L371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L369-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/243.js#L369-L371) · [Before (L403-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/243.js#L403-L504)

```diff
-           x: UU.left + UU.width / 2,
-           y: UU.top + .45 * UU.height,
-           floorY: UU.bottom
-         }
-       }
-       burst(UU) {
-         const {
-           timeline: oU,
-           tier: yU,
-           fx: qU
-         } = this.options;
-         if (this.popped) return;
-         this.popped = !0, this.markOpened();
-         const RU = oU => Math.max(0, oU - UU),
-           DU = {
-             duration: 620,
- ... (86 more removed lines; see GitHub link above)
+           open: this.open,
+           entries: this.entries,
+           selectedId: this.selectedId
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L569-L584` → after: `L376-L378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L376-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/243.js#L376-L378) · [Before (L569-L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/243.js#L569-L584)

```diff
-       2: 500,
-       3: 1200
-     };
-     const gU = {
-       1: {
-         arriveMs: 450,
-         wobbles: [5, 9],
-         chargeMs: 500,
-         hitStopMs: 80,
-         revealAt: 700,
-         cardAt: 1050,
-         buttonsAt: 2400,
-         burstParticles: 50,
-         flashAlpha: .25,
-         kickPx: 0,
-         rain: !1
+         codexAnyDifficulty: `${hU}:codexNeedsAny`,
+         codexNormalOnly: `${hU}:codexNeedsNormal`,
+         codexHardOnly: `${hU}:codexNeedsHard`
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L586-L597` → after: `L380-L383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L380-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/243.js#L380-L383) · [Before (L586-L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/243.js#L586-L597)

```diff
-       2: {
-         arriveMs: 450,
-         wobbles: [4, 7, 11],
-         chargeMs: 720,
-         hitStopMs: 100,
-         revealAt: 950,
-         cardAt: 1300,
-         buttonsAt: 3e3,
-         burstParticles: 90,
-         flashAlpha: .35,
-         kickPx: 0,
-         rain: !1
+       XU = {
+         codexContained: "Contained",
+         codexEncountered: "Sighted",
+         codexUnidentified: "Unknown"
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L599-L612` → after: `L385-L390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L385-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/243.js#L385-L390) · [Before (L599-L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/243.js#L599-L612)

```diff
-       3: {
-         arriveMs: 450,
-         wobbles: [4, 8, 13],
-         chargeMs: 780,
-         hitStopMs: 140,
-         revealAt: 1050,
-         cardAt: 1450,
-         buttonsAt: 3400,
-         burstParticles: 140,
-         flashAlpha: .4,
-         kickPx: 4,
-         rain: !0
-       }
-     };
+       RU = {
+         codexContained: `${hU}:codexContainedBadge`,
+         codexEncountered: `${hU}:codexEncounteredBadge`,
+         codexUnidentified: `${hU}:codexUnidentifiedBadge`
+       },
+       fU = ["94%", "81%", "88%", "46%", "72%"];
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L615-L634` → after: `L393-L402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L393-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/243.js#L393-L402) · [Before (L615-L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/243.js#L615-L634)

```diff
-       const oU = gU[UU];
-       return {
-         ...oU,
-         burstAt: oU.chargeMs + oU.hitStopMs
-       }
-     }
-     const IU = {
-       1: "#5ab8ff",
-       2: "#b673ff",
-       3: "#ffc83d"
-     };
- 
-     function BU(UU, oU, yU) {
-       const qU = document.createElement("canvas"),
-         RU = Math.ceil(UU * oU);
-       qU.width = RU, qU.height = RU;
- ... (4 more removed lines; see GitHub link above)
+       let {
+         entry: uU
+       } = UU;
+       const {
+         t: FU
+       } = (0, oU.C)();
+       return (0, PU.jsx)("span", {
+         className: dU()("BoardBadge", XU[uU.codexEntryState]),
+         children: FU(RU[uU.codexEntryState])
+       })
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L637-L640` → after: `L405-L409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L405-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/243.js#L405-L409) · [Before (L637-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/243.js#L637-L640)

```diff
-     function jU(UU, oU) {
-       return BU(16, oU, ((oU, yU) => {
-         oU.fillStyle = UU, oU.fillRect(.3 * yU, 0, .4 * yU, yU)
-       }))
+     function OU(UU) {
+       const {
+         t: uU
+       } = (0, oU.C)();
+       return "codexUnidentified" === UU.codexEntryState ? uU(`${hU}:codexUnidentifiedName`) : UU.codexEntryName
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L643-L646` → after: `L412-L429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L412-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/243.js#L412-L429) · [Before (L643-L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/243.js#L643-L646)

```diff
-     function SU(UU, oU, yU) {
-       return BU(14, yU, ((yU, qU) => {
-         yU.fillStyle = oU, yU.fillRect(0, 0, qU, qU), yU.fillStyle = UU, yU.fillRect(0, 0, qU, .35 * qU)
-       }))
+     function TU(UU) {
+       let {
+         entry: uU
+       } = UU;
+       return "codexUnidentified" === uU.codexEntryState ? (0, PU.jsx)(cU, {
+         itemName: "Book"
+       }) : (0, PU.jsxs)("span", {
+         className: "CodexPhoto",
+         children: [(0, PU.jsx)(zU, {
+           anomalyId: uU.codexEntryId,
+           caught: "codexContained" === uU.codexEntryState
+         }), (0, PU.jsx)("img", {
+           className: "CodexPaperclip",
+           src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAcAAAAMCAYAAACulacQAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQ0lEQVR4nGNggIIXb97/X7V57/+Wvtn/GZDBqs17UQTgClahScBATHrlf5ySeHWimo9NMbokCp9OkmD/oasGCaJLAAC5ZUIBS85GiAAAAABJRU5ErkJggg==",
+           alt: "",
+           draggable: !1
+ ... (2 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L649-L652` → after: `L432-L458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L432-L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/243.js#L432-L458) · [Before (L649-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/243.js#L649-L652)

```diff
-     function dU(UU, oU) {
-       return BU(18, oU, ((oU, yU) => {
-         oU.fillStyle = UU, oU.beginPath(), oU.moveTo(yU / 2, 0), oU.lineTo(.85 * yU, .55 * yU), oU.lineTo(yU / 2, yU), oU.lineTo(.2 * yU, .45 * yU), oU.closePath(), oU.fill(), oU.fillStyle = "rgba(255,255,255,0.55)", oU.beginPath(), oU.moveTo(yU / 2, 0), oU.lineTo(.6 * yU, .5 * y … [truncated]
-       }))
+     function HU(UU) {
+       let {
+         entry: uU,
+         selected: FU,
+         onSelect: tU
+       } = UU;
+       const aU = "codexUnidentified" === uU.codexEntryState;
+       return (0, PU.jsxs)(jU, {
+         icon: (0, PU.jsx)(TU, {
+           entry: uU
+         }),
+         name: OU(uU),
+         selected: FU,
+         locked: aU,
+         className: dU()("CodexFolder", XU[uU.codexEntryState]),
+         onSelect: () => {
+ ... (11 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L655-L665` → after: `L461-L480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L461-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/243.js#L461-L480) · [Before (L655-L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/243.js#L655-L665)

```diff
-     function uU(UU, oU) {
-       return BU(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 20, oU, ((oU, yU) => {
-         const qU = yU / 2;
-         oU.fillStyle = UU, oU.beginPath();
-         for (let UU = 0; UU < 10; UU++) {
-           const yU = UU % 2 === 0 ? qU : .45 * qU,
-             RU = -Math.PI / 2 + UU * Math.PI / 5;
-           oU.lineTo(qU + Math.cos(RU) * yU, qU + Math.sin(RU) * yU)
-         }
-         oU.closePath(), oU.fill()
-       }))
+     function mU(UU) {
+       let {
+         count: uU
+       } = UU;
+       const FU = [];
+       for (let tU = Math.min(uU, 25); tU > 0; tU -= 5) FU.push(Math.min(tU, 5));
+       return (0, PU.jsx)("span", {
+         className: "CodexTallyMarks",
+         "aria-hidden": "true",
+         children: FU.map(((UU, uU) => (0, PU.jsx)("span", {
+           className: dU()("CodexTallyGroup", {
+             Gate: 5 === UU
+           }),
+           children: Array.from({
+             length: Math.min(UU, 4)
+           }, ((UU, uU) => (0, PU.jsx)("span", {
+ ... (4 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L668-L672` → after: `L483-L504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L483-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/243.js#L483-L504) · [Before (L668-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/243.js#L668-L672)

```diff
-     function XU(UU, oU) {
-       return BU(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24, oU, ((oU, yU) => {
-         const qU = oU.createRadialGradient(yU / 2, yU / 2, 0, yU / 2, yU / 2, yU / 2);
-         qU.addColorStop(0, "rgba(255,255,255,1)"), qU.addColorStop(.25, UU), qU.addColorStop(1, "rgba(0,0,0,0)"), oU.fillStyle = qU, oU.fillRect(0, 0, yU, yU)
-       }))
+     function wU(UU) {
+       let {
+         contained: uU,
+         total: FU
+       } = UU;
+       const {
+         t: tU
+       } = (0, oU.C)();
+       return (0, PU.jsxs)("div", {
+         className: "CodexProgress",
+         children: [tU(`${hU}:codexProgress`, {
+           contained: String(uU),
+           total: String(FU)
+         }), (0, PU.jsx)("span", {
+           className: "CodexProgressMeter",
+           children: (0, PU.jsx)("span", {
+ ... (6 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L747-L748` → after: `L508-L573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L508-L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/243.js#L508-L573) · [Before (L747-L748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/243.js#L747-L748)

```diff
-       let [oU, yU] = UU;
-       return oU + Math.random() * (yU - oU)
+       let {
+         entry: uU,
+         fileNumber: FU
+       } = UU;
+       const {
+         t: tU
+       } = (0, oU.C)(), aU = "codexContained" === uU.codexEntryState;
+       return (0, PU.jsx)("section", {
+         className: "BoardDetail",
+         children: (0, PU.jsxs)("article", {
+           className: dU()("CodexDossier", XU[uU.codexEntryState]),
+           children: [(0, PU.jsx)("span", {
+             className: "CodexFileNumber",
+             children: tU(`${hU}:codexFileNumber`, {
+               number: String(FU).padStart(3, "0")
+             })
+ ... (50 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L752` → after: `L577-L608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L577-L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/243.js#L577-L608) · [Before (L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/243.js#L752)

```diff
-       return UU[Math.floor(Math.random() * UU.length)]
+       let {
+         controller: uU
+       } = UU;
+       const FU = (0, AU.h)(kU, uU.getSnapshot()),
+         {
+           t: tU
+         } = (0, oU.C)();
+       if (0 === FU.entries.length) return null;
+       const aU = FU.entries.find((UU => UU.codexEntryId === FU.selectedId)),
+         gU = FU.entries.filter((UU => "codexContained" === UU.codexEntryState)).length,
+         pU = FU.entries.map((UU => UU.codexEntryId)).sort().indexOf(aU.codexEntryId) + 1;
+       return (0, PU.jsxs)(yU, {
+         open: FU.open,
+         onDismiss: uU.dismiss,
+         title: tU(`${hU}:codexTitle`),
+         className: "ContainmentCodexPanel",
+ ... (16 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L754-L892` → after: `L610-L624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L610-L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/243.js#L610-L624) · [Before (L754-L892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/243.js#L754-L892)

```diff
-     class fU {
-       constructor(UU, oU) {
-         var yU, qU, RU;
-         this.canvas = UU, this.options = oU, this.context = void 0, this.sprites = void 0, this.particles = [], this.scale = void 0, this.frame = 0, this.lastAt = 0, this.embersUntil = 0, this.embersX = 0, this.rainUntil = 0, this.spawnCarry = 0, this.stopped = !1, this.frameMs = … [truncated]
-           const oU = Math.min(UU - this.lastAt, 50);
-           this.lastAt = UU, this.spawnLingering(oU), this.step(oU), this.draw();
-           const yU = UU < this.embersUntil || UU < this.rainUntil;
-           this.frame = this.particles.length > 0 || yU ? requestAnimationFrame(this.NT) : 0, 0 === this.frame && (this.canvas.style.visibility = "hidden")
-         }, this.context = UU.getContext("2d"), this.scale = Math.min(window.devicePixelRatio || 1, oU.phone ? 1.5 : 2), this.sprites = (yU = oU.wrap, qU = IU[oU.tier], RU = this.scale, {
-           burst: EU[yU](RU),
-           spark: XU(qU, RU),
-           rain: [uU("#ffc83d", RU, 16), jU("#ffc83d", RU), jU("#fff1b8", RU)]
-         }), this.resize()
-       }
-       resize() {
-         const {
- ... (123 more removed lines; see GitHub link above)
+     var DU = FU(384),
+       Uu = FU(36780);
+     class uu extends IU.c {
+       constructor(UU, uU, FU, tU, aU, gU) {
+         super(UU, uU, FU), this.requests = tU, this.toRequest = aU, this.predict = gU, this.board = null, this.confirmed = null, this.selectedId = "", this.notice = null, this.unsubscribeRequests = void 0, this.select = UU => {
+           this.selectedId = UU, this.emit()
+         }, this.act = (UU, uU) => {
+           if (!this.open || null === this.board || !this.requests.send(this.toRequest(UU, uU), this.rollBack)) return;
+           const FU = this.predict(this.board, UU, uU);
+           null !== FU && (this.board = FU.board, this.notice = FU.notice, this.emit())
+         }, this.rollBack = () => {
+           this.board !== this.confirmed && (this.board = this.confirmed, this.notice = null)
+         }, this.unsubscribeRequests = tU.subscribe((() => {
+           this.emit()
+         }))
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L894-L895` → after: `L626-L633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L626-L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/243.js#L626-L633) · [Before (L894-L895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/243.js#L894-L895)

```diff
-       wake() {
-         0 !== this.frame || this.stopped || (this.lastAt = performance.now(), this.frame = requestAnimationFrame(this.NT), this.canvas.style.visibility = "visible")
+       ro(UU) {
+         const uU = this.messageOpens(UU);
+         if (uU && this.open) return this.board === this.confirmed && (this.board = UU), this.confirmed = UU, void this.emit();
+         this.board = UU, this.confirmed = UU;
+         const FU = this.requests.settle();
+         if (uU) return this.notice = null, this.selectedId = this.openingSelection(UU), void this.show();
+         const tU = this.messageNotice(UU);
+         (null !== tU || FU) && (this.notice = tU), this.emit()
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L897-L911` → after: `L635-L636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L635-L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/243.js#L635-L636) · [Before (L897-L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/243.js#L897-L911)

```diff
-       step(UU) {
-         const oU = UU / 1e3;
-         let yU = 0;
-         for (const qU of this.particles)
-           if (qU.ageMs += UU, !(qU.ageMs >= qU.lifeMs)) {
-             if ("converge" === qU.motion) {
-               const UU = qU.ageMs / qU.lifeMs,
-                 oU = UU * UU * UU;
-               qU.x = qU.fromX + (qU.toX - qU.fromX) * oU, qU.y = qU.fromY + (qU.toY - qU.fromY) * oU
-             } else {
-               const UU = Math.pow(1 - qU.drag, oU);
-               qU.xI *= UU, qU.vy = qU.vy * UU + qU.gravity * oU, qU.x += qU.xI * oU, qU.y += qU.vy * oU, qU.y > qU.floorY && qU.vy > 0 && (qU.y = qU.floorY, qU.vy *= -.35, qU.xI *= .6, qU.floorY = 1 / 0)
-             }
-             qU.rotation += qU.spin * oU, qU.flutter += qU.flutterSpeed * oU, this.particles[yU++] = qU
-           } this.particles.length = yU
+       dispose() {
+         this.unsubscribeRequests(), super.dispose()
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L913-L931` → after: `L638-L639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L638-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/243.js#L638-L639) · [Before (L913-L931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/243.js#L913-L931)

```diff
-       draw() {
-         const UU = this.context;
-         if (UU) {
-           UU.setTransform(1, 0, 0, 1, 0, 0), UU.clearRect(0, 0, this.canvas.width, this.canvas.height);
-           for (const oU of this.particles) {
-             const yU = oU.ageMs / oU.lifeMs,
-               qU = "converge" === oU.motion ? .35 + .65 * yU : Math.min(1, 4 * (1 - yU)),
-               RU = oU.size,
-               DU = Math.cos(oU.rotation) * RU,
-               VU = Math.sin(oU.rotation) * RU,
-               kU = 0 === oU.flutterSpeed ? 1 : Math.cos(oU.flutter);
-             UU.globalAlpha = qU, UU.globalCompositeOperation = oU.additive ? "lighter" : "source-over", UU.setTransform(DU * kU, VU * kU, -VU, DU, oU.x * this.scale, oU.y * this.scale);
-             const {
-               image: MU
-             } = oU.sprite;
-             UU.drawImage(MU, -MU.width / 2, -MU.height / 2)
- ... (3 more removed lines; see GitHub link above)
+       onClosed() {
+         this.notice = null
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L941-L973` → after: `L643-L673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L643-L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/243.js#L643-L673) · [Before (L941-L973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/243.js#L941-L973)

```diff
-     function Vo(UU) {
-       let {
-         request: oU
-       } = UU;
-       const {
-         t: yU
-       } = (0, VU.J)(), {
-         userContext: RU
-       } = (0, CU.c)(), {
-         gift: FU,
-         preview: rU
-       } = oU, {
-         isTouchScreen: aU
-       } = (0, kU.q)(["isTouchScreen"]), OU = function(UU) {
-         var oU;
-         const yU = sU.l.find((oU => oU.id === UU));
- ... (17 more removed lines; see GitHub link above)
+     function Fu(UU, uU) {
+       return UU.loadoutCoins >= uU.loadoutCostCoins && uU.loadoutCostParts.every((uU => function(UU, uU) {
+         return tu(UU, uU).loadoutHeldPartAmount
+       }(UU, uU.loadoutPartCurrency) >= uU.loadoutPartAmount))
+     }
+ 
+     function tu(UU, uU) {
+       return UU.loadoutHeldParts.find((UU => UU.loadoutHeldPartCurrency === uU))
+     }
+ 
+     function au(UU, uU) {
+       return UU.loadoutSlots.find((UU => UU.loadoutSlotKind === uU))
+     }
+ 
+     function gu(UU) {
+       return UU.loadoutPerks.filter((UU => UU.loadoutPerkEquipped)).length >= UU.loadoutMaxPerks
+ ... (15 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L975-L1024` → after: `L675-L677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L675-L677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/243.js#L675-L677) · [Before (L975-L1024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/243.js#L975-L1024)

```diff
-               ...oU
-             },
-             kU = new Set;
-           for (const MU of (0, qo.f)(yU)) {
-             const [UU, oU] = MU.split("|");
-             kU.has(UU) || (kU.add(UU), VU[UU] = oU)
-           }
-           return {
-             cosmetics: VU,
-             badge: qU
-           }
-         }(FU.items, {
-           ...RU.getPlayerCosmetics()
-         }))),
-         [zU, gU] = (0, qU.useState)("arrive"),
-         [BU, jU] = (0, qU.useState)(0),
- ... (34 more removed lines; see GitHub link above)
+             ...uU,
+             loadoutPerkOwned: !0,
+             loadoutPerkEquipped: !pU
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L1026-L1051` → after: `L679-L681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L679-L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/243.js#L679-L681) · [Before (L1026-L1051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/243.js#L1026-L1051)

```diff
-         window.addEventListener("resize", RU),
-           function(UU) {
-             for (const oU of ["wobble", "pop", "sparkle", "sting"]) QU.b.preload(xU(oU, UU))
-           }(AU), gU("arrive");
-         const DU = new vU({
-           box: Vo.box.current,
-           body: Vo.body.current,
-           lid: Vo.lid.current,
-           seam: Vo.seam.current,
-           character: Vo.character.current,
-           ring: Vo.ring.current,
-           beam: Vo.beam.current,
-           flash: Vo.flash.current,
-           shake: Vo.shake.current
-         }, {
-           tier: AU,
- ... (10 more removed lines; see GitHub link above)
+           return {
+             board: Au(ou(UU, uU.loadoutPerkCost), FU),
+             notice: Wu(pU ? "loadoutNoticeUnlockedNoRoom" : "loadoutNoticeUnlocked", gU)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L1066-L1092` → after: `L684-L688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L684-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/243.js#L684-L688) · [Before (L1066-L1092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/243.js#L1066-L1092)

```diff
-       }), [BU]);
-       const ko = () => {
-           (0, lU.e)(oU)
-         },
-         Mo = () => {
-           var UU;
-           rU || (0, MU.reportAnalyticsClick)({
-             id: "gift.open_skip",
-             value: `${bU}:${zU}`
-           }), null === (UU = iU.current) || void 0 === UU || UU.skip()
-         },
-         Zo = SU || uU || EU,
-         no = "arrive" === zU || "wait" === zU || "charge" === zU,
-         To = "charge" === zU || "reveal" === zU || "card" === zU || "wait" === zU && Zo,
-         ho = {
-           "--gift-tier": IU[AU]
- ... (11 more removed lines; see GitHub link above)
+         if ("loadoutUpgrade" === FU || !tU || "loadoutEquip" === FU === aU || !aU && pU) return null;
+         return {
+           board: Au(UU, {
+             ...uU,
+             loadoutPerkEquipped: !aU
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L1094-L1197` → after: `L690-L692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L690-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/243.js#L690-L692) · [Before (L1094-L1197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/243.js#L1094-L1197)

```diff
-           style: ho,
-           ref: Vo.shake,
-           children: [(0, KU.jsx)("div", {
-             className: "GiftOpeningBackdrop"
-           }), (0, KU.jsx)("div", {
-             className: "GiftOpeningRays"
-           }), (0, KU.jsxs)("div", {
-             className: "GiftOpeningStage",
-             children: [(0, KU.jsx)("div", {
-               className: "GiftOpeningBeam",
-               ref: Vo.beam
-             }), (0, KU.jsxs)("div", {
-               className: "GiftOpeningCharacter",
-               ref: Vo.character,
-               children: [(0, KU.jsx)(qU.Suspense, {
-                 fallback: null,
- ... (88 more removed lines; see GitHub link above)
+           notice: Wu(aU ? "loadoutNoticeUnequipped" : "loadoutNoticeEquipped", gU)
+         }
+       }(UU, tU, uU) : null
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L1208-L1209` → after: `L695-L710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L695-L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/243.js#L695-L710) · [Before (L1208-L1209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/243.js#L1208-L1209)

```diff
-     function RU(UU) {
-       var oU;
+     function nu(UU, uU, FU, tU) {
+       const aU = FU.loadoutOptionOwnedTier,
+         gU = FU.loadoutOptionName;
+       if ("loadoutEquip" === tU) return 0 === aU ? null : {
+         board: du(UU, uU, FU.loadoutOptionId, null),
+         notice: Wu("loadoutNoticeEquipped", gU)
+       };
+       const pU = "loadoutUnlock" === tU;
+       if (pU && 0 !== aU || "loadoutUpgrade" === tU && (0 === aU || aU >= FU.loadoutOptionTiers.length) || "loadoutUnequip" === tU) return null;
+       const nU = FU.loadoutOptionTiers[aU].loadoutTierCost;
+       if (!Fu(UU, nU)) return null;
+       const NU = {
+           ...FU,
+           loadoutOptionOwnedTier: aU + 1
+         },
+         dU = pU ? FU.loadoutOptionId : uU.loadoutSlotEquippedId;
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L1211-L1212` → after: `L712-L713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L712-L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/243.js#L712-L713) · [Before (L1211-L1212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/243.js#L1211-L1212)

```diff
-         ...kU.store,
-         yaw: kU.store.yaw + (null !== (oU = qU.c[UU].previewYaw) && void 0 !== oU ? oU : 0)
+         board: du(ou(UU, nU), uU, dU, NU),
+         notice: pU ? Wu("loadoutNoticeUnlocked", gU) : Wu("loadoutNoticeUpgraded", gU, aU + 1)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L1215-L1229` → after: `L716-L726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L716-L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/243.js#L716-L726) · [Before (L1215-L1229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/243.js#L1215-L1229)

```diff
-     const DU = {
-         yaw: .61 * Math.PI,
-         pitch: Math.PI / 2.05,
-         radius: 30,
-         target: [0, 0, 0]
-       },
-       VU = {
-         ...DU,
-         radius: 33,
-         target: [0, 3.9, 0]
-       },
-       kU = {
-         player: DU,
-         store: VU,
-         showcase: {
+ 
+     function Nu(UU, uU, FU, tU) {
+       const aU = FU.loadoutOptionOwnedTier > 0,
+         gU = FU.loadoutOptionName;
+       if ("loadoutEquip" === tU && aU) return {
+         board: du(UU, uU, FU.loadoutOptionId, null),
+         notice: Wu("loadoutNoticeEquipped", gU)
+       };
+       const pU = FU.loadoutOptionTiers[0].loadoutTierCost;
+       return "loadoutUnlock" !== tU || aU || !Fu(UU, pU) ? null : {
+         board: du(ou(UU, pU), uU, FU.loadoutOptionId, {
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L1231-L1232` → after: `L728-L738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L728-L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/243.js#L728-L738) · [Before (L1231-L1232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/243.js#L1231-L1232)

```diff
-           target: [0, 1.9, 0]
-         }
+           loadoutOptionOwnedTier: 1
+         }),
+         notice: Wu("loadoutNoticeUnlocked", gU)
+       }
+     }
+ 
+     function du(UU, uU, FU, tU) {
+       const aU = {
+         ...uU,
+         loadoutSlotEquippedId: FU,
+         loadoutSlotOptions: uU.loadoutSlotOptions.map((UU => null !== tU && UU.loadoutOptionId === tU.loadoutOptionId ? tU : UU))
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L1236-L1259` → after: `L747-L749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L747-L749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/243.js#L747-L749) · [Before (L1236-L1259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/243.js#L1236-L1259)

```diff
-       UU instanceof Promise ? UU.then(oU).catch((UU => {
-         console.error("Couldn't open the preview", UU)
-       })) : oU(UU)
-     }
-     class ZU {
-       constructor(UU) {
-         this.opened = null, this.view = null, this.size = null, this.closed = !1, MU(UU, (UU => {
-           this.closed ? UU.close() : (this.opened = UU, null !== this.size && UU.resize(this.size.width, this.size.height), null !== this.view && UU.show(this.view))
-         }))
-       }
-       show(UU) {
-         var oU;
-         this.view = UU, null === (oU = this.opened) || void 0 === oU || oU.show(UU)
-       }
-       resize(UU, oU) {
-         var yU;
- ... (8 more removed lines; see GitHub link above)
+       return {
+         ...UU,
+         loadoutPerks: UU.loadoutPerks.map((UU => UU.loadoutPerkId === uU.loadoutPerkId ? uU : UU))
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L1262-L1265` → after: `L752-L762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L752-L762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/243.js#L752-L762) · [Before (L1262-L1265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/243.js#L1262-L1265)

```diff
-     class nU {
-       constructor(UU) {
-         this.ready = void 0, this.opened = null, this.size = null, this.closed = !1, this.ready = Promise.resolve(UU).then((UU => UU.ready)), MU(UU, (UU => {
-           this.closed ? UU.close() : (this.opened = UU, null !== this.size && UU.resize(...this.size))
+ 
+     function ou(UU, uU) {
+       return {
+         ...UU,
+         loadoutCoins: UU.loadoutCoins - uU.loadoutCostCoins,
+         loadoutHeldParts: UU.loadoutHeldParts.map((UU => {
+           const FU = uU.loadoutCostParts.find((uU => uU.loadoutPartCurrency === UU.loadoutHeldPartCurrency));
+           return FU ? {
+             ...UU,
+             loadoutHeldPartAmount: UU.loadoutHeldPartAmount - FU.loadoutPartAmount
+           } : UU
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L1268-L1281` → after: `L765-L772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L765-L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/243.js#L765-L772) · [Before (L1268-L1281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/243.js#L1268-L1281)

```diff
-       get dev() {
-         return this.opened.dev
-       }
-       isReady() {
-         var UU, oU;
-         return null !== (UU = null === (oU = this.opened) || void 0 === oU ? void 0 : oU.isReady()) && void 0 !== UU && UU
-       }
-       setCosmetic(UU, oU) {
-         var yU;
-         null === (yU = this.opened) || void 0 === yU || yU.setCosmetic(UU, oU)
-       }
-       setNametag(UU) {
-         var oU;
-         null === (oU = this.opened) || void 0 === oU || oU.setNametag(UU)
+     }
+ 
+     function Wu(UU, uU) {
+       return {
+         loadoutNoticeKey: UU,
+         loadoutNoticeRefused: !1,
+         loadoutNoticeName: uU,
+         loadoutNoticeTier: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L1283-L1285` → after: `L774-L786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L774-L786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/243.js#L774-L786) · [Before (L1283-L1285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/243.js#L1283-L1285)

```diff
-       playEmote(UU) {
-         var oU;
-         null === (oU = this.opened) || void 0 === oU || oU.playEmote(UU)
+     }
+     const Ku = "containmentLoadoutView";
+     class xu extends uu {
+       constructor(UU, uU, FU, tU) {
+         super(UU, uU, FU, tU, ((UU, uU) => ({
+           messageType: "containmentLoadoutAction",
+           data: {
+             loadoutAction: UU,
+             loadoutOptionId: uU
+           }
+         })), pu), this.slot = "loadoutPrimary", this.snapshot = this.buildSnapshot(), this.selectSlot = UU => {
+           this.slot = UU, this.selectedId = Lu(this.board, UU), this.emit()
+         }
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L1287-L1289` → after: `L788-L789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L788-L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/243.js#L788-L789) · [Before (L1287-L1289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/243.js#L1287-L1289)

```diff
-       setOrbit(UU) {
-         var oU;
-         null === (oU = this.opened) || void 0 === oU || oU.setOrbit(UU)
+       messageOpens(UU) {
+         return UU.loadoutMessageOpens
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L1291-L1293` → after: `L791-L792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L791-L792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/243.js#L791-L792) · [Before (L1291-L1293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/243.js#L1291-L1293)

```diff
-       resetCamera() {
-         var UU;
-         null === (UU = this.opened) || void 0 === UU || UU.resetCamera()
+       messageNotice(UU) {
+         return UU.loadoutNotice
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L1295-L1297` → after: `L794-L795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L794-L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/243.js#L794-L795) · [Before (L1295-L1297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/243.js#L1295-L1297)

```diff
-       async untilDrawn(UU) {
-         var oU;
-         await this.ready, await (null === (oU = this.opened) || void 0 === oU ? void 0 : oU.untilDrawn(UU))
+       openingSelection(UU) {
+         return Lu(UU, this.slot)
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L1299-L1301` → after: `L797-L805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L797-L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/243.js#L797-L805) · [Before (L1299-L1301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/243.js#L1299-L1301)

```diff
-       resize() {
-         for (var UU, oU = arguments.length, yU = new Array(oU), qU = 0; qU < oU; qU++) yU[qU] = arguments[qU];
-         this.size = yU, null === (UU = this.opened) || void 0 === UU || UU.resize(...yU)
+       buildSnapshot() {
+         return {
+           open: this.open,
+           loadout: this.board,
+           slot: this.slot,
+           selectedId: this.selectedId,
+           pending: this.requests.isPending(),
+           notice: this.notice
+         }
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L1303` → after: `L807-L810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L807-L810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/243.js#L807-L810) · [Before (L1303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/243.js#L1303)

```diff
-       close() {
+     }
+ 
+     function Lu(UU, uU) {
+       if ("loadoutPerks" === uU) {
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L1305` → after: `L812-L813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L812-L813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/243.js#L812-L813) · [Before (L1305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/243.js#L1305)

```diff
-         this.closed = !0, null === (UU = this.opened) || void 0 === UU || UU.close(), this.opened = null
+         const uU = UU.loadoutPerks;
+         return (null !== (FU = uU.find((UU => UU.loadoutPerkEquipped))) && void 0 !== FU ? FU : uU[0]).loadoutPerkId
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L1308-L1321` → after: `L817-L853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L817-L853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/243.js#L817-L853) · [Before (L1308-L1321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/243.js#L1308-L1321)

```diff
-     const TU = new class {
-       constructor() {
-         this.host = null, this.makeDefault = null
-       }
-       setHost(UU) {
-         this.host = UU
-       }
-       setDefaultHost(UU) {
-         this.makeDefault = UU
-       }
-       current() {
-         if (null === this.host) {
-           if (null === this.makeDefault) throw new Error("no preview host");
-           this.host = this.makeDefault()
+     const eu = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAY0lEQVR4nGNgIAP8x4FRwP/sFt3/EYU6YBqGIwp1MBSDBUH4/3nW//83csD5DOgKfeKNsWIMhV+///qvbOT7/87cMjCG8TEUgiSLqlpRMEgMQ+HJvgy4aTAMEsPqc2KChyAAAFxNbnylK5O6AAAAAElFTkSuQmCC";
+     var bu = FU(40196),
+       qu = FU(1530);
+     const Cu = {
+         loadoutPrimary: `${hU}:loadoutSlotPrimary`,
+         loadoutSecondary: `${hU}:loadoutSlotSecondary`,
+         loadoutOffensive: `${hU}:loadoutSlotOffensive`,
+         loadoutSelfHelp: `${hU}:loadoutSlotSelfHelp`,
+         loadoutArmour: `${hU}:loadoutSlotArmour`,
+         loadoutPerks: `${hU}:loadoutSlotPerks`
+       },
+       vu = {
+         section: "right",
+         hK: "bottom",
+         act: "top"
+       },
+ ... (21 more added lines; see GitHub link above)
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L1328-L1332` → after: `L856-L861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L856-L861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/243.js#L856-L861) · [Before (L1328-L1332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/243.js#L1328-L1332)

```diff
-       openPet(UU) {
-         return new ZU(this.current().openPet(UU))
-       }
-       openMobLineup(UU) {
-         return new ZU(this.current().openMobLineup(UU))
+       const tU = au(UU, uU.loadoutTargetSection),
+         aU = tU.loadoutSlotOptions.find((UU => UU.loadoutOptionId === FU));
+       return {
+         name: aU.loadoutOptionName,
+         owned: aU.loadoutOptionOwnedTier > 0,
+         equipped: tU.loadoutSlotEquippedId === FU
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L1334-L1335` → after: `L863-L1228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L863-L1228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/243.js#L863-L1228) · [Before (L1334-L1335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/243.js#L1334-L1335)

```diff
-       sharesCharacter() {
-         return !0 === this.current().sharesCharacter
+     }
+ 
+     function Pu(UU, uU, FU, tU) {
+       const [aU, gU] = UU(`${hU}:${uU}`, {
+         [FU]: "\x01"
+       }).split("\x01");
+       return (0, PU.jsxs)(PU.Fragment, {
+         children: [aU, (0, PU.jsx)("span", {
+           className: "LoadoutWalkthroughName",
+           children: tU
+         }), gU]
+       })
+     }
+ 
+     function hu(UU) {
+       let {
+ ... (350 more added lines; see GitHub link above)
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L1337-L1338` → after: `L1230-L1512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R1230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L1230-L1512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/243.js#L1230-L1512) · [Before (L1337-L1338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/243.js#L1337-L1338)

```diff
-       openCharacter(UU, oU) {
-         return new nU(this.current().openCharacter(UU, oU))
+       const aU = au(tU, uU.slot),
+         gU = aU.loadoutSlotOptions.find((UU => UU.loadoutOptionId === uU.selectedId));
+       return (0, PU.jsx)("section", {
+         className: "BoardDetail",
+         children: gU && (0, PU.jsx)(Zu, {
+           view: uU,
+           controller: FU,
+           slot: aU,
+           option: gU
+         })
+       })
+     }
+ 
+     function Iu(UU) {
+       let {
+         view: uU,
+ ... (267 more added lines; see GitHub link above)
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L1341-L1351` → after: `L1515-L1525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R1515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L1515-L1525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/243.js#L1515-L1525) · [Before (L1341-L1351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/243.js#L1341-L1351)

```diff
-   },
-   36501: (UU, oU, yU) => {
-     yU.d(oU, {
-       b: () => qU.c,
-       d: () => qU.d,
-       f: () => qU.e
-     });
-     var qU = yU(36505);
-     class RU {
-       constructor(UU) {
-         this.load = UU, this.loaded = null, this.loading = null
+ 
+     function lu(UU, uU) {
+       return {
+         ...UU,
+         locatorEntries: UU.locatorEntries.map((UU => {
+           const FU = UU.locatorEntryId === uU;
+           return UU.locatorEntryArmed === FU ? UU : {
+             ...UU,
+             locatorEntryArmed: FU
+           }
+         }))
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L1353-L1356` → after: `L1527-L1533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R1527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L1527-L1533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/243.js#L1527-L1533) · [Before (L1353-L1356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/243.js#L1353-L1356)

```diff
-       run(UU) {
-         return null !== this.loaded ? UU(this.loaded) : (this.loading ??= this.load().then((UU => (this.loaded = UU, UU)), (UU => {
-           throw this.loading = null, UU
-         })), this.loading.then(UU))
+     }
+ 
+     function Ou(UU, uU) {
+       return {
+         locatorNoticeKey: UU,
+         locatorNoticeRefused: !1,
+         locatorNoticeName: uU
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L1359-L1361` → after: `L1536-L1545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R1536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L1536-L1545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/243.js#L1536-L1545) · [Before (L1359-L1361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/243.js#L1359-L1361)

```diff
-     class DU {
-       constructor() {
-         this.sharesCharacter = !0, this.mobScene = new RU((() => Promise.all([yU.e(90), yU.e(290), yU.e(289), yU.e(315), yU.e(121), yU.e(316), yU.e(94), yU.e(91), yU.e(95), yU.e(313), yU.e(92), yU.e(93), yU.e(323), yU.e(317), yU.e(322), yU.e(320), yU.e(312), yU.e(338), yU.e(286), … [truncated]
+     const Tu = "containmentLocatorView";
+     class Hu extends uu {
+       constructor(UU, uU, FU, tU) {
+         super(UU, uU, FU, tU, ((UU, uU) => ({
+           messageType: "containmentLocatorAction",
+           data: {
+             locatorAction: UU,
+             locatorAnomalyId: uU
+           }
+         })), fu), this.snapshot = this.buildSnapshot()
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L1363-L1364` → after: `L1547-L1548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R1547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L1547-L1548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/243.js#L1547-L1548) · [Before (L1363-L1364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/243.js#L1363-L1364)

```diff
-       openMob(UU) {
-         return this.mobScene.run((oU => oU.openMobPreview(UU)))
+       messageOpens(UU) {
+         return UU.locatorMessageOpens
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L1366-L1367` → after: `L1550-L1551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R1550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L1550-L1551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/243.js#L1550-L1551) · [Before (L1366-L1367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/243.js#L1366-L1367)

```diff
-       openPet(UU) {
-         return this.mobScene.run((oU => oU.openPetPreview(UU)))
+       messageNotice(UU) {
+         return UU.locatorNotice
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L1369-L1370` → after: `L1553-L1556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R1553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L1553-L1556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/243.js#L1553-L1556) · [Before (L1369-L1370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/243.js#L1369-L1370)

```diff
-       openMobLineup(UU) {
-         return this.mobScene.run((oU => oU.openMobLineupPreview(UU)))
+       openingSelection(UU) {
+         var uU;
+         const FU = UU.locatorEntries;
+         return (null !== (uU = FU.find((UU => UU.locatorEntryArmed))) && void 0 !== uU ? uU : FU[0]).locatorEntryId
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L1372-L1373` → after: `L1558-L1565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R1558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L1558-L1565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/243.js#L1558-L1565) · [Before (L1372-L1373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/243.js#L1372-L1373)

```diff
-       openCharacter(UU, oU) {
-         return this.characterScene.run((yU => yU.openCharacterPreview(UU, oU)))
+       buildSnapshot() {
+         return {
+           open: this.open,
+           locators: this.board,
+           selectedId: this.selectedId,
+           pending: this.requests.isPending(),
+           notice: this.notice
+         }
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L1376-L1386` → after: `L1568-L1592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R1568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L1568-L1592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/243.js#L1568-L1592) · [Before (L1376-L1386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/243.js#L1376-L1386)

```diff
-     qU.e.setDefaultHost((() => new DU))
-   },
-   39265: (UU, oU, yU) => {
-     yU.d(oU, {
-       b: () => DU,
-       c: () => ZU,
-       g: () => VU,
-       k: () => kU
-     });
-     var qU = yU(734),
-       RU = yU(2794);
+     const mu = {
+         locatorContained: `${hU}:locatorFlavourContained`,
+         locatorEncountered: `${hU}:locatorFlavourEncountered`,
+         locatorUnseen: `${hU}:locatorFlavourUnseen`
+       },
+       wu = {
+         codexAnyDifficulty: null,
+         codexNormalOnly: `${hU}:locatorAttunedNormal`,
+         codexHardOnly: `${hU}:locatorAttunedHard`
+       };
+ 
+     function Yu() {
+       return (0, PU.jsx)(PU.Fragment, {
+         children: Array.from({
+           length: 5
+         }, ((UU, uU) => (0, PU.jsx)("span", {
+ ... (9 more added lines; see GitHub link above)
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L1389` → after: `L1595-L1607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R1595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L1595-L1607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/243.js#L1595-L1607) · [Before (L1389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/243.js#L1389)

```diff
-       return UU === (0, RU.g)().FW ? (0, RU.g)().zW : UU
+       let {
+         entry: uU
+       } = UU;
+       const {
+         t: FU
+       } = (0, oU.C)();
+       return uU.locatorEntryArmed ? (0, PU.jsx)("span", {
+         className: "BoardBadge Armed",
+         children: FU(`${hU}:locatorArmedBadge`)
+       }) : uU.locatorEntryOwned ? (0, PU.jsx)("span", {
+         className: "BoardBadge",
+         children: FU(`${hU}:locatorOwnedBadge`)
+       }) : null
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L1392-L1394` → after: `L1610-L1665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R1610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L1610-L1665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/243.js#L1610-L1665) · [Before (L1392-L1394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/243.js#L1392-L1394)

```diff
-     function VU(UU, oU) {
-       const yU = DU(oU);
-       return String(yU) === String(UU.zW) ? UU.zW : yU
+     function Du(UU) {
+       let {
+         entry: uU,
+         coins: FU,
+         inTile: tU = !1
+       } = UU;
+       return (0, PU.jsx)(JU, {
+         itemName: EU,
+         amount: uU.locatorEntryPrice,
+         ld: FU,
+         inTile: tU
+       })
+     }
+ 
+     function UF(UU) {
+       let {
+ ... (40 more added lines; see GitHub link above)
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L1398` → after: `L1669-L1677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R1669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L1669-L1677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/243.js#L1669-L1677) · [Before (L1398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/243.js#L1398)

```diff
-       return !(0, qU.P)(UU) && DU(UU) === (0, RU.g)().zW
+       let {
+         entry: uU
+       } = UU;
+       return "locatorUnseen" === uU.locatorEntryStanding ? (0, PU.jsx)(cU, {
+         itemName: "Compass"
+       }) : (0, PU.jsx)(zU, {
+         anomalyId: uU.locatorEntryId,
+         caught: "locatorContained" === uU.locatorEntryStanding
+       })
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L1402-L1403` → after: `L1680-L1720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R1680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L1680-L1720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/243.js#L1680-L1720) · [Before (L1402-L1403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/243.js#L1402-L1403)

```diff
-     function ZU() {
-       return (0, RU.g)().physics[MU][1]
+     function FF(UU) {
+       let {
+         view: uU,
+         controller: FU,
+         entry: tU
+       } = UU;
+       const {
+         t: aU
+       } = (0, oU.C)(), gU = wu[tU.locatorEntryDifficulty];
+       return (0, PU.jsxs)("section", {
+         className: "BoardDetail",
+         children: [(0, PU.jsxs)("div", {
+           className: dU()("LocatorLabel", {
+             Armed: tU.locatorEntryArmed
+           }),
+           children: [(0, PU.jsx)(QU, {
+ ... (25 more added lines; see GitHub link above)
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L1405-L1442` → after: `L1722-L1800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R1722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L1722-L1800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/243.js#L1722-L1800) · [Before (L1405-L1442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/243.js#L1405-L1442)

```diff
-   },
-   39235: (UU, oU, yU) => {
-     yU.d(oU, {
-       b: () => OU
-     });
-     var qU = yU(39243),
-       RU = yU(224),
-       DU = yU(6353),
-       VU = yU(39252),
-       kU = yU(39257),
-       MU = yU(39314),
-       ZU = yU(39265),
-       nU = yU(422),
-       TU = yU.n(nU),
-       hU = yU(2794),
-       PU = yU(39312),
- ... (22 more removed lines; see GitHub link above)
+ 
+     function tF(UU) {
+       let {
+         controller: uU
+       } = UU;
+       const FU = (0, AU.h)(Tu, uU.getSnapshot()),
+         {
+           t: tU
+         } = (0, oU.C)(),
+         aU = FU.locators;
+       if (null === aU) return null;
+       const gU = aU.locatorEntries.find((UU => UU.locatorEntryId === FU.selectedId)),
+         pU = FU.notice;
+       return (0, PU.jsxs)(yU, {
+         open: FU.open,
+         onDismiss: uU.dismiss,
+ ... (63 more added lines; see GitHub link above)
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L1445-L1450` → after: `L1803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R1803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L1803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/243.js#L1803) · [Before (L1445-L1450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/243.js#L1445-L1450)

```diff
-         this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new MU.j, this._howl = (0, kU.countDecodesAs)(new DU.Howl({
-           src: [...(0, qU.v)(UU).src],
-           pool: 15
-         }), "sound"), this._howl.once("loaderror", (() => {
-           this._loadFailed = !0
-         }))
+         this.sendMessageToServer = UU, this.replyTimer = null, this.listeners = new Set
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L1452-L1512` → after: `L1805-L1806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R1805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L1805-L1806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/243.js#L1805-L1806) · [Before (L1452-L1512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/243.js#L1452-L1512)

```diff
-       play() {
-         let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         const oU = this._howl.play(VU.b);
-         UU && this._howl.loop(!0, oU);
-         let yU = 1;
-         this._howl.volume(this._volumeMultiplier.getTotalMultipliedVal(), oU);
-         const qU = {
-           stop: () => {
-             var UU;
-             return null === (UU = this.liveHowl()) || void 0 === UU || UU.stop(oU), qU
-           },
-           fade: (UU, yU, RU) => {
-             var DU;
-             return null === (DU = this.liveHowl()) || void 0 === DU || DU.fade(UU, yU, RU, oU), qU
-           },
-           rate: UU => {
- ... (45 more removed lines; see GitHub link above)
+       isPending() {
+         return null !== this.replyTimer
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L1514-L1515` → after: `L1808-L1811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R1808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L1808-L1811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/243.js#L1808-L1811) · [Before (L1514-L1515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/243.js#L1514-L1515)

```diff
-       liveHowl() {
-         return this._unloaded ? null : this._howl
+       send(UU, uU) {
+         return !this.isPending() && (this.replyTimer = setTimeout((() => {
+           this.replyTimer = null, uU(), this.notify()
+         }), gF.d), this.sendMessageToServer(UU), this.notify(), !0)
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L1517-L1518` → after: `L1813-L1814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R1813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L1813-L1814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/243.js#L1813-L1814) · [Before (L1517-L1518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/243.js#L1517-L1518)

```diff
-       loaded() {
-         return "loaded" === this._howl.state()
+       settle() {
+         return null !== this.replyTimer && (clearTimeout(this.replyTimer), this.replyTimer = null, !0)
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L1520-L1523` → after: `L1816-L1819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R1816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L1816-L1819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/243.js#L1816-L1819) · [Before (L1520-L1523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/243.js#L1520-L1523)

```diff
-       unloadOnceIdle() {
-         (0, VU.c)(this._howl, (() => {
-           this._unloaded = !0
-         }))
+       subscribe(UU) {
+         return this.listeners.add(UU), () => {
+           this.listeners.delete(UU)
+         }
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L1525-L1526` → after: `L1821-L1822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R1821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L1821-L1822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/243.js#L1821-L1822) · [Before (L1525-L1526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/243.js#L1525-L1526)

```diff
-       setGlobalVolume(UU) {
-         this._volumeMultiplier.setMultiplierType("globalVolume", UU), this._howl.volume(UU)
+       dispose() {
+         this.settle(), this.listeners.clear()
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L1528-L1555` → after: `L1824-L1825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R1824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L1824-L1825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/243.js#L1824-L1825) · [Before (L1528-L1555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/243.js#L1528-L1555)

```diff
-       _setPannerAttr(UU) {
-         let {
-           id: oU,
-           coneInnerAngle: yU = 360,
-           coneOuterAngle: qU = 360,
-           coneOuterGain: RU = 0,
-           distanceModel: DU = "inverse",
-           maxDistance: VU = 1e3,
-           panningModel: kU = "HRTF",
-           refDistance: MU = PU.i,
-           rolloffFactor: ZU = 1
-         } = UU;
-         const nU = this.liveHowl();
-         if (null === nU) return;
-         nU.pannerAttr({
-           coneOuterAngle: qU
- ... (12 more removed lines; see GitHub link above)
+       notify() {
+         for (const UU of this.listeners) UU()
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L1558-L1629` → after: `L1828-L1874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R1828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L1828-L1874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/243.js#L1828-L1874) · [Before (L1558-L1629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/243.js#L1558-L1629)

```diff
-     const OU = new class {
-       constructor() {
-         this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new CU.e, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, pU.m.subscribe("appManagerUpdated|soundVolume", (UU => {
-           const oU = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
-           for (const yU of oU) yU.setGlobalVolume(UU)
-         }))
-       }
-       play(UU, oU) {
-         var yU;
-         let DU, VU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (yU = (0, hU.g)()) || void 0 === yU ? void 0 : yU.zW,
-           kU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : PU.f,
-           MU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : PU.i,
-           nU = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
-         var pU;
-         (0, hU.g)() ? DU = !!Array.isArray(VU) || (0, ZU.b)(VU) !== (null === (pU = (0, hU.g)()) || void 0 === pU ? void 0 : pU.zW): DU = !1;
-         const mU = (0, qU.l)(UU),
- ... (56 more removed lines; see GitHub link above)
+     var nF = FU(41909);
+     const NF = new Map([
+       ["npc_general", eu],
+       ["npc_tentacle_guy", nF]
+     ]);
+ 
+     function dF(UU) {
+       const uU = NF.get(UU);
+       if (void 0 === uU) return null;
+       const FU = document.createElement("img");
+       return FU.src = uU, FU.alt = "", FU.draggable = !1, FU.style.imageRendering = "pixelated", FU
+     }
+     const AF = function() {
+       let UU, uU = !1,
+         FU = null,
+         NU = null;
+ ... (31 more added lines; see GitHub link above)
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L1631-L1640` → after: `L1876-L1888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R1876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L1876-L1888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/243.js#L1876-L1888) · [Before (L1631-L1640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/243.js#L1631-L1640)

```diff
-           }
-         })
-       }
-       loadSound(UU, oU) {
-         const yU = UU[oU];
-         if (yU) return yU;
-         const RU = this.makeSound(UU, oU);
-         for (const VU of null !== (DU = (0, qU.u)(oU)) && void 0 !== DU ? DU : []) {
-           var DU;
-           UU[VU] || this.makeSound(UU, VU)
+           }), NU = (0, gU.d)(dF)
+         },
+         onReceivedMessageFromServer: (UU, uU) => {
+           "containmentLoadout" === UU ? KU.ro(uU) : "containmentLoadoutClose" === UU ? KU.isOpen() && (KU.close(), (0, nU.l)()) : "containmentCodex" === UU ? xU.ro(uU) : "containmentLocator" === UU && LU.ro(uU)
+         },
+         Bo: () => {
+           uU || aU.d.get("loadingOverlayVisible") || (uU = !0, UU.sendMessageToServer("containmentEntered", null))
+         },
+         onClose: () => {
+           var UU, uU;
+           null === (UU = FU) || void 0 === UU || UU(), FU = null, null === (uU = NU) || void 0 === uU || uU(), NU = null;
+           for (const FU of dU) FU.dispose();
+           WU.dispose()
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/244.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/preprod.bloxd.io/chunks/js/244.js` (58 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/244.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/244.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/244.js#L4)

```diff
-   55772: (UU, oU, yU) => {
+   36783: (UU, uU, FU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/244.js` (Changed code · before: `L6` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7cR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7c) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/244.js#L6-L8) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/244.js#L6)

```diff
-       c: () => DU
+       e: () => aU,
+       g: () => pU,
+       h: () => gU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/244.js` (Changed code · before: `L8-L20` → after: `L10-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7cR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7c) · [After (L10-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/244.js#L10-L39) · [Before (L8-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/244.js#L8-L20)

```diff
-     var qU = yU(68),
-       RU = yU(4404);
- 
-     function DU(UU, oU, yU) {
-       const DU = (0, qU.useRef)(null),
-         {
-           width: VU,
-           height: kU
-         } = (0, RU.e)(UU);
-       (0, qU.useEffect)((() => {
-         const yU = oU(UU.current);
-         return DU.current = yU, () => {
-           yU.close(), DU.current = null
+     var tU = FU(55);
+     const aU = new class {
+       constructor() {
+         this.inFlight = new Map, this.landings = new Map, this.listeners = new Set
+       }
+       getInFlight(UU) {
+         var uU;
+         return null !== (uU = this.inFlight.get(UU)) && void 0 !== uU ? uU : 0
+       }
+       setInFlight(UU, uU) {
+         this.getInFlight(UU) !== uU && (this.inFlight.set(UU, uU), this.notify())
+       }
+       subscribe(UU) {
+         return this.listeners.add(UU), () => {
+           this.listeners.delete(UU)
+         }
+ ... (14 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/244.js` (Changed code · before: `L22-L26` → after: `L41-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7cR41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7c) · [After (L41-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/244.js#L41-L61) · [Before (L22-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/244.js#L22-L26)

```diff
-       }), [UU, oU]), (0, qU.useEffect)((() => {
-         VU <= 0 || kU <= 0 || DU.current.resize(VU, kU)
-       }), [VU, kU]), (0, qU.useEffect)((() => {
-         DU.current.show(yU)
-       }), [yU])
+       }
+       notify() {
+         for (const UU of this.listeners) UU()
+       }
+     };
+ 
+     function gU(UU, uU) {
+       const [FU, gU] = (0, tU.useState)((() => aU.getInFlight(UU)));
+       return (0, tU.useLayoutEffect)((() => {
+         const uU = () => {
+           gU(aU.getInFlight(UU))
+         };
+         return uU(), aU.subscribe(uU)
+       }), [UU]), Math.max(0, uU - FU)
+     }
+ 
+ ... (5 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/244.js` (Changed code · before: `L29` → after: `L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7cR64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7c) · [After (L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/244.js#L64) · [Before (L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/244.js#L29)

```diff
-   55768: (UU, oU, yU) => {
+   42973: (UU, uU, FU) => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/244.js` (Changed code · before: `L31-L33` → after: `L66-L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7cR66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7c) · [After (L66-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/244.js#L66-L188) · [Before (L31-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/244.js#L31-L33)

```diff
-       c: () => hU,
-       f: () => TU,
-       g: () => MU
+       e: () => aU
+     });
+     var tU = FU(42975);
+     async function aU() {
+       const {
+         averageColors: UU
+       } = await FU.e(259).then((() => FU(36979)));
+       return new tU.e(UU)
+     }
+   },
+   42943: (UU, uU, FU) => {
+     FU.d(uU, {
+       c: () => NU
+     });
+     var tU = FU(40031),
+       aU = FU(1424),
+ ... (107 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/244.js` (Changed code · before: `L35-L36` → after: `L190-L452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7cR190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7c) · [After (L190-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/244.js#L190-L452) · [Before (L35-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/244.js#L35-L36)

```diff
-     var qU = yU(40044),
-       RU = yU(41635);
+     const tU = ["market", "demolition", "mining", "woodcutting", "farming"];
+     var aU = FU(55),
+       gU = FU(25),
+       pU = FU(42016),
+       nU = FU(3925),
+       NU = FU(3919),
+       dU = FU(42943),
+       AU = FU(5079);
+     const oU = "greenvilleBackpackView";
+     class WU {
+       constructor(UU, uU) {
+         this.ao = UU, this.onCentredBurst = uU, this.view = null, this.arrivalToken = 0, this.showToken = 0, this.unloadToken = 0, this.burstTimer = null
+       }
+       getView() {
+         return this.view
+       }
+ ... (247 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/244.js` (Changed code · before: `L39-L44` → after: `L455-L485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7cR455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7c) · [After (L455-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/244.js#L455-L485) · [Before (L39-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/244.js#L39-L44)

```diff
-       let [yU, qU, RU] = UU;
-       return [0, .5, 1].map((UU => ({
-         timeFraction: UU,
-         rotation: {
-           Ro: "catmull-rom-spline",
-           point: [yU, qU, RU + (.5 === UU ? oU : 0)]
+       const FU = UU.getBoundingClientRect(),
+         tU = uU.left + uU.width / 2 - (FU.left + FU.width / 2);
+       return UU.animate([{
+         transform: `translate(${tU}px, ${uU.bottom-FU.bottom}px) scale(${uU.width/FU.width})`
+       }, {
+         transform: "none"
+       }], {
+         duration: 480,
+         easing: "cubic-bezier(0.34, 1.35, 0.64, 1)"
+       })
+     }
+ 
+     function rU(UU) {
+       let {
+         view: uU,
+         bursting: FU,
+ ... (15 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/244.js` (Changed code · before: `L46` → after: `L487-L532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7cR487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7c) · [After (L487-L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/244.js#L487-L532) · [Before (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/244.js#L46)

```diff
-       })))
+       }), [WU, pU, nU]), (0, aU.useLayoutEffect)((() => {
+         if (!FU || (0, AU.e)()) return;
+         const UU = gU.current.animate(jU, {
+           duration: 520,
+           easing: "ease-out"
+         });
+         return () => {
+           UU.cancel()
+         }
+       }), [FU, gU]), (0, zU.createPortal)((0, iU.jsxs)("div", {
+         className: xU()("GreenvilleBackpackSpotlight", {
+           Basket: "basket" === uU.bag,
+           Bursting: FU,
+           Leaving: tU
+         }),
+         role: "status",
+ ... (30 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/244.js` (Changed code · before: `L49` → after: `L543-L547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7cR543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7c) · [After (L543-L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/244.js#L543-L547) · [Before (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/244.js#L49)

```diff
-     function VU(UU, oU, yU) {
+     function XU(UU) {
+       let {
+         x: uU,
+         y: FU
+       } = UU;
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/244.js` (Changed code · before: `L51-L68` → after: `L549-L597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7cR549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7c) · [After (L549-L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/244.js#L549-L597) · [Before (L51-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/244.js#L51-L68)

```diff
-         fU: 3200,
-         loop: !0,
-         oo: {
-           Root: {
-             timeline: [0, .5, 1].map((UU => ({
-               timeFraction: UU,
-               position: {
-                 Ro: "catmull-rom-spline",
-                 point: [0, .5 === UU ? .18 : 0, 0]
-               }
-             })))
-           },
-           HeadMesh: {
-             timeline: [0, .25, .75, 1].map((UU => ({
-               timeFraction: UU,
-               rotation: {
- ... (2 more removed lines; see GitHub link above)
+         x: Math.min(Math.max(uU, 32), window.innerWidth - 32),
+         y: Math.min(Math.max(FU, 32), window.innerHeight - 32)
+       }
+     }
+ 
+     function RU(UU) {
+       let {
+         unload: uU,
+         from: FU
+       } = UU;
+       const tU = (0, bU.b)(),
+         [gU, pU] = (0, aU.useState)([]),
+         [nU, NU] = (0, aU.useState)([]),
+         dU = (0, aU.useRef)(null),
+         oU = (0, aU.useRef)(null === uU || void 0 === uU ? void 0 : uU.token);
+       (0, aU.useLayoutEffect)((() => {
+ ... (33 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/244.js` (Changed code · before: `L70` → after: `L599-L639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7cR599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7c) · [After (L599-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/244.js#L599-L639) · [Before (L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/244.js#L70)

```diff
-             })))
+             }))
+           }(uU, FU.current.getBoundingClientRect());
+           pU((uU => [...uU, ...UU]))
+         }
+       }), [uU]), (0, aU.useEffect)((() => () => {
+         var UU;
+         null === (UU = dU.current) || void 0 === UU || UU.cancel()
+       }), []);
+       const WU = (0, aU.useCallback)(((UU, uU) => {
+           var FU;
+           null !== uU && void 0 !== uU && uU.slot && (null === (FU = dU.current) || void 0 === FU || FU.cancel(), dU.current = uU.element.animate(BU, {
+             duration: 200,
+             easing: "ease-out"
+           }));
+           if (null !== uU && null !== UU.gain) {
+             const FU = uU.element.getBoundingClientRect(),
+ ... (25 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/244.js` (Changed code · before: `L72-L73` → after: `L641-L642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7cR641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7c) · [After (L641-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/244.js#L641-L642) · [Before (L72-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/244.js#L72-L73)

```diff
-           ArmLeftMesh: {
-             timeline: DU(UU, yU)
+           onAnimationEnd: () => {
+             KU(UU.id)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/244.js` (Changed code · before: `L75-L76` → after: `L644-L727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7cR644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7c) · [After (L644-L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/244.js#L644-L727) · [Before (L75-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/244.js#L75-L76)

```diff
-           ArmRightMesh: {
-             timeline: DU(oU, -yU)
+           children: ["+", UU.count, (0, iU.jsx)("div", {
+             className: "GreenvilleBackpackGainIcon",
+             children: (0, iU.jsx)(eU.e, {
+               itemName: UU.item,
+               amount: 0
+             })
+           })]
+         }, UU.id)))]
+       }), document.body)
+     }
+ 
+     function fU(UU, uU, FU) {
+       let {
+         x: tU,
+         y: aU
+       } = UU;
+ ... (68 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/244.js` (Changed code · before: `L79` → after: `L732-L739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7cR732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7c) · [After (L732-L739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/244.js#L732-L739) · [Before (L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/244.js#L79)

```diff
-       }
+       }), [uU, FU]), (0, iU.jsx)("div", {
+         ref: tU,
+         className: "GreenvilleBackpackFlyingOut",
+         children: (0, iU.jsx)(eU.e, {
+           itemName: uU.item,
+           amount: 0
+         })
+       })
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/244.js` (Changed code · before: `L81-L93` → after: `L741-L758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7cR741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7c) · [After (L741-L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/244.js#L741-L758) · [Before (L81-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/244.js#L81-L93)

```diff
-     const kU = VU([0, 0, 0], [0, 0, 0], .07),
-       MU = (0, RU.d)((0, qU.h)(kU), "mobIdle"),
-       ZU = VU([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
-       nU = VU([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
-       TU = (0, RU.d)((0, qU.h)(ZU), "gunReady"),
-       hU = (0, RU.d)((0, qU.h)(nU), "gunAimed")
-   },
-   41635: (UU, oU, yU) => {
-     yU.d(oU, {
-       d: () => RU,
-       h: () => DU
-     });
-     const qU = new WeakMap;
+     const OU = 1800,
+       TU = [{
+         transform: "scale(1)"
+       }, {
+         transform: "scale(1.12, 0.86)",
+         offset: .3
+       }, {
+         transform: "scale(0.96, 1.05)",
+         offset: .65
+       }, {
+         transform: "scale(1)"
+       }],
+       HU = [{
+         transform: "scale(1.3)"
+       }, {
+         transform: "scale(1)"
+ ... (2 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/244.js` (Changed code · before: `L95-L96` → after: `L760-L771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7cR760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7c) · [After (L760-L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/244.js#L760-L771) · [Before (L95-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/244.js#L95-L96)

```diff
-     function RU(UU, oU) {
-       return qU.set(UU, oU), UU
+     function wU(UU) {
+       let {
+         controller: uU
+       } = UU;
+       (0, qU.h)(oU, null), (0, aU.useEffect)(hU, []);
+       const FU = uU.getView();
+       return null === FU ? null : (0, iU.jsx)(LU.g, {
+         placement: "bottomLeft",
+         children: (0, iU.jsx)(YU, {
+           view: FU
+         })
+       })
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/244.js` (Changed code · before: `L100-L101` → after: `L775-L932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7cR775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7c) · [After (L775-L932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/244.js#L775-L932) · [Before (L100-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/244.js#L100-L101)

```diff
-       var oU;
-       return null !== (oU = qU.get(UU)) && void 0 !== oU ? oU : null
+       let {
+         view: uU
+       } = UU;
+       const FU = (0, bU.b)(),
+         [tU, gU] = (0, aU.useState)([]),
+         pU = (0, aU.useRef)(null),
+         nU = (0, aU.useRef)(null),
+         NU = (0, aU.useRef)(null),
+         dU = (0, aU.useRef)(null),
+         oU = (0, aU.useRef)([]),
+         WU = (0, aU.useRef)({
+           arrival: uU.arrival,
+           showToken: uU.showToken
+         }),
+         {
+           arrival: KU,
+ ... (142 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/244.js` (Changed code · before: `L103-L110` → after: `L934-L1020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7cR934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7c) · [After (L934-L1020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/244.js#L934-L1020) · [Before (L103-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/244.js#L103-L110)

```diff
-   },
-   36505: (UU, oU, yU) => {
-     yU.d(oU, {
-       c: () => kU,
-       d: () => RU,
-       e: () => TU
-     });
-     var qU = yU(1913);
+ 
+     function VU(UU) {
+       let {
+         shards: uU,
+         shardsPerItem: FU
+       } = UU;
+       return (0, iU.jsx)("div", {
+         className: "GreenvilleBackpackShards",
+         children: Array.from({
+           length: FU
+         }, ((UU, FU) => (0, iU.jsx)("span", {
+           className: xU()("GreenvilleBackpackShard", {
+             Filled: FU < uU
+           })
+         }, FU)))
+       })
+ ... (71 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/244.js` (Changed code · before: `L114-L117` → after: `L1024-L1031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7cR1024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7c) · [After (L1024-L1031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/244.js#L1024-L1031) · [Before (L114-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/244.js#L114-L117)

```diff
-       return {
-         ...kU.store,
-         yaw: kU.store.yaw + (null !== (oU = qU.c[UU].previewYaw) && void 0 !== oU ? oU : 0)
-       }
+       let {
+         sounds: FU
+       } = UU;
+       const tU = null === (uU = (0, uu.i)("currencyAmounts")) || void 0 === uU ? void 0 : uU[tu];
+       return !tU || tU.hidden ? null : (0, iU.jsx)(Au, {
+         gold: tU.amount,
+         sounds: FU
+       })
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/244.js` (Changed code · before: `L119-L135` → after: `L1033-L1070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7cR1033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7c) · [After (L1033-L1070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/244.js#L1033-L1070) · [Before (L119-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/244.js#L119-L135)

```diff
-     const DU = {
-         yaw: .61 * Math.PI,
-         pitch: Math.PI / 2.05,
-         radius: 30,
-         target: [0, 0, 0]
-       },
-       VU = {
-         ...DU,
-         radius: 33,
-         target: [0, 3.9, 0]
-       },
-       kU = {
-         player: DU,
-         store: VU,
-         showcase: {
-           ...VU,
- ... (1 more removed lines; see GitHub link above)
+ 
+     function Au(UU) {
+       let {
+         gold: uU,
+         sounds: FU
+       } = UU;
+       const tU = (0, bU.b)(),
+         [gU, pU] = (0, aU.useState)([]),
+         nU = (0, aU.useRef)(null),
+         NU = (0, aU.useRef)(null),
+         dU = (0, aU.useRef)(null),
+         oU = (0, aU.useRef)(null),
+         WU = (0, aU.useRef)(uU);
+       (0, aU.useLayoutEffect)((() => {
+         const UU = uU - WU.current;
+         if (WU.current = uU, !(UU <= 0) && (FU.onGain(), !tU && !(0, AU.e)())) {
+ ... (22 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/244.js` (Changed code · before: `L137` → after: `L1072-L1123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7cR1072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7c) · [After (L1072-L1123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/244.js#L1072-L1123) · [Before (L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/244.js#L137)

```diff
-       };
+       }), [uU]), (0, aU.useEffect)((() => () => {
+         var UU;
+         null === (UU = dU.current) || void 0 === UU || UU.cancel()
+       }), []), (0, aU.useLayoutEffect)((() => () => {
+         Fu.e.setInFlight(tu, 0)
+       }), []);
+       const KU = (0, aU.useCallback)(((UU, uU) => {
+           oU.current = uU, FU.onCoinLanded(UU.step, UU.steps), pU((uU => uU.filter((uU => {
+             let {
+               id: FU
+             } = uU;
+             return FU !== UU.id
+           }))))
+         }), [FU]),
+         xU = gU.length,
+         LU = (0, aU.useRef)(xU);
+ ... (36 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/244.js` (Changed code · before: `L139-L142` → after: `L1125-L1199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7cR1125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7c) · [After (L1125-L1199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/244.js#L1125-L1199) · [Before (L139-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/244.js#L139-L142)

```diff
-     function MU(UU, oU) {
-       UU instanceof Promise ? UU.then(oU).catch((UU => {
-         console.error("Couldn't open the preview", UU)
-       })) : oU(UU)
+     function ou(UU) {
+       let {
+         coin: uU,
+         target: FU,
+         onLanded: tU
+       } = UU;
+       const gU = (0, aU.useRef)(null),
+         [pU] = (0, aU.useState)((() => Fu.e.getLanding(tu))),
+         [nU, NU] = (0, aU.useState)(null !== pU);
+       return (0, aU.useEffect)((() => {
+         const UU = (null !== pU && void 0 !== pU ? pU : FU.current).getBoundingClientRect(),
+           {
+             burst: aU
+           } = uU,
+           nU = window.innerWidth / 2,
+           dU = window.innerHeight / 2,
+ ... (59 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/244.js` (Changed code · before: `L146-L148` → after: `L1204-L1206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7cR1204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7c) · [After (L1204-L1206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/244.js#L1204-L1206) · [Before (L146-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/244.js#L146-L148)

```diff
-         this.opened = null, this.view = null, this.size = null, this.closed = !1, MU(UU, (UU => {
-           this.closed ? UU.close() : (this.opened = UU, null !== this.size && UU.resize(this.size.width, this.size.height), null !== this.view && UU.show(this.view))
-         }))
+         this.onTimedOut = UU, this.timer = null, this.onTimeout = () => {
+           this.timer = null, this.onTimedOut()
+         }
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/244.js` (Changed code · before: `L150-L152` → after: `L1208-L1210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7cR1208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7c) · [After (L1208-L1210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/244.js#L1208-L1210) · [Before (L150-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/244.js#L150-L152)

```diff
-       show(UU) {
-         var oU;
-         this.view = UU, null === (oU = this.opened) || void 0 === oU || oU.show(UU)
+       start() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Wu.d;
+         this.timer ??= setTimeout(this.onTimeout, UU)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/244.js` (Changed code · before: `L154-L159` → after: `L1212-L1213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7cR1212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7c) · [After (L1212-L1213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/244.js#L1212-L1213) · [Before (L154-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/244.js#L154-L159)

```diff
-       resize(UU, oU) {
-         var yU;
-         this.size = {
-           width: UU,
-           height: oU
-         }, null === (yU = this.opened) || void 0 === yU || yU.resize(UU, oU)
+       restart() {
+         this.stop(), this.start()
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/244.js` (Changed code · before: `L161-L163` → after: `L1215-L1216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7cR1215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7c) · [After (L1215-L1216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/244.js#L1215-L1216) · [Before (L161-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/244.js#L161-L163)

```diff
-       close() {
-         var UU;
-         this.closed = !0, null === (UU = this.opened) || void 0 === UU || UU.close(), this.opened = null
+       stop() {
+         null !== this.timer && (clearTimeout(this.timer), this.timer = null)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/244.js` (Changed code · before: `L167-L170` → after: `L1220-L1225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7cR1220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7c) · [After (L1220-L1225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/244.js#L1220-L1225) · [Before (L167-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/244.js#L167-L170)

```diff
-       constructor(UU) {
-         this.ready = void 0, this.opened = null, this.size = null, this.closed = !1, this.ready = Promise.resolve(UU).then((UU => UU.ready)), MU(UU, (UU => {
-           this.closed ? UU.close() : (this.opened = UU, null !== this.size && UU.resize(...this.size))
-         }))
+       constructor(UU, uU) {
+         this.send = UU, this.onAnswersTimedOut = uU, this.unanswered = [], this.nextId = 0, this.answerTimer = void 0, this.onAnswerTimeout = () => {
+           const UU = performance.now();
+           for (; this.unanswered.length > 0 && UU - this.unanswered[0].sentAtMs >= Wu.d;) this.unanswered.shift();
+           this.waitForOldest(), this.onAnswersTimedOut()
+         }, this.answerTimer = new Ku(this.onAnswerTimeout)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/244.js` (Changed code · before: `L172-L173` → after: `L1227-L1233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7cR1227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7c) · [After (L1227-L1233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/244.js#L1227-L1233) · [Before (L172-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/244.js#L172-L173)

```diff
-       get dev() {
-         return this.opened.dev
+       getPending() {
+         return this.unanswered.map((UU => {
+           let {
+             request: uU
+           } = UU;
+           return uU
+         }))
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/244.js` (Changed code · before: `L175-L177` → after: `L1235-L1236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7cR1235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7c) · [After (L1235-L1236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/244.js#L1235-L1236) · [Before (L175-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/244.js#L175-L177)

```diff
-       isReady() {
-         var UU, oU;
-         return null !== (UU = null === (oU = this.opened) || void 0 === oU ? void 0 : oU.isReady()) && void 0 !== UU && UU
+       zo() {
+         return 0 === this.unanswered.length
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/244.js` (Changed code · before: `L179-L181` → after: `L1238-L1244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7cR1238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7c) · [After (L1238-L1244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/244.js#L1238-L1244) · [Before (L179-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/244.js#L179-L181)

```diff
-       setCosmetic(UU, oU) {
-         var yU;
-         null === (yU = this.opened) || void 0 === yU || yU.setCosmetic(UU, oU)
+       push(UU) {
+         const uU = this.nextId++;
+         this.unanswered.push({
+           request: UU,
+           id: uU,
+           sentAtMs: performance.now()
+         }), this.answerTimer.start(), this.send(UU, uU)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/244.js` (Changed code · before: `L183-L185` → after: `L1246-L1252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7cR1246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7c) · [After (L1246-L1252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/244.js#L1246-L1252) · [Before (L183-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/244.js#L183-L185)

```diff
-       setNametag(UU) {
-         var oU;
-         null === (oU = this.opened) || void 0 === oU || oU.setNametag(UU)
+       takeAnswer(UU) {
+         const uU = this.unanswered.findIndex((uU => uU.id === UU));
+         if (-1 === uU) return null;
+         const {
+           request: FU
+         } = this.unanswered[uU];
+         return this.unanswered.splice(0, uU + 1), this.waitForOldest(), FU
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/244.js` (Changed code · before: `L187-L189` → after: `L1254-L1255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7cR1254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7c) · [After (L1254-L1255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/244.js#L1254-L1255) · [Before (L187-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/244.js#L187-L189)

```diff
-       playEmote(UU) {
-         var oU;
-         null === (oU = this.opened) || void 0 === oU || oU.playEmote(UU)
+       clear() {
+         this.unanswered = [], this.answerTimer.stop()
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/244.js` (Changed code · before: `L191-L193` → after: `L1257-L1258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7cR1257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7c) · [After (L1257-L1258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/244.js#L1257-L1258) · [Before (L191-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/244.js#L191-L193)

```diff
-       setOrbit(UU) {
-         var oU;
-         null === (oU = this.opened) || void 0 === oU || oU.setOrbit(UU)
+       waitForOldest() {
+         this.answerTimer.stop(), this.unanswered.length > 0 && this.answerTimer.start(Math.max(0, this.unanswered[0].sentAtMs + Wu.d - performance.now()))
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/244.js` (Changed code · before: `L195-L197` → after: `L1260-L1265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7cR1260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7c) · [After (L1260-L1265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/244.js#L1260-L1265) · [Before (L195-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/244.js#L195-L197)

```diff
-       resetCamera() {
-         var UU;
-         null === (UU = this.opened) || void 0 === UU || UU.resetCamera()
+     }
+     class Lu {
+       constructor(UU, uU, FU) {
+         this.confirmed = UU, this.send = uU, this.onAnswersTimedOut = FU, this.sent = void 0, this.ld = void 0, this.nextId = 0, this.answerTimer = void 0, this.onAnswerTimeout = () => {
+           this.sendHeld() || this.onAnswersTimedOut()
+         }, this.answerTimer = new Ku(this.onAnswerTimeout)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/244.js` (Changed code · before: `L199-L201` → after: `L1267-L1268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7cR1267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7c) · [After (L1267-L1268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/244.js#L1267-L1268) · [Before (L199-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/244.js#L199-L201)

```diff
-       async untilDrawn(UU) {
-         var oU;
-         await this.ready, await (null === (oU = this.opened) || void 0 === oU ? void 0 : oU.untilDrawn(UU))
+       confirm(UU) {
+         this.confirmed = UU
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/244.js` (Changed code · before: `L203-L205` → after: `L1270-L1272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7cR1270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7c) · [After (L1270-L1272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/244.js#L1270-L1272) · [Before (L203-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/244.js#L203-L205)

```diff
-       resize() {
-         for (var UU, oU = arguments.length, yU = new Array(oU), qU = 0; qU < oU; qU++) yU[qU] = arguments[qU];
-         this.size = yU, null === (UU = this.opened) || void 0 === UU || UU.resize(...yU)
+       getLastPending() {
+         var UU, uU;
+         return null !== (UU = this.ld) && void 0 !== UU ? UU : null === (uU = this.sent) || void 0 === uU ? void 0 : uU.hK
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/244.js` (Changed code · before: `L207` → after: `L1274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7cR1274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7c) · [After (L1274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/244.js#L1274) · [Before (L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/244.js#L207)

```diff
-       close() {
+       getLatest() {
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/244.js` (Changed code · before: `L209-L214` → after: `L1276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7cR1276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7c) · [After (L1276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/244.js#L1276) · [Before (L209-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/244.js#L209-L214)

```diff
-         this.closed = !0, null === (UU = this.opened) || void 0 === UU || UU.close(), this.opened = null
-       }
-     }
-     const TU = new class {
-       constructor() {
-         this.host = null, this.makeDefault = null
+         return null !== (UU = this.getLastPending()) && void 0 !== UU ? UU : this.confirmed
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/244.js` (Changed code · before: `L216-L217` → after: `L1278-L1279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7cR1278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7c) · [After (L1278-L1279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/244.js#L1278-L1279) · [Before (L216-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/244.js#L216-L217)

```diff
-       setHost(UU) {
-         this.host = UU
+       zo() {
+         return void 0 === this.sent
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/244.js` (Changed code · before: `L219-L220` → after: `L1281-L1282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7cR1281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7c) · [After (L1281-L1282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/244.js#L1281-L1282) · [Before (L219-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/244.js#L219-L220)

```diff
-       setDefaultHost(UU) {
-         this.makeDefault = UU
+       push(UU) {
+         void 0 === this.sent ? this.sendPick(UU) : this.ld = UU
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/244.js` (Changed code · before: `L222-L233` → after: `L1284-L1286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7cR1284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7c) · [After (L1284-L1286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/244.js#L1284-L1286) · [Before (L222-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/244.js#L222-L233)

```diff
-       current() {
-         if (null === this.host) {
-           if (null === this.makeDefault) throw new Error("no preview host");
-           this.host = this.makeDefault()
-         }
-         return this.host
-       }
-       openMob(UU) {
-         return new ZU(this.current().openMob(UU))
-       }
-       openPet(UU) {
-         return new ZU(this.current().openPet(UU))
+       takeAnswer(UU, uU) {
+         var FU;
+         this.confirmed = uU, UU === (null === (FU = this.sent) || void 0 === FU ? void 0 : FU.id) && (this.answerTimer.stop(), this.sendHeld())
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/244.js` (Changed code · before: `L235-L236` → after: `L1288-L1289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7cR1288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7c) · [After (L1288-L1289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/244.js#L1288-L1289) · [Before (L235-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/244.js#L235-L236)

```diff
-       openMobLineup(UU) {
-         return new ZU(this.current().openMobLineup(UU))
+       clear() {
+         this.sent = void 0, this.ld = void 0, this.answerTimer.stop()
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/244.js` (Changed code · before: `L238-L239` → after: `L1291-L1295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7cR1291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7c) · [After (L1291-L1295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/244.js#L1291-L1295) · [Before (L238-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/244.js#L238-L239)

```diff
-       sharesCharacter() {
-         return !0 === this.current().sharesCharacter
+       sendPick(UU) {
+         this.sent = {
+           hK: UU,
+           id: this.nextId++
+         }, this.answerTimer.restart(), this.send(UU, this.sent.id)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/244.js` (Changed code · before: `L241-L242` → after: `L1297-L1299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7cR1297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7c) · [After (L1297-L1299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/244.js#L1297-L1299) · [Before (L241-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/244.js#L241-L242)

```diff
-       openCharacter(UU, oU) {
-         return new nU(this.current().openCharacter(UU, oU))
+       sendHeld() {
+         const UU = this.ld;
+         return this.sent = void 0, this.ld = void 0, void 0 !== UU && UU !== this.confirmed && (this.sendPick(UU), !0)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/244.js` (Changed code · before: `L254-L255` → after: `L1303-L1308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7cR1303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7c) · [After (L1303-L1308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/244.js#L1303-L1308) · [Before (L254-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/244.js#L254-L255)

```diff
-       constructor(UU) {
-         this.load = UU, this.loaded = null, this.loading = null
+       constructor(UU, uU, FU) {
+         this.closed = UU, this.ao = uU, this.menu = FU, this.view = void 0, this.dismiss = () => {
+           this.closePanel() && this.menu.dismiss()
+         }, this.onMenuClosed = () => {
+           this.closePanel()
+         }, this.view = UU
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/244.js` (Changed code · before: `L257-L260` → after: `L1310-L1311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7cR1310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7c) · [After (L1310-L1311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/244.js#L1310-L1311) · [Before (L257-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/244.js#L257-L260)

```diff
-       run(UU) {
-         return null !== this.loaded ? UU(this.loaded) : (this.loading ??= this.load().then((UU => (this.loaded = UU, UU)), (UU => {
-           throw this.loading = null, UU
-         })), this.loading.then(UU))
+       getView() {
+         return this.view
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/244.js` (Changed code · before: `L262-L265` → after: `L1313-L1314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7cR1313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7c) · [After (L1313-L1314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/244.js#L1313-L1314) · [Before (L262-L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/244.js#L262-L265)

```diff
-     }
-     class DU {
-       constructor() {
-         this.sharesCharacter = !0, this.mobScene = new RU((() => Promise.all([yU.e(90), yU.e(290), yU.e(289), yU.e(315), yU.e(121), yU.e(316), yU.e(94), yU.e(91), yU.e(95), yU.e(313), yU.e(92), yU.e(93), yU.e(323), yU.e(317), yU.e(322), yU.e(320), yU.e(312), yU.e(338), yU.e(286), … [truncated]
+       show(UU) {
+         this.set(UU), this.menu.open(this)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/244.js` (Changed code · before: `L267-L268` → after: `L1316-L1320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7cR1316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7c) · [After (L1316-L1320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/244.js#L1316-L1320) · [Before (L267-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/244.js#L267-L268)

```diff
-       openMob(UU) {
-         return this.mobScene.run((oU => oU.openMobPreview(UU)))
+       close() {
+         this.closePanel() && this.menu.close()
+       }
+       set(UU) {
+         this.view = UU, this.ao(UU)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/244.js` (Changed code · before: `L270-L271` → after: `L1322-L1355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7cR1322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7c) · [After (L1322-L1355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/244.js#L1322-L1355) · [Before (L270-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/244.js#L270-L271)

```diff
-       openPet(UU) {
-         return this.mobScene.run((oU => oU.openPetPreview(UU)))
+       closePanel() {
+         return !!this.view.open && (this.dropPresses(), this.set(this.closed), !0)
+       }
+     }
+     const bu = "greenvilleDepotView",
+       qu = {
+         open: !1,
+         explosives: [],
+         picked: 0,
+         selected: 0,
+         level: 1,
+         line: "demolitionDepotIntro"
+       };
+     class Cu extends eu {
+       constructor(UU, uU, FU) {
+         super(qu, UU, uU), this.picks = void 0, this.select = UU => {
+ ... (18 more added lines; see GitHub link above)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/244.js` (Changed code · before: `L273-L274` → after: `L1357-L1374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7cR1357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7c) · [After (L1357-L1374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/244.js#L1357-L1374) · [Before (L273-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/244.js#L273-L274)

```diff
-       openMobLineup(UU) {
-         return this.mobScene.run((oU => oU.openMobLineupPreview(UU)))
+       ro(UU) {
+         if ("openDepot" === UU[0]) {
+           const uU = UU[4];
+           null !== uU && this.picks.takeAnswer(uU, UU[2]);
+           const FU = this.getView();
+           if (null !== uU && !FU.open) return;
+           this.picks.confirm(UU[2]);
+           const tU = this.picks.getLatest(),
+             aU = !FU.open;
+           this.show({
+             open: !0,
+             explosives: UU[1],
+             picked: tU,
+             selected: aU ? tU : FU.selected,
+             level: UU[3],
+             line: aU ? "demolitionDepotIntro" : FU.line
+ ... (2 more added lines; see GitHub link above)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/244.js` (Changed code · before: `L276-L277` → after: `L1376-L1377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7cR1376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7c) · [After (L1376-L1377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/244.js#L1376-L1377) · [Before (L276-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/244.js#L276-L277)

```diff
-       openCharacter(UU, oU) {
-         return this.characterScene.run((yU => yU.openCharacterPreview(UU, oU)))
+       dropPresses() {
+         this.picks.clear()
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/244.js` (Changed code · before: `L280-L292` → after: `L1380-L1385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7cR1380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7c) · [After (L1380-L1385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/244.js#L1380-L1385) · [Before (L280-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/244.js#L280-L292)

```diff
-     qU.e.setDefaultHost((() => new DU))
-   },
-   56206: (UU, oU, yU) => {
-     yU.r(oU), yU.d(oU, {
-       FrontlineMvpLineup: () => TU
-     });
-     var qU = yU(68),
-       RU = yU(1350),
-       DU = yU.n(RU),
-       VU = yU(36501),
-       kU = yU(55768),
-       MU = yU(55772),
-       ZU = yU(1548);
+     var vu = FU(1712),
+       iu = FU(1796),
+       su = FU(36762),
+       Gu = FU(5294),
+       Pu = FU(2363),
+       hu = FU(6043);
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/244.js` (Changed code · before: `L295-L297` → after: `L1388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7cR1388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7c) · [After (L1388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/244.js#L1388) · [Before (L295-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/244.js#L295-L297)

```diff
-       return VU.f.openMobLineup(UU)
-     }
-     const TU = (0, qU.memo)((function(UU) {
+       var uU;
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/244.js` (Changed code · before: `L299` → after: `L1390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7cR1390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7c) · [After (L1390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/244.js#L1390) · [Before (L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/244.js#L299)

```diff
-         players: oU,
+         item: FU,
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/244.js` (Changed code · before: `L302-L326` → after: `L1393-L1911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7cR1393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7c) · [After (L1393-L1911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/244.js#L1393-L1911) · [Before (L302-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/244.js#L302-L326)

```diff
-       const RU = (0, qU.useRef)(null),
-         VU = (0, qU.useMemo)((() => oU.map((UU => {
-           let {
-             cosmetics: oU,
-             size: yU,
-             heldGun: qU
-           } = UU;
-           return {
-             cosmetics: oU,
-             size: yU,
-             sG: qU.name,
-             animation: qU.aimed ? kU.c : kU.f
-           }
-         }))), [oU]),
-         TU = function(UU) {
-           const [oU, yU] = (0, qU.useState)([]);
- ... (9 more removed lines; see GitHub link above)
+       return (0, iU.jsx)(Pu.c, {
+         className: tU,
+         text: null !== (uU = (0, su.displayNameOf)((0, Gu.c)(FU))) && void 0 !== uU ? uU : FU
+       })
+     }
+ 
+     function yu(UU) {
+       let {
+         item: uU
+       } = UU;
+       return (0, iU.jsx)(eU.e, {
+         itemName: uU,
+         amount: 0
+       })
+     }
+ 
+ ... (503 more added lines; see GitHub link above)
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/244.js` (Changed code · before: `L328-L329` → after: `L1913-L1978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7cR1913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7c) · [After (L1913-L1978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/244.js#L1913-L1978) · [Before (L328-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/244.js#L328-L329)

```diff
-             return () => {
-               for (const UU of oU) window.clearTimeout(UU)
+             return void 0 === gU ? UU : [uU, Math.max(0, FU - gU[1]), aU]
+           }))
+         }
+       }(UU, uU.slot) : "track" === uU.action ? {
+         ...UU,
+         tracked: uU.slot
+       } : {
+         ...UU,
+         delivering: [...UU.delivering, uU.slot]
+       }
+     }
+     const wu = "greenvilleLumberMillView",
+       Yu = "greenvilleLumberTrackerView";
+     class Vu extends eu {
+       constructor(UU, uU, FU, tU) {
+         super(Tu, UU, FU), this.publishTracker = uU, this.board = null, this.commands = void 0, this.tracker = null, this.tab = "orders", this.selectedSlot = 0, this.selectedWood = 0, this.line = Ou, this.selectTab = UU => {
+ ... (50 more added lines; see GitHub link above)
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/244.js` (Changed code · before: `L331-L341` → after: `L1980-L7374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7cR1980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7c) · [After (L1980-L7374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/244.js#L1980-L7374) · [Before (L331-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/244.js#L331-L341)

```diff
-           }), [UU]), oU
-         }(oU),
-         hU = (0, qU.useMemo)((() => ({
-           figures: VU,
-           shown: TU
-         })), [VU, TU]);
-       return (0, MU.c)(RU, nU, hU), (0, ZU.jsx)("div", {
-         className: DU()("MobPreview", yU),
-         ref: RU
-       })
-     }))
+           }(UU, uU))
+         }), this.onAnswersTimedOut)
+       }
+       getTracker() {
+         return this.tracker
+       }
+       ro(UU) {
+         if ("open" === UU[0]) {
+           const FU = UU[5],
+             tU = null === FU ? null : this.commands.takeAnswer(FU),
+             aU = !this.getView().open;
+           if (null !== FU && aU) return;
+           if (aU) this.onReopened(UU);
+           else if (null !== tU) {
+             var uU;
+             this.line = null !== (uU = function(UU, uU, FU) {
+ ... (5379 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/245.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/preprod.bloxd.io/chunks/js/245.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-450d163292eddbdaad32f246223d671a6b93a668b9dcde03c07c8a9c54ab19ad)

#### 1. `bundles/preprod.bloxd.io/chunks/js/245.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-450d163292eddbdaad32f246223d671a6b93a668b9dcde03c07c8a9c54ab19adR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-450d163292eddbdaad32f246223d671a6b93a668b9dcde03c07c8a9c54ab19ad) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/245.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/245.js#L2)

```diff
- export const ids = [245];
+ export const ids = [245, 271];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/245.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-450d163292eddbdaad32f246223d671a6b93a668b9dcde03c07c8a9c54ab19adR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-450d163292eddbdaad32f246223d671a6b93a668b9dcde03c07c8a9c54ab19ad) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/245.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/245.js#L4)

```diff
-   55979: (UU, oU, yU) => {
+   39089: (UU, uU, FU) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/245.js` (Changed code · before: `L6` → after: `L6-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-450d163292eddbdaad32f246223d671a6b93a668b9dcde03c07c8a9c54ab19adR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-450d163292eddbdaad32f246223d671a6b93a668b9dcde03c07c8a9c54ab19ad) · [After (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/245.js#L6-L10) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/245.js#L6)

```diff
-       MobPreview: () => TU
+       capturePreviewPicture: () => lU,
+       holdPreviewsLow: () => pU.g,
+       openLiveFigure: () => fU,
+       pageRenderBackend: () => rU.z,
+       rasterNametag: () => mU
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/245.js` (Changed code · before: `L8-L19` → after: `L12-L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-450d163292eddbdaad32f246223d671a6b93a668b9dcde03c07c8a9c54ab19adR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-450d163292eddbdaad32f246223d671a6b93a668b9dcde03c07c8a9c54ab19ad) · [After (L12-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/245.js#L12-L199) · [Before (L8-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/245.js#L8-L19)

```diff
-     var qU = yU(68),
-       RU = yU(1350),
-       DU = yU.n(RU),
-       VU = yU(55772),
-       kU = yU(36501),
-       MU = yU(55768),
-       ZU = yU(1548);
- 
-     function nU(UU) {
-       return kU.f.openMob(UU)
-     }
-     const TU = (0, qU.memo)((function(UU) {
+     var tU = FU(1487),
+       aU = FU(4089),
+       gU = FU(36805),
+       pU = FU(39097),
+       nU = FU(39100),
+       NU = FU(4445),
+       dU = FU(39105),
+       AU = FU(39114),
+       oU = FU(39200),
+       WU = FU(5475);
+     var KU = FU(5501);
+     var xU = FU(5492);
+     const LU = new(FU(39243).d)(new URL(FU.p + FU.u(43), FU.b), {
+       name: "figurePictureWorker",
+       type: "module"
+     });
+ ... (172 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/245.js` (Changed code · before: `L21-L24` → after: `L201-L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-450d163292eddbdaad32f246223d671a6b93a668b9dcde03c07c8a9c54ab19adR201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-450d163292eddbdaad32f246223d671a6b93a668b9dcde03c07c8a9c54ab19ad) · [After (L201-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/245.js#L201-L202) · [Before (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/245.js#L21-L24)

```diff
-         mobType: oU,
-         variation: yU = null,
-         animation: RU = MU.g,
-         className: kU
+         canvas: uU,
+         width: FU
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/245.js` (Changed code · before: `L26-L36` → after: `L204-L454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-450d163292eddbdaad32f246223d671a6b93a668b9dcde03c07c8a9c54ab19adR204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-450d163292eddbdaad32f246223d671a6b93a668b9dcde03c07c8a9c54ab19ad) · [After (L204-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/245.js#L204-L454) · [Before (L26-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/245.js#L26-L36)

```diff
-       const TU = (0, qU.useRef)(null),
-         hU = (0, qU.useMemo)((() => ({
-           mobType: oU,
-           variation: yU,
-           animation: RU
-         })), [oU, yU, RU]);
-       return (0, VU.c)(TU, nU, hU), (0, ZU.jsx)("div", {
-         className: DU()("MobPreview", kU),
-         ref: TU
-       })
-     }))
+       if (0 === FU || 0 === uU.height) return null;
+       const tU = Math.min(1, cU / uU.height);
+       return {
+         width: Math.max(1, Math.round(FU * tU)),
+         height: Math.max(1, Math.round(uU.height * tU))
+       }
+     }
+ 
+     function QU(UU) {
+       const uU = jU(UU);
+       if (null === uU) return null;
+       const {
+         canvas: FU,
+         x: tU,
+         width: aU
+       } = UU, gU = document.createElement("canvas");
+ ... (235 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/245.js` (Changed code · before: `L38` → after: `L456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-450d163292eddbdaad32f246223d671a6b93a668b9dcde03c07c8a9c54ab19adR456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-450d163292eddbdaad32f246223d671a6b93a668b9dcde03c07c8a9c54ab19ad) · [After (L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/245.js#L456) · [Before (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/245.js#L38)

```diff
-   55772: (UU, oU, yU) => {
+   36814: (UU, uU, FU) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/245.js` (Changed code · before: `L40` → after: `L458-L460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-450d163292eddbdaad32f246223d671a6b93a668b9dcde03c07c8a9c54ab19adR458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-450d163292eddbdaad32f246223d671a6b93a668b9dcde03c07c8a9c54ab19ad) · [After (L458-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/245.js#L458-L460) · [Before (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/245.js#L40)

```diff
-       c: () => DU
+       e: () => nU,
+       h: () => aU,
+       i: () => oU
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/245.js` (Changed code · before: `L42-L128` → after: `L462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-450d163292eddbdaad32f246223d671a6b93a668b9dcde03c07c8a9c54ab19adR462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-450d163292eddbdaad32f246223d671a6b93a668b9dcde03c07c8a9c54ab19ad) · [After (L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/245.js#L462) · [Before (L42-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/245.js#L42-L128)

```diff
-     var qU = yU(68),
-       RU = yU(4404);
- 
-     function DU(UU, oU, yU) {
-       const DU = (0, qU.useRef)(null),
-         {
-           width: VU,
-           height: kU
-         } = (0, RU.e)(UU);
-       (0, qU.useEffect)((() => {
-         const yU = oU(UU.current);
-         return DU.current = yU, () => {
-           yU.close(), DU.current = null
-         }
-       }), [UU, oU]), (0, qU.useEffect)((() => {
-         VU <= 0 || kU <= 0 || DU.current.resize(VU, kU)
- ... (71 more removed lines; see GitHub link above)
+     var tU = FU(1906);
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/245.js` (Changed code · before: `L134` → after: `L468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-450d163292eddbdaad32f246223d671a6b93a668b9dcde03c07c8a9c54ab19adR468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-450d163292eddbdaad32f246223d671a6b93a668b9dcde03c07c8a9c54ab19ad) · [After (L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/245.js#L468) · [Before (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/245.js#L134)

```diff
-         yaw: kU.store.yaw + (null !== (oU = qU.c[UU].previewYaw) && void 0 !== oU ? oU : 0)
+         yaw: nU.store.yaw + (null !== (uU = tU.e[UU].previewYaw) && void 0 !== uU ? uU : 0)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/245.js` (Changed code · before: `L264` → after: `L598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-450d163292eddbdaad32f246223d671a6b93a668b9dcde03c07c8a9c54ab19adR598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-450d163292eddbdaad32f246223d671a6b93a668b9dcde03c07c8a9c54ab19ad) · [After (L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/245.js#L598) · [Before (L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/245.js#L264)

```diff
-   36501: (UU, oU, yU) => {
+   36805: (UU, uU, FU) => {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/245.js` (Changed code · before: `L266-L268` → after: `L600-L602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-450d163292eddbdaad32f246223d671a6b93a668b9dcde03c07c8a9c54ab19adR600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-450d163292eddbdaad32f246223d671a6b93a668b9dcde03c07c8a9c54ab19ad) · [After (L600-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/245.js#L600-L602) · [Before (L266-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/245.js#L266-L268)

```diff
-       b: () => qU.c,
-       d: () => qU.d,
-       f: () => qU.e
+       c: () => tU.e,
+       g: () => tU.h,
+       i: () => tU.i
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/245.js` (Changed code · before: `L270` → after: `L604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-450d163292eddbdaad32f246223d671a6b93a668b9dcde03c07c8a9c54ab19adR604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-450d163292eddbdaad32f246223d671a6b93a668b9dcde03c07c8a9c54ab19ad) · [After (L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/245.js#L604) · [Before (L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/245.js#L270)

```diff
-     var qU = yU(36505);
+     var tU = FU(36814);
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/245.js` (Changed code · before: `L283` → after: `L617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-450d163292eddbdaad32f246223d671a6b93a668b9dcde03c07c8a9c54ab19adR617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-450d163292eddbdaad32f246223d671a6b93a668b9dcde03c07c8a9c54ab19ad) · [After (L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/245.js#L617) · [Before (L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/245.js#L283)

```diff
-         this.sharesCharacter = !0, this.mobScene = new RU((() => Promise.all([yU.e(90), yU.e(290), yU.e(289), yU.e(315), yU.e(121), yU.e(316), yU.e(94), yU.e(91), yU.e(95), yU.e(313), yU.e(92), yU.e(93), yU.e(323), yU.e(317), yU.e(322), yU.e(320), yU.e(312), yU.e(338), yU.e(286), … [truncated]
+         this.sharesCharacter = !0, this.mobScene = new aU((() => Promise.all([FU.e(92), FU.e(292), FU.e(291), FU.e(316), FU.e(123), FU.e(317), FU.e(96), FU.e(93), FU.e(97), FU.e(314), FU.e(94), FU.e(95), FU.e(324), FU.e(318), FU.e(323), FU.e(321), FU.e(313), FU.e(341), FU.e(288), … [truncated]
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/245.js` (Changed code · before: `L298` → after: `L632-L895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-450d163292eddbdaad32f246223d671a6b93a668b9dcde03c07c8a9c54ab19adR632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-450d163292eddbdaad32f246223d671a6b93a668b9dcde03c07c8a9c54ab19ad) · [After (L632-L895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/245.js#L632-L895) · [Before (L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/245.js#L298)

```diff
-     qU.e.setDefaultHost((() => new DU))
+     tU.i.setDefaultHost((() => new gU))
+   },
+   39100: (UU, uU, FU) => {
+     FU.d(uU, {
+       e: () => tU,
+       f: () => gU
+     });
+     const tU = 4e5,
+       aU = 2;
+ 
+     function gU(UU, uU, FU) {
+       let [gU, pU] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [UU, uU], nU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : tU, NU = Math.min(Number.isFinite(FU) && FU > 0 ? FU : 1, aU);
+       const dU = Math.max(0, gU, UU) * Math.max(0, pU, uU) * NU * NU;
+       return dU > nU && (NU *= Math.sqrt(nU / dU)), [Math.max(1, Math.floor(Math.max(0, UU) * NU)), Math.max(1, Math.floor(Math.max(0, uU) * NU))]
+     }
+   },
+ ... (248 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/246.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/preprod.bloxd.io/chunks/js/246.js` (41 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768)

#### 1. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/246.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/246.js#L4)

```diff
-   39223: (UU, oU, yU) => {
+   39642: (UU, uU, FU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/246.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/246.js#L6)

```diff
-       default: () => yo
+       GiftOpening: () => pu
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L8-L12` → after: `L8-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L8-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/246.js#L8-L27) · [Before (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/246.js#L8-L12)

```diff
-     var qU = yU(68);
-     const RU = "newPlayerDeal",
-       DU = 36e5,
-       VU = [4, 12, 20, 20, 30];
-     const kU = 12 * DU;
+     var tU = FU(55),
+       aU = FU(1331),
+       gU = FU.n(aU),
+       pU = FU(1424),
+       nU = FU(22),
+       NU = FU(1833),
+       dU = FU(36805),
+       AU = FU(6043),
+       oU = FU(1796),
+       WU = FU(1712),
+       KU = FU(3826),
+       xU = FU(4220),
+       LU = FU(3763),
+       eU = FU(1342),
+       bU = FU(5121),
+       qU = FU(1548);
+ ... (4 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L15` → after: `L30-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L30-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/246.js#L30-L93) · [Before (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/246.js#L15)

```diff
-       return UU - kU
+       let {
+         wrap: uU,
+         className: FU,
+         rootRef: tU,
+         bodyRef: aU,
+         lidRef: pU,
+         seamRef: nU
+       } = UU;
+       const NU = CU[uU];
+       return (0, qU.jsxs)("div", {
+         className: gU()("GiftBox", `GiftBoxWrap_${uU}`, FU),
+         ref: tU,
+         children: [(0, qU.jsx)("div", {
+           className: "GiftBoxPlinth"
+         }), (0, qU.jsxs)("div", {
+           className: "GiftBoxBody",
+ ... (48 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L18-L20` → after: `L99-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L99-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/246.js#L99-L107) · [Before (L18-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/246.js#L18-L20)

```diff
-     function ZU(UU, oU, yU) {
-       const qU = MU(yU);
-       return oU >= qU && oU < yU && (null === UU.lastShownAt || UU.lastShownAt < qU)
+     function PU(UU, uU) {
+       const [FU] = uU.cosmeticPacks;
+       return void 0 !== FU ? (0, GU.k)(FU) : uU.superDays > 0 ? UU("paymentHistory:superRankDays", {
+         count: uU.superDays
+       }) : uU.hyperDays > 0 ? UU("paymentHistory:hyperRankDays", {
+         count: uU.hyperDays
+       }) : UU("paymentHistory:premiumCurrency", {
+         count: uU.premiumCurrency
+       })
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L23` → after: `L110-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L110-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/246.js#L110-L111) · [Before (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/246.js#L23)

```diff
-     function nU(UU, oU) {
+     function hU(UU) {
+       var uU, FU;
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L25-L31` → after: `L113-L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L113-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/246.js#L113-L124) · [Before (L25-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/246.js#L25-L31)

```diff
-         arrival: yU,
-         now: qU,
-         endsAt: RU,
-         playedOnDevice: kU
-       } = oU;
-       return !(qU >= RU || !kU) && (!(!ZU(UU, qU, RU) && 0 !== UU.shownCount && null !== UU.lastShownAt) || "open" === yU && qU - UU.lastShownAt >= (MU = UU.shownCount, VU[Math.min(Math.max(MU, 1), VU.length) - 1] * DU));
-       var MU
+         t: tU
+       } = (0, pU.C)(), aU = sU.p.find((uU => uU.id === UU.message));
+       return {
+         message: void 0 === aU ? null : tU(aU.key, {
+           name: UU.recipientName,
+           level: null !== (uU = UU.senderLevel) && void 0 !== uU ? uU : 1,
+           tier: null !== (FU = UU.tierLabel) && void 0 !== FU ? FU : ""
+         }),
+         level: null === UU.senderLevel || "levelFlex" === (null === aU || void 0 === aU ? void 0 : aU.kind) ? null : tU("giftOpening:gifterLevel", {
+           level: UU.senderLevel
+         })
+       }
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L63-L65` → after: `L129-L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L129-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/246.js#L129-L130) · [Before (L63-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/246.js#L63-L65)

```diff
-         shownView: oU,
-         close: yU,
-         shownAt: RU
+         gift: uU,
+         shown: FU
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L69-L86` → after: `L134-L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L134-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/246.js#L134-L137) · [Before (L69-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/246.js#L69-L86)

```diff
-       } = (0, HU.J)(), VU = (0, QU.O)(), {
-         purchaseUnderWay: kU,
-         notice: MU,
-         needsLogin: ZU,
-         buyPack: nU
-       } = (0, vU.c)("popup", (() => {
-         yU(!1)
-       })), TU = null === VU;
-       (0, qU.useEffect)((() => {
-         TU && yU(!1)
-       }), [TU, yU]);
-       const hU = null !== VU && void 0 !== VU ? VU : oU;
-       (0, qU.useLayoutEffect)((() => {
-         RU.current = performance.now()
-       }), [RU]);
-       const PU = UU => {
- ... (2 more removed lines; see GitHub link above)
+       } = (0, pU.C)(), {
+         message: aU,
+         level: nU
+       } = hU(uU);
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L88` → after: `L139-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L139-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/246.js#L139-L141) · [Before (L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/246.js#L88)

```diff
-         className: "NewPlayerDealPopup",
+         className: gU()("GiftOpeningCard", {
+           GiftOpeningCardShown: FU
+         }),
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L90-L118` → after: `L143-L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L143-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/246.js#L143-L150) · [Before (L90-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/246.js#L90-L118)

```diff
-           className: "NewPlayerDealPopupTitle",
-           children: DU("newPlayerDeal:title")
-         }), (0, tU.jsx)("div", {
-           className: "NewPlayerDealPopupSub",
-           children: DU("newPlayerDeal:samePrice")
-         }), (0, tU.jsx)(NU.e, {
-           className: "NewPlayerDealClockBig",
-           endsAt: hU.endsAt
-         }), (0, tU.jsx)(NU.g, {
-           view: hU,
-           needsLogin: ZU,
-           busy: kU,
-           highlight: null,
-           onBuy: UU => {
-             PU((() => {
-               nU(hU, UU)
- ... (13 more removed lines; see GitHub link above)
+           className: "GiftOpeningItem SmallTextBold",
+           children: PU(tU, uU.items)
+         }), null !== aU && (0, qU.jsx)("div", {
+           className: "GiftOpeningCardMessage SmallTextLight",
+           children: aU
+         }), (0, qU.jsxs)("div", {
+           className: "GiftOpeningFrom SmallTextLight",
+           children: [uU.senderName, null !== nU && ` \xb7 ${nU}`]
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L125-L126` → after: `L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/246.js#L157) · [Before (L125-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/246.js#L125-L126)

```diff
-         arm: oU,
-         children: yU
+         gift: uU
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L128-L130` → after: `L159-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L159-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/246.js#L159-L171) · [Before (L128-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/246.js#L128-L130)

```diff
-       return (0, qU.useEffect)((() => {
-         (0, QU.H)(!0)
-       }), []), (0, QU.S)(oU, "popup"), yU
+       const {
+         message: FU,
+         level: tU
+       } = hU(uU);
+       return (0, qU.jsxs)(qU.Fragment, {
+         children: [null !== FU && (0, qU.jsx)("div", {
+           className: "GiftOpeningIntroMessage SmallTextLight",
+           children: `"${FU}"`
+         }), null !== tU && (0, qU.jsx)("div", {
+           className: "GiftOpeningIntroLevel SmallTextBold",
+           children: tU
+         })]
+       })
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L134-L136` → after: `L175-L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L175-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/246.js#L175-L231) · [Before (L134-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/246.js#L134-L136)

```diff
-       let oU = null;
-       const yU = {
-         current: 1 / 0
+       let {
+         gift: uU,
+         preview: FU,
+         analyticsValue: tU,
+         onReplay: aU,
+         onClose: gU
+       } = UU;
+       const {
+         t: dU
+       } = (0, pU.C)(), {
+         gameState: AU
+       } = (0, nU.m)(["gameState"]), KU = !FU && uU.items.cosmeticPacks.length > 0 && !(0, nU.e)(AU);
+       return (0, qU.jsxs)("div", {
+         className: "GiftOpeningButtons",
+         children: [FU && (0, qU.jsxs)(oU.f, {
+           className: "GiftOpeningButton",
+ ... (41 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L138-L147` → after: `L233-L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L233-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/246.js#L233-L374) · [Before (L138-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/246.js#L138-L147)

```diff
-       let qU = () => {};
-       eU.NotificationProvider.showCustomPopup({
-         body: RU => (qU = RU, (0, tU.jsx)(LU, {
-           arm: UU.arm,
-           children: (0, tU.jsx)(gU, {
-             shownView: UU,
-             close: UU => {
-               oU ??= UU, RU()
-             },
-             shownAt: yU
+ 
+     function jU(UU, uU) {
+       return "sting" === UU ? JU[uU] : SU[UU]
+     }
+ 
+     function QU(UU, uU) {
+       let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+       try {
+         zU.d.play(jU(UU, uU), ZU[UU]).rate(Math.pow(2, 2 * FU / 12))
+       } catch (tU) {
+         console.warn("[gift-opening] a sound failed to play", tU)
+       }
+     }
+     const rU = "cubic-bezier(0.22, 1, 0.36, 1)";
+     class IU {
+       constructor(UU, uU) {
+ ... (126 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L149-L158` → after: `L376-L566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L376-L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/246.js#L376-L566) · [Before (L149-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/246.js#L149-L158)

```diff
-         })),
-         middleScreenPopupContainerClassName: "NewPlayerDealPopupContainer",
-         middleScreenPopupClassName: "NewPlayerDealPopupPanel",
-         dismiss: () => {
-           (0, zU.f)(yU.current, performance.now()) || qU()
-         },
-         unlockPointerKey: "NewPlayerDealPopup"
-       }).getResult().then((yU => {
-         (0, QU.H)(!1), !1 !== oU && "notificationTornDown" !== yU && (0, QU.B)("new_player_deal.close", (0, zU.c)(UU.arm, "popup"))
-       }))
+         })), nU.push({
+           opacity: 1,
+           transform: "translate(-50%, -50%) scale(1.3)"
+         }), this.animate(this.parts.seam, nU, {
+           duration: aU,
+           easing: "linear"
+         });
+         const NU = this.parts.box.querySelector(".GiftBoxCracks");
+         NU && this.animate(NU, [{
+           opacity: 0
+         }, {
+           opacity: 1
+         }], {
+           duration: aU,
+           easing: "steps(3, end)"
+         });
+ ... (175 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L160-L163` → after: `L568-L612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L568-L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/246.js#L568-L612) · [Before (L160-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/246.js#L160-L163)

```diff
-     const BU = 2500,
-       jU = 6e4;
-     const SU = 500,
-       dU = 6e4;
+     const kU = {
+       2: 500,
+       3: 1200
+     };
+     const BU = {
+       1: {
+         arriveMs: 450,
+         wobbles: [5, 9],
+         chargeMs: 500,
+         hitStopMs: 80,
+         revealAt: 700,
+         cardAt: 1050,
+         buttonsAt: 2400,
+         burstParticles: 50,
+         flashAlpha: .25,
+         kickPx: 0,
+ ... (29 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L166-L172` → after: `L615-L634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L615-L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/246.js#L615-L634) · [Before (L166-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/246.js#L166-L172)

```diff
-       const oU = Date.now() + dU;
-       return new Promise((yU => {
-         const qU = () => {
-           UU() ? (0, OU.d)() || eU.NotificationProvider.hasPopup() || (0, aU.k)() || (0, QU.q)() || null !== PU.e.get("openEverythingMenuName") ? Date.now() > oU ? yU(!1) : setTimeout(qU, SU) : yU(!0) : yU(!1)
-         };
-         qU()
-       }))
+       const uU = BU[UU];
+       return {
+         ...uU,
+         burstAt: uU.chargeMs + uU.hitStopMs
+       }
+     }
+     const XU = {
+       1: "#5ab8ff",
+       2: "#b673ff",
+       3: "#ffc83d"
+     };
+ 
+     function RU(UU, uU, FU) {
+       const tU = document.createElement("canvas"),
+         aU = Math.ceil(UU * uU);
+       tU.width = aU, tU.height = aU;
+ ... (4 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L179-L180` → after: `L638-L640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L638-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/246.js#L638-L640) · [Before (L179-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/246.js#L179-L180)

```diff
-       var yU;
-       return (null === (yU = WU) || void 0 === yU ? void 0 : yU.accountId) === oU && WU.shownCount === UU.shownCount
+       return RU(16, uU, ((uU, FU) => {
+         uU.fillStyle = UU, uU.fillRect(.3 * FU, 0, .4 * FU, FU)
+       }))
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L184` → after: `L644-L646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L644-L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/246.js#L644-L646) · [Before (L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/246.js#L184)

```diff
-       return !!cU(oU, yU) && (WU = null, (0, QU.w)(yU), IU(UU), !0)
+       return RU(14, FU, ((FU, tU) => {
+         FU.fillStyle = uU, FU.fillRect(0, 0, tU, tU), FU.fillStyle = UU, FU.fillRect(0, 0, tU, .35 * tU)
+       }))
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L186-L213` → after: `L648-L652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L648-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/246.js#L648-L652) · [Before (L186-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/246.js#L186-L213)

```diff
-     async function fU(UU, oU, yU, qU) {
-       if (EU) return !1;
-       let RU;
-       EU = !0;
-       try {
-         RU = await async function(UU) {
-           const {
-             newPlayerDeal: oU,
-             counted: yU
-           } = await (0, FU.postJsonWithMetricsCookiesAndJsonResponse)(`${KU.clientSideServerUrls.indexUrl}/index/new-player-deal/shown`, {
-             shownCount: UU
-           }, {
-             retries: 1
-           });
-           return {
-             newPlayerDeal: oU,
- ... (12 more removed lines; see GitHub link above)
+ 
+     function OU(UU, uU) {
+       return RU(18, uU, ((uU, FU) => {
+         uU.fillStyle = UU, uU.beginPath(), uU.moveTo(FU / 2, 0), uU.lineTo(.85 * FU, .55 * FU), uU.lineTo(FU / 2, FU), uU.lineTo(.2 * FU, .45 * FU), uU.closePath(), uU.fill(), uU.fillStyle = "rgba(255,255,255,0.55)", uU.beginPath(), uU.moveTo(FU / 2, 0), uU.lineTo(.6 * FU, .5 * F … [truncated]
+       }))
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L217-L291` → after: `L655-L662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L655-L662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/246.js#L655-L662) · [Before (L217-L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/246.js#L217-L291)

```diff
-     function oo(UU, oU, yU, RU, DU) {
-       var VU;
-       const {
-         gameState: kU
-       } = (0, PU.q)(["gameState"]), hU = "landingPage" === kU, {
-         pointing: pU
-       } = (0, rU.l)(), mU = (0, qU.useRef)(pU);
-       mU.current = pU;
-       const CU = (0, qU.useRef)(UU);
-       CU.current = UU;
-       const KU = (0, qU.useRef)(oU);
-       KU.current = oU;
-       const FU = (0, qU.useRef)(yU);
-       FU.current = yU;
-       const [eU, aU] = (0, qU.useState)(null), OU = (0, qU.useRef)(0), JU = (0, qU.useRef)(0), GU = (0, qU.useRef)(!1), YU = (0, qU.useCallback)((UU => {
-         "open" === function(UU) {
- ... (59 more removed lines; see GitHub link above)
+     function TU(UU, uU) {
+       return RU(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 20, uU, ((uU, FU) => {
+         const tU = FU / 2;
+         uU.fillStyle = UU, uU.beginPath();
+         for (let UU = 0; UU < 10; UU++) {
+           const FU = UU % 2 === 0 ? tU : .45 * tU,
+             aU = -Math.PI / 2 + UU * Math.PI / 5;
+           uU.lineTo(tU + Math.cos(aU) * FU, tU + Math.sin(aU) * FU)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L293` → after: `L664-L665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L664-L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/246.js#L664-L665) · [Before (L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/246.js#L293)

```diff
-       }), [eU, AU, RU])
+         uU.closePath(), uU.fill()
+       }))
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L296-L385` → after: `L668-L672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L668-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/246.js#L668-L672) · [Before (L296-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/246.js#L296-L385)

```diff
-     function yo() {
-       const {
-         userContext: UU
-       } = (0, GU.c)(), oU = (0, pU.usePurchasesAllowed)(), [yU, DU] = (0, qU.useState)(AU.o);
-       (0, qU.useEffect)((() => (DU((0, AU.o)()), (0, AU.r)(DU))), []);
-       const VU = (0, QU.e)(UU);
-       ! function(UU, oU, yU) {
-         const [DU, VU] = (0, qU.useState)(0);
-         (0, qU.useEffect)((() => {
-           if (!oU || null === UU) return;
-           if (null !== yU) return void(0, QU.E)(UU, (0, AU.g)());
-           if (null !== (0, QU.k)(UU)) return;
-           let qU, DU = !1;
-           return (0, CU.getBillingClient)().getOfferings(RU).then((oU => {
-             let {
-               offering: yU
- ... (74 more removed lines; see GitHub link above)
+     function HU(UU, uU) {
+       return RU(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24, uU, ((uU, FU) => {
+         const tU = uU.createRadialGradient(FU / 2, FU / 2, 0, FU / 2, FU / 2, FU / 2);
+         tU.addColorStop(0, "rgba(255,255,255,1)"), tU.addColorStop(.25, UU), tU.addColorStop(1, "rgba(0,0,0,0)"), uU.fillStyle = tU, uU.fillRect(0, 0, FU, FU)
+       }))
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L387-L404` → after: `L674-L744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L674-L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/246.js#L674-L744) · [Before (L387-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/246.js#L387-L404)

```diff
-   },
-   36516: (UU, oU, yU) => {
-     yU.d(oU, {
-       e: () => pU,
-       g: () => CU
-     });
-     yU(36518);
-     var qU = yU(68),
-       RU = yU(1350),
-       DU = yU.n(RU),
-       VU = yU(1440),
-       kU = yU(1799),
-       MU = yU(4020),
-       ZU = yU(1721),
-       nU = yU(3711),
-       TU = yU(4781),
- ... (2 more removed lines; see GitHub link above)
+     const mU = {
+       classic: UU => [fU("#e63946", UU), fU("#ffffff", UU), fU("#ffd166", UU), fU("#2a9d8f", UU), TU("#ffd166", UU, 14)],
+       blocks: UU => [lU("#6abe30", "#8a5a33", UU), lU("#8a5a33", "#6d4426", UU), lU("#9da3a6", "#7b8083", UU), lU("#7ff3f0", "#3fb7c0", UU)],
+       gems: UU => [OU("#b673ff", UU), OU("#ff7ad9", UU), OU("#6fe0ff", UU), OU("#ffffff", UU)],
+       stars: UU => [TU("#fff6b0", UU), TU("#ffffff", UU, 14), TU("#9fd0ff", UU, 12), HU("#9fd0ff", UU, 16)],
+       legend: UU => [fU("#ffc83d", UU), fU("#ff5d8f", UU), fU("#5ab8ff", UU), fU("#7cf29a", UU), TU("#ffc83d", UU), TU("#fff4c2", UU, 14)],
+       sweater: UU => [HU("#ffffff", UU, 18), HU("#dff3ff", UU, 12), TU("#ffffff", UU, 12)],
+       festive: UU => ["\ud83c\udf84", "\u26c4", "\ud83c\udf81", "\u2744\ufe0f", "\u2b50"].map((uU => function(UU, uU) {
+         return RU(26, uU, ((uU, FU) => {
+           uU.font = `${Math.round(.8*FU)}px sans-serif`, uU.textAlign = "center", uU.textBaseline = "middle", uU.fillText(UU, FU / 2, FU / 2 + .05 * FU)
+         }))
+       }(uU, UU)))
+     };
+     const wU = {
+       classic: {
+         gravity: 1e3,
+ ... (55 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L407-L418` → after: `L747-L748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L747-L748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/246.js#L747-L748) · [Before (L407-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/246.js#L407-L418)

```diff
-       let {
-         endsAt: oU,
-         className: yU
-       } = UU;
-       return (0, PU.jsxs)("span", {
-         className: DU()("NewPlayerDealClock", yU),
-         children: [(0, PU.jsx)(ZU.c, {
-           name: "hourglass"
-         }), (0, PU.jsx)(MU.h, {
-           toTime: oU
-         })]
-       })
+       let [uU, FU] = UU;
+       return uU + Math.random() * (FU - uU)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L422-L469` → after: `L752-L812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L752-L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/246.js#L752-L812) · [Before (L422-L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/246.js#L422-L469)

```diff
-       let {
-         offered: oU,
-         needsLogin: yU,
-         busy: qU,
-         highlight: RU,
-         onBuy: MU
-       } = UU;
-       const {
-         t: ZU
-       } = (0, VU.J)(), {
-         pack: pU
-       } = oU, mU = (0, TU.d)(oU.package);
-       return (0, PU.jsxs)("div", {
-         className: DU()("NewPlayerDealPack", {
-           NewPlayerDealPackHighlight: RU
-         }),
- ... (32 more removed lines; see GitHub link above)
+       return UU[Math.floor(Math.random() * UU.length)]
+     }
+     class DU {
+       constructor(UU, uU) {
+         var FU, tU, aU;
+         this.canvas = UU, this.options = uU, this.context = void 0, this.sprites = void 0, this.particles = [], this.scale = void 0, this.frame = 0, this.lastAt = 0, this.embersUntil = 0, this.embersX = 0, this.rainUntil = 0, this.spawnCarry = 0, this.stopped = !1, this.frameMs = … [truncated]
+           const uU = Math.min(UU - this.lastAt, 50);
+           this.lastAt = UU, this.spawnLingering(uU), this.step(uU), this.draw();
+           const FU = UU < this.embersUntil || UU < this.rainUntil;
+           this.frame = this.particles.length > 0 || FU ? requestAnimationFrame(this.Bo) : 0, 0 === this.frame && (this.canvas.style.visibility = "hidden")
+         }, this.context = UU.getContext("2d"), this.scale = Math.min(window.devicePixelRatio || 1, uU.phone ? 1.5 : 2), this.sprites = (FU = uU.wrap, tU = XU[uU.tier], aU = this.scale, {
+           burst: mU[FU](aU),
+           spark: HU(tU, aU),
+           rain: [TU("#ffc83d", aU, 16), fU("#ffc83d", aU), fU("#fff1b8", aU)]
+         }), this.resize()
+       }
+ ... (45 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L471-L472` → after: `L814-L932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L814-L932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/246.js#L814-L932) · [Before (L471-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/246.js#L471-L472)

```diff
-         })]
-       })
+         }
+       }
+       burst(UU, uU, FU, tU) {
+         const aU = wU[this.options.wrap];
+         for (let gU = 0; gU < this.count(FU); gU++) {
+           const FU = -Math.PI / 2 + (Math.random() - .5) * Math.PI * 1.5,
+             gU = YU(aU.speed);
+           this.add({
+             sprite: VU(this.sprites.burst),
+             x: UU + 30 * (Math.random() - .5),
+             y: uU,
+             vx: Math.cos(FU) * gU,
+             pT: Math.sin(FU) * gU,
+             gravity: aU.gravity,
+             drag: aU.drag,
+             spin: 14 * (Math.random() - .5),
+ ... (103 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L477-L481` → after: `L943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/246.js#L943) · [Before (L477-L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/246.js#L477-L481)

```diff
-         view: oU,
-         needsLogin: yU,
-         busy: RU,
-         highlight: kU,
-         onBuy: MU
+         request: uU
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L485-L492` → after: `L947-L1168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L947-L1168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/246.js#L947-L1168) · [Before (L485-L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/246.js#L485-L492)

```diff
-       } = (0, VU.J)();
-       return (0, PU.jsxs)("div", {
-         className: DU()("NewPlayerDealPacks", oU.packs.length > 1 ? "NewPlayerDealPacksTwo" : "NewPlayerDealPacksOne"),
-         children: [oU.packs.map(((UU, oU) => (0, PU.jsxs)(qU.Fragment, {
-           children: [oU > 0 && (0, PU.jsx)("div", {
-             className: "NewPlayerDealDivider",
-             "aria-hidden": !0,
-             children: (0, PU.jsx)("i", {})
+       } = (0, pU.C)(), {
+         userContext: aU
+       } = (0, eU.b)(), {
+         gift: CU,
+         preview: GU
+       } = uU, {
+         isTouchScreen: PU
+       } = (0, nU.m)(["isTouchScreen"]), hU = function(UU) {
+         var uU;
+         const FU = sU.q.find((uU => uU.id === UU));
+         return null !== (uU = null === FU || void 0 === FU ? void 0 : FU.id) && void 0 !== uU ? uU : "classic"
+       }(CU.wrap), JU = (SU = CU.gems) >= kU[3] ? 3 : SU >= kU[2] ? 2 : 1;
+       var SU;
+       const ZU = `${hU}:t${JU}`,
+         [QU] = (0, tU.useState)((() => function(UU, uU) {
+           const [FU] = UU.cosmeticPacks;
+ ... (206 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L494-L499` → after: `L1170-L1179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R1170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L1170-L1179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/246.js#L1170-L1179) · [Before (L494-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/246.js#L494-L499)

```diff
-             offered: UU,
-             needsLogin: yU,
-             busy: RU,
-             highlight: kU === UU.pack.packageId,
-             onBuy: () => {
-               MU(UU)
+             gift: CU,
+             shown: "card" === rU || "done" === rU
+           }), "done" !== rU && (0, qU.jsx)("button", {
+             type: "button",
+             className: "GiftOpeningTap",
+             "data-pad-default-focus": !0,
+             "aria-label": FU("giftOpening:tapToOpen"),
+             onClick: () => {
+               var UU;
+               ("wait" !== rU || du) && (null === (UU = VU.current) || void 0 === UU || UU.tap())
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L502-L508` → after: `L1196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R1196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L1196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/246.js#L1196) · [Before (L502-L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/246.js#L502-L508)

```diff
-         }, UU.pack.packageId))), (0, PU.jsx)("div", {
-           className: "NewPlayerDealUnder",
-           children: (0, PU.jsx)("span", {
-             className: "NewPlayerDealLimit",
-             children: ZU("newPlayerDeal:limit")
-           })
-         })]
+         })
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L512` → after: `L1200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R1200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L1200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/246.js#L1200) · [Before (L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/246.js#L512)

```diff
-   36523: (UU, oU, yU) => {
+   36814: (UU, uU, FU) => {
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L514-L515` → after: `L1202-L1204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R1202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L1202-L1204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/246.js#L1202-L1204) · [Before (L514-L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/246.js#L514-L515)

```diff
-       b: () => sU,
-       c: () => aU
+       e: () => nU,
+       h: () => aU,
+       i: () => oU
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L517-L535` → after: `L1206-L1233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R1206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L1206-L1233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/246.js#L1206-L1233) · [Before (L517-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/246.js#L517-L535)

```diff
-     yU(36518);
-     var qU = yU(4769),
-       RU = yU(1833),
-       DU = yU(4754),
-       VU = yU(4738),
-       kU = yU(4260),
-       MU = yU(4275),
-       ZU = yU(1440),
-       nU = yU(1687),
-       TU = yU(1369),
-       hU = yU(1799),
-       PU = yU(1721),
-       pU = yU(3711),
-       mU = yU(4044),
-       CU = yU(4003),
-       wU = yU(4008),
- ... (3 more removed lines; see GitHub link above)
+     var tU = FU(1906);
+ 
+     function aU(UU) {
+       var uU;
+       return {
+         ...nU.store,
+         yaw: nU.store.yaw + (null !== (uU = tU.e[UU].previewYaw) && void 0 !== uU ? uU : 0)
+       }
+     }
+     const gU = {
+         yaw: .61 * Math.PI,
+         pitch: Math.PI / 2.05,
+         radius: 30,
+         target: [0, 0, 0]
+       },
+       pU = {
+ ... (12 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L538-L541` → after: `L1236-L1238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R1236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L1236-L1238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/246.js#L1236-L1238) · [Before (L538-L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/246.js#L538-L541)

```diff
-       null !== UU && (0, CU.p)(UU) || ((0, RU.reportAnalyticsClick)({
-         id: "store.purchase_done",
-         value: `self:${oU.pack.packageId}`
-       }), null !== UU && (0, CU.t)(UU), sU(oU.pack.gems))
+       UU instanceof Promise ? UU.then(uU).catch((UU => {
+         console.error("Couldn't open the preview", UU)
+       })) : uU(UU)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L545-L552` → after: `L1389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R1389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L1389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/246.js#L1389) · [Before (L545-L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/246.js#L545-L552)

```diff
-       nU.NotificationProvider.showCustomPopup({
-         body: oU => (0, FU.jsx)(rU, {
-           gems: UU,
-           close: oU
-         }),
-         middleScreenPopupClassName: "NewPlayerDealAddedPopup",
-         disableExitButton: !0
-       })
+       return UU === (0, aU.i)().FY ? (0, aU.i)().pY : UU
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L555-L579` → after: `L1392-L1394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R1392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L1392-L1394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/246.js#L1392-L1394) · [Before (L555-L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/246.js#L555-L579)

```diff
-     function rU(UU) {
-       let {
-         gems: oU,
-         close: yU
-       } = UU;
-       const {
-         t: qU
-       } = (0, ZU.J)();
-       return (0, FU.jsxs)("div", {
-         className: "NewPlayerDealAdded",
-         children: [(0, FU.jsxs)("div", {
-           className: "NewPlayerDealAddedHead",
-           children: [(0, FU.jsx)(PU.c, {
-             name: "circle-check"
-           }), (0, FU.jsx)(pU.c, {
-             amount: oU
- ... (9 more removed lines; see GitHub link above)
+     function pU(UU, uU) {
+       const FU = gU(uU);
+       return String(FU) === String(UU.pY) ? UU.pY : FU
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L583-L627` → after: `L1398-L1603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R1398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L1398-L1603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/246.js#L1398-L1603) · [Before (L583-L627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/246.js#L583-L627)

```diff
-       let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
-       const {
-         userContext: yU
-       } = (0, TU.c)(), RU = (UU, yU) => {
-         oU(), (0, DU.d)(UU, yU, {
-           newPlayerDeal: !0
-         })
-       }, {
-         purchaseUnderWay: kU,
-         notice: ZU,
-         buy: nU
-       } = (0, VU.e)(RU), hU = (0, MU.usePageBillingEligible)(yU), PU = (0, wU.o)(), pU = null === PU ? !hU : PU.guest && !yU.isLoggedIn();
-       return {
-         purchaseUnderWay: kU,
-         notice: ZU,
-         needsLogin: pU,
- ... (29 more removed lines; see GitHub link above)
+       return !(0, tU.Q)(UU) && gU(UU) === (0, aU.i)().pY
+     }
+     const NU = "gravity";
+ 
+     function dU() {
+       return (0, aU.i)().physics[NU][1]
+     }
+   },
+   39648: (UU, uU, FU) => {
+     FU.d(uU, {
+       d: () => hU
+     });
+     var tU = FU(39651),
+       aU = FU(221),
+       gU = FU(6491),
+       pU = FU(39653),
+ ... (190 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L629-L630` → after: `L1605-L1640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R1605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L1605-L1640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/246.js#L1605-L1640) · [Before (L629-L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/246.js#L629-L630)

```diff
-             }(UU, yU, DU)
-           })) : pU ? RU(DU.pack.packageId, null) : lU((0, CU.e)(yU), DU)
+             })) return GU
+         }
+         return PU = bU.play(AU), PU.setRelativeVolume(uU), PU.setPannerAttr({
+           refDistance: NU
+         }), PU.setPosition([CU[0], CU[1] + aU.e.Eb * aU.e.playerEyeToHeightRatio, CU[2]]), !AU && (0, iU.k)() && (0, iU.g)(LU, UU, CU[0] - vU[0], CU[2] - vU[2]), PU
+       }
+       preload(UU) {
+         const uU = (0, tU.q)(UU) ? [UU] : (0, tU.u)(UU);
+         if (0 === uU.length) throw new Error(`Invalid sound name ${UU} (no sound has it or starts with it)`);
+         for (const FU of uU) this.loadSound(this.stereoSounds, FU)
+       }
+       preloadAtIdle(UU) {
+         let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : CU.b;
+         const FU = UU.filter((UU => !this.idlePreloads.has(UU)));
+         for (const aU of FU) this.idlePreloads.add(aU);
+         const tU = this.idlePreloadGeneration;
+ ... (20 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L634-L635` → after: `L1657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R1657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L1657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/246.js#L1657) · [Before (L634-L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/246.js#L634-L635)

```diff
-   },
-   36518: () => {}
+   }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/247.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/preprod.bloxd.io/chunks/js/247.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0)

#### 1. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/247.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/247.js#L4)

```diff
-   36526: (UU, oU, yU) => {
+   56230: (UU, uU, FU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L8` → after: `L8-L341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L8-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/247.js#L8-L341) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/247.js#L8)

```diff
-     const qU = 10
+     var tU = FU(55),
+       aU = FU(4527);
+ 
+     function gU(UU, uU, FU) {
+       const gU = (0, tU.useRef)(null),
+         {
+           width: pU,
+           height: nU
+         } = (0, aU.b)(UU);
+       (0, tU.useEffect)((() => {
+         const FU = uU(UU.current);
+         return gU.current = FU, () => {
+           FU.close(), gU.current = null
+         }
+       }), [UU, uU]), (0, tU.useEffect)((() => {
+         pU <= 0 || nU <= 0 || gU.current.resize(pU, nU)
+ ... (318 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/248.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/preprod.bloxd.io/chunks/js/248.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016)

#### 1. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/248.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/248.js#L2)

```diff
- export const ids = [247, 248];
+ export const ids = [248];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L4` → after: `L4-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L4-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/248.js#L4-L38) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/248.js#L4)

```diff
-   39100: (UU, oU, yU) => {
+   56629: (UU, uU, FU) => {
+     FU.r(uU), FU.d(uU, {
+       MobPreview: () => oU
+     });
+     var tU = FU(55),
+       aU = FU(1331),
+       gU = FU.n(aU),
+       pU = FU(56230),
+       nU = FU(36805),
+       NU = FU(56226),
+       dU = FU(1548);
+ 
+     function AU(UU) {
+       return nU.i.openMob(UU)
+     }
+     const oU = (0, tU.memo)((function(UU) {
+ ... (19 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L6-L106` → after: `L40-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L40-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/248.js#L40-L60) · [Before (L6-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/248.js#L6-L106)

```diff
-       c: () => CU,
-       e: () => PU,
-       g: () => mU
-     });
-     var qU = yU(1350),
-       RU = yU.n(qU),
-       DU = yU(39140),
-       VU = yU(39131),
-       kU = yU(39156),
-       MU = yU(1440),
-       ZU = yU(39105),
-       nU = yU(39149),
-       TU = yU(1548);
- 
-     function hU(UU) {
-       let {
- ... (85 more removed lines; see GitHub link above)
+       d: () => gU
+     });
+     var tU = FU(55),
+       aU = FU(4527);
+ 
+     function gU(UU, uU, FU) {
+       const gU = (0, tU.useRef)(null),
+         {
+           width: pU,
+           height: nU
+         } = (0, aU.b)(UU);
+       (0, tU.useEffect)((() => {
+         const FU = uU(UU.current);
+         return gU.current = FU, () => {
+           FU.close(), gU.current = null
+         }
+ ... (5 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L109-L165` → after: `L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/248.js#L63) · [Before (L109-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/248.js#L109-L165)

```diff
-   39089: (UU, oU, yU) => {
-     yU.r(oU), yU.d(oU, {
-       ProfileCardAchievements: () => hU,
-       default: () => TU
-     });
-     yU(39094);
-     var qU = yU(39184),
-       RU = yU(1440),
-       DU = yU(1721),
-       VU = yU(39100),
-       kU = yU(39149),
-       MU = yU(39166),
-       ZU = yU(39175),
-       nU = yU(1548);
- 
-     function TU(UU) {
- ... (41 more removed lines; see GitHub link above)
+   56226: (UU, uU, FU) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L169-L185` → after: `L67-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L67-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/248.js#L67-L128) · [Before (L169-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/248.js#L169-L185)

```diff
-       g: () => PU
-     });
-     var qU = yU(68),
-       RU = yU(1989),
-       DU = yU.n(RU),
-       VU = yU(1860),
-       kU = yU(1369);
-     const MU = new(DU())({
-         ttl: 6e4,
-         max: 100
-       }),
-       ZU = new Set;
- 
-     function nU() {
-       MU.clear();
-       for (const UU of ZU) UU()
- ... (1 more removed lines; see GitHub link above)
+       j: () => NU
+     });
+     var tU = FU(40463),
+       aU = FU(42011);
+ 
+     function gU(UU, uU) {
+       let [FU, tU, aU] = UU;
+       return [0, .5, 1].map((UU => ({
+         timeFraction: UU,
+         rotation: {
+           MU: "catmull-rom-spline",
+           point: [FU, tU, aU + (.5 === UU ? uU : 0)]
+         }
+       })))
+     }
+ 
+ ... (46 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L188-L272` → after: `L131-L260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L131-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/248.js#L131-L260) · [Before (L188-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/248.js#L188-L272)

```diff
-       var oU, yU, qU;
-       return `${null!==(oU=UU.playerUrlId)&&void 0!==oU?oU:""}|${null!==(yU=UU.playerLowerCaseName)&&void 0!==yU?yU:""}|${null!==(qU=UU.achScope)&&void 0!==qU?qU:""}|${!0===UU.achAll}`
-     }
- 
-     function hU(UU) {
-       return UU.urlId ? {
-         playerUrlId: UU.urlId
-       } : {
-         playerLowerCaseName: UU.name.toLowerCase()
-       }
-     }
- 
-     function PU(UU) {
-       const {
-         userContext: oU,
-         isUserContextUpdating: yU
- ... (69 more removed lines; see GitHub link above)
+       var uU;
+       return {
+         ...nU.store,
+         yaw: nU.store.yaw + (null !== (uU = tU.e[UU].previewYaw) && void 0 !== uU ? uU : 0)
+       }
+     }
+     const gU = {
+         yaw: .61 * Math.PI,
+         pitch: Math.PI / 2.05,
+         radius: 30,
+         target: [0, 0, 0]
+       },
+       pU = {
+         ...gU,
+         radius: 33,
+         target: [0, 3.9, 0]
+ ... (114 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L276` → after: `L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/248.js#L264) · [Before (L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/248.js#L276)

```diff
-   39175: (UU, oU, yU) => {
+   36805: (UU, uU, FU) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L278-L334` → after: `L266-L298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L266-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/248.js#L266-L298) · [Before (L278-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/248.js#L278-L334)

```diff
-       d: () => hU,
-       h: () => MU,
-       l: () => TU,
-       m: () => ZU,
-       n: () => VU,
-       q: () => kU
-     });
-     var qU = yU(39131),
-       RU = yU(39110),
-       DU = yU(39140);
- 
-     function VU(UU) {
-       return UU.achRecent.length > 0 || UU.achSets.some((UU => UU.achUnlocked > 0))
-     }
- 
-     function kU(UU, oU) {
- ... (41 more removed lines; see GitHub link above)
+       c: () => tU.e,
+       g: () => tU.h,
+       i: () => tU.i
+     });
+     var tU = FU(36814);
+     class aU {
+       constructor(UU) {
+         this.load = UU, this.loaded = null, this.loading = null
+       }
+       run(UU) {
+         return null !== this.loaded ? UU(this.loaded) : (this.loading ??= this.load().then((UU => (this.loaded = UU, UU)), (UU => {
+           throw this.loading = null, UU
+         })), this.loading.then(UU))
+       }
+     }
+     class gU {
+ ... (17 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/249.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/preprod.bloxd.io/chunks/js/249.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/249.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559bR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559b) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/249.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/249.js#L2)

```diff
- export const ids = [247, 249];
+ export const ids = [249];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/249.js` (Changed code · before: `L4` → after: `L4-L388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559b) · [After (L4-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/249.js#L4-L388) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/249.js#L4)

```diff
-   39100: (UU, oU, yU) => {
+   39638: (UU, uU, FU) => {
+     FU.r(uU), FU.d(uU, {
+       default: () => Fu
+     });
+     var tU = FU(55);
+     const aU = "newPlayerDeal",
+       gU = 36e5,
+       pU = [4, 12, 20, 20, 30];
+     const nU = 12 * gU;
+ 
+     function NU(UU) {
+       return UU - nU
+     }
+ 
+     function dU(UU, uU, FU) {
+       const tU = NU(FU);
+ ... (369 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/249.js` (Changed code · before: `L6` → after: `L390-L513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559bR390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559b) · [After (L390-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/249.js#L390-L513) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/249.js#L6)

```diff
-       c: () => CU,
+       d: () => xU,
+       f: () => eU
+     });
+     FU(36825);
+     var tU = FU(55),
+       aU = FU(1331),
+       gU = FU.n(aU),
+       pU = FU(1424),
+       nU = FU(1796),
+       NU = FU(4134),
+       dU = FU(1712),
+       AU = FU(3826),
+       oU = FU(4940),
+       WU = FU(3467),
+       KU = FU(1548);
+ 
+ ... (108 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/249.js` (Changed code · before: `L10-L17` → after: `L517-L533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559bR517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559b) · [After (L517-L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/249.js#L517-L533) · [Before (L10-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/249.js#L10-L17)

```diff
-     var qU = yU(1350),
-       RU = yU.n(qU),
-       DU = yU(39140),
-       VU = yU(39131),
-       kU = yU(39156),
-       MU = yU(1440),
-       ZU = yU(39105),
-       nU = yU(39149),
+     FU(36825);
+     var tU = FU(4929),
+       aU = FU(1833),
+       gU = FU(4918),
+       pU = FU(4902),
+       nU = FU(4391),
+       NU = FU(4403),
+       dU = FU(1424),
+       AU = FU(1667),
+       oU = FU(1342),
+       WU = FU(1796),
+       KU = FU(1712),
+       xU = FU(3826),
+       LU = FU(4157),
+       eU = FU(4103),
+       bU = FU(4112),
+ ... (1 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/249.js` (Changed code · before: `L22-L23` → after: `L557-L558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559bR557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559b) · [After (L557-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/249.js#L557-L558) · [Before (L22-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/249.js#L22-L23)

```diff
-         achievementKey: oU,
-         unlockedAt: yU
+         gems: uU,
+         close: FU
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/249.js` (Changed code · before: `L48-L176` → after: `L562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559bR562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559b) · [After (L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/249.js#L562) · [Before (L48-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/249.js#L48-L176)

```diff
-       } = (0, MU.J)();
-       return null !== oU.achKey ? (0, TU.jsx)(hU, {
-         achievementKey: oU.achKey,
-         unlockedAt: oU.achUnlockedAt
-       }) : (0, TU.jsx)("span", {
-         className: "UnlockedAchievementIcon",
-         title: yU("achievements:secretTitle"),
-         children: (0, TU.jsx)(pU, {
-           scope: oU.achScope
-         })
-       })
-     }
- 
-     function pU(UU) {
-       let {
-         scope: oU
- ... (113 more removed lines; see GitHub link above)
+       } = (0, dU.C)();
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/249.js` (Changed code · before: `L178-L197` → after: `L564-L577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559bR564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559b) · [After (L564-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/249.js#L564-L577) · [Before (L178-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/249.js#L178-L197)

```diff
-         className: "PlayerProfileAchievementsClaim",
-         children: [PU > 0 && (0, eU.jsx)(FU.l, {
-           className: "PlayerProfileAchievementsClaimButton",
-           disabled: MU === hU,
-           onClick: () => {
-             ZU(hU), TU(!1), yU(oU.keys).catch((UU => {
-               console.warn("Couldn't claim achievements", UU), TU(!0)
-             })).finally((() => {
-               ZU(null)
-             }))
-           },
-           children: [1 === PU ? RU("achievements:profileClaimOne") : RU("achievements:profileClaimMany", {
-             count: PU.toLocaleString(kU)
-           }), ...null === mU ? [] : [mU]].join(" \xb7 ")
-         }), nU && (0, eU.jsx)("span", {
-           className: "PlayerProfileAchievementsNote",
- ... (4 more removed lines; see GitHub link above)
+         className: "NewPlayerDealAdded",
+         children: [(0, CU.jsxs)("div", {
+           className: "NewPlayerDealAddedHead",
+           children: [(0, CU.jsx)(KU.c, {
+             name: "circle-check"
+           }), (0, CU.jsx)(xU.d, {
+             amount: uU
+           }), (0, CU.jsx)("span", {
+             children: tU("newPlayerDeal:added")
+           })]
+         }), (0, CU.jsx)(WU.r, {
+           className: "NewPlayerDealAddedOk",
+           onClick: FU,
+           children: tU("general:ok")
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/249.js` (Changed code · before: `L203-L213` → after: `L583-L630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559bR583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559b) · [After (L583-L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/249.js#L583-L630) · [Before (L203-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/249.js#L203-L213)

```diff
-       let {
-         player: oU,
-         isOwnProfile: yU
-       } = UU;
-       const qU = (0, TU.g)((0, TU.c)(oU));
-       return (0, eU.jsx)(rU, {
-         state: qU,
-         isOwnProfile: yU,
-         onClaim: hU,
-         onSeeAll: () => {
-           (0, pU.c)(oU, yU ? PU.e : null)
+       let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
+       const {
+         userContext: FU
+       } = (0, oU.b)(), aU = (UU, FU) => {
+         uU(), (0, gU.e)(UU, FU, {
+           newPlayerDeal: !0
+         })
+       }, {
+         purchaseUnderWay: nU,
+         notice: dU,
+         buy: AU
+       } = (0, pU.c)(aU), WU = (0, NU.usePageBillingEligible)(FU), KU = (0, bU.i)(), xU = null === KU ? !WU : KU.guest && !FU.isLoggedIn();
+       return {
+         purchaseUnderWay: nU,
+         notice: dU,
+         needsLogin: xU,
+ ... (32 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/249.js` (Changed code · before: `L215-L324` → after: `L632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559bR632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559b) · [After (L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/249.js#L632) · [Before (L215-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/249.js#L215-L324)

```diff
-       })
-     }
- 
-     function rU(UU) {
-       var oU;
-       let {
-         state: yU,
-         isOwnProfile: qU,
-         onClaim: RU,
-         onSeeAll: VU
-       } = UU;
-       const {
-         t: kU
-       } = (0, DU.J)(), MU = "loaded" === yU.status ? yU.response.achView : void 0;
-       if (null === MU || MU && !(0, KU.q)(MU, qU)) return null;
-       const ZU = "loaded" === yU.status && qU ? yU.response.achOwnClaimable : null;
- ... (94 more removed lines; see GitHub link above)
+       }
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/249.js` (Changed code · before: `L327-L386` → after: `L635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559bR635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559b) · [After (L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/249.js#L635) · [Before (L327-L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/249.js#L327-L386)

```diff
-   39175: (UU, oU, yU) => {
-     yU.d(oU, {
-       d: () => hU,
-       h: () => MU,
-       l: () => TU,
-       m: () => ZU,
-       n: () => VU,
-       q: () => kU
-     });
-     var qU = yU(39131),
-       RU = yU(39110),
-       DU = yU(39140);
- 
-     function VU(UU) {
-       return UU.achRecent.length > 0 || UU.achSets.some((UU => UU.achUnlocked > 0))
-     }
- ... (44 more removed lines; see GitHub link above)
+   36825: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/250.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/preprod.bloxd.io/chunks/js/250.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/250.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437bR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437b) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/250.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/250.js#L2)

```diff
- export const ids = [247, 250];
+ export const ids = [250];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/250.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/250.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/250.js#L4)

```diff
-   44375: (UU, oU, yU) => {
+   36838: (UU, uU, FU) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/250.js` (Changed code · before: `L6-L742` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437bR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437b) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/250.js#L6) · [Before (L6-L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/250.js#L6-L742)

```diff
-       e: () => PU,
-       h: () => TU
-     });
-     yU(44379);
-     var qU = yU(1350),
-       RU = yU.n(qU),
-       DU = yU(1440),
-       VU = yU(39105),
-       kU = yU(44363),
-       MU = yU(39149),
-       ZU = yU(44387),
-       nU = yU(1548);
- 
-     function TU() {
-       const {
-         t: UU
- ... (721 more removed lines; see GitHub link above)
+       c: () => tU
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/250.js` (Changed code · before: `L745-L746` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437bR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437b) · [After (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/250.js#L9) · [Before (L745-L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/250.js#L745-L746)

```diff
-   },
-   44379: () => {}
+   }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/251.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/preprod.bloxd.io/chunks/js/251.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e)

#### 1. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/251.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/251.js#L2)

```diff
- export const ids = [247, 251];
+ export const ids = [250, 251];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L4-L11` → after: `L4-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/251.js#L4-L10) · [Before (L4-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/251.js#L4-L11)

```diff
-   53844: (UU, oU, yU) => {
-     yU.r(oU), yU.d(oU, {
-       GameAchievementsPanel: () => JU,
-       default: () => OU
-     });
-     yU(39094);
-     var qU = yU(68),
-       RU = yU(1350),
+   39525: (UU, uU, FU) => {
+     FU.d(uU, {
+       b: () => eU,
+       d: () => KU,
+       f: () => LU
+     });
+     var tU = FU(1331),
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L13-L26` → after: `L12-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L12-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/251.js#L12-L17) · [Before (L13-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/251.js#L13-L26)

```diff
-       VU = yU(1331),
-       kU = yU(39131),
-       MU = yU(44299),
-       ZU = yU(1440),
-       nU = yU(44289),
-       TU = yU(1799),
-       hU = yU(1721),
-       PU = yU(44314),
-       pU = yU(44363),
-       mU = (yU(44379), yU(39105)),
-       CU = yU(44350),
-       wU = yU(44367),
-       KU = yU(39149),
-       FU = yU(44335),
+       gU = FU(39566),
+       pU = FU(39564),
+       nU = FU(39582),
+       NU = FU(1424),
+       dU = FU(39533),
+       AU = FU(39573),
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L31-L32` → after: `L22-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L22-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/251.js#L22-L23) · [Before (L31-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/251.js#L31-L32)

```diff
-         view: oU,
-         context: yU
+         achievementKey: uU,
+         unlockedAt: FU
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L37-L40` → after: `L28-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L28-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/251.js#L28-L86) · [Before (L37-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/251.js#L37-L40)

```diff
-       } = (0, ZU.J)(), VU = null === oU.unlockedAt, kU = (0, KU.h)(qU, oU), MU = VU || oU.toClaim ? (0, KU.G)(qU, RU.code, oU.xp) : null, nU = yU.rarities.get(oU.key);
-       return (0, eU.jsxs)("div", {
-         className: DU()("AchievementRow", (0, CU.e)(oU.difficulty), {
-           Locked: VU
+       } = (0, NU.C)(), nU = (0, gU.i)(uU), WU = pU.h.getDefinition(uU);
+       if (!nU || !WU) return null;
+       const KU = null === FU ? WU.title : `${WU.title}\n${tU("achievements:unlockedOn",{date:(0,AU.e)(aU.code,FU)})}`;
+       return (0, oU.jsx)("span", {
+         className: "UnlockedAchievementIcon",
+         title: KU,
+         children: (0, oU.jsx)(dU.c, {
+           scope: nU.scope,
+           id: nU.name,
+           locked: !1
+         })
+       })
+     }
+ 
+     function KU(UU) {
+       let {
+ ... (43 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L42-L65` → after: `L88-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L88-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/251.js#L88-L102) · [Before (L42-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/251.js#L42-L65)

```diff
-         children: [(0, eU.jsx)(mU.b, {
-           className: "AchievementRowIcon",
-           scope: oU.scope,
-           id: oU.id,
-           locked: VU,
-           hidden: oU.hidden
-         }), (0, eU.jsxs)("div", {
-           className: "AchievementRowBody",
-           children: [(0, eU.jsxs)("div", {
-             className: "AchievementRowHeading",
-             children: [(0, eU.jsxs)("span", {
-               className: "AchievementRowTitle",
-               children: [(0, KU.s)(qU, oU), oU.tier && (0, eU.jsx)("span", {
-                 className: "AchievementRowTier",
-                 title: qU("achievements:tier", {
-                   tier: `${oU.tier.index}/${oU.tier.count}`
- ... (8 more removed lines; see GitHub link above)
+         children: Array.from({
+           length: tU ? nU.e : gU.length
+         }, ((UU, uU) => {
+           const tU = uU < gU.length ? gU[uU] : null,
+             nU = null === tU ? null : pU.h.getDefinition(tU);
+           return (0, oU.jsxs)("div", {
+             className: aU()("AchievementShowcaseSlot", {
+               Empty: null === nU
+             }),
+             children: [null !== tU && (0, oU.jsx)(WU, {
+               achievementKey: tU,
+               unlockedAt: null
+             }), !FU && nU && (0, oU.jsx)("span", {
+               className: "AchievementShowcaseSlotTitle",
+               children: nU.title
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L67-L99` → after: `L104-L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L104-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/251.js#L104-L137) · [Before (L67-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/251.js#L67-L99)

```diff
-           }), kU && (0, eU.jsx)("span", {
-             className: "AchievementRowDescription",
-             children: kU
-           }), (0, eU.jsxs)("div", {
-             className: "AchievementRowMeta",
-             children: [oU.progress && (0, eU.jsx)(pU.e, {
-               value: oU.progress.value,
-               target: oU.progress.target
-             }), !VU && (0, eU.jsx)("span", {
-               children: qU("achievements:unlockedOn", {
-                 date: (0, KU.d)(RU.code, oU.unlockedAt)
-               })
-             }), oU.toClaim && (0, eU.jsx)("span", {
-               className: "AchievementRowToClaim",
-               children: qU("achievements:toClaimTag")
-             }), nU && (0, eU.jsx)(wU.e, {
- ... (17 more removed lines; see GitHub link above)
+           }, null !== tU && void 0 !== tU ? tU : `empty${uU}`)
+         }))
+       })
+     }
+   },
+   39508: (UU, uU, FU) => {
+     FU.r(uU), FU.d(uU, {
+       ProfileCardAchievements: () => WU,
+       default: () => oU
+     });
+     FU(39516);
+     var tU = FU(39610),
+       aU = FU(1424),
+       gU = FU(1712),
+       pU = FU(39525),
+       nU = FU(39573),
+ ... (18 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L104` → after: `L142-L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L142-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/251.js#L142-L144) · [Before (L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/251.js#L104)

```diff
-       } = (0, ZU.J)();
+       } = (0, aU.C)();
+       if (!tU.b && 0 === FU.achShowcase.length) return null;
+       const oU = (0, tU.e)(null !== (uU = FU.achXp) && void 0 !== uU ? uU : 0);
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L106-L131` → after: `L146-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L146-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/251.js#L146-L160) · [Before (L106-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/251.js#L106-L131)

```diff
-         className: "AchievementRow Locked AchievementSecretsRow",
-         children: [(0, eU.jsx)(mU.b, {
-           className: "AchievementRowIcon",
-           scope: oU[0].scope,
-           id: oU[0].id,
-           locked: !0,
-           hidden: !0
-         }), (0, eU.jsxs)("div", {
-           className: "AchievementRowBody",
-           children: [(0, eU.jsx)("span", {
-             className: "AchievementRowTitle",
-             children: 1 === oU.length ? yU("achievements:secretCountOne") : yU("achievements:secretCountMany", {
-               count: oU.length.toLocaleString(qU.code)
-             })
-           }), (0, FU.m)(oU).map((UU => {
-             let [oU, RU] = UU;
- ... (10 more removed lines; see GitHub link above)
+         className: "ProfileCardAchievements",
+         children: [tU.b && (0, AU.jsxs)("span", {
+           className: "ProfileCardAchievementsLevel SmallTextBold",
+           title: (0, nU.G)(NU, dU.code, oU),
+           style: {
+             color: (0, tU.c)(oU.level)
+           },
+           children: [(0, AU.jsx)(gU.c, {
+             name: "trophy"
+           }), NU("achievements:accountLevel", {
+             level: oU.level.toLocaleString(dU.code)
+           })]
+         }), (0, AU.jsx)(pU.b, {
+           showcase: FU.achShowcase,
+           compact: !0
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L135-L138` → after: `L164-L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L164-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/251.js#L164-L301) · [Before (L135-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/251.js#L135-L138)

```diff
-     var rU = yU(39166);
-     const aU = 6;
- 
-     function OU(UU) {
+   },
+   39595: (UU, uU, FU) => {
+     FU.d(uU, {
+       e: () => bU,
+       f: () => KU,
+       h: () => qU
+     });
+     var tU = FU(55),
+       aU = FU(2013),
+       gU = FU.n(aU),
+       pU = FU(177),
+       nU = FU(2204),
+       NU = FU(1849),
+       dU = FU(2030),
+       AU = FU(1342);
+     const oU = new(gU())({
+ ... (122 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L140-L230` → after: `L303-L335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L303-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/251.js#L303-L335) · [Before (L140-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/251.js#L140-L230)

```diff
-       let {
-         gameNameWithVariation: yU,
-         inEventPanel: qU
-       } = UU;
-       const RU = function(UU) {
-           var oU;
-           return null !== (oU = kU.g.getAchievementSetsForGame((0, VU.f)(UU, !0))[0]) && void 0 !== oU ? oU : null
-         }(yU),
-         DU = (0, rU.g)(RU && {
-           achScope: RU.scope
-         }),
-         ZU = "loaded" === DU.status ? DU.response : null;
-       return RU && null !== (null === ZU || void 0 === ZU ? void 0 : ZU.achView) && (0, MU.i)(null !== (oU = null === ZU || void 0 === ZU ? void 0 : ZU.achReleasedScopes) && void 0 !== oU ? oU : MU.e.releasedSets, RU.scope) ? (0, eU.jsx)(JU, {
-         set: RU,
-         response: ZU,
-         inEventPanel: qU
- ... (75 more removed lines; see GitHub link above)
+       return uU || (null !== (FU = UU.achXp) && void 0 !== FU ? FU : 0) > 0 || pU(UU)
+     }
+ 
+     function NU(UU) {
+       let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tU.h;
+       const FU = [],
+         pU = [];
+       let nU = 0;
+       for (const tU of UU) {
+         const UU = uU.getDefinition(tU);
+         UU && (uU.isClaimableIn(tU, []) ? (FU.push(tU), nU += (0, aU.U)(UU)) : pU.push((0, gU.i)(tU).scope))
+       }
+       if (0 === FU.length && 0 === pU.length) return null;
+       const NU = new Set(pU);
+       return {
+         keys: FU,
+ ... (17 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L233` → after: `L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/251.js#L338) · [Before (L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/251.js#L233)

```diff
-   36526: (UU, oU, yU) => {
+   36838: (UU, uU, FU) => {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L235` → after: `L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/251.js#L340) · [Before (L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/251.js#L235)

```diff
-       d: () => qU
+       c: () => tU
```
