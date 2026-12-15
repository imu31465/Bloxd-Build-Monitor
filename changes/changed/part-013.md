# Changed — Bundle Modifications Report (Part 013 / 080)

- **Updated at**: `2026-12-16T01:15 JST`
- **Part**: `13 / 80` (**292** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 012](part-012.md) · [Part 014 →](part-014.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/284.js` (wzxp2c.0107583b → f5x29.8b65fa83 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/284.js` (53 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5)

#### 6. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L55-L60` → after: `L51-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L51-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/284.js#L51-L52) · [Before (L55-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/284.js#L55-L60)

```diff
-       overlay(pp) {
-         let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Map;
-         return pp.map(((pp, gp) => {
-           var Zp, Tp;
-           return null !== (Zp = null !== (Tp = this.slots.get(gp)) && void 0 !== Tp ? Tp : op.get(gp)) && void 0 !== Zp ? Zp : pp
-         }))
+       hz() {
+         return this.votes60 >= 60 ? 60 : this.votesMid >= 60 ? 1e3 * this.votesMid / this.sumMidMs : this.votes30 >= 60 && !this.capRuledOut ? 30 : 60
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L63-L71` → after: `L55-L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L55-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/284.js#L55-L88) · [Before (L63-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/284.js#L63-L71)

```diff
-     class wp extends mp.e {
-       constructor() {
-         let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new Gp;
-         super("saved outfits", (async op => {
-           const gp = pp.isFor(op.whamm),
-             Zp = new Map(pp.slots),
-             Tp = await Wp.d.getSavedOutfits(op);
-           return gp ? pp.overlay(Tp, Zp) : Tp
-         })), this.unsaved = pp, this.started = !1, this.sending = !1
+ 
+     function cD(DD, JD, FD) {
+       const {
+         fast: kD,
+         masked: sD,
+         longFrame: UD,
+         paced: xD
+       } = DD;
+       return !UD && (kD && !xD || JD) ? sD && !FD ? "hold" : "rise" : sD ? DD.dropping ? "break" : "hold" : (UD ? kD || JD : kD && !FD) ? "hold" : "break"
+     }
+     const CD = eD.windowMs,
+       ZD = eD.settleMs,
+       VD = eD.graceMs,
+       bD = eD.minIntervals,
+       TD = 1e3 * bD / CD,
+       iD = Math.floor(1e4 / CD),
+ ... (18 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L73-L77` → after: `L90-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L90-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/284.js#L90-L91) · [Before (L73-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/284.js#L73-L77)

```diff
-       ensureLoaded() {
-         if (this.started) {
-           if (!this.getState().failed) return
-         } else this.started = !0, this.watchAccount();
-         this.refresh()
+       currentStep() {
+         return this.step
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L79-L82` → after: `L93-L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L93-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/284.js#L93-L94) · [Before (L79-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/284.js#L79-L82)

```diff
-       save(pp, op) {
-         var gp, Zp;
-         (this.unsaved.moveTo(this.getState().accountId), this.unsaved.before.has(pp)) || this.unsaved.before.set(pp, null !== (gp = null === (Zp = this.getState().data) || void 0 === Zp ? void 0 : Zp[pp]) && void 0 !== gp ? gp : {});
-         this.unsaved.slots.set(pp, op), this.update((gp => gp.map(((gp, Zp) => Zp === pp ? op : gp)))), this.sending || this.sendUnsaved()
+       lastTarget() {
+         return this.lastTargetFps
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L84-L85` → after: `L96-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L96-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/284.js#L96-L102) · [Before (L84-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/284.js#L84-L85)

```diff
-       clear(pp) {
-         this.save(pp, {})
+       frame(DD, JD, FD) {
+         let kD = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+         if (this.refresh.frame(DD, FD && !kD), !FD) return void this.leave(DD);
+         const sD = DD - this.lastFrameMs,
+           UD = this.resizeStall(DD);
+         if (sD > 2e3 && !UD && this.leave(this.lastFrameMs), !this.wasMeasuring) return this.wasMeasuring = !0, this.lastFrameMs = DD, this.quietUntilMs = Math.max(this.quietUntilMs, DD + VD), this.graceUntilMs = DD + VD, this.windowStartMs = -1, void(this.slowStartMs = -1);
+         sD > 500 && (this.hitch(DD), UD && (this.slowStartMs = -1)), this.lastFrameMs = DD, DD >= this.quietUntilMs && this.countWindow(DD, JD, kD) || JD && DD >= this.graceUntilMs && this.countSlow(DD, kD)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L87-L121` → after: `L104-L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L104-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/284.js#L104-L214) · [Before (L87-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/284.js#L87-L121)

```diff
-       async sendUnsaved() {
-         this.sending = !0;
-         let pp = !1;
-         for (; this.unsaved.slots.size > 0;) {
-           const gp = new Map(this.unsaved.slots);
-           let Zp = this.getState().accountId;
-           try {
-             const pp = await ap.userContextManager.getCurrentUserContext();
-             if (Zp = pp.whamm, this.unsaved.moveTo(pp.whamm), 0 === this.unsaved.slots.size) {
-               this.refresh();
-               break
-             }
-             const {
-               accountId: op,
-               data: Tp
-             } = this.getState();
- ... (19 more removed lines; see GitHub link above)
+       countWindow(DD, JD, FD) {
+         if (this.windowStartMs < 0) return !!JD && (this.windowStartMs = DD, this.lastDrawnMs = DD, this.windowIntervals = 0, this.windowHeld = 0, this.windowMaxIntervalMs = 0, this.windowMasked = FD, !1);
+         if (this.windowMasked ||= FD, !JD) return this.windowHeld++, !1;
+         this.windowIntervals++, this.windowMaxIntervalMs = Math.max(this.windowMaxIntervalMs, DD - this.lastDrawnMs), this.lastDrawnMs = DD;
+         const kD = DD - this.windowStartMs;
+         if (kD < CD) return !1;
+         const sD = this.windowIntervals,
+           UD = 1e3 * sD / kD,
+           xD = this.windowHeld,
+           dD = this.windowMaxIntervalMs,
+           uD = this.windowMasked;
+         if (this.windowStartMs = -1, sD < bD) return !1;
+         this.slowStartMs = -1;
+         const pD = this.targetFps();
+         return this.decide(UD, 1, {
+           fast: UD >= pD * yD.cleanShare,
+ ... (95 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L135-L136` → after: `L349-L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L349-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/284.js#L349-L350) · [Before (L135-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/284.js#L135-L136)

```diff
-         wornOutfit: op,
-         onApply: gp
+         fps: JD,
+         targetFps: FD
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L139-L145` → after: `L354-L358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L354-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/284.js#L354-L358) · [Before (L139-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/284.js#L139-L145)

```diff
-         t: Tp
-       } = (0, Cp.D)(), {
-         accountId: zp,
-         data: Op
-       } = (0, mp.l)(Pp, !1), {
-         userContext: ap
-       } = (0, Dp.d)();
+         cleanShare: kD,
+         dropShare: sD
+       } = pD.b.target;
+       return JD >= FD * kD ? "fps at target" : JD < FD * sD ? "fps dropping" : "fps near target"
+     }
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L147-L151` → after: `L360-L376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L360-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/284.js#L360-L376) · [Before (L147-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/284.js#L147-L151)

```diff
-       function Bp(pp) {
-         var gp;
-         (0, dp.c)(null !== (gp = Pp.getState().data) && void 0 !== gp ? gp : [], op, pp) ? cp.i.showMessage({
-           translationKey: "homePage:outfitAlreadySaved"
-         }): Pp.save(pp, op)
+     function oD(DD) {
+       let {
+         dpr: JD,
+         displayScale: FD
+       } = DD;
+       return null === FD ? "display scale none" : Math.abs(JD - FD) < .001 ? "display scale same" : "display scale zoomed"
+     }
+ 
+     function gD() {
+       var DD, JD;
+       if ("undefined" === typeof document) return !1;
+       const FD = document;
+       return null !== (null !== (DD = null !== (JD = FD.fullscreenElement) && void 0 !== JD ? JD : FD.webkitFullscreenElement) && void 0 !== DD ? DD : null) || "function" === typeof window.matchMedia && window.matchMedia("(display-mode: fullscreen)").matches
+     }
+     const vD = new class {
+       constructor() {
+ ... (1 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L153-L226` → after: `L378-L393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L378-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/284.js#L378-L393) · [Before (L153-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/284.js#L153-L226)

```diff
-       return (0, Zp.useEffect)((() => {
-         Pp.ensureLoaded()
-       }), []), null === Op || zp !== ap.whamm ? null : (0, Yp.jsxs)("div", {
-         className: "CharCustomisationGroup SavedOutfits",
-         children: [(0, Yp.jsx)("div", {
-           className: "CharCustomisationGroupLabel",
-           children: Tp("homePage:myOutfits")
-         }), (0, Yp.jsx)("div", {
-           className: "CharacterPresetsGrid SavedOutfitsGrid",
-           children: Op.map(((pp, Zp) => {
-             const Op = (0, dp.k)(pp);
-             return (0, Yp.jsxs)("div", {
-               className: Ip()("SavedOutfitSlot", {
-                 SavedOutfitSlotFilled: !Op
-               }),
-               children: [(0, Yp.jsxs)("div", {
- ... (58 more removed lines; see GitHub link above)
+       take(DD) {
+         const JD = !ND.includes(DD);
+         return !(this.sent.has(DD) || JD && this.governorSent >= 3) && (this.sent.add(DD), JD && this.governorSent++, !0)
+       }
+     };
+     var PD = FD(38557),
+       lD = FD(3132),
+       OD = FD(5873),
+       QD = FD(6674);
+     const XD = "autoGraphics",
+       wD = "autoGraphicsProbe",
+       WD = 6048e5,
+       AD = "startScale";
+ 
+     function DJ() {
+       return (0, uD.F)(sD.e.get("clientEscMenuOptions").pixelScale) * (0, uD.C)()
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L233-L237` → after: `L397-L402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L397-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/284.js#L397-L402) · [Before (L233-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/284.js#L233-L237)

```diff
-       (0, hp.l)({
-         mode: "self",
-         source: "characterCustomisation",
-         openItem: "superRank"
-       })
+       const DD = DJ(),
+         JD = (0, uD.m)(DD);
+       return (0, jD.c)() ? function(DD, JD) {
+         const FD = BJ(DD, JD) + 1;
+         return DD.slice(FD < DD.length ? FD : 0)
+       }(JD, DD) : null === (0, jD.g)() ? JD : JD.slice(BJ(JD, DD))
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L240-L273` → after: `L406-L415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L406-L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/284.js#L406-L415) · [Before (L240-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/284.js#L240-L273)

```diff
-     function ep(pp) {
-       let {
-         bZ: op,
-         jZ: gp,
-         missingRanks: Zp,
-         playerRanks: Tp,
-         canBuy: zp,
-         closePopup: Op
-       } = pp;
-       const {
-         t: Dp
-       } = (0, Cp.D)(), ap = (0, Rp.t)(Date.now()), Bp = jp.r.find((pp => Tp.includes(pp.rank))), Ip = Dp((void 0 === Bp ? ap : (0, Rp.n)(Bp.id)).nameKey), {
-         title: lp,
-         subtitle: qp,
-         textOpts: ip,
-         soldRankUnlocks: Up
- ... (18 more removed lines; see GitHub link above)
+     function kJ() {
+       if (null === FJ) {
+         const DD = new URLSearchParams(window.location.search).get("stepProbe"),
+           {
+             keepShare: JD,
+             weakKeepShare: FD
+           } = pD.b.probe;
+         if (null === DD) FJ = {
+           share: (0, zD.g)() ? FD : 0,
+           byUrl: !1
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L275-L296` → after: `L417-L422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L417-L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/284.js#L417-L422) · [Before (L275-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/284.js#L275-L296)

```diff
-         return {
-           title: "homePage:creatorCape",
-           subtitle: op.some(bp.m) ? "homePage:creatorCapeOtherTier" : "homePage:creatorCapeHow",
-           textOpts: {
-             title: zp,
-             subtitle: {
-               ...zp,
-               tierRank: Zp
-             }
-           },
-           soldRankUnlocks: !1
-         }
-       }(Zp, Tp, ap, Ip), rp = zp && Up;
-       return (0, Yp.jsx)(Ep.i, {
-         className: "RankLockedCosmeticPopup",
-         title: lp,
- ... (6 more removed lines; see GitHub link above)
+         else {
+           const kD = Number(DD),
+             sD = 1 === kD ? (0, lD.h)() ? FD : JD : kD > .5 && kD < 1 ? kD : 0;
+           0 !== kD && 0 === sD && console.warn(`?stepProbe=${DD} is not 0, 1 or a share over 0.5 and under 1: the probe is off`), FJ = {
+             share: sD,
+             byUrl: sD > 0
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L298-L313` → after: `L424-L426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L424-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/284.js#L424-L426) · [Before (L298-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/284.js#L298-L313)

```diff
-         } : {
-           text: "general:ok",
-           onClick: Op
-         },
-         cancel: rp ? {
-           text: "general:cancel",
-           onClick: Op
-         } : void 0,
-         children: (0, Yp.jsx)("div", {
-           className: "RankLockedCosmeticPicture",
-           children: (0, Yp.jsx)(np.c, {
-             bZ: op,
-             jZ: gp
-           })
-         })
-       })
+         }
+       }
+       return FJ
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L318-L320` → after: `L429-L430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L429-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/284.js#L429-L430) · [Before (L318-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/284.js#L318-L320)

```diff
-     function Np(pp, op) {
-       const gp = (0, ip.j)(pp, op);
-       return void 0 === (null === gp || void 0 === gp ? void 0 : gp.colourGroup) ? null : `${gp.cosmeticPack}_${pp}_${gp.colourGroup}`
+     function sJ() {
+       return kJ().share
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L323-L329` → after: `L433-L462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L433-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/284.js#L433-L462) · [Before (L323-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/284.js#L323-L329)

```diff
-     function po(pp, op) {
-       const gp = new Set,
-         Zp = new Set,
-         Tp = new Set;
-       for (const zp of Object.keys(ip.d[pp])) {
-         const Op = Np(pp, zp);
-         null !== Op && ((0, Kp.y)(pp, zp, op) ? (Zp.add(Op), (0, Kp.C)((0, ip.j)(pp, zp).cosmeticPack, op) || Tp.add(Op)) : gp.add(Op))
+     function UJ() {
+       return kJ().byUrl ? wD : XD
+     }
+ 
+     function xJ() {
+       const DD = tD.h.getItem(UJ());
+       return "object" !== typeof DD || null === DD || "string" !== typeof DD.gpu ? null : DD
+     }
+ 
+     function dJ(DD) {
+       return {
+         untilEpochMs: Date.now() + (DD.untilMs - performance.now()),
+         backoffMs: DD.backoffMs,
+         fps: DD.fps
+       }
+     }
+ ... (14 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L335-L340` → after: `L467-L469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L467-L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/284.js#L467-L469) · [Before (L335-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/284.js#L335-L340)

```diff
-     function oo(pp, op, gp) {
-       var Zp;
-       const Tp = (0, ip.j)(pp, op);
-       if (void 0 === (null === Tp || void 0 === Tp ? void 0 : Tp.colourGroup)) return null;
-       const zp = null === (Zp = yp.d[Tp.cosmeticPack].colourGroups) || void 0 === Zp ? void 0 : Zp[Tp.colourGroup];
-       return !0 !== (null === zp || void 0 === zp ? void 0 : zp.showSwatchSelector) || gp.has(Np(pp, op)) ? null : zp
+     function jJ(DD) {
+       const JD = "number" === typeof DD ? Date.now() - DD : -1;
+       return JD >= 0 && JD < WD
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L343-L344` → after: `L473-L479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L473-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/284.js#L473-L479) · [Before (L343-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/284.js#L343-L344)

```diff
-     function go(pp, op, gp, Zp) {
-       return !(0, Kp.y)(pp, op, gp) || Zp && null !== (0, Kp.p)(pp, op, gp)
+     function eJ() {
+       return tJ ??= (0, UD.getDeviceDefaultPixelScale)(), yJ(tJ)
+     }
+ 
+     function yJ(DD) {
+       const JD = sD.e.get("clientEscMenuOptions");
+       return JD.pixelSmoothing && !(0, dD.e)("pixelScale") && JD.pixelScale === DD
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L347-L354` → after: `L484-L485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L484-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/284.js#L484-L485) · [Before (L347-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/284.js#L347-L354)

```diff
-     function Zo(pp, op, gp, Zp) {
-       const Tp = po(pp, op),
-         zp = [],
-         Op = Object.keys(ip.d[pp]).sort(((op, gp) => {
-           var Zp, Tp, zp, Op;
-           return (null !== (Zp = null === (Tp = (0, ip.j)(pp, op)) || void 0 === Tp ? void 0 : Tp.clientIdx) && void 0 !== Zp ? Zp : 0) - (null !== (zp = null === (Op = (0, ip.j)(pp, gp)) || void 0 === Op ? void 0 : Op.clientIdx) && void 0 !== zp ? zp : 0)
-         }));
-       for (const ap of Op) {
+     function GJ() {
+       if (null === hJ || rJ !== DJ()) {
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L356-L364` → after: `L487-L495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L487-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/284.js#L487-L495) · [Before (L356-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/284.js#L356-L364)

```diff
-         if (!go(pp, ap, op, gp)) continue;
-         const Op = oo(pp, ap, Tp),
-           Bp = (0, ip.g)(ap);
-         if (null === Op || !Bp) {
-           zp.push({
-             jZ: ap,
-             hasColours: !1
-           });
-           continue
+         rJ = DJ();
+         const JD = Number(null !== (DD = new URLSearchParams(window.location.search).get(AD)) && void 0 !== DD ? DD : ""),
+           FD = JJ();
+         if (JD > 0 && JD <= 1) hJ = (0, uD.z)(FD, FD[0] / JD);
+         else {
+           const DD = xJ(),
+             JD = BJ(FD, DJ()),
+             kD = !(0, lD.q)() && jJ(null === DD || void 0 === DD ? void 0 : DD.heldAt) && (null === DD || void 0 === DD ? void 0 : DD.heldTarget) === DJ() ? null === DD || void 0 === DD ? void 0 : DD.heldN : void 0;
+           hJ = "number" === typeof kD ? Math.min(JD, (0, uD.z)(FD, kD)) : JD
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L377-L382` → after: `L501-L503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L501-L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/284.js#L501-L503) · [Before (L377-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/284.js#L377-L382)

```diff
-     function zo(pp, op, gp) {
-       const Tp = (0, Zp.useRef)(null),
-         zp = (0, Zp.useRef)(new Map),
-         Op = (0, Zp.useRef)(null),
-         Dp = (0, Zp.useRef)(null),
-         [ap, Bp] = (0, Zp.useState)(new Set);
+     function BJ(DD, JD) {
+       return (0, uD.z)(DD, (0, uD.A)(JD))
+     }
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L384-L385` → after: `L505-L512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L505-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/284.js#L505-L512) · [Before (L384-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/284.js#L384-L385)

```diff
-       function Ip() {
-         null !== Dp.current && (cancelAnimationFrame(Dp.current), Dp.current = null)
+     function LJ(DD, JD, FD) {
+       const kD = DD.length - 1,
+         sD = BJ(DD, JD);
+       if (!(0, UD.isMobile)()) {
+         const JD = DD[sD] * pD.b.pixels.desktopCeilingRatio - 1e-9;
+         let UD = sD;
+         for (; UD < kD && DD[UD + 1] < JD;) UD++;
+         return Math.max(FD, UD)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L388-L447` → after: `L517-L523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L517-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/284.js#L517-L523) · [Before (L388-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/284.js#L388-L447)

```diff
-       function lp(pp, op, gp) {
-         if (0 === gp) return void(Dp.current = null);
-         const Zp = Tp.current,
-           zp = Zp.scrollTop;
-         Zp.scrollTop += pp.getBoundingClientRect().top - Zp.getBoundingClientRect().top;
-         const Op = Zp.scrollTop === zp ? op + 1 : 0;
-         Dp.current = Op > 2 ? null : requestAnimationFrame((() => {
-           lp(pp, Op, gp - 1)
-         }))
-       }
-       return (0, Zp.useEffect)((() => {
-         if (To) return;
-         const pp = new Map;
-         for (const [gp, Zp] of zp.current) pp.set(Zp, gp);
-         const op = new IntersectionObserver((op => {
-           const gp = op.filter((pp => pp.isIntersecting));
- ... (44 more removed lines; see GitHub link above)
+     function SJ(DD, JD) {
+       var FD;
+       const kD = JD.indexOf(null !== (FD = DD.failedUpN) && void 0 !== FD ? FD : -1);
+       return kD >= 0 && jJ(DD.failedUpAt) ? {
+         step: kD,
+         untilMs: performance.now() + pD.b.stepUp.failWaitsMs[0]
+       } : null
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L449-L451` → after: `L525-L528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L525-L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/284.js#L525-L528) · [Before (L449-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/284.js#L449-L451)

```diff
-     var Oo = gp(3264),
-       Do = gp(4861),
-       ao = gp(1847);
+     let fJ = null,
+       nJ = !1,
+       qJ = "";
+     const IJ = new Set;
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L453-L543` → after: `L530-L531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L530-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/284.js#L530-L531) · [Before (L453-L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/284.js#L453-L543)

```diff
-     function Bo(pp) {
-       let {
-         emotes: op,
-         equippedEmoteIds: gp,
-         ownedPacks: Zp,
-         onUpdateLoadout: Tp,
-         onEmoteSelected: zp,
-         onEquipPreviewSkin: Op
-       } = pp;
-       const {
-         t: Dp
-       } = (0, Cp.D)(), ap = new Set(gp), Bp = gp.length >= lp.k;
-       return (0, Yp.jsxs)(Yp.Fragment, {
-         children: [!1, (0, Yp.jsxs)("div", {
-           className: "EmoteLoadoutSummary",
-           children: [(0, Yp.jsx)("span", {
- ... (75 more removed lines; see GitHub link above)
+     function cJ() {
+       for (const DD of IJ) DD()
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L547-L591` → after: `L534-L535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L534-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/284.js#L534-L535) · [Before (L547-L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/284.js#L547-L591)

```diff
-     function bo(pp) {
-       var op;
-       let {
-         bZ: gp,
-         jZ: Zp,
-         colourGroup: Tp,
-         onPickColour: zp
-       } = pp;
-       const Op = null === (op = (0, ip.g)(Zp)) || void 0 === op ? void 0 : op[1].toString(),
-         Dp = Tp.colours.map(((pp, op) => ({
-           colour: pp,
-           index: op
-         }))).sort(((pp, op) => pp.colour.order - op.colour.order));
-       return (0, Yp.jsxs)(Io.b, {
-         level: 3,
-         size: "medium",
- ... (29 more removed lines; see GitHub link above)
+     function CJ() {
+       return nJ ? null : (aJ(), null === fJ ? (null !== tJ || null !== (0, UD.peekGpuVendor)() ? eJ() : yJ(1)) ? GJ() : null : eJ() ? fJ.currentStep() : null)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L615-L635` → after: `L538-L543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L538-L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/284.js#L538-L543) · [Before (L615-L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/284.js#L615-L635)

```diff
-     function io(pp) {
-       let {
-         get: {
-           kind: op,
-           pack: gp
-         }
-       } = pp;
-       const {
-         t: Zp
-       } = (0, Cp.D)();
-       return (0, Yp.jsxs)(Sp.R, {
-         className: "CharCustomisationGet",
-         onClick: () => {
-           (0, jo.f)(gp, "triedOnGet")
-         },
-         children: [(0, Yp.jsx)(kp.e, {
- ... (5 more removed lines; see GitHub link above)
+     function ZJ() {
+       const DD = CJ();
+       if (null === DD) return null;
+       const JD = JJ(),
+         FD = JD[Math.min(DD, JD.length - 1)];
+       return FD === VJ() ? null : FD
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L639-L646` → after: `L546-L547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L546-L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/284.js#L546-L547) · [Before (L639-L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/284.js#L639-L646)

```diff
-     function ro(pp) {
-       let {
-         locked: op,
-         children: gp
-       } = pp;
-       return op ? (0, Yp.jsx)(Vo, {
-         children: gp
-       }) : gp
+     function VJ() {
+       return (0, uD.s)(sD.e.get("clientEscMenuOptions").pixelScale, (0, uD.C)())
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L649-L664` → after: `L550-L553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L550-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/284.js#L550-L553) · [Before (L649-L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/284.js#L649-L664)

```diff
-     function Vo(pp) {
-       var op;
-       let {
-         children: gp
-       } = pp;
-       const {
-         t: Zp
-       } = (0, Cp.D)(), {
-         userContext: Tp
-       } = (0, Dp.d)(), zp = null !== (op = Tp.dailyDrop) && void 0 !== op && op.hidden ? Zp("dailyDrop:lockedFromHidden") : Zp("dailyDrop:lockedFrom");
-       return (0, Yp.jsx)(ao.d, {
-         tooltipInner: (0, Yp.jsx)(Yp.Fragment, {
-           children: zp
-         }),
-         children: gp
-       })
+     function bJ() {
+       if (!(0, jD.c)()) return VJ();
+       const DD = JJ();
+       return DD[BJ(DD, DJ())]
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L695-L701` → after: `L556-L559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L556-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/284.js#L556-L559) · [Before (L695-L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/284.js#L695-L701)

```diff
-       function Mo() {
-         null !== Lo.current && (clearTimeout(Lo.current), Lo.current = null);
-         const pp = ko.current;
-         null !== pp && (ko.current = null, (0, fp.c)(Gp, [
-           ["emote", pp]
-         ]))
-       }
+     function TJ() {
+       const DD = null === fJ ? null : ZJ();
+       return null !== DD && DD !== bJ()
+     }
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L703-L717` → after: `L561-L564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L561-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/284.js#L561-L564) · [Before (L703-L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/284.js#L703-L717)

```diff
-       function no(pp, op, gp) {
-         var Zp;
-         Co.current = {
-           ...Co.current,
-           [pp]: op
-         }, Pp(), gp && (0, fp.c)(Gp, [
-           [pp, op]
-         ]);
-         const Tp = (0, ip.g)(op),
-           zp = Np(pp, op);
-         Tp && null !== zp && Do((pp => ({
-           ...pp,
-           [zp]: parseInt(Tp[1])
-         }))), null !== (Zp = vo.current) && void 0 !== Zp && Zp.isReady() && vo.current.updateCosmetic(pp, op)
-       }
+     function iJ() {
+       const DD = null === fJ ? null : ZJ();
+       return null !== DD && DD > bJ()
+     }
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L719-L725` → after: `L566-L572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L566-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/284.js#L566-L572) · [Before (L719-L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/284.js#L719-L725)

```diff
-       function Xo(pp) {
-         go((op => {
-           const gp = {
-             ...op
-           };
-           return delete gp[pp], gp
-         }))
+     function mJ() {
+       cJ(), oJ("chosen", HJ())
+     }
+ 
+     function KJ(DD) {
+       return IJ.add(DD), () => {
+         IJ.delete(DD)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L728-L748` → after: `L576-L587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L576-L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/284.js#L576-L587) · [Before (L728-L748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/284.js#L728-L748)

```diff
-       function mo(pp) {
-         Object.keys(hp).length > 0 && go({});
-         const op = (0, Kp.l)(pp, Co.current, Wo, Go);
-         for (const [gp, Zp] of op) no(gp, Zp, !1);
-         op.length > 0 && (0, fp.c)(Gp, op)
-       }(0, vp.d)("cosmeticsUpdated", (pp => {
-         let op = !1;
-         for (const {
-             local: gp,
-             bZ: Zp,
-             jZ: Tp
-           }
-           of pp) {
-           if (!gp) return;
-           op = !0, Vo.current || no(Zp, Tp, !1), Pp()
-         }
- ... (5 more removed lines; see GitHub link above)
+     function EJ(DD, JD, FD) {
+       var sD;
+       if (null !== fJ || nJ || (0, lD.q)()) return;
+       const UD = (0, PD.e)(DD, JD, FD);
+       null !== UD && ((0, lD.u)(UD.vendor), "" !== UD.renderer && (0, kD.y)(UD.vendor, UD.renderer)), qJ = `${DD}:${(null===UD||void 0===UD?void 0:UD.renderer)||(null===UD||void 0===UD?void 0:UD.vendor)||""}`, (null === (sD = xJ()) || void 0 === sD ? void 0 : sD.gpu) !== qJ && (t … [truncated]
+         gpu: qJ
+       }), hJ = null), NJ(), RJ.start(), document.addEventListener("visibilitychange", (() => {
+         if (document.hidden) try {
+           var DD;
+           null === (DD = fJ) || void 0 === DD || DD.hidden()
+         } catch (JD) {
+           wJ(), console.error("The quality steps stopped", JD)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L750-L803` → after: `L589-L592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L589-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/284.js#L589-L592) · [Before (L750-L803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/284.js#L750-L803)

```diff
-       }), [wp]), (0, Zp.useEffect)((() => () => {
-         Mo()
-       }), []);
-       const Wo = Gp.getOwnedCosmeticPacks(),
-         co = (0, Uo.e)(Gp.dailyDrop, Wo),
-         Go = (pp, op) => (0, Uo.g)(co, pp, op),
-         wo = (0, Mp.usePurchasesAllowed)(),
-         Po = (0, Zp.useMemo)((() => {
-           const pp = new Map;
-           for (const op of Bp) "characters" !== op && pp.set(op, Zo(op, Wo, wo, Oo));
-           return pp
-         }), [Bp, Wo, wo, Oo]),
-         Ho = Gp.getPlayerRanks(),
-         uo = Gp === ap.NULL_USER_CONTEXT ? "" : Gp.getPlayerName(),
-         Yo = null !== (op = null !== (gp = hp.nameColour) && void 0 !== gp ? gp : Gp.getPlayerCosmetics().nameColour) && void 0 !== op ? op : bp.c,
-         xo = (0, Zp.useMemo)((() => ({
- ... (38 more removed lines; see GitHub link above)
+       }))
+     }
+     let YJ = 0,
+       MJ = !0;
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L805-L846` → after: `L594-L649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L594-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/284.js#L594-L649) · [Before (L805-L846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/284.js#L805-L846)

```diff
-       function pg(pp, op) {
-         let gp = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         const Zp = op === Co.current[pp],
-           Tp = hp[pp] === op,
-           zp = (0, Kp.y)(pp, op, Wo),
-           Op = !zp && (0, Uo.g)(co, pp, op),
-           Dp = zp || Op,
-           ap = Dp || Zp ? [] : function(pp, op, gp) {
-             if ("cape" === pp) {
-               const {
-                 needsSuperRankPerks: pp,
-                 rank: Zp
-               } = bp.h[op];
-               return [...pp && !(0, jp.e)(gp) ? [jp.t.rank] : [], ...void 0 === Zp || gp.includes(Zp) ? [] : [Zp]]
-             }
-             return "nameColour" !== pp || (0, Qp.md)(gp, op) ? [] : [jp.t.rank]
- ... (26 more removed lines; see GitHub link above)
+     function NJ() {
+       var DD;
+       const JD = null !== (DD = xJ()) && void 0 !== DD ? DD : {
+           gpu: qJ
+         },
+         FD = JJ();
+       YJ = DJ();
+       const kD = GJ();
+       MJ = FD[0] === (0, uD.m)(YJ)[0] && null === (0, jD.g)(), fJ = new ED({
+           changed: (DD, JD) => {
+             cJ(), oJ(JD.why, {
+               fps: "left" === JD.why ? null : JD.fps,
+               targetFps: JD.targetFps
+             })
+           },
+           ej: () => {
+ ... (40 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L848-L868` → after: `L651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/284.js#L651) · [Before (L848-L868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/284.js#L848-L868)

```diff
-               if (Io({
-                   kind: "piece",
-                   bZ: pp,
-                   jZ: op
-                 }), Dp) go((gp => {
-                 if (gp[pp] === op) {
-                   const op = {
-                     ...gp
-                   };
-                   return delete op[pp], op
-                 }
-                 return {
-                   ...gp,
-                   [pp]: op
-                 }
-               }));
- ... (5 more removed lines; see GitHub link above)
+               return null !== (DD = ZJ()) && void 0 !== DD ? DD : VJ()
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L870-L967` → after: `L653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/284.js#L653) · [Before (L870-L967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/284.js#L870-L967)

```diff
-             children: ["profileEffect" === pp && (0, Yp.jsx)(Jp.d, {
-               profileEffect: op,
-               name: Gp.getPlayerName(),
-               cosmetics: Gp.getPlayerCosmetics()
-             }), "profileEffect" !== pp && (0, Yp.jsx)(np.c, {
-               bZ: pp,
-               jZ: op
-             }), Dp && (0, Yp.jsx)(kp.e, {
-               name: "lock",
-               className: "LockedCosmeticIcon"
-             }), gp && (0, Yp.jsx)(kp.e, {
-               name: "palette",
-               className: "CharCustomPartColoursIcon"
-             })]
-           })
-         }, op)
- ... (82 more removed lines; see GitHub link above)
+             get scale() {
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L969-L972` → after: `L655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/284.js#L655) · [Before (L969-L972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/284.js#L969-L972)

```diff
-               Co.current = {
-                 ...Co.current,
-                 emote: op
-               }, Gp.setPlayerCosmetics("emote", op), Pp(), gp = op, ko.current = gp, null !== Lo.current && clearTimeout(Lo.current), Lo.current = setTimeout(Mo, 350)
+               return (0, uD.m)(DJ())[0] / (null !== (DD = ZJ()) && void 0 !== DD ? DD : VJ())
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L974-L979` → after: `L657-L658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L657-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/284.js#L657-L658) · [Before (L974-L979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/284.js#L974-L979)

```diff
-             onEmoteSelected: pp => {
-               qo(pp), Io({
-                 kind: "piece",
-                 bZ: "emote",
-                 jZ: pp
-               })
+             get msaaOff() {
+               return zJ()
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L981-L1002` → after: `L660-L676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L660-L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/284.js#L660-L676) · [Before (L981-L1002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/284.js#L981-L1002)

```diff
-             onEquipPreviewSkin: () => {
-               ! function(pp, op) {
-                 for (const gp of lp.n)(0, Up.k)(gp) && pp(gp, "skin" === gp ? "skin_preview" : `${gp}_none`, !1);
-                 op()
-               }(no, Pp)
-             }
-           }), "characters" !== pp && "emote" !== pp && (op = pp, (0, Yp.jsxs)(Yp.Fragment, {
-             children: [!1, (0, Yp.jsx)("div", {
-               className: Ip()("CharCustomisationSectionItems", {
-                 CharCustomisationSectionItemsWide: "profileEffect" === op
-               }),
-               children: Po.get(op).map((pp => {
-                 let {
-                   jZ: gp,
-                   hasColours: Zp
-                 } = pp;
- ... (6 more removed lines; see GitHub link above)
+             get probeShare() {
+               return sJ()
+             },
+             log: DD.log,
+             windows: DD.windows
+           };
+           Object.defineProperty(window, "__qualitySteps", {
+             value: JD,
+             configurable: !0
+           })
+         }(fJ), cJ()
+     }
+ 
+     function aJ() {
+       if (null !== fJ && DJ() !== YJ) {
+         const DD = HJ();
+ ... (1 more added lines; see GitHub link above)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L1004-L1082` → after: `L678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/284.js#L678) · [Before (L1004-L1082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/284.js#L1004-L1082)

```diff
-       return (0, Yp.jsx)("div", {
-         className: "CharCustomisationBody",
-         children: (0, Yp.jsxs)("div", {
-           className: "CharCustomisationBodyInner",
-           children: [(0, Yp.jsx)("div", {
-             ref: So,
-             className: "CharCustomisPartSelectorWrapper",
-             ...Ro,
-             children: Bp.map((pp => (0, Yp.jsxs)("section", {
-               ref: Ao(pp),
-               className: Ip()("CharCustomisationSection", {
-                 CharCustomisationSectionPending: !Fo(pp)
-               }),
-               children: [(0, Yp.jsxs)("h3", {
-                 className: "CharCustomisationSectionHeading SmallTextBold",
-                 children: [(0, Yp.jsx)(kp.e, {
- ... (63 more removed lines; see GitHub link above)
+     }
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L1084-L1085` → after: `L680-L681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L680-L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/284.js#L680-L681) · [Before (L1084-L1085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/284.js#L1084-L1085)

```diff
-       constructor() {
-         this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1
+       constructor(DD, JD) {
+         this.send = DD, this.read = JD, this.last = null
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L1087-L1096` → after: `L683-L686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L683-L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/284.js#L683-L686) · [Before (L1087-L1096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/284.js#L1087-L1096)

```diff
-       save(pp, op) {
-         pp !== this.userContext && this.sendHeld(), this.userContext = pp;
-         for (const [Zp, Tp] of op) this.pending.set(Zp, Tp);
-         if (null !== this.timer) return;
-         const gp = this.lastSentAt + 1100 - Date.now();
-         gp <= 0 ? this.send(pp) : (this.timer = setTimeout((() => {
-           this.sendHeld()
-         }), gp), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
-           "hidden" === document.visibilityState && this.sendHeld()
-         }))))
+       start() {
+         this.guarded((() => {
+           this.last = this.read()
+         }))
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L1098-L1099` → after: `L688-L689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L688-L689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/284.js#L688-L689) · [Before (L1098-L1099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/284.js#L1098-L1099)

```diff
-       sendHeld() {
-         null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
+       lastAuto() {
+         return null === this.last ? null : this.last.auto
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L1101-L1106` → after: `L691-L705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L691-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/284.js#L691-L705) · [Before (L1101-L1106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/284.js#L1101-L1106)

```diff
-       send(pp) {
-         const op = Array.from(this.pending, (pp => {
-           let [op, gp] = pp;
-           return {
-             bZ: op,
-             jZ: gp
+       note(DD, JD) {
+         const FD = this.last;
+         null !== FD && this.guarded((() => {
+           const kD = this.read();
+           if (kD.n !== FD.n || kD.target !== FD.target) {
+             const sD = "target" === DD && kD.pixelScale !== FD.pixelScale ? "chosen" : DD;
+             this.send({
+               fromN: FD.n,
+               toN: kD.n,
+               fromTarget: FD.target,
+               toTarget: kD.target,
+               pixelScale: kD.pixelScale,
+               why: sD,
+               ...JD
+             })
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L1108-L1110` → after: `L707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/284.js#L707) · [Before (L1108-L1110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/284.js#L1108-L1110)

```diff
-         }));
-         this.pending.clear(), this.lastSentAt = Date.now(), Tp.d.updateCosmetics(pp, op).catch((pp => {
-           console.error("Failed to update cosmetics", pp)
+           this.last = kD
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L1113` → after: `L710-L790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L710-L790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/284.js#L710-L790) · [Before (L1113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/284.js#L1113)

```diff
-     };
+       guarded(DD) {
+         try {
+           DD()
+         } catch (JD) {
+           console.warn("[bloxd-wasm-client] the CORE-pixelNChange line failed", JD)
+         }
+       }
+     }((function(DD) {
+       try {
+         if (!vD.take(DD.why)) return;
+         const JD = function(DD) {
+             var JD;
+             return {
+               ...DD,
+               dpr: (0, uD.l)(),
+               displayScale: null !== (JD = (0, YD.d)()) && void 0 !== JD ? JD : null,
+ ... (65 more added lines; see GitHub link above)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L1116-L1122` → after: `L793-L870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L793-L870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/284.js#L793-L870) · [Before (L1116-L1122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/284.js#L1116-L1122)

```diff
-       for (const [gp, Zp] of op) pp.setPlayerCosmetics(gp, Zp);
-       if (null === Zp.gameBridge.latest("connectedGame").websocketUrl) zp.save(pp, op);
-       else
-         for (const [gp, Tp] of op) Zp.gameBridge.send("updateMyCosmetic", {
-           bZ: gp,
-           jZ: Tp
-         })
+       null !== fJ && DJ() !== YJ || RJ.note(DD, JD)
+     }
+ 
+     function gJ(DD) {
+       tD.h.setItem(UJ(), {
+         ...xJ(),
+         ...DD,
+         gpu: qJ
+       })
+     }
+     let vJ = 0,
+       PJ = 0,
+       lJ = 0,
+       OJ = !1;
+ 
+     function QJ() {
+ ... (62 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/285.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/285.js` (52 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/285.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/285.js#L4)

```diff
-   38619: (pp, op, gp) => {
+   41405: (DD, JD, FD) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/285.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/285.js#L6)

```diff
-       c: () => Tp,
+       e: () => kD,
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L9` → after: `L9-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L9-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/285.js#L9-L92) · [Before (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/285.js#L9)

```diff
-     var Zp = gp(6018);
+     const kD = "renderer",
+       sD = "bloxdRenderer"
+   },
+   41397: (DD, JD, FD) => {
+     FD.d(JD, {
+       $: () => qJ,
+       Bb: () => aJ,
+       C: () => NJ,
+       E: () => vJ,
+       Eb: () => AD,
+       Fb: () => kJ,
+       H: () => gJ,
+       Jb: () => oJ,
+       L: () => wJ,
+       M: () => nJ,
+       Mb: () => SJ,
+ ... (68 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L12-L13` → after: `L95-L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L95-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/285.js#L95-L99) · [Before (L12-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/285.js#L12-L13)

```diff
-       if ("undefined" === typeof BroadcastChannel) return null;
-       const pp = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
+       const DD = document.createElement("canvas");
+       let JD = "";
+       DD.addEventListener("webglcontextcreationerror", (DD => {
+         JD = DD.statusMessage
+       }));
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L15-L20` → after: `L101-L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L101-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/285.js#L101-L104) · [Before (L15-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/285.js#L15-L20)

```diff
-         const op = new BroadcastChannel(Zp.l);
-         op.postMessage({
-           stored: pp
-         }), op.close()
-       } catch {
-         return null
+         var FD, kD;
+         null === (FD = DD.getContext("webgl")) || void 0 === FD || null === (kD = FD.getExtension("WEBGL_lose_context")) || void 0 === kD || kD.loseContext()
+       } catch (sD) {
+         return String(sD)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L26-L27` → after: `L110-L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L110-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/285.js#L110-L130) · [Before (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/285.js#L26-L27)

```diff
-       const op = "object" === typeof pp && null !== pp ? pp.stored : null;
-       return "string" === typeof op ? op : null
+       let JD;
+       try {
+         JD = DD.getContext("webgl", {
+           powerPreference: cD.d
+         })
+       } catch {
+         JD = null
+       }
+       if (null === JD) return null;
+       let FD = null;
+       try {
+         const DD = JD.getParameter(JD.MAX_TEXTURE_SIZE);
+         FD = "number" === typeof DD && DD > 0 ? DD : null
+       } catch {
+         FD = null
+       }
+ ... (5 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L29-L47` → after: `L132-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L132-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/285.js#L132-L145) · [Before (L29-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/285.js#L29-L47)

```diff
-   },
-   38616: (pp, op, gp) => {
-     gp.d(op, {
-       b: () => Op,
-       d: () => Tp,
-       e: () => zp
-     });
-     var Zp = gp(6018);
-     async function Tp(pp, op, gp) {
-       let Tp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
-       const zp = Op(await pp.getItem(Zp.d, op));
-       if (null === zp || Tp()) return null;
-       const Dp = await pp.getItem(Zp.h, op);
-       return Tp() ? null : (await async function(pp) {
-         await Promise.all([pp.removeItem(Zp.d), pp.removeItem(Zp.h)])
-       }(pp).catch(gp), {
- ... (3 more removed lines; see GitHub link above)
+     const vD = new Set(["android_arm", "chromeos_other", "chromeos_intel", "windows_intel_low", "ios"]),
+       PD = "mali_valhall",
+       lD = "mali_bifrost",
+       OD = "adreno_6",
+       QD = new Map([
+         ["intel_gen11", "gen11_low_webgl2"],
+         ["intel_xe_lp", "n100_webgl2"]
+       ]);
+     const XD = new Set(["nvidia_pre_turing"]),
+       wD = new Set(["intel_gen7_8"]),
+       WD = new Set(["intel_gen11"]);
+ 
+     function AD(DD, JD) {
+       return wD.has(JD) || "chrome_os" === DD && WD.has(JD)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L50-L53` → after: `L156-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L156-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/285.js#L156-L159) · [Before (L50-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/285.js#L50-L53)

```diff
-     function zp(pp) {
-       return (0, Zp.r)() ? Promise.resolve(null) : Tp(pp, !1, (pp => {
-         console.error("Error removing temporary texture pack: ", pp)
-       }), Zp.r)
+     function kJ(DD, JD) {
+       if ("chrome_os" !== DD) return !1;
+       const FD = JD();
+       return null !== FD && FJ.has((0, xD.m)(FD.vendor, FD.renderer))
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L57-L59` → after: `L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/285.js#L163) · [Before (L57-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/285.js#L57-L59)

```diff
-       if ("object" !== typeof pp || null === pp) return null;
-       const op = pp.metaData;
-       return "object" !== typeof op || null === op || "string" !== typeof op.id ? null : pp
+       return XD.has(DD)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L61-L64` → after: `L165-L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L165-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/285.js#L165-L172) · [Before (L61-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/285.js#L61-L64)

```diff
-   },
-   55597: (pp, op, gp) => {
-     function Zp(pp) {
-       return null === pp.gameSource ? "player" : "customGame"
+ 
+     function UJ(DD, JD, FD) {
+       if ("android_qualcomm" === DD && JD === OD && "mobileAndroid" === FD) return "adreno6_webgl2";
+       if (!vD.has(DD)) return null;
+       if ("android_arm" === DD && JD === lD) return "bifrost_webgl2";
+       if ("chromeos_intel" === DD && "intel_gen9" !== JD) return "cros_intel_webgl2";
+       const kD = "windows_intel_low" === DD ? QD.get(JD) : void 0;
+       return void 0 !== kD ? kD : "android_arm" === DD && JD === PD && "mobileAndroid" !== FD ? "webgpu_default" : "webgl_default"
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L75` → after: `L176-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L176-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/285.js#L176-L182) · [Before (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/285.js#L75)

```diff
-       return "" === pp || "string" === typeof pp && Tp.test(pp)
+       return eJ((() => {
+         var JD, FD, kD, sD;
+         const dD = null !== (JD = null === (FD = DD.info) || void 0 === FD ? void 0 : FD.vendor) && void 0 !== JD ? JD : "";
+         return "windows" === (0, eD.getOperatingSystem)() && "" !== dD && "intel" !== (0, eD.normaliseGpuVendor)(dD) ? null : ((0, eD.seedGpuVendor)(dD), (0, nD.l)() ? "webgl_default" : UJ((0, UD.d)(), function(DD, JD, FD) {
+           return FD !== lD || "" !== DD && !(0, xD.o)(DD, lD) ? (0, xD.i)(DD, JD) : lD
+         }(dD, null !== (kD = null === (sD = DD.info) || void 0 === sD ? void 0 : sD.architecture) && void 0 !== kD ? kD : "", (0, xD.q)()), hD.siteUsed))
+       }))
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L79-L82` → after: `L186-L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L186-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/285.js#L186-L203) · [Before (L79-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/285.js#L79-L82)

```diff
-       return "object" === typeof pp && null !== pp && ("earth" === pp.type || Object.entries(pp).every((pp => {
-         let [op, gp] = pp;
-         return "type" === op || zp(gp)
-       })))
+       return eJ((() => {
+         var JD;
+         const FD = function(DD, JD, FD) {
+           const kD = JD.architecture.toLowerCase(),
+             sD = DD => "" === kD || DD.includes(kD);
+           if ("windows" !== DD || "amd" !== (0, eD.normaliseGpuVendor)(JD.vendor) || ![...DJ.values()].some(sD)) return !1;
+           const xD = FD(),
+             dD = null === xD ? void 0 : (0, UD.f)(xD.renderer),
+             uD = void 0 === dD ? void 0 : DJ.get(dD);
+           return void 0 !== uD && sD(uD)
+         }(null !== (JD = (0, eD.pageOperatingSystem)()) && void 0 !== JD ? JD : "other", DD, (() => {
+           var DD;
+           return null !== (DD = (0, cD.q)()) && void 0 !== DD ? DD : (0, cD.E)()
+         }));
+         if (!FD) return null;
+         const sD = yD.e.vega_igpu_webgpu_v1;
+ ... (2 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L91-L100` → after: `L206-L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L206-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/285.js#L206-L212) · [Before (L91-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/285.js#L91-L100)

```diff
-     function jp(pp) {
-       var op, gp;
-       if (pp.includes("\\") || Dp.test(pp)) return !0;
-       const Zp = [...pp.matchAll(ap)];
-       return Zp.length !== (null !== (op = null === (gp = pp.match(Bp)) || void 0 === gp ? void 0 : gp.length) && void 0 !== op ? op : 0) || !Zp.every((pp => {
-         var op, gp, Zp;
-         let {
-           groups: Tp
-         } = pp;
-         return function(pp) {
+     function uJ() {
+       var DD;
+       return {
+         gpu: null !== (DD = navigator.gpu) && void 0 !== DD ? DD : null,
+         webgl2: YD.f,
+         webgl1: () => function(DD) {
+           let JD, FD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : VD.c;
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L102-L105` → after: `L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/285.js#L214) · [Before (L102-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/285.js#L102-L105)

```diff
-             return Ip.every((op => {
-               const gp = new URL(pp, op);
-               return "data:" === gp.protocol || lp.has(gp.origin) || bp.has(gp.href)
-             }))
+             JD = DD.getContext("webgl")
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L107` → after: `L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/285.js#L216) · [Before (L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/285.js#L107)

```diff
-             return !1
+             JD = null
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L109-L110` → after: `L218-L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L218-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/285.js#L218-L297) · [Before (L109-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/285.js#L109-L110)

```diff
-         }(null !== (op = null !== (gp = null !== (Zp = null === Tp || void 0 === Tp ? void 0 : Tp.doubleQuoted) && void 0 !== Zp ? Zp : null === Tp || void 0 === Tp ? void 0 : Tp.singleQuoted) && void 0 !== gp ? gp : null === Tp || void 0 === Tp ? void 0 : Tp.unquoted) && void 0  … [truncated]
-       }))
+           if (null === JD) return [aD];
+           const kD = [];
+           try {
+             for (const sD of FD.extensions) null === JD.getExtension(sD) && kD.push(sD);
+             for (const [sD, UD] of Object.entries(FD.limits)) {
+               const DD = JD[sD],
+                 FD = "number" === typeof DD ? JD.getParameter(DD) : null;
+               ("number" !== typeof FD || FD < UD) && kD.push(`limit:${sD}`)
+             }
+             const DD = JD.getShaderPrecisionFormat(JD.VERTEX_SHADER, JD.HIGH_FLOAT);
+             (null === DD || DD.precision < FD.vertexHighFloatBits) && kD.push("precision:vertex_high_float")
+           } catch {
+             kD.push(RD)
+           }
+           try {
+             var sD;
+ ... (64 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L113-L117` → after: `L300-L302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L300-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/285.js#L300-L302) · [Before (L113-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/285.js#L113-L117)

```diff
-     function qp(pp) {
-       var op, gp, Zp, Tp, Dp, ap, Bp;
-       const Ip = [...Object.values(null !== (op = pp.textureOverrides) && void 0 !== op ? op : {}), ...Object.values(null !== (gp = pp.modelOverrides) && void 0 !== gp ? gp : {})],
-         lp = [...Object.values(null !== (Zp = null === (Tp = pp.customCss) || void 0 === Tp ? void 0 : Tp.fontFaces) && void 0 !== Zp ? Zp : {}), ...Object.values(null !== (Dp = null === (ap = pp.customCss) || void 0 === ap ? void 0 : ap.classStyles) && void 0 !== Dp ? Dp : {})]. … [truncated]
-       return !Ip.every(zp) || !Object.values(null !== (Bp = pp.skyBoxes) && void 0 !== Bp ? Bp : {}).every(Op) || lp.some((pp => "string" === typeof pp && jp(pp)))
+     function pJ() {
+       var DD, JD;
+       return null !== (DD = null === (JD = tJ(!(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0])) || void 0 === JD ? void 0 : JD.asked) && void 0 !== DD ? DD : null
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L120-L123` → after: `L306-L314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L306-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/285.js#L306-L314) · [Before (L120-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/285.js#L120-L123)

```diff
-     function Cp(pp, op) {
-       if (null === pp || "player" === op || !qp(pp)) return pp;
-       const gp = {
-         ...pp
+     function jJ() {
+       return zJ
+     }
+ 
+     function tJ() {
+       let DD = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
+       if ((0, uD.n)("render") && "webgl1" === (0, uD.j)("renderer")) return {
+         asked: "webgl1",
+         from: "debug"
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L125-L135` → after: `L316-L331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L316-L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/285.js#L316-L331) · [Before (L125-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/285.js#L125-L135)

```diff
-       return pp.textureOverrides && (gp.textureOverrides = Up(pp.textureOverrides, zp, "texture")), pp.modelOverrides && (gp.modelOverrides = Up(pp.modelOverrides, zp, "model")), pp.skyBoxes && (gp.skyBoxes = Up(pp.skyBoxes, Op, "sky")), pp.customCss && (gp.customCss = function(p … [truncated]
-         const op = pp => Up(pp, (pp => "string" === typeof pp && !jp(pp)), "CSS"),
-           {
-             fontFaces: gp,
-             classStyles: Zp
-           } = ip(pp) ? pp : {},
-           Tp = {};
-         for (const [zp, Op] of Object.entries(ip(Zp) ? Zp : {})) Tp[zp] = op(Op);
-         return {
-           fontFaces: (Array.isArray(gp) ? gp : []).map(op),
-           classStyles: Tp
+       const JD = [
+         ["url", () => new URLSearchParams(window.location.search).get(jD.e)],
+         ["key", () => GD.h.getItem(jD.f)],
+         ["legacy", () => {
+           const JD = localStorage.getItem(ND);
+           return null !== JD && DD && localStorage.removeItem(ND), "1" === JD ? "webgl2" : null
+         }]
+       ];
+       for (const [FD, kD] of JD) {
+         let DD = null;
+         try {
+           DD = hJ(kD())
+         } catch {}
+         if (null !== DD) return {
+           asked: DD,
+           from: FD
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L137` → after: `L333-L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L333-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/285.js#L333-L334) · [Before (L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/285.js#L137)

```diff
-       }(pp.customCss)), gp
+       }
+       return null
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L141` → after: `L338-L342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L338-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/285.js#L338-L342) · [Before (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/285.js#L141)

```diff
-       return "object" === typeof pp && null !== pp && !Array.isArray(pp)
+       try {
+         return DD()
+       } catch {
+         return null
+       }
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L144-L155` → after: `L345-L349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L345-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/285.js#L345-L349) · [Before (L144-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/285.js#L144-L155)

```diff
-     function Up(pp, op, gp) {
-       const Zp = Object.entries(ip(pp) ? pp : {}),
-         Tp = Zp.filter((pp => {
-           let [, gp] = pp;
-           return !op(gp)
-         }));
-       if (Tp.length > 0) {
-         const pp = Tp.map((pp => {
-           let [op] = pp;
-           return op
-         }));
-         console.warn(`Ignoring a custom game texture pack's ${gp} files that name another site: ${pp.join(", ")}`)
+     function yJ(DD) {
+       try {
+         return DD()
+       } catch {
+         return !1
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L162-L250` → after: `L352-L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L352-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/285.js#L352-L379) · [Before (L162-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/285.js#L162-L250)

```diff
-   },
-   55603: (pp, op, gp) => {
-     gp.d(op, {
-       c: () => qp,
-       e: () => dp,
-       h: () => rp
-     });
-     var Zp = gp(792),
-       Tp = gp(2994),
-       zp = gp(6010),
-       Op = gp(6018),
-       Dp = gp(38619),
-       ap = gp(38616),
-       Bp = gp(55597),
-       Ip = gp(43193),
-       lp = gp(43186),
- ... (73 more removed lines; see GitHub link above)
+ 
+     function hJ(DD) {
+       return "lite" === DD ? "webgpu" : "webgl2" === DD || "babylon" === DD ? "webgl" : null
+     }
+ 
+     function rJ(DD) {
+       return "none" === DD || "compatibility_mode" === DD
+     }
+     async function GJ() {
+       let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : uJ();
+       const JD = await async function(DD) {
+         var JD, FD, kD;
+         const sD = SJ(DD),
+           {
+             source: UD
+           } = sD,
+ ... (12 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L252-L253` → after: `L381-L383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L381-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/285.js#L381-L383) · [Before (L252-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/285.js#L252-L253)

```diff
-           }
-         }(2e4);
+           };
+         if (!("gpu" in sD)) return pD(sD.refused);
+         let zD;
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L255-L265` → after: `L385-L389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L385-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/285.js#L385-L389) · [Before (L255-L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/285.js#L255-L265)

```diff
-           const pp = await Promise.race([op.packKey(ap), qp.passed]);
-           if (null !== pp && this.onGamePack && this.state.gameSource === pp) return void Dp();
-           if (null !== pp && pp === this.skippedKey) return void(this.Eb || this.picks !== zp || this.usePlayerPack());
-           lp = null === pp ? null : await Promise.race([Cp(ap, pp, op), qp.passed])
-         } catch (rp) {
-           const pp = !this.Eb && this.picks === zp && this.holdsOtherGamePack(ap);
-           this.host.warn(`the texture pack of ${ap} didn't load: ${pp?"the player's own shows":"the pack in play stays"}`, rp), pp && this.usePlayerPack(), Dp(), jp = {
-             error: rp
-           }
-         } finally {
-           qp.clear()
+           zD = await (0, bD.i)((0, CD.j)(sD.gpu, {
+             compatibility: LJ(DD, sD)
+           }), QJ, `requestAdapter didn't settle in ${QJ/1e3} s`)
+         } catch {
+           return pD("adapter_error")
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L267-L278` → after: `L391-L435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L391-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/285.js#L391-L435) · [Before (L267-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/285.js#L267-L278)

```diff
-         if (null !== jp) return void(Op() || this.isUsingCustomGameTexturePack(ap) || !await this.retryAfterFailure(ap, jp.error) || Op() || await this.packForGame(pp, op, void 0, Tp));
-         if (Op()) return void Dp();
-         null !== lp && (0, Bp.h)(lp.pack) && (this.host.warn(`the texture pack of ${ap} names files on other sites: the player's own shows`, null), lp = null);
-         const ip = null !== lp && null !== this.playerPack && (0, bp.b)(lp.pack, this.playerPack),
-           Up = null === lp || ip || await this.confirmed(lp.pack, ap) ? null : lp.key;
-         Op() ? Dp() : (null !== Up && (this.skippedKey = Up, lp = null), null === lp ? this.usePlayerPack() : (this.onGamePack = !0, this.change({
-           pack: lp.pack,
-           gameSource: lp.key
-         }, !0)))
-       }
-       endGamePack() {
-         this.picks++, this.usePlayerPack()
+         if ("string" === typeof zD) return pD(zD);
+         const {
+           adapter: jD,
+           compatibility: tD
+         } = zD, eD = (0, CD.c)(jD);
+         if ((0, CD.f)(jD)) return pD("software_adapter", eD);
+         const yD = DD.windows() && sJ((0, xD.i)(eD.vendor, eD.architecture));
+         if (DD.storeHoldbackSpared(yD), uD && !yD) return pD("webgl_holdback");
+         const hD = DD.intelGen9(jD);
+         DD.storeIntelGen9Verdict(hD);
+         const rD = hD ? null : DD.gpuClassWebGlArm(jD);
+         DD.storeGpuClassVerdict(null !== rD && void 0 !== rD && rD);
+         const GD = DD.webGlDefaultFamily(eD);
+         if (DD.storeWebGlDefaultFamilyVerdict(GD), dD && DD.oldIntelDriver(jD)) return pD("old_intel_driver", eD);
+         const BD = pD(null !== (JD = BJ(UD, {
+             intelGen9: hD,
+ ... (29 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L280-L281` → after: `L437-L493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L437-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/285.js#L437-L493) · [Before (L280-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/285.js#L280-L281)

```diff
-       holdsOtherGamePack(pp) {
-         return this.onGamePack && "" !== this.state.gameSource && !this.isUsingCustomGameTexturePack(pp)
+     }
+ 
+     function BJ(DD, JD, FD) {
+       let {
+         intelGen9: kD,
+         webGlArm: sD,
+         webGlDefaultFamily: UD
+       } = JD;
+       return "default" !== DD ? null : kD && FD.intelGen9OnWebGl() ? "intel_gen9" : null !== sD && FD.gpuClassOnWebGl(sD) ? "gpu_class_webgl" : UD ? "gpu_wasm_arm" : null
+     }
+ 
+     function LJ(DD, JD) {
+       let {
+         source: FD
+       } = JD;
+       return "pack" === FD || "claim" === FD ? void 0 : (0, ED.m)(FD, DD.defaultCompatibility)
+ ... (41 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L283-L290` → after: `L495-L503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L495-L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/285.js#L495-L503) · [Before (L283-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/285.js#L283-L290)

```diff
-       async confirmed(pp, op) {
-         const gp = this.confirmGamePack;
-         if (null === gp) return !0;
-         try {
-           return await gp(pp, op)
-         } catch (Zp) {
-           return this.host.warn(`the texture pack prompt of ${op} failed: the pack is skipped`, Zp), !1
-         }
+     }
+     let fJ = !1;
+     async function nJ(DD) {
+       let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : uJ();
+       if (null === DD) return null;
+       const FD = await GJ(JD);
+       return fJ = !("missing" in FD) && "webgpu" === FD.backend && "claim" === FD.source, "missing" in FD ? FD : {
+         ...FD,
+         load: DD[FD.backend]
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L292` → after: `L505-L515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L505-L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/285.js#L505-L515) · [Before (L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/285.js#L292)

```diff
-       async retryAfterFailure(pp, op) {
+     }
+     async function qJ(DD, JD) {
+       let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : uJ().gpu,
+         kD = arguments.length > 3 ? arguments[3] : void 0;
+       if ("webgpu" !== DD.backend) return !1;
+       const sD = YJ(DD, JD, "indirectDraws", "off", "on");
+       if (null !== sD) return sD;
+       if ("vega_webgpu_no_indirect" === DD.vegaArm) return !0;
+       if (null !== DD.adapter && (0, LD.o)(DD.adapter, kD)) return !0;
+       if (null === FD) return !1;
+       try {
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L294-L300` → after: `L517-L522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L517-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/285.js#L517-L522) · [Before (L294-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/285.js#L294-L300)

```diff
-         const Zp = null === (gp = this.confirmGamePack) || void 0 === gp ? void 0 : gp.failed;
-         if (void 0 === Zp) return !1;
-         try {
-           return await Zp(pp, op)
-         } catch (op) {
-           return this.host.warn(`the texture pack failure prompt of ${pp} failed: the pack is skipped`, op), !1
-         }
+         const DD = await (0, bD.i)(FD.requestAdapter({
+           powerPreference: "low-power"
+         }).then((async DD => (null !== DD && await (0, CD.e)(DD), DD))), QJ, `the low-power requestAdapter didn't settle in ${QJ/1e3} s`);
+         return (0, LD.o)(null !== (UD = null === DD || void 0 === DD ? void 0 : DD.info) && void 0 !== UD ? UD : {}, kD)
+       } catch (xD) {
+         return xD instanceof bD.e
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L302-L307` → after: `L524-L610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L524-L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/285.js#L524-L610) · [Before (L302-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/285.js#L302-L307)

```diff
-       async readPlayerPack() {
-         let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
-         if (null !== pp && this.ownAnnouncements.delete(pp)) return;
-         await this.ready;
-         const op = this.ownChanges;
-         let gp;
+     }
+ 
+     function IJ(DD, JD, FD) {
+       let kD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, eD.pageOperatingSystem)();
+       if ("webgpu" !== DD.backend) return !1;
+       const sD = YJ(DD, JD, "terrainFetch", "texture", "storage");
+       return null !== sD ? sD : null !== DD.adapter && ((0, LD.j)(DD.adapter, FD) || (0, LD.g)(DD.adapter, kD))
+     }
+ 
+     function cJ(DD, JD) {
+       if ("webgpu" !== DD.backend) return !1;
+       const FD = YJ(DD, JD, "skyOrder", "early", "last");
+       return null !== FD ? FD : null !== DD.adapter && (0, xD.i)(DD.adapter.vendor, DD.adapter.architecture) === PD
+     }
+     const CJ = new Set(["android", "chrome_os", "linux"]);
+ 
+ ... (71 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L309-L311` → after: `L612-L620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L612-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/285.js#L612-L620) · [Before (L309-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/285.js#L309-L311)

```diff
-           gp = await this.host.store.getItem(Op.c, !0)
-         } catch (Tp) {
-           return void this.host.warn("the stored texture pack didn't read again: the pack in play stays", Tp)
+           const kD = "start_failed" === DD || "pipeline_failed" === DD,
+             sD = (0, MD.g)(DD, FD),
+             UD = JD.turnOffWebGpuAfterDeviceLoss(kD ? "visible" : (0, BD.p)((0, rD.j)()), kD, sD);
+           return fJ && (0, pD.q)("webgpuLoss"), JD.isWebGpuOffAfterLoss() && "webgpu" === hJ(GD.h.getItem(jD.f)) && GD.h.removeItem(jD.f), (0, uD.n)("webgpuloss") && (0, zD.d)((JD => {
+             var FD;
+             JD.noteWebGpuLoss("wasm", UD ? DD : `${DD}, which storage didn't keep`, null !== (FD = sD.message) && void 0 !== FD ? FD : null)
+           })), UD
+         } catch {
+           return !1
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L313-L318` → after: `L622-L636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L622-L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/285.js#L622-L636) · [Before (L313-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/285.js#L313-L318)

```diff
-         if (this.Eb || this.ownChanges !== op) return;
-         const Zp = Up(gp);
-         (0, bp.c)(Zp, this.playerPack) || (this.ownChanges++, this.setOwn(Zp), this.onGamePack || this.change({
-           pack: Zp,
-           gameSource: null
-         }, !1))
+       }(DD, dD.e, FD) ? null : "storage won't keep WebGPU off" : "the URL asks for WebGPU"
+     }
+     const RJ = "framePacing";
+ 
+     function HJ(DD, JD) {
+       const FD = EJ("webgpu" === (null === JD || void 0 === JD ? void 0 : JD.backend) ? JD : null, DD, RJ, (DD => /^\d{1,9}$/.test(DD)));
+       return null !== FD ? Number(FD) : "webgpu" === (null === JD || void 0 === JD ? void 0 : JD.backend) && "vega_webgpu_pacing" === JD.vegaArm ? JJ : void 0
+     }
+ 
+     function oJ() {
+       let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window.location.search;
+       try {
+         return "webgpu" === hJ(new URLSearchParams(DD).get(jD.e))
+       } catch {
+         return !1
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L320-L321` → after: `L638-L680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L638-L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/285.js#L638-L680) · [Before (L320-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/285.js#L320-L321)

```diff
-       joinedWithout() {
-         this.picks++
+     }
+ 
+     function gJ(DD) {
+       return !!vJ(DD) || DD instanceof Error && !(DD instanceof WebAssembly.RuntimeError) && DD.message.startsWith(`${ZD.n.RenderSurfaceUnusable}:`)
+     }
+ 
+     function vJ(DD) {
+       const {
+         name: JD,
+         message: FD
+       } = null !== DD && void 0 !== DD ? DD : {};
+       return "InvalidStateError" === JD && "string" === typeof FD && FD.startsWith("GPUDevice.")
+     }
+ 
+     function PJ(DD) {
+       const JD = DD;
+ ... (27 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L323-L324` → after: `L682-L689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L682-L689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/285.js#L682-L689) · [Before (L323-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/285.js#L323-L324)

```diff
-       dispose() {
-         this.Eb = !0, this.listeners.clear()
+     }
+     async function WJ(DD, JD, FD, kD, sD, UD) {
+       if ("function" !== typeof DD.PDD) throw new Error("this core has no set_renderer");
+       const xD = await wJ(JD, OJ, FD, sD, kD, UD);
+       try {
+         DD.PDD(xD)
+       } catch (dD) {
+         throw AJ(xD), dD
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L326-L341` → after: `L691-L743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L691-L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/285.js#L691-L743) · [Before (L326-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/285.js#L326-L341)

```diff
-       async readStored() {
-         const {
-           store: pp,
-           warn: op
-         } = this.host;
-         await Promise.all([!1 === this.host.oneShot ? void 0 : (0, ap.d)(pp, !0, (pp => {
-           op("the custom game's texture pack wasn't removed from storage", pp)
-         })).then((pp => {
-           this.takeOneShot(pp)
-         }), (pp => {
-           op("the custom game's texture pack didn't read: the player's own shows", pp)
-         })), pp.getItem(Op.c, !0).then((pp => {
-           this.takeStoredOwn(pp)
-         }), (pp => {
-           op("the stored texture pack didn't read: the default pack shows", pp), this.takeStoredOwn(null)
-         }))]), this.update()
+     }
+ 
+     function AJ(DD) {
+       try {
+         DD.free()
+       } catch {}
+     }
+   },
+   41407: (DD, JD, FD) => {
+     FD.d(JD, {
+       c: () => kD
+     });
+     const kD = {
+       extensions: ["ANGLE_instanced_arrays", "OES_vertex_array_object", "OES_element_index_uint", "OES_standard_derivatives"],
+       limits: {
+         MAX_VERTEX_ATTRIBS: 16,
+ ... (37 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L343-L347` → after: `L745-L760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L745-L760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/285.js#L745-L760) · [Before (L343-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/285.js#L343-L347)

```diff
-       takeOneShot(pp) {
-         var op;
-         null === pp || this.Eb || this.changes > 0 || this.picks > 0 || ((0, Bp.h)(pp.pack) ? this.host.warn("the custom game's texture pack names files on other sites: the player's own shows", null) : (this.onGamePack = !0, this.state = {
-           pack: pp.pack,
-           gameSource: null !== (op = pp.source) && void 0 !== op ? op : ""
+       waitForRestore() {
+         if (null === this.target) return Promise.resolve("no_loss_event");
+         const DD = Date.now();
+         return new Promise((JD => {
+           let FD = null;
+           const sD = DD => {
+               this.wake = null, null !== FD && clearTimeout(FD), JD(DD)
+             },
+             UD = () => {
+               if (this.restoredSeen) return void sD("restored");
+               null !== FD && clearTimeout(FD);
+               const JD = Date.now() - DD,
+                 xD = this.lossSeen ? kD : 1e3;
+               JD >= xD ? sD(this.lossSeen ? "not_restored" : "no_loss_event") : FD = setTimeout(UD, xD - JD)
+             };
+           this.wake = UD, UD()
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L350-L374` → after: `L763-L765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L763-L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/285.js#L763-L765) · [Before (L350-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/285.js#L350-L374)

```diff
-       takeStoredOwn(pp) {
-         if (this.playerPicked || this.Eb) return;
-         if (this.ownChanges++, this.setOwn(Up(pp)), this.onGamePack) return;
-         const op = {
-           pack: this.playerPack,
-           gameSource: null
-         };
-         0 === this.changes ? this.state = op : this.change(op, !1)
-       }
-       async update() {
-         const pp = this.playerPack,
-           op = null === pp || void 0 === pp ? void 0 : pp.metaData.id;
-         if (!pp || !op || !this.host.fetchLatest || op === Tp.e || op === Tp.o.CUSTOM) return;
-         const gp = Tp.q[op];
-         if (void 0 === gp || pp.metaData.version >= gp) return;
-         let Zp;
- ... (9 more removed lines; see GitHub link above)
+       stop() {
+         var DD, JD;
+         this.wake = null, null === (DD = this.target) || void 0 === DD || DD.removeEventListener("webglcontextlost", this.onLost), null === (JD = this.target) || void 0 === JD || JD.removeEventListener("webglcontextrestored", this.onRestored)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L376-L378` → after: `L767-L893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L767-L893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/285.js#L767-L893) · [Before (L376-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/285.js#L376-L378)

```diff
-       announce() {
-         const pp = (0, Dp.c)();
-         null !== pp && this.ownAnnouncements.add(pp)
+     }
+   },
+   41432: (DD, JD, FD) => {
+     FD.d(JD, {
+       d: () => zD,
+       e: () => uD,
+       f: () => pD,
+       g: () => eD,
+       j: () => tD,
+       m: () => jD,
+       q: () => hD,
+       r: () => yD
+     });
+     var kD = FD(916),
+       sD = FD(105);
+     const UD = 1,
+ ... (111 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L380-L386` → after: `L895-L917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L895-L917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/285.js#L895-L917) · [Before (L380-L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/285.js#L380-L386)

```diff
-       setOwn(pp) {
-         this.playerPack = pp;
-         for (const gp of [...this.ownListeners]) try {
-           gp()
-         } catch (op) {
-           this.host.warn("a texture pack listener threw", op)
-         }
+     }
+ 
+     function KD() {
+       let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
+           ...(0, eD.j)(),
+           override: () => (0, eD.U)(!1)
+         },
+         JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mD;
+       try {
+         const FD = JD();
+         if (null === FD) return !1;
+         const kD = (0, eD.Mb)(DD);
+         if (!("gpu" in kD) || kD.heldBack && (!DD.windows() || !(0, eD.r)(FD.family))) return !1;
+         if ("windows" === FD.os && "qualcomm" === FD.vendor && void 0 === (0, eD.k)(DD, kD)) return !1;
+         const sD = "windows" === FD.os && "intel_gen9" === FD.family,
+           UD = {
+ ... (7 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L388-L392` → after: `L919-L937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L919-L937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/285.js#L919-L937) · [Before (L388-L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/285.js#L388-L392)

```diff
-       usePlayerPack() {
-         this.onGamePack && this.change({
-           pack: this.playerPack,
-           gameSource: null
-         }, !1)
+     }
+     var ED = FD(41496),
+       YD = FD(2188),
+       MD = FD(1021);
+ 
+     function ND(DD, JD) {
+       let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
+       switch (DD) {
+         case "override":
+           return `override:${null!==JD&&void 0!==JD?JD:"unknown"}`;
+         case "setting":
+           return `setting:${(0,MD.g)(!1,FD)}`;
+         case "claim":
+           return "claim:diag";
+         case "pack":
+         case "default":
+ ... (3 more added lines; see GitHub link above)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L394` → after: `L939-L996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L939-L996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/285.js#L939-L996) · [Before (L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/285.js#L394)

```diff
-       async storePlayerPack(pp) {
+     }
+     var aD = FD(41437);
+     const RD = "wasmJoinBuild";
+     let HD = null,
+       oD = null,
+       gD = null;
+ 
+     function vD(DD) {
+       gD = DD
+     }
+     let PD = !1;
+ 
+     function lD() {
+       PD = !0
+     }
+ 
+ ... (42 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L396-L405` → after: `L998-L1008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L998-L1008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/285.js#L998-L1008) · [Before (L396-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/285.js#L396-L405)

```diff
-           return null === pp ? (await this.host.store.removeItem(Op.c), !0) : await this.host.store.setItem(Op.c, pp)
-         } catch (op) {
-           return this.host.warn("the texture pack wasn't stored: it shows until the page reloads", op), !1
-         }
-       }
-       change(pp, op) {
-         if (!this.Eb) {
-           this.changes++, this.onGamePack = op, this.state = pp;
-           for (const pp of [...this.listeners.keys()]) this.deliver(pp)
-         }
+           localStorage.removeItem("wasmClientMisdrawnGpu"), localStorage.removeItem("wasmClientGameGpu")
+         } catch {}(0, pD.l)(), HD = (0, tD.l)().then((() => (0, eD.M)(cD.d))).then((DD => (jD.d.notePick(DD, (0, xD.pageOperatingSystem)()), function(DD) {
+           if (null !== DD && !("missing" in DD) && "not_requested" === DD.reason) try {
+             (0, YD.h)({
+               id: "device.webgpu_not_requested",
+               value: ND(DD.source, (0, eD.R)())
+             })
+           } catch (JD) {
+             console.error("Failed to report device.webgpu_not_requested", JD)
+           }
+         }(DD), null === DD || (0, eD.z)(DD) || (oD = CD.c[DD.backend], sD.e.followGameGpu("webgpu" === DD.backend ? DD.adapter : null), "webgpu" === DD.backend && (0, ED.d)()), DD)))
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L407-L409` → after: `L1010-L1037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR1010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L1010-L1037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/285.js#L1010-L1037) · [Before (L407-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/285.js#L407-L409)

```diff
-       deliver(pp) {
-         if (!this.Eb && this.listeners.has(pp) && this.listeners.get(pp) !== this.state) {
-           this.listeners.set(pp, this.state);
+       return HD
+     }
+ 
+     function dJ() {
+       return oD
+     }
+ 
+     function uJ(DD) {
+       return DD ? DD.load() : Promise.resolve().then((function() {
+         var DD = new Error("Cannot find module '@bloxd/wasm/client'");
+         throw DD.code = "MODULE_NOT_FOUND", DD
+       })).then((DD => DD.bloxdWasmClient))
+     }
+ 
+     function pJ(DD) {
+       zD.h.setItem(RD, DD)
+ ... (12 more added lines; see GitHub link above)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L411` → after: `L1039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR1039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L1039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/285.js#L1039) · [Before (L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/285.js#L411)

```diff
-             pp(this.state)
+             return (0, eD.Fb)((0, xD.getOperatingSystem)(), dD.q)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L413` → after: `L1041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR1041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L1041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/285.js#L1041) · [Before (L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/285.js#L413)

```diff
-             this.host.warn("a texture pack listener threw", op)
+             return console.warn("[bloxd-wasm-client] the WebGL1 guess failed: guessing WebGL2", DD), !1
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L415` → after: `L1043-L1137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR1043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L1043-L1137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/285.js#L1043-L1137) · [Before (L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/285.js#L415)

```diff
-         }
+         }() ? "webgl1" : "webgl"
+       }(DD) : "none" === FD ? null : "string" === typeof FD && void 0 !== (0, kD.b)(DD, FD) ? FD : (JD && console.warn(`[bloxd-wasm-client] the last join's build, ${JSON.stringify(FD)}, is none of this client's: guessing WebGL2's`), "webgl")
+     }
+     async function tJ() {
+       if (null === cD.d) return uJ(null);
+       const DD = jJ(cD.d, !0);
+       return null === DD ? null : cD.d[DD]()
+     }
+ 
+     function eJ() {
+       if (null !== HD || null === cD.d) return;
+       const DD = jJ(cD.d, !1);
+       ("webgl" === DD || "webgpu" === DD && (0, dD.t)()) && (0, aD.c)()
+     }
+     let yJ = null,
+       hJ = null,
+ ... (79 more added lines; see GitHub link above)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L418-L430` → after: `L1140-L1163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR1140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L1140-L1163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/285.js#L1140-L1163) · [Before (L418-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/285.js#L418-L430)

```diff
-     async function Cp(pp, op, gp) {
-       const Zp = (0, ap.b)(await gp.fetchPack(op));
-       if (null !== Zp) return {
-         pack: Zp,
-         key: op
-       };
-       const Tp = await gp.packKey(pp);
-       if (null === Tp) return null;
-       const zp = (0, ap.b)(await gp.fetchPack(Tp));
-       if (null === zp) throw new Error(`no texture pack at ${Tp}`);
-       return {
-         pack: zp,
-         key: Tp
+   },
+   41441: (DD, JD, FD) => {
+     FD.d(JD, {
+       b: () => pD,
+       d: () => dD,
+       g: () => zD,
+       h: () => xD
+     });
+     var kD = FD(1001),
+       sD = FD(1015);
+     let UD;
+ 
+     function xD(DD) {
+       var JD;
+       const FD = UD;
+       return UD = void 0, null !== (JD = uD(DD)) && void 0 !== JD ? JD : FD
+ ... (8 more added lines; see GitHub link above)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L435` → after: `L1168-L1173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR1168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L1168-L1173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/285.js#L1168-L1173) · [Before (L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/285.js#L435)

```diff
-       return null === pp || pp.metaData.id === Tp.e
+       var JD;
+       const FD = null === DD || void 0 === DD || null === (JD = DD.B_) || void 0 === JD ? void 0 : JD.call(DD),
+         kD = null === DD || void 0 === DD ? void 0 : DD.e_();
+       if (void 0 === kD) return;
+       const sD = new Error(kD);
+       return void 0 !== FD && (sD.reason = FD), sD
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L439-L440` → after: `L1177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR1177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L1177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/285.js#L1177) · [Before (L439-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/285.js#L439-L440)

```diff
-       const op = (0, ap.b)(pp);
-       return ip(op) ? null : op
+       return DD instanceof Error ? DD : void 0
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L442-L448` → after: `L1179-L1249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR1179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L1179-L1249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/285.js#L1179-L1249) · [Before (L442-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/285.js#L442-L448)

```diff
-     async function rp(pp) {
-       let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : zp.b;
-       if (null === pp.pack) return null;
-       const {
-         packAssets: Zp
-       } = await Promise.all([gp.e(287), gp.e(59)]).then((() => gp(66146)));
-       return Zp(pp, op)
+ 
+     function zD(DD, JD) {
+       return "lost" !== DD && "frames_refused" !== DD ? {} : (0, kD.p)("frames_refused" === DD ? DD : null === JD || void 0 === JD ? void 0 : JD.reason, null === JD || void 0 === JD ? void 0 : JD.message)
+     }
+   },
+   41476: (DD, JD, FD) => {
+     FD.d(JD, {
+       c: () => xD,
+       d: () => UD
+     });
+     var kD = FD(41482);
+     const sD = new WeakSet;
+     const UD = {
+         webgpu: async () => (function() {
+           let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : globalThis.GPUAdapter;
+           if (void 0 === DD || sD.has(DD.prototype)) return;
+ ... (55 more added lines; see GitHub link above)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L452-L457` → after: `L1253-L1335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR1253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L1253-L1335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/285.js#L1253-L1335) · [Before (L452-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/285.js#L452-L457)

```diff
-       const op = (0, Op.t)();
-       return null === op ? () => {} : (op.onmessage = op => {
-         pp.readPlayerPack((0, Dp.f)(op.data))
-       }, () => {
-         op.close()
-       })
+       const JD = (0, sD.pageOperatingSystem)();
+       return null === JD ? null : function(DD, JD, FD) {
+         const sD = "software_adapter" === DD.reason ? null : DD.adapter,
+           UD = null === sD || "" === sD.vendor ? null : (0, kD.i)(sD.vendor, sD.architecture);
+         return null !== UD && "other_intel" !== UD ? UD : xD.has(JD) ? null : FD()
+       }(DD, JD, uD)
+     }
+   },
+   38580: (DD, JD, FD) => {
+     FD.d(JD, {
+       e: () => uD,
+       i: () => zD,
+       m: () => pD
+     });
+     var kD = FD(905),
+       sD = FD(105),
+ ... (67 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/286.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/286.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/286.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/286.js#L4)

```diff
-   38635: (pp, op, gp) => {
+   38704: (DD, JD, FD) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L6` → after: `L6-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L6-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/286.js#L6-L29) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/286.js#L6)

```diff
-       c: () => Cp,
+       d: () => UD
+     });
+     var kD = FD(6745),
+       sD = FD(6733);
+ 
+     function UD(DD) {
+       let {
+         children: JD,
+         showing: FD,
+         globallyUniqueKey: UD,
+         alwaysMountChildren: xD = !1,
+         doGameplayStartStopOnShow: dD = !0,
+         keepsMovement: uD = !1
+       } = DD;
+       return (0, sD.b)(!0, FD, UD, uD), (0, kD.b)(dD, FD), FD || xD ? JD : null
+     }
+ ... (8 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L8` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/286.js#L31) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/286.js#L8)

```diff
-       i: () => Up,
+       h: () => rD,
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L10` → after: `L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/286.js#L33) · [Before (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/286.js#L10)

```diff
-       o: () => Dp,
+       n: () => pD,
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L12` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/286.js#L35) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/286.js#L12)

```diff
-       u: () => ip,
+       t: () => jD,
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L14-L16` → after: `L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/286.js#L37) · [Before (L14-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/286.js#L14-L16)

```diff
-       A: () => jp,
-       E: () => ap,
-       I: () => lp
+       z: () => SD
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L18-L34` → after: `L39-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L39-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/286.js#L39-L47) · [Before (L18-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/286.js#L18-L34)

```diff
-     const Zp = 1179937895,
-       Tp = 1313821514;
-     class zp extends Error {
-       constructor(pp) {
-         super(`GLB refused: it ${pp}`), this.reason = pp, this.name = "GlbRefused"
-       }
-     }
-     class Op extends Error {
-       constructor(pp) {
-         super(pp), this.name = "GlbError"
-       }
-     }
-     class Dp extends Op {
-       constructor(pp, op, gp) {
-         super(`fetching ${pp} failed: ${0===op?gp:`${op} ${gp}`}`), this.status = op
-       }
- ... (1 more removed lines; see GitHub link above)
+     var kD = FD(66),
+       sD = FD(4812),
+       UD = FD(4261),
+       xD = FD(22),
+       dD = FD(6432);
+     const uD = 8,
+       pD = "InGameHeaderContainer",
+       zD = "TopRightElements",
+       jD = "TopRightAlerts";
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L37-L40` → after: `L50-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L50-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/286.js#L50-L92) · [Before (L37-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/286.js#L37-L40)

```diff
-       return Reflect.get(pp, "scene")
-     }
-     const Bp = 5130562,
-       Ip = "is not a binary glTF 2.0 file";
+       const [JD] = (0, sD.b)(), [FD, UD] = (0, kD.useState)(!1);
+       return (0, kD.useLayoutEffect)((() => {
+         if (!DD) return;
+         const JD = document.querySelector(`.${pD}`),
+           FD = document.querySelector(`.${zD}`),
+           kD = () => {
+             const kD = DD.getBoundingClientRect(),
+               sD = JD ? JD.getBoundingClientRect().right : 0,
+               xD = FD ? FD.getBoundingClientRect().left : window.innerWidth,
+               dD = kD.left < sD + uD,
+               pD = kD.right > xD - uD;
+             UD(dD || pD)
+           };
+         kD();
+         const sD = new ResizeObserver(kD);
+         return sD.observe(DD), JD && sD.observe(JD), FD && sD.observe(FD), () => {
+ ... (27 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L43-L55` → after: `L95-L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L95-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/286.js#L95-L273) · [Before (L43-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/286.js#L43-L55)

```diff
-       var op;
-       const gp = pp instanceof Uint8Array ? pp : new Uint8Array(pp),
-         Op = function(pp) {
-           const op = new DataView(pp.buffer, pp.byteOffset, pp.byteLength);
-           if (pp.byteLength < 20 || op.getUint32(0, !0) !== Zp || 2 !== op.getUint32(4, !0)) return null;
-           const gp = Math.min(op.getUint32(8, !0), pp.byteLength),
-             zp = op.getUint32(12, !0);
-           if (op.getUint32(16, !0) !== Tp || 20 + zp > gp) return null;
-           let Op;
-           try {
-             Op = JSON.parse((new TextDecoder).decode(pp.subarray(20, 20 + zp)))
-           } catch {
-             return null
+       return Array.from(DD.querySelectorAll(`:scope > .${dD.i} .NotificationToast`))
+     }
+ 
+     function qD(DD, JD) {
+       const FD = DD.getBoundingClientRect(),
+         kD = new DOMMatrixReadOnly(getComputedStyle(DD).transform).m41;
+       return FD.width > 0 && JD.left < FD.right - kD + uD && JD.right > FD.left - kD - uD
+     }
+     const ID = {
+       top: null,
+       bottom: null,
+       belowToasts: null
+     };
+ 
+     function cD(DD) {
+       let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : DD,
+ ... (163 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L57-L89` → after: `L275-L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L275-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/286.js#L275-L447) · [Before (L57-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/286.js#L57-L89)

```diff
-           return "object" === typeof Op && null !== Op ? {
-             json: Op,
-             jsonEnd: 20 + zp,
-             length: gp
-           } : null
-         }(gp);
-       if (null === Op) throw new zp(Ip);
-       const Dp = Op.json,
-         {
-           jsonEnd: ap,
-           length: lp
-         } = Op,
-         bp = new DataView(gp.buffer, gp.byteOffset, gp.byteLength);
-       let jp = -1,
-         qp = 0;
-       for (let Zp = ap; Zp < lp;) {
- ... (17 more removed lines; see GitHub link above)
+         }
+         this.dead = sD <= 0, this.dead && this.clearHits(), this.lastHealthPool = dD, this.maxHealth = xD, this.qs = sD > 0 ? sD / xD : 1, this.drawLow()
+       }
+       onHurt(DD, JD) {
+         if (this.syncHealth(), this.dead || !this.enabled) return;
+         const FD = Math.min(1, this.takeDamageFrac(JD) / .3);
+         null !== DD && this.parts.arcs && this.showArc(DD, FD), this.parts.edgeGlow && this.flashEdge(null === DD ? null : DD - this.cameraHeading, .4 + .6 * FD)
+       }
+       takeDamageFrac(DD) {
+         if (void 0 !== DD && this.maxHealth) return DD / this.maxHealth;
+         if (performance.now() - this.lastDrop.at >= 300) return .12;
+         const {
+           frac: JD
+         } = this.lastDrop;
+         return this.lastDrop = {
+           frac: 0,
+ ... (157 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L93-L299` → after: `L451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/286.js#L451) · [Before (L93-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/286.js#L93-L299)

```diff
-       const op = pp.slice(pp.indexOf(",") + 1),
-         gp = Uint8Array.fromBase64;
-       if (gp) return gp(op).buffer;
-       const Zp = atob(op),
-         Tp = new Uint8Array(Zp.length);
-       for (let zp = 0; zp < Zp.length; zp++) Tp[zp] = Zp.charCodeAt(zp);
-       return Tp.buffer
-     }
-     async function jp(pp) {
-       if (pp.startsWith("data:")) return bp(pp);
-       const op = await fetch(pp);
-       if (!op.ok) throw new Dp(pp, op.status, op.statusText);
-       try {
-         return await op.arrayBuffer()
-       } catch (gp) {
-         if (gp instanceof TypeError) throw new Dp(pp, 0, `its download was cut off: ${gp.message}`);
- ... (191 more removed lines; see GitHub link above)
+       return Math.max(0, Math.min(1, DD))
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L303-L307` → after: `L455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/286.js#L455) · [Before (L303-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/286.js#L303-L307)

```diff
-       const gp = Object.keys(op);
-       if (0 === gp.length) return null;
-       if (1 === gp.length) return ip(pp, gp[0], op[gp[0]]);
-       const Zp = gp.map((pp => `"${pp}" ${op[pp]}`)).join("; ");
-       return `Texture pack "${pp}": ${gp.length} models were not loaded (${Zp}). The default models are used instead.`
+       const FD = DD.indexOf(JD); - 1 !== FD && DD.splice(FD, 1)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/287.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/287.js` (19 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3)

#### 1. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L4-L8` → after: `L4-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L4-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/287.js#L4-L30) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/287.js#L4-L8)

```diff
-   38631: (pp, op, gp) => {
-     gp.d(op, {
-       d: () => Mp,
-       g: () => kp,
-       i: () => Lp
+   38742: (DD, JD, FD) => {
+     FD.r(JD), FD.d(JD, {
+       MAX_BLOCK_ID: () => kD,
+       armourReductionOf: () => oD,
+       clipSizeOf: () => HD,
+       creativeAltNames: () => uJ,
+       creativeCategoryOf: () => DJ,
+       creativeItemCategories: () => dD,
+       creativeItemCategoryIcons: () => uD,
+       creativeItemIds: () => AD,
+       dashImpulseOf: () => gD,
+       descriptionOf: () => ND,
+       displayNameOf: () => MD,
+       dropsNothing: () => lD,
+       enchantmentPerksOf: () => wD,
+       gunTypeOf: () => PD,
+ ... (11 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L10-L22` → after: `L32-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L32-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/287.js#L32-L36) · [Before (L10-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/287.js#L10-L22)

```diff
-     var Zp = gp(38635);
-     const Tp = {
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
+     const kD = 8832,
+       sD = "''WL&M3GT%cM)MK$YE1aM2'I+F+O_*c^*=%'%%%%%%%K>F>%%)K=H=%%[*W5_5['[R$ZW$S%[X&NH&L5C$W$5,KS&%]]&I%^Z&NM&b7TK$Y6G,Y>%M%M7P6$WD%Vc$LZ$OY$%+Q[&;S$/G$N&W%F$W%F$S$N&G'.F$c%`'1+%)41(1(+49$(2=b$/`N,RN,K/CO-%%%HK1Q0EC$O(''P`&O$%-%%^R2-*)&%;NV/ZT%IT%3XM$%%%%%_U$%b73.%%`-T-%%%%%%L … [truncated]
+       UD = "S-$SW$$R&$WX2$)$'$)$4$)$X*$I6$-$%$%$FU1$[U1$%%%$]5$b7$VY4$%$%$%$%$%$%$%$%$%$)$N+$EG&$ZT%$IT%$3$XM$$%$%$%$%$%$Z1$Y[$$SP1$'$'$'$-&+&%&)&4&1&(&1*(*+&4&9&$&(&2&=&E$&'&%&%&%&1%_%$XG4$%$D.$$$Uc&$S$$S$$S$$S$$S$$S$$S$&S$&S$$S$$S$$S$$S$$S$$S$$S$$^1$S$$]I($%$M/$+$N-$%$Z$$%$I6$3 … [truncated]
+       xD = "Crafting Table|Cauldron|Sign|Iron Nugget|Gold Nugget|Diamond Nugget|Moonstone Nugget|Iron Ingot|Gold Ingot|Draugr Knight Sword|Cooked Potato|Cooked Beef|Raw Lamb|Cooked Lamb|Gold Watermelon Stag Antlers|Bear Fur|Cave Golem Eye|Frost Golem Eye|Draugr Knight Heart|Fur B … [truncated]
+       dD = ["building", "colours", "nature", "decoration", "utility", "tools", "combat", "food", "mobs", "materials", "worldTools"],
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L24-L67` → after: `L38-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L38-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/287.js#L38-L52) · [Before (L24-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/287.js#L24-L67)

```diff
-         items: 1024,
-         perFile: 1024,
-         surfaces: 256,
-         few: 64,
-         bounds: 16,
-         attributeMembers: 32
-       },
-       Op = 1048576,
-       Dp = "is not a binary glTF 2.0 file",
-       ap = "loads data from outside the file",
-       Bp = new Set(["KHR_draco_mesh_compression", "KHR_materials_unlit", "KHR_texture_transform", "KHR_materials_specular", "KHR_materials_ior", "KHR_materials_anisotropy"]),
-       Ip = {
-         POSITION: "VEC3",
-         NORMAL: "VEC3",
-         TEXCOORD_0: "VEC2",
-         COLOR_0: "VEC4"
- ... (28 more removed lines; see GitHub link above)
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
+       };
+     var pD = FD(6027),
+       zD = FD(6030);
+     const jD = Object.freeze([]);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L70` → after: `L55-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L55-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/287.js#L55-L59) · [Before (L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/287.js#L70)

```diff
-       return pp.toLocaleString("en-US")
+       let JD = null;
+       return FD => {
+         var kD;
+         return JD ??= (0, zD.r)(DD, 10405), null !== (kD = JD[FD]) && void 0 !== kD ? kD : 0
+       }
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L74` → after: `L63-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L63-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/287.js#L63-L69) · [Before (L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/287.js#L74)

```diff
-       return pp > op ? `has ${ip(pp)} ${gp} (the limit is ${ip(op)})` : null
+       const kD = tD(DD);
+       let sD = null,
+         UD = [];
+       return DD => {
+         const xD = kD(DD);
+         if (0 !== xD) return null === sD && (sD = JD.split(zD.l), UD = new Array(sD.length)), UD[xD - 1] ??= FD(sD[xD - 1])
+       }
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L77-L78` → after: `L72-L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L72-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/287.js#L72-L73) · [Before (L77-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/287.js#L77-L78)

```diff
-     function rp(pp, op) {
-       return Number.isInteger(pp) && pp >= 0 && pp < (null !== op && void 0 !== op ? op : 0)
+     function yD(DD) {
+       return DD
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L82` → after: `L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/287.js#L77) · [Before (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/287.js#L82)

```diff
-       return Number.isInteger(pp) && pp >= 0
+       return DD === zD.d ? null : (0, zD.v)(DD)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L85-L86` → after: `L85-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L85-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/287.js#L85-L110) · [Before (L85-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/287.js#L85-L86)

```diff
-     function Vp(pp, op) {
-       return void 0 !== pp && (!Array.isArray(pp) || pp.length > op)
+     function fD(DD, JD, FD) {
+       SD !== (0, pD.j)() && (SD = (0, pD.j)(), BD.clear(), LD.clear());
+       let kD = DD.get(JD);
+       return void 0 === kD && (kD = FD(), void 0 !== kD && DD.set(JD, kD)), kD
+     }
+     const nD = eD("_$CW+###Y$#b'#%$=%/#I'%##7%))+%[%(#%9##%)(#%9(#%?(I$%'('%%('%%('%%('%#(%%%('%%('%%('%#(%%%('%#('%%('%%('%%('%%('%#(%%#(%%#(%%%('%#(%%%(#%I%##%%)M&%A)A%A)b&%b&(Q.%)(#%)(W%%#(1%#(-%#(#%#(Q$%#(G(%/(#%1('%I%$O&%+$+&3(-$%%+$+&3(-$%%+$+&3(-$%%+$+&3(-$?&#%#$3(-$+&#%#$ … [truncated]
+       qD = eD("J,##O$##$#%/$#%/$#%/$-%9$1%#$)%A$#%b&$1%-$[+%S%$%%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%9$M2#+%-$#%/$#%/$#%/$#%%$-&/$-%+$9%3$-%E$$b%%I%$A%#$%%=$b(&-$-&#%/$#%/$#%/$#%%$-&)%'$-%#$7%M'$E+%#$%%#$?%K)$5%#$-&#%%$#%+$#%/$#%/$#%/$#%%$-&Q$%#$-& … [truncated]
+       ID = eD(".IE,#%#%#%#%#%#%#%#%%%#%#%#%%%#%#%#", "30|20|16|1|2|5|7|12|8|100|21|24|22|75", Number),
+       cD = eD("&cW+#####%####################$#%#,#%#####,%&#)#,#.#%#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1$HD$'#*#/#,#&$8'#*#/#,#&$8'#*#/#,#&$8'#*#/#,#&$1'#*# … [truncated]
+       CD = eD("$TY,#######%#$J&($<($<($<($A($7($7($7(", "18|20|22|25|28", Number),
+       ZD = eD(">IE,#%#)$)%9$", "none|sniper", yD),
+       VD = eD("*IE,#%#%#%#%$%#)&%(%%%$%%)$)'%&", "semi_automatic|submachine|rifle|pistol|shotgun", yD),
+       bD = tD("]%__+#c&M.$4E2$44$44$44$49$4/$4/$4/$"),
+       TD = tD("$a&#$9$Z$K?$&;$$[($(c($6Y&$$)$$$$&G%$*$$$*$(V*$Z$V$$$#$$#$&+$$#$$%$$$$$$$$$$&$$$#$$($,E0$$T&$&V$$D$`-$(%$6*$$%$T$M$$$L%$6;$$$$$2$$W:$*D^%$$N%$BB$BB$BB$BB$BB$BB$BB$BB$BB$BB$BB$2O'$2*$2*$2*$2*$2*$2*$2*$2*$2*$:*$0=$&^$$$N$$(Q$$$]$$.#$&6$$K%$:.$*I$$*&$*S+$V$,$H&&$.G)$" … [truncated]
+       iD = eD("$VW+#######%#$ZD$$#%#&#'%(#$#%#&#'%(#$#%#&#'%(#$#%#&#'%(#$#%#&#'%(#$#%#&#'%($]$(.1($'(.1($'(.1($'(.1($2(.+($((.+($((.+($((.+($C&($@$", "1|2|3|4|5", (DD => "" === DD ? null : Number(DD))),
+       mD = eD("$F(#$%$$&#$)%$)%$0$$,$$%$$&$$6$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$@$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$'$$I$%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$.#$'&$'&$'&$'&$'&$'&$'&$'&$'&$'&$' … [truncated]
+ ... (10 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L89-L90` → after: `L113-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L113-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/287.js#L113-L118) · [Before (L89-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/287.js#L89-L90)

```diff
-     function vp(pp, op) {
-       return "object" === typeof pp && null !== pp && Object.keys(pp).length > op
+     function ND(DD) {
+       const JD = GD(DD);
+       return null !== JD ? JD : fD(LD, DD, (() => {
+         var JD;
+         return null !== (JD = (0, zD.w)(MD(DD))) && void 0 !== JD ? JD : void 0
+       }))
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L94-L95` → after: `L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/287.js#L122) · [Before (L94-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/287.js#L94-L95)

```diff
-       var op;
-       return `${pp.normalized?"normalized ":""}${null!==(op=Zp.f[pp.componentType])&&void 0!==op?op:pp.componentType} ${pp.type}`
+       return nD(DD)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L99-L103` → after: `L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/287.js#L126) · [Before (L99-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/287.js#L99-L103)

```diff
-       const op = op => {
-         var gp;
-         return null !== (gp = pp[op]) && void 0 !== gp ? gp : -1
-       };
-       return 255 === op(0) && 216 === op(1) ? "JPEG" : 82 === op(0) && 73 === op(1) && 87 === op(8) && 69 === op(9) ? "WebP" : 171 === op(0) && 75 === op(1) && 84 === op(2) && 88 === op(3) ? "KTX2" : "non-PNG"
+       return qD(DD)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L107` → after: `L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/287.js#L130) · [Before (L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/287.js#L107)

```diff
-       return pp.length >= 24 && [137, 80, 78, 71, 13, 10, 26, 10].every(((op, gp) => pp[gp] === op)) && 73 === pp[12] && 72 === pp[13] && 68 === pp[14] && 82 === pp[15]
+       return ID(DD)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L111` → after: `L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/287.js#L134) · [Before (L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/287.js#L111)

```diff
-       return /^[aeiou]/i.test(pp) ? `an ${pp}` : `a ${pp}`
+       return cD(DD)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L115-L116` → after: `L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/287.js#L138) · [Before (L115-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/287.js#L115-L116)

```diff
-       const op = pp.byteStride;
-       return void 0 === op || Number.isInteger(op) && op >= 4 && op <= 252 && op % 4 === 0
+       return CD(DD)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L119-L124` → after: `L141-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L141-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/287.js#L141-L142) · [Before (L119-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/287.js#L119-L124)

```diff
-     function sp(pp, op, gp) {
-       var Zp, Tp;
-       const zp = null === (Zp = pp.bufferViews) || void 0 === Zp ? void 0 : Zp[gp];
-       if (!zp || !op || 0 !== zp.buffer) return null;
-       const Op = null !== (Tp = zp.byteOffset) && void 0 !== Tp ? Tp : 0;
-       return !dp(Op) || !dp(zp.byteLength) || Op + zp.byteLength > op.byteLength ? null : op.subarray(Op, Op + zp.byteLength)
+     function vD(DD) {
+       return ZD(DD)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L127-L139` → after: `L145-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L145-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/287.js#L145-L146) · [Before (L127-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/287.js#L127-L139)

```diff
-     function Jp(pp, op) {
-       var gp, Tp, zp;
-       const Op = Zp.u[op.type],
-         Dp = Zp.c[op.componentType];
-       if (!Op || !Dp || !Number.isInteger(op.count) || op.count < 0) return !1;
-       if (void 0 === op.bufferView) return !0;
-       const ap = null === (gp = pp.bufferViews) || void 0 === gp ? void 0 : gp[op.bufferView],
-         Bp = null !== (Tp = op.byteOffset) && void 0 !== Tp ? Tp : 0;
-       if (!ap || !dp(Bp) || Bp % Dp !== 0) return !1;
-       const Ip = Op * Dp,
-         lp = null !== (zp = ap.byteStride) && void 0 !== zp ? zp : Ip;
-       if (lp < Ip) return !1;
-       return (0 === op.count ? 0 : Bp + lp * (op.count - 1) + Ip) <= ap.byteLength
+     function PD(DD) {
+       return VD(DD)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L143` → after: `L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/287.js#L150) · [Before (L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/287.js#L143)

```diff
-       return pp > Tp.fileBytes ? `is ${(pp/Op).toFixed(1)} MiB (the limit is ${Tp.fileBytes/Op} MiB)` : null
+       return 0 !== TD(DD)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L146-L379` → after: `L153-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L153-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/287.js#L153-L180) · [Before (L146-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/287.js#L146-L379)

```diff
-     function kp(pp, op) {
-       try {
-         return function(pp, op) {
-           var gp, Op, lp, ip, dp, Lp, kp, Mp, np, Xp, mp, Wp, cp, Gp, wp, Pp, Hp;
-           const Yp = Array.isArray(pp.extensionsUsed) && pp.extensionsUsed.includes("KHR_draco_mesh_compression");
-           if (function(pp, op) {
-               var gp, Zp;
-               const {
-                 items: Tp,
-                 perFile: Op,
-                 surfaces: Dp,
-                 few: ap,
-                 bounds: Bp,
-                 attributeMembers: Ip
-               } = zp;
-               if (Vp(pp.extensionsRequired, ap) || Vp(pp.animations, 1 / 0) || Vp(pp.skins, 1 / 0)) return !0;
- ... (218 more removed lines; see GitHub link above)
+     function OD(DD) {
+       return iD(DD)
+     }
+ 
+     function QD(DD) {
+       return 0 !== bD(DD)
+     }
+ 
+     function XD(DD) {
+       const JD = mD(DD);
+       if (void 0 === JD || JD.startsWith(zD.i)) return null === JD || void 0 === JD ? void 0 : JD.slice(zD.i.length);
+       const FD = (0, pD.g)(DD);
+       return void 0 === FD ? void 0 : `${FD}${zD.l}${JD}`
+     }
+ 
+     function wD(DD) {
+ ... (12 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L384-L394` → after: `L207-L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L207-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/287.js#L207-L229) · [Before (L384-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/287.js#L384-L394)

```diff
-       const op = Lp(pp.byteLength);
-       if (op) return op;
-       try {
-         const {
-           json: op,
-           bin: gp
-         } = (0, Zp.I)(pp);
-         return kp(op, gp)
-       } catch (gp) {
-         if (gp instanceof Zp.q) return gp.reason;
-         throw gp
+       return !JJ(DD, zD.c.HiddenByDefault) && void 0
+     }
+ 
+     function xJ(DD, JD, FD, kD) {
+       var sD;
+       const UD = null !== (sD = YD(DD)) && void 0 !== sD ? sD : 0;
+       return 0 !== (UD & zD.c.DisabledInPublicLobbies) && JD || 0 !== (UD & zD.c.DisabledInProduction) && !0 || !FD || !kD && 0 !== (UD & zD.c.DevOnly)
+     }
+     let dJ = null;
+ 
+     function uJ() {
+       if (null === dJ) {
+         const DD = xD.split(zD.l),
+           JD = new Map,
+           FD = new zD.n(UD);
+         let kD = 0,
+ ... (7 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/288.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/288.js` (55 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468)

#### 1. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L5-L8` → after: `L4-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/288.js#L4-L10) · [Before (L5-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/288.js#L5-L8)

```diff
-   41808: (pp, op, gp) => {
-     function Zp() {
-       return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
-     }
+   42173: (DD, JD, FD) => {
+     FD.d(JD, {
+       c: () => xD
+     });
+     var kD = FD(11944),
+       sD = FD(2772),
+       UD = FD(1855);
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L11` → after: `L13-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L13-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/288.js#L13-L15) · [Before (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/288.js#L11)

```diff
-       return pp instanceof Uint8Array && (!Zp() || !Buffer.isBuffer(pp))
+       (0, sD.e)("shotDamageToShow", DD);
+       const JD = (0, kD.l)(DD);
+       (0, UD.f)("yourAttackHit", JD), (0, UD.f)("localGunHitmarker", DD), (0, UD.f)("damagedByOtherPlayer", JD)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L15` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/288.js#L43) · [Before (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/288.js#L15)

```diff
-       return pp instanceof ArrayBuffer
+       return "CubeBlock" === DD || "SlabBlock" === DD || "StairsBlock" === DD
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L19-L37` → after: `L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/288.js#L47) · [Before (L19-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/288.js#L19-L37)

```diff
-       return !!Zp() && Buffer.isBuffer(pp)
-     }
-     var Dp = gp(41811).d,
-       ap = gp(41816).b,
-       Bp = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
-     op.b = function(pp) {
-       if (!Tp(pp) && !zp(pp) && !Op(pp)) throw new TypeError(Bp);
-       var op = !1,
-         gp = !1;
-       Tp(pp) ? op = !0 : zp(pp) && (gp = !0, pp = new Uint8Array(pp));
-       var Zp, Dp, Ip, lp = new ap(pp),
-         bp = lp.maxCompressedLength();
-       if (op ? (Zp = new Uint8Array(bp), Ip = lp.compressToBuffer(Zp)) : gp ? (Zp = new ArrayBuffer(bp), Dp = new Uint8Array(Zp), Ip = lp.compressToBuffer(Dp)) : (Zp = Buffer.alloc(bp), Ip = lp.compressToBuffer(Zp)), !Zp.slice) {
-         var jp = new Uint8Array(Array.prototype.slice.call(Zp, 0, Ip));
-         if (op) return jp;
-         if (gp) return jp.buffer;
- ... (3 more removed lines; see GitHub link above)
+       return kD(DD) || "TwoDBlock" === DD
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L40-L41` → after: `L54-L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L54-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/288.js#L54-L87) · [Before (L40-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/288.js#L40-L41)

```diff
-   41816: (pp, op) => {
-     var gp = new Array(15);
+   66320: (DD, JD, FD) => {
+     FD.d(JD, {
+       d: () => AJ
+     });
+     var kD = FD(66);
+     const sD = "bedwarsLobby";
+     var UD = FD(4181),
+       xD = FD(66323),
+       dD = FD(1319),
+       uD = FD.n(dD),
+       pD = FD(414),
+       zD = FD(409),
+       jD = FD(702),
+       tD = FD(1324),
+       eD = FD(12098),
+       yD = FD(2772),
+ ... (18 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L44` → after: `L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/288.js#L90) · [Before (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/288.js#L44)

```diff
-       return 506832829 * pp >>> op
+       return DD(ZD["player" === JD ? "other" : JD])
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L48` → after: `L94-L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L94-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/288.js#L94-L99) · [Before (L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/288.js#L48)

```diff
-       return pp[op] + (pp[op + 1] << 8) + (pp[op + 2] << 16) + (pp[op + 3] << 24)
+       const [, FD, kD, sD, UD] = JD;
+       return "spectated" === FD ? "" === sD ? DD(`${CD}matchOver`) : DD(`${CD}teamWins`, {
+         team: (0, ID.i)(DD, sD)
+       }) : "win" === FD ? DD(`${CD}victory`) : 0 === kD || UD.length <= 2 ? DD(`${CD}defeat`) : DD(`${CD}placeTitle`, {
+         place: String(kD)
+       })
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L51-L52` → after: `L102-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L102-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/288.js#L102-L110) · [Before (L51-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/288.js#L51-L52)

```diff
-     function zp(pp, op, gp) {
-       return pp[op] === pp[gp] && pp[op + 1] === pp[gp + 1] && pp[op + 2] === pp[gp + 2] && pp[op + 3] === pp[gp + 3]
+     function TD(DD) {
+       var JD;
+       const FD = null === (JD = (0, qD.f)(DD, "hud").wire) || void 0 === JD ? void 0 : JD[0],
+         {
+           wire: kD,
+           lobbyAt: sD
+         } = (0, qD.f)(DD, "roundEnd"),
+         UD = (0, nD.f)(sD) > 0;
+       return "ended" === FD && "roundEnd" === kD[0] && "spectated" !== kD[1] && UD ? kD : null
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L55-L60` → after: `L113-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L113-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/288.js#L113-L134) · [Before (L55-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/288.js#L55-L60)

```diff
-     function Op(pp, op, gp, Zp, Tp) {
-       return gp <= 60 ? (Zp[Tp] = gp - 1 << 2, Tp += 1) : gp < 256 ? (Zp[Tp] = 240, Zp[Tp + 1] = gp - 1, Tp += 2) : (Zp[Tp] = 244, Zp[Tp + 1] = gp - 1 & 255, Zp[Tp + 2] = gp - 1 >>> 8, Tp += 3),
-         function(pp, op, gp, Zp, Tp) {
-           var zp;
-           for (zp = 0; zp < Tp; zp++) gp[Zp + zp] = pp[op + zp]
-         }(pp, op, Zp, Tp, gp), Tp + gp
+     function iD(DD) {
+       let {
+         result: JD
+       } = DD;
+       const {
+         t: FD
+       } = (0, BD.I)(), kD = JD[3];
+       return (0, cD.jsxs)("div", {
+         className: uD()("BedwarsResultHeading", {
+           Won: "win" === JD[1]
+         }),
+         children: [(0, cD.jsx)("div", {
+           className: "BedwarsResultHeadingTitle FullyFancyText",
+           children: bD(FD, JD)
+         }), "" !== kD && (0, cD.jsx)("div", {
+           className: "BedwarsResultHeadingWinner SmallTextBold",
+ ... (6 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L63-L64` → after: `L137-L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L137-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/288.js#L137-L150) · [Before (L63-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/288.js#L63-L64)

```diff
-     function Dp(pp, op, gp, Zp) {
-       return Zp < 12 && gp < 2048 ? (pp[op] = 1 + (Zp - 4 << 2) + (gp >>> 8 << 5), pp[op + 1] = 255 & gp, op + 2) : (pp[op] = 2 + (Zp - 1 << 2), pp[op + 1] = 255 & gp, pp[op + 2] = gp >>> 8, op + 3)
+     function mD(DD) {
+       let {
+         team: JD,
+         gone: FD = !1
+       } = DD;
+       return (0, cD.jsx)("span", {
+         className: uD()("BedwarsBedIcon", {
+           Gone: FD
+         }),
+         children: (0, cD.jsx)(fD.c, {
+           itemName: (0, ID.f)(JD),
+           amount: 0
+         })
+       })
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L67-L69` → after: `L153-L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L153-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/288.js#L153-L210) · [Before (L67-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/288.js#L67-L69)

```diff
-     function ap(pp, op, gp, Zp) {
-       for (; Zp >= 68;) op = Dp(pp, op, gp, 64), Zp -= 64;
-       return Zp > 64 && (op = Dp(pp, op, gp, 60), Zp -= 60), Dp(pp, op, gp, Zp)
+     function KD(DD) {
+       var JD;
+       let {
+         store: FD,
+         titleKey: kD
+       } = DD;
+       const {
+         t: sD
+       } = (0, BD.I)(), xD = (0, qD.f)(FD, "leaderboard"), dD = (0, qD.f)(FD, "spectators"), zD = (0, SD.n)(), [, jD = "", yD = "", rD = "", , fD = []] = null !== (JD = (0, qD.f)(FD, "hud").wire) && void 0 !== JD ? JD : [], nD = fD.filter((DD => DD[3] > 0)), ZD = (0, ID.C)(nD, rD) … [truncated]
+       return (0, cD.jsx)(LD.j, {
+         titleId: "bedwarsBoardTitle",
+         title: sD(`${CD}${kD}`),
+         className: uD()("BedwarsBoard", {
+           BedwarsBoardCols3: YD(fD.length)
+         }),
+         leading: (0, cD.jsxs)(GD.S, {
+ ... (42 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L72-L103` → after: `L213-L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L213-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/288.js#L213-L282) · [Before (L72-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/288.js#L72-L103)

```diff
-     function Bp(pp, op, Dp, Bp, Ip) {
-       for (var lp = 1; 1 << lp <= Dp && lp <= 14;) lp += 1;
-       var bp = 32 - (lp -= 1);
-       "undefined" === typeof gp[lp] && (gp[lp] = new Uint16Array(1 << lp));
-       var jp, qp = gp[lp];
-       for (jp = 0; jp < qp.length; jp++) qp[jp] = 0;
-       var Cp, ip, Up, rp, dp, Vp, vp, Sp, Rp, Fp, Ap = op + Dp,
-         yp = op,
-         sp = op,
-         Jp = !0;
-       if (Dp >= 15)
-         for (Cp = Ap - 15, Up = Zp(Tp(pp, op += 1), bp); Jp;) {
-           Vp = 32, rp = op;
-           do {
-             if (ip = Up, vp = Vp >>> 5, Vp += 1, rp = (op = rp) + vp, op > Cp) {
-               Jp = !1;
- ... (16 more removed lines; see GitHub link above)
+     function ED(DD) {
+       let {
+         team: [JD, FD, kD, , sD],
+         mine: UD,
+         rows: xD
+       } = DD;
+       const {
+         t: dD
+       } = (0, BD.I)(), pD = (0, SD.n)(), zD = (0, SD.i)(), jD = (0, yD.l)("lobbyLeaderboardRows"), tD = (0, yD.l)("players"), eD = [{
+         key: "name",
+         header: (0, cD.jsxs)("span", {
+           className: "MatchBoardTeam",
+           children: [(0, cD.jsxs)("span", {
+             className: "BedwarsBoardTeamName",
+             children: [(0, cD.jsx)(mD, {
+               team: JD,
+ ... (54 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L105` → after: `L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/288.js#L284) · [Before (L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/288.js#L105)

```diff
-       return sp < Ap && (Ip = Op(pp, sp, Ap - sp, Bp, Ip)), Ip
+       })
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L109` → after: `L288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/288.js#L288) · [Before (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/288.js#L109)

```diff
-       this.array = pp
+       return 3 === DD || 5 === DD || 6 === DD
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L131` → after: `L291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/288.js#L291) · [Before (L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/288.js#L131)

```diff
-     function Zp(pp, op, gp, Zp, Tp) {
+     function MD(DD, JD) {
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L133` → after: `L293-L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L293-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/288.js#L293-L297) · [Before (L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/288.js#L133)

```diff
-       for (zp = 0; zp < Tp; zp++) gp[Zp + zp] = pp[op + zp]
+       if ((null === DD || void 0 === DD ? void 0 : DD.name) !== JD) return JD;
+       const kD = null === (FD = DD.cosmetics) || void 0 === FD ? void 0 : FD.nameColour;
+       return (0, cD.jsx)(rD.d, {
+         text: (0, zD.s)(DD.ranks, JD, kD === jD.e ? void 0 : kD)
+       })
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L136-L139` → after: `L300-L313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L300-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/288.js#L300-L313) · [Before (L136-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/288.js#L136-L139)

```diff
-     function Tp(pp, op, gp, Zp) {
-       var Tp;
-       for (Tp = 0; Tp < Zp; Tp++) pp[op + Tp] = pp[op - gp + Tp]
-     }
+     function ND(DD) {
+       var JD, FD;
+       const kD = null === DD || void 0 === DD || null === (JD = DD.values) || void 0 === JD ? void 0 : JD.rank,
+         sD = null === DD || void 0 === DD || null === (FD = DD.values) || void 0 === FD ? void 0 : FD.mmrDisplay;
+       return void 0 === kD || void 0 === sD ? null : (0, cD.jsxs)(cD.Fragment, {
+         children: [(0, cD.jsx)(rD.d, {
+           text: kD
+         }), " \xb7 ", (0, cD.jsx)(rD.d, {
+           text: sD
+         })]
+       })
+     }
+     var aD = FD(66339);
+     const RD = ["bedDestroyed", "teamEliminated", "upgrade", "alarm", "death"];
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L142` → after: `L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/288.js#L316) · [Before (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/288.js#L142)

```diff
-       this.array = pp, this.pos = 0
+       return `bedwars:${DD}`
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L144-L198` → after: `L318-L344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L318-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/288.js#L318-L344) · [Before (L144-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/288.js#L144-L198)

```diff
-     zp.prototype.readUncompressedLength = function() {
-       for (var pp, op, gp = 0, Zp = 0; Zp < 32 && this.pos < this.array.length;) {
-         if (pp = this.array[this.pos], this.pos += 1, (op = 127 & pp) << Zp >>> Zp !== op) return -1;
-         if (gp |= op << Zp, pp < 128) return gp;
-         Zp += 7
-       }
-       return -1
-     }, zp.prototype.uncompressToBuffer = function(pp) {
-       for (var op, zp, Op, Dp, ap = this.array, Bp = ap.length, Ip = this.pos, lp = 0; Ip < ap.length;)
-         if (op = ap[Ip], Ip += 1, 0 === (3 & op)) {
-           if ((zp = 1 + (op >>> 2)) > 60) {
-             if (Ip + 3 >= Bp) return !1;
-             Op = zp - 60, zp = 1 + ((zp = ap[Ip] + (ap[Ip + 1] << 8) + (ap[Ip + 2] << 16) + (ap[Ip + 3] << 24)) & gp[Op]), Ip += Op
-           }
-           if (Ip + zp > Bp) return !1;
-           Zp(ap, Ip, pp, lp, zp), Ip += zp, lp += zp
- ... (39 more removed lines; see GitHub link above)
+     class oD extends qD.e {
+       constructor() {
+         super(HD, {
+           hud: {
+             wire: null,
+             scheduleAt: [],
+             shrinkAt: 0,
+             matchEventAt: 0
+           },
+           lobby: {
+             wire: ["none"],
+             startsAt: 0
+           },
+           roundEnd: {
+             wire: ["none"],
+             lobbyAt: 0
+ ... (11 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L200-L297` → after: `L346-L371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L346-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/288.js#L346-L371) · [Before (L200-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/288.js#L200-L297)

```diff
-     }
-   },
-   41952: (pp, op, gp) => {
-     gp.d(op, {
-       d: () => zp,
-       f: () => Tp,
-       j: () => Bp,
-       n: () => jp,
-       r: () => Op,
-       v: () => qp
-     });
-     var Zp = gp(41960);
-     const Tp = [96e3, 88200, 64e3, 48e3, 44100, 32e3, 24e3, 22050, 16e3, 12e3, 11025, 8e3, 7350],
-       zp = [-1, 1, 2, 3, 4, 5, 6, 8],
-       Op = pp => {
-         if (!pp || pp.byteLength < 2) throw new TypeError("AAC description must be at least 2 bytes long.");
- ... (82 more removed lines; see GitHub link above)
+       mj(DD, JD) {
+         switch (DD) {
+           case "bedwarsHud":
+             return this.receiveHud(JD), !0;
+           case sD: {
+             const DD = JD;
+             return this.set("lobby", {
+               wire: DD,
+               startsAt: "lobby" === DD[0] ? (0, aD.c)(DD[2], this.get("lobby").startsAt) : 0
+             }), !0
+           }
+           case "bedwarsRoundEnd": {
+             const DD = JD;
+             return this.set("roundEnd", {
+               wire: DD,
+               lobbyAt: "roundEnd" === DD[0] ? performance.now() + DD[9] : 0
+ ... (10 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L315-L326` → after: `L374-L399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L374-L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/288.js#L374-L399) · [Before (L315-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/288.js#L315-L326)

```diff
-       readBit() {
-         const pp = Math.floor(this.pos / 8),
-           op = this.bytes[pp] ?? 0,
-           gp = 7 - (7 & this.pos),
-           Zp = (op & 1 << gp) >> gp;
-         return this.pos++, Zp
-       }
-       readBits(pp) {
-         if (1 === pp) return this.readBit();
-         let op = 0;
-         for (let gp = 0; gp < pp; gp++) op <<= 1, op |= this.readBit();
-         return op
+       receiveHud(DD) {
+         var JD, FD;
+         const kD = this.get("hud"),
+           sD = (null === (JD = kD.wire) || void 0 === JD ? void 0 : JD[0]) === DD[0];
+         if (kD.wire && !sD && "lobby" === DD[0]) {
+           for (const DD of RD) this.set(DD, null);
+           this.set("eliminations", [])
+         }
+         const UD = new Map(sD && kD.wire ? kD.wire[6].map(((DD, JD) => {
+             let [FD] = DD;
+             return [FD, kD.scheduleAt[JD]]
+           })) : []),
+           [xD, dD] = DD[7],
+           uD = DD[8],
+           pD = sD ? null === (FD = kD.wire) || void 0 === FD ? void 0 : FD[8] : null,
+           zD = null !== uD && (null === pD || void 0 === pD ? void 0 : pD[0]) === uD[0] && pD[1] === uD[1];
+ ... (10 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L328-L334` → after: `L401-L421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L401-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/288.js#L401-L421) · [Before (L328-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/288.js#L328-L334)

```diff
-       writeBits(pp, op) {
-         const gp = this.pos + pp;
-         for (let Zp = this.pos; Zp < gp; Zp++) {
-           const pp = Math.floor(Zp / 8);
-           let Tp = this.bytes[pp];
-           const zp = 7 - (7 & Zp);
-           Tp &= ~(1 << zp), Tp |= (op & 1 << gp - Zp - 1) >> gp - Zp - 1 << zp, this.bytes[pp] = Tp
+       receiveEvent(DD) {
+         switch (DD[0]) {
+           case "finalKill":
+             this.set("finalKills", [...this.get("finalKills").slice(-11), this.entry(DD)]);
+             break;
+           case "bedDestroyed":
+             this.set("bedDestroyed", this.entry(DD));
+             break;
+           case "teamEliminated": {
+             const JD = this.entry(DD);
+             this.set("teamEliminated", JD), this.set("eliminations", [...this.get("eliminations"), JD]);
+             break
+           }
+           case "upgrade":
+             this.set("upgrade", this.entry(DD));
+             break;
+ ... (5 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L361-L421` → after: `L425-L450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L425-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/288.js#L425-L450) · [Before (L361-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/288.js#L361-L421)

```diff
-   },
-   41976: (pp, op, gp) => {
-     gp.d(op, {
-       b: () => po,
-       f: () => ap,
-       i: () => oo,
-       l: () => fp,
-       n: () => Bp,
-       r: () => xp,
-       s: () => io,
-       w: () => Up,
-       y: () => rp,
-       A: () => Kp,
-       D: () => vp,
-       G: () => cp,
-       K: () => ep,
- ... (45 more removed lines; see GitHub link above)
+     var gD = FD(66346),
+       vD = FD(66351),
+       PD = FD(66367);
+ 
+     function lD(DD) {
+       let {
+         store: JD,
+         votes: FD,
+         mode: kD
+       } = DD;
+       const sD = (0, qD.f)(JD, "lobby");
+       if ("lobby" !== sD.wire[0]) return null;
+       const UD = sD.wire;
+       return (0, cD.jsx)(gD.b, {
+         status: (0, cD.jsx)(OD, {
+           wire: UD,
+ ... (10 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L423-L637` → after: `L452-L581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L452-L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/288.js#L452-L581) · [Before (L423-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/288.js#L423-L637)

```diff
-       },
-       jp = function*(pp, op) {
-         let gp = 0;
-         const Zp = new DataView(pp.buffer, pp.byteOffset, pp.byteLength);
-         for (; gp + op <= pp.length;) {
-           let pp;
-           1 === op ? pp = Zp.getUint8(gp) : 2 === op ? pp = Zp.getUint16(gp, !1) : 3 === op ? pp = (0, Tp.lb)(Zp, gp, !1) : ((0, Tp.K)(4 === op), pp = Zp.getUint32(gp, !1)), gp += op, yield {
-             offset: gp,
-             length: pp
-           }, gp += pp
-         }
-       },
-       qp = pp => 31 & pp,
-       Cp = pp => {
-         const op = [],
-           gp = pp.length;
- ... (199 more removed lines; see GitHub link above)
+       })
+     }
+     const OD = (0, kD.memo)((function(DD) {
+       let {
+         wire: JD,
+         startsAt: FD
+       } = DD;
+       const [, kD, , sD, UD, xD, dD] = JD, {
+         t: uD
+       } = (0, BD.I)();
+       return (0, cD.jsxs)(vD.h, {
+         waiting: "waiting" === kD,
+         startsAt: FD,
+         children: [xD.length > 0 && (0, cD.jsxs)("span", {
+           className: "BedwarsLobbyTeams",
+           children: [(0, cD.jsx)("span", {
+ ... (114 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L639-L641` → after: `L583-L715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L583-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/288.js#L583-L715) · [Before (L639-L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/288.js#L639-L641)

```diff
-         15: {
-           num: 3,
-           den: 2
+         children: [(0, cD.jsxs)("div", {
+           ref: jD,
+           className: "BedwarsTopStatus",
+           children: [(0, cD.jsx)("div", {
+             className: "BedwarsTeamStrip",
+             children: (0, ID.C)(rD, hD).map((DD => (0, cD.jsx)(pJ, {
+               team: DD,
+               mine: DD[0] === hD,
+               flashing: sD.flashes.has(DD[0])
+             }, DD[0])))
+           }), (0, cD.jsxs)("div", {
+             className: uD()("BedwarsPhaseRow", {
+               Events: UD
+             }),
+             children: [GD.length > 0 && !fD && (0, cD.jsx)(zJ, {
+               phase: GD[0][0],
+ ... (117 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L643-L702` → after: `L717-L723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L717-L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/288.js#L717-L723) · [Before (L643-L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/288.js#L643-L702)

```diff
-         16: {
-           num: 2,
-           den: 1
-         }
-       },
-       Rp = pp => {
-         try {
-           const op = Cp(pp),
-             gp = new Ip.b(op);
-           gp.skipBits(1), gp.skipBits(2);
-           if (7 !== gp.readBits(5)) return null;
-           const zp = gp.readAlignedByte(),
-             Op = gp.readAlignedByte(),
-             Dp = gp.readAlignedByte();
-           (0, Tp.Cc)(gp);
-           let ap = 1,
- ... (44 more removed lines; see GitHub link above)
+         children: [(0, cD.jsx)("span", {
+           className: "BedwarsEventIcon",
+           children: (0, cD.jsx)(WD.d, {
+             icon: dD,
+             style: {
+               color: pD,
+               fontSize: "1em"
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L704-L712` → after: `L725-L1012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L725-L1012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/288.js#L725-L1012) · [Before (L704-L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/288.js#L704-L712)

```diff
-             dp -= Op * (pp + op), Vp -= Dp * (Zp + zp)
-           }
-           let Rp = 2,
-             Ap = 2,
-             yp = 2,
-             sp = 0,
-             Jp = {
-               num: 1,
-               den: 1
+           })
+         }), !jD && (0, cD.jsx)("span", {
+           children: kD(`${ID.d}matchEventIn`, {
+             name: zD
+           })
+         }), jD && (0, cD.jsxs)(cD.Fragment, {
+           children: [(0, cD.jsx)("span", {
+             className: "BedwarsEventName",
+             children: zD
+           }), (0, cD.jsx)(hD.e, {
+             name: "shield-halved",
+             className: "BedwarsEventSafeIcon"
+           }), (0, cD.jsx)("span", {
+             className: "BedwarsEventSafe",
+             children: kD(`${ID.d}bedsSafe`)
+           })]
+ ... (272 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L714-L741` → after: `L1014-L1071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R1014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L1014-L1071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/288.js#L1014-L1071) · [Before (L714-L741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/288.js#L714-L741)

```diff
-             Lp = null,
-             kp = null,
-             Mp = null,
-             np = null;
-           const Xp = gp.pos;
-           if (gp.readBits(1)) {
-             if (gp.readBits(1)) {
-               const pp = gp.readBits(8);
-               if (255 === pp) Jp = {
-                 num: gp.readBits(16),
-                 den: gp.readBits(16)
-               };
-               else {
-                 const op = Sp[pp];
-                 op && (Jp = op)
-               }
- ... (12 more removed lines; see GitHub link above)
+             iconItem: hD && "" !== eD ? eD : null,
+             icon: "skull",
+             title: hD ? UD("respawnPage:killedBy", {
+               name: xD(jD)
+             }) : VD(UD, dD),
+             sub: hD ? eD : "" === jD ? "" : UD(`${CD}lastHitBy`, {
+               name: xD(jD)
+             })
+           };
+         zD.current = 0, pD((DD => function(DD, JD) {
+           return {
+             shown: {
+               toast: JD,
+               until: JD.at + 3e3
+             },
+             waiting: DD.waiting
+ ... (42 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L743-L751` → after: `L1073-L1106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R1073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L1073-L1106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/288.js#L1073-L1106) · [Before (L743-L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/288.js#L743-L751)

```diff
-           if (null === Lp) {
-             (0, Tp.K)(null === kp);
-             if (44 !== zp && 86 !== zp && 100 !== zp && 110 !== zp && 122 !== zp && 244 !== zp || !(16 & Op)) {
-               const pp = qp + 1,
-                 op = (2 - vp) * (ip + 1),
-                 gp = Zp.f.find((pp => pp.level >= Dp)) ?? (0, Tp.bc)(Zp.f),
-                 zp = Math.min(Math.floor(gp.maxDpbMbs / (pp * op)), 16);
-               Lp = zp, kp = zp
-             } else Lp = 0, kp = 0
+         })
+       })), (0, QD.f)(HD("upgrade"), (DD => {
+         if (!DD) return;
+         const [, JD, FD, kD, sD] = DD.wire;
+         if (JD === dD) return;
+         const uD = (0, ID.o)(UD, kD, sD);
+         qD({
+           accent: {
+             tone: "Cyan"
+           },
+           iconItem: null,
+           title: "" === JD ? UD(`${ID.d}upgradeFree`, {
+             upgrade: uD
+           }) : UD(`${ID.d}upgradeBought`, {
+             name: xD(FD),
+             upgrade: uD
+ ... (18 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L753-L775` → after: `L1108-L1142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R1108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L1108-L1142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/288.js#L1108-L1142) · [Before (L753-L775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/288.js#L753-L775)

```diff
-           return (0, Tp.K)(null !== kp), {
-             emulationUnpreventedBytes: op,
-             profileIdc: zp,
-             constraintFlags: Op,
-             levelIdc: Dp,
-             frameMbsOnlyFlag: vp,
-             chromaFormatIdc: ap,
-             bitDepthLumaMinus8: Bp,
-             bitDepthChromaMinus8: lp,
-             codedWidth: Up,
-             codedHeight: rp,
-             displayWidth: dp,
-             displayHeight: Vp,
-             pixelAspectRatio: Jp,
-             colourPrimaries: Rp,
-             matrixCoefficients: yp,
- ... (7 more removed lines; see GitHub link above)
+         nD.current = FD
+       }));
+       const bD = performance.now(),
+         TD = zD.current > bD,
+         iD = TD || JD,
+         {
+           shown: mD
+         } = uD,
+         KD = null !== mD && mD.until > bD;
+       (0, kD.useEffect)((() => {
+         const DD = performance.now();
+         pD((FD => function(DD, JD, FD) {
+           const {
+             shown: kD,
+             waiting: sD
+           } = DD, UD = null !== kD && kD.until > JD;
+ ... (19 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L777-L7579` → after: `L1144-L1155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R1144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L1144-L1155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/288.js#L1144-L1155) · [Before (L777-L7579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/288.js#L777-L7579)

```diff
-         } catch (op) {
-           return zp.c._error("Error parsing AVC SPS:", op), null
-         }
-       },
-       Fp = pp => {
-         const op = (0, Tp.Cc)(pp);
-         pp.skipBits(4), pp.skipBits(4);
-         for (let gp = 0; gp <= op; gp++)(0, Tp.Cc)(pp), (0, Tp.Cc)(pp), pp.skipBits(1);
-         pp.skipBits(5), pp.skipBits(5), pp.skipBits(5), pp.skipBits(5)
-       },
-       Ap = (pp, op) => {
-         if (op.description) {
-           const gp = 3 & (0, Tp.ld)(op.description)[21];
-           return jp(pp, gp + 1)
-         }
-         return bp(pp)
- ... (6787 more removed lines; see GitHub link above)
+         }(FD, DD, JD ? 1 / 0 : Math.max(zD.current, jD.current))))
+       }), [uD, KD, TD, JD]);
+       const ED = new Map([...eD].filter((DD => {
+           let [, JD] = DD;
+           return JD > bD
+         }))),
+         YD = [KD ? mD.until : 0, ...ED.values(), null !== (FD = null === rD || void 0 === rD ? void 0 : rD.until) && void 0 !== FD ? FD : 0, null !== (sD = null === LD || void 0 === LD ? void 0 : LD.until) && void 0 !== sD ? sD : 0, TD && uD.waiting.length > 0 ? zD.current : 0].f … [truncated]
+       return (0, BJ.d)(YD.length > 0 ? Math.min(...YD) : 0), {
+         toast: KD && !iD ? mD.toast : null,
+         flashes: ED,
+         bedLost: rD && rD.until > bD ? rD.value : null,
+         stamp: LD && LD.until > bD ? LD.value : null
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L7582-L7680` → after: `L1158-L1250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R1158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L1158-L1250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/288.js#L1158-L1250) · [Before (L7582-L7680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/288.js#L7582-L7680)

```diff
-     class Mp {
-       get microsecondTimestamp() {
-         return Math.trunc(Zp.s * this.timestamp)
-       }
-       get microsecondDuration() {
-         return Math.trunc(Zp.s * this.duration)
-       }
-       constructor(pp) {
-         if (this._closed = !1, cp(pp)) {
-           if (null === pp.format) throw new TypeError("AudioData with null format is not supported.");
-           this._data = pp, this.format = pp.format, this.sampleRate = pp.sampleRate, this.numberOfFrames = pp.numberOfFrames, this.numberOfChannels = pp.numberOfChannels, this.timestamp = pp.timestamp / 1e6, this.duration = pp.numberOfFrames / pp.sampleRate
-         } else if (pp instanceof kp) {
-           if (this._data = pp, pp._referenceCount++, this.format = pp.getFormat(), !Lp.has(this.format)) throw new TypeError("getFormat() must return an AudioSampleFormat.");
-           if (this.sampleRate = pp.getSampleRate(), !Number.isInteger(this.sampleRate) || this.sampleRate <= 0) throw new TypeError("getSampleRate() must return a positive integer.");
-           if (this.numberOfFrames = pp.getNumberOfFrames(), !Number.isInteger(this.numberOfFrames) || this.numberOfFrames < 0) throw new TypeError("getNumberOfFrames() must return a non-negative integer.");
-           if (this.numberOfChannels = pp.getNumberOfChannels(), !Number.isInteger(this.numberOfChannels) || this.numberOfChannels <= 0) throw new TypeError("getNumberOfChannels() must return a positive integer.");
- ... (83 more removed lines; see GitHub link above)
+ 
+     function bJ(DD) {
+       var JD, FD;
+       return new Map((null !== (JD = null === (FD = DD.wire) || void 0 === FD ? void 0 : FD[6]) && void 0 !== JD ? JD : []).map(((JD, FD) => {
+         let [kD] = JD;
+         return [kD, DD.scheduleAt[FD]]
+       })))
+     }
+ 
+     function TJ(DD) {
+       let {
+         store: JD,
+         mode: FD
+       } = DD;
+       const sD = (0, qD.f)(JD, "hud"),
+         UD = (0, SD.k)(),
+ ... (77 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L7682-L7724` → after: `L1252-L1273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R1252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L1252-L1273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/288.js#L1252-L1273) · [Before (L7682-L7724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/288.js#L7682-L7724)

```diff
-           } catch (Rp) {
-             if ("f32-planar" === ap) throw Rp;
-             Dp = "f32-planar"
-           }
-         }
-         const rp = mp(Dp),
-           dp = np(Dp),
-           Vp = Xp(Dp);
-         let vp;
-         if (this._data instanceof kp) {
-           const pp = pp => {
-             const op = this._data.getDataPlane(pp);
-             if (!(op instanceof Uint8Array)) throw new TypeError("getDataPlane() must return a Uint8Array.");
-             const gp = Bp * dp * (Vp ? 1 : Ip);
-             if (op.byteLength !== gp) throw new TypeError(`Data plane ${pp} has invalid size. Expected exactly ${gp} bytes, got ${op.byteLength} bytes.`);
-             return op
- ... (27 more removed lines; see GitHub link above)
+           }), (0, cD.jsx)("span", {
+             children: hD
+           }), (0, cD.jsx)("span", {
+             children: "\xb7"
+           })]
+         }), (0, cD.jsx)(mD, {
+           team: yD
+         }), (0, cD.jsx)("span", {
+           children: (0, ID.i)(UD, yD)
+         })]
+       }), ZD = !GD && "" !== eD && UD(`${CD}lastHitBy`, {
+         name: xD(eD)
+       });
+       return (0, cD.jsxs)("div", {
+         className: "BedwarsDeathCard MatchDeathCard",
+         style: GD ? (0, ID.m)(yD) : void 0,
+ ... (6 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L7726-L7790` → after: `L1275-L1447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R1275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L1275-L1447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/288.js#L1275-L1447) · [Before (L7726-L7790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/288.js#L7726-L7790)

```diff
-         }
-         const Sp = (0, Zp.jd)(vp);
-         for (let Zp = 0; Zp < bp; Zp++)
-           if (qp) {
-             let pp;
-             pp = Vp ? (Op * Bp + (Zp + lp)) * dp : ((Zp + lp) * Ip + Op) * dp;
-             Up(ip, Zp * jp, rp(Sp, pp))
-           } else
-             for (let pp = 0; pp < Ip; pp++) {
-               let op;
-               op = Vp ? (pp * Bp + (Zp + lp)) * dp : ((Zp + lp) * Ip + pp) * dp;
-               Up(ip, (Zp * Ip + pp) * jp, rp(Sp, op))
-             }
-       }
-       clone() {
-         if (this._closed) throw new Error("AudioSample is closed.");
- ... (49 more removed lines; see GitHub link above)
+         }), (0, cD.jsx)(KJ.b, {
+           killerId: GD ? tD : null,
+           eyebrow: GD && UD(`${CD}killedBy`),
+           title: GD ? xD(eD) : VD(UD, jD),
+           detail: nD || ZD,
+           state: kD
+         }), (0, cD.jsxs)("div", {
+           className: "BedwarsDeathLife",
+           children: [pD && LD && (0, cD.jsxs)(AD.e, {
+             as: "span",
+             level: 2,
+             surface: "card",
+             className: uD()("BedwarsDeathChip SmallTextBold", "gone" === LD ? "Bad" : "Good"),
+             children: [(0, cD.jsx)(mD, {
+               team: pD[3],
+               gone: "gone" === LD
+ ... (157 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L7792-L7804` → after: `L1449-L1538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R1449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L1449-L1538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/288.js#L1449-L1538) · [Before (L7792-L7804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/288.js#L7792-L7804)

```diff
-       }
-       close() {
-         this._closed || (Bp?.unregister(this), this._data instanceof kp ? (this._data._referenceCount--, 0 === this._data._referenceCount && this._data.close()) : cp(this._data) ? this._data.close() : this._data = new Uint8Array(0), this._closed = !0)
-       }
-       toAudioData() {
-         if (this._closed) throw new Error("AudioSample is closed.");
-         return this._data instanceof kp ? this._createAudioDataFromData() : cp(this._data) ? this._data.timestamp === this.microsecondTimestamp ? this._data.clone() : this._createAudioDataFromData() : new AudioData({
-           format: this.format,
-           sampleRate: this.sampleRate,
-           numberOfFrames: this.numberOfFrames,
-           numberOfChannels: this.numberOfChannels,
-           timestamp: this.microsecondTimestamp,
-           data: this._data.buffer instanceof ArrayBuffer ? this._data.buffer : this._data.slice()
+       })
+     }
+ 
+     function lJ(DD) {
+       let {
+         wire: JD,
+         myTeam: FD,
+         secondsLeft: sD,
+         close: UD
+       } = DD;
+       const {
+         t: xD
+       } = (0, BD.I)(), dD = (0, HJ.e)(), pD = (0, aJ.h)(), [zD] = (0, kD.useState)((() => performance.now())), jD = (0, mJ.j)(zD), [, tD, , eD, yD, rD, LD, fD, nD, qD] = JD;
+       return (0, cD.jsx)(gJ.d, {
+         close: UD,
+         togglePointerLock: !1,
+ ... (74 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L7806-L7824` → after: `L1540-L1558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R1540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L1540-L1558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/288.js#L1540-L1558) · [Before (L7806-L7824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/288.js#L7806-L7824)

```diff
-       }
-       _createAudioDataFromData() {
-         if (Xp(this.format)) {
-           const pp = this.allocationSize({
-               planeIndex: 0,
-               format: this.format
-             }),
-             op = new ArrayBuffer(pp * this.numberOfChannels);
-           for (let gp = 0; gp < this.numberOfChannels; gp++) this.copyTo(new Uint8Array(op, gp * pp, pp), {
-             planeIndex: gp,
-             format: this.format
-           });
-           return new AudioData({
-             format: this.format,
-             sampleRate: this.sampleRate,
-             numberOfFrames: this.numberOfFrames,
- ... (3 more removed lines; see GitHub link above)
+       })
+     }
+ 
+     function OJ(DD) {
+       let {
+         mvp: [JD, FD, kD, , , sD, UD]
+       } = DD;
+       const {
+         t: xD
+       } = (0, BD.I)(), dD = (0, SD.n)();
+       return (0, cD.jsxs)(AD.e, {
+         level: 3,
+         surface: "panel",
+         className: "BedwarsResultsMvp",
+         style: (0, ID.m)(kD),
+         children: [(0, cD.jsx)("span", {
+ ... (3 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L7826-L7840` → after: `L1560-L1563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R1560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L1560-L1563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/288.js#L1560-L1563) · [Before (L7826-L7840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/288.js#L7826-L7840)

```diff
-         } {
-           const pp = new ArrayBuffer(this.allocationSize({
-             planeIndex: 0,
-             format: this.format
-           }));
-           return this.copyTo(pp, {
-             planeIndex: 0,
-             format: this.format
-           }), new AudioData({
-             format: this.format,
-             sampleRate: this.sampleRate,
-             numberOfFrames: this.numberOfFrames,
-             numberOfChannels: this.numberOfChannels,
-             timestamp: this.microsecondTimestamp,
-             data: pp
+         }), (0, cD.jsx)("div", {
+           className: "BedwarsResultsMvpHead",
+           children: (0, cD.jsx)(SD.c, {
+             playerId: JD
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L7842-L7913` → after: `L1565-L1578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R1565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L1565-L1578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/288.js#L1565-L1578) · [Before (L7842-L7913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/288.js#L7842-L7913)

```diff
-         }
-       }
-       toAudioBuffer() {
-         if (this._closed) throw new Error("AudioSample is closed.");
-         const pp = new AudioBuffer({
-             numberOfChannels: this.numberOfChannels,
-             length: this.numberOfFrames,
-             sampleRate: this.sampleRate
-           }),
-           op = new Float32Array(this.allocationSize({
-             planeIndex: 0,
-             format: "f32-planar"
-           }) / 4);
-         for (let gp = 0; gp < this.numberOfChannels; gp++) this.copyTo(op, {
-           planeIndex: gp,
-           format: "f32-planar"
- ... (56 more removed lines; see GitHub link above)
+         }), (0, cD.jsx)("div", {
+           className: "BedwarsResultsMvpLabel SmallTextBold",
+           children: xD(`${CD}mvp`)
+         }), (0, cD.jsx)("div", {
+           className: "BedwarsResultsMvpName SmallTextBold",
+           children: dD(FD)
+         }), (0, cD.jsx)("div", {
+           className: "BedwarsResultsMvpStats SmallTextBold",
+           children: xD(`${CD}mvpStats`, {
+             finalKills: String(sD),
+             beds: String(UD)
+           })
+         })]
+       })
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L7915-L8055` → after: `L1580-L1619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R1580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L1580-L1619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/288.js#L1580-L1619) · [Before (L7915-L8055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/288.js#L7915-L8055)

```diff
-     const np = pp => {
-         switch (pp) {
-           case "u8":
-           case "u8-planar":
-             return 1;
-           case "s16":
-           case "s16-planar":
-             return 2;
-           case "s32":
-           case "s32-planar":
-           case "f32":
-           case "f32-planar":
-             return 4;
-           default:
-             throw new Error("Unknown AudioSampleFormat")
-         }
- ... (125 more removed lines; see GitHub link above)
+ 
+     function QJ(DD) {
+       let {
+         entry: [JD, FD],
+         mine: kD
+       } = DD;
+       const {
+         t: sD
+       } = (0, BD.I)();
+       return (0, cD.jsxs)("li", {
+         className: uD()("BedwarsResultsPlace SmallTextBold", {
+           Mine: kD
+         }),
+         style: (0, ID.m)(JD),
+         children: [(0, cD.jsxs)("span", {
+           className: "BedwarsResultsPlaceNumber",
+ ... (24 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L8057-L8080` → after: `L1621-L1645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R1621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L1621-L1645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/288.js#L1621-L1645) · [Before (L8057-L8080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/288.js#L8057-L8080)

```diff
-           Zp = new ArrayBuffer(gp);
-         return pp.copyTo(Zp, {
-           format: op,
-           planeIndex: 0
-         }), new Mp({
-           data: Zp,
-           format: op,
-           numberOfChannels: pp.numberOfChannels,
-           sampleRate: pp.sampleRate,
-           timestamp: pp.timestamp,
-           duration: pp.duration
-         })
-       }
-   },
-   42e3: (pp, op, gp) => {
-     gp.d(op, {
- ... (8 more removed lines; see GitHub link above)
+           JD = (0, UD.D)(((DD, JD) => (0, cD.jsx)(MJ, {
+             store: sD,
+             actions: DD,
+             showing: JD
+           })));
+         return () => {
+           DD(), JD()
+         }
+       }), [sD, xD.noTierLossKey]), (0, cD.jsx)(PJ, {
+         store: sD
+       })
+     }
+ 
+     function wJ(DD) {
+       return (0, cD.jsxs)(cD.Fragment, {
+         children: [(0, cD.jsx)(TJ, {
+ ... (9 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L8083` → after: `L1648-L1663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R1648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L1648-L1663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/288.js#L1648-L1663) · [Before (L8083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/288.js#L8083)

```diff
-         this.preambleText = null, this.preambleEmitted = !1, this.options = pp
+         this.mode = DD, this.store = new oD, this.votes = null, this.unregisterUi = null
+       }
+       open(DD) {
+         let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
+         document.body.classList.add(WJ);
+         const FD = (0, xD.f)(DD);
+         this.votes = FD, this.unregisterUi = (0, UD.M)((0, kD.createElement)(kD.Fragment, null, (0, kD.createElement)(wJ, {
+           store: this.store,
+           votes: FD,
+           mode: this.mode
+         }), JD), {
+           content: (0, kD.createElement)(KD, {
+             store: this.store,
+             titleKey: this.mode.boardTitleKey
+           })
+         })
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L8085-L8116` → after: `L1665-L1673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R1665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L1665-L1673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/288.js#L1665-L1673) · [Before (L8085-L8116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/288.js#L8085-L8116)

```diff
-       parse(pp) {
-         let op;
-         if (pp = pp.replaceAll("\r\n", "\n").replaceAll("\r", "\n"), Zp.lastIndex = 0, !this.preambleText) {
-           if (!Tp.test(pp)) throw new Error("WebVTT preamble incorrect.");
-           op = Zp.exec(pp);
-           const gp = pp.slice(0, op?.index ?? pp.length).trimEnd();
-           if (!gp) throw new Error("No WebVTT preamble provided.");
-           this.preambleText = gp, op && (pp = pp.slice(op.index), Zp.lastIndex = 0)
-         }
-         for (; op = Zp.exec(pp);) {
-           const gp = pp.slice(0, op.index),
-             Tp = op[1],
-             zp = op.index + op[0].length,
-             Op = pp.indexOf("\n", zp) + 1,
-             Dp = pp.slice(zp, Op).trim();
-           let Bp = pp.indexOf("\n\n", zp); - 1 === Bp && (Bp = pp.length);
- ... (16 more removed lines; see GitHub link above)
+       close() {
+         var DD, JD;
+         document.body.classList.remove(WJ), null === (DD = this.unregisterUi) || void 0 === DD || DD.call(this), this.unregisterUi = null, null === (JD = this.votes) || void 0 === JD || JD.dispose(), this.votes = null
+       }
+       mj(DD, JD) {
+         if (this.store.mj(DD, JD) && DD === sD) {
+           var FD;
+           const DD = this.store.get("lobby").wire;
+           null === (FD = this.votes) || void 0 === FD || FD.onCards("lobby" === DD[0] ? DD[7] : [])
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L8134-L8135` → after: `L1678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R1678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L1678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/288.js#L1678) · [Before (L8134-L8135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/288.js#L8134-L8135)

```diff
-   42015: (pp, op, gp) => {
-     var Zp;
+   38779: (DD, JD, FD) => {
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L8137` → after: `L1680-L1683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R1680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L1680-L1683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/288.js#L1680-L1683) · [Before (L8137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/288.js#L8137)

```diff
-       b: () => Bp,
+       C: () => zD,
+       F: () => BD,
+       c: () => UD,
+       d: () => sD,
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L8140` → after: `L1686-L1693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R1686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L1686-L1693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/288.js#L1686-L1693) · [Before (L8140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/288.js#L8140)

```diff
-       j: () => Op
+       i: () => pD,
+       m: () => xD,
+       o: () => hD,
+       p: () => rD,
+       s: () => LD,
+       t: () => eD,
+       u: () => tD,
+       y: () => uD
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L8142-L8160` → after: `L1695-L1702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R1695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L1695-L1702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/288.js#L1695-L1702) · [Before (L8142-L8160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/288.js#L8142-L8160)

```diff
-     var Tp = gp(42018),
-       zp = gp(41933);
-     "undefined" !== typeof(Zp || (Zp = gp.t(Tp, 2))) && (Zp || (Zp = gp.t(Tp, 2)));
-     class Op extends zp.j {
-       constructor() {
-         super(...arguments), this._writerAcquired = !1, this._monotonicity = null, this.onwrite = null
-       }
-       _setMonotonicity(pp) {
-         !1 !== this._monotonicity && (this._monotonicity = pp)
-       }
-       _dispatchWrite(pp, op) {
-         this.onwrite?.(pp, op), this._emit("write", {
-           start: pp,
-           end: op
-         })
-       }
- ... (3 more removed lines; see GitHub link above)
+     var kD = FD(424);
+     const sD = "bedwarsHud:",
+       UD = ["Coal", "Iron Bar", "Diamond", "Moonstone"];
+ 
+     function xD(DD) {
+       if ("" !== DD) return {
+         "--team": (0, kD.W)(DD),
+         "--teamText": (0, kD._)(DD)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L8163-L8177` → after: `L1705-L1749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R1705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L1705-L1749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/288.js#L1705-L1749) · [Before (L8163-L8177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/288.js#L8163-L8177)

```diff
-     const Dp = 65536,
-       ap = 2 ** 32;
-     class Bp extends Op {
-       constructor() {
-         let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
-         if (super(), this.buffer = null, this._maxPos = 0, !pp || "object" !== typeof pp) throw new TypeError("BufferTarget options, when provided, must be an object.");
-         if (void 0 !== pp.onFinalize && "function" !== typeof pp.onFinalize) throw new TypeError("options.onFinalize, when provided, must be a function.");
-         if (this._options = pp, this._supportsResize = "resize" in new ArrayBuffer(0), this._supportsResize) try {
-           this._buffer = new ArrayBuffer(Dp, {
-             maxByteLength: ap
-           })
-         } catch {
-           this._buffer = new ArrayBuffer(Dp), this._supportsResize = !1
-         } else this._buffer = new ArrayBuffer(Dp);
-         this._bytes = new Uint8Array(this._buffer)
+ 
+     function dD(DD) {
+       return `${(0,kD.U)(DD)} Bed`
+     }
+ 
+     function uD(DD) {
+       const JD = /^_?(\w+) Bed$/.exec(DD);
+       return JD ? (0, kD.K)(JD[1]) : null
+     }
+ 
+     function pD(DD, JD) {
+       return DD(`${sD}team_${JD}`)
+     }
+ 
+     function zD(DD, JD) {
+       return [...DD.filter((DD => {
+ ... (29 more added lines; see GitHub link above)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L8179-L8189` → after: `L1751-L1769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R1751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L1751-L1769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/288.js#L1751-L1769) · [Before (L8179-L8189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/288.js#L8179-L8189)

```diff
-       _ensureSize(pp) {
-         let op = this._buffer.byteLength;
-         for (; op < pp;) op *= 2;
-         if (op !== this._buffer.byteLength) {
-           if (op > ap) throw new Error("ArrayBuffer exceeded maximum size of 4294967296 bytes. Please consider using another target.");
-           if (this._supportsResize) this._buffer.resize(op);
-           else {
-             const pp = new ArrayBuffer(op),
-               gp = new Uint8Array(pp);
-             gp.set(this._bytes, 0), this._buffer = pp, this._bytes = gp
-           }
+     }
+ 
+     function eD(DD) {
+       return "slowerRespawns" === DD ? "hourglass" : "shield-halved"
+     }
+     const yD = new Set(["armour", "damage", "generator", "fortune", "bedTrap"]);
+ 
+     function hD(DD, JD, FD) {
+       return yD.has(JD) ? DD(`${sD}upgrade_${JD}`, {
+         level: (0, kD.O)(FD)
+       }) : DD("alarm" === JD && FD >= 2 ? `${sD}upgrade_recallAlarm` : `${sD}upgrade_${JD}`)
+     }
+ 
+     function rD(DD) {
+       return DD.chest ? null : UD.map((JD => {
+         let FD = 0;
+ ... (3 more added lines; see GitHub link above)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L8191-L8203` → after: `L1771-L1772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R1771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L1771-L1772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/288.js#L1771-L1772) · [Before (L8191-L8203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/288.js#L8191-L8203)

```diff
-       }
-       _start() {}
-       _write(pp, op) {
-         this._ensureSize(op + pp.byteLength), this._bytes.set(pp, op), this._maxPos = Math.max(this._maxPos, op + pp.byteLength), this._dispatchWrite(op, op + pp.byteLength)
-       }
-       async _flush() {}
-       async _finalize() {
-         this.buffer = this._buffer.slice(0, this._maxPos), this._options.onFinalize && await this._options.onFinalize(this.buffer), this._emit("finalized")
-       }
-       async _close() {}
-       _getSlice(pp, op) {
-         return this._bytes.slice(pp, op)
-       }
+         return FD
+       })).join(",")
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L8205-L8214` → after: `L1774-L1776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R1774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L1774-L1776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/288.js#L1774-L1776) · [Before (L8205-L8214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/288.js#L8205-L8214)

```diff
-     class Ip extends Op {
-       _start() {}
-       _write(pp, op) {
-         this._dispatchWrite(op, op + pp.byteLength)
-       }
-       async _flush() {}
-       async _finalize() {
-         this._emit("finalized")
-       }
-       async _close() {}
+ 
+     function GD(DD) {
+       return DD.split(",").map(Number)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L8216-L8233` → after: `L1778-L1787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R1778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L1778-L1787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/288.js#L1778-L1787) · [Before (L8216-L8233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/288.js#L8216-L8233)

```diff
-     class lp extends Op {
-       constructor(pp, op) {
-         super(), this._baseTarget = pp, this._offset = op
-       }
-       _start() {}
-       _write(pp, op) {
-         this._baseTarget._write(pp, this._offset + op), this._dispatchWrite(op, op + pp.byteLength)
-       }
-       _flush() {
-         return this._baseTarget._flush()
-       }
-       async _finalize() {
-         this._emit("finalized")
-       }
-       async _close() {}
-       _setMonotonicity(pp) {
- ... (2 more removed lines; see GitHub link above)
+ 
+     function BD(DD, JD) {
+       const FD = null === JD ? void 0 : GD(JD);
+       return Object.fromEntries(UD.map(((JD, kD) => {
+         var sD;
+         const UD = DD[JD],
+           xD = null !== (sD = null === UD || void 0 === UD ? void 0 : UD.amount) && void 0 !== sD ? sD : 0,
+           dD = null === UD || void 0 === UD ? void 0 : UD.inventoryAmount;
+         return [JD, FD && void 0 !== dD ? Math.max(0, xD + FD[kD] - dD) : xD]
+       })))
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L8235-L8239` → after: `L1789-L1795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R1789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L1789-L1795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/288.js#L1789-L1795) · [Before (L8235-L8239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/288.js#L8235-L8239)

```diff
-     class bp {
-       constructor(pp, op) {
-         if (this.rootPath = pp, this.getTarget = op, "string" !== typeof pp) throw new TypeError("rootPath must be a string.");
-         if ("function" !== typeof op) throw new TypeError("getTarget must be a function.")
-       }
+ 
+     function LD(DD, JD) {
+       const FD = GD(JD);
+       return UD.every(((JD, kD) => {
+         var sD;
+         return (null === (sD = DD[JD]) || void 0 === sD ? void 0 : sD.inventoryAmount) === FD[kD]
+       }))
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L8242-L8248` → after: `L1798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R1798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L1798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/288.js#L1798) · [Before (L8242-L8248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/288.js#L8242-L8248)

```diff
-   41992: (pp, op, gp) => {
-     gp.d(op, {
-       e: () => Zp
-     });
-     const Zp = "Mediabunny v1.61.3"
-   },
-   42007: (pp, op, gp) => {
+   66312: (DD, JD, FD) => {
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L8250` → after: `L1800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R1800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L1800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/288.js#L1800) · [Before (L8250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/288.js#L8250)

```diff
-       e: () => Tp
+       c: () => dD
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L8252-L8288` → after: `L1802-L1816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R1802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L1802-L1816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/288.js#L1802-L1816) · [Before (L8252-L8288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/288.js#L8252-L8288)

```diff
-     var Zp = gp(41933);
-     class Tp {
-       constructor(pp, op) {
-         if (this.finalized = !1, this.started = !1, this.pos = 0, this.trackedWrites = null, this.trackedStart = -1, this.trackedEnd = -1, pp._writerAcquired) throw new Error("Can't have multiple Writers for the same Target.");
-         this.target = pp, pp._setMonotonicity(op), pp._writerAcquired = !0
-       }
-       start() {
-         (0, Zp.K)(!this.started), this.target._start(), this.started = !0
-       }
-       write(pp) {
-         (0, Zp.K)(this.started && !this.finalized), this.maybeTrackWrites(pp), this.target._write(pp, this.pos), this.pos += pp.byteLength
-       }
-       seek(pp) {
-         this.pos = pp
-       }
-       getPos() {
- ... (21 more removed lines; see GitHub link above)
+     var kD = FD(424),
+       sD = FD(42404),
+       UD = FD(44844);
+     const xD = ["Leaf Bed", "_Leaf Bed Head", ...kD.Vc.flatMap((DD => [`${DD} Bed`, `_${DD} Bed Head`, `${DD} Strongbed`, `_${DD} Strongbed Head`]))];
+ 
+     function dD() {
+       let DD;
+       return {
+         onCreate(JD) {
+           DD = JD
+         },
+         altVetoBlocks: xD,
+         onPlayerAttemptAltAction(JD, FD, kD, xD, dD, uD) {
+           var pD;
+           if ((0, sD.c)(DD.getMetaInfo(dD).rootName) && !DD.isEntityInteractable(uD) && (0, UD.f)(null === (pD = DD.dN(JD)) || void 0 === pD ? void 0 : pD.typeObj.type)) return "preventAction"
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/289.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/289.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd)

#### 1. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L4-L6` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/289.js#L4-L8) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/289.js#L4-L6)

```diff
-   44581: (pp, op, gp) => {
-     gp.r(op), gp.d(op, {
-       default: () => zp
+   41208: (DD, JD, FD) => {
+     FD.d(JD, {
+       e: () => qD,
+       h: () => ID,
+       j: () => CD
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L8-L9` → after: `L10-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L10-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/289.js#L10-L26) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/289.js#L8-L9)

```diff
-     var Zp = gp(40553),
-       Tp = gp.n(Zp);
+     var kD = FD(41196),
+       sD = FD(6220),
+       UD = FD(41215),
+       xD = FD(6234);
+     const dD = new(FD(41221).b)(new URL(FD.p + FD.u(44), FD.b), {
+       name: "figurePictureWorker",
+       type: "module"
+     });
+     var uD = FD(1104),
+       pD = FD(105);
+     const zD = 3e4,
+       jD = 1e4;
+     let tD = null,
+       eD = !1,
+       yD = 0;
+     const hD = new Map;
+ ... (1 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L12` → after: `L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/289.js#L29) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/289.js#L12)

```diff
-       return Tp()('/*! For license information please see replayMoments.worker.f4eb3110.worker.js.LICENSE.txt */\n(()=>{var pp={13:(pp,op,gp)=>{var Zp=gp(21),Tp=gp(40);pp.exports={Protocol:Zp.Service,assemble:Zp.assembleProtocol},Tp.copyOwnProperties(Zp,pp.exports)},21:(pp,op,gp) … [truncated]
+       return !eD && "undefined" !== typeof Worker && "undefined" !== typeof OffscreenCanvas && "function" === typeof OffscreenCanvas.prototype.convertToBlob && "function" === typeof createImageBitmap && "undefined" !== typeof FileReader && !(0, pD.isWebKit)()
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L14-L17` → after: `L31-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L31-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/289.js#L31-L71) · [Before (L14-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/289.js#L14-L17)

```diff
-   },
-   40553: pp => {
-     pp.exports = function(pp, op, gp, Zp) {
-       var Tp = self || window;
+ 
+     function BD(DD) {
+       var JD;
+       eD || console.warn(`[loading-character] pictures are taken on the page, as their worker ${DD}`), eD = !0, null === (JD = tD) || void 0 === JD || JD.then((DD => {
+         DD.terminate()
+       }), (() => {})), tD = null;
+       for (const FD of hD.values()) FD("failed");
+       hD.clear()
+     }
+ 
+     function LD() {
+       return tD ??= (async () => {
+         const DD = await async function() {
+           return await dD.ready(), dD.start()
+         }(), JD = new Promise(((JD, FD) => {
+           DD.onmessage = FD => {
+ ... (25 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L21-L24` → after: `L567-L578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L567-L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/289.js#L567-L578) · [Before (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/289.js#L21-L24)

```diff
-           try {
-             zp = new Tp.Blob([pp])
-           } catch (Bp) {
-             (zp = new(Tp.BlobBuilder || Tp.WebKitBlobBuilder || Tp.MozBlobBuilder || Tp.MSBlobBuilder)).append(pp), zp = zp.getBlob()
+           const JD = await fetch(DD, {
+             signal: FD.signal
+           });
+           if (!JD.ok) return !1;
+           const kD = null === (xD = JD.body) || void 0 === xD ? void 0 : xD.getReader();
+           if (!kD) return !1;
+           for (;;) {
+             const {
+               done: DD
+             } = await kD.read();
+             if (DD) return !0;
+             sD()
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L26-L31` → after: `L580-L583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L580-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/289.js#L580-L583) · [Before (L26-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/289.js#L26-L31)

```diff
-           var Op = Tp.URL || Tp.webkitURL,
-             Dp = Op.createObjectURL(zp),
-             ap = new Tp[op](Dp, gp);
-           return Op.revokeObjectURL(Dp), ap
-         } catch (Bp) {
-           return new Tp[op]("data:application/javascript,".concat(encodeURIComponent(pp)), gp)
+         } catch {
+           return !1
+         } finally {
+           clearTimeout(kD), JD.removeEventListener("abort", UD)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/290.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/290.js` (50 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/290.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/290.js#L4-L7)

```diff
-   65177: (pp, op, gp) => {
-     gp.r(op), gp.d(op, {
-       loadGlbAsset: () => Lo,
-       loadGlbTree: () => Jo
+   41807: (DD, JD, FD) => {
+     FD.d(JD, {
+       d: () => UD
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L9-L42` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/290.js#L8-L9) · [Before (L9-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/290.js#L9-L42)

```diff
-     var Zp = gp(42373),
-       Tp = gp(848),
-       zp = gp(1536);
- 
-     function Op(pp) {
-       return (0, Tp.isThroughDiscordProxy)() ? `https://${zp.e.discordDomain}/${pp.href}` : pp.href
-     }
-     const Dp = {
-       scriptUrl: Op(new gp.U(gp(65179))),
-       wasmBinaryUrl: Op(new gp.U(gp(65181)))
-     };
-     var ap = gp(3341),
-       Bp = gp(40553),
-       Ip = gp.n(Bp);
- 
-     function lp() {
- ... (18 more removed lines; see GitHub link above)
+     var kD = FD(66),
+       sD = FD(5516);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L44-L78` → after: `L11-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L11-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/290.js#L11-L26) · [Before (L44-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/290.js#L44-L78)

```diff
-     function Fp() {
-       if (!Up) return Promise.reject(new Error("Draco: configureDracoPool was not called"));
-       const {
-         scriptUrl: pp,
-         wasmBinaryUrl: op
-       } = Up;
-       return rp ??= (0, ap.E)(op), rp.catch((() => {
-         rp = null
-       })), Sp.workersStarted++, Promise.all([rp, (0, qp.o)()]).then((op => {
-         let [gp] = op;
-         return new Promise(((op, Zp) => {
-           const Tp = new lp;
-           Tp.onerror = pp => {
-             Tp.onmessage = null, Tp.onerror = null, Tp.terminate(), Zp(new Error("Draco: the decode worker failed to start" + (pp.message ? `: ${pp.message}` : " (its script did not load)")))
-           }, Tp.onmessage = pp => {
-             let {
- ... (19 more removed lines; see GitHub link above)
+     function UD(DD, JD, FD) {
+       const UD = (0, kD.useRef)(null),
+         {
+           width: xD,
+           height: dD
+         } = (0, sD.e)(DD);
+       (0, kD.useEffect)((() => {
+         const FD = JD(DD.current);
+         return UD.current = FD, () => {
+           FD.close(), UD.current = null
+         }
+       }), [DD, JD]), (0, kD.useEffect)((() => {
+         xD <= 0 || dD <= 0 || UD.current.resize(xD, dD)
+       }), [xD, dD]), (0, kD.useEffect)((() => {
+         UD.current.show(FD)
+       }), [FD])
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L82-L133` → after: `L39-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L39-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/290.js#L39-L44) · [Before (L82-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/290.js#L82-L133)

```diff
-       pp.busy = !0, pp.releaseTimer && (clearTimeout(pp.releaseTimer), pp.releaseTimer = null);
-       pp.worker.then((gp => {
-         const Zp = vp++;
-         gp.onmessage = Tp => {
-           let {
-             data: zp
-           } = Tp;
-           if (("decoded" === zp.id || "decodeError" === zp.id) && zp.seq === Zp) {
-             if (gp.onmessage = null, gp.onerror = null, "decoded" === zp.id) return Sp.decodes++, op.resolve({
-               indices: zp.indices,
-               attributes: zp.attributes,
-               totalVertices: zp.totalVertices
-             }), void(() => {
-               const op = Vp.shift();
-               op ? yp(pp, op) : (pp.busy = !1, pp.releaseTimer = setTimeout((() => {
-                 const op = dp.indexOf(pp); - 1 !== op && dp.splice(op, 1), pp.worker.then((pp => {
- ... (36 more removed lines; see GitHub link above)
+       let [FD, kD, sD] = DD;
+       return [0, .5, 1].map((DD => ({
+         timeFraction: DD,
+         rotation: {
+           oJ: "catmull-rom-spline",
+           point: [FD, kD, sD + (.5 === DD ? JD : 0)]
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L135-L136` → after: `L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/290.js#L46) · [Before (L135-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/290.js#L135-L136)

```diff
-         Vp.push(pp)
-       }
+       })))
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L140-L299` → after: `L50-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L50-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/290.js#L50-L59) · [Before (L140-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/290.js#L140-L299)

```diff
-       return new Promise(((Zp, Tp) => {
-         sp({
-           data: new Int8Array(pp.buffer, pp.byteOffset, pp.byteLength).slice(),
-           attributeIds: op,
-           expected: gp,
-           resolve: Zp,
-           reject: Tp
-         })
-       }))
-     }
-     var Lp = gp(43824),
-       kp = gp(43839),
-       Mp = gp(38635),
-       np = gp(38631);
-     const Xp = {
-       index: -1,
- ... (144 more removed lines; see GitHub link above)
+       return {
+         MJ: 3200,
+         loop: !0,
+         aJ: {
+           Root: {
+             timeline: [0, .5, 1].map((DD => ({
+               timeFraction: DD,
+               position: {
+                 oJ: "catmull-rom-spline",
+                 point: [0, .5 === DD ? .18 : 0, 0]
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L301-L317` → after: `L61-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L61-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/290.js#L61-L68) · [Before (L301-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/290.js#L301-L317)

```diff
-             })),
-             sp = (null !== (lp = pp.textures) && void 0 !== lp ? lp : []).map(((op, gp) => {
-               var Zp, Tp;
-               const zp = void 0 === op.sampler ? Xp : {
-                 index: op.sampler,
-                 ...null === (Zp = pp.samplers) || void 0 === Zp ? void 0 : Zp[op.sampler]
-               };
-               return {
-                 index: gp,
-                 sampler: {
-                   index: zp.index,
-                   magFilter: zp.magFilter,
-                   minFilter: zp.minFilter,
-                   wrapS: zp.wrapS,
-                   wrapT: zp.wrapT
-                 },
- ... (1 more removed lines; see GitHub link above)
+             })))
+           },
+           HeadMesh: {
+             timeline: [0, .25, .75, 1].map((DD => ({
+               timeFraction: DD,
+               rotation: {
+                 oJ: "catmull-rom-spline",
+                 point: [0, .25 === DD ? .12 : .75 === DD ? -.12 : 0, 0]
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L319-L334` → after: `L70-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L70-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/290.js#L70-L76) · [Before (L319-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/290.js#L319-L334)

```diff
-             })),
-             Jp = (null !== (bp = pp.images) && void 0 !== bp ? bp : []).map(((pp, op) => ({
-               index: op,
-               name: pp.name,
-               mimeType: pp.mimeType,
-               bufferView: rp(pp.bufferView)
-             }))),
-             Lp = null !== (jp = (0, Mp.E)(pp)) && void 0 !== jp ? jp : 0;
-           return {
-             json: pp,
-             rootNodes: null !== (qp = null === (Cp = pp.scenes) || void 0 === Cp || null === (ip = Cp[Lp]) || void 0 === ip ? void 0 : ip.nodes) && void 0 !== qp ? qp : [],
-             nodes: Rp,
-             meshes: Sp,
-             materials: yp,
-             textures: sp,
-             images: Jp
+             })))
+           },
+           ArmLeftMesh: {
+             timeline: UD(DD, FD)
+           },
+           ArmRightMesh: {
+             timeline: UD(JD, -FD)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L336-L359` → after: `L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/290.js#L78) · [Before (L336-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/290.js#L336-L359)

```diff
-         }(gp, Zp)
-       } catch (zp) {
-         throw zp instanceof Mp.k ? zp : new Mp.k(`reading the GLB failed: ${zp instanceof Error?zp.message:String(zp)}`)
-       }
-     }
-     async function Wp(pp, op) {
-       var gp, Zp;
-       const Tp = pp.draco;
-       if (!Tp) throw new Mp.k("not a Draco primitive");
-       let zp;
-       try {
-         zp = await op(Tp.bufferView.bytes, Tp.attributeIds, Tp.expected)
-       } catch (Bp) {
-         throw new Mp.k(`Draco decoding failed: ${Bp instanceof Error?Bp.message:String(Bp)}`)
-       }
-       const {
- ... (8 more removed lines; see GitHub link above)
+         }
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L499-L503` → after: `L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/290.js#L101) · [Before (L499-L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/290.js#L499-L503)

```diff
-       return null !== (op = Np[null !== pp && void 0 !== pp ? pp : 10497]) && void 0 !== op ? op : 1
-     }
- 
-     function oo(pp) {
-       return 9728 === pp.minFilter || 9729 === pp.minFilter
+       return null !== (JD = kD.get(DD)) && void 0 !== JD ? JD : null
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L507-L512` → after: `L113-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L113-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/290.js#L113-L116) · [Before (L507-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/290.js#L507-L512)

```diff
-       var op, gp, Zp;
-       const Tp = Float64Array.from(null !== (op = pp.scale) && void 0 !== op ? op : [1, 1, 1]);
-       return pp.hasCamera && (Tp[0] = -1), {
-         translation: Float64Array.from(null !== (gp = pp.translation) && void 0 !== gp ? gp : [0, 0, 0]),
-         rotation: Float64Array.from(null !== (Zp = pp.rotation) && void 0 !== Zp ? Zp : [0, 0, 0, 1]),
-         scale: Tp
+       var JD;
+       return {
+         ...sD.c.store,
+         yaw: sD.c.store.yaw + (null !== (JD = kD.d[DD].previewYaw) && void 0 !== JD ? JD : 0)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L517-L523` → after: `L121-L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L121-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/290.js#L121-L123) · [Before (L517-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/290.js#L517-L523)

```diff
-       let {
-         translation: gp,
-         rotation: Zp,
-         scale: Tp
-       } = pp;
-       const zp = new Float32Array(16);
-       return (0, Lp.c)(Tp, 0, Zp, 0, gp, 0, zp), op && (0, Lp.i)(zp, op, 0, zp), zp
+       DD instanceof Promise ? DD.then(JD).catch((DD => {
+         console.error("Couldn't open the preview", DD)
+       })) : JD(DD)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L526-L552` → after: `L126-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L126-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/290.js#L126-L128) · [Before (L526-L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/290.js#L526-L552)

```diff
-       constructor(pp, op, gp, Zp) {
-         this.model = pp, this.decode = op, this.fileInfo = gp, this.uniqueRootUrl = Zp, this.primitives = void 0, this.parents = new Map, this.uses = new Map, this.own = new Map;
-         const Tp = new Set,
-           zp = (op, gp) => {
-             const Zp = pp.nodes[op];
-             if (this.parents.has(Zp)) throw new Mp.k(`/nodes/${op}: Invalid recursive node hierarchy`);
-             this.parents.set(Zp, gp);
-             const Op = null === Zp.mesh ? [] : pp.meshes[Zp.mesh].primitives,
-               Dp = Op.map((pp => {
-                 const op = Op.length > 1;
-                 return {
-                   name: op ? `${hp(Zp)}_primitive${pp.index}` : hp(Zp),
-                   node: Zp,
-                   primitive: pp,
-                   part: op,
-                   geometry: null
- ... (11 more removed lines; see GitHub link above)
+       constructor(DD) {
+         this.opened = null, this.view = null, this.size = null, this.closed = !1, xD(DD, (DD => {
+           this.closed ? DD.close() : (this.opened = DD, null !== this.size && DD.resize(this.size.width, this.size.height), null !== this.view && DD.show(this.view))
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L555-L563` → after: `L131-L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L131-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/290.js#L131-L133) · [Before (L555-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/290.js#L555-L563)

```diff
-       decodeGeometries() {
-         const pp = new Map;
-         return Promise.all(this.primitives.map((async op => {
-           const {
-             primitive: gp
-           } = op, Zp = gp.draco;
-           let Tp = Zp ? pp.get(Zp.bufferView.index) : Promise.resolve(Hp(gp));
-           Tp || (Tp = Wp(gp, this.decode).then((pp => xp(gp, pp))), pp.set(Zp.bufferView.index, Tp)), op.geometry = await Tp
-         })))
+       show(DD) {
+         var JD;
+         this.view = DD, null === (JD = this.opened) || void 0 === JD || JD.show(DD)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L565` → after: `L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/290.js#L135) · [Before (L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/290.js#L565)

```diff
-       parentOf(pp) {
+       resize(DD, JD) {
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L567` → after: `L137-L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L137-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/290.js#L137-L140) · [Before (L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/290.js#L567)

```diff
-         return null !== (op = this.parents.get(pp)) && void 0 !== op ? op : null
+         this.size = {
+           width: DD,
+           height: JD
+         }, null === (FD = this.opened) || void 0 === FD || FD.resize(DD, JD)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L569-L577` → after: `L142-L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L142-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/290.js#L142-L144) · [Before (L569-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/290.js#L569-L577)

```diff
-       meshesUnder(pp) {
-         const op = this.model.nodes.filter((pp => this.uses.has(pp)));
-         for (const Zp of op) {
-           const op = this.uses.get(Zp),
-             gp = op.find((op => op.name === pp));
-           if (gp) return 1 === op.length ? this.subtree(Zp) : this.own.get(Zp).includes(gp) ? [gp] : []
-         }
-         const gp = op.find((op => 1 !== this.uses.get(op).length && hp(op) === pp));
-         return gp ? this.subtree(gp) : null
+       close() {
+         var DD;
+         this.closed = !0, null === (DD = this.opened) || void 0 === DD || DD.close(), this.opened = null
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L579-L580` → after: `L146-L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L146-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/290.js#L146-L156) · [Before (L579-L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/290.js#L579-L580)

```diff
-       subtree(pp) {
-         return [...this.own.get(pp), ...pp.children.flatMap((pp => this.subtree(this.model.nodes[pp])))]
+     }
+     class uD {
+       constructor(DD) {
+         this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.closed = !1, this.ready = Promise.resolve(DD).then((DD => DD.ready)), xD(DD, (DD => {
+           if (this.closed) DD.close();
+           else {
+             this.opened = DD, null !== this.size && DD.resize(...this.size);
+             for (const [JD, FD] of this.cosmetics) DD.setCosmetic(JD, FD);
+             null !== this.armour && DD.setArmour(this.armour), this.still && DD.setStill(!0), this.parked && DD.setParked(!0)
+           }
+         }))
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L582-L588` → after: `L158-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L158-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/290.js#L158-L159) · [Before (L582-L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/290.js#L582-L588)

```diff
-       worldMatrix(pp, op, gp) {
-         let Zp = Zo(go(op ? tp : {}), null);
-         const Tp = [];
-         for (let Op = pp.part ? pp.node : this.parentOf(pp.node); Op; Op = this.parentOf(Op)) Tp.unshift(Op);
-         for (const Op of Tp) Zp = Zo(go(Op), Zp);
-         const zp = go(pp.part ? {} : pp.node);
-         return void 0 !== gp && zp.scale.fill(gp), Zo(zp, Zp)
+       get dev() {
+         return this.opened.dev
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L590-L595` → after: `L161-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L161-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/290.js#L161-L163) · [Before (L590-L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/290.js#L590-L595)

```diff
-       floats(pp) {
-         const {
-           vertexAttributes: op,
-           vertexCount: gp
-         } = pp.geometry;
-         return new Map(op.map((pp => [pp.kind, (0, kp.i)(pp, gp)])))
+       isReady() {
+         var DD, JD;
+         return null !== (DD = null === (JD = this.opened) || void 0 === JD ? void 0 : JD.isReady()) && void 0 !== DD && DD
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L597-L603` → after: `L165-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L165-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/290.js#L165-L167) · [Before (L597-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/290.js#L597-L603)

```diff
-       imageUrl(pp) {
-         return function(pp, op, gp) {
-           let {
-             name: Zp
-           } = op;
-           return `data:${pp}${Zp}#image${gp}`
-         }(this.uniqueRootUrl, this.fileInfo, pp)
+       setCosmetic(DD, JD) {
+         var FD;
+         this.cosmetics.set(DD, JD), null === (FD = this.opened) || void 0 === FD || FD.setCosmetic(DD, JD)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L605` → after: `L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/290.js#L169) · [Before (L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/290.js#L605)

```diff
-       textureDesc(pp, op) {
+       setNametag(DD) {
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L607-L651` → after: `L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/290.js#L171) · [Before (L607-L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/290.js#L607-L651)

```diff
-         let {
-           texture: Zp,
-           transform: Tp
-         } = pp;
-         const {
-           sampler: zp,
-           image: Op
-         } = this.model.textures[Zp], {
-           bufferView: Dp,
-           mimeType: ap,
-           name: Bp
-         } = this.model.images[Op], Ip = Tp && {
-           ...Tp.offset ? {
-             uOffset: Tp.offset[0],
-             vOffset: Tp.offset[1]
-           } : {},
- ... (29 more removed lines; see GitHub link above)
+         null === (JD = this.opened) || void 0 === JD || JD.setNametag(DD)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L653-L694` → after: `L173-L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L173-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/290.js#L173-L175) · [Before (L653-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/290.js#L653-L694)

```diff
-     }
-     async function zo(pp, op, gp, Zp, Tp, zp) {
-       let Op = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
-       const Dp = function(pp, op, gp) {
-           return "string" !== typeof op ? {
-             url: "",
-             rootUrl: pp,
-             name: gp()
-           } : op ? op.startsWith("data:") ? {
-             url: op,
-             rootUrl: pp,
-             name: ""
-           } : pp ? {
-             url: pp + op,
-             rootUrl: pp,
-             name: op
- ... (26 more removed lines; see GitHub link above)
+       playEmote(DD) {
+         var JD;
+         null === (JD = this.opened) || void 0 === JD || JD.playEmote(DD)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L696-L715` → after: `L177-L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L177-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/290.js#L177-L179) · [Before (L696-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/290.js#L696-L715)

```diff
-     }
-     var Oo = gp(43881),
-       Do = gp(43786),
-       ao = gp(44139);
- 
-     function Bo(pp) {
-       if (null === pp || void 0 === pp || !pp.min || !pp.max) return null;
-       const [op, gp, Zp] = pp.min, [Tp, zp, Op] = pp.max, {
-         BoundingInfo: Dp,
-         Gy: ap
-       } = (0, Oo.b)();
-       return new Dp(new ap(op, gp, Zp), new ap(Tp, zp, Op))
-     }
- 
-     function Io(pp) {
-       (0, Do.g)(pp) || (pp.geometry && pp.geometry.useBoundingInfoFromGeometry ? pp._updateBoundingInfo() : pp.refreshBoundingInfo(!0, !0))
- ... (4 more removed lines; see GitHub link above)
+       setArmour(DD) {
+         var JD;
+         this.armour = DD, null === (JD = this.opened) || void 0 === JD || JD.setArmour(DD)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L717-L719` → after: `L181-L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L181-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/290.js#L181-L183) · [Before (L717-L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/290.js#L717-L719)

```diff
-       viewBytes(pp) {
-         let op = this.viewData.get(pp.index);
-         return op || (op = this.bufferData.then((() => pp.bytes)), this.viewData.set(pp.index, op)), op
+       setParked(DD) {
+         var JD;
+         this.parked = DD, null === (JD = this.opened) || void 0 === JD || JD.setParked(DD)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L721-L723` → after: `L185-L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L185-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/290.js#L185-L187) · [Before (L721-L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/290.js#L721-L723)

```diff
-       viewBuffer(pp) {
-         let op = this.viewBuffers.get(pp.index);
-         return op || (op = this.viewBytes(pp).then((pp => new((0, Oo.b)().Tl)(this.ip.kU(), pp, !1))), this.viewBuffers.set(pp.index, op)), op
+       setStill(DD) {
+         var JD;
+         this.still = DD, null === (JD = this.opened) || void 0 === JD || JD.setStill(DD)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L725-L735` → after: `L189-L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L189-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/290.js#L189-L191) · [Before (L725-L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/290.js#L725-L735)

```diff
-       vertexBuffer(pp, op) {
-         const {
-           kind: gp,
-           data: Zp
-         } = op, Tp = `${pp.index}:${gp}`;
-         let zp = this.vertexBuffers.get(Tp);
-         if (!zp) {
-           const Op = pp.bufferView;
-           zp = Op ? this.viewBuffer(Op).then((pp => this.layoutVertexBuffer(pp, op))) : Promise.resolve(Zp).then((pp => new((0, Oo.b)().VertexBuffer)(this.ip.kU(), pp, gp, !1))), this.vertexBuffers.set(Tp, zp)
-         }
-         return zp
+       setOrbit(DD) {
+         var JD;
+         null === (JD = this.opened) || void 0 === JD || JD.setOrbit(DD)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L737-L747` → after: `L193-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L193-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/290.js#L193-L195) · [Before (L737-L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/290.js#L737-L747)

```diff
-       layoutVertexBuffer(pp, op) {
-         let {
-           kind: gp,
-           offset: Zp,
-           stride: Tp,
-           components: zp,
-           glType: Op,
-           isNormalized: Dp
-         } = op;
-         const ap = this.ip.kU();
-         return new((0, Oo.b)().VertexBuffer)(ap, pp, gp, !1, void 0, Tp, void 0, Zp, zp, Op, Dp, !0, void 0, !0)
+       resetCamera() {
+         var DD;
+         null === (DD = this.opened) || void 0 === DD || DD.resetCamera()
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L749-L794` → after: `L197-L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L197-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/290.js#L197-L199) · [Before (L749-L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/290.js#L749-L794)

```diff
-       load(pp, op, gp) {
-         const Zp = (0, Do.g)(gp),
-           Tp = pp => {
-             Zp || (gp._delayInfo = gp._delayInfo || [], -1 === gp._delayInfo.indexOf(pp) && gp._delayInfo.push(pp))
-           },
-           zp = op.draco;
-         if (zp) {
-           for (const pp in zp.attributeIds) Tp(pp);
-           let Op = this.dracoGeometry.get(zp.bufferView.index);
-           return Op || (Op = this.viewBytes(zp.bufferView).then((async () => {
-             let Tp;
-             try {
-               Tp = await Wp(op, this.decode)
-             } catch (ap) {
-               throw new Mp.k(`${pp}: ${ap instanceof Error?ap.message:String(ap)}`)
-             }
- ... (30 more removed lines; see GitHub link above)
+       setZoom(DD) {
+         var JD;
+         null === (JD = this.opened) || void 0 === JD || JD.setZoom(DD)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L796-L815` → after: `L201-L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L201-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/290.js#L201-L203) · [Before (L796-L815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/290.js#L796-L815)

```diff
-     }
-     var jo, qo = gp(43715),
-       Co = gp(42747),
-       io = gp(44050),
-       Uo = gp(43640),
-       ro = gp(43698),
-       Vo = gp(3329),
-       vo = gp(43675);
- 
-     function So(pp, op) {
-       pp.metadata = pp.metadata || {};
-       const gp = pp._internalMetadata = pp._internalMetadata || {},
-         Zp = gp.jW = gp.jW || {};
-       (Zp.pointers = Zp.pointers || []).push(op)
-     }
- 
- ... (4 more removed lines; see GitHub link above)
+       async untilDrawn(DD) {
+         var JD;
+         await this.ready, await (null === (JD = this.opened) || void 0 === JD ? void 0 : JD.untilDrawn(DD))
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L817-L835` → after: `L205-L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L205-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/290.js#L205-L209) · [Before (L817-L835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/290.js#L817-L835)

```diff
-     }
- 
-     function Fo(pp, op) {
-       op.position = pp.translation ? Co.j.FromArray(pp.translation) : Co.j.Zero(), op.rotationQuaternion = pp.rotation ? Co.d.FromArray(pp.rotation) : Co.d.Identity(), op.Al = pp.scale ? Co.j.FromArray(pp.scale) : Co.j.One()
-     }
-     class Ao {
-       constructor(pp, op) {
-         if (this.ip = pp, this.meshes = [], this.transformNodes = [], this.geometries = [], this.materials = [], this.textures = [], this.rootNodes = [], this.release = null, op) {
-           const op = pp.kU(),
-             gp = pp.NK.add((() => {
-               this.dispose()
-             })),
-             Zp = op.Ugp.add((() => {
-               for (const pp of [...this.geometries, ...this.meshes, ...this.textures]) pp._rebuild()
-             }));
-           this.release = () => {
- ... (3 more removed lines; see GitHub link above)
+       drawWaitState() {
+         var DD, JD, FD;
+         return null === this.opened ? {
+           opened: "false"
+         } : null !== (DD = null === (JD = (FD = this.opened).drawWaitState) || void 0 === JD ? void 0 : JD.call(FD)) && void 0 !== DD ? DD : {}
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L837-L838` → after: `L211-L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L211-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/290.js#L211-L213) · [Before (L837-L838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/290.js#L837-L838)

```diff
-       getNodes() {
-         return [...this.meshes, ...this.transformNodes]
+       cantDraw() {
+         var DD, JD, FD;
+         return null !== (DD = null === (JD = this.opened) || void 0 === JD || null === (FD = JD.cantDraw) || void 0 === FD ? void 0 : FD.call(JD)) && void 0 !== DD && DD
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L840-L848` → after: `L215-L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L215-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/290.js#L215-L217) · [Before (L840-L848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/290.js#L840-L848)

```diff
-       addAllToScene() {
-         if (this.release) {
-           this.release(), this.release = null;
-           for (const pp of this.meshes) this.ip.Vgp(pp);
-           for (const pp of this.materials) this.ip.addMaterial(pp);
-           for (const pp of this.geometries) this.ip.addGeometry(pp);
-           for (const pp of this.transformNodes) this.ip.addTransformNode(pp);
-           for (const pp of this.textures) this.ip.addTexture(pp)
-         }
+       resize() {
+         for (var DD, JD = arguments.length, FD = new Array(JD), kD = 0; kD < JD; kD++) FD[kD] = arguments[kD];
+         this.size = FD, null === (DD = this.opened) || void 0 === DD || DD.resize(...FD)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L850` → after: `L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/290.js#L219) · [Before (L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/290.js#L850)

```diff
-       dispose() {
+       close() {
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L852-L856` → after: `L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/290.js#L221) · [Before (L852-L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/290.js#L852-L856)

```diff
-         for (const op of [this.meshes, this.materials, this.geometries, this.transformNodes, this.textures]) {
-           for (const pp of op.slice()) pp.dispose();
-           op.length = 0
-         }
-         null === (pp = this.release) || void 0 === pp || pp.call(this), this.release = null
+         this.closed = !0, null === (DD = this.opened) || void 0 === DD || DD.close(), this.opened = null
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L859-L861` → after: `L224-L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L224-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/290.js#L224-L226) · [Before (L859-L861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/290.js#L859-L861)

```diff
-     class yo {
-       constructor(pp, op, gp, Zp, Tp, zp, Op) {
-         this.asset = pp, this.ip = op, this.tree = gp, this.geometryData = Tp, this.materials = zp, this.lite = Op, this.container = void 0, this.root = null, this.nodeObjects = new Map, this.nodePrimitives = new Map, this.materialData = new Map, this.container = Zp ? gp : null
+     const pD = new class {
+       constructor() {
+         this.host = null, this.makeDefault = null
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L863-L872` → after: `L228-L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L228-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/290.js#L228-L229) · [Before (L863-L872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/290.js#L863-L872)

```diff
-       create(pp) {
-         if (this.lite) return pp();
-         const op = this.ip;
-         op._blockEntityCollection = !!this.container;
-         try {
-           const op = pp();
-           return this.container && (op._parentContainer = this.container), op
-         } finally {
-           op._blockEntityCollection = !1
-         }
+       setHost(DD) {
+         this.host = DD
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L874-L875` → after: `L231-L232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L231-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/290.js#L231-L232) · [Before (L874-L875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/290.js#L874-L875)

```diff
-       node(pp, op) {
-         return this.create((() => this.lite ? op ? (0, io.c)(this.lite, pp) : (0, io.i)(this.lite, pp) : op ? new((0, Oo.b)().Mesh)(pp, this.ip) : new((0, Oo.b)().TransformNode)(pp, this.ip)))
+       setDefaultHost(DD) {
+         this.makeDefault = DD
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L877-L903` → after: `L234-L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L234-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/290.js#L234-L237) · [Before (L877-L903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/290.js#L877-L903)

```diff
-       async load() {
-         var pp;
-         this.asset.model.json.nodes && this.createRoot();
-         const op = this.lite ? null : this.ip,
-           gp = null !== (pp = null === op || void 0 === op ? void 0 : op.blockMaterialDirtyMechanism) && void 0 !== pp && pp;
-         let Zp;
-         op && (op.blockMaterialDirtyMechanism = !0);
-         try {
-           Zp = this.loadScene()
-         } finally {
-           null === op || void 0 === op || op._forceBlockMaterialDirtyMechanism(gp)
-         }
-         await Zp;
-         const {
-           root: Tp,
-           tree: zp
- ... (11 more removed lines; see GitHub link above)
+       current() {
+         if (null === this.host) {
+           if (null === this.makeDefault) throw new Error("no preview host");
+           this.host = this.makeDefault()
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L906-L908` → after: `L241-L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L241-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/290.js#L241-L242) · [Before (L906-L908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/290.js#L906-L908)

```diff
-       createRoot() {
-         const pp = this.node("__root__", !0);
-         this.root = pp, pp.dF(!1), this.ip.useRightHandedSystem || Fo(tp, pp)
+       openMob(DD) {
+         return new dD(this.current().openMob(DD))
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L910-L915` → after: `L244-L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L244-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/290.js#L244-L245) · [Before (L910-L915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/290.js#L910-L915)

```diff
-       loadScene() {
-         const pp = [];
-         for (const op of this.asset.model.rootNodes) pp.push(this.loadNode(this.asset.model.nodes[op], (pp => {
-           pp.parent = this.root
-         })));
-         return pp.push(Promise.resolve()), Promise.all(pp).then((() => {}))
+       openPet(DD) {
+         return new dD(this.current().openPet(DD))
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L917-L947` → after: `L247-L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L247-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/290.js#L247-L248) · [Before (L917-L947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/290.js#L917-L947)

```diff
-       loadNode(pp, op) {
-         const gp = `/nodes/${pp.index}`,
-           Zp = [],
-           Tp = Tp => {
-             if (So(Tp, gp), Fo(pp, Tp), pp.hasCamera && !this.ip.useRightHandedSystem) {
-               const {
-                 Al: pp
-               } = Tp;
-               pp.set(-1, pp.y, pp.z)
-             }
-             for (const op of pp.children) Zp.push(this.loadNode(this.asset.model.nodes[op], (pp => {
-               pp.parent = Tp
-             })));
-             (gp => {
-               Ro(gp, pp.extras), op(gp)
-             })(Tp)
- ... (15 more removed lines; see GitHub link above)
+       openMobLineup(DD) {
+         return new dD(this.current().openMobLineup(DD))
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L949-L967` → after: `L250-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L250-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/290.js#L250-L251) · [Before (L949-L967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/290.js#L949-L967)

```diff
-       loadMesh(pp, op, gp, Zp) {
-         const Tp = [],
-           zp = hp(op);
-         if (1 === gp.primitives.length) {
-           const Zp = gp.primitives[0];
-           Tp.push(this.loadPrimitive(`${pp}/primitives/${Zp.index}`, zp, Zp, (pp => {
-             this.nodeObjects.set(op.index, pp), this.nodePrimitives.set(op.index, [pp])
-           })))
-         } else {
-           const Zp = this.node(zp, !1);
-           this.nodeObjects.set(op.index, Zp);
-           const Op = [];
-           this.nodePrimitives.set(op.index, Op);
-           for (const op of gp.primitives) Tp.push(this.loadPrimitive(`${pp}/primitives/${op.index}`, `${zp}_primitive${op.index}`, op, (pp => {
-             pp.parent = Zp, Op.push(pp)
-           })))
- ... (3 more removed lines; see GitHub link above)
+       client() {
+         return this.current().client
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L969-L985` → after: `L253-L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L253-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/290.js#L253-L254) · [Before (L969-L985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/290.js#L969-L985)

```diff
-       loadPrimitive(pp, op, gp, Zp) {
-         const Tp = [],
-           zp = this.node(op, !0);
-         if (zp.sideOrientation = this.ip.useRightHandedSystem ? Uo.e.CounterClockWiseSideOrientation : Uo.e.ClockWiseSideOrientation, Tp.push(this.geometryData.load(pp, gp, zp).then((pp => {
-             if ((0, Do.g)(zp)) {
-               var op, gp;
-               const Zp = pp;
-               zp.replaceModel(Zp, Int32Array.of(0, null !== (op = null === (gp = Zp.indexData) || void 0 === gp ? void 0 : gp.length) && void 0 !== op ? op : Zp.vertexCount, 0, Zp.vertexCount))
-             } else this.create((() => (pp.applyToMesh(zp), pp)))
-           }))), this.materials) {
-           const pp = 0 === gp.mode ? Uo.e.PointListDrawMode : Uo.e.TriangleFillMode,
-             op = null === gp.material ? null : this.asset.model.materials[gp.material];
-           Tp.push(this.loadMaterial(op, pp, (pp => {
-             zp.material = pp
-           })))
-         }
- ... (1 more removed lines; see GitHub link above)
+       sharesCharacter() {
+         return !0 === this.current().sharesCharacter
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L987-L991` → after: `L256-L257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L256-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/290.js#L256-L257) · [Before (L987-L991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/290.js#L987-L991)

```diff
-       loadMaterial(pp, op, gp) {
-         var Zp;
-         const Tp = `${null!==(Zp=null===pp||void 0===pp?void 0:pp.index)&&void 0!==Zp?Zp:"default"}:${op}`;
-         let zp = this.materialData.get(Tp);
-         return zp || (zp = this.createMaterial(pp, op), this.materialData.set(Tp, zp)), gp(zp.material), zp.promise
+       openCharacter(DD, JD) {
+         return new uD(this.current().openCharacter(DD, JD))
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L1033-L1044` → after: `L260-L270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L260-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/290.js#L260-L270) · [Before (L1033-L1044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/290.js#L1033-L1044)

```diff
-     async function Jo(pp, op, gp, Tp, zp) {
-       try {
-         return await async function(pp, op, gp, Tp, zp, Op) {
-           var Dp;
-           let ap;
-           const Bp = null === (Dp = (0, Vo.g)()) || void 0 === Dp ? void 0 : Dp.sl,
-             Ip = null !== Bp && void 0 !== Bp && Bp.pL && op === Bp.rK() ? Bp : null,
-             lp = zp && !Ip;
-           return await zo(pp, op, gp, Tp, Zp.c, (pp => (ap = new Ao(op, lp), new yo(pp, op, ap, lp, new bo(op, Tp), Op, Ip).load())), !zp), ap
-         }(pp, op, gp, Jp, Tp, zp)
-       } finally {
-         so()
+   },
+   38865: (DD, JD, FD) => {
+     FD.d(JD, {
+       d: () => kD.e,
+       g: () => xD,
+       j: () => kD.i
+     });
+     var kD = FD(38869);
+     class sD {
+       constructor(DD) {
+         this.load = DD, this.loaded = null, this.loading = null
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L1046-L1051` → after: `L272-L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L272-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/290.js#L272-L275) · [Before (L1046-L1051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/290.js#L1046-L1051)

```diff
-     }
-     async function Lo(pp, op, gp, Tp) {
-       try {
-         return await zo(pp, op, gp, Jp, Zp.c, (pp => Tp(pp, new bo(op, Jp))))
-       } finally {
-         so()
+       run(DD) {
+         return null !== this.loaded ? DD(this.loaded) : (this.loading ??= this.load().then((DD => (this.loaded = DD, DD)), (DD => {
+           throw this.loading = null, DD
+         })), this.loading.then(DD))
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L1054-L1079` → after: `L278-L292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L278-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/290.js#L278-L292) · [Before (L1054-L1079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/290.js#L1054-L1079)

```diff
-     jo = Dp, Up || (Up = {
-       scriptUrl: new URL(jo.scriptUrl, location.href).href,
-       wasmBinaryUrl: new URL(jo.wasmBinaryUrl, location.href).href
-     })
-   },
-   40553: pp => {
-     pp.exports = function(pp, op, gp, Zp) {
-       var Tp = self || window;
-       try {
-         try {
-           var zp;
-           try {
-             zp = new Tp.Blob([pp])
-           } catch (Bp) {
-             (zp = new(Tp.BlobBuilder || Tp.WebKitBlobBuilder || Tp.MozBlobBuilder || Tp.MSBlobBuilder)).append(pp), zp = zp.getBlob()
-           }
- ... (10 more removed lines; see GitHub link above)
+     class UD {
+       constructor() {
+         this.client = "js", this.sharesCharacter = !0, this.mobScene = new sD((() => Promise.all([FD.e(134), FD.e(100), FD.e(101), FD.e(104), FD.e(103), FD.e(105), FD.e(102), FD.e(359), FD.e(334), FD.e(333), FD.e(107), FD.e(247), FD.e(132), FD.e(319), FD.e(257), FD.e(164), FD.e(3 … [truncated]
+       }
+       openMob(DD) {
+         return this.mobScene.run((JD => JD.openMobPreview(DD)))
+       }
+       openPet(DD) {
+         return this.mobScene.run((JD => JD.openPetPreview(DD)))
+       }
+       openMobLineup(DD) {
+         return this.mobScene.run((JD => JD.openMobLineupPreview(DD)))
+       }
+       openCharacter(DD, JD) {
+         return this.characterScene.run((FD => FD.openCharacterPreview(DD, JD)))
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L1083-L1087` → after: `L301-L356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L301-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/290.js#L301-L356) · [Before (L1083-L1087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/290.js#L1083-L1087)

```diff
-   65181: (pp, op, gp) => {
-     pp.exports = gp.p + "static/media/draco_decoder_gltf_v2_1.1207caa8c6e38dc2aa04.wasm"
-   },
-   65179: (pp, op, gp) => {
-     pp.exports = gp.p + "static/media/draco_wasm_wrapper_gltf_v2_1.8b33994b6159ad3fc976.js"
+   68869: (DD, JD, FD) => {
+     FD.r(JD), FD.d(JD, {
+       FrontlineMvpLineup: () => zD
+     });
+     var kD = FD(66),
+       sD = FD(1319),
+       UD = FD.n(sD),
+       xD = FD(38865),
+       dD = FD(41772),
+       uD = FD(41807),
+       pD = FD(1349);
+     const zD = (0, kD.memo)((function(DD) {
+       let {
+         players: JD,
+         className: FD
+       } = DD;
+ ... (40 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/291.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/291.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade)

#### 1. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/291.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/291.js#L4)

```diff
-   65186: (pp, op, gp) => {
+   68876: (DD, JD, FD) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/291.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/291.js#L6)

```diff
-       default: () => zp
+       MobPreview: () => jD
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L8-L9` → after: `L8-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/291.js#L8-L14) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/291.js#L8-L9)

```diff
-     var Zp = gp(40553),
-       Tp = gp.n(Zp);
+     var kD = FD(66),
+       sD = FD(1319),
+       UD = FD.n(sD),
+       xD = FD(41807),
+       dD = FD(38865),
+       uD = FD(41772),
+       pD = FD(1349);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L11-L12` → after: `L16-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L16-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/291.js#L16-L17) · [Before (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/291.js#L11-L12)

```diff
-     function zp() {
-       return Tp()('/*! For license information please see wzxp2c.procGen.worker.6a32796e.worker.js.LICENSE.txt */\n(()=>{var pp={62:pp=>{const op="object"===typeof performance&&performance&&"function"===typeof performance.now?performance:Date,gp=()=>op.now(),Zp=pp=>pp===1/0||(pp= … [truncated]
+     function zD(DD) {
+       return dD.j.openMob(DD)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L15-L24` → after: `L38-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L38-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/291.js#L38-L110) · [Before (L15-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/291.js#L15-L24)

```diff
-   40553: pp => {
-     pp.exports = function(pp, op, gp, Zp) {
-       var Tp = self || window;
-       try {
-         try {
-           var zp;
-           try {
-             zp = new Tp.Blob([pp])
-           } catch (Bp) {
-             (zp = new(Tp.BlobBuilder || Tp.WebKitBlobBuilder || Tp.MozBlobBuilder || Tp.MSBlobBuilder)).append(pp), zp = zp.getBlob()
+   41807: (DD, JD, FD) => {
+     FD.d(JD, {
+       d: () => UD
+     });
+     var kD = FD(66),
+       sD = FD(5516);
+ 
+     function UD(DD, JD, FD) {
+       const UD = (0, kD.useRef)(null),
+         {
+           width: xD,
+           height: dD
+         } = (0, sD.e)(DD);
+       (0, kD.useEffect)((() => {
+         const FD = JD(DD.current);
+         return UD.current = FD, () => {
+ ... (57 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/292.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/292.js` (35 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93)

#### 1. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L4-L9` → after: `L4-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L4-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/292.js#L4-L12) · [Before (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/292.js#L4-L9)

```diff
-   40646: (pp, op, gp) => {
-     function Zp(pp, op, gp) {
-       if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(pp, op).getContext("2d", gp);
-       const Zp = document.createElement("canvas");
-       return Zp.width = pp, Zp.height = op, Zp.getContext("2d", gp)
-     }
+   41723: (DD, JD, FD) => {
+     FD.r(JD), FD.d(JD, {
+       default: () => sJ
+     });
+     var kD = FD(66);
+     const sD = "newPlayerDeal",
+       UD = 36e5,
+       xD = [4, 12, 20, 20, 30];
+     const dD = 12 * UD;
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L11-L12` → after: `L14-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L14-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/292.js#L14-L15) · [Before (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/292.js#L11-L12)

```diff
-     function Tp(pp, op) {
-       return pp.getContext("2d", op)
+     function uD(DD) {
+       return DD - dD
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L29-L32` → after: `L19-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L19-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/292.js#L19-L20) · [Before (L29-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/292.js#L29-L32)

```diff
-       const Dp = pp + Zp,
-         ap = op + zp,
-         Bp = gp + Zp;
-       return Dp < 0 || Dp >= Tp || Bp < 0 || Bp >= Tp || ap < 0 || ap >= Op ? -1 : (Dp * Tp + Bp) * Op + ap
+       const kD = uD(FD);
+       return JD >= kD && JD < FD && (null === DD.lastShownAt || DD.lastShownAt < kD)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L61-L181` → after: `L23-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L23-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/292.js#L23-L31) · [Before (L61-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/292.js#L61-L181)

```diff
-     function Bp(pp) {}
- 
-     function Ip(pp) {}
-   },
-   40889: (pp, op, gp) => {
-     gp.d(op, {
-       c: () => vp,
-       g: () => ip,
-       j: () => Kp,
-       m: () => Lp,
-       q: () => tp,
-       u: () => np,
-       w: () => Xp,
-       A: () => Vp,
-       B: () => rp,
-       C: () => dp,
- ... (105 more removed lines; see GitHub link above)
+     function zD(DD, JD) {
+       const {
+         arrival: FD,
+         now: kD,
+         endsAt: sD,
+         playedOnDevice: dD
+       } = JD;
+       return !(kD >= sD || !dD) && (!(!pD(DD, kD, sD) && 0 !== DD.shownCount && null !== DD.lastShownAt) || "open" === FD && kD - DD.lastShownAt >= (uD = DD.shownCount, xD[Math.min(Math.max(uD, 1), xD.length) - 1] * UD));
+       var uD
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L183` → after: `L33-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L33-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/292.js#L33-L61) · [Before (L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/292.js#L183)

```diff
-     const Dp = new zp.e(0);
+     var jD = FD(414),
+       tD = FD(1902),
+       eD = FD(18),
+       yD = FD(2088),
+       hD = FD(2227),
+       rD = FD(4527),
+       GD = FD(4532),
+       BD = FD(2736),
+       LD = FD(1455),
+       SD = FD(1393);
+     var fD = FD(1748),
+       nD = FD(27),
+       qD = FD(1186),
+       ID = FD(4388),
+       cD = FD(1755),
+       CD = FD(4396),
+ ... (13 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L186-L213` → after: `L64-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L64-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/292.js#L64-L129) · [Before (L186-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/292.js#L186-L213)

```diff
-       if (0 === pp) return Dp;
-       const op = new zp.e(Zp.kc);
-       for (let gp = 0; gp < Zp.kc; gp++) op[gp] = pp >>> 8 * gp & 255;
-       return op
-     }
-     class Bp {
-       constructor(pp, op) {
-         this.input = void 0, this.net = void 0, this.worker = void 0, this.cmd = void 0, this.input = new Op(op, {
-           ptr: () => pp.Rb(),
-           capacity: () => pp.o5(),
-           reserve: op => pp.Ipp(op)
-         }), this.net = new Op(op, {
-           ptr: () => pp.K8(),
-           capacity: () => pp.W8(),
-           reserve: op => pp.lpp(op)
-         }), this.worker = new Op(op, {
- ... (12 more removed lines; see GitHub link above)
+       let {
+         shownView: JD,
+         close: FD,
+         shownAt: sD
+       } = DD;
+       const {
+         t: UD
+       } = (0, mD.I)(), xD = (0, TD.Q)(), {
+         purchaseUnderWay: dD,
+         notice: uD,
+         needsLogin: pD,
+         buyPack: zD
+       } = (0, aD.i)("popup", (() => {
+         FD(!1)
+       })), jD = null === xD;
+       (0, kD.useEffect)((() => {
+ ... (50 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L240-L253` → after: `L132-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L132-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/292.js#L132-L139) · [Before (L240-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/292.js#L240-L253)

```diff
-     function mp(pp, op) {
-       pp.forEachWorkerOut(((gp, Tp, zp) => {
-         if ((0, Zp.ye)(gp)) try {
-           var Op;
-           null === (Op = op.worldgen) || void 0 === Op || Op.take(gp, zp)
-         } catch (ap) {
-           pp.crash(Fp, ap)
-         } else try {
-           var Dp;
-           null === (Dp = op.mesh) || void 0 === Dp || Dp.take(gp, Tp, zp)
-         } catch (ap) {
-           pp.crash(Xp, ap)
-         }
-       }))
+     function oD(DD) {
+       let {
+         arm: JD,
+         children: FD
+       } = DD;
+       return (0, kD.useEffect)((() => {
+         (0, TD.I)(!0)
+       }), []), (0, TD.T)(JD, "popup"), FD
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L257-L260` → after: `L142-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L142-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/292.js#L142-L145) · [Before (L257-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/292.js#L257-L260)

```diff
-     function cp(pp, op) {
-       let gp = !1;
-       const Zp = () => {
-         gp = !1, op()
+     function gD(DD) {
+       let JD = null;
+       const FD = {
+         current: 1 / 0
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L262-L264` → after: `L147-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L147-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/292.js#L147-L167) · [Before (L262-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/292.js#L262-L264)

```diff
-       return () => {
-         !gp && pp.cursor >= Wp && (gp = !0, queueMicrotask(Zp))
-       }
+       let kD = () => {};
+       fD.NotificationProvider.showCustomPopup({
+         body: sD => (kD = sD, (0, RD.jsx)(oD, {
+           arm: DD.arm,
+           children: (0, RD.jsx)(HD, {
+             shownView: DD,
+             close: DD => {
+               JD ??= DD, sD()
+             },
+             shownAt: FD
+           })
+         })),
+         middleScreenPopupContainerClassName: "NewPlayerDealPopupContainer",
+         middleScreenPopupClassName: "NewPlayerDealPopupPanel",
+         dismiss: () => {
+           (0, ND.k)(FD.current, performance.now()) || kD()
+ ... (5 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L266` → after: `L169-L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L169-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/292.js#L169-L172) · [Before (L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/292.js#L266)

```diff
-     const Gp = new Set([Up, rp, Fp, Xp]);
+     const vD = 2500,
+       PD = 6e4;
+     const lD = 500,
+       OD = 6e4;
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L269` → after: `L175-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L175-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/292.js#L175-L181) · [Before (L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/292.js#L269)

```diff
-       return Mp.has(pp.site) ? pp.error instanceof WebAssembly.RuntimeError || (0, Tp.k)(pp.error) : !Gp.has(pp.site) && pp.error instanceof Error
+       const JD = Date.now() + OD;
+       return new Promise((FD => {
+         const kD = () => {
+           DD() ? (0, CD.g)() || fD.NotificationProvider.hasPopup() || (0, cD.i)() || (0, TD.s)() || (0, yD.x)() ? Date.now() > JD ? FD(!1) : setTimeout(kD, lD) : FD(!0) : FD(!1)
+         };
+         kD()
+       }))
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L271-L283` → after: `L183-L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L183-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/292.js#L183-L185) · [Before (L271-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/292.js#L271-L283)

```diff
-     const Pp = "events",
-       Hp = [],
-       Yp = "debugLog",
-       xp = "terrainTextures",
-       Qp = "setShaderPack",
-       Ep = "sunShadowTextures",
-       hp = "joinWarm",
-       tp = {
-         Home: 0,
-         Play: 1,
-         Joined: 2
-       },
-       ep = new TextDecoder;
+     const XD = "newPlayerDealPointerDeferred_";
+     let wD = !1,
+       WD = null;
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L286-L299` → after: `L188-L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L188-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/292.js#L188-L189) · [Before (L286-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/292.js#L286-L299)

```diff
-       const {
-         site: gp,
-         error: Tp,
-         header: zp
-       } = pp, Op = zp ? (0, Zp.ue)(zp.lastError) : "noFrame", Dp = `CORE-${gp===Up?Op:gp}`, ap = null === Tp || void 0 === Tp ? "" : ` ${(0,lp.j)(Tp)}`, Bp = {
-         site: gp,
-         wasmBuild: op.wasm,
-         clientVersion: op.client
-       };
-       return zp && (Bp.status = String(zp.status), Bp.lastError = Op, Bp.lastErrorCode = String(zp.lastError), Bp.lastErrorDetail = String(zp.lastErrorDetail), Bp.errorCount = String(zp.errorCount), Bp.frameIndex = String(zp.frameIndex), Bp.tickIndex = String(zp.tickIndex)), {
-         code: Dp,
-         message: `core ${gp}, last error ${Op};${ap}`,
-         details: Bp
-       }
+       var FD;
+       return (null === (FD = WD) || void 0 === FD ? void 0 : FD.accountId) === JD && WD.shownCount === DD.shownCount
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L301-L476` → after: `L191-L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L191-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/292.js#L191-L211) · [Before (L301-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/292.js#L301-L476)

```diff
-     class Kp {
-       constructor(pp, op, gp) {
-         let Zp = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-         this.core = pp, this.memory = op, this.handlers = gp, this.webGpu = Zp, this.rings = void 0, this.lastHeader = null, this.lastFrameKind = "none", this.coreReturnedMs = 0, this.stopped = !1, this.netKept = 0, this.keptFrames = 0, this.headerBuffer = null, this.header = new … [truncated]
-           ptr: 0,
-           len: 0,
-           net: Hp,
-           netOffsets: this.netOffsets,
-           kind: "none"
-         }, this.unsentEnvPrefs = null, this.unsentLookPrefs = null, this.envEvents = [], this.graceEvents = [], this.unsentOptions = [], this.optionsDropped = 0, this.drawsHeld = !1, this.gameHost = null, this.atSendsStop = !1, this.rings = new Bp(pp, op)
-       }
-       get netKeptFrames() {
-         return this.keptFrames
-       }
-       get netWrittenSinceFrame() {
-         return this.rings.net.cursor - this.netKept
- ... (160 more removed lines; see GitHub link above)
+ 
+     function DJ(DD, JD, FD) {
+       return !!AD(JD, FD) && (WD = null, (0, TD.x)(FD), gD(DD), !0)
+     }
+     async function JJ(DD, JD, FD, kD) {
+       if (wD) return !1;
+       let sD;
+       wD = !0;
+       try {
+         sD = await async function(DD) {
+           const {
+             newPlayerDeal: JD,
+             counted: FD
+           } = await (0, SD.postJsonWithMetricsCookiesAndJsonResponse)(`${LD.clientSideServerUrls.indexUrl}/index/new-player-deal/shown`, {
+             shownCount: DD
+           }, {
+ ... (5 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L478-L490` → after: `L213-L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L213-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/292.js#L213-L217) · [Before (L478-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/292.js#L478-L490)

```diff
-           zp > 0 && this.unsentOptions.splice(0, zp)
-         } catch (op) {
-           return this.crash(dp, op), !1
-         }
-         return !0
-       }
-       setHoldDraws(pp) {
-         this.drawsHeld = pp
-       }
-       setUiPrefs(pp) {
-         this.unsentUiPrefs = {
-           ...pp
-         }
+         }(JD.shownCount)
+       } catch (UD) {
+         return console.error("New player deal: counting a showing of its popup failed", UD), !1
+       } finally {
+         wD = !1
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L492-L494` → after: `L219-L257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L219-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/292.js#L219-L257) · [Before (L492-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/292.js#L492-L494)

```diff
-       setEnvPrefs(pp) {
-         this.unsentEnvPrefs = {
-           ...pp
+       return (0, TD.J)(FD, sD.newPlayerDeal), sD.counted && null !== sD.newPlayerDeal && (WD = {
+         accountId: kD,
+         shownCount: sD.newPlayerDeal.shownCount
+       }, "landingPage" === eD.e.get("gameState") && DJ(DD, sD.newPlayerDeal, kD)), !0
+     }
+     let FJ = null;
+ 
+     function kJ(DD, JD, FD, sD, UD) {
+       var xD;
+       const {
+         gameState: dD
+       } = (0, eD.p)(["gameState"]), tD = "landingPage" === dD, {
+         pointing: yD
+       } = (0, ID.h)(), hD = (0, kD.useRef)(yD);
+       hD.current = yD;
+       const rD = (0, kD.useRef)(DD);
+ ... (23 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L496-L499` → after: `L259-L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L259-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/292.js#L259-L269) · [Before (L496-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/292.js#L496-L499)

```diff
-       }
-       setLookPrefs(pp) {
-         this.unsentLookPrefs = {
-           ...pp
+       }), [tD, VD]);
+       const bD = null !== (xD = null === DD || void 0 === DD ? void 0 : DD.endsAt) && void 0 !== xD ? xD : null;
+       (0, kD.useEffect)((() => {
+         if (!tD || null === bD) return;
+         const DD = uD(bD) - Date.now();
+         if (DD <= 0 || DD > BD.c) return;
+         const JD = setTimeout((() => {
+           VD(!1)
+         }), DD);
+         return () => {
+           clearTimeout(JD)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L501-L632` → after: `L271-L300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L271-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/292.js#L271-L300) · [Before (L501-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/292.js#L501-L632)

```diff
-       }
-       queueOptions(pp, op) {
-         return !this.isStopped && (op.byteLength > Zp.tc.PayloadMaxBytes ? (this.optionsDropped++, !1) : (this.unsentOptions.push({
-           aux: pp,
-           payload: op
-         }), !0))
-       }
-       setChunkCap(pp) {
-         return this.callCore("setChunkCap", null, (op => op.vpp(pp)))
-       }
-       shedMemory(pp) {
-         const op = this.callCore("shedMemory", null, (op => op.Mpp(pp)));
-         return 0 === op ? null : op
-       }
-       releaseLeftGame() {
-         this.callCore("releaseLeftGame", void 0, (pp => {
- ... (116 more removed lines; see GitHub link above)
+       }), [tD, bD, VD]);
+       const TD = null !== DD && null !== sD && null === UD;
+       (0, kD.useEffect)((() => {
+         if (null === SD || !TD || CD.current >= SD.seq) return;
+         const DD = () => cD.current === SD.seq && "landingPage" === eD.e.get("gameState"),
+           JD = setTimeout((() => {
+             const JD = rD.current,
+               FD = GD.current;
+             if (null === JD || null === FD || !DD()) return;
+             CD.current = SD.seq;
+             const kD = Date.now(),
+               UD = AD(FD, sD);
+             if (!(UD || zD(FD, {
+                 arrival: SD.kind,
+                 now: kD,
+                 endsAt: JD.endsAt,
+ ... (14 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L634-L736` → after: `L302-L328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L302-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/292.js#L302-L328) · [Before (L634-L736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/292.js#L634-L736)

```diff
-       }
-       readEvents(pp) {
-         this.netOffsets.length = 0;
-         const op = this.headerView(),
-           gp = op[Zp.pb.EventsPtr],
-           Tp = op[Zp.pb.EventsLen];
-         if (this.envEvents.length = 0, this.graceEvents.length = 0, 0 === Tp) return Hp;
-         const zp = [],
-           Op = this.memory().buffer;
-         if (gp % 4 !== 0 || gp + Tp > Op.byteLength) return this.crash(Pp, `events of ${Tp} bytes at ${gp} outside ${Op.byteLength} bytes of memory`), Hp;
-         const Dp = new DataView(Op, gp, Tp),
-           ap = this.rings.net,
-           Bp = (op, gp) => op + gp <= pp ? ap.copyWritten(op, gp) : null;
-         let Ip = 0;
-         for (; Ip < Tp;) {
-           const pp = Ip + Zp.Z,
- ... (87 more removed lines; see GitHub link above)
+       }), [SD, TD, sD])
+     }
+ 
+     function sJ() {
+       const {
+         userContext: DD
+       } = (0, VD.b)(), JD = (0, hD.usePurchasesAllowed)(), [FD, UD] = (0, kD.useState)(iD.j);
+       (0, kD.useEffect)((() => (UD((0, iD.j)()), (0, iD.k)(UD))), []);
+       const xD = (0, TD.e)(DD);
+       ! function(DD, JD, FD) {
+         const [UD, xD] = (0, kD.useState)(0);
+         (0, kD.useEffect)((() => {
+           if (!JD || null === DD) return;
+           if (null !== FD) return void(0, TD.E)(DD, (0, iD.d)());
+           if (null !== (0, TD.h)(DD)) return;
+           let kD, UD = !1;
+ ... (11 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L738-L852` → after: `L330-L394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L330-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/292.js#L330-L394) · [Before (L738-L852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/292.js#L738-L852)

```diff
-           Ip = pp + (0, Zp.Fe)(ap)
-         }
-         return zp
-       }
-       takeSends(pp) {
-         this.atSendsStop = !0;
-         try {
-           pp()
-         } catch (op) {
-           this.crashOn(kp, op)
-         } finally {
-           this.atSendsStop = !1
-         }
-         return !this.stopped
-       }
-       forEachNetOut(pp) {
- ... (99 more removed lines; see GitHub link above)
+         }), [DD, JD, FD, UD])
+       }(xD, null !== (0, TD.l)(DD) && (JD || null !== FD), FD);
+       const dD = (0, TD.Q)();
+       return kJ(dD, (0, TD.l)(DD), DD, xD, FD),
+         function() {
+           const {
+             userContext: DD
+           } = (0, VD.b)(), {
+             gameState: JD
+           } = (0, eD.p)(["gameState"]);
+           (0, kD.useEffect)((() => {
+             if ("landingPage" !== JD || !DD.isLoggedIn()) return;
+             const FD = (0, TD.g)(DD),
+               kD = (0, ZD.w)((DD => FD.includes(DD.item)));
+             null !== kD && ((0, tD.reportAnalyticsClick)({
+               id: "store.login_resume",
+ ... (49 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L855` → after: `L397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/292.js#L397) · [Before (L855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/292.js#L855)

```diff
-   40902: (pp, op, gp) => {
+   38910: (DD, JD, FD) => {
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L857-L858` → after: `L399-L400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L399-L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/292.js#L399-L400) · [Before (L857-L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/292.js#L857-L858)

```diff
-       c: () => Op,
-       e: () => zp
+       b: () => hD,
+       c: () => GD
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L860-L861` → after: `L402-L414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L402-L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/292.js#L402-L414) · [Before (L860-L861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/292.js#L860-L861)

```diff
-     var Zp = gp(7247);
-     let Tp = null;
+     FD(38919);
+     var kD = FD(66),
+       sD = FD(1319),
+       UD = FD.n(sD),
+       xD = FD(1447),
+       dD = FD(1530),
+       uD = FD(1862),
+       pD = FD(4467),
+       zD = FD(1788),
+       jD = FD(2449),
+       tD = FD(4814),
+       eD = FD(2349),
+       yD = FD(1349);
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L864-L871` → after: `L417-L431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L417-L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/292.js#L417-L431) · [Before (L864-L871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/292.js#L864-L871)

```diff
-       Tp = {
-         scanned: !1
-       };
-       try {
-         return pp()
-       } finally {
-         Tp = null
-       }
+       let {
+         endsAt: JD,
+         className: FD,
+         children: kD
+       } = DD;
+       return (0, yD.jsxs)(dD.e, {
+         level: 2,
+         as: "span",
+         className: UD()("NewPlayerDealClock", FD),
+         children: [(0, yD.jsx)(zD.e, {
+           name: "hourglass"
+         }), (0, yD.jsx)(pD.e, {
+           toTime: JD
+         }), kD]
+       })
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L874-L878` → after: `L434-L506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L434-L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/292.js#L434-L506) · [Before (L874-L878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/292.js#L874-L878)

```diff
-     function Op() {
-       const pp = Tp;
-       if (null === pp) return (0, Zp.e)();
-       const op = (0, Zp.e)(!pp.scanned);
-       return pp.scanned = !0, op
+     function rD(DD) {
+       let {
+         offered: JD,
+         needsLogin: FD,
+         busy: kD,
+         highlight: sD,
+         lit: pD,
+         onBuy: zD
+       } = DD;
+       const {
+         t: hD
+       } = (0, xD.I)(), {
+         pack: rD
+       } = JD, GD = (0, tD.d)(JD.package), BD = hD("newPlayerDeal:split", {
+         usual: rD.usualGems.toLocaleString(),
+         bonus: (rD.gems - rD.usualGems).toLocaleString()
+ ... (57 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L880-L888` → after: `L508-L548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L508-L548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/292.js#L508-L548) · [Before (L880-L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/292.js#L880-L888)

```diff
-   },
-   41012: (pp, op, gp) => {
-     gp.d(op, {
-       b: () => Zp
-     });
-     const Zp = {
-       webgpu: "rust_webgpu",
-       webgl: "rust_webgl2",
-       webgl1: "rust_webgl1"
+ 
+     function GD(DD) {
+       let {
+         view: JD,
+         needsLogin: FD,
+         busy: sD,
+         highlight: uD,
+         lit: pD = !1,
+         limitBelow: zD = !0,
+         onBuy: jD
+       } = DD;
+       const {
+         t: tD
+       } = (0, xD.I)();
+       return (0, yD.jsxs)("div", {
+         className: UD()("NewPlayerDealPacks", JD.packs.length > 1 ? "NewPlayerDealPacksTwo" : "NewPlayerDealPacksOne"),
+ ... (25 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L891` → after: `L551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/292.js#L551) · [Before (L891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/292.js#L891)

```diff
-   40963: (pp, op, gp) => {
+   38925: (DD, JD, FD) => {
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L893-L895` → after: `L553-L554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L553-L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/292.js#L553-L554) · [Before (L893-L895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/292.js#L893-L895)

```diff
-       d: () => ap,
-       f: () => zp,
-       g: () => Op
+       e: () => qD,
+       i: () => cD
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L897-L898` → after: `L556-L575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L556-L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/292.js#L556-L575) · [Before (L897-L898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/292.js#L897-L898)

```diff
-     var Zp = gp(5600),
-       Tp = gp(5598);
+     FD(38919);
+     var kD = FD(4514),
+       sD = FD(1902),
+       UD = FD(4509),
+       xD = FD(4549),
+       dD = FD(4578),
+       uD = FD(4532),
+       pD = FD(1447),
+       zD = FD(1748),
+       jD = FD(1385),
+       tD = FD(1862),
+       eD = FD(1788),
+       yD = FD(2449),
+       hD = FD(2326),
+       rD = FD(4563),
+       GD = FD(4444),
+ ... (4 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L901-L914` → after: `L578-L581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L578-L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/292.js#L578-L581) · [Before (L901-L914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/292.js#L901-L914)

```diff
-       if (void 0 === pp.builtIn) return function(pp, op) {
-         const gp = pp.filter((pp => (0, Zp.n)([pp], op))),
-           Tp = pp => gp.some((op => op[pp]));
-         return {
-           sceneDepth: Tp("sceneDepth"),
-           sunShadow: Tp("sunShadow"),
-           airShadow: Tp("airShadow")
-         }
-       }(pp.variants, op);
-       return {
-         sceneDepth: (0, Tp.l)(op) && Tp.c[pp.builtIn].sceneDepth,
-         sunShadow: !1,
-         airShadow: !1
-       }
+       return (null === DD || !(0, GD.q)(DD)) && ((0, sD.reportAnalyticsClick)({
+         id: "store.purchase_done",
+         value: `self:${JD.pack.packageId}`
+       }), null !== DD && (0, GD.u)(DD), (0, rD.t)() || qD(JD.pack.gems), !0)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L925-L928` → after: `L585-L592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L585-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/292.js#L585-L592) · [Before (L925-L928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/292.js#L925-L928)

```diff
-       if (void 0 === pp.builtIn) return "compiled";
-       const op = pp.plantless ? "builtin_plantless" : "builtin",
-         gp = (0, Tp.h)(pp.builtIn);
-       return 0 === gp ? op : `${op}_levers${gp}`
+       zD.NotificationProvider.showCustomPopup({
+         body: JD => (0, SD.jsx)(ID, {
+           gems: DD,
+           close: JD
+         }),
+         middleScreenPopupClassName: "NewPlayerDealAddedPopup",
+         disableExitButton: !0
+       })
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L941-L943` → after: `L596-L619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L596-L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/292.js#L596-L619) · [Before (L941-L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/292.js#L941-L943)

```diff
-       if (pp instanceof WebAssembly.RuntimeError) return !0;
-       const op = pp instanceof Error ? pp.stack : void 0;
-       return "string" === typeof op && Tp.test(op)
+       let {
+         gems: JD,
+         close: FD
+       } = DD;
+       const {
+         t: kD
+       } = (0, pD.I)();
+       return (0, SD.jsxs)("div", {
+         className: "NewPlayerDealAdded",
+         children: [(0, SD.jsxs)("div", {
+           className: "NewPlayerDealAddedHead",
+           children: [(0, SD.jsx)(eD.e, {
+             name: "circle-check"
+           }), (0, SD.jsx)(yD.d, {
+             amount: JD
+           }), (0, SD.jsx)("span", {
+ ... (8 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L948-L953` → after: `L623-L634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L623-L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/292.js#L623-L634) · [Before (L948-L953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/292.js#L948-L953)

```diff
-       var op;
-       let gp = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
-       if (!(pp instanceof Error) || !Op.test(pp.message)) return {};
-       if (!("detached" in gp)) return {
-         arrayBufferDetached: "absent"
-       };
+       let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
+       const {
+         userContext: FD
+       } = (0, jD.b)(), sD = (DD, FD) => {
+         JD(), (0, UD.c)(DD, FD, {
+           newPlayerDeal: !0
+         })
+       }, {
+         purchaseUnderWay: dD,
+         notice: pD,
+         buy: zD
+       } = (0, xD.o)(sD), tD = (0, uD.usePageBillingEligible)(FD), eD = (0, BD.j)(), yD = null === eD ? !tD : eD.guest && !FD.isLoggedIn();
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L955-L970` → after: `L636-L678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L636-L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/292.js#L636-L678) · [Before (L955-L970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/292.js#L955-L970)

```diff
-         arrayBufferDetached: (0, Zp.S)(null === (op = (0, Zp.L)(gp, "detached")) || void 0 === op ? void 0 : op.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
-       }
-     }
-     const ap = 500;
- 
-     function Bp(pp) {
-       let op = "[object Object]";
-       try {
-         op = String(pp)
-       } catch {}
-       if ("[object Object]" !== op) return op;
-       try {
-         var gp, Zp;
-         return null !== (gp = null === (Zp = JSON.stringify(pp)) || void 0 === Zp ? void 0 : Zp.slice(0, ap)) && void 0 !== gp ? gp : op
-       } catch {
-         return op
+         purchaseUnderWay: dD,
+         notice: pD,
+         needsLogin: yD,
+         buyPack: function(JD, UD) {
+           (0, GD.B)("new_player_deal.buy", (0, LD.b)(JD.arm, DD, UD.pack.packageId)), null === eD ? zD(function(DD) {
+             return {
+               sku: DD.pack.packageId,
+               tier: DD.tier,
+               amount: DD.pack.gems,
+               bonusPercent: 0,
+               package: DD.package
+             }
+           }(UD), null, "newPlayerDeal", {
+             followPending: !1
+           }).then((DD => {
+             ! function(DD, JD, FD) {
+ ... (27 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L973` → after: `L681-L682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L681-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/292.js#L681-L682) · [Before (L973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/292.js#L973)

```diff
-   }
+   },
+   38919: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/293.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/293.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22)

#### 1. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L4-L10` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/293.js#L4-L6) · [Before (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/293.js#L4-L10)

```diff
-   40588: (pp, op, gp) => {
-     gp.r(op), gp.d(op, {
-       ITEM_FILES_WITHOUT_SPRITE: () => Dp,
-       ITEM_SPRITES: () => zp,
-       ITEM_SPRITES_WITHOUT_FILE: () => Op,
-       ITEM_SPRITE_RUNS: () => Tp,
-       MAX_SPRITE_ITEM_ID: () => Zp
+   38950: (DD, JD, FD) => {
+     FD.d(JD, {
+       e: () => kD
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L12-L16` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/293.js#L8) · [Before (L12-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/293.js#L12-L16)

```diff
-     const Zp = 10397,
-       Tp = "$######$################################################%=####################################################################################################################################################$########################################$#################### … [truncated]
-       zp = "unloaded|dirt|coarse_dirt|sand|clay|gravel|snow|log_maple|log_pine|log_plum|log_cedar|log_aspen|log_jungle|planks_maple|planks_aspen|planks_plum|planks_jungle|planks_pine|planks_cedar|stripped_maple_log|stripped_aspen_log|stripped_plum_log|stripped_jungle_log|stripped … [truncated]
-       Op = "############################################################################################################################################4+##&###############%####$##3########################0######&#####&####$%###############<#####$#&###%##########'*######G%#####-$ … [truncated]
-       Dp = "amethite_armour_2|astral_armour_2|beetroot_plant_stage0|beetroot_plant_stage1|beetroot_plant_stage2|berry_bush_stage0|book_page|camel_painting_option2|carrot_plant_stage0|carrot_plant_stage1|carrot_plant_stage2|crimson_trapdoor|cursemetal_armour_2|date_pudding_option2 … [truncated]
+     const kD = 10
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/294.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/294.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79)

#### 1. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/294.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/294.js#L2)

```diff
- export const ids = [294];
+ export const ids = [293, 294];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L4` → after: `L4-L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L4-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/294.js#L4-L131) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/294.js#L4)

```diff
-   40627: (pp, op, gp) => {
+   41665: (DD, JD, FD) => {
+     FD.d(JD, {
+       e: () => rD,
+       i: () => eD,
+       l: () => hD
+     });
+     var kD = FD(1319),
+       sD = FD.n(kD),
+       UD = FD(4316),
+       xD = FD(12639),
+       dD = FD(41676),
+       uD = FD(1447),
+       pD = FD(12636),
+       zD = FD(41669),
+       jD = FD(1349);
+ 
+ ... (112 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L6-L11` → after: `L133-L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L133-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/294.js#L133-L156) · [Before (L6-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/294.js#L6-L11)

```diff
-       rasterNametag: () => Op
-     });
-     var Zp = gp(40636),
-       Tp = gp(40642),
-       zp = gp(40728);
-     async function Op(pp) {
+       ProfileCardAchievements: () => tD,
+       default: () => jD
+     });
+     FD(41656);
+     var kD = FD(41696),
+       sD = FD(1447),
+       UD = FD(1788),
+       xD = FD(41665),
+       dD = FD(41669),
+       uD = FD(41681),
+       pD = FD(41687),
+       zD = FD(1349);
+ 
+     function jD(DD) {
+       let {
+         player: JD
+ ... (8 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L13-L33` → after: `L158-L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L158-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/294.js#L158-L216) · [Before (L13-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/294.js#L13-L33)

```diff
-       await zp.j.load();
-       const gp = {
-           name: pp.name,
-           info: null,
-           colour: null !== (op = pp.nameColour) && void 0 !== op ? op : "default",
-           ranks: pp.ranks,
-           effects: [],
-           health: null,
-           Wa: null,
-           hideNameSeed: null,
-           player: !pp.isYou && void 0 === pp.relation
-         },
-         Op = document.createElement("canvas");
-       Op.getContext("2d", {
-         willReadFrequently: !0
-       });
- ... (5 more removed lines; see GitHub link above)
+       let {
+         view: FD
+       } = DD;
+       const {
+         t: uD,
+         selectedLanguage: pD
+       } = (0, sD.I)();
+       if (!kD.c && 0 === FD.achShowcase.length) return null;
+       const jD = (0, kD.j)(null !== (JD = FD.achXp) && void 0 !== JD ? JD : 0);
+       return (0, zD.jsxs)("div", {
+         className: "ProfileCardAchievements",
+         children: [kD.c && (0, zD.jsxs)("span", {
+           className: "ProfileCardAchievementsLevel SmallTextBold",
+           title: (0, dD.W)(uD, pD.code, jD),
+           style: {
+             color: (0, kD.f)(jD.level)
+ ... (43 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L35-L74` → after: `L218-L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L218-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/294.js#L218-L224) · [Before (L35-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/294.js#L35-L74)

```diff
-     }
-   },
-   40594: (pp, op, gp) => {
-     gp.r(op), gp.d(op, {
-       capturePreviewPicture: () => Ap,
-       holdPreviewsLow: () => zp.e,
-       openLiveFigure: () => Fp,
-       pageRenderBackend: () => Vp.R,
-       rasterNametag: () => dp.rasterNametag,
-       yoursOnly: () => vp
-     });
-     var Zp = gp(38399),
-       Tp = gp(38382),
-       zp = gp(40600),
-       Op = gp(40606),
-       Dp = gp(5498),
- ... (24 more removed lines; see GitHub link above)
+       if (0 === FD.length && 0 === xD.length) return null;
+       const uD = new Set(xD);
+       return {
+         keys: FD,
+         xp: dD,
+         inGames: xD.length,
+         inGameScope: 1 === uD.size ? [...uD][0] : null
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L77-L82` → after: `L227-L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L227-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/294.js#L227-L247) · [Before (L77-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/294.js#L77-L82)

```diff
-     var Cp = gp(812),
-       ip = gp(4494);
-     const Up = 30,
-       rp = 1e4;
-     var dp = gp(40627),
-       Vp = gp(40776);
+ 
+     function pD(DD) {
+       return DD.achSets.filter((DD => DD.achScope !== sD.W && DD.achUnlocked > 0)).sort(((DD, JD) => JD.achUnlocked - DD.achUnlocked || JD.achUnlocked / JD.achTotal - DD.achUnlocked / DD.achTotal))
+     }
+     const zD = 4;
+ 
+     function jD(DD) {
+       return DD > zD + 1 ? zD : DD
+     }
+ 
+     function tD(DD) {
+       return DD.achRecent.filter((JD => null === JD.achKey || !DD.achShowcase.includes(JD.achKey)))
+     }
+   },
+   41696: (DD, JD, FD) => {
+     FD.d(JD, {
+ ... (5 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L85-L125` → after: `L290-L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L290-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/294.js#L290-L297) · [Before (L85-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/294.js#L85-L125)

```diff
-         minGapMs: 250,
-         now: () => performance.now(),
-         skip: zp.v
-       },
-       Rp = Op.d * ap.g / ap.c;
- 
-     function Fp(pp, op, gp, ap) {
-       const jp = Tp.j.openCharacter(pp, "player");
-       let dp = !1,
-         Vp = !1,
-         vp = null,
-         Fp = {
-           alpha: Zp.c.player.yaw,
-           beta: Zp.c.player.pitch
-         };
-       let Ap = null,
- ... (25 more removed lines; see GitHub link above)
+         plain: "#959eab",
+         bronze: "#e3965a",
+         silver: "#aac6ea",
+         gold: "#f5d142",
+         diamond: "#66e6f5",
+         emerald: "#5fe08a",
+         amethyst: "#c79bff",
+         ruby: "#ff6b81"
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L127-L128` → after: `L299-L347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L299-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/294.js#L299-L347) · [Before (L127-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/294.js#L127-L128)

```diff
-       return jp.ready.then((() => !dp && function(pp, op, gp) {
-         for (const Op of Cp.n) {
+ 
+     function yD(DD) {
+       return eD[function(DD) {
+         var JD;
+         return (null !== (JD = tD.findLast((JD => {
+           let [, FD] = JD;
+           return DD >= FD
+         }))) && void 0 !== JD ? JD : tD[0])[0]
+       }(DD)]
+     }
+   },
+   41676: (DD, JD, FD) => {
+     FD.d(JD, {
+       d: () => uD,
+       h: () => dD,
+       i: () => tD,
+ ... (33 more added lines; see GitHub link above)
```
