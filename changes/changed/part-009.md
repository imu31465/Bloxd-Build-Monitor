# Changed — Bundle Modifications Report (Part 009 / 073)

- **Updated at**: `2026-12-01T00:58 JST`
- **Part**: `9 / 73` (**307** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 008](part-008.md) · [Part 010 →](part-010.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/226.js` (rsoc6a.fa9d956b → u1vbvt.471173eb · continued)

- **File**: `bundles/bloxd.io/chunks/js/226.js` (52 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65)

#### 12. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L4811-L5209` → after: `L90-L323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L90-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/226.js#L90-L323) · [Before (L4811-L5209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/226.js#L4811-L5209)

```diff
-         if (!RX) return;
-         const fX = Math.floor(RX[0]),
-           aX = Math.floor(RX[1]),
-           nX = Math.floor(RX[2]),
-           {
-             origin: AX,
-             size: oX
-           } = this.map.area;
-         if (fX !== this.block.x || aX !== this.block.y || nX !== this.block.z) {
-           fX === this.block.x && nX === this.block.z || (this.terrain.focusOn(fX, nX), this.address = oa(fX, nX, XX.cameraHeading, this.address)), this.block = {
-             x: fX,
-             y: aX,
-             z: nX
-           };
-           const RX = this.map.city && (iX = this.address, LX = aX, cX = this.inSewers, !(LX >= (cX ? -1 : -3)) && ("street" === iX.kind || "junction" === iX.kind || "tile" === iX.kind && !da.has(iX.district))),
-             CX = ia(this.address);
- ... (383 more removed lines; see GitHub link above)
+         let oC = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+         if (this.refresh.frame(CC, lC && !oC), !lC) return void this.leave(CC);
+         const aC = CC - this.lastFrameMs,
+           PC = this.resizeStall(CC);
+         if (aC > 2e3 && !PC && this.leave(this.lastFrameMs), !this.wasMeasuring) return this.wasMeasuring = !0, this.lastFrameMs = CC, this.quietUntilMs = Math.max(this.quietUntilMs, CC + SC), this.graceUntilMs = CC + SC, this.windowStartMs = -1, void(this.slowStartMs = -1);
+         aC > 500 && (this.hitch(CC), PC && (this.slowStartMs = -1)), this.lastFrameMs = CC, CC >= this.quietUntilMs && this.countWindow(CC, DC, oC) || DC && CC >= this.graceUntilMs && this.countSlow(CC, oC)
+       }
+       countWindow(CC, DC, lC) {
+         if (this.windowStartMs < 0) return !!DC && (this.windowStartMs = CC, this.lastDrawnMs = CC, this.windowIntervals = 0, this.windowHeld = 0, this.windowMaxIntervalMs = 0, this.windowMasked = lC, !1);
+         if (this.windowMasked ||= lC, !DC) return this.windowHeld++, !1;
+         this.windowIntervals++, this.windowMaxIntervalMs = Math.max(this.windowMaxIntervalMs, CC - this.lastDrawnMs), this.lastDrawnMs = CC;
+         const oC = CC - this.windowStartMs;
+         if (oC < uC) return !1;
+         const aC = this.windowIntervals,
+           PC = 1e3 * aC / oC,
+           AC = this.windowHeld,
+ ... (218 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L5211` → after: `L325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/226.js#L325) · [Before (L5211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/226.js#L5211)

```diff
-       })
+       }
```

#### 14. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L5214-L5228` → after: `L336-L337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L336-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/226.js#L336-L337) · [Before (L5214-L5228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/226.js#L5214-L5228)

```diff
-     function Ea(XX) {
-       let {
-         frame: RX,
-         nav: CX
-       } = XX;
-       const {
-         t: fX
-       } = (0, WX.E)(), aX = (0, rf.c)(RX, !0, "", 1);
-       return (0, iX.useEffect)((() => {
-         CX.setFullMapZoom(aX.view)
-       }), [CX, aX.view]), (0, JX.jsx)(tf.d, {
-         zoom: aX,
-         zoomInLabel: fX("greenvilleGame:mapZoomIn"),
-         zoomOutLabel: fX("greenvilleGame:mapZoomOut")
-       })
+     function VC() {
+       return (0, LC.M)(aC.e.get("clientEscMenuOptions").pixelScale) * (0, LC.G)()
```

#### 15. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L5233-L5287` → after: `L340-L341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L340-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/226.js#L340-L341) · [Before (L5233-L5287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/226.js#L5233-L5287)

```diff
-     function Xn(XX) {
-       let {
-         controller: RX,
-         onOpen: CX
-       } = XX;
-       const [fX, aX] = (0, iX.useState)((() => RX.isMapShown()));
-       (0, SX.c)(Wa, (() => {
-         aX(RX.isMapShown())
-       }));
-       const nX = (0, lX.e)(),
-         {
-           isTouchScreen: AX
-         } = (0, TX.n)(["isTouchScreen"]),
-         {
-           t: oX
-         } = (0, WX.E)(),
- ... (39 more removed lines; see GitHub link above)
+     function HC() {
+       return (0, LC.s)(VC())
```

#### 16. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L5289-L5300` → after: `L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/226.js#L343) · [Before (L5289-L5300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/226.js#L5289-L5300)

```diff
-     const Rn = CX.p + "static/media/greenvilleCity.eadd76d06b8dfb594e19.png",
-       Cn = CX.p + "static/media/greenvilleGrove.71253c8c4ae6c9cacba5.png",
-       fn = {
-         area: ca,
-         imageUrl: Rn,
-         city: !0
-       },
-       an = {
-         area: ha,
-         imageUrl: Cn,
-         city: !1
-       };
+     let WC = null;
```

#### 17. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L5302-L5303` → after: `L345-L355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L345-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/226.js#L345-L355) · [Before (L5302-L5303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/226.js#L5302-L5303)

```diff
-     function nn(XX) {
-       return XX >= 75 ? "face-smile" : XX >= 50 ? "face-diagonal-mouth" : XX >= 25 ? "face-worried" : "face-dizzy"
+     function mC() {
+       if (null === WC) {
+         const CC = new URLSearchParams(window.location.search).get("stepProbe"),
+           DC = Number(null !== CC && void 0 !== CC ? CC : ""),
+           {
+             keepShare: lC,
+             weakKeepShare: oC
+           } = vC.c.probe;
+         WC = 1 === DC ? (0, IC.g)() ? oC : lC : DC > .5 && DC < 1 ? DC : 0, null !== CC && 0 !== DC && 0 === WC && console.warn(`?stepProbe=${CC} is not 0, 1 or a share over 0.5 and under 1: the probe is off`)
+       }
+       return WC
```

#### 18. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L5306-L5308` → after: `L358-L359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L358-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/226.js#L358-L359) · [Before (L5306-L5308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/226.js#L5306-L5308)

```diff
-     function An(XX) {
-       const RX = Math.round(XX);
-       return `${RX>0?"+":""}${RX}%`
+     function fC() {
+       return mC() > 0 ? FC : tC
```

#### 19. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L5311-L5322` → after: `L362-L364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L362-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/226.js#L362-L364) · [Before (L5311-L5322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/226.js#L5311-L5322)

```diff
-     function Ln(XX) {
-       let {
-         controller: RX
-       } = XX;
-       (0, SX.d)(sC, null);
-       const CX = RX.getMood();
-       return CX ? (0, JX.jsx)(uX.c, {
-         placement: "statBars",
-         children: (0, JX.jsx)(cn, {
-           mood: CX
-         })
-       }) : null
+     function GC() {
+       const CC = bC.i.getItem(fC());
+       return "object" !== typeof CC || null === CC || "string" !== typeof CC.gpu ? null : CC
```

#### 20. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L5326-L5403` → after: `L368-L372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L368-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/226.js#L368-L372) · [Before (L5326-L5403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/226.js#L5326-L5403)

```diff
-       let {
-         mood: RX
-       } = XX;
-       const {
-         t: CX
-       } = (0, WX.E)(), fX = function(XX) {
-         const [, RX] = (0, iX.useState)(0);
-         return (0, iX.useEffect)((() => {
-           const CX = XX - performance.now();
-           if (CX <= 0) return;
-           const fX = window.setTimeout((() => {
-             RX((XX => XX + 1))
-           }), CX);
-           return () => {
-             window.clearTimeout(fX)
-           }
- ... (62 more removed lines; see GitHub link above)
+       return {
+         untilEpochMs: Date.now() + (CC.untilMs - performance.now()),
+         backoffMs: CC.backoffMs,
+         fps: CC.fps
+       }
```

#### 21. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L5407-L5414` → after: `L376-L380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L376-L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/226.js#L376-L380) · [Before (L5407-L5414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/226.js#L5407-L5414)

```diff
-       let {
-         controller: RX
-       } = XX;
-       (0, SX.d)(HC, null);
-       const CX = RX.getPlace();
-       return "hudHome" !== (null === CX || void 0 === CX ? void 0 : CX.kind) || null === CX.runStartedAt ? null : (0, JX.jsx)(hn, {
-         startedAt: CX.runStartedAt
-       })
+       return void 0 === CC || "number" !== typeof CC.fps ? null : {
+         untilMs: performance.now() + (CC.untilEpochMs - Date.now()),
+         backoffMs: CC.backoffMs,
+         fps: CC.fps
+       }
```

#### 22. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L5417-L5490` → after: `L384-L387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L384-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/226.js#L384-L387) · [Before (L5417-L5490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/226.js#L5417-L5490)

```diff
-     function hn(XX) {
-       let {
-         startedAt: RX
-       } = XX;
-       const CX = Math.max(0, Math.floor(-(0, Ff.e)(RX)));
-       return (0, JX.jsx)("div", {
-         className: "GreenvilleMarketCountdown",
-         role: "timer",
-         children: (0, JX.jsxs)("div", {
-           className: "GreenvilleMarketCountdownTime FullyFancyText",
-           children: [Math.floor(CX / 60), ":", String(CX % 60).padStart(2, "0")]
-         })
-       })
-     }
-     const Pn = "greenvilleSmugglerView",
-       Gn = {
- ... (58 more removed lines; see GitHub link above)
+     function NC() {
+       if (null === YC) {
+         const CC = new URLSearchParams(window.location.search).get("msaa");
+         YC = aC.e.get("clientEscMenuOptions").antiAliasing && ("0" === CC || "1" !== CC && !(0, KC.f)("antiAliasing") && (0, IC.g)())
```

#### 23. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L5507-L5550` → after: `L393-L394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L393-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/226.js#L393-L394) · [Before (L5507-L5550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/226.js#L5507-L5550)

```diff
-       let {
-         controller: RX
-       } = XX;
-       const CX = (0, SX.d)(Pn, RX.getView()),
-         fX = wX(),
-         {
-           t: aX
-         } = (0, WX.E)();
-       return (0, JX.jsx)(en.e, {
-         keys: bn,
-         open: CX.open,
-         onDismiss: RX.dismiss,
-         wallet: [{
-           itemName: IX,
-           amount: fX
-         }],
- ... (28 more removed lines; see GitHub link above)
+       const DC = "number" === typeof CC ? Date.now() - CC : -1;
+       return DC >= 0 && DC < JC
```

#### 24. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L5552-L5565` → after: `L396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/226.js#L396) · [Before (L5552-L5565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/226.js#L5552-L5565)

```diff
-     const Tn = [{
-         transform: "translateY(100%)",
-         opacity: 0
-       }, {
-         transform: "translateY(0)",
-         opacity: 1
-       }],
-       un = [{
-         transform: "translateY(-100%)",
-         opacity: 0
-       }, {
-         transform: "translateY(0)",
-         opacity: 1
-       }];
+     let CD = null;
```

#### 25. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L5567-L5568` → after: `L398-L399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L398-L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/226.js#L398-L399) · [Before (L5567-L5568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/226.js#L5567-L5568)

```diff
-     function jn(XX) {
-       return XX ? `${XX.number}|${XX.street.name}` : ""
+     function DD() {
+       return CD ??= (0, PC.getDeviceDefaultPixelScale)(), lD(CD)
```

#### 26. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L5572-L5625` → after: `L403-L410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L403-L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/226.js#L403-L410) · [Before (L5572-L5625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/226.js#L5572-L5625)

```diff
-       let {
-         address: RX,
-         large: CX,
-         rootRef: fX
-       } = XX;
-       const aX = function(XX) {
-           switch (XX.kind) {
-             case "junction":
-               return [{
-                 street: XX.along,
-                 number: null
-               }, {
-                 street: XX.cross,
-                 number: null
-               }];
-             case "plot":
- ... (38 more removed lines; see GitHub link above)
+       const DC = aC.e.get("clientEscMenuOptions");
+       return DC.pixelSmoothing && !(0, KC.f)("pixelScale") && DC.pixelScale === CC
+     }
+     let oD = null,
+       aD = 0;
+ 
+     function PD() {
+       if (null === oD || aD !== VC()) {
```

#### 27. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L5627-L5654` → after: `L412-L420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L412-L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/226.js#L412-L420) · [Before (L5627-L5654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/226.js#L5627-L5654)

```diff
-         const RX = fX.current,
-           aX = cX.current;
-         cX.current = {
-           large: CX,
-           top: RX.offsetTop,
-           height: RX.offsetHeight
-         }, aX.large === CX || 0 === aX.height || 0 === RX.offsetHeight || window.matchMedia("(prefers-reduced-motion: reduce)").matches || (null === (XX = hX.current) || void 0 === XX || XX.cancel(), hX.current = RX.animate([{
-           transform: `translateY(${aX.top-RX.offsetTop}px) scale(${aX.height/RX.offsetHeight})`
-         }, {
-           transform: "none"
-         }], {
-           duration: 260,
-           easing: "ease-out"
-         }))
-       }), [CX, nX, jn(aX[0]), jn(aX[1])]), (0, iX.useEffect)((() => {
-         const XX = fX.current,
- ... (12 more removed lines; see GitHub link above)
+         aD = VC();
+         const DC = Number(null !== (CC = new URLSearchParams(window.location.search).get(OC)) && void 0 !== CC ? CC : ""),
+           lC = HC();
+         if (DC > 0 && DC <= 1) oD = (0, LC.B)(lC, lC[0] / DC);
+         else {
+           const CC = GC(),
+             DC = AD(lC, VC()),
+             oC = !(0, IC.m)() && pC(null === CC || void 0 === CC ? void 0 : CC.heldAt) && (null === CC || void 0 === CC ? void 0 : CC.heldTarget) === VC() ? null === CC || void 0 === CC ? void 0 : CC.heldN : void 0;
+           oD = "number" === typeof oC ? Math.min(DC, (0, LC.B)(lC, oC)) : DC
```

#### 28. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L5656-L5679` → after: `L422-L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L422-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/226.js#L422-L423) · [Before (L5656-L5679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/226.js#L5656-L5679)

```diff
-       }), [fX]);
-       const [PX, GX] = aX;
-       return (0, JX.jsxs)("div", {
-         ref: fX,
-         className: QX()("GreenvilleNavSign", {
-           Large: CX
-         }),
-         children: [(0, JX.jsxs)("div", {
-           className: "GreenvilleNavBlade",
-           children: [null !== nX && (0, JX.jsx)("span", {
-             className: "GreenvilleNavHeader",
-             children: nX
-           }), (0, JX.jsx)(zn, {
-             blade: PX,
-             textRef: AX
-           })]
- ... (8 more removed lines; see GitHub link above)
+       }
+       return oD
```

#### 29. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L5682-L5700` → after: `L426-L427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L426-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/226.js#L426-L427) · [Before (L5682-L5700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/226.js#L5682-L5700)

```diff
-     function zn(XX) {
-       let {
-         blade: RX,
-         textRef: CX
-       } = XX;
-       return (0, JX.jsxs)("span", {
-         ref: CX,
-         className: "GreenvilleNavBladeText",
-         children: [null !== RX.number && (0, JX.jsx)("span", {
-           className: "GreenvilleNavNumber",
-           children: RX.number
-         }), (0, JX.jsxs)("span", {
-           className: "GreenvilleNavStreet",
-           children: [RX.street.shortName, " ", (0, JX.jsx)("span", {
-             className: "GreenvilleNavSuffix",
-             children: RX.street.suffix
- ... (3 more removed lines; see GitHub link above)
+     function AD(CC, DC) {
+       return (0, LC.B)(CC, (0, LC.F)(DC))
```

#### 30. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L5726-L5832` → after: `L430-L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L430-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/226.js#L430-L432) · [Before (L5726-L5832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/226.js#L5726-L5832)

```diff
-     function Bn(XX) {
-       var RX;
-       let {
-         controller: CX,
-         nav: fX
-       } = XX;
-       (0, SX.d)(HC, null), (0, SX.d)(Wa, null);
-       const {
-         t: aX
-       } = (0, WX.E)(), nX = (0, lX.e)(), AX = (0, iX.useRef)(null), oX = (0, iX.useRef)(null), LX = (0, iX.useRef)(null), cX = (0, iX.useRef)(null), dX = (0, iX.useRef)(null), hX = (0, iX.useRef)(null), PX = (0, vR.h)("hiddenPlayerNames"), GX = CX.getPlace(), NX = fX.getAddress() … [truncated]
-         if (fX) return {
-           key: "sewers",
-           name: XX("greenvilleGame:placeSewers"),
-           eyebrow: null
-         };
-         switch (RX.kind) {
- ... (91 more removed lines; see GitHub link above)
+     function KD(CC, DC, lC) {
+       const oC = CC.length - 1;
+       return !(0, PC.isMobile)() || mC() > 0 && (0, IC.g)() ? oC : Math.min(oC, Math.max(lC, AD(CC, DC) + vC.c.pixels.mobileRungsBelowStart))
```

#### 31. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L5835-L5860` → after: `L435-L441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L435-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/226.js#L435-L441) · [Before (L5835-L5860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/226.js#L5835-L5860)

```diff
-     function Vn(XX) {
-       let {
-         title: RX,
-         tagRef: CX,
-         job: fX,
-         home: aX,
-         sewers: nX
-       } = XX;
-       return (0, JX.jsxs)("div", {
-         ref: CX,
-         className: QX()("GreenvillePlaceTag", {
-           Sewers: nX
-         }),
-         role: "status",
-         children: [null !== RX.eyebrow && (0, JX.jsx)("span", {
-           className: "GreenvillePlaceTagEyebrow",
- ... (10 more removed lines; see GitHub link above)
+     function LD(CC, DC) {
+       var lC;
+       const oC = DC.indexOf(null !== (lC = CC.failedUpN) && void 0 !== lC ? lC : -1);
+       return oC >= 0 && pC(CC.failedUpAt) ? {
+         step: oC,
+         untilMs: performance.now() + vC.c.stepUp.failWaitsMs[0]
+       } : null
```

#### 32. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L5863-L5909` → after: `L448-L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L448-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/226.js#L448-L449) · [Before (L5863-L5909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/226.js#L5863-L5909)

```diff
-     function Mn(XX) {
-       let {
-         job: RX
-       } = XX;
-       const {
-         t: CX
-       } = (0, WX.E)(), {
-         level: fX,
-         expInto: aX,
-         expNeeded: nX
-       } = RX, AX = 0 === nX;
-       return (0, JX.jsxs)("div", {
-         className: "GreenvillePlaceTagRow",
-         children: [(0, JX.jsx)("span", {
-           className: "GreenvillePlaceTagJob",
-           "aria-hidden": "true",
- ... (31 more removed lines; see GitHub link above)
+     function kD() {
+       for (const CC of hD) CC()
```

#### 33. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L5912-L5957` → after: `L452-L453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L452-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/226.js#L452-L453) · [Before (L5912-L5957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/226.js#L5912-L5957)

```diff
-     function Un(XX) {
-       let {
-         status: RX
-       } = XX;
-       const {
-         t: CX
-       } = (0, WX.E)();
-       switch (RX.kind) {
-         case "hudTier":
-           return (0, JX.jsxs)("span", {
-             className: QX()("GreenvillePlaceChip", {
-               Locked: RX.locked
-             }),
-             children: [RX.locked && (0, JX.jsx)(nR.c, {
-               name: "lock"
-             }), CX(`greenvilleGame:${RX.tierKey}`)]
- ... (30 more removed lines; see GitHub link above)
+     function QD() {
+       return bD ? null : (uD(), null === vD ? (null !== CD || null !== (0, PC.peekGpuVendor)() ? DD() : lD(1)) ? PD() : null : DD() ? vD.currentStep() : null)
```

#### 34. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L5960-L5981` → after: `L456-L461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L456-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/226.js#L456-L461) · [Before (L5960-L5981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/226.js#L5960-L5981)

```diff
-     function Fn(XX) {
-       let {
-         home: RX
-       } = XX;
-       const {
-         t: CX
-       } = (0, WX.E)();
-       return RX.pvp || RX.parkour || !RX.visitorsAllowed ? (0, JX.jsxs)("div", {
-         className: "GreenvillePlaceTagRow GreenvillePlaceTagChips",
-         children: [RX.pvp && (0, JX.jsx)("span", {
-           className: "GreenvillePlaceChip Danger",
-           children: CX("greenvilleGame:houseChipPvp")
-         }), RX.parkour && (0, JX.jsx)("span", {
-           className: "GreenvillePlaceChip",
-           children: CX("greenvilleGame:houseChipParkour")
-         }), !RX.visitorsAllowed && (0, JX.jsxs)("span", {
- ... (6 more removed lines; see GitHub link above)
+     function rD() {
+       const CC = QD();
+       if (null === CC) return null;
+       const DC = HC(),
+         lC = DC[Math.min(CC, DC.length - 1)];
+       return lC === yD() ? null : lC
```

#### 35. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L5993-L5994` → after: `L464-L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L464-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/226.js#L464-L465) · [Before (L5993-L5994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/226.js#L5993-L5994)

```diff
-     function Kn(XX) {
-       return null === XX ? "" : "jobs" === XX.kind ? XX.kind : `${XX.owner}|${XX.lineKey}|${XX.action}`
+     function yD() {
+       return (0, LC.x)(aC.e.get("clientEscMenuOptions").pixelScale, (0, LC.G)())
```

#### 36. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L5996-L6191` → after: `L467-L469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L467-L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/226.js#L467-L469) · [Before (L5996-L6191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/226.js#L5996-L6191)

```diff
-     class qn {
-       constructor(XX, RX, CX, fX, aX, nX) {
-         this.markers = XX, this.ed = RX, this.send = CX, this.pacer = fX, this.celebrate = aX, this.nav = nX, this.view = vn, this.picks = void 0, this.waiting = [], this.pressed = new Map, this.moveInTimer = null, this.flushing = !1, this.unsubscribePacer = void 0, this.go = ()  … [truncated]
-           this.press(mn)
-         }, this.goTo = XX => {
-           this.waiting = this.waiting.filter((XX => {
-             let {
-               command: RX
-             } = XX;
-             return !RX.startsWith(`${mn} `)
-           })), this.press(`${mn} ${XX}`)
-         }, this.skip = XX => {
-           this.press(`${oX}skip ${XX}`)
-         }, this.UP = XX => {
-           const RX = this.view.picker;
-           null === RX || RX.movingIn || XX === this.picks.getLatest() || (this.picks.pushLatest(XX), this.set({
- ... (180 more removed lines; see GitHub link above)
+ 
+     function iD() {
+       return null !== vD && null !== rD()
```

#### 37. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L6195` → after: `L472-L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L472-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/226.js#L472-L476) · [Before (L6195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/226.js#L6195)

```diff
-     function Dn() {}
+     function XD() {
+       if (null === vD) return !1;
+       const CC = rD();
+       return null !== CC && CC > yD()
+     }
```

#### 38. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L6197-L6219` → after: `L478-L479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L478-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/226.js#L478-L479) · [Before (L6197-L6219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/226.js#L6197-L6219)

```diff
-     function In(XX) {
-       let {
-         controller: RX
-       } = XX;
-       (0, SX.d)(xn, null);
-       const CX = RX.getView().picker;
-       return (0, JX.jsx)(cR.b, {
-         show: null !== CX,
-         forcePointerUnlock: null !== CX,
-         close: Dn,
-         globallyUniqueKey: "greenvilleHousePicker",
-         escDoesExit: !1,
-         closeOnPressBackground: !1,
-         padBackCloses: !1,
-         doGameplayStartStopOnShow: !0,
-         cameraKeeper: !0,
- ... (7 more removed lines; see GitHub link above)
+     function RD() {
+       kD()
```

#### 39. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L6223-L6275` → after: `L483-L485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L483-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/226.js#L483-L485) · [Before (L6223-L6275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/226.js#L6223-L6275)

```diff
-       let {
-         picker: RX,
-         controller: CX
-       } = XX;
-       const {
-         t: fX
-       } = (0, WX.E)();
-       return (0, JX.jsxs)("section", {
-         className: "GreenvilleHousePicker",
-         role: "dialog",
-         "aria-modal": "true",
-         "aria-labelledby": Yn,
-         children: [(0, JX.jsx)("h2", {
-           id: Yn,
-           className: "GreenvilleHousePickerTitle",
-           children: fX("greenvilleGame:tutPickerTitle")
- ... (37 more removed lines; see GitHub link above)
+       return hD.add(CC), () => {
+         hD.delete(CC)
+       }
```

#### 40. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L6286-L6302` → after: `L488-L501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L488-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/226.js#L488-L501) · [Before (L6286-L6302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/226.js#L6286-L6302)

```diff
-     function On(XX) {
-       let {
-         controller: RX,
-         hud: CX
-       } = XX;
-       (0, SX.d)(xn, null);
-       const fX = RX.getView().card;
-       return (0, JX.jsxs)(JX.Fragment, {
-         children: ["step" === (null === fX || void 0 === fX ? void 0 : fX.kind) && (0, JX.jsx)(gn, {
-           card: fX,
-           controller: RX,
-           hud: CX
-         }), "jobs" === (null === fX || void 0 === fX ? void 0 : fX.kind) && (0, JX.jsx)(En, {
-           card: fX,
-           controller: RX
-         })]
- ... (1 more removed lines; see GitHub link above)
+     function xD(CC, DC, lC) {
+       var aC;
+       if (null !== vD || bD || (0, IC.m)()) return;
+       const PC = (0, MC.e)(CC, DC, lC);
+       null !== PC && ((0, IC.o)(PC.vendor), "" !== PC.renderer && (0, oC.n)(PC.vendor, PC.renderer)), cD = `${CC}:${(null===PC||void 0===PC?void 0:PC.renderer)||(null===PC||void 0===PC?void 0:PC.vendor)||""}`, (null === (aC = GC()) || void 0 === aC ? void 0 : aC.gpu) !== cD && (b … [truncated]
+         gpu: cD
+       }), oD = null), wD(), document.addEventListener("visibilitychange", (() => {
+         if (document.hidden) try {
+           var CC;
+           null === (CC = vD) || void 0 === CC || CC.hidden()
+         } catch (DC) {
+           dD(), console.error("The quality steps stopped", DC)
+         }
+       }))
```

#### 41. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L6305-L6343` → after: `L505-L546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L505-L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/226.js#L505-L546) · [Before (L6305-L6343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/226.js#L6305-L6343)

```diff
-     function gn(XX) {
-       let {
-         card: RX,
-         controller: CX,
-         hud: fX
-       } = XX;
-       const {
-         t: aX
-       } = (0, WX.E)(), {
-         isTouchScreen: nX
-       } = (0, TX.n)(["isTouchScreen"]);
-       (0, SX.d)(HC, null);
-       const AX = fX.getPlace(),
-         oX = "hudJob" === (null === AX || void 0 === AX ? void 0 : AX.kind) && "quarry" === AX.place,
-         iX = aX(`greenvilleGame:${RX.lineKey}${RX.byDevice&&nX?"Touch":""}`, {
-           count: (0, KX.e)(RX.count),
- ... (23 more removed lines; see GitHub link above)
+     function wD() {
+       var CC;
+       const DC = null !== (CC = GC()) && void 0 !== CC ? CC : {
+           gpu: cD
+         },
+         lC = HC();
+       nD = VC();
+       const oC = PD();
+       vD = new dC({
+           changed: kD,
+           pb: () => {
+             jD({
+               heldN: void 0
+             })
+           },
+           eK: CC => {
+ ... (26 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L6345-L6352` → after: `L548-L572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L548-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/226.js#L548-L572) · [Before (L6345-L6352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/226.js#L6345-L6352)

```diff
-         compactAction: cX,
-         children: [LX && (0, JX.jsx)("div", {
-           className: "GreenvilleTutorialCardBar",
-           "aria-hidden": "true",
-           children: (0, JX.jsx)("span", {
-             style: {
-               width: `${Math.min(100,100*RX.count/RX.goal)}%`
-             }
+         function(CC) {
+           const DC = {
+             get step() {
+               return CC.currentStep()
+             },
+             get n() {
+               var CC;
+               return null !== (CC = rD()) && void 0 !== CC ? CC : yD()
+             },
+             get scale() {
+               var CC;
+               return HC()[0] / (null !== (CC = rD()) && void 0 !== CC ? CC : yD())
+             },
+             get msaaOff() {
+               return NC()
+             },
+ ... (9 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L6354-L6361` → after: `L574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/226.js#L574) · [Before (L6354-L6361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/226.js#L6354-L6361)

```diff
-         }), (cX || RX.skippable) && (0, JX.jsxs)("div", {
-           className: "GreenvilleTutorialCardActions",
-           children: [cX, RX.skippable && (0, JX.jsx)(tn, {
-             owner: RX.owner,
-             controller: CX
-           })]
-         })]
-       })
+         }(vD), kD()
```

#### 44. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L6364-L6407` → after: `L577-L578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L577-L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/226.js#L577-L578) · [Before (L6364-L6407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/226.js#L6364-L6407)

```diff
-     function En(XX) {
-       let {
-         card: RX,
-         controller: CX
-       } = XX;
-       const {
-         t: fX
-       } = (0, WX.E)();
-       return (0, JX.jsxs)(rn, {
-         heading: (0, JX.jsx)("span", {
-           className: "GreenvilleTutorialCardLine",
-           children: fX("greenvilleGame:tutJobsTitle")
-         }),
-         children: [(0, JX.jsx)("ul", {
-           className: "GreenvilleTutorialCardJobs",
-           children: RX.places.map((XX => (0, JX.jsxs)("li", {
- ... (28 more removed lines; see GitHub link above)
+     function uD() {
+       null !== vD && VC() !== nD && (oD = null, wD())
```

#### 45. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L6411-L6424` → after: `L582-L585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L582-L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/226.js#L582-L585) · [Before (L6411-L6424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/226.js#L6411-L6424)

```diff
-       let {
-         owner: RX,
-         controller: CX
-       } = XX;
-       const {
-         t: fX
-       } = (0, WX.E)();
-       return (0, JX.jsx)(AR.h, {
-         className: "GreenvilleTutorialCardSkip",
-         touchPressOn: "pointerup",
-         onClick: () => {
-           CX.skip(RX)
-         },
-         children: fX("guide" === RX ? "greenvilleGame:tutSkip" : "greenvilleGame:tutKnowThis")
+       bC.i.setItem(fC(), {
+         ...GC(),
+         ...CC,
+         gpu: cD
```

#### 46. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L6428-L6457` → after: `L593-L594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L593-L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/226.js#L593-L594) · [Before (L6428-L6457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/226.js#L6428-L6457)

```diff
-     function rn(XX) {
-       let {
-         heading: RX,
-         compactAction: CX,
-         children: fX
-       } = XX;
-       const aX = (0, Hn.f)(),
-         [nX, AX] = (0, iX.useState)(!1),
-         oX = aX && !nX;
-       return (0, JX.jsxs)("div", {
-         className: QX()("GreenvilleTrackerCard GreenvilleTutorialCard", {
-           Compact: oX
-         }),
-         children: [(0, JX.jsxs)("div", {
-           className: "GreenvilleTutorialCardHead",
-           children: [aX && (0, JX.jsxs)("button", {
- ... (14 more removed lines; see GitHub link above)
+     function UD() {
+       SD++
```

#### 47. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L6460-L6491` → after: `L597-L599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L597-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/226.js#L597-L599) · [Before (L6460-L6491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/226.js#L6460-L6491)

```diff
-     function XA(XX) {
-       let {
-         controller: RX
-       } = XX;
-       (0, SX.d)(xn, null), (0, SX.d)(Za, null);
-       const {
-         isTouchScreen: CX
-       } = (0, TX.n)(["isTouchScreen"]), {
-         t: fX
-       } = (0, WX.E)(), aX = RX.getTarget(), nX = RX.getShownHome();
-       return null === aX && null === nX ? null : (0, JX.jsxs)("div", {
-         className: "GreenvilleMarketWaypoints",
-         children: [null !== aX && (0, JX.jsx)(If, {
-           bind: RX.markers.bindMarker(yn),
-           house: !0,
-           label: fX(aX.labelKey),
- ... (16 more removed lines; see GitHub link above)
+     function TD(CC, DC, lC) {
+       let oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
+       uD(), null !== vD && (CC - sD >= 1e3 && (ZD = SD - BD > vC.c.sceneChange.meshesPerSecond, BD = SD, sD = CC), qC.e.isHeld() || eC.e.isHeld() ? vD.paused(CC) : vD.frame(CC, DC, lC && !document.hidden && DD(), ZD || oC > 0 || (0, AC.p)()))
```

#### 48. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L6493-L6577` → after: `L601-L605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L601-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/226.js#L601-L605) · [Before (L6493-L6577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/226.js#L6493-L6577)

```diff
-     const RA = function(XX, RX, CX, aX) {
-       let nX, {
-         localPlayerId: AX
-       } = aX;
-       const oX = new eX((XX => {
-           LX.j.ed(NX, XX)
-         })),
-         bX = new Sf((XX => {
-           LX.j.ed(jf, XX)
-         })),
-         QX = {
-           onGain: () => {
-             nX.playSound(AX, "rpgHandleCoins1", .5, .9 + .3 * Math.random())
-           },
-           onCoinLanded: (XX, RX) => {
-             nX.playSound(AX, "pickUp", .3, 1 + .5 * XX / Math.max(1, RX - 1))
- ... (69 more removed lines; see GitHub link above)
+ 
+     function dD() {
+       if (!bD) {
+         bD = !0, null !== vD && (vD = null, jD({
+           noGain: void 0
```

#### 49. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L6579-L6664` → after: `L607-L610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L607-L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/226.js#L607-L610) · [Before (L6579-L6664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/226.js#L6579-L6664)

```diff
-       TX.push(SX, zX, WX, UX, FX, yX, BX);
-       let kX = null,
-         mX = null,
-         vX = null;
-       return {
-         onCreate: XX => {
-           nX = XX, pX.start(XX), VX = new sf(ZX), MX = new qn(new GX.c(Hf, "greenvilleGame:marketDistance"), (XX => {
-             LX.j.ed(xn, XX)
-           }), (RX => {
-             XX.sendCommand(RX)
-           }), jX, bX.celebrate, pX), kX = (0, PX.J)((0, iX.createElement)(iX.Fragment, null, (0, iX.createElement)(xX, {
-             controller: oX
-           }), (0, iX.createElement)(Jf, {
-             controller: bX
-           }), (0, iX.createElement)(Yf, {
-             market: ZX,
- ... (70 more removed lines; see GitHub link above)
+         try {
+           kD()
+         } catch (CC) {
+           console.error("The quality steps' resize to the player's n failed", CC)
```

#### 50. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L6669` → after: `L620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/226.js#L620) · [Before (L6669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/226.js#L6669)

```diff
-   41156: (XX, RX, CX) => {
+   35752: (CC, DC, lC) => {
```

#### 51. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L6671-L6672` → after: `L622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/226.js#L622) · [Before (L6671-L6672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/226.js#L6671-L6672)

```diff
-       c: () => oX,
-       g: () => AX
+       e: () => PC
```

#### 52. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L6674-L6707` → after: `L624-L649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L624-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/226.js#L624-L649) · [Before (L6674-L6707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/226.js#L6674-L6707)

```diff
-     var fX = CX(5691);
-     const aX = {
-         Water: [63, 118, 228],
-         Lava: [232, 110, 30]
-       },
-       nX = [150, 150, 150],
-       AX = -2147483648;
-     class oX {
-       constructor(XX) {
-         this.averages = XX, this.byId = new Map
-       }
-       get(XX) {
-         var RX, CX, AX, oX, iX;
-         const LX = this.byId.get(XX);
-         if (void 0 !== LX) return LX;
-         const cX = null !== (RX = null === (CX = fX.k[XX]) || void 0 === CX ? void 0 : CX.name) && void 0 !== RX ? RX : "",
- ... (18 more removed lines; see GitHub link above)
+     var oC = lC(125),
+       aC = lC(152);
+ 
+     function PC(CC, DC, lC) {
+       if ("webgpu" === CC) return lC ? ((0, oC.seedGpuVendor)(lC), {
+         vendor: lC,
+         renderer: ""
+       }) : null;
+       try {
+         const lC = function(CC, DC) {
+           if ("transferControlToOffscreen" in DC) return "webgl" === CC ? DC.getContext("webgl2") : DC.getContext("webgl");
+           return DC.getContext("webgl2")
+         }(CC, DC);
+         "webgl" === CC && lC && (0, aC.D)(lC);
+         const PC = null === lC || void 0 === lC ? void 0 : lC.getExtension("WEBGL_debug_renderer_info");
+         if (lC && PC) {
+ ... (10 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/227.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/227.js` (29 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2c)

#### 1. `bundles/bloxd.io/chunks/js/227.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/227.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/227.js#L4)

```diff
-   37620: (XX, RX, CX) => {
+   35846: (CC, DC, lC) => {
```

#### 2. `bundles/bloxd.io/chunks/js/227.js` (Changed code · before: `L6-L9` → after: `L6-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2cR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2c) · [After (L6-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/227.js#L6-L29) · [Before (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/227.js#L6-L9)

```diff
-       capturePreviewPicture: () => bX,
-       holdPreviewsLow: () => AX.i,
-       openLiveFigure: () => eX,
-       rasterNametag: () => jX
+       MAX_BLOCK_ID: () => oC,
+       armourReductionOf: () => OC,
+       clipSizeOf: () => JC,
+       creativeAltNames: () => AD,
+       creativeCategoryOf: () => NC,
+       creativeItemCategories: () => KC,
+       creativeItemCategoryIcons: () => LC,
+       creativeItemIds: () => YC,
+       descriptionOf: () => qC,
+       displayNameOf: () => eC,
+       dropsNothing: () => WC,
+       enchantmentPerksOf: () => gC,
+       gunTypeOf: () => HC,
+       harvestsNullLevelOf: () => mC,
+       isDevOnlyItem: () => lD,
+       itemIsDisabled: () => aD,
+ ... (8 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/227.js` (Changed code · before: `L11-L20` → after: `L31-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2cR31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2c) · [After (L31-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/227.js#L31-L35) · [Before (L11-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/227.js#L11-L20)

```diff
-     var fX = CX(1329),
-       aX = CX(3643),
-       nX = CX(35535),
-       AX = CX(37624),
-       oX = CX(37626),
-       iX = CX(37628),
-       LX = CX(37726),
-       cX = CX(4702);
-     const dX = 480,
-       hX = 16,
+     const oC = 8574,
+       aC = "''WL&M3GT%cM)MK$YE1aM2'I+F+O_*c^*=%'%%%%%%%K>F>%%)K=H=%%[*W5_5['[R$ZW$S%[X&NH&L5C$W$5,KS&%]]&I%^Z&NM&b7TK$Y6G,Y>%M%M7P6$WD%Vc$LZ$OY$%+Q[&;S$/G$N&W%F$W%F$S$N&G'.F$c%`'1+%)41(1(+49$(2=b$/`N,RN,K/c_&Q0EC$O(''P`&O$%-%%^R2-*)&%;NV/ZT%IT%3XM$%%%%%_U$%b73.%%`-T-%%%%%%L9$M8X7 … [truncated]
+       PC = "S-$SW$$R&$SH2$)$'$)$4$)$X*$I6$-$%$%$cD1$WE1$%%%$]5$b7$RI4$%$%$%$%$%$%$%$%$%$)$N+$EG&$ZT%$IT%$3$XM$$%$%$%$%$%$Z1$Y[$$Oa0$'$'$'$-&+&%&)&4&1&(&1*(*+&4&9&$&(&2&=&E$&'&%&%&%&1%_%$TW3$%$D.$$$Uc&$S$$S$$S$$S$$S$$S$$S$&S$&S$$S$$S$$S$$S$$S$$S$$S$$^1$S$$]I($%$M/$+$N-$%$Z$$%$I6$3 … [truncated]
+       AC = "Crafting Table|Cauldron|Sign|Iron Nugget|Gold Nugget|Diamond Nugget|Moonstone Nugget|Iron Ingot|Gold Ingot|Draugr Knight Sword|Cooked Potato|Cooked Beef|Raw Lamb|Cooked Lamb|Gold Watermelon Stag Antlers|Bear Fur|Cave Golem Eye|Frost Golem Eye|Draugr Knight Heart|Fur B … [truncated]
+       KC = ["building", "colours", "nature", "decoration", "utility", "tools", "combat", "food", "mobs", "materials", "worldTools"],
```

#### 4. `bundles/bloxd.io/chunks/js/227.js` (Changed code · before: `L22-L67` → after: `L37-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2cR37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2c) · [After (L37-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/227.js#L37-L47) · [Before (L22-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/227.js#L22-L67)

```diff
-         minGapMs: 250,
-         now: () => performance.now(),
-         skip: AX.y
-       },
-       GX = 30,
-       NX = 1e4;
- 
-     function eX(XX, RX, CX, iX) {
-       const LX = nX.g.openCharacter(XX, "player");
-       let cX = !1,
-         dX = !1,
-         GX = null;
-       const eX = async () => {
-         const XX = LX.dev.canvas(),
-           RX = await (fX = () => XX.isConnected && function(XX) {
-             const {
- ... (30 more removed lines; see GitHub link above)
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

#### 5. `bundles/bloxd.io/chunks/js/227.js` (Changed code · before: `L69-L98` → after: `L49-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2cR49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2c) · [After (L49-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/227.js#L49-L57) · [Before (L69-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/227.js#L69-L98)

```diff
-       return LX.ready.then((() => {
-         if (cX) return !1;
-         for (const AX of fX.w) {
-           var XX;
-           LX.setCosmetic(AX, null !== (XX = RX.cosmetics[AX]) && void 0 !== XX ? XX : (0, aX.d)(AX))
-         }
-         const CX = Promise.all(fX.w.map((XX => LX.untilDrawn(XX)))).then((() => !0)),
-           nX = new Promise((XX => {
-             setTimeout((() => {
-               (0, AX.e)((() => {
-                 XX(!1)
-               }))
-             }), NX)
-           }));
-         return Promise.race([CX, nX])
-       })).then((async XX => {
- ... (14 more removed lines; see GitHub link above)
+     var vC = lC(4738),
+       bC = lC(4747);
+     const cC = Object.freeze([]);
+ 
+     function hC(CC) {
+       let DC = null;
+       return lC => {
+         var oC;
+         return DC ??= (0, bC.z)(CC, 10114), null !== (oC = DC[lC]) && void 0 !== oC ? oC : 0
```

#### 6. `bundles/bloxd.io/chunks/js/227.js` (Changed code · before: `L102-L128` → after: `L61-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2cR61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2c) · [After (L61-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/227.js#L61-L68) · [Before (L102-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/227.js#L102-L128)

```diff
-     function bX(XX, RX) {
-       return new Promise((CX => {
-         const fX = aX => {
-           (0, AX.e)((() => {
-             if (!RX()) return void CX(null);
-             const nX = XX.isConnected ? function(XX) {
-               let {
-                 canvas: RX,
-                 x: CX,
-                 width: fX
-               } = XX;
-               if (0 === fX || 0 === RX.height) return null;
-               const aX = Math.min(1, dX / RX.height),
-                 nX = document.createElement("canvas");
-               nX.width = Math.max(1, Math.round(fX * aX)), nX.height = Math.max(1, Math.round(RX.height * aX));
-               const AX = nX.getContext("2d", {
- ... (11 more removed lines; see GitHub link above)
+     function kC(CC, DC, lC) {
+       const oC = hC(CC);
+       let aC = null,
+         PC = [];
+       return CC => {
+         const AC = oC(CC);
+         if (0 !== AC) return null === aC && (aC = DC.split(bC.r), PC = new Array(aC.length)), PC[AC - 1] ??= lC(aC[AC - 1])
+       }
```

#### 7. `bundles/bloxd.io/chunks/js/227.js` (Changed code · before: `L132-L137` → after: `L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2cR72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2c) · [After (L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/227.js#L72) · [Before (L132-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/227.js#L132-L137)

```diff
-       const RX = Math.min(XX.width, Math.round(XX.height * cX.d));
-       return {
-         canvas: XX,
-         x: Math.round((XX.width - RX) / 2),
-         width: RX
-       }
+       return CC
```

#### 8. `bundles/bloxd.io/chunks/js/227.js` (Changed code · before: `L142-L144` → after: `L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2cR76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2c) · [After (L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/227.js#L76) · [Before (L142-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/227.js#L142-L144)

```diff
-       for (let RX = 3; RX < XX.length; RX += 4)
-         if (0 !== XX[RX]) return !0;
-       return !1
+       return CC === bC.h ? null : (0, bC.B)(CC)
```

#### 9. `bundles/bloxd.io/chunks/js/227.js` (Changed code · before: `L146-L166` → after: `L78-L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2cR78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2c) · [After (L78-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/227.js#L78-L108) · [Before (L146-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/227.js#L146-L166)

```diff
-     async function jX(XX) {
-       var RX;
-       await LX.m.load();
-       const CX = {
-           name: XX.name,
-           info: null,
-           colour: null !== (RX = XX.nameColour) && void 0 !== RX ? RX : "default",
-           ranks: XX.ranks,
-           effects: [],
-           health: null,
-           FA: null,
-           hideNameSeed: null,
-           player: !XX.isYou
-         },
-         fX = document.createElement("canvas"),
-         [aX, nX] = (0, iX.f)((0, iX.j)(iX.e.Nametag, CX), fX, !0);
- ... (5 more removed lines; see GitHub link above)
+     const yC = kC("T$$#&#$T'#$F$#$$%$B#$>#$##=$$1$.)$*#$(&$)#)$N$#$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$+##$&#$$%$*/$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$T$&$($$$*$(#$$1$$1$$1$$1$$1$$1$$)$$)$$)$$)$$)$*)$N2#$.($$1$$)$T$$$,#$4#$)##$V'#$)#[$$+#$#$($$'#%$&$$N)*$4#$ … [truncated]
+       iC = kC("$J$#$&$$F&$23$$J$$$A$$c$$,^'$&H2$$'$$'$$0$*9$$R$#49$$($$&$$%$$$#,C(##$$#$&U)#$#$$($B+#2R$$1#7$%#+$6#$$)$J$O$#*-$1#M1$$a$$&'#%$&)$$4$.&$(;$*%$$$$$#$$#$,Z/$$T&$&V$$$Z-$###$%/V$O$$&2$*5#X$#$V%.$&2$&#$*&$$5$$E$#c2R1$&$$cc$c]$$$R%$*G=$]/=$2:$J5-$b*#G$$,<#%$+##$#4+#+##$+ … [truncated]
+       XC = new Map,
+       RC = new Map;
+     let EC = -1;
+ 
+     function xC(CC, DC, lC) {
+       EC !== (0, vC.i)() && (EC = (0, vC.i)(), XC.clear(), RC.clear());
+       let oC = CC.get(DC);
+       return void 0 === oC && (oC = lC(), void 0 !== oC && CC.set(DC, oC)), oC
+     }
+     const nC = kC("_$bN+###Y$#b'#%$=%/#I'%##7%))+%[%(#%9##%)(#%9(#%?(I$%'('%%('%%('%%('%#(%%%('%%('%%('%#(%%%('%#('%%('%%('%%('%%('%#(%%#(%%#(%%%('%#(%%%(#%I%##%%)M&%A)A%A)b&%b&(Q.%)(#%)(W%%#(1%#(-%#(#%#(Q$%#(G(%/(#%1('%I%$O&%+$+&3(-$%%+$+&3(-$%%+$+&3(-$%%+$+&3(-$?&#%#$3(-$+&#%#$ … [truncated]
+       wC = kC("J,##O$##$#%/$#%/$#%/$-%9$1%#$)%A$#%b&$1%-$[+%S%$%%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%9$M2#+%-$#%/$#%/$#%/$#%%$-&/$-%+$9%3$-%E$$b%%I%$A%#$%%=$b(&-$-&#%/$#%/$#%/$#%%$-&)%'$-%#$7%M'$E+%#$%%#$?%K)$5%#$-&#%%$#%+$#%/$#%/$#%/$#%%$-&Q$%#$-& … [truncated]
+       uC = kC(".G^+#%#%#%#%#%#%#%#%%%#%#%#%%%#%#%#", "30|20|16|1|2|5|7|12|8|100|21|24|22|75", Number),
+       jC = kC("&aO+#####%####################$#%#,#%#####,%&#)#,#.#%#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1$HD$'#*#/#,#&$8'#*#/#,#&$8'#*#/#,#&$8'#*#/#,#&$1'#*# … [truncated]
+       SC = kC(">G^+#%#)$)%9$", "none|sniper", QC),
+ ... (15 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/227.js` (Changed code · before: `L178-L182` → after: `L112-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2cR112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2c) · [After (L112-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/227.js#L112-L116) · [Before (L178-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/227.js#L178-L182)

```diff
-       var RX;
-       return {
-         ...oX.store,
-         yaw: oX.store.yaw + (null !== (RX = fX.b[XX].previewYaw) && void 0 !== RX ? RX : 0)
-       }
+       const DC = iC(CC);
+       return null !== DC ? DC : xC(RC, CC, (() => {
+         var DC;
+         return null !== (DC = (0, bC.F)(eC(CC))) && void 0 !== DC ? DC : void 0
+       }))
```

#### 11. `bundles/bloxd.io/chunks/js/227.js` (Changed code · before: `L204-L207` → after: `L119-L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2cR119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2c) · [After (L119-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/227.js#L119-L120) · [Before (L204-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/227.js#L204-L207)

```diff
-     function iX(XX, RX) {
-       XX instanceof Promise ? XX.then(RX).catch((XX => {
-         console.error("Couldn't open the preview", XX)
-       })) : RX(XX)
+     function tC(CC) {
+       return nC(CC)
```

#### 12. `bundles/bloxd.io/chunks/js/227.js` (Changed code · before: `L209-L229` → after: `L122-L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2cR122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2c) · [After (L122-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/227.js#L122-L124) · [Before (L209-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/227.js#L209-L229)

```diff
-     class LX {
-       constructor(XX) {
-         this.opened = null, this.view = null, this.size = null, this.closed = !1, iX(XX, (XX => {
-           this.closed ? XX.close() : (this.opened = XX, null !== this.size && XX.resize(this.size.width, this.size.height), null !== this.view && XX.show(this.view))
-         }))
-       }
-       show(XX) {
-         var RX;
-         this.view = XX, null === (RX = this.opened) || void 0 === RX || RX.show(XX)
-       }
-       resize(XX, RX) {
-         var CX;
-         this.size = {
-           width: XX,
-           height: RX
-         }, null === (CX = this.opened) || void 0 === CX || CX.resize(XX, RX)
- ... (5 more removed lines; see GitHub link above)
+ 
+     function FC(CC) {
+       return wC(CC)
```

#### 13. `bundles/bloxd.io/chunks/js/227.js` (Changed code · before: `L231-L278` → after: `L126-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2cR126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2c) · [After (L126-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/227.js#L126-L128) · [Before (L231-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/227.js#L231-L278)

```diff
-     class cX {
-       constructor(XX) {
-         this.ready = void 0, this.opened = null, this.size = null, this.closed = !1, this.ready = Promise.resolve(XX).then((XX => XX.ready)), iX(XX, (XX => {
-           this.closed ? XX.close() : (this.opened = XX, null !== this.size && XX.resize(this.size.width, this.size.height))
-         }))
-       }
-       get dev() {
-         return this.opened.dev
-       }
-       isReady() {
-         var XX, RX;
-         return null !== (XX = null === (RX = this.opened) || void 0 === RX ? void 0 : RX.isReady()) && void 0 !== XX && XX
-       }
-       setCosmetic(XX, RX) {
-         var CX;
-         null === (CX = this.opened) || void 0 === CX || CX.setCosmetic(XX, RX)
- ... (32 more removed lines; see GitHub link above)
+ 
+     function JC(CC) {
+       return uC(CC)
```

#### 14. `bundles/bloxd.io/chunks/js/227.js` (Changed code · before: `L280-L311` → after: `L130-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2cR130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2c) · [After (L130-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/227.js#L130-L132) · [Before (L280-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/227.js#L280-L311)

```diff
-     const dX = new class {
-       constructor() {
-         this.host = null, this.makeDefault = null
-       }
-       setHost(XX) {
-         this.host = XX
-       }
-       setDefaultHost(XX) {
-         this.makeDefault = XX
-       }
-       current() {
-         if (null === this.host) {
-           if (null === this.makeDefault) throw new Error("no preview host");
-           this.host = this.makeDefault()
-         }
-         return this.host
- ... (16 more removed lines; see GitHub link above)
+ 
+     function OC(CC) {
+       return jC(CC)
```

#### 15. `bundles/bloxd.io/chunks/js/227.js` (Changed code · before: `L313-L329` → after: `L134-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2cR134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2c) · [After (L134-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/227.js#L134-L136) · [Before (L313-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/227.js#L313-L329)

```diff
-   },
-   35535: (XX, RX, CX) => {
-     CX.d(RX, {
-       b: () => fX.b,
-       e: () => fX.c,
-       g: () => fX.f
-     });
-     var fX = CX(35543);
-     class aX {
-       constructor(XX) {
-         this.load = XX, this.loaded = null, this.loading = null
-       }
-       run(XX) {
-         return null !== this.loaded ? XX(this.loaded) : (this.loading ??= this.load().then((XX => (this.loaded = XX, XX)), (XX => {
-           throw this.loading = null, XX
-         })), this.loading.then(XX))
- ... (1 more removed lines; see GitHub link above)
+ 
+     function VC(CC) {
+       return SC(CC)
```

#### 16. `bundles/bloxd.io/chunks/js/227.js` (Changed code · before: `L331-L346` → after: `L138-L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2cR138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2c) · [After (L138-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/227.js#L138-L140) · [Before (L331-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/227.js#L331-L346)

```diff
-     class nX {
-       constructor() {
-         this.sharesCharacter = !0, this.mobScene = new aX((() => Promise.all([CX.e(85), CX.e(265), CX.e(264), CX.e(290), CX.e(113), CX.e(291), CX.e(89), CX.e(86), CX.e(288), CX.e(87), CX.e(88), CX.e(298), CX.e(292), CX.e(297), CX.e(295), CX.e(287), CX.e(312), CX.e(261), CX.e(279) … [truncated]
-       }
-       openMob(XX) {
-         return this.mobScene.run((RX => RX.openMobPreview(XX)))
-       }
-       openPet(XX) {
-         return this.mobScene.run((RX => RX.openPetPreview(XX)))
-       }
-       openMobLineup(XX) {
-         return this.mobScene.run((RX => RX.openMobLineupPreview(XX)))
-       }
-       openCharacter(XX, RX) {
-         return this.characterScene.run((CX => CX.openCharacterPreview(XX, RX)))
-       }
+ 
+     function HC(CC) {
+       return BC(CC)
```

#### 17. `bundles/bloxd.io/chunks/js/227.js` (Changed code · before: `L348-L354` → after: `L142-L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2cR142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2c) · [After (L142-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/227.js#L142-L144) · [Before (L348-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/227.js#L348-L354)

```diff
-     fX.f.setDefaultHost((() => new nX))
-   },
-   37634: (XX, RX, CX) => {
-     function fX(XX, RX, CX) {
-       if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(XX, RX).getContext("2d", CX);
-       const fX = document.createElement("canvas");
-       return fX.width = XX, fX.height = RX, fX.getContext("2d", CX)
+ 
+     function WC(CC) {
+       return 0 !== ZC(CC)
```

#### 18. `bundles/bloxd.io/chunks/js/227.js` (Changed code · before: `L357-L358` → after: `L147-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2cR147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2c) · [After (L147-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/227.js#L147-L148) · [Before (L357-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/227.js#L357-L358)

```diff
-     function aX(XX, RX) {
-       return XX.getContext("2d", RX)
+     function mC(CC) {
+       return UC(CC)
```

#### 19. `bundles/bloxd.io/chunks/js/227.js` (Changed code · before: `L372-L375` → after: `L151-L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2cR151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2c) · [After (L151-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/227.js#L151-L152) · [Before (L372-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/227.js#L372-L375)

```diff
-     function nX(XX, RX, CX) {
-       let [nX, AX] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [XX, RX], oX = Math.min(Number.isFinite(CX) && CX > 0 ? CX : 1, aX);
-       const iX = Math.max(0, nX, XX) * Math.max(0, AX, RX) * oX * oX;
-       return iX > fX && (oX *= Math.sqrt(fX / iX)), [Math.max(1, Math.floor(Math.max(0, XX) * oX)), Math.max(1, Math.floor(Math.max(0, RX) * oX))]
+     function fC(CC) {
+       return 0 !== sC(CC)
```

#### 20. `bundles/bloxd.io/chunks/js/227.js` (Changed code · before: `L397-L402` → after: `L155-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2cR155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2c) · [After (L155-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/227.js#L155-L159) · [Before (L397-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/227.js#L397-L402)

```diff
-     function cX() {
-       0 === nX && (AX = !1, oX = !1), nX++;
-       let XX = !1;
-       return () => {
-         XX || (XX = !0, nX--)
-       }
+     function GC(CC) {
+       const DC = TC(CC);
+       if (void 0 === DC || DC.startsWith(bC.p)) return null === DC || void 0 === DC ? void 0 : DC.slice(bC.p.length);
+       const lC = (0, vC.g)(CC);
+       return void 0 === lC ? void 0 : `${lC}${bC.r}${DC}`
```

#### 21. `bundles/bloxd.io/chunks/js/227.js` (Changed code · before: `L406` → after: `L163-L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2cR163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2c) · [After (L163-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/227.js#L163-L164) · [Before (L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/227.js#L406)

```diff
-       XX && (oX = !0)
+       var DC;
+       return null !== (DC = dC(CC)) && void 0 !== DC ? DC : cC
```

#### 22. `bundles/bloxd.io/chunks/js/227.js` (Changed code · before: `L414` → after: `L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2cR180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2c) · [After (L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/227.js#L180) · [Before (L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/227.js#L414)

```diff
-       AX = XX
+       return MC(CC)
```

#### 23. `bundles/bloxd.io/chunks/js/227.js` (Changed code · before: `L417-L418` → after: `L183-L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2cR183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2c) · [After (L183-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/227.js#L183-L185) · [Before (L417-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/227.js#L417-L418)

```diff
-     function GX() {
-       return nX > 0
+     function pC(CC, DC) {
+       var lC;
+       return 0 !== ((null !== (lC = IC(CC)) && void 0 !== lC ? lC : 0) & DC)
```

#### 24. `bundles/bloxd.io/chunks/js/227.js` (Changed code · before: `L422` → after: `L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2cR189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2c) · [After (L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/227.js#L189) · [Before (L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/227.js#L422)

```diff
-       return !(nX > 0 && (AX || XX - iX < 1e3 / fX - aX)) && (iX = XX, !0)
+       return pC(CC, bC.d.OnlyInSearch)
```

#### 25. `bundles/bloxd.io/chunks/js/227.js` (Changed code · before: `L426-L428` → after: `L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2cR193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2c) · [After (L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/227.js#L193) · [Before (L426-L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/227.js#L426-L428)

```diff
-       return LX.push(XX), () => {
-         LX = LX.filter((RX => RX !== XX))
-       }
+       return pC(CC, bC.d.OnlyInCategory)
```

#### 26. `bundles/bloxd.io/chunks/js/227.js` (Changed code · before: `L431-L439` → after: `L196-L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2cR196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2c) · [After (L196-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/227.js#L196-L197) · [Before (L431-L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/227.js#L431-L439)

```diff
-     function bX() {
-       if (0 === LX.length) return;
-       const XX = LX;
-       LX = [];
-       for (const CX of XX) try {
-         CX()
-       } catch (RX) {
-         console.warn("[bloxd-previews] an after-draw callback threw", RX)
-       }
+     function lD(CC) {
+       return pC(CC, bC.d.DevOnly)
```

#### 27. `bundles/bloxd.io/chunks/js/227.js` (Changed code · before: `L441-L444` → after: `L199-L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2cR199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2c) · [After (L199-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/227.js#L199-L201) · [Before (L441-L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/227.js#L441-L444)

```diff
-   },
-   37743: (XX, RX, CX) => {
-     function fX() {
-       return CX(37745)
+ 
+     function oD(CC) {
+       return !pC(CC, bC.d.HiddenByDefault) && void 0
```

#### 28. `bundles/bloxd.io/chunks/js/227.js` (Changed code · before: `L447-L448` → after: `L204-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2cR204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2c) · [After (L204-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/227.js#L204-L207) · [Before (L447-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/227.js#L447-L448)

```diff
-     function aX() {
-       return CX(37754)
+     function aD(CC, DC, lC, oC) {
+       var aC;
+       const PC = null !== (aC = IC(CC)) && void 0 !== aC ? aC : 0;
+       return 0 !== (PC & bC.d.DisabledInPublicLobbies) && DC || 0 !== (PC & bC.d.DisabledInProduction) && !0 || !lC || !oC && 0 !== (PC & bC.d.DevOnly)
```

#### 29. `bundles/bloxd.io/chunks/js/227.js` (Changed code · before: `L451-L452` → after: `L211-L225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2cR211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2c) · [After (L211-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/227.js#L211-L225) · [Before (L451-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/227.js#L451-L452)

```diff
-     function nX(XX) {
-       return ["pl", "ru", "tr", "uk", "vi"].includes(XX)
+     function AD() {
+       if (null === PD) {
+         const CC = AC.split(bC.r),
+           DC = new Map,
+           lC = new bC.u(PC);
+         let oC = 0,
+           aC = 0;
+         for (; !lC.done;) {
+           oC += (0, bC.N)(lC.next());
+           const PC = lC.next();
+           DC.set(oC, Object.freeze(CC.slice(aC, aC + PC))), aC += PC
+         }
+         PD = DC
+       }
+       return PD
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/228.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/228.js` (45 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba)

#### 1. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L4-L6` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/228.js#L4-L8) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/228.js#L4-L6)

```diff
-   37833: (XX, RX, CX) => {
-     CX.r(RX), CX.d(RX, {
-       GiftOpening: () => nR
+   35881: (CC, DC, lC) => {
+     lC.d(DC, {
+       b: () => SC,
+       e: () => jC,
+       i: () => EC
```

#### 2. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L8-L9` → after: `L10-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L10-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/228.js#L10-L18) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/228.js#L8-L9)

```diff
-     var fX = CX(58),
-       aX = CX(1189),
+     var oC = lC(1822),
+       aC = lC(673),
+       PC = lC(1340),
+       AC = lC(1312),
+       KC = lC(5229),
+       LC = lC(1581),
+       vC = lC(5236),
+       bC = lC(35871),
+       cC = lC(1214),
```

#### 3. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L11-L27` → after: `L20-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L20-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/228.js#L20-L22) · [Before (L11-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/228.js#L11-L27)

```diff
-       AX = CX(1275),
-       oX = CX(23),
-       iX = CX(1619),
-       LX = CX(35535),
-       cX = CX(5233),
-       dX = CX(1590),
-       hX = CX(1482),
-       PX = CX(3424),
-       GX = CX(3717),
-       NX = CX(3374),
-       eX = CX(1213),
-       bX = CX(4372),
-       QX = CX(1373);
-     const TX = {
-       festive: "\ud83c\udf84 \u26c4 \ud83c\udf81",
-       sweater: "\u2744"
- ... (1 more removed lines; see GitHub link above)
+       kC = lC(81),
+       QC = lC(3306),
+       rC = lC(1431);
```

#### 4. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L29-L84` → after: `L24-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L24-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/228.js#L24-L74) · [Before (L29-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/228.js#L29-L84)

```diff
-     function uX(XX) {
-       let {
-         wrap: RX,
-         className: CX,
-         rootRef: fX,
-         bodyRef: aX,
-         lidRef: AX,
-         seamRef: oX
-       } = XX;
-       const iX = TX[RX];
-       return (0, QX.jsxs)("div", {
-         className: nX()("GiftBox", `GiftBoxWrap_${RX}`, CX),
-         ref: fX,
-         children: [(0, QX.jsx)("div", {
-           className: "GiftBoxPlinth"
-         }), (0, QX.jsxs)("div", {
- ... (40 more removed lines; see GitHub link above)
+     function yC(CC, DC, lC) {
+       return "times" === DC.unit ? CC("store:benefitTimes", {
+         count: lC
+       }) : lC.toLocaleString()
+     }
+ 
+     function iC() {
+       const {
+         t: CC
+       } = (0, AC.E)(), DC = function() {
+         const [CC, DC] = (0, kC.useState)(QC.h);
+         return (0, kC.useEffect)((() => (0, QC.k)(DC)), []), CC
+       }(), lC = (0, kC.useRef)(null);
+       return (0, kC.useEffect)((() => {
+         DC && function(CC) {
+           var DC;
+ ... (35 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L87-L91` → after: `L86-L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L86-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/228.js#L86-L87) · [Before (L87-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/228.js#L87-L91)

```diff
-             })]
-           }), (0, QX.jsx)("div", {
-             className: "GiftBoxSeam",
-             ref: oX
-           })]
+             }, aC ? `${oC.id}-${DC.seq}` : oC.id)
+           }))
```

#### 6. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L95-L97` → after: `L91-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L91-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/228.js#L91-L97) · [Before (L95-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/228.js#L95-L97)

```diff
-     var jX = CX(4997),
-       SX = CX(4261),
-       zX = CX(3091);
+     var XC = lC(3221);
+     const RC = 4;
+ 
+     function EC(CC) {
+       var DC;
+       return null !== (DC = (0, oC.h)(CC)) && void 0 !== DC ? DC : oC.n[oC.n.length - 1]
+     }
```

#### 7. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L100-L107` → after: `L100-L113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L100-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/228.js#L100-L113) · [Before (L100-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/228.js#L100-L107)

```diff
-       const [CX] = RX.cosmeticPacks;
-       return void 0 !== CX ? (0, zX.h)(CX) : RX.superDays > 0 ? XX("paymentHistory:superRankDays", {
-         count: RX.superDays
-       }) : RX.hyperDays > 0 ? XX("paymentHistory:hyperRankDays", {
-         count: RX.hyperDays
-       }) : XX("paymentHistory:premiumCurrency", {
-         count: RX.premiumCurrency
-       })
+       return CC.tiers.flatMap((CC => {
+         var lC;
+         return null !== (lC = CC[DC]) && void 0 !== lC ? lC : []
+       }))
+     }
+ 
+     function nC(CC) {
+       const DC = xC(CC, "hyper");
+       return DC.filter((CC => "cosmetic" === CC.kind && !(0, KC.w)(CC, DC)))
+     }
+ 
+     function wC(CC, DC) {
+       const lC = xC(CC, DC).find((CC => "xpBoost" === CC.kind));
+       return "xpBoost" === (null === lC || void 0 === lC ? void 0 : lC.kind) ? lC : null
```

#### 8. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L111` → after: `L117-L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L117-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/228.js#L117-L144) · [Before (L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/228.js#L111)

```diff
-       var RX, CX;
+       return [{
+         id: "colourfulNames",
+         icon: "palette",
+         title: (0, rC.jsx)(bC.h, {
+           text: CC("store:colourfulNames")
+         }),
+         detail: CC("store:perkColourfulNamesDetail")
+       }, {
+         id: "capes",
+         icon: "shirt",
+         title: CC("store:perkCapes"),
+         detail: CC("store:perkCapesDetail")
+       }, {
+         id: "nametag",
+         icon: "user",
+         title: CC("store:perkNametag", {
+ ... (12 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L114-L122` → after: `L147-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L147-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/228.js#L147-L159) · [Before (L114-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/228.js#L114-L122)

```diff
-       } = (0, AX.E)(), aX = SX.l.find((RX => RX.id === XX.message));
-       return {
-         message: void 0 === aX ? null : fX(aX.key, {
-           name: XX.recipientName,
-           level: null !== (RX = XX.senderLevel) && void 0 !== RX ? RX : 1,
-           tier: null !== (CX = XX.tierLabel) && void 0 !== CX ? CX : ""
-         }),
-         level: null === XX.senderLevel || "levelFlex" === (null === aX || void 0 === aX ? void 0 : aX.kind) ? null : fX("giftOpening:gifterLevel", {
-           level: XX.senderLevel
+       } = (0, AC.E)(), DC = [{
+         id: "gameLimits",
+         icon: "house",
+         title: CC("store:perkGameLimits")
+       }, {
+         id: "battlePass",
+         icon: "crown",
+         title: CC("store:perkBattlePassTrack")
+       }, ...uC(CC), {
+         id: "friends",
+         icon: "user-group",
+         title: CC("store:perkFriends", {
+           count: (0, PC.d)([aC.e.rank])
```

#### 10. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L124` → after: `L161-L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L161-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/228.js#L161-L172) · [Before (L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/228.js#L124)

```diff
-       }
+       }];
+       return (0, rC.jsx)("ul", {
+         className: "HyperRankTilePerks",
+         children: DC.map((CC => (0, rC.jsxs)("li", {
+           children: [(0, rC.jsx)("span", {
+             className: "HyperRankPerkIcon",
+             children: (0, rC.jsx)(LC.b, {
+               name: CC.icon
+             })
+           }), CC.title]
+         }, CC.id)))
+       })
```

#### 11. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L127-L131` → after: `L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/228.js#L175) · [Before (L127-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/228.js#L127-L131)

```diff
-     function JX(XX) {
-       let {
-         gift: RX,
-         shown: CX
-       } = XX;
+     function SC() {
```

#### 12. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L134-L137` → after: `L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/228.js#L178) · [Before (L134-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/228.js#L134-L137)

```diff
-       } = (0, AX.E)(), {
-         message: aX,
-         level: oX
-       } = ZX(RX);
+       } = (0, AC.E)();
```

#### 13. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L139-L151` → after: `L180-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L180-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/228.js#L180-L196) · [Before (L139-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/228.js#L139-L151)

```diff
-         className: nX()("GiftOpeningCard", {
-           GiftOpeningCardShown: CX
-         }),
-         children: [(0, QX.jsx)("div", {
-           className: "GiftOpeningItem SmallTextBold",
-           children: WX(fX, RX.items)
-         }), null !== aX && (0, QX.jsx)("div", {
-           className: "GiftOpeningCardMessage SmallTextLight",
-           children: aX
-         }), (0, QX.jsxs)("div", {
-           className: "GiftOpeningFrom SmallTextLight",
-           children: [RX.senderName, null !== oX && ` \xb7 ${oX}`]
-         })]
+         className: "HyperRankPerkTiles",
+         children: [(0, rC.jsx)(iC, {}), (0, rC.jsx)(BC, {}), uC(CC).map((CC => (0, rC.jsxs)("div", {
+           className: "HyperRankPerkTile",
+           children: [(0, rC.jsx)("span", {
+             className: "HyperRankPerkIcon",
+             children: (0, rC.jsx)(LC.b, {
+               name: CC.icon
+             })
+           }), (0, rC.jsxs)("div", {
+             className: "HyperRankPerkText",
+             children: [(0, rC.jsx)("b", {
+               children: CC.title
+             }), (0, rC.jsx)("small", {
+               children: CC.detail
+             })]
+           })]
+ ... (1 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L155-L158` → after: `L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/228.js#L200) · [Before (L155-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/228.js#L155-L158)

```diff
-     function pX(XX) {
-       let {
-         gift: RX
-       } = XX;
+     function BC() {
```

#### 15. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L160-L169` → after: `L202-L265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L202-L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/228.js#L202-L265) · [Before (L160-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/228.js#L160-L169)

```diff
-         message: CX,
-         level: fX
-       } = ZX(RX);
-       return (0, QX.jsxs)(QX.Fragment, {
-         children: [null !== CX && (0, QX.jsx)("div", {
-           className: "GiftOpeningIntroMessage SmallTextLight",
-           children: `"${CX}"`
-         }), null !== fX && (0, QX.jsx)("div", {
-           className: "GiftOpeningIntroLevel SmallTextBold",
-           children: fX
+         t: CC,
+         selectedLanguage: DC
+       } = (0, AC.E)(), lC = EC(Date.now()), oC = nC(lC), aC = function(CC) {
+         return nC(CC).filter((CC => null !== (0, KC.t)(CC) || null !== (0, KC.u)(CC))).reverse()
+       }(lC).slice(0, RC), PC = wC(lC, "hyper"), bC = wC(lC, "free"), cC = (0, AC.f)(DC.code, "store:battlePassTiersEnds", lC.endsAtMs, {
+         month: "long",
+         day: "numeric"
+       });
+       return (0, rC.jsxs)("div", {
+         className: "HyperRankPerkTile HyperRankBattlePassPerk",
+         children: [(0, rC.jsx)("span", {
+           className: "HyperRankPerkIcon",
+           children: (0, rC.jsx)(LC.b, {
+             name: "crown"
+           })
+         }), (0, rC.jsxs)("div", {
+ ... (48 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L174-L181` → after: `L289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/228.js#L289) · [Before (L174-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/228.js#L174-L181)

```diff
-     function BX(XX) {
-       let {
-         gift: RX,
-         preview: CX,
-         analyticsValue: fX,
-         onReplay: aX,
-         onClose: nX
-       } = XX;
+     function iC() {
```

#### 17. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L184-L213` → after: `L292-L295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L292-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/228.js#L292-L295) · [Before (L184-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/228.js#L184-L213)

```diff
-       } = (0, AX.E)(), {
-         gameState: cX
-       } = (0, oX.n)(["gameState"]), PX = !CX && RX.items.cosmeticPacks.length > 0 && !(0, oX.f)(cX);
-       return (0, QX.jsxs)("div", {
-         className: "GiftOpeningButtons",
-         children: [CX && (0, QX.jsxs)(dX.d, {
-           className: "GiftOpeningButton",
-           touchPressOn: "pointerup",
-           onClick: aX,
-           children: [(0, QX.jsx)(hX.c, {
-             name: "rotate-right"
-           }), " ", LX("giftOpening:replay")]
-         }), PX && (0, QX.jsx)(dX.d, {
-           className: "GiftOpeningButton",
-           padDefaultFocus: !0,
-           touchPressOn: "pointerup",
- ... (14 more removed lines; see GitHub link above)
+       } = (0, LC.E)();
+       return (0, yC.jsx)("div", {
+         className: "SmallTextBold",
+         children: CC("payments:legalDocumentLoadFailed")
```

#### 18. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L216-L236` → after: `L298-L300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L298-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/228.js#L298-L300) · [Before (L216-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/228.js#L216-L236)

```diff
-     var VX = CX(37837);
-     const MX = {
-         1: "harp_pling",
-         2: "exp_levelup",
-         3: "trumpetFlare"
-       },
-       UX = {
-         wobble: "chestClose",
-         pop: "chestOpen",
-         sparkle: "exp_collect"
-       },
-       FX = {
-         wobble: .55,
-         pop: .8,
-         sparkle: .4,
-         sting: .7
- ... (5 more removed lines; see GitHub link above)
+     const XC = (0, oC.lazy)((() => (0, hC.e)(Promise.all([lC.e(141), lC.e(717)]).then((() => lC(7746))), (CC => CC.default), iC))),
+       RC = (0, oC.lazy)((() => (0, hC.e)(lC.e(143).then((() => lC(7761))), (CC => CC.default), iC))),
+       EC = "https://www.apple.com/legal/internet-services/itunes/dev/stdeula/";
```

#### 19. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L239-L503` → after: `L303-L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L303-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/228.js#L303-L308) · [Before (L239-L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/228.js#L239-L503)

```diff
-       let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-       try {
-         VX.d.play(xX(XX, RX), FX[XX]).rate(Math.pow(2, 2 * CX / 12))
-       } catch (fX) {
-         console.warn("[gift-opening] a sound failed to play", fX)
-       }
-     }
-     const kX = "cubic-bezier(0.22, 1, 0.36, 1)";
-     class mX {
-       constructor(XX, RX) {
-         this.parts = XX, this.options = RX, this.phase = "arrive", this.timers = [], this.animations = [], this.opened = !1, this.popped = !1
-       }
-       setPhase(XX) {
-         this.phase = XX, this.options.onPhase(XX)
-       }
-       at(XX, RX) {
- ... (249 more removed lines; see GitHub link above)
+       CC.preventDefault(), QC.NotificationProvider.showCustomPopup({
+         body: (0, yC.jsx)("div", {
+           className: "AppLegalDocument",
+           children: (0, yC.jsx)(oC.Suspense, {
+             fallback: (0, yC.jsx)(rC.e, {}),
+             children: (0, yC.jsx)(DC, {})
```

#### 20. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L505-L566` → after: `L310-L313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L310-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/228.js#L310-L313) · [Before (L505-L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/228.js#L505-L566)

```diff
-         }
-         yX("pop", CX), yX("sparkle", CX, 2);
-         const {
-           x: AX,
-           y: oX,
-           floorY: iX
-         } = this.boxCentre();
-         null === fX || void 0 === fX || fX.burst(AX, oX, RX.burstParticles, iX), this.at(aX(RX.revealAt), (() => {
-           this.reveal()
-         })), this.at(aX(RX.cardAt), (() => {
-           this.setPhase("card")
-         })), this.at(aX(RX.buttonsAt), (() => {
-           this.setPhase("done")
-         }))
-       }
-       reveal() {
- ... (46 more removed lines; see GitHub link above)
+         }),
+         middleScreenPopupClassName: "AppLegalDocumentPopup",
+         unlockPointerKey: "appLegalDocument"
+       })
```

#### 21. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L615-L672` → after: `L317-L352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L317-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/228.js#L317-L352) · [Before (L615-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/228.js#L615-L672)

```diff
-       const RX = KX[XX];
-       return {
-         ...RX,
-         burstAt: RX.chargeMs + RX.hitStopMs
-       }
-     }
-     const lX = {
-       1: "#5ab8ff",
-       2: "#b673ff",
-       3: "#ffc83d"
-     };
- 
-     function YX(XX, RX, CX) {
-       const fX = document.createElement("canvas"),
-         aX = Math.ceil(XX * RX);
-       fX.width = aX, fX.height = aX;
- ... (42 more removed lines; see GitHub link above)
+       let {
+         price: DC,
+         perks: lC
+       } = CC;
+       const {
+         t: oC
+       } = (0, LC.E)();
+       return (0, yC.jsxs)("div", {
+         className: "StoreSubscriptionTerms",
+         children: [lC, (0, yC.jsx)("div", {
+           className: "SmallTextLight",
+           children: oC("payments:subscriptionRenewsMonthly", {
+             price: DC
+           })
+         }), (0, yC.jsxs)("div", {
+           className: "StoreSubscriptionTermsLinks SmallTextLight",
+ ... (20 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L674-L744` → after: `L354-L355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L354-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/228.js#L354-L355) · [Before (L674-L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/228.js#L674-L744)

```diff
-     const OX = {
-       classic: XX => [DX("#e63946", XX), DX("#ffffff", XX), DX("#ffd166", XX), DX("#2a9d8f", XX), HX("#ffd166", XX, 14)],
-       blocks: XX => [IX("#6abe30", "#8a5a33", XX), IX("#8a5a33", "#6d4426", XX), IX("#9da3a6", "#7b8083", XX), IX("#7ff3f0", "#3fb7c0", XX)],
-       gems: XX => [wX("#b673ff", XX), wX("#ff7ad9", XX), wX("#6fe0ff", XX), wX("#ffffff", XX)],
-       stars: XX => [HX("#fff6b0", XX), HX("#ffffff", XX, 14), HX("#9fd0ff", XX, 12), sX("#9fd0ff", XX, 16)],
-       legend: XX => [DX("#ffc83d", XX), DX("#ff5d8f", XX), DX("#5ab8ff", XX), DX("#7cf29a", XX), HX("#ffc83d", XX), HX("#fff4c2", XX, 14)],
-       sweater: XX => [sX("#ffffff", XX, 18), sX("#dff3ff", XX, 12), HX("#ffffff", XX, 12)],
-       festive: XX => ["\ud83c\udf84", "\u26c4", "\ud83c\udf81", "\u2744\ufe0f", "\u2b50"].map((RX => function(XX, RX) {
-         return YX(26, RX, ((RX, CX) => {
-           RX.font = `${Math.round(.8*CX)}px sans-serif`, RX.textAlign = "center", RX.textBaseline = "middle", RX.fillText(XX, CX / 2, CX / 2 + .05 * CX)
-         }))
-       }(RX, XX)))
-     };
-     const gX = {
-       classic: {
-         gravity: 1e3,
- ... (55 more removed lines; see GitHub link above)
+     var wC = lC(35881),
+       uC = lC(3319);
```

#### 23. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L747-L749` → after: `L358-L367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L358-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/228.js#L358-L367) · [Before (L747-L749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/228.js#L747-L749)

```diff
-       let [RX, CX] = XX;
-       return RX + Math.random() * (CX - RX)
-     }
+       return null === CC.displayPrice ? CC.price : null
+     }
+     var SC = lC(4498),
+       BC = lC(3221),
+       sC = lC(4503),
+       ZC = lC(4360),
+       UC = lC(4339),
+       TC = lC(1237),
+       dC = lC(5021),
+       MC = lC(1228);
```

#### 24. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L752-L908` → after: `L370-L400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L370-L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/228.js#L370-L400) · [Before (L752-L908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/228.js#L752-L908)

```diff
-       return XX[Math.floor(Math.random() * XX.length)]
-     }
-     class rX {
-       constructor(XX, RX) {
-         var CX, fX, aX;
-         this.canvas = XX, this.options = RX, this.context = void 0, this.sprites = void 0, this.particles = [], this.scale = void 0, this.frame = 0, this.lastAt = 0, this.embersUntil = 0, this.embersX = 0, this.rainUntil = 0, this.spawnCarry = 0, this.stopped = !1, this.frameMs = … [truncated]
-           const RX = Math.min(XX - this.lastAt, 50);
-           this.lastAt = XX, this.spawnLingering(RX), this.step(RX), this.draw();
-           const CX = XX < this.embersUntil || XX < this.rainUntil;
-           this.frame = this.particles.length > 0 || CX ? requestAnimationFrame(this.Id) : 0, 0 === this.frame && (this.canvas.style.visibility = "hidden")
-         }, this.context = XX.getContext("2d"), this.scale = Math.min(window.devicePixelRatio || 1, RX.phone ? 1.5 : 2), this.sprites = (CX = RX.wrap, fX = lX[RX.tier], aX = this.scale, {
-           burst: OX[CX](aX),
-           spark: sX(fX, aX),
-           rain: [HX("#ffc83d", aX, 16), DX("#ffc83d", aX), DX("#fff1b8", aX)]
-         }), this.resize()
-       }
- ... (141 more removed lines; see GitHub link above)
+       const {
+         userContext: DC
+       } = (0, MC.b)(), {
+         purchaseUnderWay: lC,
+         notice: aC,
+         subscribe: KC
+       } = (0, ZC.d)(), [LC, vC] = (0, oC.useState)(null), [bC, cC] = (0, oC.useState)(0), hC = (0, dC.c)(), kC = DC !== TC.NULL_USER_CONTEXT, QC = kC && (DC.mayBuy() || (0, PC.guestsMayBuy)()), rC = null !== LC && LC.loadedFor === DC ? LC.offer : null, yC = null === aC || void 0  … [truncated]
+ 
+       function XC() {
+         cC((CC => CC + 1))
+       }
+       return (0, oC.useEffect)((() => {
+         void 0 !== iC.current && void 0 === yC && XC(), iC.current = yC
+       }), [yC]), (0, oC.useEffect)((() => {
+         if (!kC) return;
+         let lC = !1;
+ ... (15 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L930` → after: `L403-L426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L403-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/228.js#L403-L426) · [Before (L930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/228.js#L930)

```diff
-           XX.globalAlpha = 1, XX.globalCompositeOperation = "source-over"
+         }(CC, QC).catch((DC => (console.error(`Billing: loading the ${CC} subscription or its preview failed:`, DC), {
+           kind: "loadFailed"
+         }))).then((CC => {
+           lC || vC((lC => "loadFailed" === CC.kind && (null === lC || void 0 === lC ? void 0 : lC.loadedFor) === DC ? lC : {
+             loadedFor: DC,
+             offer: CC
+           }))
+         })), () => {
+           lC = !0
+         }
+       }), [CC, DC, kC, QC, bC]), {
+         offer: rC,
+         purchaseUnderWay: lC,
+         notice: aC,
+         pendingIntentId: yC,
+         mountedRef: hC,
+ ... (8 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L942` → after: `L433-L445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L433-L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/228.js#L433-L445) · [Before (L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/228.js#L942)

```diff
-         request: RX
+         onOfferedChange: DC,
+         labelKey: lC
+       } = CC;
+       return (0, PC.usePurchasesAllowed)() && (0, PC.subscriptionsSold)() ? (0, yC.jsx)(qC, {
+         onOfferedChange: DC,
+         labelKey: lC
+       }) : null
+     }
+ 
+     function qC(CC) {
+       let {
+         onOfferedChange: DC,
+         labelKey: lC = "payments:subscribeContinue"
```

#### 27. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L947-L949` → after: `L450-L470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L450-L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/228.js#L450-L470) · [Before (L947-L949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/228.js#L947-L949)

```diff
-         userContext: aX
-       } = (0, eX.e)(), {
-         gift: TX,
+         offer: hC,
+         purchaseUnderWay: kC,
+         notice: QC,
+         pendingIntentId: rC,
+         mountedRef: iC,
+         checkOut: XC
+       } = IC((0, BC.j)(aC.e.id).placementId), [RC, EC] = (0, oC.useState)(!1), {
+         bundles: xC
+       } = (0, AC.useBillingOfferings)("gemShop"), sC = null === hC || "loaded" === hC.kind && "refused" !== hC.preview.kind;
+       if ((0, oC.useEffect)((() => {
+           null === DC || void 0 === DC || DC(sC)
+         }), [sC]), null === hC || "unavailable" === hC.kind) return null;
+       if ("loadFailed" === hC.kind) return (0, yC.jsx)(bC.j, {
+         notice: {
+           kind: "error",
+           key: "payments:subscriptionLoadFailed"
+ ... (5 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L951-L1050` → after: `L472-L478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L472-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/228.js#L472-L478) · [Before (L951-L1050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/228.js#L951-L1050)

```diff
-       } = RX, {
-         isTouchScreen: WX
-       } = (0, oX.n)(["isTouchScreen"]), ZX = function(XX) {
-         var RX;
-         const CX = SX.n.find((RX => RX.id === XX));
-         return null !== (RX = null === CX || void 0 === CX ? void 0 : CX.id) && void 0 !== RX ? RX : "classic"
-       }(TX.wrap), MX = (UX = TX.gems) >= vX[3] ? 3 : UX >= vX[2] ? 2 : 1;
-       var UX;
-       const FX = `${ZX}:t${MX}`,
-         [yX] = (0, fX.useState)((() => function(XX, RX) {
-           const [CX] = XX.cosmeticPacks;
-           let fX = null;
-           if ((0, XR.h)(XX) ? fX = "rank" : void 0 === CX && XX.premiumCurrency > 0 && (fX = "gems"), void 0 === CX) return {
-             cosmetics: RX,
-             badge: fX
-           };
- ... (84 more removed lines; see GitHub link above)
+       } = hC;
+       if ("refused" === UC.kind) return (0, yC.jsx)(bC.j, {
+         notice: {
+           kind: "error",
+           key: "payments:subscribeRefusedGemRank",
+           values: {
+             date: new Date(UC.until).toLocaleDateString()
```

#### 29. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L1069-L1074` → after: `L481-L496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L481-L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/228.js#L481-L496) · [Before (L1069-L1074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/228.js#L1069-L1074)

```diff
-         oR = () => {
-           var XX;
-           zX || (0, iX.reportAnalyticsClick)({
-             id: "gift.open_skip",
-             value: `${FX}:${kX}`
-           }), null === (XX = tX.current) || void 0 === XX || XX.skip()
+         className: "StoreSubscribe SmallTextBold"
+       });
+       const TC = (0, vC.e)(ZC),
+         dC = function(CC, DC) {
+           const lC = null === DC || void 0 === DC ? void 0 : DC.find((CC => CC.sku === uC.j[0].sku));
+           if (!lC) return 0;
+           const oC = jC(CC),
+             PC = jC(lC.package);
+           if (!oC || !PC || oC.currency !== PC.currency) return 0;
+           const AC = aC.e.premiumCurrencyPrice * PC.amount / lC.amount;
+           return Math.max(0, Math.floor(100 * (1 - oC.amount / AC) + 1e-9))
+         }(ZC, xC);
+       return (0, yC.jsxs)("div", {
+         className: "StoreSubscribe",
+         onClick: CC => {
+           CC.stopPropagation()
```

#### 30. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L1076-L1175` → after: `L498-L506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L498-L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/228.js#L498-L506) · [Before (L1076-L1175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/228.js#L1076-L1175)

```diff
-         iR = IX || HX || OX,
-         LR = "arrive" === kX || "wait" === kX || "charge" === kX,
-         cR = "charge" === kX || "reveal" === kX || "card" === kX || "wait" === kX && iR,
-         dR = {
-           "--gift-tier": lX[MX]
-         };
-       return (0, QX.jsx)(cX.b, {
-         className: "GiftOpeningScreen",
-         close: "done" === kX ? AR : cR ? oR : () => {},
-         togglePointerLock: !0,
-         forcePointerUnlock: !0,
-         globallyUniqueKey: "giftOpening",
-         closeOnPressBackground: !1,
-         children: (0, QX.jsxs)("div", {
-           className: nX()("GiftOpening", `GiftOpeningTier${MX}`, `GiftOpeningPhase_${kX}`, {
-             GiftOpeningDrawn: IX
- ... (84 more removed lines; see GitHub link above)
+         children: [(0, yC.jsx)(bC.j, {
+           notice: QC,
+           className: "SmallTextBold"
+         }), (0, yC.jsx)(bC.c, {
+           className: "SmallTextBold"
+         }), (0, yC.jsxs)("div", {
+           className: "StoreCta StoreSubscribeCta",
+           children: [(0, yC.jsx)(cC.s, {
+             className: "StoreSubscribeButton",
```

#### 31. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L1177-L1191` → after: `L508-L522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L508-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/228.js#L508-L522) · [Before (L1177-L1191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/228.js#L1177-L1191)

```diff
-               var XX;
-               ("wait" !== kX || iR) && (null === (XX = tX.current) || void 0 === XX || XX.tap())
-             }
-           }), cR && (0, QX.jsxs)(dX.h, {
-             className: "GiftOpeningSkip",
-             onClick: oR,
-             children: [CX("giftOpening:skip"), " ", (0, QX.jsx)(hX.c, {
-               name: "arrow-right"
-             })]
-           }), "done" === kX && (0, QX.jsx)(BX, {
-             gift: TX,
-             preview: zX,
-             analyticsValue: FX,
-             onReplay: () => {
-               DX(YX + 1)
+               !async function(CC, DC) {
+                 if ("refund" === DC.kind) {
+                   EC(!0);
+                   const CC = await (0, SC.c)(DC, null);
+                   if (!iC.current) return;
+                   if (EC(!1), !CC) return
+                 }
+                 await XC(CC)
+               }(ZC, UC)
+             },
+             disabled: void 0 !== rC,
+             loading: kC || RC,
+             analyticsClick: {
+               id: "store.buy",
+               value: "subscription"
```

#### 32. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L1193` → after: `L524-L534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L524-L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/228.js#L524-L534) · [Before (L1193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/228.js#L1193)

```diff
-             onClose: AR
+             children: (0, yC.jsx)("span", {
+               className: "StoreCtaLabel",
+               children: PC(lC, {
+                 price: TC
+               })
+             })
+           }), dC > 0 && (0, yC.jsx)("span", {
+             className: "StoreSubscribeSave",
+             children: PC("payments:subscribeSave", {
+               percent: dC
+             })
```

#### 33. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L1195` → after: `L536-L539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L536-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/228.js#L536-L539) · [Before (L1195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/228.js#L1195)

```diff
-         })
+         }), (0, KC.isMobileApp)() && (0, yC.jsx)(nC, {
+           price: TC,
+           perks: (0, yC.jsx)(wC.e, {})
+         })]
```

#### 34. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L1199` → after: `L543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/228.js#L543) · [Before (L1199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/228.js#L1199)

```diff
-   35543: (XX, RX, CX) => {
+   35871: (CC, DC, lC) => {
```

#### 35. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L1201-L1203` → after: `L545-L549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L545-L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/228.js#L545-L549) · [Before (L1201-L1203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/228.js#L1201-L1203)

```diff
-       b: () => oX,
-       c: () => aX,
-       f: () => dX
+       d: () => IC,
+       h: () => UC,
+       l: () => dC,
+       p: () => ZC,
+       s: () => sC
```

#### 36. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L1205` → after: `L551-L575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L551-L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/228.js#L551-L575) · [Before (L1205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/228.js#L1205)

```diff
-     var fX = CX(1717);
+     var oC = lC(81),
+       aC = lC(1214),
+       PC = lC.n(aC),
+       AC = lC(682),
+       KC = lC(1803),
+       LC = lC(3290),
+       vC = lC(1312),
+       bC = lC(3427),
+       cC = lC(1700),
+       hC = lC(4313),
+       kC = lC(3511),
+       QC = lC(3229),
+       rC = lC(1581),
+       yC = lC(3316),
+       iC = lC(3894),
+       XC = lC(5081),
+ ... (9 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L1208-L1212` → after: `L578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/228.js#L578) · [Before (L1208-L1212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/228.js#L1208-L1212)

```diff
-       var RX;
-       return {
-         ...oX.store,
-         yaw: oX.store.yaw + (null !== (RX = fX.b[XX].previewYaw) && void 0 !== RX ? RX : 0)
-       }
+       return "needsRecipient" === CC || "lookingUp" === CC || "gift" === CC || "recipientOwns" === CC || "recipientSharesOwned" === CC || "recipientSubscribed" === CC
```

#### 38. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L1234-L1323` → after: `L581-L590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L581-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/228.js#L581-L590) · [Before (L1234-L1323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/228.js#L1234-L1323)

```diff
-     function iX(XX, RX) {
-       XX instanceof Promise ? XX.then(RX).catch((XX => {
-         console.error("Couldn't open the preview", XX)
-       })) : RX(XX)
-     }
-     class LX {
-       constructor(XX) {
-         this.opened = null, this.view = null, this.size = null, this.closed = !1, iX(XX, (XX => {
-           this.closed ? XX.close() : (this.opened = XX, null !== this.size && XX.resize(this.size.width, this.size.height), null !== this.view && XX.show(this.view))
-         }))
-       }
-       show(XX) {
-         var RX;
-         this.view = XX, null === (RX = this.opened) || void 0 === RX || RX.show(XX)
-       }
-       resize(XX, RX) {
- ... (74 more removed lines; see GitHub link above)
+     function ZC(CC) {
+       const {
+         onKeyDown: DC,
+         ...lC
+       } = (0, cC.V)();
+       return {
+         ...lC,
+         "aria-label": CC,
+         onKeyDown: CC => {
+           CC.target === CC.currentTarget && (null === DC || void 0 === DC || DC(CC))
```

#### 39. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L1390` → after: `L596-L607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L596-L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/228.js#L596-L607) · [Before (L1390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/228.js#L1390)

```diff
-       return XX === (0, aX.f)().JF ? (0, aX.f)().kF : XX
+       let {
+         text: DC
+       } = CC;
+       return (0, SC.jsx)("span", {
+         className: "StoreRainbowText",
+         children: Array.from(DC).map(((CC, DC) => (0, SC.jsx)("span", {
+           style: {
+             color: BC[DC % BC.length]
+           },
+           children: CC
+         }, DC)))
+       })
```

#### 40. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L1394` → after: `L618-L747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L618-L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/228.js#L618-L747) · [Before (L1394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/228.js#L1394)

```diff
-       return !(0, fX.E)(XX) && nX(XX) === (0, aX.f)().kF
+       let {
+         state: DC,
+         item: lC,
+         price: oC,
+         busy: aC,
+         highlight: AC = !1,
+         secondary: KC = !1,
+         onAct: LC,
+         onNeedRecipient: hC,
+         onLogin: QC
+       } = CC;
+       const {
+         t: iC
+       } = (0, vC.E)(), XC = "superRank" === lC ? (0, jC.s)(Date.now()).product.days : null, RC = "superRank" === lC && "hyper" === (0, jC.r)(Date.now()).look ? cC.s : cC.k, EC = KC ? cC.h : RC, xC = CC => null === XC ? iC(CC ? "general:gift" : "general:buy") : iC(CC ? "store:gift … [truncated]
+         days: XC
+       }), nC = (CC, DC) => {
+ ... (114 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L1396` → after: `L749-L755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L749-L755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/228.js#L749-L755) · [Before (L1396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/228.js#L1396)

```diff
-     const oX = "gravity";
+     const MC = {
+       common: "StorePackTileCommon",
+       rare: "StorePackTileRare",
+       epic: "StorePackTileEpic",
+       legendary: "StorePackTileLegendary",
+       mythic: "StorePackTileMythic"
+     };
```

#### 42. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L1398-L1399` → after: `L757-L838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L757-L838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/228.js#L757-L838) · [Before (L1398-L1399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/228.js#L1398-L1399)

```diff
-     function iX() {
-       return (0, aX.f)().physics[oX][1]
+     function IC(CC) {
+       var DC;
+       let {
+         pack: lC,
+         state: aC,
+         busy: AC,
+         onOpen: bC,
+         onAct: cC,
+         onNeedRecipient: kC,
+         onLogin: yC
+       } = CC;
+       const {
+         t: jC
+       } = (0, vC.E)(), BC = KC.e[lC], UC = hC.p[lC], TC = (0, QC.l)(lC), IC = (0, oC.useRef)(null);
+       (0, xC.j)(lC, IC);
+       const eC = sC(aC),
+ ... (66 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L1402` → after: `L841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/228.js#L841) · [Before (L1402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/228.js#L1402)

```diff
-   37837: (XX, RX, CX) => {
+   35848: (CC, DC, lC) => {
```

#### 44. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L1406-L1551` → after: `L846-L850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L846-L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/228.js#L846-L850) · [Before (L1406-L1551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/228.js#L1406-L1551)

```diff
-     var fX = CX(37839),
-       aX = CX(210),
-       nX = CX(5599),
-       AX = CX(37846),
-       oX = CX(37849),
-       iX = CX(37899),
-       LX = CX(37854),
-       cX = CX(408),
-       dX = CX.n(cX),
-       hX = CX(2458),
-       PX = CX(37890),
-       GX = CX(27),
-       NX = CX(23),
-       eX = CX(37859),
-       bX = CX(37867),
-       QX = CX(37872),
- ... (130 more removed lines; see GitHub link above)
+     var oC = lC(3200),
+       aC = lC(3285);
+ 
+     function PC() {
+       return (0, oC.purchasesAllowed)() && (0, aC.e)(Date.now())
```

#### 45. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L1553-L1650` → after: `L852-L854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L852-L854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/228.js#L852-L854) · [Before (L1553-L1650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/228.js#L1553-L1650)

```diff
-     const WX = new class {
-       constructor() {
-         this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new eX.b, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, GX.j.subscribe("appManagerUpdated|soundVolume", (XX => {
-           const RX = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
-           for (const CX of RX) CX.setGlobalVolume(XX)
-         }))
-       }
-       play(XX, RX) {
-         var CX;
-         let nX, AX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (CX = (0, hX.f)()) || void 0 === CX ? void 0 : CX.kF,
-           oX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : PX.d,
-           iX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : PX.g,
-           cX = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
-         var GX;
-         (0, hX.f)() ? nX = !!Array.isArray(AX) || (0, LX.e)(AX) !== (null === (GX = (0, hX.f)()) || void 0 === GX ? void 0 : GX.kF): nX = !1;
-         const NX = (0, fX.m)(XX),
- ... (82 more removed lines; see GitHub link above)
+ 
+     function AC() {
+       return (0, oC.usePurchasesAllowed)(), PC()
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/229.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/229.js` (51 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0)

#### 1. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/229.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/229.js#L4)

```diff
-   53711: (XX, RX, CX) => {
+   35860: (CC, DC, lC) => {
```

#### 2. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L6` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/229.js#L6-L8) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/229.js#L6)

```diff
-       e: () => nX
+       d: () => aC,
+       f: () => AC,
+       h: () => PC
```

#### 3. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L8-L20` → after: `L10-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L10-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/229.js#L10-L39) · [Before (L8-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/229.js#L8-L20)

```diff
-     var fX = CX(58),
-       aX = CX(3886);
- 
-     function nX(XX, RX, CX) {
-       const nX = (0, fX.useRef)(null),
-         {
-           width: AX,
-           height: oX
-         } = (0, aX.c)(XX);
-       (0, fX.useEffect)((() => {
-         const CX = RX(XX.current);
-         return nX.current = CX, () => {
-           CX.close(), nX.current = null
+     var oC = lC(81);
+     const aC = new class {
+       constructor() {
+         this.inFlight = new Map, this.landings = new Map, this.listeners = new Set
+       }
+       getInFlight(CC) {
+         var DC;
+         return null !== (DC = this.inFlight.get(CC)) && void 0 !== DC ? DC : 0
+       }
+       setInFlight(CC, DC) {
+         this.getInFlight(CC) !== DC && (this.inFlight.set(CC, DC), this.notify())
+       }
+       subscribe(CC) {
+         return this.listeners.add(CC), () => {
+           this.listeners.delete(CC)
+         }
+ ... (14 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L22-L26` → after: `L41-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L41-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/229.js#L41-L61) · [Before (L22-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/229.js#L22-L26)

```diff
-       }), [XX, RX]), (0, fX.useEffect)((() => {
-         AX <= 0 || oX <= 0 || nX.current.resize(AX, oX)
-       }), [AX, oX]), (0, fX.useEffect)((() => {
-         nX.current.show(CX)
-       }), [CX])
+       }
+       notify() {
+         for (const CC of this.listeners) CC()
+       }
+     };
+ 
+     function PC(CC, DC) {
+       const [lC, PC] = (0, oC.useState)((() => aC.getInFlight(CC)));
+       return (0, oC.useLayoutEffect)((() => {
+         const DC = () => {
+           PC(aC.getInFlight(CC))
+         };
+         return DC(), aC.subscribe(DC)
+       }), [CC]), Math.max(0, DC - lC)
+     }
+ 
+ ... (5 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L29` → after: `L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/229.js#L64) · [Before (L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/229.js#L29)

```diff
-   53709: (XX, RX, CX) => {
+   41663: (CC, DC, lC) => {
```

#### 6. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L31-L33` → after: `L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/229.js#L66) · [Before (L31-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/229.js#L31-L33)

```diff
-       e: () => hX,
-       g: () => dX,
-       h: () => iX
+       e: () => aC
```

#### 7. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L35-L46` → after: `L68-L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L68-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/229.js#L68-L73) · [Before (L35-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/229.js#L35-L46)

```diff
-     var fX = CX(38622),
-       aX = CX(40226);
- 
-     function nX(XX, RX) {
-       let [CX, fX, aX] = XX;
-       return [0, .5, 1].map((XX => ({
-         timeFraction: XX,
-         rotation: {
-           zC: "catmull-rom-spline",
-           point: [CX, fX, aX + (.5 === XX ? RX : 0)]
-         }
-       })))
+     var oC = lC(41672);
+     async function aC() {
+       const {
+         averageColors: CC
+       } = await lC.e(239).then((() => lC(36008)));
+       return new oC.e(CC)
```

#### 8. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L48-L70` → after: `L75-L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L75-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/229.js#L75-L133) · [Before (L48-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/229.js#L48-L70)

```diff
- 
-     function AX(XX, RX, CX) {
-       return {
-         QC: 3200,
-         loop: !0,
-         uC: {
-           Root: {
-             timeline: [0, .5, 1].map((XX => ({
-               timeFraction: XX,
-               position: {
-                 zC: "catmull-rom-spline",
-                 point: [0, .5 === XX ? .18 : 0, 0]
-               }
-             })))
-           },
-           HeadMesh: {
- ... (7 more removed lines; see GitHub link above)
+   },
+   41632: (CC, DC, lC) => {
+     lC.d(DC, {
+       b: () => LC
+     });
+     var oC = lC(38808),
+       aC = lC(1312),
+       PC = lC(1386),
+       AC = lC(40568),
+       KC = lC(40619);
+     class LC {
+       constructor(CC, DC) {
+         var lC;
+         this.classes = CC, this.distanceKey = DC, this.markers = new Map, this.refs = new Map, this.viewport = {
+           width: window.innerWidth,
+           height: window.innerHeight
+ ... (43 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L72-L73` → after: `L135-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L135-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/229.js#L135-L163) · [Before (L72-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/229.js#L72-L73)

```diff
-           ArmLeftMesh: {
-             timeline: nX(XX, CX)
+           PC = DC.projectWorldPosToViewport(CC.target),
+           LC = null !== PC && void 0 !== PC ? PC : DC.projectWorldPosToScreenPos(CC.target),
+           vC = (0, KC.e)({
+             x: LC.x,
+             y: LC.y,
+             text: PC
+           }, aC, lC);
+         (0, AC.e)(CC.root, Math.round(100 * vC.x) / 100, Math.round(100 * vC.y) / 100)
+       }
+       TD(CC, DC) {
+         if (null === DC) return void(null !== CC.metres && (CC.metres = null, CC.distance.textContent = ""));
+         const lC = Date.now();
+         (null === CC.metres || (0, oC.c)(DC, CC.metres, CC.metresShownAt)) && (CC.metres = Math.round(DC), CC.metresShownAt = lC, CC.distance.textContent = (0, aC.A)(PC.e.get().getCurrentLanguageCode(), this.distanceKey, {
+           distance: String(CC.metres)
+         }))
+       }
+ ... (13 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L75-L78` → after: `L165-L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L165-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/229.js#L165-L178) · [Before (L75-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/229.js#L75-L78)

```diff
-           ArmRightMesh: {
-             timeline: nX(RX, -CX)
-           }
-         }
+           lC = CC.querySelector(`.${this.classes.labels}`),
+           oC = new ResizeObserver((() => {
+             DC.halfSize = {
+               width: Math.max(CC.offsetWidth, lC.offsetWidth) / 2,
+               height: CC.offsetHeight / 2
+             }, DC.labelsBelow = lC.offsetTop + lC.offsetHeight - CC.offsetHeight, this.place(DC)
+           }));
+         return oC.observe(CC, {
+           box: "border-box"
+         }), oC.observe(lC, {
+           box: "border-box"
+         }), DC.stopObserving = () => {
+           oC.disconnect()
+         }, DC
```

#### 11. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L88-L91` → after: `L182-L184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L182-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/229.js#L182-L184) · [Before (L88-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/229.js#L88-L91)

```diff
-   40226: (XX, RX, CX) => {
-     CX.d(RX, {
-       c: () => aX,
-       e: () => nX
+   41646: (CC, DC, lC) => {
+     lC.r(DC), lC.d(DC, {
+       default: () => NP
```

#### 12. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L93` → after: `L186-L300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L186-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/229.js#L186-L300) · [Before (L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/229.js#L93)

```diff
-     const fX = new WeakMap;
+     const oC = "ore sell",
+       aC = "lumber ",
+       PC = "farm ",
+       AC = ["market", "demolition", "mining", "woodcutting", "farming"],
+       KC = "tutorial ";
+     var LC = lC(81),
+       vC = lC(29),
+       bC = lC(40654),
+       cC = lC(40774),
+       hC = lC(3603),
+       kC = lC(3597),
+       QC = lC(41632);
+     const rC = "greenvilleBackpackView";
+     class yC {
+       constructor(CC) {
+         this.zb = CC, this.view = null, this.arrivalToken = 0, this.showToken = 0
+ ... (99 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L95-L96` → after: `L302-L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L302-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/229.js#L302-L306) · [Before (L95-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/229.js#L95-L96)

```diff
-     function aX(XX, RX) {
-       return fX.set(XX, RX), XX
+     function sC() {
+       const CC = new Image;
+       CC.src = jC, CC.decode().catch((CC => {
+         console.error("[greenville] backpack art failed to load", CC)
+       }))
```

#### 14. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L100-L101` → after: `L350-L360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L350-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/229.js#L350-L360) · [Before (L100-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/229.js#L100-L101)

```diff
-       var RX;
-       return null !== (RX = fX.get(XX)) && void 0 !== RX ? RX : null
+       let {
+         controller: DC
+       } = CC;
+       (0, nC.k)(rC, null), (0, LC.useEffect)(sC, []);
+       const lC = DC.getView();
+       return null === lC ? null : (0, SC.jsx)(EC.f, {
+         placement: "bottomLeft",
+         children: (0, SC.jsx)(IC, {
+           view: lC
+         })
+       })
```

#### 15. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L113-L117` → after: `L364-L490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L364-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/229.js#L364-L490) · [Before (L113-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/229.js#L113-L117)

```diff
-       var RX;
-       return {
-         ...oX.store,
-         yaw: oX.store.yaw + (null !== (RX = fX.b[XX].previewYaw) && void 0 !== RX ? RX : 0)
-       }
+       let {
+         view: DC
+       } = CC;
+       const {
+         t: lC
+       } = (0, uC.E)(), {
+         isTouchScreen: oC
+       } = (0, RC.n)(["isTouchScreen"]), [aC, PC] = (0, LC.useState)([]), AC = (0, LC.useRef)(null), KC = (0, LC.useRef)(null), vC = (0, LC.useRef)([]), bC = (0, LC.useRef)({
+         arrival: DC.arrival,
+         showToken: DC.showToken
+       }), {
+         arrival: cC,
+         showToken: hC
+       } = DC;
+       (0, LC.useLayoutEffect)((() => {
+         var CC;
+ ... (111 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L119-L135` → after: `L492-L541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L492-L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/229.js#L492-L541) · [Before (L119-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/229.js#L119-L135)

```diff
-     const nX = {
-         yaw: .61 * Math.PI,
-         pitch: Math.PI / 2.05,
-         radius: 30,
-         target: [0, 0, 0]
-       },
-       AX = {
-         ...nX,
-         radius: 33,
-         target: [0, 3.9, 0]
-       },
-       oX = {
-         player: nX,
-         store: AX,
-         showcase: {
-           ...AX,
- ... (1 more removed lines; see GitHub link above)
+ 
+     function eC(CC) {
+       let {
+         shards: DC,
+         shardsPerItem: lC
+       } = CC;
+       return (0, SC.jsx)("div", {
+         className: "GreenvilleBackpackShards",
+         children: Array.from({
+           length: lC
+         }, ((CC, lC) => (0, SC.jsx)("span", {
+           className: XC()("GreenvilleBackpackShard", {
+             Filled: lC < DC
+           })
+         }, lC)))
+       })
+ ... (34 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L137` → after: `L543-L558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L543-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/229.js#L543-L558) · [Before (L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/229.js#L137)

```diff
-       };
+       }), [DC, lC]), (0, SC.jsx)("div", {
+         ref: oC,
+         className: "GreenvilleBackpackFalling",
+         children: (0, SC.jsx)(xC.c, {
+           itemName: DC.item,
+           amount: 0
+         })
+       })
+     }
+     var tC = lC(100),
+       FC = lC(35868),
+       JC = lC(3564),
+       OC = lC(3875),
+       VC = lC(35860);
+     const HC = "gold",
+       WC = "Gold Coin";
```

#### 18. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L139-L142` → after: `L560-L562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L560-L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/229.js#L560-L562) · [Before (L139-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/229.js#L139-L142)

```diff
-     function iX(XX, RX) {
-       XX instanceof Promise ? XX.then(RX).catch((XX => {
-         console.error("Couldn't open the preview", XX)
-       })) : RX(XX)
+     function mC() {
+       var CC, DC;
+       return null !== (CC = null === (DC = (0, JC.h)("currencyAmounts")) || void 0 === DC ? void 0 : DC[HC].amount) && void 0 !== CC ? CC : 0
```

#### 19. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L144-L161` → after: `L564-L632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L564-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/229.js#L564-L632) · [Before (L144-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/229.js#L144-L161)

```diff
-     class LX {
-       constructor(XX) {
-         this.opened = null, this.view = null, this.size = null, this.closed = !1, iX(XX, (XX => {
-           this.closed ? XX.close() : (this.opened = XX, null !== this.size && XX.resize(this.size.width, this.size.height), null !== this.view && XX.show(this.view))
-         }))
-       }
-       show(XX) {
-         var RX;
-         this.view = XX, null === (RX = this.opened) || void 0 === RX || RX.show(XX)
-       }
-       resize(XX, RX) {
-         var CX;
-         this.size = {
-           width: XX,
-           height: RX
-         }, null === (CX = this.opened) || void 0 === CX || CX.resize(XX, RX)
- ... (2 more removed lines; see GitHub link above)
+     const fC = [{
+         transform: "scale(1.18)"
+       }, {
+         transform: "scale(1)"
+       }],
+       GC = [{
+         transform: "scale(1)",
+         filter: "brightness(1)"
+       }, {
+         transform: "scale(1.3)",
+         filter: "brightness(1.5)",
+         offset: .3
+       }, {
+         transform: "scale(1)",
+         filter: "brightness(1)"
+       }];
+ ... (53 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L163-L164` → after: `L634-L759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L634-L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/229.js#L634-L759) · [Before (L163-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/229.js#L163-L164)

```diff
-         this.closed = !0, null === (XX = this.opened) || void 0 === XX || XX.close(), this.opened = null
-       }
+         null === (CC = vC.current) || void 0 === CC || CC.cancel()
+       }), []), (0, LC.useLayoutEffect)((() => () => {
+         VC.d.setInFlight(HC, 0)
+       }), []);
+       const hC = (0, LC.useCallback)(((CC, DC) => {
+           bC.current = DC, lC.onCoinLanded(CC.step, CC.steps), PC((DC => DC.filter((DC => {
+             let {
+               id: lC
+             } = DC;
+             return lC !== CC.id
+           }))))
+         }), [lC]),
+         kC = aC.length,
+         QC = (0, LC.useRef)(kC);
+       (0, LC.useEffect)((() => {
+         var CC, DC;
+ ... (110 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L167-L173` → after: `L762-L777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L762-L777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/229.js#L762-L777) · [Before (L167-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/229.js#L167-L173)

```diff
-       constructor(XX) {
-         this.ready = void 0, this.opened = null, this.size = null, this.closed = !1, this.ready = Promise.resolve(XX).then((XX => XX.ready)), iX(XX, (XX => {
-           this.closed ? XX.close() : (this.opened = XX, null !== this.size && XX.resize(this.size.width, this.size.height))
-         }))
-       }
-       get dev() {
-         return this.opened.dev
+       constructor(CC, DC, lC) {
+         this.pacer = CC, this.send = DC, this.onAnswersTimedOut = lC, this.queued = [], this.unanswered = [], this.answerTimer = null, this.flushing = !1, this.flush = () => {
+           if (!this.flushing) {
+             this.flushing = !0;
+             try {
+               for (; this.queued.length > 0 && this.pacer.tryStart();) {
+                 const CC = this.queued.shift();
+                 this.unanswered.push(CC), this.answerTimer ??= setTimeout(this.onAnswerTimeout, 15e3), this.send(CC)
+               }
+             } finally {
+               this.flushing = !1
+             }
+           }
+         }, this.onAnswerTimeout = () => {
+           this.answerTimer = null, this.unanswered = [], this.onAnswersTimedOut()
+         }, CC.subscribe(this.flush)
```

#### 22. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L175-L177` → after: `L779-L780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L779-L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/229.js#L779-L780) · [Before (L175-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/229.js#L175-L177)

```diff
-       isReady() {
-         var XX, RX;
-         return null !== (XX = null === (RX = this.opened) || void 0 === RX ? void 0 : RX.isReady()) && void 0 !== XX && XX
+       getPending() {
+         return [...this.unanswered, ...this.queued]
```

#### 23. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L179-L181` → after: `L782-L783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L782-L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/229.js#L782-L783) · [Before (L179-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/229.js#L179-L181)

```diff
-       setCosmetic(XX, RX) {
-         var CX;
-         null === (CX = this.opened) || void 0 === CX || CX.setCosmetic(XX, RX)
+       yc() {
+         return 0 === this.unanswered.length && 0 === this.queued.length
```

#### 24. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L183-L185` → after: `L785-L786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L785-L786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/229.js#L785-L786) · [Before (L183-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/229.js#L183-L185)

```diff
-       setNametag(XX) {
-         var RX;
-         null === (RX = this.opened) || void 0 === RX || RX.setNametag(XX)
+       getLastSent() {
+         return this.unanswered.at(-1)
```

#### 25. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L187` → after: `L788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/229.js#L788) · [Before (L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/229.js#L187)

```diff
-       playEmote(XX) {
+       getLastPending() {
```

#### 26. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L189` → after: `L790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/229.js#L790) · [Before (L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/229.js#L189)

```diff
-         null === (RX = this.opened) || void 0 === RX || RX.playEmote(XX)
+         return null !== (CC = this.queued.at(-1)) && void 0 !== CC ? CC : this.unanswered.at(-1)
```

#### 27. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L191-L193` → after: `L792-L793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L792-L793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/229.js#L792-L793) · [Before (L191-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/229.js#L191-L193)

```diff
-       setOrbit(XX) {
-         var RX;
-         null === (RX = this.opened) || void 0 === RX || RX.setOrbit(XX)
+       push(CC) {
+         this.queued.push(CC), this.flush()
```

#### 28. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L195-L197` → after: `L795-L797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L795-L797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/229.js#L795-L797) · [Before (L195-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/229.js#L195-L197)

```diff
-       resetCamera() {
-         var XX;
-         null === (XX = this.opened) || void 0 === XX || XX.resetCamera()
+       dropWaiting() {
+         const CC = this.queued.length > 0;
+         return this.queued = [], CC
```

#### 29. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L199` → after: `L799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/229.js#L799) · [Before (L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/229.js#L199)

```diff
-       async untilDrawn(XX) {
+       takeAnswer() {
```

#### 30. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L201` → after: `L801-L802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L801-L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/229.js#L801-L802) · [Before (L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/229.js#L201)

```diff
-         await this.ready, await (null === (RX = this.opened) || void 0 === RX ? void 0 : RX.untilDrawn(XX))
+         const DC = null !== (CC = this.unanswered.shift()) && void 0 !== CC ? CC : null;
+         return this.stopAnswerTimer(), this.unanswered.length > 0 && (this.answerTimer = setTimeout(this.onAnswerTimeout, 15e3)), DC
```

#### 31. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L203-L208` → after: `L804-L805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L804-L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/229.js#L804-L805) · [Before (L203-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/229.js#L203-L208)

```diff
-       resize(XX, RX) {
-         var CX;
-         this.size = {
-           width: XX,
-           height: RX
-         }, null === (CX = this.opened) || void 0 === CX || CX.resize(XX, RX)
+       clear() {
+         this.queued = [], this.unanswered = [], this.stopAnswerTimer()
```

#### 32. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L210-L212` → after: `L807-L808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L807-L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/229.js#L807-L808) · [Before (L210-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/229.js#L210-L212)

```diff
-       close() {
-         var XX;
-         this.closed = !0, null === (XX = this.opened) || void 0 === XX || XX.close(), this.opened = null
+       stopAnswerTimer() {
+         null !== this.answerTimer && (clearTimeout(this.answerTimer), this.answerTimer = null)
```

#### 33. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L215-L220` → after: `L811-L813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L811-L813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/229.js#L811-L813) · [Before (L215-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/229.js#L215-L220)

```diff
-     const dX = new class {
-       constructor() {
-         this.host = null, this.makeDefault = null
-       }
-       setHost(XX) {
-         this.host = XX
+     class CD {
+       constructor(CC, DC, lC, oC) {
+         this.confirmed = CC, this.picks = void 0, this.picks = new pC(DC, lC, oC)
```

#### 34. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L222-L223` → after: `L815-L816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L815-L816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/229.js#L815-L816) · [Before (L222-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/229.js#L222-L223)

```diff
-       setDefaultHost(XX) {
-         this.makeDefault = XX
+       confirm(CC) {
+         this.confirmed = CC
```

#### 35. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L225-L230` → after: `L818-L819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L818-L819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/229.js#L818-L819) · [Before (L225-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/229.js#L225-L230)

```diff
-       current() {
-         if (null === this.host) {
-           if (null === this.makeDefault) throw new Error("no preview host");
-           this.host = this.makeDefault()
-         }
-         return this.host
+       getLastPending() {
+         return this.picks.getLastPending()
```

#### 36. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L232-L233` → after: `L821-L823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L821-L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/229.js#L821-L823) · [Before (L232-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/229.js#L232-L233)

```diff
-       openMob(XX) {
-         return new LX(this.current().openMob(XX))
+       getLatest() {
+         var CC;
+         return null !== (CC = this.getLastPending()) && void 0 !== CC ? CC : this.confirmed
```

#### 37. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L235-L236` → after: `L825-L826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L825-L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/229.js#L825-L826) · [Before (L235-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/229.js#L235-L236)

```diff
-       openPet(XX) {
-         return new LX(this.current().openPet(XX))
+       yc() {
+         return this.picks.yc()
```

#### 38. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L238-L239` → after: `L828-L831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L828-L831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/229.js#L828-L831) · [Before (L238-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/229.js#L238-L239)

```diff
-       openMobLineup(XX) {
-         return new LX(this.current().openMobLineup(XX))
+       pushLatest(CC) {
+         var DC;
+         const lC = null !== (DC = this.picks.getLastSent()) && void 0 !== DC ? DC : this.confirmed;
+         this.picks.dropWaiting() && CC === lC || this.picks.push(CC)
```

#### 39. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L241-L242` → after: `L833-L834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L833-L834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/229.js#L833-L834) · [Before (L241-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/229.js#L241-L242)

```diff
-       sharesCharacter() {
-         return !0 === this.current().sharesCharacter
+       takeAnswer() {
+         this.picks.takeAnswer()
```

#### 40. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L244-L245` → after: `L836-L837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L836-L837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/229.js#L836-L837) · [Before (L244-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/229.js#L244-L245)

```diff
-       openCharacter(XX, RX) {
-         return new cX(this.current().openCharacter(XX, RX))
+       clear() {
+         this.picks.clear()
```

#### 41. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L257-L258` → after: `L841-L846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L841-L846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/229.js#L841-L846) · [Before (L257-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/229.js#L257-L258)

```diff
-       constructor(XX) {
-         this.load = XX, this.loaded = null, this.loading = null
+       constructor(CC, DC, lC) {
+         this.closed = CC, this.zb = DC, this.menu = lC, this.view = void 0, this.dismiss = () => {
+           this.closePanel() && this.menu.dismiss()
+         }, this.onMenuClosed = () => {
+           this.closePanel()
+         }, this.view = CC
```

#### 42. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L260-L263` → after: `L848-L849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L848-L849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/229.js#L848-L849) · [Before (L260-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/229.js#L260-L263)

```diff
-       run(XX) {
-         return null !== this.loaded ? XX(this.loaded) : (this.loading ??= this.load().then((XX => (this.loaded = XX, XX)), (XX => {
-           throw this.loading = null, XX
-         })), this.loading.then(XX))
+       getView() {
+         return this.view
```

#### 43. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L265-L268` → after: `L851-L852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L851-L852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/229.js#L851-L852) · [Before (L265-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/229.js#L265-L268)

```diff
-     }
-     class nX {
-       constructor() {
-         this.sharesCharacter = !0, this.mobScene = new aX((() => Promise.all([CX.e(85), CX.e(265), CX.e(264), CX.e(290), CX.e(113), CX.e(291), CX.e(89), CX.e(86), CX.e(288), CX.e(87), CX.e(88), CX.e(298), CX.e(292), CX.e(297), CX.e(295), CX.e(287), CX.e(312), CX.e(261), CX.e(279) … [truncated]
+       show(CC) {
+         this.set(CC), this.menu.open(this)
```

#### 44. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L270-L271` → after: `L854-L858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L854-L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/229.js#L854-L858) · [Before (L270-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/229.js#L270-L271)

```diff
-       openMob(XX) {
-         return this.mobScene.run((RX => RX.openMobPreview(XX)))
+       close() {
+         this.closePanel() && this.menu.close()
+       }
+       set(CC) {
+         this.view = CC, this.zb(CC)
```

#### 45. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L273-L274` → after: `L860-L893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L860-L893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/229.js#L860-L893) · [Before (L273-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/229.js#L273-L274)

```diff
-       openPet(XX) {
-         return this.mobScene.run((RX => RX.openPetPreview(XX)))
+       closePanel() {
+         return !!this.view.open && (this.dropPresses(), this.set(this.closed), !0)
+       }
+     }
+     const lD = "greenvilleDepotView",
+       oD = {
+         open: !1,
+         explosives: [],
+         picked: 0,
+         selected: 0,
+         level: 1,
+         line: "demolitionDepotIntro"
+       };
+     class aD extends DD {
+       constructor(CC, DC, lC, oC) {
+         super(oD, CC, DC), this.picks = void 0, this.select = CC => {
+ ... (18 more added lines; see GitHub link above)
```

#### 46. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L276-L277` → after: `L895-L912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L895-L912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/229.js#L895-L912) · [Before (L276-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/229.js#L276-L277)

```diff
-       openMobLineup(XX) {
-         return this.mobScene.run((RX => RX.openMobLineupPreview(XX)))
+       nc(CC) {
+         if ("openDepot" === CC[0]) {
+           const DC = CC[4];
+           DC && this.picks.takeAnswer();
+           const lC = this.getView();
+           if (DC && !lC.open) return;
+           this.picks.confirm(CC[2]);
+           const oC = this.picks.getLatest(),
+             aC = !lC.open;
+           this.show({
+             open: !0,
+             explosives: CC[1],
+             picked: oC,
+             selected: aC ? oC : lC.selected,
+             level: CC[3],
+             line: aC ? "demolitionDepotIntro" : lC.line
+ ... (2 more added lines; see GitHub link above)
```

#### 47. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L279-L280` → after: `L914-L915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L914-L915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/229.js#L914-L915) · [Before (L279-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/229.js#L279-L280)

```diff
-       openCharacter(XX, RX) {
-         return this.characterScene.run((CX => CX.openCharacterPreview(XX, RX)))
+       dropPresses() {
+         this.picks.clear()
```

#### 48. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L283-L295` → after: `L918-L923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L918-L923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/229.js#L918-L923) · [Before (L283-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/229.js#L283-L295)

```diff
-     fX.f.setDefaultHost((() => new nX))
-   },
-   54151: (XX, RX, CX) => {
-     CX.r(RX), CX.d(RX, {
-       FrontlineMvpLineup: () => dX
-     });
-     var fX = CX(58),
-       aX = CX(1189),
-       nX = CX.n(aX),
-       AX = CX(35535),
-       oX = CX(53709),
-       iX = CX(53711),
-       LX = CX(1373);
+     var PD = lC(1581),
+       AD = lC(1700),
+       KD = lC(35846),
+       LD = lC(4738),
+       vD = lC(2186),
+       bD = lC(5584);
```

#### 49. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L298-L300` → after: `L926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/229.js#L926) · [Before (L298-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/229.js#L298-L300)

```diff
-       return AX.g.openMobLineup(XX)
-     }
-     const dX = (0, fX.memo)((function(XX) {
+       var DC;
```

#### 50. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L302` → after: `L928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/229.js#L928) · [Before (L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/229.js#L302)

```diff
-         players: RX,
+         item: lC,
```

#### 51. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L305-L344` → after: `L931-L6709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L931-L6709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/229.js#L931-L6709) · [Before (L305-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/229.js#L305-L344)

```diff
-       const aX = (0, fX.useRef)(null),
-         AX = (0, fX.useMemo)((() => RX.map((XX => {
-           let {
-             cosmetics: RX,
-             size: CX,
-             heldGun: fX
-           } = XX;
-           return {
-             cosmetics: RX,
-             size: CX,
-             iJ: fX.name,
-             animation: fX.aimed ? oX.e : oX.g
-           }
-         }))), [RX]),
-         dX = function(XX) {
-           const [RX, CX] = (0, fX.useState)([]);
- ... (24 more removed lines; see GitHub link above)
+       return (0, SC.jsx)(vD.b, {
+         className: oC,
+         text: null !== (DC = (0, KD.displayNameOf)((0, LD.c)(lC))) && void 0 !== DC ? DC : lC
+       })
+     }
+ 
+     function hD(CC) {
+       let {
+         item: DC
+       } = CC;
+       return (0, SC.jsx)(xC.c, {
+         itemName: DC,
+         amount: 0
+       })
+     }
+ 
+ ... (5763 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/230.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/230.js` (17 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26)

#### 1. `bundles/bloxd.io/chunks/js/230.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/230.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/230.js#L2)

```diff
- export const ids = [230];
+ export const ids = [230, 254];
```

#### 2. `bundles/bloxd.io/chunks/js/230.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/230.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/230.js#L4)

```diff
-   53922: (XX, RX, CX) => {
+   38033: (CC, DC, lC) => {
```

#### 3. `bundles/bloxd.io/chunks/js/230.js` (Changed code · before: `L6` → after: `L6-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26) · [After (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/230.js#L6-L10) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/230.js#L6)

```diff
-       MobPreview: () => dX
+       capturePreviewPicture: () => VC,
+       holdPreviewsLow: () => AC.e,
+       openLiveFigure: () => OC,
+       pageRenderBackend: () => MC.E,
+       rasterNametag: () => fC
```

#### 4. `bundles/bloxd.io/chunks/js/230.js` (Changed code · before: `L8-L19` → after: `L12-L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26) · [After (L12-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/230.js#L12-L197) · [Before (L8-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/230.js#L8-L19)

```diff
-     var fX = CX(58),
-       aX = CX(1189),
-       nX = CX.n(aX),
-       AX = CX(53711),
-       oX = CX(35535),
-       iX = CX(53709),
-       LX = CX(1373);
- 
-     function cX(XX) {
-       return oX.g.openMob(XX)
-     }
-     const dX = (0, fX.memo)((function(XX) {
+     var oC = lC(1370),
+       aC = lC(3766),
+       PC = lC(35897),
+       AC = lC(38036),
+       KC = lC(38044),
+       LC = lC(35877),
+       vC = lC(38047),
+       bC = lC(38131),
+       cC = lC(4980);
+     var hC = lC(4996);
+     var kC = lC(4985);
+     const QC = new(lC(38175).e)(new URL(lC.p + lC.u(40), lC.b), {
+       name: "figurePictureWorker",
+       type: "module"
+     });
+     var rC = lC(1907),
+ ... (170 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/230.js` (Changed code · before: `L21-L24` → after: `L199-L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26R199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26) · [After (L199-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/230.js#L199-L200) · [Before (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/230.js#L21-L24)

```diff
-         mobType: RX,
-         variation: CX = null,
-         animation: aX = iX.h,
-         className: oX
+         canvas: DC,
+         width: lC
```

#### 6. `bundles/bloxd.io/chunks/js/230.js` (Changed code · before: `L26-L36` → after: `L202-L452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26R202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26) · [After (L202-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/230.js#L202-L452) · [Before (L26-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/230.js#L26-L36)

```diff
-       const dX = (0, fX.useRef)(null),
-         hX = (0, fX.useMemo)((() => ({
-           mobType: RX,
-           variation: CX,
-           animation: aX
-         })), [RX, CX, aX]);
-       return (0, AX.e)(dX, cX, hX), (0, LX.jsx)("div", {
-         className: nX()("MobPreview", oX),
-         ref: dX
-       })
-     }))
+       if (0 === lC || 0 === DC.height) return null;
+       const oC = Math.min(1, SC / DC.height);
+       return {
+         width: Math.max(1, Math.round(lC * oC)),
+         height: Math.max(1, Math.round(DC.height * oC))
+       }
+     }
+ 
+     function dC(CC) {
+       const DC = TC(CC);
+       if (null === DC) return null;
+       const {
+         canvas: lC,
+         x: oC,
+         width: aC
+       } = CC, PC = document.createElement("canvas");
+ ... (235 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/230.js` (Changed code · before: `L38` → after: `L454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26R454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26) · [After (L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/230.js#L454) · [Before (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/230.js#L38)

```diff
-   53711: (XX, RX, CX) => {
+   35903: (CC, DC, lC) => {
```

#### 8. `bundles/bloxd.io/chunks/js/230.js` (Changed code · before: `L40-L66` → after: `L456-L457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26R456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26) · [After (L456-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/230.js#L456-L457) · [Before (L40-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/230.js#L40-L66)

```diff
-       e: () => nX
-     });
-     var fX = CX(58),
-       aX = CX(3886);
- 
-     function nX(XX, RX, CX) {
-       const nX = (0, fX.useRef)(null),
-         {
-           width: AX,
-           height: oX
-         } = (0, aX.c)(XX);
-       (0, fX.useEffect)((() => {
-         const CX = RX(XX.current);
-         return nX.current = CX, () => {
-           CX.close(), nX.current = null
-         }
- ... (11 more removed lines; see GitHub link above)
+       c: () => KC,
+       d: () => aC,
```

#### 9. `bundles/bloxd.io/chunks/js/230.js` (Changed code · before: `L69-L128` → after: `L460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26R460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26) · [After (L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/230.js#L460) · [Before (L69-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/230.js#L69-L128)

```diff
-     var fX = CX(38622),
-       aX = CX(40226);
- 
-     function nX(XX, RX) {
-       let [CX, fX, aX] = XX;
-       return [0, .5, 1].map((XX => ({
-         timeFraction: XX,
-         rotation: {
-           zC: "catmull-rom-spline",
-           point: [CX, fX, aX + (.5 === XX ? RX : 0)]
-         }
-       })))
-     }
- 
-     function AX(XX, RX, CX) {
-       return {
- ... (44 more removed lines; see GitHub link above)
+     var oC = lC(1811);
```

#### 10. `bundles/bloxd.io/chunks/js/230.js` (Changed code · before: `L134` → after: `L466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26R466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26) · [After (L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/230.js#L466) · [Before (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/230.js#L134)

```diff
-         yaw: oX.store.yaw + (null !== (RX = fX.b[XX].previewYaw) && void 0 !== RX ? RX : 0)
+         yaw: KC.store.yaw + (null !== (DC = oC.d[CC].previewYaw) && void 0 !== DC ? DC : 0)
```

#### 11. `bundles/bloxd.io/chunks/js/230.js` (Changed code · before: `L187` → after: `L519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26R519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26) · [After (L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/230.js#L519) · [Before (L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/230.js#L187)

```diff
-           this.closed ? XX.close() : (this.opened = XX, null !== this.size && XX.resize(this.size.width, this.size.height))
+           this.closed ? CC.close() : (this.opened = CC, null !== this.size && CC.resize(...this.size))
```

#### 12. `bundles/bloxd.io/chunks/js/230.js` (Changed code · before: `L221-L226` → after: `L553-L555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26R553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26) · [After (L553-L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/230.js#L553-L555) · [Before (L221-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/230.js#L221-L226)

```diff
-       resize(XX, RX) {
-         var CX;
-         this.size = {
-           width: XX,
-           height: RX
-         }, null === (CX = this.opened) || void 0 === CX || CX.resize(XX, RX)
+       resize() {
+         for (var CC, DC = arguments.length, lC = new Array(DC), oC = 0; oC < DC; oC++) lC[oC] = arguments[oC];
+         this.size = lC, null === (CC = this.opened) || void 0 === CC || CC.resize(...lC)
```

#### 13. `bundles/bloxd.io/chunks/js/230.js` (Changed code · before: `L267` → after: `L596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26R596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26) · [After (L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/230.js#L596) · [Before (L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/230.js#L267)

```diff
-   35535: (XX, RX, CX) => {
+   35897: (CC, DC, lC) => {
```

#### 14. `bundles/bloxd.io/chunks/js/230.js` (Changed code · before: `L271` → after: `L599-L600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26R599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26) · [After (L599-L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/230.js#L599-L600) · [Before (L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/230.js#L271)

```diff
-       g: () => fX.f
+       g: () => oC.d,
+       i: () => oC.h
```

#### 15. `bundles/bloxd.io/chunks/js/230.js` (Changed code · before: `L273` → after: `L602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26R602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26) · [After (L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/230.js#L602) · [Before (L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/230.js#L273)

```diff
-     var fX = CX(35543);
+     var oC = lC(35903);
```

#### 16. `bundles/bloxd.io/chunks/js/230.js` (Changed code · before: `L286` → after: `L615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26R615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26) · [After (L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/230.js#L615) · [Before (L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/230.js#L286)

```diff
-         this.sharesCharacter = !0, this.mobScene = new aX((() => Promise.all([CX.e(85), CX.e(265), CX.e(264), CX.e(290), CX.e(113), CX.e(291), CX.e(89), CX.e(86), CX.e(288), CX.e(87), CX.e(88), CX.e(298), CX.e(292), CX.e(297), CX.e(295), CX.e(287), CX.e(312), CX.e(261), CX.e(279) … [truncated]
+         this.sharesCharacter = !0, this.mobScene = new aC((() => Promise.all([lC.e(86), lC.e(272), lC.e(271), lC.e(296), lC.e(114), lC.e(297), lC.e(90), lC.e(87), lC.e(294), lC.e(88), lC.e(89), lC.e(304), lC.e(298), lC.e(303), lC.e(301), lC.e(293), lC.e(316), lC.e(268), lC.e(285) … [truncated]
```

#### 17. `bundles/bloxd.io/chunks/js/230.js` (Changed code · before: `L301` → after: `L630-L965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26R630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26) · [After (L630-L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/230.js#L630-L965) · [Before (L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/230.js#L301)

```diff
-     fX.f.setDefaultHost((() => new nX))
+     oC.h.setDefaultHost((() => new PC))
+   },
+   38044: (CC, DC, lC) => {
+     lC.d(DC, {
+       e: () => oC,
+       i: () => PC
+     });
+     const oC = 4e5,
+       aC = 2;
+ 
+     function PC(CC, DC, lC) {
+       let [PC, AC] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [CC, DC], KC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : oC, LC = Math.min(Number.isFinite(lC) && lC > 0 ? lC : 1, aC);
+       const vC = Math.max(0, PC, CC) * Math.max(0, AC, DC) * LC * LC;
+       return vC > KC && (LC *= Math.sqrt(KC / vC)), [Math.max(1, Math.floor(Math.max(0, CC) * LC)), Math.max(1, Math.floor(Math.max(0, DC) * LC))]
+     }
+   },
+ ... (320 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/231.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/231.js` (41 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26)

#### 1. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/231.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/231.js#L4)

```diff
-   37824: (XX, RX, CX) => {
+   38463: (CC, DC, lC) => {
```

#### 2. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/231.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/231.js#L6)

```diff
-       default: () => CR
+       GiftOpening: () => PD
```

#### 3. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L8-L12` → after: `L8-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L8-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/231.js#L8-L27) · [Before (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/231.js#L8-L12)

```diff
-     var fX = CX(58);
-     const aX = "newPlayerDeal",
-       nX = 36e5,
-       AX = [4, 12, 20, 20, 30];
-     const oX = 12 * nX;
+     var oC = lC(81),
+       aC = lC(1214),
+       PC = lC.n(aC),
+       AC = lC(1312),
+       KC = lC(22),
+       LC = lC(1727),
+       vC = lC(35897),
+       bC = lC(5584),
+       cC = lC(1700),
+       hC = lC(1581),
+       kC = lC(3511),
+       QC = lC(3894),
+       rC = lC(3468),
+       yC = lC(1228),
+       iC = lC(4576),
+       XC = lC(1431);
+ ... (4 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L15` → after: `L30-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L30-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/231.js#L30-L93) · [Before (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/231.js#L15)

```diff
-       return XX - oX
+       let {
+         wrap: DC,
+         className: lC,
+         rootRef: oC,
+         bodyRef: aC,
+         lidRef: AC,
+         seamRef: KC
+       } = CC;
+       const LC = RC[DC];
+       return (0, XC.jsxs)("div", {
+         className: PC()("GiftBox", `GiftBoxWrap_${DC}`, lC),
+         ref: oC,
+         children: [(0, XC.jsx)("div", {
+           className: "GiftBoxPlinth"
+         }), (0, XC.jsxs)("div", {
+           className: "GiftBoxBody",
+ ... (48 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L18-L20` → after: `L99-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L99-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/231.js#L99-L107) · [Before (L18-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/231.js#L18-L20)

```diff
-     function LX(XX, RX, CX) {
-       const fX = iX(CX);
-       return RX >= fX && RX < CX && (null === XX.lastShownAt || XX.lastShownAt < fX)
+     function uC(CC, DC) {
+       const [lC] = DC.cosmeticPacks;
+       return void 0 !== lC ? (0, wC.m)(lC) : DC.superDays > 0 ? CC("paymentHistory:superRankDays", {
+         count: DC.superDays
+       }) : DC.hyperDays > 0 ? CC("paymentHistory:hyperRankDays", {
+         count: DC.hyperDays
+       }) : CC("paymentHistory:premiumCurrency", {
+         count: DC.premiumCurrency
+       })
```

#### 6. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L23` → after: `L110-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L110-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/231.js#L110-L111) · [Before (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/231.js#L23)

```diff
-     function cX(XX, RX) {
+     function jC(CC) {
+       var DC, lC;
```

#### 7. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L25-L59` → after: `L113-L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L113-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/231.js#L113-L125) · [Before (L25-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/231.js#L25-L59)

```diff
-         arrival: CX,
-         now: fX,
-         endsAt: aX,
-         playedOnDevice: oX
-       } = RX;
-       return !(fX >= aX || !oX) && (!(!LX(XX, fX, aX) && 0 !== XX.shownCount && null !== XX.lastShownAt) || "open" === CX && fX - XX.lastShownAt >= (iX = XX.shownCount, AX[Math.min(Math.max(iX, 1), AX.length) - 1] * nX));
-       var iX
-     }
-     var dX = CX(381),
-       hX = CX(1619),
-       PX = CX(23),
-       GX = CX(3228),
-       NX = CX(4151),
-       eX = CX(4153),
-       bX = CX(2157),
-       QX = CX(1288),
- ... (19 more removed lines; see GitHub link above)
+         t: oC
+       } = (0, AC.E)(), aC = nC.m.find((DC => DC.id === CC.message));
+       return {
+         message: void 0 === aC ? null : oC(aC.key, {
+           name: CC.recipientName,
+           level: null !== (DC = CC.senderLevel) && void 0 !== DC ? DC : 1,
+           tier: null !== (lC = CC.tierLabel) && void 0 !== lC ? lC : ""
+         }),
+         level: null === CC.senderLevel || "levelFlex" === (null === aC || void 0 === aC ? void 0 : aC.kind) ? null : oC("giftOpening:gifterLevel", {
+           level: CC.senderLevel
+         })
+       }
+     }
```

#### 8. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L63-L64` → after: `L129-L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L129-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/231.js#L129-L130) · [Before (L63-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/231.js#L63-L64)

```diff
-         shownView: RX,
-         close: CX
+         gift: DC,
+         shown: lC
```

#### 9. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L68-L79` → after: `L134-L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L134-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/231.js#L134-L137) · [Before (L68-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/231.js#L68-L79)

```diff
-       } = (0, UX.E)(), nX = (0, BX.P)(), {
-         purchaseUnderWay: AX,
-         notice: oX,
-         needsLogin: iX,
-         buyPack: LX
-       } = (0, mX.c)("popup", ((XX, RX) => {
-         CX(!1), (0, MX.c)(XX, RX)
-       })), cX = null === nX;
-       (0, fX.useEffect)((() => {
-         cX && CX(!1)
-       }), [cX, CX]);
-       const dX = null !== nX && void 0 !== nX ? nX : RX;
+       } = (0, AC.E)(), {
+         message: aC,
+         level: KC
+       } = jC(DC);
```

#### 10. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L81` → after: `L139-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L139-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/231.js#L139-L141) · [Before (L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/231.js#L81)

```diff
-         className: "NewPlayerDealPopup",
+         className: PC()("GiftOpeningCard", {
+           GiftOpeningCardShown: lC
+         }),
```

#### 11. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L83-L109` → after: `L143-L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L143-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/231.js#L143-L150) · [Before (L83-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/231.js#L83-L109)

```diff
-           className: "NewPlayerDealPopupTitle",
-           children: aX("newPlayerDeal:title")
-         }), (0, vX.jsx)("div", {
-           className: "NewPlayerDealPopupSub",
-           children: aX("newPlayerDeal:samePrice")
-         }), (0, vX.jsx)(yX.b, {
-           className: "NewPlayerDealClockBig",
-           endsAt: dX.endsAt
-         }), (0, vX.jsx)(yX.d, {
-           view: dX,
-           needsLogin: iX,
-           busy: AX,
-           highlight: null,
-           onBuy: XX => {
-             LX(dX, XX)
-           }
- ... (11 more removed lines; see GitHub link above)
+           className: "GiftOpeningItem SmallTextBold",
+           children: uC(oC, DC.items)
+         }), null !== aC && (0, XC.jsx)("div", {
+           className: "GiftOpeningCardMessage SmallTextLight",
+           children: aC
+         }), (0, XC.jsxs)("div", {
+           className: "GiftOpeningFrom SmallTextLight",
+           children: [DC.senderName, null !== KC && ` \xb7 ${KC}`]
```

#### 12. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L116-L117` → after: `L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/231.js#L157) · [Before (L116-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/231.js#L116-L117)

```diff
-         arm: RX,
-         children: CX
+         gift: DC
```

#### 13. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L119-L121` → after: `L159-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L159-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/231.js#L159-L171) · [Before (L119-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/231.js#L119-L121)

```diff
-       return (0, fX.useEffect)((() => {
-         (0, BX.L)(!0)
-       }), []), (0, BX.T)(RX, "popup"), CX
+       const {
+         message: lC,
+         level: oC
+       } = jC(DC);
+       return (0, XC.jsxs)(XC.Fragment, {
+         children: [null !== lC && (0, XC.jsx)("div", {
+           className: "GiftOpeningIntroMessage SmallTextLight",
+           children: `"${lC}"`
+         }), null !== oC && (0, XC.jsx)("div", {
+           className: "GiftOpeningIntroLevel SmallTextBold",
+           children: oC
+         })]
+       })
```

#### 14. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L125-L133` → after: `L175-L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L175-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/231.js#L175-L374) · [Before (L125-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/231.js#L125-L133)

```diff
-       let RX = null;
-       uX.NotificationProvider.showCustomPopup({
-         body: CX => (0, vX.jsx)(qX, {
-           arm: XX.arm,
-           children: (0, vX.jsx)(KX, {
-             shownView: XX,
-             close: XX => {
-               RX ??= XX, CX()
-             }
+       let {
+         gift: DC,
+         preview: lC,
+         analyticsValue: oC,
+         onReplay: aC,
+         onClose: PC
+       } = CC;
+       const {
+         t: vC
+       } = (0, AC.E)(), {
+         gameState: bC
+       } = (0, KC.n)(["gameState"]), kC = !lC && DC.items.cosmeticPacks.length > 0 && !(0, KC.f)(bC);
+       return (0, XC.jsxs)("div", {
+         className: "GiftOpeningButtons",
+         children: [lC && (0, XC.jsxs)(cC.f, {
+           className: "GiftOpeningButton",
+ ... (184 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L135-L141` → after: `L376-L566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L376-L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/231.js#L376-L566) · [Before (L135-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/231.js#L135-L141)

```diff
-         }),
-         middleScreenPopupContainerClassName: "NewPlayerDealPopupContainer",
-         middleScreenPopupClassName: "NewPlayerDealPopupPanel",
-         unlockPointerKey: "NewPlayerDealPopup"
-       }).getResult().then((CX => {
-         (0, BX.L)(!1), !1 !== RX && "notificationTornDown" !== CX && (0, BX.H)("new_player_deal.close", (0, kX.c)(XX.arm, "popup"))
-       }))
+         })), KC.push({
+           opacity: 1,
+           transform: "translate(-50%, -50%) scale(1.3)"
+         }), this.animate(this.parts.seam, KC, {
+           duration: aC,
+           easing: "linear"
+         });
+         const LC = this.parts.box.querySelector(".GiftBoxCracks");
+         LC && this.animate(LC, [{
+           opacity: 0
+         }, {
+           opacity: 1
+         }], {
+           duration: aC,
+           easing: "steps(3, end)"
+         });
+ ... (175 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L143-L146` → after: `L568-L612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L568-L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/231.js#L568-L612) · [Before (L143-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/231.js#L143-L146)

```diff
-     const YX = 2500,
-       DX = 6e4;
-     const IX = 500,
-       wX = 6e4;
+     const tC = {
+       2: 500,
+       3: 1200
+     };
+     const FC = {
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

#### 17. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L149-L155` → after: `L615-L634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L615-L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/231.js#L615-L634) · [Before (L149-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/231.js#L149-L155)

```diff
-       const RX = Date.now() + wX;
-       return new Promise((CX => {
-         const fX = () => {
-           XX() ? (0, ZX.g)() || uX.NotificationProvider.hasPopup() || (0, WX.i)() || (0, BX.x)() || null !== PX.d.get("openEverythingMenuName") ? Date.now() > RX ? CX(!1) : setTimeout(fX, IX) : CX(!0) : CX(!1)
-         };
-         fX()
-       }))
+       const DC = FC[CC];
+       return {
+         ...DC,
+         burstAt: DC.chargeMs + DC.hitStopMs
+       }
+     }
+     const OC = {
+       1: "#5ab8ff",
+       2: "#b673ff",
+       3: "#ffc83d"
+     };
+ 
+     function VC(CC, DC, lC) {
+       const oC = document.createElement("canvas"),
+         aC = Math.ceil(CC * DC);
+       oC.width = aC, oC.height = aC;
+ ... (4 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L162-L163` → after: `L638-L640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L638-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/231.js#L638-L640) · [Before (L162-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/231.js#L162-L163)

```diff
-       var CX;
-       return (null === (CX = gX) || void 0 === CX ? void 0 : CX.accountId) === RX && gX.shownCount === XX.shownCount
+       return VC(16, DC, ((DC, lC) => {
+         DC.fillStyle = CC, DC.fillRect(.3 * lC, 0, .4 * lC, lC)
+       }))
```

#### 19. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L167` → after: `L644-L646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L644-L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/231.js#L644-L646) · [Before (L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/231.js#L167)

```diff
-       return !!EX(RX, CX) && (gX = null, (0, BX.B)(CX), lX(XX), !0)
+       return VC(14, lC, ((lC, oC) => {
+         lC.fillStyle = DC, lC.fillRect(0, 0, oC, oC), lC.fillStyle = CC, lC.fillRect(0, 0, oC, .35 * oC)
+       }))
```

#### 20. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L169-L196` → after: `L648-L652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L648-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/231.js#L648-L652) · [Before (L169-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/231.js#L169-L196)

```diff
-     async function rX(XX, RX, CX, fX) {
-       if (OX) return !1;
-       let aX;
-       OX = !0;
-       try {
-         aX = await async function(XX) {
-           const {
-             newPlayerDeal: RX,
-             counted: CX
-           } = await (0, TX.postJsonWithMetricsCookiesAndJsonResponse)(`${QX.clientSideServerUrls.indexUrl}/index/new-player-deal/shown`, {
-             shownCount: XX
-           }, {
-             retries: 1
-           });
-           return {
-             newPlayerDeal: RX,
- ... (12 more removed lines; see GitHub link above)
+ 
+     function mC(CC, DC) {
+       return VC(18, DC, ((DC, lC) => {
+         DC.fillStyle = CC, DC.beginPath(), DC.moveTo(lC / 2, 0), DC.lineTo(.85 * lC, .55 * lC), DC.lineTo(lC / 2, lC), DC.lineTo(.2 * lC, .45 * lC), DC.closePath(), DC.fill(), DC.fillStyle = "rgba(255,255,255,0.55)", DC.beginPath(), DC.moveTo(lC / 2, 0), DC.lineTo(.6 * lC, .5 * l … [truncated]
+       }))
```

#### 21. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L200-L274` → after: `L655-L662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L655-L662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/231.js#L655-L662) · [Before (L200-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/231.js#L200-L274)

```diff
-     function RR(XX, RX, CX, aX, nX) {
-       var AX;
-       const {
-         gameState: oX
-       } = (0, PX.n)(["gameState"]), hX = "landingPage" === oX, {
-         pointing: GX
-       } = (0, zX.j)(), NX = (0, fX.useRef)(GX);
-       NX.current = GX;
-       const eX = (0, fX.useRef)(XX);
-       eX.current = XX;
-       const QX = (0, fX.useRef)(RX);
-       QX.current = RX;
-       const TX = (0, fX.useRef)(CX);
-       TX.current = CX;
-       const [uX, WX] = (0, fX.useState)(null), ZX = (0, fX.useRef)(0), JX = (0, fX.useRef)(0), pX = (0, fX.useRef)(!1), BX = (0, fX.useCallback)((XX => {
-         "open" === function(XX) {
- ... (59 more removed lines; see GitHub link above)
+     function fC(CC, DC) {
+       return VC(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 20, DC, ((DC, lC) => {
+         const oC = lC / 2;
+         DC.fillStyle = CC, DC.beginPath();
+         for (let CC = 0; CC < 10; CC++) {
+           const lC = CC % 2 === 0 ? oC : .45 * oC,
+             aC = -Math.PI / 2 + CC * Math.PI / 5;
+           DC.lineTo(oC + Math.cos(aC) * lC, oC + Math.sin(aC) * lC)
```

#### 22. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L276` → after: `L664-L665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L664-L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/231.js#L664-L665) · [Before (L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/231.js#L276)

```diff
-       }), [uX, MX, aX])
+         DC.closePath(), DC.fill()
+       }))
```

#### 23. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L279-L365` → after: `L668-L672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L668-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/231.js#L668-L672) · [Before (L279-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/231.js#L279-L365)

```diff
-     function CR() {
-       const {
-         userContext: XX
-       } = (0, pX.e)(), RX = (0, GX.usePurchasesAllowed)(), [CX, nX] = (0, fX.useState)(VX.h);
-       (0, fX.useEffect)((() => (nX((0, VX.h)()), (0, VX.l)(nX))), []);
-       const AX = (0, BX.e)(XX);
-       ! function(XX, RX, CX) {
-         const [nX, AX] = (0, fX.useState)(0);
-         (0, fX.useEffect)((() => {
-           if (!RX || null === XX) return;
-           if (null !== CX) return void(0, BX.J)(XX, (0, VX.e)());
-           if (null !== (0, BX.k)(XX)) return;
-           let fX, nX = !1;
-           return (0, eX.getBillingClient)().getOfferings(aX).then((RX => {
-             let {
-               offering: CX
- ... (71 more removed lines; see GitHub link above)
+     function GC(CC, DC) {
+       return VC(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24, DC, ((DC, lC) => {
+         const oC = DC.createRadialGradient(lC / 2, lC / 2, 0, lC / 2, lC / 2, lC / 2);
+         oC.addColorStop(0, "rgba(255,255,255,1)"), oC.addColorStop(.25, CC), oC.addColorStop(1, "rgba(0,0,0,0)"), DC.fillStyle = oC, DC.fillRect(0, 0, lC, lC)
+       }))
```

#### 24. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L367-L384` → after: `L674-L744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L674-L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/231.js#L674-L744) · [Before (L367-L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/231.js#L367-L384)

```diff
-   },
-   35556: (XX, RX, CX) => {
-     CX.d(RX, {
-       b: () => GX,
-       d: () => eX
-     });
-     CX(35559);
-     var fX = CX(58),
-       aX = CX(1189),
-       nX = CX.n(aX),
-       AX = CX(1275),
-       oX = CX(1590),
-       iX = CX(3681),
-       LX = CX(1482),
-       cX = CX(3424),
-       dX = CX(4200),
- ... (2 more removed lines; see GitHub link above)
+     const gC = {
+       classic: CC => [HC("#e63946", CC), HC("#ffffff", CC), HC("#ffd166", CC), HC("#2a9d8f", CC), fC("#ffd166", CC, 14)],
+       blocks: CC => [WC("#6abe30", "#8a5a33", CC), WC("#8a5a33", "#6d4426", CC), WC("#9da3a6", "#7b8083", CC), WC("#7ff3f0", "#3fb7c0", CC)],
+       gems: CC => [mC("#b673ff", CC), mC("#ff7ad9", CC), mC("#6fe0ff", CC), mC("#ffffff", CC)],
+       stars: CC => [fC("#fff6b0", CC), fC("#ffffff", CC, 14), fC("#9fd0ff", CC, 12), GC("#9fd0ff", CC, 16)],
+       legend: CC => [HC("#ffc83d", CC), HC("#ff5d8f", CC), HC("#5ab8ff", CC), HC("#7cf29a", CC), fC("#ffc83d", CC), fC("#fff4c2", CC, 14)],
+       sweater: CC => [GC("#ffffff", CC, 18), GC("#dff3ff", CC, 12), fC("#ffffff", CC, 12)],
+       festive: CC => ["\ud83c\udf84", "\u26c4", "\ud83c\udf81", "\u2744\ufe0f", "\u2b50"].map((DC => function(CC, DC) {
+         return VC(26, DC, ((DC, lC) => {
+           DC.font = `${Math.round(.8*lC)}px sans-serif`, DC.textAlign = "center", DC.textBaseline = "middle", DC.fillText(CC, lC / 2, lC / 2 + .05 * lC)
+         }))
+       }(DC, CC)))
+     };
+     const zC = {
+       classic: {
+         gravity: 1e3,
+ ... (55 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L387-L398` → after: `L747-L748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L747-L748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/231.js#L747-L748) · [Before (L387-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/231.js#L387-L398)

```diff
-       let {
-         endsAt: RX,
-         className: CX
-       } = XX;
-       return (0, PX.jsxs)("span", {
-         className: nX()("NewPlayerDealClock", CX),
-         children: [(0, PX.jsx)(LX.c, {
-           name: "hourglass"
-         }), (0, PX.jsx)(iX.g, {
-           toTime: RX
-         })]
-       })
+       let [DC, lC] = CC;
+       return DC + Math.random() * (lC - DC)
```

#### 26. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L402-L449` → after: `L752-L812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L752-L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/231.js#L752-L812) · [Before (L402-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/231.js#L402-L449)

```diff
-       let {
-         offered: RX,
-         needsLogin: CX,
-         busy: fX,
-         highlight: aX,
-         onBuy: iX
-       } = XX;
-       const {
-         t: LX
-       } = (0, AX.E)(), {
-         pack: GX
-       } = RX, NX = (0, dX.f)(RX.package);
-       return (0, PX.jsxs)("div", {
-         className: nX()("NewPlayerDealPack", {
-           NewPlayerDealPackHighlight: aX
-         }),
- ... (32 more removed lines; see GitHub link above)
+       return CC[Math.floor(Math.random() * CC.length)]
+     }
+     class pC {
+       constructor(CC, DC) {
+         var lC, oC, aC;
+         this.canvas = CC, this.options = DC, this.context = void 0, this.sprites = void 0, this.particles = [], this.scale = void 0, this.frame = 0, this.lastAt = 0, this.embersUntil = 0, this.embersX = 0, this.rainUntil = 0, this.spawnCarry = 0, this.stopped = !1, this.frameMs = … [truncated]
+           const DC = Math.min(CC - this.lastAt, 50);
+           this.lastAt = CC, this.spawnLingering(DC), this.step(DC), this.draw();
+           const lC = CC < this.embersUntil || CC < this.rainUntil;
+           this.frame = this.particles.length > 0 || lC ? requestAnimationFrame(this.jc) : 0, 0 === this.frame && (this.canvas.style.visibility = "hidden")
+         }, this.context = CC.getContext("2d"), this.scale = Math.min(window.devicePixelRatio || 1, DC.phone ? 1.5 : 2), this.sprites = (lC = DC.wrap, oC = OC[DC.tier], aC = this.scale, {
+           burst: gC[lC](aC),
+           spark: GC(oC, aC),
+           rain: [fC("#ffc83d", aC, 16), HC("#ffc83d", aC), HC("#fff1b8", aC)]
+         }), this.resize()
+       }
+ ... (45 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L451-L452` → after: `L814-L932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L814-L932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/231.js#L814-L932) · [Before (L451-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/231.js#L451-L452)

```diff
-         })]
-       })
+         }
+       }
+       burst(CC, DC, lC, oC) {
+         const aC = zC[this.options.wrap];
+         for (let PC = 0; PC < this.count(lC); PC++) {
+           const lC = -Math.PI / 2 + (Math.random() - .5) * Math.PI * 1.5,
+             PC = YC(aC.speed);
+           this.add({
+             sprite: NC(this.sprites.burst),
+             x: CC + 30 * (Math.random() - .5),
+             y: DC,
+             qJ: Math.cos(lC) * PC,
+             vy: Math.sin(lC) * PC,
+             gravity: aC.gravity,
+             drag: aC.drag,
+             spin: 14 * (Math.random() - .5),
+ ... (103 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L457-L461` → after: `L942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/231.js#L942) · [Before (L457-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/231.js#L457-L461)

```diff
-         view: RX,
-         needsLogin: CX,
-         busy: aX,
-         highlight: oX,
-         onBuy: iX
+         request: DC
```

#### 29. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L465-L472` → after: `L946-L1167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L946-L1167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/231.js#L946-L1167) · [Before (L465-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/231.js#L465-L472)

```diff
-       } = (0, AX.E)();
-       return (0, PX.jsxs)("div", {
-         className: nX()("NewPlayerDealPacks", RX.packs.length > 1 ? "NewPlayerDealPacksTwo" : "NewPlayerDealPacksOne"),
-         children: [RX.packs.map(((XX, RX) => (0, PX.jsxs)(fX.Fragment, {
-           children: [RX > 0 && (0, PX.jsx)("div", {
-             className: "NewPlayerDealDivider",
-             "aria-hidden": !0,
-             children: (0, PX.jsx)("i", {})
+       } = (0, AC.E)(), {
+         userContext: aC
+       } = (0, yC.b)(), {
+         gift: RC,
+         preview: wC
+       } = DC, {
+         isTouchScreen: uC
+       } = (0, KC.n)(["isTouchScreen"]), jC = function(CC) {
+         var DC;
+         const lC = nC.p.find((DC => DC.id === CC));
+         return null !== (DC = null === lC || void 0 === lC ? void 0 : lC.id) && void 0 !== DC ? DC : "classic"
+       }(RC.wrap), UC = (TC = RC.gems) >= tC[3] ? 3 : TC >= tC[2] ? 2 : 1;
+       var TC;
+       const dC = `${jC}:t${UC}`,
+         [IC] = (0, oC.useState)((() => function(CC, DC) {
+           const [lC] = CC.cosmeticPacks;
+ ... (206 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L474-L479` → after: `L1169-L1178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R1169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L1169-L1178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/231.js#L1169-L1178) · [Before (L474-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/231.js#L474-L479)

```diff
-             offered: XX,
-             needsLogin: CX,
-             busy: aX,
-             highlight: oX === XX.pack.packageId,
-             onBuy: () => {
-               iX(XX)
+             gift: RC,
+             shown: "card" === eC || "done" === eC
+           }), "done" !== eC && (0, XC.jsx)("button", {
+             type: "button",
+             className: "GiftOpeningTap",
+             "data-pad-default-focus": !0,
+             "aria-label": lC("giftOpening:tapToOpen"),
+             onClick: () => {
+               var CC;
+               ("wait" !== eC || LD) && (null === (CC = NC.current) || void 0 === CC || CC.tap())
```

#### 31. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L482-L488` → after: `L1195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R1195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L1195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/231.js#L1195) · [Before (L482-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/231.js#L482-L488)

```diff
-         }, XX.pack.packageId))), (0, PX.jsx)("div", {
-           className: "NewPlayerDealUnder",
-           children: (0, PX.jsx)("span", {
-             className: "NewPlayerDealLimit",
-             children: LX("newPlayerDeal:limit")
-           })
-         })]
+         })
```

#### 32. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L492` → after: `L1199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R1199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L1199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/231.js#L1199) · [Before (L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/231.js#L492)

```diff
-   35567: (XX, RX, CX) => {
+   35903: (CC, DC, lC) => {
```

#### 33. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L494-L495` → after: `L1201-L1203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R1201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L1201-L1203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/231.js#L1201-L1203) · [Before (L494-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/231.js#L494-L495)

```diff
-       b: () => ZX,
-       c: () => pX
+       c: () => KC,
+       d: () => aC,
+       h: () => cC
```

#### 34. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L497-L517` → after: `L1205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R1205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L1205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/231.js#L1205) · [Before (L497-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/231.js#L497-L517)

```diff
-     CX(35559);
-     var fX = CX(4191),
-       aX = CX(1619),
-       nX = CX(3228),
-       AX = CX(4185),
-       oX = CX(4168),
-       iX = CX(4188),
-       LX = CX(4153),
-       cX = CX(1275),
-       dX = CX(1503),
-       hX = CX(1213),
-       PX = CX(1590),
-       GX = CX(1482),
-       NX = CX(3424),
-       eX = CX(3780),
-       bX = CX(3663),
- ... (5 more removed lines; see GitHub link above)
+     var oC = lC(1811);
```

#### 35. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L519-L523` → after: `L1207-L1212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R1207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L1207-L1212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/231.js#L1207-L1212) · [Before (L519-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/231.js#L519-L523)

```diff
-     function zX(XX, RX) {
-       null !== XX && (0, bX.u)(XX) || ((0, aX.reportAnalyticsClick)({
-         id: "store.purchase_done",
-         value: `self:${RX.pack.packageId}`
-       }), null !== XX && (0, bX.A)(XX), ZX(RX.pack.gems))
+     function aC(CC) {
+       var DC;
+       return {
+         ...KC.store,
+         yaw: KC.store.yaw + (null !== (DC = oC.d[CC].previewYaw) && void 0 !== DC ? DC : 0)
+       }
```

#### 36. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L526-L543` → after: `L1234-L1373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R1234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L1234-L1373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/231.js#L1234-L1373) · [Before (L526-L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/231.js#L526-L543)

```diff
-     function WX(XX, RX, CX) {
-       const aX = (0, bX.e)(RX);
-       switch (XX.kind) {
-         case "completed":
-           zX(aX, CX);
-           break;
-         case "pending":
-           nX = XX.intentId, AX = () => {
-             eX.g.refresh(), zX(aX, CX)
-           }, SX || (SX = !0, jX.listen()), jX.follow(nX, AX);
-           break;
-         case "unknownPackage":
-           (0, bX.M)(RX, null);
-           break;
-         case "failed":
-           XX.errorKey === fX.b.newPlayerDealUnavailable && (0, bX.M)(RX, null)
- ... (2 more removed lines; see GitHub link above)
+     function LC(CC, DC) {
+       CC instanceof Promise ? CC.then(DC).catch((CC => {
+         console.error("Couldn't open the preview", CC)
+       })) : DC(CC)
+     }
+     class vC {
+       constructor(CC) {
+         this.opened = null, this.view = null, this.size = null, this.closed = !1, LC(CC, (CC => {
+           this.closed ? CC.close() : (this.opened = CC, null !== this.size && CC.resize(this.size.width, this.size.height), null !== this.view && CC.show(this.view))
+         }))
+       }
+       show(CC) {
+         var DC;
+         this.view = CC, null === (DC = this.opened) || void 0 === DC || DC.show(CC)
+       }
+       resize(CC, DC) {
+ ... (124 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L547-L554` → after: `L1388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R1388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L1388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/231.js#L1388) · [Before (L547-L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/231.js#L547-L554)

```diff
-       dX.NotificationProvider.showCustomPopup({
-         body: RX => (0, uX.jsx)(JX, {
-           gems: XX,
-           close: RX
-         }),
-         middleScreenPopupClassName: "NewPlayerDealAddedPopup",
-         disableExitButton: !0
-       })
+       return CC === (0, aC.e)().HV ? (0, aC.e)().GV : CC
```

#### 38. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L557-L581` → after: `L1391-L1393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R1391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L1391-L1393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/231.js#L1391-L1393) · [Before (L557-L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/231.js#L557-L581)

```diff
-     function JX(XX) {
-       let {
-         gems: RX,
-         close: CX
-       } = XX;
-       const {
-         t: fX
-       } = (0, cX.E)();
-       return (0, uX.jsxs)("div", {
-         className: "NewPlayerDealAdded",
-         children: [(0, uX.jsxs)("div", {
-           className: "NewPlayerDealAddedHead",
-           children: [(0, uX.jsx)(GX.c, {
-             name: "circle-check"
-           }), (0, uX.jsx)(NX.c, {
-             amount: RX
- ... (9 more removed lines; see GitHub link above)
+     function AC(CC, DC) {
+       const lC = PC(DC);
+       return String(lC) === String(CC.GV) ? CC.GV : lC
```

#### 39. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L585-L604` → after: `L1397-L1628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R1397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L1397-L1628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/231.js#L1397-L1628) · [Before (L585-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/231.js#L585-L604)

```diff
-       let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : AX.c;
-       const {
-         userContext: CX
-       } = (0, hX.e)(), {
-         purchaseUnderWay: fX,
-         notice: aX,
-         buy: iX
-       } = (0, oX.c)(RX), LX = (0, QX.h)(), cX = CX.mayBuy() || (0, nX.guestsMayBuy)(), dX = null === LX ? !cX : LX.guest && !CX.isLoggedIn();
-       return {
-         purchaseUnderWay: fX,
-         notice: aX,
-         needsLogin: dX,
-         buyPack: function(fX, aX) {
-           (0, bX.H)("new_player_deal.buy", (0, TX.c)(fX.arm, XX, aX.pack.packageId)), null === LX ? iX(function(XX) {
-             return {
-               sku: XX.pack.packageId,
- ... (4 more removed lines; see GitHub link above)
+       return !(0, oC.O)(CC) && PC(CC) === (0, aC.e)().GV
+     }
+     const LC = "gravity";
+ 
+     function vC() {
+       return (0, aC.e)().physics[LC][1]
+     }
+   },
+   38471: (CC, DC, lC) => {
+     lC.d(DC, {
+       e: () => jC
+     });
+     var oC = lC(38480),
+       aC = lC(226),
+       PC = lC(5990),
+       AC = lC(38488),
+ ... (216 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L606-L610` → after: `L1630-L1639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R1630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L1630-L1639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/231.js#L1630-L1639) · [Before (L606-L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/231.js#L606-L610)

```diff
-           }(aX), null, {
-             followPending: !1
-           }).then((XX => {
-             WX(XX, CX, aX)
-           })) : dX ? RX(aX.pack.packageId, null) : zX((0, bX.e)(CX), aX)
+           }
+         })
+       }
+       loadSound(CC, DC) {
+         const lC = CC[DC];
+         if (lC) return lC;
+         const aC = this.makeSound(CC, DC);
+         for (const AC of null !== (PC = (0, oC.u)(DC)) && void 0 !== PC ? PC : []) {
+           var PC;
+           CC[AC] || this.makeSound(CC, AC)
```

#### 41. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L614-L615` → after: `L1656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R1656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L1656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/231.js#L1656) · [Before (L614-L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/231.js#L614-L615)

```diff
-   },
-   35559: () => {}
+   }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/232.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/232.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608)

#### 1. `bundles/bloxd.io/chunks/js/232.js` (Changed code · before: `L4-L22` → after: `L4-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608) · [After (L4-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/232.js#L4-L96) · [Before (L4-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/232.js#L4-L22)

```diff
-   35589: (XX, RX, CX) => {
-     CX.d(RX, {
-       e: () => aX,
-       i: () => nX
-     });
-     var fX = CX(4476);
- 
-     function aX() {
-       if ("undefined" === typeof BroadcastChannel) return null;
-       const XX = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
-       try {
-         const RX = new BroadcastChannel(fX.h);
-         RX.postMessage({
-           stored: XX
-         }), RX.close()
-       } catch {
- ... (3 more removed lines; see GitHub link above)
+   54183: (CC, DC, lC) => {
+     lC.d(DC, {
+       c: () => PC
+     });
+     var oC = lC(81),
+       aC = lC(4038);
+ 
+     function PC(CC, DC, lC) {
+       const PC = (0, oC.useRef)(null),
+         {
+           width: AC,
+           height: KC
+         } = (0, aC.e)(CC);
+       (0, oC.useEffect)((() => {
+         const lC = DC(CC.current);
+         return PC.current = lC, () => {
+ ... (77 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/232.js` (Changed code · before: `L26-L30` → after: `L100-L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608R100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608) · [After (L100-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/232.js#L100-L104) · [Before (L26-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/232.js#L26-L30)

```diff
-       const RX = "object" === typeof XX && null !== XX ? XX.stored : null;
-       return "string" === typeof RX ? RX : null
-     }
-   },
-   35581: (XX, RX, CX) => {
+       var DC;
+       return null !== (DC = oC.get(CC)) && void 0 !== DC ? DC : null
+     }
+   },
+   35903: (CC, DC, lC) => {
```

#### 3. `bundles/bloxd.io/chunks/js/232.js` (Changed code · before: `L33-L48` → after: `L107-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608R107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608) · [After (L107-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/232.js#L107-L110) · [Before (L33-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/232.js#L33-L48)

```diff
-       f: () => aX,
-       j: () => nX
-     });
-     var fX = CX(4476);
-     async function aX(XX, RX, CX) {
-       let aX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
-       const nX = AX(await XX.getItem(fX.e, RX));
-       if (null === nX || aX()) return null;
-       const oX = await XX.getItem(fX.f, RX);
-       return aX() ? null : (await async function(XX) {
-         await Promise.all([XX.removeItem(fX.e), XX.removeItem(fX.f)])
-       }(XX).catch(CX), {
-         pack: nX,
-         source: "string" === typeof oX ? oX : null
-       })
-     }
+       d: () => aC,
+       h: () => cC
+     });
+     var oC = lC(1811);
```

#### 4. `bundles/bloxd.io/chunks/js/232.js` (Changed code · before: `L51-L118` → after: `L113-L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608R113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608) · [After (L113-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/232.js#L113-L137) · [Before (L51-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/232.js#L51-L118)

```diff
-       return (0, fX.p)() ? Promise.resolve(null) : aX(XX, !1, (XX => {
-         console.error("Error removing temporary texture pack: ", XX)
-       }), fX.p)
-     }
- 
-     function AX(XX) {
-       if ("object" !== typeof XX || null === XX) return null;
-       const RX = XX.metaData;
-       return "object" !== typeof RX || null === RX || "string" !== typeof RX.id ? null : XX
-     }
-   },
-   55058: (XX, RX, CX) => {
-     function fX(XX) {
-       return null === XX.gameSource ? "player" : "customGame"
-     }
-     CX.d(RX, {
- ... (52 more removed lines; see GitHub link above)
+       var DC;
+       return {
+         ...KC.store,
+         yaw: KC.store.yaw + (null !== (DC = oC.d[CC].previewYaw) && void 0 !== DC ? DC : 0)
+       }
+     }
+     const PC = {
+         yaw: .61 * Math.PI,
+         pitch: Math.PI / 2.05,
+         radius: 30,
+         target: [0, 0, 0]
+       },
+       AC = {
+         ...PC,
+         radius: 33,
+         target: [0, 3.9, 0]
+ ... (9 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/232.js` (Changed code · before: `L121-L182` → after: `L140-L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608R140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608) · [After (L140-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/232.js#L140-L143) · [Before (L121-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/232.js#L121-L182)

```diff
-       if (null === XX || "player" === RX || !GX(XX)) return XX;
-       const CX = {
-         ...XX
-       };
-       return XX.textureOverrides && (CX.textureOverrides = bX(XX.textureOverrides, nX, "texture")), XX.modelOverrides && (CX.modelOverrides = bX(XX.modelOverrides, nX, "model")), XX.skyBoxes && (CX.skyBoxes = bX(XX.skyBoxes, AX, "sky")), XX.customCss && (CX.customCss = function(X … [truncated]
-         const RX = XX => bX(XX, (XX => "string" === typeof XX && !PX(XX)), "CSS"),
-           {
-             fontFaces: CX,
-             classStyles: fX
-           } = eX(XX) ? XX : {},
-           aX = {};
-         for (const [nX, AX] of Object.entries(eX(fX) ? fX : {})) aX[nX] = RX(AX);
-         return {
-           fontFaces: (Array.isArray(CX) ? CX : []).map(RX),
-           classStyles: aX
-         }
- ... (46 more removed lines; see GitHub link above)
+       CC instanceof Promise ? CC.then(DC).catch((CC => {
+         console.error("Couldn't open the preview", CC)
+       })) : DC(CC)
+     }
```

#### 6. `bundles/bloxd.io/chunks/js/232.js` (Changed code · before: `L185-L190` → after: `L146-L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608R146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608) · [After (L146-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/232.js#L146-L220) · [Before (L185-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/232.js#L185-L190)

```diff
-         this.host = XX, this.ready = void 0, this.state = PX, this.playerPack = null, this.onGamePack = !1, this.confirmGamePack = null, this.skippedKey = null, this.ownAnnouncements = new Set, this.listeners = new Map, this.ownListeners = new Set, this.changes = 0, this.picks =  … [truncated]
-       }
-       readyWithin(XX) {
-         return Promise.race([this.ready, new Promise((RX => {
-           setTimeout(RX, XX)
-         }))])
+         this.opened = null, this.view = null, this.size = null, this.closed = !1, LC(CC, (CC => {
+           this.closed ? CC.close() : (this.opened = CC, null !== this.size && CC.resize(this.size.width, this.size.height), null !== this.view && CC.show(this.view))
+         }))
+       }
+       show(CC) {
+         var DC;
+         this.view = CC, null === (DC = this.opened) || void 0 === DC || DC.show(CC)
+       }
+       resize(CC, DC) {
+         var lC;
+         this.size = {
+           width: CC,
+           height: DC
+         }, null === (lC = this.opened) || void 0 === lC || lC.resize(CC, DC)
+       }
+       close() {
+ ... (59 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/232.js` (Changed code · before: `L193-L244` → after: `L223-L329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608R223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608) · [After (L223-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/232.js#L223-L329) · [Before (L193-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/232.js#L193-L244)

```diff
-         return this.state
-       }
-       playerState() {
-         return {
-           pack: this.playerPack,
-           gameSource: null
-         }
-       }
-       onPlayerPackChange(XX) {
-         return this.ownListeners.add(XX), () => {
-           this.ownListeners.delete(XX)
-         }
-       }
-       isUsingCustomGameTexturePack(XX) {
-         return (0, dX.e)(this.state, XX)
-       }
- ... (36 more removed lines; see GitHub link above)
+         if (null === this.host) {
+           if (null === this.makeDefault) throw new Error("no preview host");
+           this.host = this.makeDefault()
+         }
+         return this.host
+       }
+       openMob(CC) {
+         return new vC(this.current().openMob(CC))
+       }
+       openPet(CC) {
+         return new vC(this.current().openPet(CC))
+       }
+       openMobLineup(CC) {
+         return new vC(this.current().openMobLineup(CC))
+       }
+       sharesCharacter() {
+ ... (91 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/232.js` (Changed code · before: `L246-L436` → after: `L331-L339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608R331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608) · [After (L331-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/232.js#L331-L339) · [Before (L246-L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/232.js#L246-L436)

```diff
-           }
-         }(2e4);
-         try {
-           const XX = await Promise.race([RX.packKey(nX), oX.passed]);
-           if (null !== XX && this.onGamePack && this.state.gameSource === XX) return;
-           if (null !== XX && XX === this.skippedKey) return void(this.vG || this.picks !== aX || this.usePlayerPack());
-           AX = null === XX ? null : await Promise.race([NX(nX, XX, RX), oX.passed])
-         } catch (dX) {
-           const XX = !this.vG && this.picks === aX && this.holdsOtherGamePack(nX);
-           return this.host.warn(`the texture pack of ${nX} didn't load: ${XX?"the player's own shows":"the pack in play stays"}`, dX), void(XX && this.usePlayerPack())
-         } finally {
-           oX.clear()
-         }
-         if (this.vG || this.picks !== aX) return;
-         null !== AX && (0, LX.g)(AX.pack) && (this.host.warn(`the texture pack of ${nX} names files on other sites: the player's own shows`, null), AX = null);
-         const iX = null === AX || await this.confirmed(AX.pack, nX) ? null : AX.key;
- ... (175 more removed lines; see GitHub link above)
+           }), [CC]), DC
+         }(DC),
+         hC = (0, oC.useMemo)((() => ({
+           figures: AC,
+           shown: cC
+         })), [AC, cC]);
+       return (0, LC.c)(aC, bC, hC), (0, vC.jsx)("div", {
+         className: PC()("MobPreview", lC),
+         ref: aC
```

#### 9. `bundles/bloxd.io/chunks/js/232.js` (Changed code · before: `L438` → after: `L341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608R341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608) · [After (L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/232.js#L341) · [Before (L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/232.js#L438)

```diff
-     }
+     }))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/233.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/233.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c)

#### 1. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/233.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/233.js#L4)

```diff
-   35595: (XX, RX, CX) => {
+   54385: (CC, DC, lC) => {
```

#### 2. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L6-L18` → after: `L6-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L6-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/233.js#L6-L14) · [Before (L6-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/233.js#L6-L18)

```diff
-       packDisplayName: () => NX,
-       packModelMessage: () => eX,
-       packModelSummary: () => QX,
-       refusedPackModels: () => bX
-     });
-     var fX = CX(35603),
-       aX = CX(35610);
-     const nX = "DRACO",
-       AX = 0,
-       oX = 1,
-       iX = 0,
-       LX = 1,
-       cX = 32768;
+       MobPreview: () => cC
+     });
+     var oC = lC(81),
+       aC = lC(1214),
+       PC = lC.n(aC),
+       AC = lC(54183),
+       KC = lC(35897),
+       LC = lC(54180),
+       vC = lC(1431);
```

#### 3. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L21-L36` → after: `L17-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L17-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/233.js#L17-L110) · [Before (L21-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/233.js#L21-L36)

```diff
-       const RX = new DataView(XX.buffer, XX.byteOffset, XX.byteLength);
-       let CX = 0;
-       const fX = () => {
-           if (CX >= XX.byteLength) throw new RangeError("past the stream");
-           return XX[CX++]
-         },
-         aX = () => {
-           if (CX + 4 > XX.byteLength) throw new RangeError("past the stream");
-           const fX = RX.getUint32(CX, !0);
-           return CX += 4, fX
-         },
-         dX = () => {
-           let XX = 0;
-           for (let RX = 0; RX < 35; RX += 7) {
-             const CX = fX();
-             if (XX += (127 & CX) * 2 ** RX, 0 === (128 & CX)) return XX
+       return KC.i.openMob(CC)
+     }
+     const cC = (0, oC.memo)((function(CC) {
+       let {
+         mobType: DC,
+         variation: lC = null,
+         animation: aC = LC.j,
+         className: KC
+       } = CC;
+       const cC = (0, oC.useRef)(null),
+         hC = (0, oC.useMemo)((() => ({
+           mobType: DC,
+           variation: lC,
+           animation: aC
+         })), [DC, lC, aC]);
+       return (0, AC.c)(cC, bC, hC), (0, vC.jsx)("div", {
+ ... (78 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L38-L121` → after: `L112-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L112-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/233.js#L112-L128) · [Before (L38-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/233.js#L38-L121)

```diff
-           throw new RangeError("varint too long")
-         };
-       try {
-         for (let XX = 0; XX < nX.length; XX++)
-           if (fX() !== nX.charCodeAt(XX)) return null;
-         const RX = fX(),
-           hX = fX(),
-           PX = fX(),
-           GX = fX(),
-           NX = fX() | fX() << 8;
-         if (2 !== RX) return null;
-         0 !== (NX & cX) && function(XX, RX, CX) {
-           const fX = () => {
-               RX(CX())
-             },
-             aX = () => {
- ... (68 more removed lines; see GitHub link above)
+         }
+       }
+     }
+     const KC = AC([0, 0, 0], [0, 0, 0], .07),
+       LC = (0, aC.b)((0, oC.g)(KC), "mobIdle"),
+       vC = AC([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
+       bC = AC([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
+       cC = (0, aC.b)((0, oC.g)(vC), "gunReady"),
+       hC = (0, aC.b)((0, oC.g)(bC), "gunAimed")
+   },
+   35903: (CC, DC, lC) => {
+     lC.d(DC, {
+       c: () => KC,
+       d: () => aC,
+       h: () => cC
+     });
+ ... (1 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L125-L154` → after: `L132-L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L132-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/233.js#L132-L155) · [Before (L125-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/233.js#L125-L154)

```diff
-       return null !== (RX = XX.name) && void 0 !== RX ? RX : XX.fromFolderName || XX.id
-     }
- 
-     function eX(XX, RX, CX) {
-       return `Texture pack "${XX}": model "${RX}" was not loaded because it ${CX}. The default model is used instead.`
-     }
- 
-     function bX(XX, RX, CX) {
-       let {
-         strictDraco: nX = !1
-       } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
-       const AX = {};
-       for (const [oX, iX] of Object.entries(RX)) {
-         let RX;
-         if (iX.startsWith("data:")) try {
-           const XX = new Uint8Array((0, aX.x)(iX));
- ... (14 more removed lines; see GitHub link above)
+       return {
+         ...KC.store,
+         yaw: KC.store.yaw + (null !== (DC = oC.d[CC].previewYaw) && void 0 !== DC ? DC : 0)
+       }
+     }
+     const PC = {
+         yaw: .61 * Math.PI,
+         pitch: Math.PI / 2.05,
+         radius: 30,
+         target: [0, 0, 0]
+       },
+       AC = {
+         ...PC,
+         radius: 33,
+         target: [0, 3.9, 0]
+       },
+ ... (8 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L157-L162` → after: `L158-L298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L158-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/233.js#L158-L298) · [Before (L157-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/233.js#L157-L162)

```diff
-       const CX = Object.keys(RX);
-       if (0 === CX.length) return null;
-       if (1 === CX.length) return eX(XX, CX[0], RX[CX[0]]);
-       const fX = CX.map((XX => `"${XX}" ${RX[XX]}`)).join("; ");
-       return `Texture pack "${XX}": ${CX.length} models were not loaded (${fX}). The default models are used instead.`
-     }
+       CC instanceof Promise ? CC.then(DC).catch((CC => {
+         console.error("Couldn't open the preview", CC)
+       })) : DC(CC)
+     }
+     class vC {
+       constructor(CC) {
+         this.opened = null, this.view = null, this.size = null, this.closed = !1, LC(CC, (CC => {
+           this.closed ? CC.close() : (this.opened = CC, null !== this.size && CC.resize(this.size.width, this.size.height), null !== this.view && CC.show(this.view))
+         }))
+       }
+       show(CC) {
+         var DC;
+         this.view = CC, null === (DC = this.opened) || void 0 === DC || DC.show(CC)
+       }
+       resize(CC, DC) {
+         var lC;
+ ... (125 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/234.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/234.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7)

#### 1. `bundles/bloxd.io/chunks/js/234.js` (Changed code · before: `L4` → after: `L4-L368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7) · [After (L4-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/234.js#L4-L368) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/234.js#L4)

```diff
-   35603: (XX, RX, CX) => {
+   38461: (CC, DC, lC) => {
+     lC.r(DC), lC.d(DC, {
+       default: () => lD
+     });
+     var oC = lC(81);
+     const aC = "newPlayerDeal",
+       PC = 36e5,
+       AC = [4, 12, 20, 20, 30];
+     const KC = 12 * PC;
+ 
+     function LC(CC) {
+       return CC - KC
+     }
+ 
+     function vC(CC, DC, lC) {
+       const oC = LC(lC);
+ ... (349 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/234.js` (Changed code · before: `L7-L8` → after: `L371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7R371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7) · [After (L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/234.js#L371) · [Before (L7-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/234.js#L7-L8)

```diff
-       c: () => MX,
-       g: () => VX
+       d: () => yC
```

#### 3. `bundles/bloxd.io/chunks/js/234.js` (Changed code · before: `L10-L248` → after: `L373-L479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7R373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7) · [After (L373-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/234.js#L373-L479) · [Before (L10-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/234.js#L10-L248)

```diff
-     var fX = CX(35610);
-     const aX = {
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
-       nX = {
-         items: 1024,
-         perFile: 1024,
- ... (223 more removed lines; see GitHub link above)
+     lC(35911);
+     var oC = lC(81),
+       aC = lC(1214),
+       PC = lC.n(aC),
+       AC = lC(1312),
+       KC = lC(1700),
+       LC = lC(3820),
+       vC = lC(1581),
+       bC = lC(3511),
+       cC = lC(4395),
+       hC = lC(3229),
+       kC = lC(1431);
+ 
+     function QC(CC) {
+       let {
+         endsAt: DC,
+ ... (91 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/234.js` (Changed code · before: `L250-L395` → after: `L481-L489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7R481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7) · [After (L481-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/234.js#L481-L489) · [Before (L250-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/234.js#L250-L395)

```diff
-           const AR = new Set,
-             oR = XX => {
-               var RX;
-               return !AR.has(XX) && (AR.add(XX), (null !== (RX = tX[XX].children) && void 0 !== RX ? RX : []).every(oR))
-             };
-           for (const fX of null !== (iR = gX[0].nodes) && void 0 !== iR ? iR : []) {
-             var iR;
-             if (!QX(fX, tX.length) || aR.has(fX) || !oR(fX)) return oX
-           }
-           for (const fX of tX) {
-             if (void 0 !== fX.matrix) return "uses node matrices";
-             if (void 0 !== fX.skin) return "uses skins";
-             if (void 0 !== fX.weights) return "uses morph targets";
-             if (void 0 !== fX.mesh && !QX(fX.mesh, rX.length)) return oX;
-             const XX = [
-               [fX.translation, 3],
- ... (130 more removed lines; see GitHub link above)
+           })]
+         }, CC.pack.packageId))), (0, kC.jsx)("div", {
+           className: "NewPlayerDealUnder",
+           children: (0, kC.jsx)("span", {
+             className: "NewPlayerDealLimit",
+             children: vC("newPlayerDeal:limit")
+           })
+         })]
+       })
```

#### 5. `bundles/bloxd.io/chunks/js/234.js` (Changed code · before: `L398` → after: `L492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7R492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7) · [After (L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/234.js#L492) · [Before (L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/234.js#L398)

```diff
-   35610: (XX, RX, CX) => {
+   35917: (CC, DC, lC) => {
```

#### 6. `bundles/bloxd.io/chunks/js/234.js` (Changed code · before: `L401-L409` → after: `L495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7R495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7) · [After (L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/234.js#L495) · [Before (L401-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/234.js#L401-L409)

```diff
-       h: () => PX,
-       l: () => eX,
-       p: () => AX,
-       s: () => nX,
-       v: () => NX,
-       x: () => dX,
-       B: () => hX,
-       F: () => oX,
-       I: () => cX
+       h: () => BC
```

#### 7. `bundles/bloxd.io/chunks/js/234.js` (Changed code · before: `L411-L415` → after: `L497-L541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7R497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7) · [After (L497-L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/234.js#L497-L541) · [Before (L411-L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/234.js#L411-L415)

```diff
-     const fX = 1179937895,
-       aX = 1313821514;
-     class nX extends Error {
-       constructor(XX) {
-         super(`GLB refused: it ${XX}`), this.reason = XX, this.name = "GlbRefused"
+     lC(35911);
+     var oC = lC(4388),
+       aC = lC(1727),
+       PC = lC(3200),
+       AC = lC(4373),
+       KC = lC(4360),
+       LC = lC(4382),
+       vC = lC(4339),
+       bC = lC(1312),
+       cC = lC(1607),
+       hC = lC(1228),
+       kC = lC(1700),
+       QC = lC(1581),
+       rC = lC(3511),
+       yC = lC(3842),
+       iC = lC(3789),
+ ... (29 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/234.js` (Changed code · before: `L417-L420` → after: `L543-L611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7R543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7) · [After (L543-L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/234.js#L543-L611) · [Before (L417-L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/234.js#L417-L420)

```diff
-     }
-     class AX extends Error {
-       constructor(XX) {
-         super(XX), this.name = "GlbError"
+       var PC, AC
+     }
+ 
+     function jC(CC) {
+       cC.NotificationProvider.showCustomPopup({
+         body: DC => (0, EC.jsx)(SC, {
+           gems: CC,
+           close: DC
+         }),
+         middleScreenPopupClassName: "NewPlayerDealAddedPopup",
+         disableExitButton: !0
+       })
+     }
+ 
+     function SC(CC) {
+       let {
+ ... (53 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/234.js` (Changed code · before: `L423-L532` → after: `L614-L615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7R614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7) · [After (L614-L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/234.js#L614-L615) · [Before (L423-L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/234.js#L423-L532)

```diff
- 
-     function oX(XX) {
-       return Reflect.get(XX, "scene")
-     }
-     const iX = 5130562,
-       LX = "is not a binary glTF 2.0 file";
- 
-     function cX(XX) {
-       var RX;
-       const CX = XX instanceof Uint8Array ? XX : new Uint8Array(XX),
-         AX = function(XX) {
-           const RX = new DataView(XX.buffer, XX.byteOffset, XX.byteLength);
-           if (XX.byteLength < 20 || RX.getUint32(0, !0) !== fX || 2 !== RX.getUint32(4, !0)) return null;
-           const CX = Math.min(RX.getUint32(8, !0), XX.byteLength),
-             nX = RX.getUint32(12, !0);
-           if (RX.getUint32(16, !0) !== aX || 20 + nX > CX) return null;
- ... (94 more removed lines; see GitHub link above)
+   },
+   35911: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/235.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/235.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-33711df323eefbe95b4189ae89adb9e0cb2f219a9fbc2c7eead43839b383d22f)

#### 1. `bundles/bloxd.io/chunks/js/235.js` (Changed code · before: `L4-L15` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-33711df323eefbe95b4189ae89adb9e0cb2f219a9fbc2c7eead43839b383d22fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-33711df323eefbe95b4189ae89adb9e0cb2f219a9fbc2c7eead43839b383d22f) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/235.js#L4-L8) · [Before (L4-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/235.js#L4-L15)

```diff
-   35613: (XX, RX, CX) => {
-     CX.r(RX), CX.d(RX, {
-       animatedBlockTextures: () => iX,
-       armourAtlasUrl: () => AX,
-       averageColors: () => LX,
-       blockAtlasUrls: () => nX,
-       blockAtlasWidth: () => fX,
-       buildHash: () => dX,
-       builtTextureIndexFingerprint: () => cX,
-       imagesPerAtlas: () => aX,
-       outputHash: () => hX,
-       rotatedBlockTextures: () => oX
+   35948: (CC, DC, lC) => {
+     lC.d(DC, {
+       c: () => KC,
+       d: () => PC,
+       f: () => aC
```

#### 2. `bundles/bloxd.io/chunks/js/235.js` (Changed code · before: `L17-L528` → after: `L10-L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-33711df323eefbe95b4189ae89adb9e0cb2f219a9fbc2c7eead43839b383d22fR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-33711df323eefbe95b4189ae89adb9e0cb2f219a9fbc2c7eead43839b383d22f) · [After (L10-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/235.js#L10-L105) · [Before (L17-L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/235.js#L17-L528)

```diff
-     const fX = 8,
-       aX = [256, 256, 256, 256, 256, 256, 114],
-       nX = [CX(35616), CX(35625), CX(35632), CX(35635), CX(35643), CX(35647), CX(35655)],
-       AX = CX(35660),
-       oX = {
-         "alloy_kiln_top[rot[1": CX(35668),
-         "alloy_kiln_top[rot[2": CX(35673),
-         "alloy_kiln_top[rot[3": CX(35682),
-         "alloy_kiln_top[rot[4": CX(35688),
-         "auto_bench_top[rot[1": CX(35692),
-         "auto_bench_top[rot[2": CX(35696),
-         "auto_bench_top[rot[3": CX(35700),
-         "auto_bench_top[rot[4": CX(35702),
-         "belt_tunnel_exit_top[rot[1": CX(35706),
-         "belt_tunnel_exit_top[rot[2": CX(35709),
-         "belt_tunnel_exit_top[rot[3": CX(35716),
- ... (496 more removed lines; see GitHub link above)
+     let oC = "/";
+ 
+     function aC(CC) {
+       oC = CC
+     }
+ 
+     function PC() {
+       return oC
+     }
+     let AC = !1;
+     async function KC(CC, DC) {
+       if (!AC) {
+         AC = !0;
+         try {
+           const [{
+             reloadBloxd: oC
+ ... (80 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/235.js` (Changed code · before: `L530-L10909` → after: `L107-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-33711df323eefbe95b4189ae89adb9e0cb2f219a9fbc2c7eead43839b383d22fR107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-33711df323eefbe95b4189ae89adb9e0cb2f219a9fbc2c7eead43839b383d22f) · [After (L107-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/235.js#L107-L163) · [Before (L530-L10909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/235.js#L530-L10909)

```diff
-         Unloaded: [
-           [244, 0, 255],
-           [0, 0, 0]
-         ],
-         Dirt: [
-           [133, 98, 77],
-           [139, 102, 80],
-           [127, 92, 74]
-         ],
-         "Messy Dirt": [
-           [123, 87, 59],
-           [129, 90, 62],
-           [118, 81, 57]
-         ],
-         "Grass Block": [
-           [93, 141, 53],
- ... (10364 more removed lines; see GitHub link above)
+         conn: CC,
+         reason: DC
+       }
+     }
+ 
+     function PC(CC) {
+       var DC;
+       const lC = (null === (DC = oC) || void 0 === DC ? void 0 : DC.conn) === CC ? oC.reason : null;
+       return oC = null, lC
+     }
+   },
+   38135: (CC, DC, lC) => {
+     lC.d(DC, {
+       e: () => bC,
+       i: () => LC,
+       j: () => KC,
+ ... (41 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/236.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/236.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0)

#### 1. `bundles/bloxd.io/chunks/js/236.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/236.js#L4-L7) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/236.js#L4-L6)

```diff
-   37535: (XX, RX, CX) => {
-     CX.r(RX), CX.d(RX, {
-       WasmTextureWorker: () => QX
+   35984: (CC, DC, lC) => {
+     lC.d(DC, {
+       c: () => aC,
+       d: () => PC
```

#### 2. `bundles/bloxd.io/chunks/js/236.js` (Changed code · before: `L8-L11` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0) · [After (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/236.js#L9) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/236.js#L8-L11)

```diff
-     var fX = CX(671),
-       aX = CX(4426),
-       nX = CX(37540),
-       AX = CX.n(nX);
+     var oC = lC(4711);
```

#### 3. `bundles/bloxd.io/chunks/js/236.js` (Changed code · before: `L14-L28` → after: `L12-L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0) · [After (L12-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/236.js#L12-L117) · [Before (L14-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/236.js#L14-L28)

```diff
-       return AX()('(()=>{var XX={d:(RX,CX)=>{for(var fX in CX)XX.o(CX,fX)&&!XX.o(RX,fX)&&Object.defineProperty(RX,fX,{enumerable:!0,get:CX[fX]})},o:(XX,RX)=>Object.prototype.hasOwnProperty.call(XX,RX),r:XX=>{"undefined"!==typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(X … [truncated]
-     }
-     var iX = CX(37543),
-       LX = CX(4444),
-       cX = CX(4463),
-       dX = CX(4457),
-       hX = CX(4429);
- 
-     function PX(XX) {
-       return "" === XX ? [] : XX.split("\0")
-     }
- 
-     function GX(XX) {
-       if ("" !== XX)
-         for (const RX of XX.split("\n")) console.error(RX)
+       if ("undefined" === typeof BroadcastChannel) return null;
+       const CC = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
+       try {
+         const DC = new BroadcastChannel(oC.n);
+         DC.postMessage({
+           stored: CC
+         }), DC.close()
+       } catch {
+         return null
+       }
+       return CC
+     }
+ 
+     function PC(CC) {
+       const DC = "object" === typeof CC && null !== CC ? CC.stored : null;
+       return "string" === typeof DC ? DC : null
+ ... (90 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/236.js` (Changed code · before: `L32-L42` → after: `L121-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0R121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0) · [After (L121-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/236.js#L121-L132) · [Before (L32-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/236.js#L32-L42)

```diff
-       return async function(XX, RX) {
-         const CX = Object.keys(XX),
-           fX = [],
-           aX = new Map,
-           nX = new Uint32Array(CX.length);
-         for (const [AX, oX] of CX.entries()) {
-           const {
-             url: RX
-           } = XX[oX];
-           aX.has(RX) || (aX.set(RX, fX.length), fX.push(RX)), nX[AX] = aX.get(RX)
-         }
+       if (null === CC || "player" === DC || !QC(CC)) return CC;
+       const lC = {
+         ...CC
+       };
+       return CC.textureOverrides && (lC.textureOverrides = iC(CC.textureOverrides, PC, "texture")), CC.modelOverrides && (lC.modelOverrides = iC(CC.modelOverrides, PC, "model")), CC.skyBoxes && (lC.skyBoxes = iC(CC.skyBoxes, AC, "sky")), CC.customCss && (lC.customCss = function(C … [truncated]
+         const DC = CC => iC(CC, (CC => "string" === typeof CC && !kC(CC)), "CSS"),
+           {
+             fontFaces: lC,
+             classStyles: oC
+           } = yC(CC) ? CC : {},
+           aC = {};
+         for (const [PC, AC] of Object.entries(yC(oC) ? oC : {})) aC[PC] = DC(AC);
```

#### 5. `bundles/bloxd.io/chunks/js/236.js` (Changed code · before: `L44-L86` → after: `L134-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0) · [After (L134-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/236.js#L134-L182) · [Before (L44-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/236.js#L44-L86)

```diff
-           sources: await RX(fX),
-           names: CX.join("\0"),
-           sourceOfName: nX
-         }
-       }(XX, (async XX => {
-         const CX = await async function(XX, RX) {
-           const CX = new AbortController,
-             fX = () => {
-               CX.abort()
-             };
-           RX.addEventListener("abort", fX);
-           try {
-             const RX = await Promise.all(XX.map((async XX => {
-               try {
-                 const RX = await fetch(XX, {
-                   signal: CX.signal
- ... (27 more removed lines; see GitHub link above)
+           fontFaces: (Array.isArray(lC) ? lC : []).map(DC),
+           classStyles: aC
+         }
+       }(CC.customCss)), lC
+     }
+ 
+     function yC(CC) {
+       return "object" === typeof CC && null !== CC && !Array.isArray(CC)
+     }
+ 
+     function iC(CC, DC, lC) {
+       const oC = Object.entries(yC(CC) ? CC : {}),
+         aC = oC.filter((CC => {
+           let [, lC] = CC;
+           return !DC(lC)
+         }));
+ ... (33 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/236.js` (Changed code · before: `L89-L97` → after: `L185-L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0R185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0) · [After (L185-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/236.js#L185-L237) · [Before (L89-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/236.js#L89-L97)

```diff
-         this.worker = XX, this.failure = void 0, this.abandonStep = null, XX.addEventListener("error", (XX => {
-           XX.preventDefault(), this.failure ??= bX(XX)
-         }))
-       }
-       static async generateRequired(XX, RX, CX, nX) {
-         let AX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : cX.b,
-           LX = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
-         const hX = (0, iX.m)();
-         if (null !== hX) throw eX(new cX.l(cX.i.Load, hX), !1);
+         this.host = CC, this.ready = void 0, this.state = kC, this.playerPack = null, this.onGamePack = !1, this.confirmGamePack = null, this.skippedKey = null, this.ownAnnouncements = new Set, this.listeners = new Map, this.ownListeners = new Set, this.changes = 0, this.picks =  … [truncated]
+       }
+       readyWithin(CC) {
+         return Promise.race([this.ready, new Promise((DC => {
+           setTimeout(DC, CC)
+         }))])
+       }
+       current() {
+         return this.state
+       }
+       playerState() {
+         return {
+           pack: this.playerPack,
+           gameSource: null
+         }
+       }
+ ... (37 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/236.js` (Changed code · before: `L99` → after: `L239-L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0R239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0) · [After (L239-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/236.js#L239-L252) · [Before (L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/236.js#L99)

```diff
-         const bX = new AbortController;
+         const hC = function(CC) {
+           let DC;
+           const lC = new Promise(((lC, oC) => {
+             DC = setTimeout((() => {
+               oC(new Error(`no answer in ${CC} ms`))
+             }), CC)
+           }));
+           return lC.catch((() => {})), {
+             passed: lC,
+             clear: () => {
+               clearTimeout(DC)
+             }
+           }
+         }(2e4);
```

#### 8. `bundles/bloxd.io/chunks/js/236.js` (Changed code · before: `L101-L205` → after: `L254-L291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0R254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0) · [After (L254-L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/236.js#L254-L291) · [Before (L101-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/236.js#L101-L205)

```diff
-           PX = new QX(function() {
-             try {
-               return new oX
-             } catch (XX) {
-               throw new cX.l(cX.i.Load, `the texture worker failed to start: ${(0,dX.d)(XX)}`)
-             }
-           }());
-           const hX = (0, iX.c)().catch((XX => {
-               throw new cX.l(cX.i.Load, function(XX) {
-                 return `the texture module didn't load (${(0,dX.d)(XX)})`
-               }(XX))
-             })),
-             eX = (async () => {
-               const nX = function(XX, RX, CX) {
-                 const fX = [],
-                   aX = new Map,
- ... (89 more removed lines; see GitHub link above)
+           const CC = await Promise.race([DC.packKey(LC), hC.passed]);
+           if (null !== CC && this.onGamePack && this.state.gameSource === CC) return void KC();
+           if (null !== CC && CC === this.skippedKey) return void(this.uQ || this.picks !== PC || this.usePlayerPack());
+           cC = null === CC ? null : await Promise.race([rC(LC, CC, DC), hC.passed])
+         } catch (QC) {
+           const CC = !this.uQ && this.picks === PC && this.holdsOtherGamePack(LC);
+           return this.host.warn(`the texture pack of ${LC} didn't load: ${CC?"the player's own shows":"the pack in play stays"}`, QC), CC && this.usePlayerPack(), void KC()
+         } finally {
+           hC.clear()
+         }
+         if (AC()) return void KC();
+         null !== cC && (0, vC.i)(cC.pack) && (this.host.warn(`the texture pack of ${LC} names files on other sites: the player's own shows`, null), cC = null);
+         const kC = null === cC || await this.confirmed(cC.pack, LC) ? null : cC.key;
+         AC() ? KC() : (null !== kC && (this.skippedKey = kC, cC = null), null === cC ? this.usePlayerPack() : (this.onGamePack = !0, this.change({
+           pack: cC.pack,
+           gameSource: cC.key
+ ... (22 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/236.js` (Changed code · before: `L208-L233` → after: `L294-L328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0R294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0) · [After (L294-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/236.js#L294-L328) · [Before (L208-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/236.js#L208-L233)

```diff
-           XX = await this.request({
-             type: "optional"
-           }, [])
-         } catch (RX) {
-           throw eX(RX, !0)
-         } finally {
-           this.terminate()
-         }
-         return GX(XX.warnings),
-           function(XX) {
-             let {
-               blocks: RX,
-               counts: CX,
-               values: fX
-             } = XX;
-             const aX = {};
- ... (10 more removed lines; see GitHub link above)
+           lC = await this.host.store.getItem(AC.c, !0)
+         } catch (aC) {
+           return void this.host.warn("the stored texture pack didn't read again: the pack in play stays", aC)
+         }
+         if (this.uQ || this.ownChanges !== DC) return;
+         const oC = iC(lC);
+         (0, hC.e)(oC, this.playerPack) || (this.ownChanges++, this.setOwn(oC), this.onGamePack || this.change({
+           pack: oC,
+           gameSource: null
+         }, !1))
+       }
+       joinedWithout() {
+         this.picks++
+       }
+       dispose() {
+         this.uQ = !0, this.listeners.clear()
+ ... (19 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/236.js` (Changed code · before: `L235-L268` → after: `L330-L394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0R330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0) · [After (L330-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/236.js#L330-L394) · [Before (L235-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/236.js#L235-L268)

```diff
-         this.worker.terminate(), null === (XX = this.abandonStep) || void 0 === XX || XX.call(this)
-       }
-       request(XX, RX, CX) {
-         return new Promise(((fX, aX) => {
-           if (void 0 !== this.failure) return void aX(this.failure);
-           let nX = cX.p.None,
-             AX = 0,
-             oX = null;
-           const iX = () => {
-             var XX;
-             null === (XX = oX) || void 0 === XX || XX.stop(), this.abandonStep = null, this.worker.onmessage = null, this.worker.onerror = null, this.worker.onmessageerror = null
-           };
-           this.abandonStep = () => {
-             iX(), aX(new Error("the texture worker was terminated"))
-           }, this.worker.onmessage = RX => {
-             let {
- ... (18 more removed lines; see GitHub link above)
+         null === CC || this.uQ || this.changes > 0 || this.picks > 0 || ((0, vC.i)(CC.pack) ? this.host.warn("the custom game's texture pack names files on other sites: the player's own shows", null) : (this.onGamePack = !0, this.state = {
+           pack: CC.pack,
+           gameSource: null !== (DC = CC.source) && void 0 !== DC ? DC : ""
+         }))
+       }
+       takeStoredOwn(CC) {
+         if (this.playerPicked || this.uQ) return;
+         if (this.ownChanges++, this.setOwn(iC(CC)), this.onGamePack) return;
+         const DC = {
+           pack: this.playerPack,
+           gameSource: null
+         };
+         0 === this.changes ? this.state = DC : this.change(DC, !1)
+       }
+       async update() {
+         const CC = this.playerPack,
+ ... (49 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/236.js` (Changed code · before: `L270-L274` → after: `L396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0R396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0) · [After (L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/236.js#L396) · [Before (L270-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/236.js#L270-L274)

```diff
-             this.worker.postMessage(XX, RX), oX = (0, cX.t)((() => {
-               iX();
-               const RX = new cX.l("required" === XX.type ? `${cX.i.Stalled}${nX}` : cX.i.Optional, TX("the texture worker stopped responding", AX));
-               aX(RX)
-             }))
+             CC(this.state)
```

#### 12. `bundles/bloxd.io/chunks/js/236.js` (Changed code · before: `L276` → after: `L398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0R398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0) · [After (L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/236.js#L398) · [Before (L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/236.js#L276)

```diff
-             iX(), aX(LX)
+             this.host.warn("a texture pack listener threw", DC)
```

#### 13. `bundles/bloxd.io/chunks/js/236.js` (Changed code · before: `L278-L325` → after: `L400-L442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0R400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0) · [After (L400-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/236.js#L400-L442) · [Before (L278-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/236.js#L278-L325)

```diff
-         }))
-       }
-     }
- 
-     function TX(XX, RX) {
-       return RX > 0 ? `${XX}, its module's memory ${Math.round(RX/2**20)} MiB` : XX
-     }
-   },
-   37558: (XX, RX, CX) => {
-     CX.d(RX, {
-       d: () => fX,
-       h: () => aX,
-       l: () => nX,
-       m: () => AX
-     });
-     const fX = 1024,
- ... (32 more removed lines; see GitHub link above)
+         }
+       }
+     }
+     async function rC(CC, DC, lC) {
+       const oC = (0, LC.c)(await lC.fetchPack(DC));
+       if (null !== oC) return {
+         pack: oC,
+         key: DC
+       };
+       const aC = await lC.packKey(CC);
+       if (null === aC) return null;
+       const PC = (0, LC.c)(await lC.fetchPack(aC));
+       if (null === PC) throw new Error(`no texture pack at ${aC}`);
+       return {
+         pack: PC,
+         key: aC
+ ... (27 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/237.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/237.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3)

#### 1. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L5-L12` → after: `L4-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L4-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/237.js#L4-L18) · [Before (L5-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/237.js#L5-L12)

```diff
-   41419: (XX, RX, CX) => {
-     function fX() {
-       return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
-     }
- 
-     function aX(XX) {
-       return XX instanceof Uint8Array && (!fX() || !Buffer.isBuffer(XX))
-     }
+   35992: (CC, DC, lC) => {
+     lC.r(DC), lC.d(DC, {
+       packDisplayName: () => rC,
+       packModelMessage: () => yC,
+       packModelSummary: () => XC,
+       refusedPackModels: () => iC
+     });
+     var oC = lC(35997),
+       aC = lC(36004);
+     const PC = "DRACO",
+       AC = 0,
+       KC = 1,
+       LC = 0,
+       vC = 1,
+       bC = 32768;
```

#### 2. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L15-L35` → after: `L21-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L21-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/237.js#L21-L93) · [Before (L15-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/237.js#L15-L35)

```diff
-       return XX instanceof ArrayBuffer
-     }
- 
-     function AX(XX) {
-       return !!fX() && Buffer.isBuffer(XX)
-     }
-     var oX = CX(41421).e,
-       iX = CX(41426).b,
-       LX = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
-     RX.c = function(XX) {
-       if (!aX(XX) && !nX(XX) && !AX(XX)) throw new TypeError(LX);
-       var RX = !1,
-         CX = !1;
-       aX(XX) ? RX = !0 : nX(XX) && (CX = !0, XX = new Uint8Array(XX));
-       var fX, oX, cX, dX = new iX(XX),
-         hX = dX.maxCompressedLength();
- ... (5 more removed lines; see GitHub link above)
+       const DC = new DataView(CC.buffer, CC.byteOffset, CC.byteLength);
+       let lC = 0;
+       const oC = () => {
+           if (lC >= CC.byteLength) throw new RangeError("past the stream");
+           return CC[lC++]
+         },
+         aC = () => {
+           if (lC + 4 > CC.byteLength) throw new RangeError("past the stream");
+           const oC = DC.getUint32(lC, !0);
+           return lC += 4, oC
+         },
+         cC = () => {
+           let CC = 0;
+           for (let DC = 0; DC < 35; DC += 7) {
+             const lC = oC();
+             if (CC += (127 & lC) * 2 ** DC, 0 === (128 & lC)) return CC
+ ... (57 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L52-L106` → after: `L98-L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L98-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/237.js#L98-L121) · [Before (L52-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/237.js#L52-L106)

```diff
-       return XX[RX] === XX[CX] && XX[RX + 1] === XX[CX + 1] && XX[RX + 2] === XX[CX + 2] && XX[RX + 3] === XX[CX + 3]
-     }
- 
-     function AX(XX, RX, CX, fX, aX) {
-       return CX <= 60 ? (fX[aX] = CX - 1 << 2, aX += 1) : CX < 256 ? (fX[aX] = 240, fX[aX + 1] = CX - 1, aX += 2) : (fX[aX] = 244, fX[aX + 1] = CX - 1 & 255, fX[aX + 2] = CX - 1 >>> 8, aX += 3),
-         function(XX, RX, CX, fX, aX) {
-           var nX;
-           for (nX = 0; nX < aX; nX++) CX[fX + nX] = XX[RX + nX]
-         }(XX, RX, fX, aX, CX), aX + CX
-     }
- 
-     function oX(XX, RX, CX, fX) {
-       return fX < 12 && CX < 2048 ? (XX[RX] = 1 + (fX - 4 << 2) + (CX >>> 8 << 5), XX[RX + 1] = 255 & CX, RX + 2) : (XX[RX] = 2 + (fX - 1 << 2), XX[RX + 1] = 255 & CX, XX[RX + 2] = CX >>> 8, RX + 3)
-     }
- 
-     function iX(XX, RX, CX, fX) {
- ... (39 more removed lines; see GitHub link above)
+       var oC, aC;
+       if (null === (oC = null === (aC = CC.extensionsUsed) || void 0 === aC ? void 0 : aC.includes("KHR_draco_mesh_compression")) || void 0 === oC || !oC) return null;
+       for (const rC of null !== (PC = CC.meshes) && void 0 !== PC ? PC : []) {
+         var PC;
+         for (const oC of rC.primitives) {
+           var AC, KC, LC, vC, bC, hC;
+           const aC = null === (AC = oC.extensions) || void 0 === AC ? void 0 : AC.KHR_draco_mesh_compression;
+           if ("object" !== typeof aC || null === aC) continue;
+           const PC = null === (KC = CC.bufferViews) || void 0 === KC ? void 0 : KC[aC.bufferView];
+           if (null === DC || void 0 === PC) return kC;
+           const rC = null !== (LC = PC.byteOffset) && void 0 !== LC ? LC : 0,
+             yC = cC(DC.subarray(rC, rC + PC.byteLength));
+           if (null === yC && !lC) continue;
+           const iC = null !== (vC = CC.accessors) && void 0 !== vC ? vC : [],
+             XC = null === (bC = iC[oC.attributes.POSITION]) || void 0 === bC ? void 0 : bC.count,
+             RC = void 0 === oC.indices ? 0 : null === (hC = iC[oC.indices]) || void 0 === hC ? void 0 : hC.count;
+ ... (8 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L133` → after: `L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/237.js#L125) · [Before (L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/237.js#L133)

```diff
-       for (nX = 0; nX < aX; nX++) CX[fX + nX] = XX[RX + nX]
+       return null !== (DC = CC.name) && void 0 !== DC ? DC : CC.fromFolderName || CC.id
```

#### 5. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L136-L138` → after: `L128-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L128-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/237.js#L128-L129) · [Before (L136-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/237.js#L136-L138)

```diff
-     function aX(XX, RX, CX, fX) {
-       var aX;
-       for (aX = 0; aX < fX; aX++) XX[RX + aX] = XX[RX - CX + aX]
+     function yC(CC, DC, lC) {
+       return `Texture pack "${CC}": model "${DC}" was not loaded because it ${lC}. The default model is used instead.`
```

#### 6. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L141-L1624` → after: `L132-L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L132-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/237.js#L132-L137) · [Before (L141-L1624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/237.js#L141-L1624)

```diff
-     function nX(XX) {
-       this.array = XX, this.pos = 0
-     }
-     nX.prototype.readUncompressedLength = function() {
-       for (var XX, RX, CX = 0, fX = 0; fX < 32 && this.pos < this.array.length;) {
-         if (XX = this.array[this.pos], this.pos += 1, (RX = 127 & XX) << fX >>> fX !== RX) return -1;
-         if (CX |= RX << fX, XX < 128) return CX;
-         fX += 7
-       }
-       return -1
-     }, nX.prototype.uncompressToBuffer = function(XX) {
-       for (var RX, nX, AX, oX, iX = this.array, LX = iX.length, cX = this.pos, dX = 0; cX < iX.length;)
-         if (RX = iX[cX], cX += 1, 0 === (3 & RX)) {
-           if ((nX = 1 + (RX >>> 2)) > 60) {
-             if (cX + 3 >= LX) return !1;
-             AX = nX - 60, nX = 1 + ((nX = iX[cX] + (iX[cX + 1] << 8) + (iX[cX + 2] << 16) + (iX[cX + 3] << 24)) & CX[AX]), cX += AX
- ... (1468 more removed lines; see GitHub link above)
+     function iC(CC, DC, lC) {
+       let {
+         strictDraco: PC = !1
+       } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
+       const AC = {};
+       for (const [KC, LC] of Object.entries(DC)) {
```

#### 7. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L1626-L2336` → after: `L139-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L139-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/237.js#L139-L146) · [Before (L1626-L2336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/237.js#L1626-L2336)

```diff
-         GX = aX < 3 ? AX[aX] / 1e3 : oX[iX] / 1e3;
-         return {
-           dataRate: Math.round((fX + 1) * GX / (16 * PX)),
-           substreams: [{
-             fscod: aX,
-             fscod2: iX,
-             bsid: hX,
-             bsmod: 0,
-             acmod: LX,
-             lfeon: dX,
-             numDepSub: 0,
-             chanLoc: 0
-           }]
-         }
-       },
-       fR = [0, 8e3, 16e3, 32e3, 0, 0, 11025, 22050, 44100, 0, 0, 12e3, 24e3, 48e3, 96e3, 192e3],
- ... (695 more removed lines; see GitHub link above)
+         if (LC.startsWith("data:")) try {
+           const CC = new Uint8Array((0, aC.q)(LC));
+           if (DC = (0, oC.d)(CC), null === DC) {
+             const {
+               json: lC,
+               bin: oC
+             } = (0, aC.w)(CC);
+             DC = hC(lC, oC, PC)
```

#### 8. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L2338-L2681` → after: `L148-L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L148-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/237.js#L148-L151) · [Before (L2338-L2681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/237.js#L2338-L2681)

```diff
-           const RX = LX.profile,
-             CX = LX.level.toString().padStart(2, "0"),
-             AX = LX.tier ? "H" : "M",
-             oX = LX.bitDepth.toString().padStart(2, "0"),
-             iX = LX.monochrome ? "1" : "0",
-             cX = 100 * LX.chromaSubsamplingX + 10 * LX.chromaSubsamplingY + 1 * (LX.chromaSubsamplingX && LX.chromaSubsamplingY ? LX.chromaSamplePosition : 0);
-           let dX, PX, GX, eX;
-           (0, fX.r)(LX) ? (dX = LX.colourPrimaries, PX = LX.transferCharacteristics, GX = LX.matrixCoefficients, eX = LX.videoFullRangeFlag) : (dX = nX?.primaries ? aX.e[nX.primaries] : 1, PX = nX?.transfer ? aX.x[nX.transfer] : 1, GX = nX?.matrix ? aX.p[nX.matrix] : 1, eX = nX?. … [truncated]
-           let bX = `av01.${RX}.${CX}${AX}.${oX}`;
-           return bX += `.${iX}.${cX.toString().padStart(3,"0")}`, bX += `.${dX.toString().padStart(2,"0")}`, bX += `.${PX.toString().padStart(2,"0")}`, bX += `.${GX.toString().padStart(2,"0")}`, bX += `.${eX}`, bX.endsWith(NX) && (bX = bX.slice(0, -17)), bX
-         }
-         if ("prores" === RX) return cX ?? "apch";
-         throw null !== RX && (0, aX.J)(RX), new TypeError(`Unhandled codec '${RX}'.`)
-       },
-       zX = (XX, RX, CX) => {
-         if ("aac" === XX) return RX >= 2 && CX <= 24e3 ? "mp4a.40.29" : CX <= 24e3 ? "mp4a.40.5" : "mp4a.40.2";
- ... (328 more removed lines; see GitHub link above)
+         } catch {
+           DC = "is not a binary glTF 2.0 file"
+         } else DC = "loads data from outside the file";
+         DC && (AC[KC] = DC, lC && console.warn(yC(CC, KC, DC)))
```

#### 9. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L2684-L8303` → after: `L155-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L155-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/237.js#L155-L161) · [Before (L2684-L8303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/237.js#L2684-L8303)

```diff
-     const PX = {
-         "very-low": 0,
-         low: .25,
-         medium: .5,
-         high: .75,
-         "very-high": 1
-       },
-       GX = {
-         avc: {
-           min: 0,
-           max: 51,
-           worst: 41,
-           best: 16
-         },
-         hevc: {
-           min: 0,
- ... (5604 more removed lines; see GitHub link above)
+ 
+     function XC(CC, DC) {
+       const lC = Object.keys(DC);
+       if (0 === lC.length) return null;
+       if (1 === lC.length) return yC(CC, lC[0], DC[lC[0]]);
+       const oC = lC.map((CC => `"${CC}" ${DC[CC]}`)).join("; ");
+       return `Texture pack "${CC}": ${lC.length} models were not loaded (${oC}). The default models are used instead.`
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/238.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/238.js` (35 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf)

#### 1. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L4-L7` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/238.js#L4-L8) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/238.js#L4-L7)

```diff
-   53896: (XX, RX, CX) => {
-     CX.r(RX), CX.d(RX, {
-       loadGlbAsset: () => JR,
-       loadGlbTree: () => ZR
+   35997: (CC, DC, lC) => {
+     lC.d(DC, {
+       d: () => TC,
+       f: () => UC,
+       i: () => ZC
```

#### 2. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L9-L15` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/238.js#L10) · [Before (L9-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/238.js#L9-L15)

```diff
-     var fX = CX(39424),
-       aX = CX(148),
-       nX = CX(1293);
- 
-     function AX(XX) {
-       return (0, aX.isDiscordClient)() ? `https://${nX.e.discordDomain}/${XX.href}` : XX.href
-     }
+     var oC = lC(36004);
```

#### 3. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L17-L52` → after: `L12-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L12-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/238.js#L12-L56) · [Before (L17-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/238.js#L17-L52)

```diff
-       scriptUrl: AX(new CX.U(CX(53900))),
-       wasmBinaryUrl: AX(new CX.U(CX(53909)))
-     };
-     var iX = CX(2480),
-       LX = CX(37540),
-       cX = CX.n(LX);
- 
-     function dX() {
-       return cX()('(()=>{class XX extends Error{}function RX(RX,CX){const fX=RX._malloc(CX);if(0===fX)throw new XX(`Draco: the decoder\'s heap refused ${CX} bytes`);return fX}function CX(CX,fX,aX,nX){let AX=null,oX=null,iX=null;try{AX=new CX.Decoder,oX=new CX.DecoderBuffer,oX.Ini … [truncated]
-     }
-     var hX = CX(104),
-       PX = CX(5063),
-       GX = CX(355);
-     const NX = 2;
-     const eX = 1e3;
-     let bX = null,
- ... (20 more removed lines; see GitHub link above)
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
+       PC = {
+         items: 1024,
+         perFile: 1024,
+         surfaces: 256,
+         few: 64,
+ ... (29 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L54-L73` → after: `L58-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L58-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/238.js#L58-L67) · [Before (L54-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/238.js#L54-L73)

```diff
-         return new Promise(((RX, fX) => {
-           const aX = new dX;
-           aX.onerror = XX => {
-             aX.onmessage = null, aX.onerror = null, aX.terminate(), fX(new Error("Draco: the decode worker failed to start" + (XX.message ? `: ${XX.message}` : " (its script did not load)")))
-           }, aX.onmessage = XX => {
-             let {
-               data: CX
-             } = XX;
-             aX.onmessage = null, aX.onerror = null, "initDone" === CX.id ? RX(aX) : (aX.terminate(), fX(new Error(`Draco: ${"initError"===CX.id?CX.message:"the worker did not start"}`)))
-           };
-           const nX = CX.slice().buffer,
-             AX = {
-               id: "init",
-               url: XX,
-               wasmBinary: nX
-             };
- ... (4 more removed lines; see GitHub link above)
+         return DC
+       }))),
+       QC = {
+         1: "line",
+         2: "line loop",
+         3: "line strip",
+         5: "triangle strip",
+         6: "triangle fan"
+       },
+       rC = 5126;
```

#### 5. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L76-L136` → after: `L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/238.js#L70) · [Before (L76-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/238.js#L76-L136)

```diff
-       const RX = TX.indexOf(XX); - 1 !== RX && TX.splice(RX, 1);
-       const CX = uX.shift();
-       CX && pX(CX)
-     }
- 
-     function JX(XX, RX) {
-       XX.busy = !0, XX.releaseTimer && (clearTimeout(XX.releaseTimer), XX.releaseTimer = null);
-       XX.worker.then((CX => {
-         const fX = jX++;
-         CX.onmessage = aX => {
-           let {
-             data: nX
-           } = aX;
-           if (("decoded" === nX.id || "decodeError" === nX.id) && nX.seq === fX) {
-             if (CX.onmessage = null, CX.onerror = null, "decoded" === nX.id) return SX.decodes++, RX.resolve({
-               indices: nX.indices,
- ... (45 more removed lines; see GitHub link above)
+       return CC.toLocaleString("en-US")
```

#### 6. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L140-L339` → after: `L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/238.js#L74) · [Before (L140-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/238.js#L140-L339)

```diff
-       return new Promise(((fX, aX) => {
-         pX({
-           data: new Int8Array(XX.buffer, XX.byteOffset, XX.byteLength).slice(),
-           attributeIds: RX,
-           expected: CX,
-           resolve: fX,
-           reject: aX
-         })
-       }))
-     }
-     var VX = CX(38851),
-       MX = CX(38864),
-       UX = CX(35610),
-       FX = CX(35603);
-     const xX = {
-       index: -1,
- ... (184 more removed lines; see GitHub link above)
+       return CC > DC ? `has ${yC(CC)} ${lC} (the limit is ${yC(DC)})` : null
```

#### 7. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L366-L368` → after: `L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/238.js#L78) · [Before (L366-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/238.js#L366-L368)

```diff
-       var CX;
-       const fX = null !== (CX = mX.get(XX)) && void 0 !== CX ? CX : RX(XX);
-       return mX.set(XX, fX), fX
+       return Number.isInteger(CC) && CC >= 0 && CC < (null !== DC && void 0 !== DC ? DC : 0)
```

#### 8. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L372-L376` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/238.js#L82) · [Before (L372-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/238.js#L372-L376)

```diff
-       const RX = XX.bufferView,
-         CX = 5125 === XX.componentType ? Uint32Array : Uint16Array,
-         fX = RX.bytes.buffer,
-         aX = RX.bytes.byteOffset + (XX.byteOffset || 0);
-       return aX % CX.BYTES_PER_ELEMENT !== 0 ? new CX(fX.slice(aX, aX + XX.count * CX.BYTES_PER_ELEMENT), 0) : new CX(fX, aX, XX.count)
+       return Number.isInteger(CC) && CC >= 0
```

#### 9. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L380-L388` → after: `L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/238.js#L86) · [Before (L380-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/238.js#L380-L388)

```diff
-       if (XX.min && XX.max) return [new Float64Array(XX.min), new Float64Array(XX.max)];
-       const CX = RX.find((XX => {
-           let {
-             kind: RX
-           } = XX;
-           return "position" === RX
-         })),
-         fX = CX ? (0, MX.f)(CX, XX.count) : new Float32Array(0);
-       return (0, MX.q)(fX.length / 3, ((XX, RX) => fX[3 * XX + RX]))
+       return void 0 !== CC && (!Array.isArray(CC) || CC.length > DC)
```

#### 10. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L432-L456` → after: `L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/238.js#L90) · [Before (L432-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/238.js#L432-L456)

```diff
-       const CX = RX.attributes.map((XX => {
-         let {
-           kind: RX,
-           data: CX,
-           size: fX,
-           byteOffset: aX,
-           byteStride: nX,
-           normalized: AX
-         } = XX;
-         return {
-           kind: RX,
-           data: CX,
-           offset: aX,
-           stride: nX,
-           components: fX,
-           glType: 5120 + YX.indexOf(CX.constructor),
- ... (9 more removed lines; see GitHub link above)
+       return "object" === typeof CC && null !== CC && Object.keys(CC).length > DC
```

#### 11. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L460-L461` → after: `L94-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L94-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/238.js#L94-L95) · [Before (L460-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/238.js#L460-L461)

```diff
-       const RX = XX.lastIndexOf("/");
-       return RX < 0 ? "" : XX.substring(0, RX + 1)
+       var DC;
+       return `${CC.normalized?"normalized ":""}${null!==(DC=oC.d[CC.componentType])&&void 0!==DC?DC:CC.componentType} ${CC.type}`
```

#### 12. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L465-L484` → after: `L99-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L99-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/238.js#L99-L101) · [Before (L465-L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/238.js#L465-L484)

```diff
-       return XX.name || `node${XX.index}`
-     }
-     const sX = {
-         rotation: [0, 1, 0, 0],
-         scale: [1, 1, -1]
-       },
-       OX = {
-         9728: 12,
-         9729: 2,
-         9984: 9,
-         9985: 11,
-         9986: 10
-       },
-       gX = {
-         9728: 1,
-         9729: 7,
- ... (4 more removed lines; see GitHub link above)
+       const DC = DC => {
+         var lC;
+         return null !== (lC = CC[DC]) && void 0 !== lC ? lC : -1
```

#### 13. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L486-L490` → after: `L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/238.js#L103) · [Before (L486-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/238.js#L486-L490)

```diff
- 
-     function EX(XX) {
-       var RX, CX, fX, aX;
-       const nX = null !== (RX = XX.minFilter) && void 0 !== RX ? RX : 9987;
-       return 9729 === (null !== (CX = XX.magFilter) && void 0 !== CX ? CX : 9729) ? null !== (fX = OX[nX]) && void 0 !== fX ? fX : 3 : null !== (aX = gX[nX]) && void 0 !== aX ? aX : 4
+       return 255 === DC(0) && 216 === DC(1) ? "JPEG" : 82 === DC(0) && 73 === DC(1) && 87 === DC(8) && 69 === DC(9) ? "WebP" : 171 === DC(0) && 75 === DC(1) && 84 === DC(2) && 88 === DC(3) ? "KTX2" : "non-PNG"
```

#### 14. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L498-L499` → after: `L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/238.js#L107) · [Before (L498-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/238.js#L498-L499)

```diff
-       var RX;
-       return null !== (RX = tX[null !== XX && void 0 !== XX ? XX : 10497]) && void 0 !== RX ? RX : 1
+       return CC.length >= 24 && [137, 80, 78, 71, 13, 10, 26, 10].every(((DC, lC) => CC[lC] === DC)) && 73 === CC[12] && 72 === CC[13] && 68 === CC[14] && 82 === CC[15]
```

#### 15. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L503-L695` → after: `L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/238.js#L111) · [Before (L503-L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/238.js#L503-L695)

```diff
-       return 9728 === XX.minFilter || 9729 === XX.minFilter
-     }
- 
-     function RR(XX) {
-       var RX, CX, fX;
-       const aX = Float64Array.from(null !== (RX = XX.scale) && void 0 !== RX ? RX : [1, 1, 1]);
-       return XX.hasCamera && (aX[0] = -1), {
-         translation: Float64Array.from(null !== (CX = XX.translation) && void 0 !== CX ? CX : [0, 0, 0]),
-         rotation: Float64Array.from(null !== (fX = XX.rotation) && void 0 !== fX ? fX : [0, 0, 0, 1]),
-         scale: aX
-       }
-     }
- 
-     function CR(XX, RX) {
-       let {
-         translation: CX,
- ... (177 more removed lines; see GitHub link above)
+       return /^[aeiou]/i.test(CC) ? `an ${CC}` : `a ${CC}`
```

#### 16. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L702-L707` → after: `L115-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L115-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/238.js#L115-L116) · [Before (L702-L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/238.js#L702-L707)

```diff
-       if (null === XX || void 0 === XX || !XX.min || !XX.max) return null;
-       const [RX, CX, fX] = XX.min, [aX, nX, AX] = XX.max, {
-         BoundingInfo: oX,
-         tG: iX
-       } = (0, nR.c)();
-       return new oX(new iX(RX, CX, fX), new iX(aX, nX, AX))
+       const DC = CC.byteStride;
+       return void 0 === DC || Number.isInteger(DC) && DC >= 4 && DC <= 252 && DC % 4 === 0
```

#### 17. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L710-L795` → after: `L119-L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L119-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/238.js#L119-L124) · [Before (L710-L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/238.js#L710-L795)

```diff
-     function LR(XX) {
-       (0, AR.h)(XX) || (XX.geometry && XX.geometry.useBoundingInfoFromGeometry ? XX._updateBoundingInfo() : XX.refreshBoundingInfo(!0, !0))
-     }
-     class cR {
-       constructor(XX, RX) {
-         this.fe = XX, this.decode = RX, this.bufferData = Promise.resolve(), this.viewData = new Map, this.viewBuffers = new Map, this.vertexBuffers = new Map, this.dracoGeometry = new Map
-       }
-       viewBytes(XX) {
-         let RX = this.viewData.get(XX.index);
-         return RX || (RX = this.bufferData.then((() => XX.bytes)), this.viewData.set(XX.index, RX)), RX
-       }
-       viewBuffer(XX) {
-         let RX = this.viewBuffers.get(XX.index);
-         return RX || (RX = this.viewBytes(XX).then((XX => new((0, nR.c)().bd)(this.fe.gG(), XX, !1))), this.viewBuffers.set(XX.index, RX)), RX
-       }
-       vertexBuffer(XX, RX) {
- ... (70 more removed lines; see GitHub link above)
+     function BC(CC, DC, lC) {
+       var oC, aC;
+       const PC = null === (oC = CC.bufferViews) || void 0 === oC ? void 0 : oC[lC];
+       if (!PC || !DC || 0 !== PC.buffer) return null;
+       const AC = null !== (aC = PC.byteOffset) && void 0 !== aC ? aC : 0;
+       return !RC(AC) || !RC(PC.byteLength) || AC + PC.byteLength > DC.byteLength ? null : DC.subarray(AC, AC + PC.byteLength)
```

#### 18. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L806-L809` → after: `L128-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L128-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/238.js#L128-L139) · [Before (L806-L809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/238.js#L806-L809)

```diff
-       XX.metadata = XX.metadata || {};
-       const CX = XX._internalMetadata = XX._internalMetadata || {},
-         fX = CX.rU = CX.rU || {};
-       (fX.pointers = fX.pointers || []).push(RX)
+       var lC, aC, PC;
+       const AC = oC.p[DC.type],
+         KC = oC.c[DC.componentType];
+       if (!AC || !KC || !Number.isInteger(DC.count) || DC.count < 0) return !1;
+       if (void 0 === DC.bufferView) return !0;
+       const LC = null === (lC = CC.bufferViews) || void 0 === lC ? void 0 : lC[DC.bufferView],
+         vC = null !== (aC = DC.byteOffset) && void 0 !== aC ? aC : 0;
+       if (!LC || !RC(vC) || vC % KC !== 0) return !1;
+       const bC = AC * KC,
+         cC = null !== (PC = LC.byteStride) && void 0 !== PC ? PC : bC;
+       if (cC < bC) return !1;
+       return (0 === DC.count ? 0 : vC + cC * (DC.count - 1) + bC) <= LC.byteLength
```

#### 19. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L812-L816` → after: `L142-L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L142-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/238.js#L142-L143) · [Before (L812-L816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/238.js#L812-L816)

```diff
-     function uR(XX, RX) {
-       if (RX && Object.keys(RX).length > 0) {
-         const CX = XX.metadata = XX.metadata || {};
-         (CX.rU = CX.rU || {}).extras = RX
-       }
+     function ZC(CC) {
+       return CC > aC.fileBytes ? `is ${(CC/AC).toFixed(1)} MiB (the limit is ${aC.fileBytes/AC} MiB)` : null
```

#### 20. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L820-L833` → after: `L147-L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L147-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/238.js#L147-L212) · [Before (L820-L833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/238.js#L820-L833)

```diff
-       RX.position = XX.translation ? PR.tG.FromArray(XX.translation) : PR.tG.Zero(), RX.rotationQuaternion = XX.rotation ? PR.Quaternion.FromArray(XX.rotation) : PR.Quaternion.Identity(), RX.qd = XX.scale ? PR.tG.FromArray(XX.scale) : PR.tG.One()
-     }
-     class SR {
-       constructor(XX, RX) {
-         if (this.fe = XX, this.meshes = [], this.transformNodes = [], this.geometries = [], this.materials = [], this.textures = [], this.rootNodes = [], this.release = null, RX) {
-           const RX = XX.gG(),
-             CX = XX.vx.add((() => {
-               this.dispose()
-             })),
-             fX = RX.OG.add((() => {
-               for (const XX of [...this.geometries, ...this.meshes, ...this.textures]) XX._rebuild()
-             }));
-           this.release = () => {
-             XX.vx.remove(CX), RX.OG.remove(fX)
+       try {
+         return function(CC, DC) {
+           var lC, AC, cC, yC, RC, ZC, UC, TC, dC, MC, IC, eC, qC, tC, FC, JC, OC;
+           const VC = Array.isArray(CC.extensionsUsed) && CC.extensionsUsed.includes("KHR_draco_mesh_compression");
+           if (function(CC, DC) {
+               var lC, oC;
+               const {
+                 items: aC,
+                 perFile: AC,
+                 surfaces: KC,
+                 few: LC,
+                 bounds: vC,
+                 attributeMembers: bC
+               } = PC;
+               if (EC(CC.extensionsRequired, LC) || EC(CC.animations, 1 / 0) || EC(CC.skins, 1 / 0)) return !0;
+               if (null !== (lC = CC.animations) && void 0 !== lC && lC.length || null !== (oC = CC.skins) && void 0 !== oC && oC.length) return !1;
+ ... (50 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L835-L898` → after: `L214-L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L214-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/238.js#L214-L221) · [Before (L835-L898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/238.js#L835-L898)

```diff
-         }
-       }
-       getNodes() {
-         return [...this.meshes, ...this.transformNodes]
-       }
-       addAllToScene() {
-         if (this.release) {
-           this.release(), this.release = null;
-           for (const XX of this.meshes) this.fe.AaX(XX);
-           for (const XX of this.materials) this.fe.addMaterial(XX);
-           for (const XX of this.geometries) this.fe.addGeometry(XX);
-           for (const XX of this.transformNodes) this.fe.addTransformNode(XX);
-           for (const XX of this.textures) this.fe.addTexture(XX)
-         }
-       }
-       dispose() {
- ... (48 more removed lines; see GitHub link above)
+           if (null !== (cC = CC.animations) && void 0 !== cC && cC.length) return "has animations";
+           if (null !== (yC = CC.skins) && void 0 !== yC && yC.length) return "uses skins";
+           const fC = null !== (RC = CC.buffers) && void 0 !== RC ? RC : [];
+           for (const [oC, aC] of fC.entries()) {
+             if (void 0 !== aC.uri) return LC;
+             if (oC > 0 || !DC) return KC
+           }
+           for (const [oC, aC] of(null !== (GC = CC.bufferViews) && void 0 !== GC ? GC : []).entries()) {
```

#### 22. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L900-L902` → after: `L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/238.js#L223) · [Before (L900-L902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/238.js#L900-L902)

```diff
-             nX.meshes.push(RX);
-             const XX = RX.geometry;
-             XX && !nX.geometries.includes(XX) && nX.geometries.push(XX)
+             if (!BC(CC, DC, oC) || !SC(aC)) return KC
```

#### 23. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L904-L925` → after: `L225-L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L225-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/238.js#L225-L248) · [Before (L904-L925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/238.js#L904-L925)

```diff
-         }
-       }
-       createRoot() {
-         const XX = this.node("__root__", !0);
-         this.root = XX, XX.OW(!1), this.fe.useRightHandedSystem || jR(sX, XX)
-       }
-       loadScene() {
-         const XX = [];
-         for (const RX of this.asset.model.rootNodes) XX.push(this.loadNode(this.asset.model.nodes[RX], (XX => {
-           XX.parent = this.root
-         })));
-         return XX.push(Promise.resolve()), Promise.all(XX).then((() => {}))
-       }
-       loadNode(XX, RX) {
-         const CX = `/nodes/${XX.index}`,
-           fX = [],
- ... (6 more removed lines; see GitHub link above)
+           const gC = null !== (ZC = CC.accessors) && void 0 !== ZC ? ZC : [];
+           for (const oC of gC) {
+             if (void 0 !== oC.sparse) return "uses sparse accessors";
+             const DC = Number.isInteger(oC.count) ? iC(oC.count, aC.accessorElements, "elements in an accessor") : null;
+             if (DC) return DC;
+             if (!sC(CC, oC)) return KC
+           }
+           const zC = null !== (UC = CC.scenes) && void 0 !== UC ? UC : [];
+           if (1 !== zC.length) return `has ${zC.length} scenes`;
+           const YC = (0, oC.u)(CC);
+           if (void 0 !== YC && 0 !== YC) return KC;
+           const NC = null !== (TC = CC.nodes) && void 0 !== TC ? TC : [],
+             pC = null !== (dC = CC.meshes) && void 0 !== dC ? dC : [],
+             CD = null !== (MC = CC.materials) && void 0 !== MC ? MC : [],
+             DD = null !== (IC = CC.textures) && void 0 !== IC ? IC : [],
+             lD = null !== (eC = CC.images) && void 0 !== eC ? eC : [],
+ ... (8 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L927-L942` → after: `L250-L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L250-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/238.js#L250-L255) · [Before (L927-L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/238.js#L927-L942)

```diff
-             for (const RX of XX.children) fX.push(this.loadNode(this.asset.model.nodes[RX], (XX => {
-               XX.parent = aX
-             })));
-             (CX => {
-               uR(CX, XX.extras), RX(CX)
-             })(aX)
-           };
-         if (null === XX.mesh) {
-           const RX = this.node(HX(XX), !1);
-           this.nodeObjects.set(XX.index, RX), aX(RX)
-         } else {
-           const RX = this.asset.model.meshes[XX.mesh];
-           fX.push(this.loadMesh(`/meshes/${RX.index}`, XX, RX, aX))
-         }
-         return Promise.all(fX).then((() => {
-           for (const CX of null !== (RX = this.nodePrimitives.get(XX.index)) && void 0 !== RX ? RX : []) {
+           const AD = new Set,
+             KD = CC => {
+               var DC;
+               return !AD.has(CC) && (AD.add(CC), (null !== (DC = NC[CC].children) && void 0 !== DC ? DC : []).every(KD))
+             };
+           for (const oC of null !== (LD = zC[0].nodes) && void 0 !== LD ? LD : []) {
```

#### 25. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L944` → after: `L257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/238.js#L257) · [Before (L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/238.js#L944)

```diff
-             LR(CX)
+             if (!XC(oC, NC.length) || aD.has(oC) || !KD(oC)) return KC
```

#### 26. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L946-L973` → after: `L259-L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L259-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/238.js#L259-L279) · [Before (L946-L973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/238.js#L946-L973)

```diff
-           return this.nodeObjects.get(XX.index)
-         }))
-       }
-       loadMesh(XX, RX, CX, fX) {
-         const aX = [],
-           nX = HX(RX);
-         if (1 === CX.primitives.length) {
-           const fX = CX.primitives[0];
-           aX.push(this.loadPrimitive(`${XX}/primitives/${fX.index}`, nX, fX, (XX => {
-             this.nodeObjects.set(RX.index, XX), this.nodePrimitives.set(RX.index, [XX])
-           })))
-         } else {
-           const fX = this.node(nX, !1);
-           this.nodeObjects.set(RX.index, fX);
-           const AX = [];
-           this.nodePrimitives.set(RX.index, AX);
- ... (12 more removed lines; see GitHub link above)
+           for (const oC of NC) {
+             if (void 0 !== oC.matrix) return "uses node matrices";
+             if (void 0 !== oC.skin) return "uses skins";
+             if (void 0 !== oC.weights) return "uses morph targets";
+             if (void 0 !== oC.mesh && !XC(oC.mesh, pC.length)) return KC;
+             const CC = [
+               [oC.translation, 3],
+               [oC.rotation, 4],
+               [oC.scale, 3]
+             ];
+             for (const [DC, lC] of CC)
+               if (void 0 !== DC && (!Array.isArray(DC) || DC.length !== lC || !DC.every((CC => Number.isFinite(CC))))) return KC
+           }
+           let vD = -1,
+             bD = 0,
+             cD = 0,
+ ... (5 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L975-L1019` → after: `L281-L359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L281-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/238.js#L281-L359) · [Before (L975-L1019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/238.js#L975-L1019)

```diff
-               const fX = XX;
-               nX.replaceModel(fX, Int32Array.of(0, null !== (RX = null === (CX = fX.indexData) || void 0 === CX ? void 0 : CX.length) && void 0 !== RX ? RX : fX.vertexCount, 0, fX.vertexCount))
-             } else this.create((() => (XX.applyToMesh(nX), XX)))
-           }))), this.materials) {
-           const XX = 0 === CX.mode ? NR.e.PointListDrawMode : NR.e.TriangleFillMode,
-             RX = null === CX.material ? null : this.asset.model.materials[CX.material];
-           aX.push(this.loadMaterial(RX, XX, (XX => {
-             nX.material = XX
-           })))
-         }
-         return TR(nX, XX), fX(nX), Promise.all(aX).then((() => nX))
-       }
-       loadMaterial(XX, RX, CX) {
-         var fX;
-         const aX = `${null!==(fX=null===XX||void 0===XX?void 0:XX.index)&&void 0!==fX?fX:"default"}:${RX}`;
-         let nX = this.materialData.get(aX);
- ... (29 more removed lines; see GitHub link above)
+               const aC = null !== (kD = lC.mode) && void 0 !== kD ? kD : 4;
+               var rD;
+               if (4 !== aC && 0 !== aC) return `uses ${null!==(rD=QC[aC])&&void 0!==rD?rD:`mode ${aC}`} primitives`;
+               if (void 0 !== lC.targets) return "uses morph targets";
+               if (void 0 !== lC.material && !XC(lC.material, CD.length)) return KC;
+               const PC = VC ? null === (QD = lC.extensions) || void 0 === QD ? void 0 : QD.KHR_draco_mesh_compression : void 0;
+               if (PC) {
+                 if (4 !== aC) return "uses Draco-compressed points";
+                 if (!BC(CC, DC, PC.bufferView) || "object" !== typeof PC.attributes) return KC
+               }
+               const AC = lC.attributes;
+               if ("object" !== typeof AC || null === AC) return KC;
+               if (void 0 === AC.POSITION) return "has a primitive with no positions";
+               if (!XC(AC.POSITION, gC.length)) return KC;
+               const LC = gC[AC.POSITION].count;
+               for (const [CC, DC] of Object.entries(AC)) {
+ ... (63 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L1021-L1026` → after: `L361-L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L361-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/238.js#L361-L379) · [Before (L1021-L1026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/238.js#L1021-L1026)

```diff
-           uR(AX, XX.extras), TR(AX, RX)
-         }
-         return this.tree.materials.push(AX), {
-           material: AX,
-           promise: oX
-         }
+           for (const oC of lD) {
+             if (void 0 !== oC.uri) return LC;
+             if (void 0 === oC.bufferView) return KC;
+             const lC = BC(CC, DC, oC.bufferView);
+             if (!lC) return KC;
+             if ("image/png" !== oC.mimeType) {
+               var sD, ZD, UD;
+               return `has ${jC(null!==(sD=null!==(ZD={"image/jpeg":"JPEG","image/webp":"WebP","image/ktx2":"KTX2"}[null!==(UD=oC.mimeType)&&void 0!==UD?UD:""])&&void 0!==ZD?ZD:oC.mimeType)&&void 0!==sD?sD:"untyped")} image`
+             }
+             if (!uC(lC)) return `has ${jC(wC(lC))} image`;
+             const PC = new DataView(lC.buffer, lC.byteOffset, lC.byteLength),
+               AC = PC.getUint32(16),
+               vC = PC.getUint32(20);
+             if (AC > aC.imageSide || vC > aC.imageSide) return `has a ${AC} \xd7 ${vC} image (the limit is ${aC.imageSide})`
+           }
+           return null
+ ... (3 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L1030-L1033` → after: `L383-L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L383-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/238.js#L383-L385) · [Before (L1030-L1033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/238.js#L1030-L1033)

```diff
-     function WR() {
-       hR.f.dracoDecodes = SX.decodes, hR.f.dracoWorkersStarted = SX.workersStarted, hR.f.dracoMostWorkers = SX.mostWorkers
-     }
-     async function ZR(XX, RX, CX, aX, nX) {
+     function TC(CC) {
+       const DC = ZC(CC.byteLength);
+       if (DC) return DC;
```

#### 30. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L1035-L1044` → after: `L387-L394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L387-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/238.js#L387-L394) · [Before (L1035-L1044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/238.js#L1035-L1044)

```diff
-         return await async function(XX, RX, CX, aX, nX, AX) {
-           var oX;
-           let iX;
-           const LX = null === (oX = (0, bR.f)()) || void 0 === oX ? void 0 : oX.Yd,
-             cX = null !== LX && void 0 !== LX && LX.eN && RX === LX.Bx() ? LX : null,
-             dX = nX && !cX;
-           return await aR(XX, RX, CX, aX, fX.e, (XX => (iX = new SR(RX, dX), new zR(XX, RX, iX, dX, new cR(RX, aX), AX, cX).load())), !nX), iX
-         }(XX, RX, CX, BX, aX, nX)
-       } finally {
-         WR()
+         const {
+           json: DC,
+           bin: lC
+         } = (0, oC.w)(CC);
+         return UC(DC, lC)
+       } catch (lC) {
+         if (lC instanceof oC.n) return lC.reason;
+         throw lC
```

#### 31. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L1047-L1051` → after: `L397-L415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L397-L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/238.js#L397-L415) · [Before (L1047-L1051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/238.js#L1047-L1051)

```diff
-     async function JR(XX, RX, CX, aX) {
-       try {
-         return await aR(XX, RX, CX, BX, fX.e, (XX => aX(XX, new cR(RX, BX))))
-       } finally {
-         WR()
+   },
+   36004: (CC, DC, lC) => {
+     lC.d(DC, {
+       c: () => QC,
+       d: () => kC,
+       h: () => yC,
+       j: () => AC,
+       n: () => PC,
+       p: () => rC,
+       q: () => cC,
+       t: () => hC,
+       u: () => KC,
+       w: () => bC
+     });
+     const oC = 1179937895,
+       aC = 1313821514;
+ ... (3 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L1054-L1064` → after: `L418-L439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L418-L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/238.js#L418-L439) · [Before (L1054-L1064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/238.js#L1054-L1064)

```diff
-     dR = oX, bX || (bX = {
-       scriptUrl: new URL(dR.scriptUrl, location.href).href,
-       wasmBinaryUrl: new URL(dR.wasmBinaryUrl, location.href).href
-     })
-   },
-   37540: XX => {
-     XX.exports = function(XX, RX, CX, fX) {
-       var aX = self || window;
-       try {
-         try {
-           var nX;
+     class AC extends Error {
+       constructor(CC) {
+         super(CC), this.name = "GlbError"
+       }
+     }
+ 
+     function KC(CC) {
+       return Reflect.get(CC, "scene")
+     }
+     const LC = 5130562,
+       vC = "is not a binary glTF 2.0 file";
+ 
+     function bC(CC) {
+       var DC;
+       const lC = CC instanceof Uint8Array ? CC : new Uint8Array(CC),
+         AC = function(CC) {
+ ... (6 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L1066-L1068` → after: `L441-L443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L441-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/238.js#L441-L443) · [Before (L1066-L1068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/238.js#L1066-L1068)

```diff
-             nX = new aX.Blob([XX])
-           } catch (LX) {
-             (nX = new(aX.BlobBuilder || aX.WebKitBlobBuilder || aX.MozBlobBuilder || aX.MSBlobBuilder)).append(XX), nX = nX.getBlob()
+             AC = JSON.parse((new TextDecoder).decode(CC.subarray(20, 20 + PC)))
+           } catch {
+             return null
```

#### 34. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L1070-L1079` → after: `L445-L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L445-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/238.js#L445-L476) · [Before (L1070-L1079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/238.js#L1070-L1079)

```diff
-           var AX = aX.URL || aX.webkitURL,
-             oX = AX.createObjectURL(nX),
-             iX = new aX[RX](oX, CX);
-           return AX.revokeObjectURL(oX), iX
-         } catch (LX) {
-           return new aX[RX]("data:application/javascript,".concat(encodeURIComponent(XX)), CX)
-         }
-       } catch (LX) {
-         if (!fX) throw Error("Inline worker is not supported");
-         return new aX[RX](fX, CX)
+           return "object" === typeof AC && null !== AC ? {
+             json: AC,
+             jsonEnd: 20 + PC,
+             length: lC
+           } : null
+         }(lC);
+       if (null === AC) throw new PC(vC);
+       const KC = AC.json,
+         {
+           jsonEnd: bC,
+           length: cC
+         } = AC,
+         hC = new DataView(lC.buffer, lC.byteOffset, lC.byteLength);
+       let kC = -1,
+         QC = 0;
+       for (let oC = bC; oC < cC;) {
+ ... (16 more added lines; see GitHub link above)
```
