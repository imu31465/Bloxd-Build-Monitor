# Changed — Bundle Modifications Report (Part 019 / 085)

- **Updated at**: `2026-12-31T00:30 JST`
- **Part**: `19 / 85` (**310** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 018](part-018.md) · [Part 020 →](part-020.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/290.js` (sc9uua.5741bbec → f61kqq.249dffbe · continued)

- **File**: `bundles/bloxd.io/chunks/js/290.js` (29 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b)

#### 6. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L355-L390` → after: `L82-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L82-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/290.js#L82-L96) · [Before (L355-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/290.js#L355-L390)

```diff
-       }
-       watch(mm, Hm, Um, dm, xm) {
-         const {
-           dropping: Am,
-           masked: Dm
-         } = dm, Bm = this.climbed;
-         if (null !== Bm && !Am && !Dm && ++Bm.heldWindows >= Mm.heldWindows && (this.climbed = null, this.record(xm, mm, "held"), this.hooks.held(this.step)), Am ? this.dropRun.add(mm, Hm, dm) : this.dropRun.reset(), "hold" !== Um && (this.cleanRun = "rise" === Um ? this.cleanRun … [truncated]
-         const Pm = null !== this.climbed ? Mm : pm,
-           Lm = this.dropRun;
-         if (Lm.windows >= (Lm.masked ? Pm.maskedWindows : Pm.dropWindows)) {
-           const Hm = Lm.fps(),
-             Um = Lm.clean >= pm.dropWindows && Hm < this.noGainFps[this.step] * Km.heavierShare,
-             dm = Lm.cause(Hm);
-           this.dropRun.reset();
-           const Am = this.climbed;
-           if (this.step !== this.causeStep || null !== Am || this.slowReported || (this.slowReported = !0, this.hooks.slow(dm)), null !== Am) this.failUp(this.step, Am.from, mm, xm), this.climbed = Am.below;
- ... (20 more removed lines; see GitHub link above)
+         if (!1 !== xm.ok || "string" !== typeof xm.reason) return null;
+         switch (xm.reason) {
+           case "notYetRedeemable":
+             return "number" === typeof xm.redeemableAt ? {
+               ok: !1,
+               reason: "notYetRedeemable",
+               redeemableAt: xm.redeemableAt
+             } : null;
+           case "rateLimited":
+           case "dailyLimit":
+             return "number" === typeof xm.retryAt ? {
+               ok: !1,
+               reason: xm.reason,
+               retryAt: xm.retryAt
+             } : null
```

#### 7. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L392-L551` → after: `L98-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L98-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/290.js#L98-L112) · [Before (L392-L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/290.js#L392-L551)

```diff
-         const hm = this.step - 1;
-         hm < 0 || xm < this.upUntilMs[hm] || (this.cleanRun >= (this.climbing ? Mm.climbWindows : Mm.cleanWindows) ? this.tryUp(mm, xm, "up") : this.probeShare > 0 && this.keptAfterDip(this.step) && this.probeQuiet >= Qm.windows && this.baseCount > 0 && xm >= this.probeUntilMs[hm … [truncated]
-       }
-       rungBlock(mm) {
-         let {
-           mainShare: Hm,
-           gpuBusy: Um
-         } = mm;
-         return null !== Hm && Hm >= qm.cpuBoundShare ? "cpu_bound" : this.gpuBoundOnly ? null === Um ? "gpu_unread" : Um < qm.gpuBusyShare ? "gpu_light" : null : null
-       }
-       tryUp(mm, Hm, Um) {
-         const dm = this.probeShare > 0 ? this.baseMedian() : 0;
-         this.phase = {
-           kind: "up",
-           from: this.step,
-           judged: 0,
- ... (144 more removed lines; see GitHub link above)
+         return {
+           ok: !1,
+           reason: om.has(xm.reason) ? xm.reason : "unavailable"
+         }
+       }(Xm);
+       return null === Om ? (console.error("Redeeming a gift card got an answer it can't read:", Xm), {
+         ok: !1,
+         reason: "failed"
+       }) : Om
+     }
+     var Tm = Qm(39586),
+       rm = Qm(39597),
+       dm = Qm(1375);
+     const sm = 6e4,
+       Gm = 5e3;
```

#### 8. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L554-L557` → after: `L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/290.js#L115) · [Before (L554-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/290.js#L554-L557)

```diff
-       var Hm;
-       const Um = Math.floor(mm + 1e-6),
-         dm = null !== (Hm = Gm[Um]) && void 0 !== Hm ? Hm : "many";
-       return mm - Um < .001 ? dm : `${dm} plus`
+       return null === (0, Xm.g)(mm) && mm.replace(/[\s-]/g, "").length >= Xm.b
```

#### 9. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L562-L563` → after: `L120-L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L120-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/290.js#L120-L121) · [Before (L562-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/290.js#L562-L563)

```diff
-         fps: Hm,
-         targetFps: Um
+         initialCode: xm,
+         onSpend: Qm
```

#### 10. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L567-L844` → after: `L124-L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L124-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/290.js#L124-L157) · [Before (L567-L844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/290.js#L567-L844)

```diff
-         cleanShare: dm,
-         dropShare: xm
-       } = Lm.d.target;
-       return Hm >= Um * dm ? "fps at target" : Hm < Um * xm ? "fps dropping" : "fps near target"
-     }
- 
-     function im(mm) {
-       let {
-         dpr: Hm,
-         displayScale: Um
-       } = mm;
-       return null === Um ? "display scale none" : Math.abs(Hm - Um) < .001 ? "display scale same" : "display scale zoomed"
-     }
- 
-     function mH() {
-       var mm, Hm;
- ... (262 more removed lines; see GitHub link above)
+         t: Zm
+       } = (0, nm.A)(), km = function() {
+         const mm = (0, Tm.b)(),
+           [xm, Qm] = (0, am.useState)(!1);
+         return (0, am.useEffect)((() => {
+           if (null !== mm) return;
+           const xm = setTimeout((() => {
+             Qm(!0)
+           }), Gm);
+           return () => {
+             clearTimeout(xm)
+           }
+         }), [mm]), null !== mm && void 0 !== mm ? mm : xm ? "on" : null
+       }(), {
+         userContext: om,
+         isUserContextUpdating: hm
+ ... (18 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L846-L927` → after: `L159-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L159-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/290.js#L159-L161) · [Before (L846-L927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/290.js#L846-L927)

```diff
-       }
-       var Hm;
-       return OH
-     }
- 
-     function wH(mm, Hm) {
-       return (0, Pm.K)(mm, (0, Pm.L)(Hm))
-     }
- 
-     function YH(mm, Hm) {
-       var Um;
-       const dm = Hm.indexOf(null !== (Um = mm.failedUpN) && void 0 !== Um ? Um : -1);
-       return dm >= 0 && rH(mm.failedUpAt) ? {
-         step: dm,
-         untilMs: performance.now() + Lm.d.stepUp.failWaitsMs[0]
-       } : null
- ... (66 more removed lines; see GitHub link above)
+       }), [Wm]);
+       const mx = null === Mm || void 0 === Mm ? void 0 : Mm.reason;
+       if ((0, am.useEffect)((() => {
```

#### 12. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L929-L1001` → after: `L163-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L163-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/290.js#L163-L193) · [Before (L929-L1001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/290.js#L929-L1001)

```diff
-           null === (mm = XH) || void 0 === mm || mm.stop(), null === (Hm = iH) || void 0 === Hm || Hm.hidden()
-         } catch (Um) {
-           eU("hidden", Um), console.error("The quality steps stopped", Um)
-         }
-       }))
-     }
-     let kU = 0,
-       RU = !0,
-       lU = !0,
-       IU = null,
-       NU = "";
- 
-     function sU() {
-       return `${window.innerWidth}x${window.innerHeight}`
-     }
- 
- ... (57 more removed lines; see GitHub link above)
+           "enter" === Em.kind && "invalid" === mx && (null === (mm = Lm.current) || void 0 === mm || mm.focus(), null === (xm = Lm.current) || void 0 === xm || xm.select())
+         }), [Em.kind, mx]), "on" !== km) return (0, dm.jsxs)("div", {
+         className: "GiftCardRedeemStep",
+         children: [(0, dm.jsx)(bm.c, {
+           children: Zm("giftCardRedeem:title")
+         }), null === km ? (0, dm.jsx)(ym.c, {}) : (0, dm.jsx)("div", {
+           className: "GiftCardRedeemText",
+           children: Zm("offSite" === km ? "giftCardRedeem:notHere" : "giftCardRedeem:unavailable")
+         })]
+       });
+       async function xx() {
+         if (null === Rm || pm) return;
+         lm(!0), im(null);
+         const mm = await
+         function(mm) {
+           return Sm(((mm, xm) => (0, Am.postJsonWithMetricsCookiesAndJsonResponse)(`${Jm.clientSideServerUrls.indexUrl}${mm}`, xm, {
+ ... (15 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1003-L1033` → after: `L195-L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L195-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/290.js#L195-L208) · [Before (L1003-L1033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/290.js#L1003-L1033)

```diff
-         }(mm, bm);
-         null !== Hm && ZH(Hm, {
-           milestone: "desktop_floor_step",
-           value: Hm,
-           atMs: performance.now()
-         })
-       };
-       iH = new ym({
-           changed: (mm, Hm) => {
-             var Um;
-             null === (Um = IU) || void 0 === Um || Um.changed(Hm.why), xU(), XU(Hm.why, vU(Hm)), am(Hm)
-           },
-           judged: mm => {
-             XU(mm.why, vU(mm), !0), am(mm)
-           },
-           slow: mm => {
- ... (15 more removed lines; see GitHub link above)
+           im(xm), (0, rm.i)(xm) && (jm(Rm), Bm({
+             kind: "enter"
+           }))
+         }
+       }
+       const Qx = Mm && (0, dm.jsx)("div", {
+           className: ("notYetRedeemable" === Mm.reason ? "GiftCardRedeemWait" : "GiftCardRedeemError") + " SmallTextBold",
+           children: (0, rm.c)(Zm, Mm)
+         }),
+         ax = (0, dm.jsx)(Dm.e, {
+           disabled: pm,
+           onClick: () => {
+             im(null), Bm({
+               kind: "enter"
```

#### 14. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1036-L1049` → after: `L211-L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L211-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/290.js#L211-L245) · [Before (L1036-L1049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/290.js#L1036-L1049)

```diff
-           held: mm => {
-             var Hm;
-             const Um = QH()[mm],
-               dm = {
-                 heldN: Um,
-                 heldAt: Date.now(),
-                 heldTarget: pH()
-               };
-             (null === (Hm = zH()) || void 0 === Hm ? void 0 : Hm.failedUpN) === Um && (dm.failedUpN = void 0), MU(dm)
-           },
-           upFailed: mm => {
-             MU({
-               failedUpN: QH()[mm],
-               failedUpAt: Date.now()
+           children: Zm("giftCardRedeem:changeCode")
+         });
+       if ("done" === Em.kind) return (0, dm.jsxs)("div", {
+         className: "GiftCardRedeemStep GiftCardRedeemDone",
+         children: [(0, dm.jsx)(cm.d, {
+           showSignal: qm
+         }), Em.alreadyRedeemed ? (0, dm.jsxs)(dm.Fragment, {
+           children: [(0, dm.jsx)(bm.c, {
+             children: Zm("giftCardRedeem:title")
+           }), (0, dm.jsx)("div", {
+             className: "GiftCardRedeemText",
+             children: Zm("giftCardRedeem:alreadyRedeemed")
+           })]
+         }) : (0, dm.jsxs)(dm.Fragment, {
+           children: [(0, dm.jsx)(bm.c, {
+             children: Zm("giftCardRedeem:doneTitle")
+ ... (19 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1052-L1054` → after: `L248-L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L248-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/290.js#L248-L273) · [Before (L1052-L1054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/290.js#L1052-L1054)

```diff
-           noGain: mm => {
-             tU({
-               noGain: null === mm ? void 0 : JH(mm)
+           children: Zm("giftCardRedeem:another")
+         })]
+       });
+       if ("confirm" === Em.kind && (hm || !Hm)) return (0, dm.jsxs)("div", {
+         className: "GiftCardRedeemStep",
+         children: [(0, dm.jsx)(bm.c, {
+           children: Zm("giftCardRedeem:loginTitle")
+         }), hm ? (0, dm.jsx)(ym.c, {}) : (0, dm.jsxs)(dm.Fragment, {
+           children: [(0, dm.jsx)("div", {
+             className: "GiftCardRedeemText",
+             children: Zm("giftCardRedeem:loginText")
+           }), (0, dm.jsx)(Km.b, {
+             showProgressUpdateMessage: !1
+           })]
+         }), ax]
+       });
+ ... (10 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1056-L1086` → after: `L275-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L275-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/290.js#L275-L283) · [Before (L1056-L1086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/290.js#L1056-L1086)

```diff
-           },
-           window: mm => {
-             var Hm;
-             null === (Hm = IU) || void 0 === Hm || Hm.window(mm)
-           },
-           decided: () => {
-             var mm;
-             null === (mm = IU) || void 0 === mm || mm.settle()
-           },
-           stopped: () => {
-             var mm;
-             null === (mm = IU) || void 0 === mm || mm.stopped()
-           }
-         }, {
-           lowest: Bm,
-           startStep: xm,
- ... (15 more removed lines; see GitHub link above)
+           }), (0, dm.jsx)("div", {
+             className: "GiftCardRedeemCode",
+             children: (0, Xm.f)(Rm)
+           }), Qx, (0, dm.jsx)(Fm.l, {
+             className: "GiftCardRedeemPrimary",
+             loading: pm,
+             padDefaultFocus: !0,
+             onClick: () => {
+               xx()
```

#### 17. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1088-L1092` → after: `L285-L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L285-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/290.js#L285-L294) · [Before (L1088-L1092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/290.js#L1088-L1092)

```diff
-             mark: mm => {
-               ZH(mm.startsWith("steady_open_") ? "steady_open" : mm, {
-                 milestone: "steady_picture",
-                 value: mm,
-                 atMs: performance.now()
+             children: Zm("giftCardRedeem:redeem")
+           }), (0, dm.jsxs)("div", {
+             className: "GiftCardRedeemLinks",
+             children: [ax, !(0, Om.i)(Um) && (0, dm.jsx)(Dm.e, {
+               disabled: pm,
+               onClick: () => {
+                 (0, Ym.f)(om.whamm)
+               },
+               children: Zm("giftCardRedeem:switchAccount", {
+                 name: mm
```

#### 18. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1094-L1132` → after: `L296-L298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L296-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/290.js#L296-L298) · [Before (L1094-L1132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/290.js#L1094-L1132)

```diff
-             },
-             hold: () => {
-               mm.hold()
-             }
-           }), NU = sU(), IU.start(Hm === dH, yH())
-         }(iH, Bm),
-         function(mm) {
-           const Hm = {
-             get step() {
-               return mm.currentStep()
-             },
-             get n() {
-               var mm;
-               return null !== (mm = DU()) && void 0 !== mm ? mm : BU()
-             },
-             get scale() {
- ... (23 more removed lines; see GitHub link above)
+             })]
+           })]
+         })
```

#### 19. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1135-L1241` → after: `L336-L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L336-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/290.js#L336-L343) · [Before (L1135-L1241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/290.js#L1135-L1241)

```diff
-     const qU = new class {
-       constructor(mm, Hm) {
-         this.send = mm, this.read = Hm, this.last = null
-       }
-       start() {
-         this.guarded((() => {
-           this.last = this.read()
-         }))
-       }
-       lastAuto() {
-         return null === this.last ? null : this.last.auto
-       }
-       note(mm, Hm) {
-         let Um = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         const dm = this.last;
-         null !== dm && this.guarded((() => {
- ... (91 more removed lines; see GitHub link above)
+   },
+   39586: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       b: () => Om,
+       e: () => nm
+     });
+     var am = Qm(89),
+       Xm = Qm(4985);
```

#### 20. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1244-L1248` → after: `L346-L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L346-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/290.js#L346-L348) · [Before (L1244-L1248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/290.js#L1244-L1248)

```diff
-       var mm, Hm, Um, dm, xm;
-       return {
-         fps: null !== (mm = null === (Hm = iH) || void 0 === Hm || null === (Um = Hm.windows.at(-1)) || void 0 === Um ? void 0 : Um.fps) && void 0 !== mm ? mm : null,
-         targetFps: null !== (dm = null === (xm = iH) || void 0 === xm ? void 0 : xm.lastTarget()) && void 0 !== dm ? dm : null
-       }
+       const mm = am.featureFlags.isOwnTopLevelSite,
+         xm = Xm.b.useAnswer(mm);
+       return mm ? null === xm ? null : xm ? "on" : "off" : "offSite"
```

#### 21. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1251-L1261` → after: `L351-L352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L351-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/290.js#L351-L352) · [Before (L1251-L1261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/290.js#L1251-L1261)

```diff
-     function vU(mm) {
-       const Hm = {
-         fps: "left" === mm.why ? null : mm.fps,
-         targetFps: mm.targetFps
-       };
-       return void 0 !== mm.evidence && (Hm.evidence = mm.evidence), Hm
-     }
- 
-     function XU(mm, Hm) {
-       let Um = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-       null !== iH && pH() !== kU || qU.note(mm, Hm, Um)
+     function nm() {
+       return "on" === Om()
```

#### 22. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1265-L1268` → after: `L364-L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L364-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/290.js#L364-L366) · [Before (L1265-L1268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/290.js#L1265-L1268)

```diff
-       lm.f.setItem(oH(), {
-         ...zH(),
-         ...mm,
-         gpu: UU
+       return new Date(mm).toLocaleString(void 0, {
+         dateStyle: "medium",
+         timeStyle: "short"
```

#### 23. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1276-L1277` → after: `L370-L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L370-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/290.js#L370-L374) · [Before (L1276-L1277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/290.js#L1276-L1277)

```diff
-     function oU() {
-       jU++
+     function Om(mm) {
+       const xm = new Date(mm);
+       return xm.toDateString() === (new Date).toDateString() ? xm.toLocaleTimeString(void 0, {
+         timeStyle: "short"
+       }) : Xm(mm)
```

#### 24. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1280-L1289` → after: `L377-L398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L377-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/290.js#L377-L398) · [Before (L1280-L1289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/290.js#L1280-L1289)

```diff
-     function zU(mm, Hm, Um) {
-       let dm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
-       if (QU(), null === iH) return;
-       mm - CU >= 1e3 && (nU = jU - ZU > Lm.d.sceneChange.meshesPerSecond, ZU = jU, CU = mm);
-       const xm = yH(),
-         Am = qU.lastAuto();
-       var Bm;
-       if (null !== Am && xm !== Am && XU("chosen", cU()), WH() || am()) return null === (Bm = XH) || void 0 === Bm || Bm.stop(), void iH.paused(mm);
-       const Pm = Um && !document.hidden;
-       null !== XH && (Pm ? XH.frame(mm, Hm, xm && iH.currentStep() === tH) : XH.stop()), iH.frame(mm, Hm, Pm && xm, nU || dm > 0 || (0, Dm.o)())
+     function nm(mm, xm) {
+       switch (xm.reason) {
+         case "notYetRedeemable":
+           return mm("giftCardRedeem:notYetRedeemable", {
+             time: Xm(xm.redeemableAt)
+           });
+         case "verifyHuman":
+           return mm("accountRecovery:verifyHuman");
+         case "tooFast":
+           return mm(am.l);
+         case "rateLimited":
+         case "dailyLimit":
+           return mm(`giftCardRedeem:${xm.reason}`, {
+             time: Om(xm.retryAt)
+           });
+         case "invalid":
+ ... (6 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1292-L1294` → after: `L401-L402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L401-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/290.js#L401-L402) · [Before (L1292-L1294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/290.js#L1292-L1294)

```diff
-     function JU() {
-       var mm, Hm;
-       return null !== (mm = null === (Hm = iH) || void 0 === Hm ? void 0 : Hm.wantsCause()) && void 0 !== mm && mm
+     function gm(mm) {
+       return "invalid" === mm.reason || "notYetRedeemable" === mm.reason
```

#### 26. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1297-L1299` → after: `L417-L418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L417-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/290.js#L417-L418) · [Before (L1297-L1299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/290.js#L1297-L1299)

```diff
-     function uU(mm, Hm) {
-       var Um;
-       mm >= 0 && (null === (Um = iH) || void 0 === Um || Um.mainWork(mm, Hm))
+     function nm(mm) {
+       return "notRequired" !== (null === mm || void 0 === mm ? void 0 : mm.cancellationWaiver)
```

#### 27. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1301-L1303` → after: `L420-L421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L420-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/290.js#L420-L421) · [Before (L1301-L1303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/290.js#L1301-L1303)

```diff
- 
-     function TU(mm, Hm) {
-       mU.read(mm, Hm) && null !== iH && iH.gpuFrames(mU.timed, mU.us)
+     const gm = {
+       cancellationWaiver: "1"
```

#### 28. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1306-L1325` → after: `L434-L439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L434-L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/290.js#L434-L439) · [Before (L1306-L1325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/290.js#L1306-L1325)

```diff
-     function eU(mm, Hm) {
-       if (HU) return;
-       HU = !0;
-       const dm = cU();
-       null !== iH && (iH = null, IU = null, RU && tU({
-         noGain: void 0
-       }));
-       try {
-         xU()
-       } catch (xm) {
-         console.error("The quality steps' resize to the player's n failed", xm)
-       }
-       XU("stopped", dm), Promise.all([Um.e(106), Um.e(122), Um.e(308), Um.e(152), Um.e(172), Um.e(306)]).then((() => Um(42636))).then((Um => {
-         let {
-           reportQualityStepsThrew: dm
-         } = Um;
- ... (4 more removed lines; see GitHub link above)
+     function nm(mm) {
+       const xm = mm.toUpperCase().replace(/[\s-]/g, "").replace(/O/g, "0").replace(/[IL]/g, "1");
+       if (xm.length !== Xm) return null;
+       for (const Qm of xm)
+         if (!am.includes(Qm)) return null;
+       return xm
```

#### 29. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1328-L1330` → after: `L442-L445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L442-L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/290.js#L442-L445) · [Before (L1328-L1330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/290.js#L1328-L1330)

```diff
-     function SU() {
-       var mm;
-       null === (mm = iH) || void 0 === mm || mm.resized(performance.now()), null === IU || null === iH || WH() || sU() === NU || (NU = sU(), iH.hidden(), IU.disturbed())
+     function gm(mm) {
+       const xm = [];
+       for (let Qm = 0; Qm < mm.length; Qm += Om) xm.push(mm.slice(Qm, Qm + Om));
+       return xm.join("-")
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/291.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/291.js` (34 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4)

#### 1. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/291.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/291.js#L4)

```diff
-   40051: (mm, Hm, Um) => {
+   43147: (mm, xm, Qm) => {
```

#### 2. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L6-L31` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/291.js#L6) · [Before (L6-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/291.js#L6-L31)

```diff
-       MAX_BLOCK_ID: () => dm,
-       armourReductionOf: () => Em,
-       clipSizeOf: () => ym,
-       creativeAltNames: () => bH,
-       creativeCategoryOf: () => xH,
-       creativeItemCategories: () => Pm,
-       creativeItemCategoryIcons: () => Lm,
-       creativeItemIds: () => HH,
-       dashImpulseOf: () => Vm,
-       descriptionOf: () => Sm,
-       displayNameOf: () => em,
-       dropsNothing: () => fm,
-       enchantmentPerksOf: () => im,
-       gunTypeOf: () => Om,
-       harvestsNullLevelOf: () => Gm,
-       isDevOnlyItem: () => PH,
- ... (10 more removed lines; see GitHub link above)
+       default: () => rx
```

#### 3. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L33-L54` → after: `L8-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L8-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/291.js#L8-L28) · [Before (L33-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/291.js#L33-L54)

```diff
-     const dm = 13186,
-       xm = "''WL&M3GT%cM)MK$YE1aM2'I+F+O_*c^*=%'%%%%%%%K>F>%%)K=H=%%[*W5_5['[R$ZW$S%[X&NH&L5C$W$5,KS&%]]&I%^Z&NM&b7TK$Y6G,Y>%M%M7P6$WD%Vc$LZ$OY$%+Q[&;S$/G$N&W%F$W%F$S$N&G'.F$c%`'1+%)41(1(+49$(2=b$/`N,RN,K/CO-%%%HK1Q0EC$O(''P`&O$%-%%^R2-*)&%;NV/ZT%IT%3XM$%%%%%_U$%b73.%%`-T-%%%%%%L … [truncated]
-       Am = "O]<%%%%%UF%%%%%'%%%%3%%%%'%%%%'%%%%HH%+-+-D$+-+-D$+-+-D$+-+-%%'%&T$55W/+++++++++5MV$%%%%ZL$)&[$&3Z$&[$>.'/'>3?.Z1'%4'$_a<bP=]2:9/@%'%+OX$VH$%IO$1+-%'%%(B%%%%M$1+-%'%%(B%%%%M$1+-%'%%(B%%%%M$1+-%'%%(B%%%%C$%'%&)%'%&)%'%&+%+-%%%%%%%'%&+%+-%%%%%%%'%&+%+-%%%%%%%'%&+%+-%%%% … [truncated]
-       Dm = "S-$SW$$R&$bN2$GY'$/$/$/$/$/$/$/$/$/$/$/$/$/$/$/$`b&$MU$$]D9$+$QQ7$)$'$)$4$)$X*$I6$-$%$%$JE:$`E:$%%%$]5$b7$ZI=$%$%$%$%$%$%$%$%$%$)$N+$EG&$ZT%$IT%$3$XM$$%$%$%$%$%$Z1$Y[$$Wa9$'$'$'$-&+&%&)&4&1&(&1*(*+&4&9&$&(&2&=&E$&'&%&%&%&1%_%$IY%$'%'$/%VN?$%$D.$$$Uc&$S$$S$$S$$S$$S$$S$ … [truncated]
-       Bm = "Crafting Table|Cauldron|Sign|One-Way Glass|Green One-Way Glass|White One-Way Glass|Light Gray One-Way Glass|Gray One-Way Glass|Black One-Way Glass|Brown One-Way Glass|Red One-Way Glass|Orange One-Way Glass|Yellow One-Way Glass|Lime One-Way Glass|Cyan One-Way Glass|Lig … [truncated]
-       Pm = ["building", "colours", "nature", "decoration", "utility", "tools", "combat", "food", "mobs", "materials", "worldTools"],
-       Lm = {
-         building: "Stone Bricks",
-         colours: "Magenta Wool",
-         nature: "Grass Block",
-         decoration: "Lantern",
-         utility: "Workbench",
-         tools: "Iron Pickaxe",
-         combat: "Iron Sword",
-         food: "Apple",
-         mobs: "Pig Spawn Orb",
- ... (6 more removed lines; see GitHub link above)
+     Qm(43151);
+     var am = Qm(2109),
+       Xm = Qm(1469),
+       Om = Qm(5364),
+       nm = Qm(6794),
+       gm = Qm(7894),
+       Ym = Qm(2007),
+       cm = Qm(39849),
+       Km = Qm(1523),
+       ym = (Qm(5877), Qm(54)),
+       em = Qm(1349),
+       Fm = Qm.n(em),
+       bm = Qm(5891),
+       Vm = Qm(5899),
+       Dm = Qm(1934),
+       um = Qm(7469),
+ ... (5 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L57-L61` → after: `L31-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L31-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/291.js#L31-L38) · [Before (L57-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/291.js#L57-L61)

```diff
-       let Hm = null;
-       return Um => {
-         var dm;
-         return Hm ??= (0, hm.B)(mm, 14759), null !== (dm = Hm[Um]) && void 0 !== dm ? dm : 0
-       }
+       let {
+         close: xm,
+         children: Qm
+       } = mm;
+       return (0, tm.createPortal)((0, Zm.jsx)(Jm.b, {
+         close: xm,
+         body: Qm
+       }), (0, Am.g)())
```

#### 5. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L64-L71` → after: `L41-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L41-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/291.js#L41-L71) · [Before (L64-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/291.js#L64-L71)

```diff
-     function km(mm, Hm, Um) {
-       const dm = am(mm);
-       let xm = null,
-         Am = [];
-       return mm => {
-         const Dm = dm(mm);
-         if (0 !== Dm) return null === xm && (xm = Hm.split(hm.q), Am = new Array(xm.length)), Am[Dm - 1] ??= Um(xm[Dm - 1])
-       }
+     function om(mm) {
+       let {
+         title: xm,
+         close: Qm,
+         onContinue: am
+       } = mm;
+       const {
+         t: Om
+       } = (0, Xm.A)(), [nm, gm] = (0, ym.useState)(!1);
+       return (0, Zm.jsx)(km, {
+         close: Qm,
+         children: (0, Zm.jsxs)("div", {
+           className: "GiftCardCheckoutStep",
+           children: [(0, Zm.jsx)(Pm.c, {
+             children: xm
+           }), (0, Zm.jsxs)("label", {
+ ... (15 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L75` → after: `L84-L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L84-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/291.js#L84-L121) · [Before (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/291.js#L75)

```diff
-       return mm
+       let {
+         card: xm,
+         to: Qm,
+         from: am,
+         message: Om
+       } = mm;
+       const {
+         t: nm
+       } = (0, Xm.A)();
+       return (0, Zm.jsxs)("div", {
+         className: "GiftCardPrintCard",
+         children: [(0, Zm.jsx)("div", {
+           className: "GiftCardPrintCardBrand",
+           children: "bloxd.io"
+         }), "" !== Qm && (0, Zm.jsx)("div", {
+           children: nm("giftCard:printCardTo", {
+ ... (22 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L79` → after: `L125-L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L125-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/291.js#L125-L187) · [Before (L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/291.js#L79)

```diff
-       return mm === hm.d ? null : (0, hm.C)(mm)
+       var xm;
+       let {
+         cards: Qm
+       } = mm;
+       const {
+         t: am
+       } = (0, Xm.A)(), [Om, nm] = (0, ym.useState)(Qm[0].code), [gm, Ym] = (0, ym.useState)(""), [cm, Km] = (0, ym.useState)(""), [em, Fm] = (0, ym.useState)(""), bm = null !== (xm = Qm.find((mm => mm.code === Om))) && void 0 !== xm ? xm : Qm[0];
+       (0, Gm.b)(Um, !0);
+       const Vm = mm => `${am("giftCard:codeGems",{gems:mm.gems.toLocaleString()})} \xb7 ${(0,Sm.f)(mm.code)}`,
+         um = {
+           card: bm,
+           to: gm,
+           from: cm,
+           message: em
+         };
+       return (0, Zm.jsxs)("div", {
+ ... (47 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L81-L85` → after: `L189-L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L189-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/291.js#L189-L197) · [Before (L81-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/291.js#L81-L85)

```diff
-     const Im = km("T$$#&#$T'#$F$#$$%$B#$>#$##=$$1$.)$*#$(&$)#)$N$#$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$+##$&#$$%$*/$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$T$&$($$$*$(#$$1$$1$$1$$1$$1$$1$$)$$)$$)$$)$$)$*)$N2#$.($$1$$)$T$$$,#$4#$)##$V'#$)#[$$+#$#$($$'#%$&$$N)*$4#$ … [truncated]
-       Nm = km("$J$#$&$$F&$23$$J$$$A$$c$$,^'$&H2$$'$$'$$0$*9$$R$#49$$($$&$$%$$$#,C(##$$#$&U)#$#$$($B+#2R$$1#7$%#+$6#$$)$J$O$#*-$1#M1$$a$$&'#%$&)$$4$.&$(;$*%$$$$$#$$#$,Z/$$T&$&V$$$Z-$###$%/V$O$$&2$*5#X$#$V%.$&2$&#$*&$$5$$E$#c2R1$&$$cc$c]$$$R%$*G=$]/=$2:$J5-$b*#G$$*T+$*($&TM%$b(#-$b … [truncated]
-       sm = new Map,
-       pm = new Map;
-     let Mm = -1;
+     var Im = Qm(39597),
+       Em = Qm(39594),
+       Bm = Qm(1485),
+       pm = Qm(1397);
+     const lm = {
+         redeemed: "giftCard:statusRedeemed",
+         voided: "giftCard:statusVoided"
+       },
+       Mm = [3e3, 6e3, 12e3, 24e3];
```

#### 9. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L87-L90` → after: `L199-L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L199-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/291.js#L199-L205) · [Before (L87-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/291.js#L87-L90)

```diff
-     function Km(mm, Hm, Um) {
-       Mm !== (0, Fm.k)() && (Mm = (0, Fm.k)(), sm.clear(), pm.clear());
-       let dm = mm.get(Hm);
-       return void 0 === dm && (dm = Um(), void 0 !== dm && mm.set(Hm, dm)), dm
+     function im(mm, xm) {
+       const Qm = xm.filter((xm => void 0 !== xm.intentId && mm.includes(xm.intentId))),
+         am = new Set(Qm.map((mm => mm.intentId)));
+       return {
+         bought: Qm,
+         unlisted: mm.filter((mm => !am.has(mm)))
+       }
```

#### 10. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L108-L112` → after: `L209-L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L209-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/291.js#L209-L233) · [Before (L108-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/291.js#L108-L112)

```diff
-       const Hm = Im(mm);
-       return null !== Hm ? Hm : Km(sm, mm, (() => {
-         const Hm = (0, Fm.i)(mm);
-         return void 0 === Hm ? void 0 : (0, hm.I)(Hm)
-       }))
+       let {
+         card: xm
+       } = mm;
+       const {
+         t: Qm
+       } = (0, Xm.A)(), am = xm.gems.toLocaleString();
+       return (0, Zm.jsxs)("li", {
+         className: "GiftCardCode",
+         children: [(0, Zm.jsx)("span", {
+           className: "SmallTextBold",
+           children: Qm("giftCard:codeGems", {
+             gems: am
+           })
+         }), "active" === xm.status ? (0, Zm.jsx)(Tm.e, {
+           text: (0, Sm.f)(xm.code)
+         }) : (0, Zm.jsx)("span", {
+ ... (9 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L116-L117` → after: `L237-L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L237-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/291.js#L237-L330) · [Before (L116-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/291.js#L116-L117)

```diff
-       const Hm = Nm(mm);
-       return null !== Hm ? Hm : Km(pm, mm, (() => {
+       let {
+         intentIds: xm
+       } = mm;
+       const {
+         t: Qm
+       } = (0, Xm.A)(), [am, Om] = (0, ym.useState)(null), [nm, gm] = (0, ym.useState)(!1), [Ym, cm] = (0, ym.useState)(!0), [Km, em] = (0, ym.useState)(0), [Fm, bm] = (0, ym.useState)(xm);
+       Fm !== xm && (bm(xm), em(0)), (0, ym.useEffect)((() => {
+         let mm, Qm = !1;
+         cm(!0);
+         const am = xm => {
+           cm(!1);
+           const Qm = Mm[Km];
+           xm || void 0 === Qm || (mm = setTimeout((() => {
+             em(Km + 1)
+           }), Qm))
+         };
+ ... (78 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L119-L120` → after: `L332-L342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L332-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/291.js#L332-L342) · [Before (L119-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/291.js#L119-L120)

```diff
-         return null !== (Hm = (0, hm.G)(em(mm))) && void 0 !== Hm ? Hm : void 0
-       }))
+         await pm.userContextManager.getCurrentUserContext().catch((() => {}));
+         const {
+           offering: xm
+         } = await (0, mx.getBillingClient)().getOfferings(zm.g);
+         return {
+           packages: new Map((null !== (mm = null === xm || void 0 === xm ? void 0 : xm.packages) && void 0 !== mm ? mm : []).filter(Hm.g).map((mm => [mm.productId, mm]))),
+           waiverRequired: (0, Em.p)(null === xm || void 0 === xm ? void 0 : xm.hostDetails)
+         }
+       }().catch((mm => {
+         throw Xx = null, mm
+       })), Xx
```

#### 13. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L123-L124` → after: `L345-L356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L345-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/291.js#L345-L356) · [Before (L123-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/291.js#L123-L124)

```diff
-     function rm(mm) {
-       return Qm(mm)
+     function nx(mm, xm, Qm, am) {
+       var Xm;
+       return {
+         definition: mm,
+         tier: null !== (Xm = ax.get(mm.sku)) && void 0 !== Xm ? Xm : 0,
+         bonusPercent: (0, Cm.e)({
+           usdPrice: mm.usdPrice,
+           amount: mm.gems
+         }, am),
+         package: xm,
+         price: Qm
+       }
```

#### 14. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L127-L128` → after: `L366-L368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L366-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/291.js#L366-L368) · [Before (L127-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/291.js#L127-L128)

```diff
-     function gm(mm) {
-       return qm(mm)
+     function cx(mm, xm) {
+       const Qm = vx[mm];
+       return (Math.floor(xm / Qm) + 1) * Qm
```

#### 15. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L132` → after: `L379-L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L379-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/291.js#L379-L385) · [Before (L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/291.js#L132)

```diff
-       return cm(mm)
+       return {
+         kind: "info",
+         key: "giftCard:paymentUnconfirmed",
+         values: {
+           reference: mm
+         }
+       }
```

#### 16. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L135-L136` → after: `L388-L503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L388-L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/291.js#L388-L503) · [Before (L135-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/291.js#L135-L136)

```diff
-     function Em(mm) {
-       return Xm(mm)
+     function Px() {
+       const mm = (0, ex.e)(),
+         [xm, Qm] = (0, ym.useState)(null),
+         [am, Xm] = (0, ym.useState)([]),
+         [Om, nm] = (0, ym.useState)((() => Dx)),
+         [gm] = (0, ym.useState)((() => new Kx.c(mx.getBillingClient, mx.addPurchaseRecordOrTimerListener))),
+         Ym = (0, ym.useRef)(new Set),
+         cm = (0, ym.useRef)(!1);
+ 
+       function Km(mm) {
+         Xm((xm => xm.includes(mm) ? xm : [...xm, mm]))
+       }(0, ym.useEffect)((() => {
+         cm.current = !0;
+         const mm = gm.listen(),
+           xm = Ym.current;
+         return () => {
+ ... (100 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L140` → after: `L507-L511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L507-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/291.js#L507-L511) · [Before (L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/291.js#L140)

```diff
-       return tm(mm)
+       const xm = Math.max(1, mm);
+       return {
+         "--gift-card-columns": xm,
+         "--gift-card-phone-columns": 4 === xm ? 2 : xm
+       }
```

#### 18. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L143-L144` → after: `L514-L623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L514-L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/291.js#L514-L623) · [Before (L143-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/291.js#L143-L144)

```diff
-     function Wm(mm) {
-       return jm(mm)
+     function Jx() {
+       const {
+         t: mm
+       } = (0, Xm.A)(), {
+         onSale: xm,
+         cards: Qm,
+         waiverRequired: am
+       } = function() {
+         var mm, xm, Qm;
+         const am = null !== (mm = (0, Rm.f)().hidden) && void 0 !== mm && mm,
+           [Xm, Om] = (0, ym.useState)(null),
+           [nm, gm] = (0, ym.useState)(!0),
+           [Ym, cm] = (0, ym.useState)(0);
+         (0, ym.useEffect)((() => {
+           let mm, xm = !1;
+           return Ox().then((mm => {
+ ... (94 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L147-L148` → after: `L629-L654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L629-L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/291.js#L629-L654) · [Before (L147-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/291.js#L147-L148)

```diff
-     function Om(mm) {
-       return Zm(mm)
+     function ox() {
+       const {
+         t: mm
+       } = (0, Xm.A)(), [xm, Qm] = (0, ym.useState)(!1);
+       return (0, Zm.jsxs)(Zm.Fragment, {
+         children: [(0, Zm.jsx)(Zx.e, {
+           onClick: () => {
+             Qm(!0)
+           },
+           children: mm("giftCard:termsTitle")
+         }), xm && (0, Zm.jsx)(km, {
+           close: () => {
+             Qm(!1)
+           },
+           children: (0, Zm.jsxs)("div", {
+             className: "GiftCardTerms",
+ ... (10 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L151-L152` → after: `L659-L743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L659-L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/291.js#L659-L743) · [Before (L151-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/291.js#L151-L152)

```diff
-     function fm(mm) {
-       return 0 !== nm(mm)
+     function rx() {
+       const {
+         t: mm
+       } = (0, Xm.A)();
+       return (0, Ax.n)() ? (0, Zm.jsxs)(gm.d, {
+         children: [(0, Zm.jsxs)("main", {
+           className: "GiftCardPageBody",
+           children: [(0, Zm.jsxs)("header", {
+             className: "GiftCardPageHeader",
+             children: [(0, Zm.jsx)("h1", {
+               className: "FullyFancyText",
+               children: mm("giftCard:heading")
+             }), (0, Zm.jsx)("p", {
+               className: "SmallTextBold",
+               children: mm("giftCard:subline")
+             })]
+ ... (69 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L155-L156` → after: `L746-L752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L746-L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/291.js#L746-L752) · [Before (L155-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/291.js#L155-L156)

```diff
-     function Gm(mm) {
-       return om(mm)
+     function dx() {
+       const {
+         t: mm
+       } = (0, Xm.A)();
+       return null === (0, Om.c)() ? null : (0, Zm.jsx)("li", {
+         children: mm("giftCard:what3")
+       })
```

#### 22. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L160` → after: `L773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/291.js#L773) · [Before (L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/291.js#L160)

```diff
-       return 0 !== Cm(mm)
+       return Ym.get(mm)
```

#### 23. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L164-L167` → after: `L786-L789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L786-L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/291.js#L786-L789) · [Before (L164-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/291.js#L164-L167)

```diff
-       const Hm = zm(mm);
-       if (void 0 === Hm || Hm.startsWith(hm.p)) return null === Hm || void 0 === Hm ? void 0 : Hm.slice(hm.p.length);
-       const Um = (0, Fm.i)(mm);
-       return void 0 === Um ? void 0 : `${Um}${hm.q}${Hm}`
+       return new Date(mm).toLocaleString(void 0, {
+         dateStyle: "medium",
+         timeStyle: "short"
+       })
```

#### 24. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L171-L172` → after: `L793-L796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L793-L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/291.js#L793-L796) · [Before (L171-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/291.js#L171-L172)

```diff
-       var Hm;
-       return null !== (Hm = Jm(mm)) && void 0 !== Hm ? Hm : bm
+       const xm = new Date(mm);
+       return xm.toDateString() === (new Date).toDateString() ? xm.toLocaleTimeString(void 0, {
+         timeStyle: "short"
+       }) : Xm(mm)
```

#### 25. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L176-L182` → after: `L799-L819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L799-L819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/291.js#L799-L819) · [Before (L176-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/291.js#L176-L182)

```diff
-     function HH() {
-       if (null === mH) {
-         const mm = [],
-           Hm = new hm.u(xm);
-         let Um = 0;
-         for (; !Hm.done;) Um += (0, hm.J)(Hm.next()), mm.push(Um);
-         mH = Object.freeze(mm)
+     function nm(mm, xm) {
+       switch (xm.reason) {
+         case "notYetRedeemable":
+           return mm("giftCardRedeem:notYetRedeemable", {
+             time: Xm(xm.redeemableAt)
+           });
+         case "verifyHuman":
+           return mm("accountRecovery:verifyHuman");
+         case "tooFast":
+           return mm(am.l);
+         case "rateLimited":
+         case "dailyLimit":
+           return mm(`giftCardRedeem:${xm.reason}`, {
+             time: Om(xm.retryAt)
+           });
+         case "invalid":
+ ... (5 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L189-L203` → after: `L824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/291.js#L824) · [Before (L189-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/291.js#L189-L203)

```diff
-       const Hm = HH(),
-         Um = function() {
-           if (null === UH) {
-             const mm = new Map,
-               Hm = new hm.u(Am);
-             let Um = 0;
-             for (; !Hm.done;) Um += (0, hm.J)(Hm.next()), mm.set(Um, mm.size);
-             UH = mm
-           }
-           return UH
-         }();
-       return mm.some((mm => Um.has(Hm[mm]))) ? mm.sort(((mm, dm) => {
-         var xm, Am;
-         return (null !== (xm = Um.get(Hm[mm])) && void 0 !== xm ? xm : 0) - (null !== (Am = Um.get(Hm[dm])) && void 0 !== Am ? Am : 0)
-       })) : mm
+       return "invalid" === mm.reason || "notYetRedeemable" === mm.reason
```

#### 27. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L207-L212` → after: `L834-L843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L834-L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/291.js#L834-L843) · [Before (L207-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/291.js#L207-L212)

```diff
-       return um(mm)
-     }
- 
-     function AH(mm, Hm) {
-       var Um;
-       return 0 !== ((null !== (Um = Tm(mm)) && void 0 !== Um ? Um : 0) & Hm)
+       let {
+         title: xm
+       } = mm;
+       return (0, am.jsx)("h2", {
+         className: "StoreSectionDivider",
+         children: (0, am.jsx)("span", {
+           className: "StoreSectionDividerTitle",
+           children: xm
+         })
+       })
```

#### 28. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L216` → after: `L857-L884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L857-L884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/291.js#L857-L884) · [Before (L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/291.js#L216)

```diff
-       return AH(mm, hm.c.OnlyInSearch)
+       let {
+         text: xm,
+         shareLabel: Qm
+       } = mm;
+       const {
+         t: Ym
+       } = (0, Xm.A)(), [cm, Km] = (0, Om.m)(), ym = void 0 !== Qm && (0, Om.i)();
+       return (0, gm.jsxs)("div", {
+         className: "CopyTextRow",
+         children: [(0, gm.jsx)("div", {
+           className: "CopyTextRowText",
+           children: xm
+         }), (0, gm.jsx)(nm.f, {
+           className: "CopyTextRowButton",
+           onClick: () => {
+             ym ? (0, Om.l)(xm, {
+ ... (12 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L219-L220` → after: `L893-L900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L893-L900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/291.js#L893-L900) · [Before (L219-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/291.js#L219-L220)

```diff
-     function BH(mm) {
-       return AH(mm, hm.c.OnlyInCategory)
+     function Xm(mm, xm) {
+       (0, am.useLayoutEffect)((() => {
+         if (!xm) return;
+         const Qm = document.documentElement.classList;
+         return Qm.add(mm), () => {
+           Qm.remove(mm)
+         }
+       }), [mm, xm])
```

#### 30. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L224` → after: `L916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/291.js#L916) · [Before (L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/291.js#L224)

```diff
-       return AH(mm, hm.c.DevOnly)
+       return "notRequired" !== (null === mm || void 0 === mm ? void 0 : mm.cancellationWaiver)
```

#### 31. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L226-L228` → after: `L918-L919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L918-L919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/291.js#L918-L919) · [Before (L226-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/291.js#L226-L228)

```diff
- 
-     function LH(mm) {
-       return !AH(mm, hm.c.HiddenByDefault) && void 0
+     const gm = {
+       cancellationWaiver: "1"
```

#### 32. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L231-L234` → after: `L932-L937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L932-L937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/291.js#L932-L937) · [Before (L231-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/291.js#L231-L234)

```diff
-     function FH(mm, Hm, Um, dm) {
-       var xm;
-       const Am = null !== (xm = Tm(mm)) && void 0 !== xm ? xm : 0;
-       return 0 !== (Am & hm.c.DisabledInPublicLobbies) && Hm || 0 !== (Am & hm.c.DisabledInProduction) && !0 || !Um || !dm && 0 !== (Am & hm.c.DevOnly)
+     function nm(mm) {
+       const xm = mm.toUpperCase().replace(/[\s-]/g, "").replace(/O/g, "0").replace(/[IL]/g, "1");
+       if (xm.length !== Xm) return null;
+       for (const Qm of xm)
+         if (!am.includes(Qm)) return null;
+       return xm
```

#### 33. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L238-L252` → after: `L940-L943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L940-L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/291.js#L940-L943) · [Before (L238-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/291.js#L238-L252)

```diff
-     function bH() {
-       if (null === hH) {
-         const mm = Bm.split(hm.q),
-           Hm = new Map,
-           Um = new hm.u(Dm);
-         let dm = 0,
-           xm = 0;
-         for (; !Um.done;) {
-           dm += (0, hm.J)(Um.next());
-           const Am = Um.next();
-           Hm.set(dm, Object.freeze(mm.slice(xm, xm + Am))), xm += Am
-         }
-         hH = Hm
-       }
-       return hH
+     function gm(mm) {
+       const xm = [];
+       for (let Qm = 0; Qm < mm.length; Qm += Om) xm.push(mm.slice(Qm, Qm + Om));
+       return xm.join("-")
```

#### 34. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L254` → after: `L945-L946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L945-L946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/291.js#L945-L946) · [Before (L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/291.js#L254)

```diff
-   }
+   },
+   43151: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/292.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/292.js` (74 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76)

#### 1. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/292.js#L4)

```diff
-   42369: (mm, Hm, Um) => {
+   39639: (mm, xm, Qm) => {
```

#### 2. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L6-L16` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L6-L8) · [Before (L6-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/292.js#L6-L16)

```diff
-       c: () => Qm,
-       g: () => qm,
-       j: () => Xm
-     });
-     var dm = Um(42356),
-       xm = Um(7091),
-       Am = Um(42375),
-       Dm = Um(7094);
-     const Bm = new(Um(42378).d)(new URL(Um.p + Um.u(43), Um.b), {
-       name: "figurePictureWorker",
-       type: "module"
+       d: () => Om,
+       f: () => Xm,
+       h: () => am
```

#### 3. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L18-L20` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L10) · [Before (L18-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/292.js#L18-L20)

```diff
-     var Pm = Um(1120),
-       Lm = Um(92);
-     const Fm = 3e4,
+     const am = 64,
```

#### 4. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L22-L38` → after: `L12-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L12-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L12-L24) · [Before (L22-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/292.js#L22-L38)

```diff
-     let bm = null,
-       am = !1,
-       km = 0;
-     const Rm = new Map;
-     const lm = !1;
- 
-     function Im() {
-       return !am && "undefined" !== typeof Worker && "undefined" !== typeof OffscreenCanvas && "function" === typeof OffscreenCanvas.prototype.convertToBlob && "function" === typeof createImageBitmap && "undefined" !== typeof FileReader && !(0, Lm.isWebKit)()
-     }
- 
-     function Nm(mm) {
-       var Hm;
-       am || console.warn(`[loading-character] pictures are taken on the page, as their worker ${mm}`), am = !0, null === (Hm = bm) || void 0 === Hm || Hm.then((mm => {
-         mm.terminate()
-       }), (() => {})), bm = null;
-       for (const Um of Rm.values()) Um("failed");
- ... (1 more removed lines; see GitHub link above)
+     class Om {
+       constructor() {
+         this.timedTotal = 0, this.usTotal = 0, this.primed = !1, this.timed = 0, this.us = 0
+       }
+       read(mm, xm) {
+         const Qm = mm - this.timedTotal >>> 0,
+           Om = xm - this.usTotal >>> 0,
+           nm = this.primed;
+         return this.timedTotal = mm, this.usTotal = xm, this.primed = !0, !(!nm || Qm > am || Om > Qm * Xm) && (this.timed = Qm, this.us = Om, !0)
+       }
+       reset() {
+         this.primed = !1
+       }
```

#### 5. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L42-L77` → after: `L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L58) · [Before (L42-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/292.js#L42-L77)

```diff
-       return bm ??= (async () => {
-         const mm = await async function() {
-           return await Bm.ready(), Bm.start()
-         }(), Hm = new Promise(((Hm, Um) => {
-           mm.onmessage = Um => {
-             var dm;
-             let {
-               data: xm
-             } = Um;
-             "started" !== xm.type ? "failed" !== xm.type ? (null === (dm = Rm.get(xm.id)) || void 0 === dm || dm(xm.url), Rm.delete(xm.id)) : Nm(`failed a picture (${xm.message})`) : Hm(mm)
-           }, mm.onerror = mm => {
-             mm.preventDefault();
-             const Hm = mm.message || "its script did not load or run";
-             Nm(`stopped (${Hm})`), Um(new Error(Hm))
-           }
-         }));
- ... (20 more removed lines; see GitHub link above)
+       return null !== em && !(0, Om.isMobile)()
```

#### 6. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L79-L188` → after: `L60-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L60-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L60-L90) · [Before (L79-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/292.js#L79-L188)

```diff
- 
-     function Qm(mm) {
-       const Hm = Math.min(mm.width, Math.round(mm.height * xm.e));
-       return {
-         canvas: mm,
-         x: Math.round((mm.width - Hm) / 2),
-         width: Hm,
-         y: 0,
-         height: mm.height
-       }
-     }
- 
-     function qm(mm, Hm, Um, xm) {
-       let Am = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : dm.e;
-       return new Promise((dm => {
-         let Bm = !1;
- ... (94 more removed lines; see GitHub link above)
+     var bm = Qm(6684),
+       Vm = Qm(6698),
+       Dm = Qm(32);
+     class um {
+       constructor() {
+         this.windows = 0, this.fpsSum = 0, this.masked = !1, this.clean = 0, this.cleanFpsSum = 0, this.minFps = 1 / 0, this.cleanMinFps = 1 / 0, this.gpuTimed = 0, this.gpuUs = 0, this.held = 0, this.mainMs = 0, this.mainSpanMs = 0, this.cleanMainMs = 0, this.cleanMainSpanMs = 0
+       }
+       add(mm, xm, Qm) {
+         this.windows += xm, this.fpsSum += mm * xm, this.minFps = Math.min(this.minFps, mm), this.masked ||= Qm.masked, Qm.masked || (this.clean += xm, this.cleanFpsSum += mm * xm, this.cleanMinFps = Math.min(this.cleanMinFps, mm)), this.held += Qm.held, this.mainMs += Qm.mainMs, … [truncated]
+       }
+       fps() {
+         return this.clean > 0 ? this.cleanFpsSum / this.clean : this.fpsSum / this.windows
+       }
+       slowestFps() {
+         return this.clean > 0 ? this.cleanMinFps : this.minFps
+       }
+ ... (15 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L190-L200` → after: `L92-L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L92-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L92-L117) · [Before (L190-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/292.js#L190-L200)

```diff
- 
-     function cm(mm) {
-       let {
-         width: Hm,
-         height: Um
-       } = mm;
-       if (Hm <= 0 || Um <= 0) return null;
-       const dm = Math.min(1, pm / Um);
-       return {
-         width: Math.max(1, Math.round(Hm * dm)),
-         height: Math.max(1, Math.round(Um * dm))
+     const {
+       windows: Pm,
+       target: tm,
+       stepDown: Jm,
+       stepUp: Am,
+       noGain: Zm,
+       probe: km,
+       gpuBoundStep: om
+     } = cm.b, Sm = 1e3 / 60 * 1.08, Tm = 1e3 / 55, rm = 1e3 / 45, dm = 1e3 / 30 * .92, sm = 1e3 / 30 * 1.08;
+     class Gm {
+       constructor() {
+         this.lastMs = -1, this.runBand = -1, this.runLength = 0, this.votes60 = 0, this.votesMid = 0, this.sumMidMs = 0, this.votes30 = 0, this.steadyVotes30 = 0, this.steadyFastAfter30 = 0, this.capRuledOut = !1
+       }
+       frame(mm, xm) {
+         const Qm = mm - this.lastMs;
+         this.lastMs = mm;
+ ... (10 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L204-L206` → after: `L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L121) · [Before (L204-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/292.js#L204-L206)

```diff
-     function Xm(mm) {
-       const Hm = cm(mm);
-       if (null === Hm) return null;
+     function fm(mm, xm, Qm) {
```

#### 9. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L208-L244` → after: `L123-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L123-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L123-L128) · [Before (L208-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/292.js#L208-L244)

```diff
-         canvas: Um,
-         x: dm,
-         width: xm,
-         y: Dm,
-         height: Bm
-       } = mm, Pm = document.createElement("canvas");
-       Pm.width = Hm.width, Pm.height = Hm.height;
-       const Lm = Pm.getContext("2d", {
-         willReadFrequently: !0
-       });
-       return Lm ? (Lm.drawImage(Um, dm, Dm, xm, Bm, 0, 0, Pm.width, Pm.height), (0, Am.d)(Lm.getImageData(0, 0, Pm.width, Pm.height).data) ? Pm.toDataURL("image/webp", .85) : null) : null
-     }
-   },
-   42375: (mm, Hm, Um) => {
-     function dm(mm) {
-       for (let Hm = 3; Hm < mm.length; Hm += 4)
- ... (21 more removed lines; see GitHub link above)
+         fast: am,
+         masked: Xm,
+         longFrame: Om,
+         paced: nm
+       } = mm;
+       return !Om && (am && !nm || xm) ? Xm && !Qm ? "hold" : "rise" : Xm ? mm.dropping ? "break" : "hold" : (Om ? am || xm : am && !Qm) ? "hold" : "break"
```

#### 10. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L248-L250` → after: `L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L140) · [Before (L248-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/292.js#L248-L250)

```diff
-       mm instanceof Promise ? mm.then(Hm).catch((mm => {
-         console.error("Couldn't open the preview", mm)
-       })) : Hm(mm)
+       return xm > 0 ? Math.round(mm / xm * 1e3) / 1e3 : 0
```

#### 11. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L253-L256` → after: `L143-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L143-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L143-L161) · [Before (L253-L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/292.js#L253-L256)

```diff
-       constructor(mm) {
-         this.opened = null, this.view = null, this.size = null, this.closed = !1, Dm(mm, (mm => {
-           this.closed ? mm.close() : (this.opened = mm, null !== this.size && mm.resize(this.size.width, this.size.height), null !== this.view && mm.show(this.view))
-         }))
+       constructor(mm, xm) {
+         let {
+           lowest: Qm,
+           startStep: am = 0,
+           noGain: Xm = null,
+           storesNoGain: Om = !0,
+           upWait: nm = null,
+           probeShare: gm = 0,
+           fpsCap: Ym = null,
+           gpuBoundRung: cm = null,
+           gpuBoundOnly: Km = !1,
+           causeStep: ym = null,
+           refresh: em = new Gm
+         } = xm;
+         this.hooks = mm, this.step = void 0, this.lowest = void 0, this.held = !1, this.phase = {
+           kind: "watch"
+ ... (3 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L258-L260` → after: `L163-L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L163-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L163-L164) · [Before (L258-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/292.js#L258-L260)

```diff
-       show(mm) {
-         var Hm;
-         this.view = mm, null === (Hm = this.opened) || void 0 === Hm || Hm.show(mm)
+       currentStep() {
+         return this.step
```

#### 13. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L262-L267` → after: `L166-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L166-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L166-L167) · [Before (L262-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/292.js#L262-L267)

```diff
-       resize(mm, Hm) {
-         var Um;
-         this.size = {
-           width: mm,
-           height: Hm
-         }, null === (Um = this.opened) || void 0 === Um || Um.resize(mm, Hm)
+       hold() {
+         this.held = !0
```

#### 14. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L269-L271` → after: `L169-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L169-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L169-L170) · [Before (L269-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/292.js#L269-L271)

```diff
-       close() {
-         var mm;
-         this.closed = !0, null === (mm = this.opened) || void 0 === mm || mm.close(), this.opened = null
+       lastTarget() {
+         return this.lastTargetFps
```

#### 15. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L273-L283` → after: `L172-L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L172-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L172-L254) · [Before (L273-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/292.js#L273-L283)

```diff
-     }
-     class Pm {
-       constructor(mm) {
-         this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.sceneShown = !1, this.closed = !1, this.ready = Promise.resolve(mm).then((mm => mm.ready)), Dm(mm, (mm => {
-           if (this.closed) mm.close();
-           else {
-             this.opened = mm, null !== this.size && mm.resize(...this.size);
-             for (const [Hm, Um] of this.cosmetics) mm.setCosmetic(Hm, Um);
-             null !== this.armour && mm.setArmour(this.armour), this.still && mm.setStill(!0), this.sceneShown && mm.showScene(!0), this.parked && mm.setParked(!0)
-           }
-         }))
+       wantsCause() {
+         return this.causeStep >= 0 || this.gpuBoundRung >= 0
+       }
+       gpuFrames(mm, xm) {
+         this.windowGpuTimed += mm, this.windowGpuUs += xm
+       }
+       mainWork(mm) {
+         let xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         this.wantsCause() && (xm ? this.ownMainMs += mm : this.pendingMainMs += mm)
+       }
+       frame(mm, xm, Qm) {
+         let am = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+         if (this.windowMainMs += this.pendingMainMs, this.slowMainMs += this.pendingMainMs, this.pendingMainMs = this.ownMainMs, this.ownMainMs = 0, this.refresh.frame(mm, Qm && !am), !Qm) return void this.leave(mm);
+         const Xm = mm - this.lastFrameMs,
+           Om = this.resizeStall(mm);
+         if (Xm > 2e3 && !Om && this.leave(this.lastFrameMs), !this.wasMeasuring) return this.wasMeasuring = !0, this.lastFrameMs = mm, this.quietUntilMs = Math.max(this.quietUntilMs, mm + Nm), this.graceUntilMs = mm + Nm, this.windowStartMs = -1, void(this.slowStartMs = -1);
+ ... (67 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L285-L286` → after: `L256-L257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L256-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L256-L257) · [Before (L285-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/292.js#L285-L286)

```diff
-       get dev() {
-         return this.opened.dev
+       hitch(mm) {
+         this.windowStartMs = -1, this.quietUntilMs = Math.max(this.quietUntilMs, mm + Um)
```

#### 17. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L288` → after: `L259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L259) · [Before (L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/292.js#L288)

```diff
-       isReady() {
+       left(mm) {
```

#### 18. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L290` → after: `L261-L265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L261-L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L261-L265) · [Before (L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/292.js#L290)

```diff
-         return null !== (mm = null === (Hm = this.opened) || void 0 === Hm ? void 0 : Hm.isReady()) && void 0 !== mm && mm
+         this.windowStartMs = -1, this.slowStartMs = -1, this.cleanRun = 0, this.probeQuiet = 0, this.dropRun.reset(), this.rungSlow.reset();
+         const am = this.phase;
+         "watch" !== am.kind && (this.phase = {
+           kind: "watch"
+         }, "recheck" === am.kind && (this.recheckUntilMs = Math.max(this.recheckUntilMs, mm + Bm)), "down" !== am.kind && "confirm" !== am.kind || this.unjudgedDown(am.from, mm), this.setStep(am.from, 0, mm, "left"), "up" === am.kind && (this.climbed = am.fromClimbed)), null ===  … [truncated]
```

#### 19. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L292-L294` → after: `L267-L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L267-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L267-L271) · [Before (L292-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/292.js#L292-L294)

```diff
-       setCosmetic(mm, Hm) {
-         var Um;
-         this.cosmetics.set(mm, Hm), null === (Um = this.opened) || void 0 === Um || Um.setCosmetic(mm, Hm)
+       unjudgedDown(mm, xm) {
+         this.downUntilMs[mm] = xm + Bm, this.noGainFps[mm] = 0, 0 === mm && null !== this.noGain && (this.noGain = {
+           ...this.noGain,
+           untilMs: Math.min(this.noGain.untilMs, xm + Bm)
+         })
```

#### 20. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L296-L298` → after: `L273-L288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L273-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L273-L288) · [Before (L296-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/292.js#L296-L298)

```diff
-       setNametag(mm) {
-         var Hm;
-         null === (Hm = this.opened) || void 0 === Hm || Hm.setNametag(mm)
+       decide(mm, xm, Qm, am) {
+         var Xm, Om, nm, gm;
+         const {
+           dropping: Ym,
+           masked: cm
+         } = Qm;
+         128 === this.windows.length && this.windows.shift();
+         const Km = {
+           atMs: am,
+           step: this.step,
+           fps: Math.round(10 * mm) / 10,
+           windows: xm,
+           masked: cm,
+           dropping: Ym
+         };
+         this.windows.push(Km), null === (Xm = (Om = this.hooks).window) || void 0 === Xm || Xm.call(Om, Km), this.decideFrom(mm, xm, Qm, am), null === (nm = (gm = this.hooks).decided) || void 0 === nm || nm.call(gm)
```

#### 21. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L300-L302` → after: `L290-L354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L290-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L290-L354) · [Before (L300-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/292.js#L300-L302)

```diff
-       playEmote(mm) {
-         var Hm;
-         null === (Hm = this.opened) || void 0 === Hm || Hm.playEmote(mm)
+       decideFrom(mm, xm, Qm, am) {
+         const {
+           dropping: Xm,
+           masked: Om
+         } = Qm, nm = this.phase;
+         switch (nm.kind) {
+           case "watch": {
+             if (this.held) return;
+             Om || 1 !== xm || (this.baseFps[this.baseNext] = mm, this.baseNext = (this.baseNext + 1) % this.baseFps.length, this.baseCount = Math.min(this.baseCount + 1, this.baseFps.length));
+             const nm = !Xm && this.keptAfterDip(this.step) && mm >= this.keptFps[this.step] * Am.recoverGain;
+             return void this.watch(mm, xm, fm(Qm, nm, !1), Qm, am)
+           }
+           case "down": {
+             const Xm = nm.judged;
+             if (Xm.add(mm, xm, Qm), Xm.windows < Jm.judgeWindows) return;
+             const Om = Xm.fps(),
+ ... (49 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L304-L306` → after: `L356-L393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L356-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L356-L393) · [Before (L304-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/292.js#L304-L306)

```diff
-       setArmour(mm) {
-         var Hm;
-         this.armour = mm, null === (Hm = this.opened) || void 0 === Hm || Hm.setArmour(mm)
+       watch(mm, xm, Qm, am, Xm) {
+         const {
+           dropping: Om,
+           masked: nm
+         } = am, gm = this.climbed;
+         if (null !== gm && !Om && !nm && ++gm.heldWindows >= Am.heldWindows && (this.climbed = null, this.record(Xm, mm, "held"), this.hooks.held(this.step)), Om ? this.dropRun.add(mm, xm, am) : this.dropRun.reset(), "hold" !== Qm && (this.cleanRun = "rise" === Qm ? this.cleanRun … [truncated]
+         const Ym = null !== this.climbed ? Am : Jm,
+           cm = this.dropRun;
+         if (cm.windows >= (cm.masked ? Ym.maskedWindows : Ym.dropWindows)) {
+           const xm = cm.fps(),
+             Qm = cm.clean >= Jm.dropWindows && xm < this.noGainFps[this.step] * Zm.heavierShare,
+             am = cm.cause(xm);
+           this.dropRun.reset();
+           const Om = this.climbed;
+           if (this.step !== this.causeStep || null !== Om || this.slowReported || (this.slowReported = !0, this.hooks.slow(am)), null !== Om) this.failUp(this.step, Om.from, mm, Xm), this.climbed = Om.below;
+           else if (this.step < this.lowest && (Qm || this.waitOver(Xm))) {
+ ... (22 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L308-L310` → after: `L395-L400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L395-L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L395-L400) · [Before (L308-L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/292.js#L308-L310)

```diff
-       showScene(mm) {
-         var Hm;
-         this.sceneShown = mm, null === (Hm = this.opened) || void 0 === Hm || Hm.showScene(mm)
+       rungBlock(mm) {
+         let {
+           mainShare: xm,
+           gpuBusy: Qm
+         } = mm;
+         return null !== xm && xm >= om.cpuBoundShare ? "cpu_bound" : this.gpuBoundOnly ? null === Qm ? "gpu_unread" : Qm < om.gpuBusyShare ? "gpu_light" : null : null
```

#### 24. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L312-L314` → after: `L402-L416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L402-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L402-L416) · [Before (L312-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/292.js#L312-L314)

```diff
-       setParked(mm) {
-         var Hm;
-         this.parked = mm, null === (Hm = this.opened) || void 0 === Hm || Hm.setParked(mm)
+       tryUp(mm, xm, Qm) {
+         const am = this.probeShare > 0 ? this.baseMedian() : 0;
+         this.phase = {
+           kind: "up",
+           from: this.step,
+           judged: 0,
+           fpsSum: 0,
+           holds: 0,
+           maskedHolds: 0,
+           fromClimbed: this.climbed,
+           baseFps: am,
+           probe: "probe" === Qm,
+           cleanJudged: 0,
+           cleanFpsSum: 0
+         }, this.setStep(this.step - 1, mm, xm, Qm)
```

#### 25. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L316-L318` → after: `L418-L439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L418-L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L418-L439) · [Before (L316-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/292.js#L316-L318)

```diff
-       setStill(mm) {
-         var Hm;
-         this.still = mm, null === (Hm = this.opened) || void 0 === Hm || Hm.setStill(mm)
+       judgeRung(mm, xm, Qm, am) {
+         const Xm = {
+           gain: lm(xm, mm.fromFps),
+           afterGain: null,
+           ...mm.cause
+         };
+         if (!this.gpuBoundBarMet(xm, mm.fromFps)) return void this.noGainFrom(mm, this.rungNoGainFps(xm, mm.fromFps), am, Xm);
+         const {
+           from: Om,
+           fromFps: nm,
+           early: gm
+         } = mm;
+         this.watchAt(this.step), this.phase = {
+           kind: "confirm",
+           from: Om,
+           fromFps: nm,
+ ... (6 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L320-L322` → after: `L441-L442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L441-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L441-L442) · [Before (L320-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/292.js#L320-L322)

```diff
-       setOrbit(mm) {
-         var Hm;
-         null === (Hm = this.opened) || void 0 === Hm || Hm.setOrbit(mm)
+       rungNoGainFps(mm, xm) {
+         return Math.min(mm, xm * Jm.keepGain)
```

#### 27. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L324-L326` → after: `L444-L445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L444-L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L444-L445) · [Before (L324-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/292.js#L324-L326)

```diff
-       resetCamera() {
-         var mm;
-         null === (mm = this.opened) || void 0 === mm || mm.resetCamera()
+       judgingRungTrial(mm, xm, Qm, am, Xm, Om) {
+         return Qm === Em ? (this.spoilRungTrial(mm, xm, Om), !1) : (mm.judged.add(xm, Qm, am), !(mm.judged.windows < Xm) && (0 !== mm.judged.clean || (this.spoilRungTrial(mm, xm, Om), !1)))
```

#### 28. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L328-L330` → after: `L447-L448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L447-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L447-L448) · [Before (L328-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/292.js#L328-L330)

```diff
-       setZoom(mm) {
-         var Hm;
-         null === (Hm = this.opened) || void 0 === Hm || Hm.setZoom(mm)
+       spoilRungTrial(mm, xm, Qm) {
+         "confirm" === mm.kind ? this.unjudgedDown(mm.from, Qm) : this.recheckUntilMs = Math.max(this.recheckUntilMs, Qm + Bm), this.watchAt(mm.from), this.setStep(mm.from, xm, Qm, "spoiled")
```

#### 29. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L332-L334` → after: `L450-L456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L450-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L450-L456) · [Before (L332-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/292.js#L332-L334)

```diff
-       async untilDrawn(mm) {
-         var Hm;
-         await this.ready, await (null === (Hm = this.opened) || void 0 === Hm ? void 0 : Hm.untilDrawn(mm))
+       gpuBoundBarMet(mm, xm) {
+         const {
+           keepGain: Qm,
+           cleanShare: am,
+           cleanKeepGain: Xm
+         } = om;
+         return mm >= xm * Qm || mm >= this.lastTargetFps * am && mm >= xm * Xm
```

#### 30. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L336-L338` → after: `L458-L484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L458-L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L458-L484) · [Before (L336-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/292.js#L336-L338)

```diff
-       async untilShown() {
-         var mm, Hm;
-         await this.ready, await (null === (mm = this.opened) || void 0 === mm || null === (Hm = mm.untilShown) || void 0 === Hm ? void 0 : Hm.call(mm))
+       recheckWhenSlow(mm, xm, Qm, am) {
+         const Xm = this.rungSlow;
+         if (!Qm.dropping) return Xm.reset(), !1;
+         if (Xm.add(mm, xm, Qm), Xm.windows < om.releaseDropWindows || am < this.recheckUntilMs) return !1;
+         const Om = Xm.fps(),
+           nm = this.step;
+         return this.watchAt(nm), this.phase = {
+           kind: "recheck",
+           from: nm,
+           rungFps: Om,
+           cause: Xm.cause(Om),
+           judged: new um
+         }, this.setStep(nm - 1, Om, am, "recheck"), !0
+       }
+       probeBarMet(mm, xm) {
+         return 0 === this.probeShare || 0 === xm || mm >= Math.min(xm, this.lastTargetFps) * this.probeShare
+ ... (11 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L340` → after: `L486-L492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L486-L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L486-L492) · [Before (L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/292.js#L340)

```diff
-       lastShown() {
+       keepDown(mm, xm, Qm, am, Xm) {
+         let Om = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
+         this.watchAt(this.step), this.keptFps[this.step] = am;
+         const nm = this.lenientUpFps[mm];
+         nm > 0 && Xm - this.lenientUpAtMs[mm] < Am.lenientFailMs && xm * Am.recoverGain >= nm && this.failTrial(mm, Xm), this.downBackoffMs[mm] = 0, this.noGainFps[mm] = 0, this.step === this.gpuBoundRung && (this.recheckBackoffMs = 0, this.recheckUntilMs = 0), Om && this.record( … [truncated]
+       }
+       noGainFrom(mm, xm, Qm, am) {
```

#### 32. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L342` → after: `L494-L507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L494-L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L494-L507) · [Before (L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/292.js#L342)

```diff
-         return null !== (mm = null === (Hm = this.opened) || void 0 === Hm ? void 0 : Hm.lastShown()) && void 0 !== mm ? mm : null
+         let {
+           from: nm,
+           fromFps: gm,
+           early: Ym
+         } = mm, cm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "no_gain";
+         const Km = 0 === nm && this.storesNoGain,
+           ym = Km ? null !== (Xm = null === (Om = this.noGain) || void 0 === Om ? void 0 : Om.backoffMs) && void 0 !== Xm ? Xm : 0 : this.downBackoffMs[nm],
+           em = 0 === ym ? Bm : Ym ? ym : Math.min(2 * ym, pm),
+           Fm = Math.max(gm, xm);
+         this.downBackoffMs[nm] = em, this.downUntilMs[nm] = Qm + em, this.noGainFps[nm] = Fm, Km && (this.noGain = {
+           untilMs: Qm + em,
+           backoffMs: em,
+           fps: Fm
+         }, this.hooks.noGain(this.noGain)), this.watchAt(nm), this.setStep(nm, xm, Qm, cm, am)
```

#### 33. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L344-L348` → after: `L509-L510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L509-L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L509-L510) · [Before (L344-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/292.js#L344-L348)

```diff
-       drawWaitState() {
-         var mm, Hm, Um;
-         return null === this.opened ? {
-           opened: "false"
-         } : null !== (mm = null === (Hm = (Um = this.opened).drawWaitState) || void 0 === Hm ? void 0 : Hm.call(Um)) && void 0 !== mm ? mm : {}
+       spoilTrial(mm, xm, Qm) {
+         mm.probe && (this.probeUntilMs[this.step] = Qm + Am.failWaitsMs[0]), this.watchAt(mm.from), this.setStep(mm.from, xm, Qm, "spoiled")
```

#### 34. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L350-L352` → after: `L512-L515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L512-L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L512-L515) · [Before (L350-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/292.js#L350-L352)

```diff
-       cantDraw() {
-         var mm, Hm, Um;
-         return null !== (mm = null === (Hm = this.opened) || void 0 === Hm || null === (Um = Hm.cantDraw) || void 0 === Um ? void 0 : Um.call(Hm)) && void 0 !== mm && mm
+       failTrialOf(mm, xm, Qm) {
+         if (!mm.probe) return void this.failUp(this.step, mm.from, xm, Qm);
+         const am = Am.failWaitsMs;
+         this.climbing = !1, this.lenientUpFps[this.step] = 0, this.probeUntilMs[this.step] = Qm + am[Math.min(++this.probeFailures[this.step], am.length) - 1], this.watchAt(mm.from), this.setStep(mm.from, xm, Qm, "up_failed")
```

#### 35. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L354-L356` → after: `L517-L518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L517-L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L517-L518) · [Before (L354-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/292.js#L354-L356)

```diff
-       resize() {
-         for (var mm, Hm = arguments.length, Um = new Array(Hm), dm = 0; dm < Hm; dm++) Um[dm] = arguments[dm];
-         this.size = Um, null === (mm = this.opened) || void 0 === mm || mm.resize(...Um)
+       failUp(mm, xm, Qm, am) {
+         this.failTrial(mm, am), this.watchAt(xm), this.setStep(xm, Qm, am, "up_failed")
```

#### 36. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L358-L360` → after: `L520-L543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L520-L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L520-L543) · [Before (L358-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/292.js#L358-L360)

```diff
-       close() {
-         var mm;
-         this.closed = !0, null === (mm = this.opened) || void 0 === mm || mm.close(), this.opened = null
+       failTrial(mm, xm) {
+         this.climbing = !1, this.lenientUpFps[mm] = 0;
+         const Qm = Am.failWaitsMs;
+         this.upUntilMs[mm] = xm + Qm[Math.min(++this.upFailures[mm], Qm.length) - 1], this.hooks.upFailed(mm)
+       }
+       watchAt(mm) {
+         this.phase = {
+           kind: "watch"
+         }, this.climbed = mm === this.step ? this.climbed : null, this.cleanRun = 0, this.probeQuiet = 0, this.dropRun.reset()
+       }
+       setStep(mm, xm, Qm, am, Xm) {
+         const Om = mm !== this.step;
+         Om && (this.climbed = null, this.baseCount = 0, this.baseNext = 0, this.rungSlow.reset()), this.step = mm, this.record(Qm, xm, am, Xm), Om ? (this.slowStartMs = -1, this.resized(Qm), this.hooks.changed(mm, this.log[this.log.length - 1])) : void 0 !== Xm && this.hooks.judg … [truncated]
+       }
+       record(mm, xm, Qm, am) {
+         64 === this.log.length && this.log.shift();
+ ... (8 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L365` → after: `L589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L589) · [Before (L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/292.js#L365)

```diff
-         this.host = null, this.makeDefault = null
+         this.sent = new Set, this.governorSent = 0
```

#### 38. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L367-L368` → after: `L591-L593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L591-L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L591-L593) · [Before (L367-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/292.js#L367-L368)

```diff
-       setHost(mm) {
-         this.host = mm
+       take(mm) {
+         const xm = !qm.includes(mm) && !zm.includes(mm);
+         return !(this.sent.has(mm) || xm && this.governorSent >= 3) && (this.sent.add(mm), xm && this.governorSent++, !0)
```

#### 39. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L370-L371` → after: `L595-L601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L595-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L595-L601) · [Before (L370-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/292.js#L370-L371)

```diff
-       setDefaultHost(mm) {
-         this.makeDefault = mm
+     };
+     var Qx = Qm(39642);
+     const ax = 0,
+       Xx = 1;
+     class Ox {
+       constructor(mm, xm, Qm, am) {
+         this.RK = mm, this.target = xm, this.now = Qm, this.hooks = am, this.held = !1, this.settled = !1, this.clean = 0, this.all = 0, this.run = 0, this.runClean = 0, this.trial = null, this.bad = 0
```

#### 40. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L373-L374` → after: `L603-L606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L603-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L603-L606) · [Before (L373-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/292.js#L373-L374)

```diff
-       hostNow() {
-         return this.current()
+       start(mm, xm) {
+         var Qm, am;
+         const Xm = null !== (Qm = null === (am = this.RK) || void 0 === am ? void 0 : am.sharpness) && void 0 !== Qm ? Qm : "coarse_once";
+         !mm && xm && this.hooks.mark("coarse_once" === Xm ? "steady_open_unpicked" : "coarse" === Xm ? "steady_open_coarse" : "steady_open_sharp"), (mm || "coarse_once" !== Xm) && this.hold(!0)
```

#### 41. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L376-L381` → after: `L608-L615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L608-L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L608-L615) · [Before (L376-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/292.js#L376-L381)

```diff
-       current() {
-         if (null === this.host) {
-           if (null === this.makeDefault) throw new Error("no preview host");
-           this.host = this.makeDefault()
-         }
-         return this.host
+       window(mm) {
+         let {
+           windows: xm,
+           masked: Qm,
+           dropping: am
+         } = mm;
+         const Xm = Qm ? 0 : xm;
+         this.held ? this.watchPick(Xm, am) : (this.all += xm, this.clean += Xm, null === this.trial ? (this.run = am ? this.run + xm : 0, this.runClean = am ? this.runClean + Xm : 0) : this.trial.clean += Xm)
```

#### 42. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L383-L384` → after: `L617-L618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L617-L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L617-L618) · [Before (L383-L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/292.js#L383-L384)

```diff
-       openMob(mm) {
-         return new Bm(this.current().openMob(mm))
+       settle() {
+         this.held || null !== this.trial || (this.clean >= 40 && 0 === this.run ? this.pickSharp(!1) : this.all >= 120 && this.unread())
```

#### 43. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L386-L387` → after: `L620-L627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L620-L627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L620-L627) · [Before (L386-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/292.js#L386-L387)

```diff
-       openPet(mm) {
-         return new Bm(this.current().openPet(mm))
+       changed(mm) {
+         if (this.held) return;
+         if ("down" === mm) return void(this.trial = {
+           clean: 0,
+           runRead: this.runClean >= 2
+         });
+         const xm = this.trialRead();
+         this.trial = null, "no_gain" === mm && xm ? this.pickSharp(!0) : this.unread()
```

#### 44. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L389-L390` → after: `L629-L650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L629-L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L629-L650) · [Before (L389-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/292.js#L389-L390)

```diff
-       openMobLineup(mm) {
-         return new Bm(this.current().openMobLineup(mm))
+       keptCoarse() {
+         var mm;
+         if (this.held) return;
+         const xm = this.trialRead();
+         if (this.trial = null, !xm) return void this.unread();
+         const Qm = "coarse_once" === (null === (mm = this.RK) || void 0 === mm ? void 0 : mm.sharpness);
+         this.store(Qm ? "coarse" : "coarse_once"), this.hooks.mark(Qm ? "steady_picked_coarse" : "steady_coarse_once"), this.hold(Qm)
+       }
+       stopped() {
+         this.run = 0, this.runClean = 0
+       }
+       disturbed() {
+         this.stopped(), this.clean = 0, this.all = 0, this.bad = 0
+       }
+       reopens() {
+         return !this.settled
+ ... (6 more added lines; see GitHub link above)
```

#### 45. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L392-L393` → after: `L652-L653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L652-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L652-L653) · [Before (L392-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/292.js#L392-L393)

```diff
-       client() {
-         return this.current().client
+       unread() {
+         this.hooks.mark("steady_unread"), this.hold(!1)
```

#### 46. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L395-L396` → after: `L655-L671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L655-L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L655-L671) · [Before (L395-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/292.js#L395-L396)

```diff
-       openCharacter(mm, Hm) {
-         return new Pm(this.current().openCharacter(mm, Hm))
+       hold(mm) {
+         this.held = !0, this.settled = mm, this.hooks.hold()
+       }
+       store(mm) {
+         this.RK = {
+           target: this.target,
+           at: this.now(),
+           sharpness: mm
+         }, this.hooks.store(this.RK)
+       }
+       watchPick(mm, xm) {
+         var Qm;
+         const am = null === (Qm = this.RK) || void 0 === Qm ? void 0 : Qm.sharpness;
+         if (!this.settled || "sharp" !== am && "sharp_no_gain" !== am) return;
+         if (this.bad = Math.max(0, this.bad + (xm ? mm : -3 * mm)), this.bad < 60) return;
+         const Xm = "sharp_no_gain" === am;
+ ... (1 more added lines; see GitHub link above)
```

#### 47. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L399-L406` → after: `L674-L680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L674-L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L674-L680) · [Before (L399-L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/292.js#L399-L406)

```diff
-   },
-   40125: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       b: () => dm.e,
-       e: () => Am,
-       h: () => dm.h
-     });
-     var dm = Um(40132);
+     var nx = Qm(6936),
+       gx = Qm(3256),
+       Yx = Qm(6751),
+       vx = Qm(7577),
+       cx = Qm(7581);
+     const Kx = cm.b.windows.windowMs,
+       yx = cm.b.target.maxFps * cm.b.target.dropShare;
```

#### 48. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L409-L416` → after: `L683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L683) · [Before (L409-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/292.js#L409-L416)

```diff
-         this.client = "wasm"
-       }
-       open(mm) {
-         return Um.e(234).then((() => Um(13842))).then((mm => mm.loadWasmPreviews())).then((() => {
-           const Hm = dm.h.hostNow();
-           if (Hm === this) throw new Error("the wasm client's previews set no host");
-           return mm(Hm)
-         }))
+         this.startMs = -1, this.lastMs = -1, this.drawn = 0, this.lowMs = 0
```

#### 49. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L418-L419` → after: `L685-L691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L685-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L685-L691) · [Before (L418-L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/292.js#L418-L419)

```diff
-       openMob(mm) {
-         return this.open((Hm => Hm.openMob(mm)))
+       frame(mm, xm, Qm) {
+         const am = mm - this.lastMs;
+         if (this.lastMs = mm, this.startMs < 0 || am > 15e3) return this.startMs = xm ? mm : -1, this.drawn = 0, void(this.lowMs = 0);
+         if (Qm && (this.lowMs += am), !xm) return;
+         this.drawn++;
+         const Xm = mm - this.startMs;
+         Xm < Kx || ((0, cx.d)(Xm, 1e3 * this.drawn / Xm < yx, this.lowMs), this.startMs = mm, this.drawn = 0, this.lowMs = 0)
```

#### 50. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L421-L422` → after: `L693-L694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L693-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L693-L694) · [Before (L421-L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/292.js#L421-L422)

```diff
-       openPet(mm) {
-         return this.open((Hm => Hm.openPet(mm)))
+       stop() {
+         this.startMs = -1
```

#### 51. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L424-L428` → after: `L696-L725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L696-L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L696-L725) · [Before (L424-L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/292.js#L424-L428)

```diff
-       openMobLineup(mm) {
-         return this.open((Hm => Hm.openMobLineup(mm)))
-       }
-       openCharacter(mm, Hm) {
-         return this.open((Um => Um.openCharacter(mm, Hm)))
+     }
+     var Fx = Qm(1588),
+       bx = Qm(896);
+     const Vx = "autoGraphics",
+       Dx = "autoGraphicsProbe",
+       ux = 6048e5,
+       Px = "startScale";
+ 
+     function tx() {
+       return (0, Ym.I)(Xm.e.get("clientEscMenuOptions").pixelScale) * (0, Ym.E)()
+     }
+ 
+     function Jx() {
+       return (0, Km.b)() || (0, Vm.h)()
+     }
+ 
+ ... (14 more added lines; see GitHub link above)
```

#### 52. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L433` → after: `L739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L739) · [Before (L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/292.js#L433)

```diff
-       return dm.h.openMobLineup(mm)
+       return null === (0, ym.h)() || kx() ? null : (0, ym.c)((0, Ym.r)(mm), mm)
```

#### 53. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L435-L467` → after: `L741-L748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L741-L748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L741-L748) · [Before (L435-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/292.js#L435-L467)

```diff
-     dm.h.setDefaultHost((() => new xm))
-   },
-   42356: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       C: () => om,
-       D: () => Xm,
-       H: () => tm,
-       L: () => Km,
-       M: () => qm,
-       e: () => nm,
-       h: () => sm,
-       j: () => Cm,
-       n: () => cm,
-       q: () => Mm,
-       u: () => Qm,
-       y: () => pm
- ... (17 more removed lines; see GitHub link above)
+     let Tx = null,
+       rx = -1;
+     const dx = new Set;
+ 
+     function sx(mm, xm) {
+       dx.has(mm) || (dx.add(mm), (0, Fx.m)(xm))
+     }
+     let Gx = null;
```

#### 54. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L470-L473` → after: `L751-L762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L751-L762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L751-L762) · [Before (L470-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/292.js#L470-L473)

```diff
-       0 === Lm && (hm = !1, bm = !1, am = null, km = !1), Lm++;
-       let mm = !1;
-       return () => {
-         mm || (mm = !0, Lm--)
+       if (null === Gx) {
+         const mm = new URLSearchParams(window.location.search).get("stepProbe"),
+           {
+             keepShare: xm,
+             weakKeepShare: Qm
+           } = cm.b.probe;
+         if (null === mm) Gx = 0;
+         else {
+           const am = Number(mm),
+             Xm = 1 === am ? (0, gx.h)() ? Qm : xm : am > .5 && am < 1 ? am : 0;
+           0 !== am && 0 === Xm && console.warn(`?stepProbe=${mm} is not 0, 1 or a share over 0.5 and under 1: the probe is off`), Gx = Xm
+         }
```

#### 55. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L478-L488` → after: `L768-L780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L768-L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L768-L780) · [Before (L478-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/292.js#L478-L488)

```diff
-       var mm;
-       let Hm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : xm,
-         Um = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-       Lm + Fm.length === 0 && (hm = !1);
-       const dm = {
-         fps: Hm,
-         costAware: null !== (mm = Um.costAware) && void 0 !== mm && mm
-       };
-       return dm.costAware && !Fm.some(jm) && (Im = []), Fm.push(dm), () => {
-         const mm = Fm.indexOf(dm);
-         mm >= 0 && Fm.splice(mm, 1)
+       return fx() > 0 ? Dx : Vx
+     }
+ 
+     function Ux() {
+       const mm = Dm.f.getItem(hx());
+       return "object" !== typeof mm || null === mm || "string" !== typeof mm.gpu ? null : mm
+     }
+ 
+     function Nx(mm) {
+       return {
+         untilEpochMs: Date.now() + (mm.untilMs - performance.now()),
+         backoffMs: mm.backoffMs,
+         fps: mm.fps
```

#### 56. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L493` → after: `L785-L789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L785-L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L785-L789) · [Before (L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/292.js#L493)

```diff
-       mm && !bm && (bm = !0, am = performance.now())
+       return void 0 === mm || "number" !== typeof mm.fps ? null : {
+         untilMs: performance.now() + (mm.untilEpochMs - Date.now()),
+         backoffMs: mm.backoffMs,
+         fps: mm.fps
+       }
```

#### 57. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L501` → after: `L806-L807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L806-L807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L806-L807) · [Before (L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/292.js#L501)

```diff
-       km = mm
+       const xm = "number" === typeof mm ? Date.now() - mm : -1;
+       return xm >= 0 && xm < ux
```

#### 58. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L505` → after: `L812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L812) · [Before (L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/292.js#L505)

```diff
-       return km
+       return lx ??= (0, Om.getDeviceDefaultPixelScale)(), ix(lx)
```

#### 59. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L509` → after: `L816-L817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L816-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L816-L817) · [Before (L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/292.js#L509)

```diff
-       hm = mm
+       const xm = Xm.e.get("clientEscMenuOptions");
+       return xm.pixelSmoothing && !(0, gm.d)("pixelScale") && xm.pixelScale === mm
```

#### 60. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L513` → after: `L821-L823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L821-L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L821-L823) · [Before (L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/292.js#L513)

```diff
-       return Lm > 0
+       var mm;
+       const xm = null === (mm = Ux()) || void 0 === mm ? void 0 : mm.steady;
+       return (null === xm || void 0 === xm ? void 0 : xm.target) === tx() && px(xm.at) ? xm : null
```

#### 61. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L516-L521` → after: `L826-L845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L826-L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L826-L845) · [Before (L516-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/292.js#L516-L521)

```diff
-     function tm(mm) {
-       if ((0, dm.c)(mm), Lm + Fm.length > 0) {
-         const Hm = Zm() ? Im.length < Pm ? 0 : Math.min(...Im) : 0;
-         if (hm || mm - Rm < function(mm, Hm) {
-             return Math.max(1e3 / mm, Dm * Hm)
-           }(Math.min(Lm > 0 ? xm : 1 / 0, ...Fm.map((mm => mm.fps))), Hm) - Am) return !1
+     function jx() {
+       return vx.d.isHeld() || Yx.c.isHeld()
+     }
+     let qx = null,
+       zx = 0;
+ 
+     function Lx() {
+       if (null === qx || zx !== tx()) {
+         var mm;
+         zx = tx();
+         const Qm = Number(null !== (mm = new URLSearchParams(window.location.search).get(Px)) && void 0 !== mm ? mm : ""),
+           am = Zx();
+         if (Qm > 0 && Qm <= 1) qx = (0, Ym.z)(am, am[0] / Qm);
+         else if (Ax()) qx = Math.min("coarse" === (null === (xm = Wx()) || void 0 === xm ? void 0 : xm.sharpness) ? Xx : ax, am.length - 1);
+         else {
+           const mm = Ux(),
+ ... (4 more added lines; see GitHub link above)
```

#### 62. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L523` → after: `L847-L848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L847-L848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L847-L848) · [Before (L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/292.js#L523)

```diff
-       return Rm = mm, !0
+       var xm;
+       return qx
```

#### 63. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L526-L527` → after: `L851-L861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L851-L861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L851-L861) · [Before (L526-L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/292.js#L526-L527)

```diff
-     function jm(mm) {
-       return mm.costAware
+     function Cx(mm, xm) {
+       return (0, Ym.z)(mm, (0, Ym.B)(xm))
+     }
+ 
+     function Rx(mm, xm) {
+       var Qm;
+       const am = xm.indexOf(null !== (Qm = mm.failedUpN) && void 0 !== Qm ? Qm : -1);
+       return am >= 0 && px(mm.failedUpAt) ? {
+         step: am,
+         untilMs: performance.now() + cm.b.stepUp.failWaitsMs[0]
+       } : null
```

#### 64. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L531` → after: `L870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L870) · [Before (L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/292.js#L531)

```diff
-       return 0 === Lm && Fm.length > 0 && Fm.every(jm)
+       for (const mm of aQ) mm()
```

#### 65. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L535-L540` → after: `L874-L911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L874-L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L874-L911) · [Before (L535-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/292.js#L535-L540)

```diff
-       const mm = {
-         draws: 0,
-         costMs: 0,
-         maxMs: 0
-       };
-       return Nm.push(mm), () => (Nm = Nm.filter((Hm => Hm !== mm)), mm)
+       return xQ ? null : (ZQ(), null === Hx ? (null !== lx || null !== (0, Om.peekGpuVendor)() ? Mx() : ix(1)) ? Lx() : null : Mx() ? Hx.currentStep() : null)
+     }
+ 
+     function nQ() {
+       const mm = function(mm) {
+         return Fm() ? em ? (0, ym.l)(mm) : (0, Ym.B)(mm) : null
+       }(tx());
+       if (null !== mm) return mm === gQ() ? null : mm;
+       const xm = OQ();
+       if (null === xm) return null;
+       const Qm = Zx(),
+         am = Qm[Math.min(xm, Qm.length - 1)];
+       return am === gQ() ? null : am
+     }
+ 
+     function gQ() {
+ ... (22 more added lines; see GitHub link above)
```

#### 66. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L544-L545` → after: `L915-L916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L915-L916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L915-L916) · [Before (L544-L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/292.js#L544-L545)

```diff
-       return lm.push(mm), () => {
-         lm = lm.filter((Hm => Hm !== mm))
+       return aQ.add(mm), () => {
+         aQ.delete(mm)
```

#### 67. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L550-L558` → after: `L953-L1132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L953-L1132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L953-L1132) · [Before (L550-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/292.js#L550-L558)

```diff
-       Zm() && (Im.push(mm), Im.length > Bm && Im.shift());
-       for (const dm of Nm) dm.draws++, dm.costMs += mm, dm.maxMs = Math.max(dm.maxMs, mm);
-       if (0 === lm.length) return;
-       const Hm = lm;
-       lm = [];
-       for (const dm of Hm) try {
-         dm()
-       } catch (Um) {
-         console.warn("[bloxd-previews] an after-draw callback threw", Um)
+       VQ && rQ(mm)
+     }
+ 
+     function AQ(mm) {
+       var xm;
+       const Qm = null !== (xm = Ux()) && void 0 !== xm ? xm : {
+           gpu: QQ
+         },
+         am = Zx();
+       FQ = tx();
+       const Xm = Lx(),
+         nm = Ax();
+       bQ = !nm && am[0] === (0, Ym.r)(FQ)[0] && null === (0, Km.f)(), VQ = !nm && !(0, Vm.h)();
+       const gm = function(mm, xm, Qm) {
+           const am = mm.length - 1;
+           if (!(0, Om.isMobile)()) return (0, bm.j)() ? am : Math.max(Qm, (0, Ym.k)(mm, xm));
+ ... (164 more added lines; see GitHub link above)
```

#### 68. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L561-L585` → after: `L1135-L1137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R1135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L1135-L1137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L1135-L1137) · [Before (L561-L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/292.js#L561-L585)

```diff
-   },
-   42378: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       d: () => xm
-     });
-     const dm = {
-       wait: function(mm) {
-         return new Promise((Hm => {
-           setTimeout(Hm, mm)
-         }))
-       },
-       stallMs: 2e4
-     };
-     class xm {
-       constructor(mm) {
-         let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
- ... (9 more removed lines; see GitHub link above)
+     const kQ = new class {
+       constructor(mm, xm) {
+         this.send = mm, this.read = xm, this.last = null
```

#### 69. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L587-L588` → after: `L1139-L1142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R1139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L1139-L1142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L1139-L1142) · [Before (L587-L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/292.js#L587-L588)

```diff
-       cancel() {
-         null !== this.fetchAbort && (this.fetchAbort.abort(), this.fetchAbort = null, this.fetched = null)
+       start() {
+         this.guarded((() => {
+           this.last = this.read()
+         }))
```

#### 70. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L590-L591` → after: `L1144-L1145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R1144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L1144-L1145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L1144-L1145) · [Before (L590-L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/292.js#L590-L591)

```diff
-       forgetFailedFetch() {
-         this.fetched = null
+       lastAuto() {
+         return null === this.last ? null : this.last.auto
```

#### 71. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L593-L594` → after: `L1147-L1165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R1147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L1147-L1165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L1147-L1165) · [Before (L593-L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/292.js#L593-L594)

```diff
-       get href() {
-         return this.url.href
+       note(mm, xm) {
+         let Qm = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+         const am = this.last;
+         null !== am && this.guarded((() => {
+           const Xm = this.read();
+           if (Qm || Xm.n !== am.n || Xm.target !== am.target) {
+             const Qm = "target" === mm && Xm.pixelScale !== am.pixelScale ? "chosen" : mm;
+             this.send({
+               fromN: am.n,
+               toN: Xm.n,
+               fromTarget: am.target,
+               toTarget: Xm.target,
+               pixelScale: Xm.pixelScale,
+               why: Qm,
+               ...xm
+             })
+ ... (3 more added lines; see GitHub link above)
```

#### 72. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L596-L604` → after: `L1167-L1171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R1167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L1167-L1171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L1167-L1171) · [Before (L596-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/292.js#L596-L604)

```diff
-       start() {
-         return new Worker(this.scriptUrl, this.options)
-       }
-       async fetchWithRetries(mm) {
-         for (let Hm = 0;; Hm++) {
-           const Um = new URL(this.url);
-           if (Hm > 0 && Um.searchParams.set("cache-bust", `${Date.now()}-${Hm}`), await this.fetchWhole(Um, mm)) return this.scriptUrl = Um, !0;
-           if (Hm >= 3 || mm.aborted) return !1;
-           if (await this.timing.wait(500 * 2 ** Hm), mm.aborted) return !1
+       guarded(mm) {
+         try {
+           mm()
+         } catch (xm) {
+           console.warn("[bloxd-wasm-client] the CORE-pixelNChange line failed", xm)
```

#### 73. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L607-L629` → after: `L1174-L1188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R1174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L1174-L1188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L1174-L1188) · [Before (L607-L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/292.js#L607-L629)

```diff
-       async fetchWhole(mm, Hm) {
-         const Um = new AbortController;
-         let dm;
-         const xm = () => {
-             clearTimeout(dm), dm = setTimeout((() => {
-               Um.abort()
-             }), this.timing.stallMs)
-           },
-           Am = () => {
-             Um.abort()
-           };
-         Hm.addEventListener("abort", Am, {
-           once: !0
-         }), xm();
-         try {
-           var Dm;
- ... (7 more removed lines; see GitHub link above)
+     }((function(mm) {
+       try {
+         if (!xx.take(mm.why)) return;
+         const xm = function(mm) {
+             var xm;
+             return {
+               ...mm,
+               dpr: (0, Ym.j)(),
+               displayScale: null !== (xm = (0, Wm.d)()) && void 0 !== xm ? xm : null,
+               fullscreen: mx(),
+               iframe: (0, jm.h)(),
+               pageMs: performance.now()
+             }
+           }(mm),
+           am = function(mm) {
```

#### 74. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L631-L640` → after: `L1190-L1230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R1190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L1190-L1230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L1190-L1230) · [Before (L631-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/292.js#L631-L640)

```diff
-               done: mm
-             } = await dm.read();
-             if (mm) return !0;
-             xm()
-           }
-         } catch {
-           return !1
-         } finally {
-           clearTimeout(dm), Hm.removeEventListener("abort", Am)
-         }
+               fromN: xm,
+               toN: Qm,
+               why: am,
+               fullscreen: Xm,
+               iframe: Om
+             } = mm;
+             return [`pixel n ${Cm(xm)} to ${Cm(Qm)}`, am, Rm(mm), Hm(mm), "fullscreen " + (Xm ? "yes" : "no"), "iframe " + (Om ? "yes" : "no")].join(", ")
+           }(xm),
+           Xm = function(mm) {
+             return {
+               why: mm.why,
+               fps: null === mm.fps ? "unread" : "read",
+               displayScale: null === mm.displayScale ? "none" : "measured",
+               fullscreen: String(mm.fullscreen),
+               iframe: String(mm.iframe)
+             }
+ ... (25 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/293.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/293.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663)

#### 1. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L4-L6` → after: `L4-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L4-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/293.js#L4-L31) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/293.js#L4-L6)

```diff
-   42991: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       b: () => Am
+   39771: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       MAX_BLOCK_ID: () => am,
+       armourReductionOf: () => im,
+       clipSizeOf: () => Mm,
+       creativeAltNames: () => yx,
+       creativeCategoryOf: () => Xx,
+       creativeItemCategories: () => Ym,
+       creativeItemCategoryIcons: () => cm,
+       creativeItemIds: () => xx,
+       dashImpulseOf: () => Wm,
+       descriptionOf: () => Bm,
+       displayNameOf: () => Em,
+       dropsNothing: () => zm,
+       enchantmentPerksOf: () => Hm,
+       gunTypeOf: () => qm,
+ ... (12 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L8-L9` → after: `L33-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L33-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/293.js#L33-L62) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/293.js#L8-L9)

```diff
-     var dm = Um(50),
-       xm = Um(6308);
+     const am = 13186,
+       Xm = "''WL&M3GT%cM)MK$YE1aM2'I+F+O_*c^*=%'%%%%%%%K>F>%%)K=H=%%[*W5_5['[R$ZW$S%[X&NH&L5C$W$5,KS&%]]&I%^Z&NM&b7TK$Y6G,Y>%M%M7P6$WD%Vc$LZ$OY$%+Q[&;S$/G$N&W%F$W%F$S$N&G'.F$c%`'1+%)41(1(+49$(2=b$/`N,RN,K/CO-%%%HK1Q0EC$O(''P`&O$%-%%^R2-*)&%;NV/ZT%IT%3XM$%%%%%_U$%b73.%%`-T-%%%%%%L … [truncated]
+       Om = "O]<%%%%%UF%%%%%'%%%%3%%%%'%%%%'%%%%HH%+-+-D$+-+-D$+-+-D$+-+-%%'%&T$55W/+++++++++5MV$%%%%ZL$)&[$&3Z$&[$>.'/'>3?.Z1'%4'$_a<bP=]2:9/@%'%+OX$VH$%IO$1+-%'%%(B%%%%M$1+-%'%%(B%%%%M$1+-%'%%(B%%%%M$1+-%'%%(B%%%%C$%'%&)%'%&)%'%&+%+-%%%%%%%'%&+%+-%%%%%%%'%&+%+-%%%%%%%'%&+%+-%%%% … [truncated]
+       nm = "S-$SW$$R&$bN2$GY'$/$/$/$/$/$/$/$/$/$/$/$/$/$/$/$`b&$MU$$]D9$+$QQ7$)$'$)$4$)$X*$I6$-$%$%$JE:$`E:$%%%$]5$b7$ZI=$%$%$%$%$%$%$%$%$%$)$N+$EG&$ZT%$IT%$3$XM$$%$%$%$%$%$Z1$Y[$$Wa9$'$'$'$-&+&%&)&4&1&(&1*(*+&4&9&$&(&2&=&E$&'&%&%&%&1%_%$IY%$'%'$/%VN?$%$D.$$$Uc&$S$$S$$S$$S$$S$$S$ … [truncated]
+       gm = "Crafting Table|Cauldron|Sign|One-Way Glass|Green One-Way Glass|White One-Way Glass|Light Gray One-Way Glass|Gray One-Way Glass|Black One-Way Glass|Brown One-Way Glass|Red One-Way Glass|Orange One-Way Glass|Yellow One-Way Glass|Lime One-Way Glass|Cyan One-Way Glass|Lig … [truncated]
+       Ym = ["building", "colours", "nature", "decoration", "utility", "tools", "combat", "food", "mobs", "materials", "worldTools"],
+       cm = {
+         building: "Stone Bricks",
+         colours: "Magenta Wool",
+         nature: "Grass Block",
+         decoration: "Lantern",
+         utility: "Workbench",
+         tools: "Iron Pickaxe",
+         combat: "Iron Sword",
+         food: "Apple",
+         mobs: "Pig Spawn Orb",
+ ... (14 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L12-L26` → after: `L65-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L65-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/293.js#L65-L71) · [Before (L12-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/293.js#L12-L26)

```diff
-       const Am = (0, dm.useRef)(null),
-         {
-           width: Dm,
-           height: Bm
-         } = (0, xm.e)(mm);
-       (0, dm.useEffect)((() => {
-         const Um = Hm(mm.current);
-         return Am.current = Um, () => {
-           Um.close(), Am.current = null
-         }
-       }), [mm, Hm]), (0, dm.useEffect)((() => {
-         Dm <= 0 || Bm <= 0 || Am.current.resize(Dm, Bm)
-       }), [Dm, Bm]), (0, dm.useEffect)((() => {
-         Am.current.show(Um)
-       }), [Um])
+       const am = Fm(mm);
+       let Xm = null,
+         Om = [];
+       return mm => {
+         const nm = am(mm);
+         if (0 !== nm) return null === Xm && (Xm = xm.split(ym.v), Om = new Array(Xm.length)), Om[nm - 1] ??= Qm(Xm[nm - 1])
+       }
```

#### 4. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L38-L46` → after: `L74-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L74-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/293.js#L74-L79) · [Before (L38-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/293.js#L38-L46)

```diff
-     function Am(mm, Hm) {
-       let [Um, dm, xm] = mm;
-       return [0, .5, 1].map((mm => ({
-         timeFraction: mm,
-         rotation: {
-           ud: "catmull-rom-spline",
-           point: [Um, dm, xm + (.5 === mm ? Hm : 0)]
-         }
-       })))
+     function Vm(mm) {
+       return mm
+     }
+ 
+     function Dm(mm) {
+       return mm === ym.d ? null : (0, ym.F)(mm)
```

#### 5. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L50-L79` → after: `L88-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L88-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/293.js#L88-L90) · [Before (L50-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/293.js#L50-L79)

```diff
-       return {
-         Cd: 3200,
-         loop: !0,
-         od: {
-           Root: {
-             timeline: [0, .5, 1].map((mm => ({
-               timeFraction: mm,
-               position: {
-                 ud: "catmull-rom-spline",
-                 point: [0, .5 === mm ? .18 : 0, 0]
-               }
-             })))
-           },
-           HeadMesh: {
-             timeline: [0, .25, .75, 1].map((mm => ({
-               timeFraction: mm,
- ... (14 more removed lines; see GitHub link above)
+       Am !== (0, Km.j)() && (Am = (0, Km.j)(), tm.clear(), Jm.clear());
+       let am = mm.get(xm);
+       return void 0 === am && (am = Qm(), void 0 !== am && mm.set(xm, am)), am
```

#### 6. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L81-L94` → after: `L92-L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L92-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/293.js#L92-L105) · [Before (L81-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/293.js#L81-L94)

```diff
-     const Bm = Dm([0, 0, 0], [0, 0, 0], .07),
-       Pm = (0, xm.c)((0, dm.d)(Bm), "mobIdle"),
-       Lm = Dm([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
-       Fm = Dm([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
-       hm = (0, xm.c)((0, dm.d)(Lm), "gunReady"),
-       bm = (0, xm.c)((0, dm.d)(Fm), "gunAimed")
-   },
-   40132: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       e: () => Am,
-       h: () => Lm
-     });
-     var dm = Um(2061),
-       xm = Um(3784);
+     const km = bm("_$E`/###Y$#b'#%$=%/#I'%##7%))+%[%(#%9##%)(#%9(#%?(I$%'('%%('%%('%%('%#(%%%('%%('%%('%#(%%%('%#('%%('%%('%%('%%('%#(%%#(%%#(%%%('%#(%%%(#%I%##%%)M&%A)A%A)b&%b&(Q.%)(#%)(W%%#(1%#(-%#(#%#(Q$%#(G(%/(#%1('%I%$O&%+$+&3(-$%%+$+&3(-$%%+$+&3(-$%%+$+&3(-$?&#%#$3(-$+&#%#$ … [truncated]
+       om = bm("J,##O$##$#%/$#%/$#%/$-%9$1%#$)%A$#%b&$1%-$[+%S%$%%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%9$M2#+%-$#%/$#%/$#%/$#%%$-&/$-%+$9%3$-%E$$b%%I%$A%#$%%=$b(&-$-&#%/$#%/$#%/$#%%$-&)%'$-%#$7%M'$E+%#$%%#$?%K)$5%#$-&#%%$#%+$#%/$#%/$#%/$#%%$-&Q$%#$-& … [truncated]
+       Sm = bm(".KM0#%#%#%#%#%#%#%#%%%#%#%#%%%#%#%#", "30|20|16|1|2|5|7|12|8|100|21|24|22|75", Number),
+       Tm = bm("&Da/#####%####################$#%#,#%#####,%&#)#,#.#%#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1$HD$'#*#/#,#&$8'#*#/#,#&$8'#*#/#,#&$8'#*#/#,#&$1'#*# … [truncated]
+       rm = bm("$Vb0#######%#$J&($<($<($<($A($7($7($7(", "18|20|22|25|28", Number),
+       dm = bm(">KM0#%#)$)%9$", "none|sniper", Vm),
+       sm = bm("*KM0#%#%#%#%$%#)&%(%%%$%%)$)'%&", "semi_automatic|submachine|rifle|pistol|shotgun", Vm),
+       Gm = Fm("]%aF0#c&M.$4E2$44$44$44$49$4/$4/$4/$"),
+       fm = Fm("$a&#$9$Z$K?$&;$$[($(c($6Y&$$)$$$$&G%$*$$$*$(V*$Z$V$$$#$$#$&+$$#$$%$$$$$$$$$$&$$$#$$($,E0$$T&$&V$$D$`-$(%$6*$$%$T$M$$$L%$6;$$$$$2$$W:$*D^%$$N%$BB$BB$BB$BB$BB$BB$BB$BB$BB$BB$BB$2O'$2*$2*$2*$2*$2*$2*$2*$2*$2*$:*$0=$&^$$$N$$(Q$$$]$$.#$&6$$K%$:.$*I$$*&$*S+$V$,$H&&$.G)$" … [truncated]
+       hm = bm("$X`/#######%#$ZD$$#%#&#'%(#$#%#&#'%(#$#%#&#'%(#$#%#&#'%(#$#%#&#'%(#$#%#&#'%($]$(.1($'(.1($'(.1($'(.1($2(.+($((.+($((.+($((.+($C&($@$", "1|2|3|4|5", (mm => "" === mm ? null : Number(mm))),
+       Um = bm("$F(#$%$$&#$)%$)%$0$$,$$%$$&$$6$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$@$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$'$$I$%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$.#$'&$'&$'&$'&$'&$'&$'&$'&$'&$'&$' … [truncated]
+       Nm = bm(",E`/####$/#+#+###+#4####1+##S(+$$#2A#$H%#$%0$%0$%0$%0$%0$%0$%0$%0$%0$U.0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0:C/(:.($Y$$#&#'#(#*++#0$%0&&(&$($$$#&#'#(#*++#0$%0&&(&$($$$#&#'#(#*++#0$%0&&(&$($$$#&#'#(#*++#0$%0&&(&$(?+$#(#0$%0&&(&#(,#+$#(#0$%0&&(&#(,#+$#(#0$%0 … [truncated]
+       wm = bm(",$#0#$-#-$&#%2#%(#$$$$'%B$##%b$&)$$#$#%A&$&#)%,$%#$#%$&%###%:#$$$$##$%)$%%#)$1).)$$#)$))%$#)$%$$&)B%&#)#&$%&$%&$%&$%&$%&$%&$%&$%&$%&$%&$%&$%&$%&$%&$%&$%$$'$&#$$%%$/)$))$))$))$))$))$))$))$))$))$))$))$))$))$))$))&)$#)$%%#$,#%2%%($$$*$$#%#$#)$1)$1)$1)$1)$1)$1)$))$))$) … [truncated]
+       Im = bm("$b&#$R)#$)%$)%$)%$)%$1%$)%$)%$)%$)%$)%$)%$)%$)%$)%$_7%$'%$'%$'%$'%$'%$'%$-%$'%$'%$'%$'%$'%$'%$'%$a$#$T%%$)%$)%$)%$)%$1%$)%$)%$)%$)%$)%$)%$)%$)%$)%$>#B#'$V$&4%'$%'6%'$)#$b%#$%)$G$%$'%$'%$'%$'%$'%$'%$-%$'%$'%$'%$'%$'%$'%$'%$'%$'%$'%$'%$'%$'%$'%$-%$'%$'%$'%$'%$'%$'%$' … [truncated]
```

#### 7. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L97-L101` → after: `L108-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L108-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/293.js#L108-L112) · [Before (L97-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/293.js#L97-L101)

```diff
-       var Hm;
-       return {
-         ...xm.c.store,
-         yaw: xm.c.store.yaw + (null !== (Hm = dm.c[mm].previewYaw) && void 0 !== Hm ? Hm : 0)
-       }
+       const xm = um(mm);
+       return null !== xm ? xm : Zm(tm, mm, (() => {
+         const xm = (0, Km.f)(mm);
+         return void 0 === xm ? void 0 : (0, ym.J)(xm)
+       }))
```

#### 8. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L104-L126` → after: `L115-L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L115-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/293.js#L115-L117) · [Before (L104-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/293.js#L104-L126)

```diff
-     function Dm(mm, Hm) {
-       mm instanceof Promise ? mm.then(Hm).catch((mm => {
-         console.error("Couldn't open the preview", mm)
-       })) : Hm(mm)
-     }
-     class Bm {
-       constructor(mm) {
-         this.opened = null, this.view = null, this.size = null, this.closed = !1, Dm(mm, (mm => {
-           this.closed ? mm.close() : (this.opened = mm, null !== this.size && mm.resize(this.size.width, this.size.height), null !== this.view && mm.show(this.view))
-         }))
-       }
-       show(mm) {
-         var Hm;
-         this.view = mm, null === (Hm = this.opened) || void 0 === Hm || Hm.show(mm)
-       }
-       resize(mm, Hm) {
- ... (7 more removed lines; see GitHub link above)
+     function Bm(mm) {
+       const xm = Pm(mm);
+       return null !== xm ? xm : Zm(Jm, mm, (() => {
```

#### 9. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L128-L129` → after: `L119-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L119-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/293.js#L119-L136) · [Before (L128-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/293.js#L128-L129)

```diff
-         this.closed = !0, null === (mm = this.opened) || void 0 === mm || mm.close(), this.opened = null
-       }
+         return null !== (xm = (0, ym.G)(Em(mm))) && void 0 !== xm ? xm : void 0
+       }))
+     }
+ 
+     function pm(mm) {
+       return km(mm)
+     }
+ 
+     function lm(mm) {
+       return om(mm)
+     }
+ 
+     function Mm(mm) {
+       return Sm(mm)
+     }
+ 
+ ... (2 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L131-L138` → after: `L138-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L138-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/293.js#L138-L196) · [Before (L131-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/293.js#L131-L138)

```diff
-     class Pm {
-       constructor(mm) {
-         this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.sceneShown = !1, this.closed = !1, this.ready = Promise.resolve(mm).then((mm => mm.ready)), Dm(mm, (mm => {
-           if (this.closed) mm.close();
-           else {
-             this.opened = mm, null !== this.size && mm.resize(...this.size);
-             for (const [Hm, Um] of this.cosmetics) mm.setCosmetic(Hm, Um);
-             null !== this.armour && mm.setArmour(this.armour), this.still && mm.setStill(!0), this.sceneShown && mm.showScene(!0), this.parked && mm.setParked(!0)
+ 
+     function Wm(mm) {
+       return rm(mm)
+     }
+ 
+     function jm(mm) {
+       return dm(mm)
+     }
+ 
+     function qm(mm) {
+       return sm(mm)
+     }
+ 
+     function zm(mm) {
+       return 0 !== fm(mm)
+     }
+ ... (43 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L140-L145` → after: `L198-L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L198-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/293.js#L198-L200) · [Before (L140-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/293.js#L140-L145)

```diff
-         }))
-       }
-       get dev() {
-         return this.opened.dev
-       }
-       isReady() {
+           return Qx
+         }();
+       return mm.some((mm => Qm.has(xm[mm]))) ? mm.sort(((mm, am) => {
```

#### 12. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L147-L218` → after: `L202-L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L202-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/293.js#L202-L203) · [Before (L147-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/293.js#L147-L218)

```diff
-         return null !== (mm = null === (Hm = this.opened) || void 0 === Hm ? void 0 : Hm.isReady()) && void 0 !== mm && mm
-       }
-       setCosmetic(mm, Hm) {
-         var Um;
-         this.cosmetics.set(mm, Hm), null === (Um = this.opened) || void 0 === Um || Um.setCosmetic(mm, Hm)
-       }
-       setNametag(mm) {
-         var Hm;
-         null === (Hm = this.opened) || void 0 === Hm || Hm.setNametag(mm)
-       }
-       playEmote(mm) {
-         var Hm;
-         null === (Hm = this.opened) || void 0 === Hm || Hm.playEmote(mm)
-       }
-       setArmour(mm) {
-         var Hm;
- ... (56 more removed lines; see GitHub link above)
+         return (null !== (Xm = Qm.get(xm[mm])) && void 0 !== Xm ? Xm : 0) - (null !== (Om = Qm.get(xm[am])) && void 0 !== Om ? Om : 0)
+       })) : mm
```

#### 13. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L220-L254` → after: `L205-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L205-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/293.js#L205-L207) · [Before (L220-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/293.js#L220-L254)

```diff
-     const Lm = new class {
-       constructor() {
-         this.host = null, this.makeDefault = null
-       }
-       setHost(mm) {
-         this.host = mm
-       }
-       setDefaultHost(mm) {
-         this.makeDefault = mm
-       }
-       hostNow() {
-         return this.current()
-       }
-       current() {
-         if (null === this.host) {
-           if (null === this.makeDefault) throw new Error("no preview host");
- ... (19 more removed lines; see GitHub link above)
+ 
+     function Xx(mm) {
+       return wm(mm)
```

#### 14. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L256-L286` → after: `L209-L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L209-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/293.js#L209-L212) · [Before (L256-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/293.js#L256-L286)

```diff
-   },
-   40125: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       b: () => dm.e,
-       e: () => Am,
-       h: () => dm.h
-     });
-     var dm = Um(40132);
-     class xm {
-       constructor() {
-         this.client = "wasm"
-       }
-       open(mm) {
-         return Um.e(234).then((() => Um(13842))).then((mm => mm.loadWasmPreviews())).then((() => {
-           const Hm = dm.h.hostNow();
-           if (Hm === this) throw new Error("the wasm client's previews set no host");
- ... (15 more removed lines; see GitHub link above)
+ 
+     function Ox(mm, xm) {
+       var Qm;
+       return 0 !== ((null !== (Qm = Im(mm)) && void 0 !== Qm ? Qm : 0) & xm)
```

#### 15. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L290` → after: `L216-L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L216-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/293.js#L216-L252) · [Before (L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/293.js#L290)

```diff
-       return dm.h.openMobLineup(mm)
+       return Ox(mm, ym.b.OnlyInSearch)
+     }
+ 
+     function gx(mm) {
+       return Ox(mm, ym.b.OnlyInCategory)
+     }
+ 
+     function Yx(mm) {
+       return Ox(mm, ym.b.DevOnly)
+     }
+ 
+     function vx(mm) {
+       return !Ox(mm, ym.b.HiddenByDefault) && void 0
+     }
+ 
+     function cx(mm, xm, Qm, am) {
+ ... (21 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/294.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/294.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b)

#### 1. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L4-L38` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/294.js#L4) · [Before (L4-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/294.js#L4-L38)

```diff
-   68754: (mm, Hm, Um) => {
-     Um.r(Hm), Um.d(Hm, {
-       MobPreview: () => hm
-     });
-     var dm = Um(50),
-       xm = Um(1319),
-       Am = Um.n(xm),
-       Dm = Um(42991),
-       Bm = Um(40125),
-       Pm = Um(42969),
-       Lm = Um(1361);
- 
-     function Fm(mm) {
-       return Bm.h.openMob(mm)
-     }
-     const hm = (0, dm.memo)((function(mm) {
- ... (19 more removed lines; see GitHub link above)
+   41972: (mm, xm, Qm) => {
```

#### 2. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L40-L65` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/294.js#L6) · [Before (L40-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/294.js#L40-L65)

```diff
-       b: () => Am
-     });
-     var dm = Um(50),
-       xm = Um(6308);
- 
-     function Am(mm, Hm, Um) {
-       const Am = (0, dm.useRef)(null),
-         {
-           width: Dm,
-           height: Bm
-         } = (0, xm.e)(mm);
-       (0, dm.useEffect)((() => {
-         const Um = Hm(mm.current);
-         return Am.current = Um, () => {
-           Um.close(), Am.current = null
-         }
- ... (10 more removed lines; see GitHub link above)
+       e: () => km,
```

#### 3. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L69-L70` → after: `L10-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L10-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/294.js#L10-L69) · [Before (L69-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/294.js#L69-L70)

```diff
-     var dm = Um(42983),
-       xm = Um(42975);
+     var am = Qm(41957),
+       Xm = Qm(7114),
+       Om = Qm(41980),
+       nm = Qm(7117);
+     const gm = new(Qm(41985).b)(new URL(Qm.p + Qm.u(43), Qm.b), {
+       name: "figurePictureWorker",
+       type: "module"
+     });
+     var Ym = Qm(1123),
+       cm = Qm(89);
+     const Km = 3e4,
+       ym = 1e4;
+     let em = null,
+       Fm = !1,
+       bm = 0;
+     const Vm = new Map;
+ ... (44 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L73-L83` → after: `L72-L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L72-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/294.js#L72-L81) · [Before (L73-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/294.js#L73-L83)

```diff
-       let [Um, dm, xm] = mm;
-       return [0, .5, 1].map((mm => ({
-         timeFraction: mm,
-         rotation: {
-           ud: "catmull-rom-spline",
-           point: [Um, dm, xm + (.5 === mm ? Hm : 0)]
-         }
-       })))
-     }
- 
-     function Dm(mm, Hm, Um) {
+       try {
+         performance.measure(mm, {
+           start: xm,
+           end: performance.now()
+         })
+       } catch {}
+     }
+ 
+     function km(mm) {
+       const xm = Math.min(mm.width, Math.round(mm.height * Xm.c));
```

#### 5. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L85-L93` → after: `L83-L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L83-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/294.js#L83-L153) · [Before (L85-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/294.js#L85-L93)

```diff
-         Cd: 3200,
-         loop: !0,
-         od: {
-           Root: {
-             timeline: [0, .5, 1].map((mm => ({
-               timeFraction: mm,
-               position: {
-                 ud: "catmull-rom-spline",
-                 point: [0, .5 === mm ? .18 : 0, 0]
+         canvas: mm,
+         x: Math.round((mm.width - xm) / 2),
+         width: xm,
+         y: 0,
+         height: mm.height
+       }
+     }
+ 
+     function om(mm, xm, Qm, Xm) {
+       let Om = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : am.c;
+       return new Promise((am => {
+         let gm = !1;
+         const Km = Xm => {
+           Om((() => {
+             if (!xm() || !mm.isConnected) return void am();
+             const Om = km(mm),
+ ... (55 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L95-L120` → after: `L155-L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L155-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/294.js#L155-L219) · [Before (L95-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/294.js#L95-L120)

```diff
-             })))
-           },
-           HeadMesh: {
-             timeline: [0, .25, .75, 1].map((mm => ({
-               timeFraction: mm,
-               rotation: {
-                 ud: "catmull-rom-spline",
-                 point: [0, .25 === mm ? .12 : .75 === mm ? -.12 : 0, 0]
-               }
-             })))
-           },
-           ArmLeftMesh: {
-             timeline: Am(mm, Um)
-           },
-           ArmRightMesh: {
-             timeline: Am(Hm, -Um)
- ... (10 more removed lines; see GitHub link above)
+               const xm = await async function(mm, xm, Qm, am) {
+                 let Xm = null;
+                 if (!Fm) try {
+                   Xm = await tm()
+                 } catch (Km) {
+                   Pm(`did not start (${String(Km)})`)
+                 }
+                 if (null === Xm || Fm) return mm.close(), "failed";
+                 const Om = ++bm,
+                   nm = new Promise((mm => {
+                     Vm.set(Om, mm)
+                   })),
+                   gm = {
+                     type: "picture",
+                     id: Om,
+                     bitmap: mm,
+ ... (49 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L122` → after: `L221-L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L221-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/294.js#L221-L231) · [Before (L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/294.js#L122)

```diff
-   40132: (mm, Hm, Um) => {
+   41980: (mm, xm, Qm) => {
+     function am(mm) {
+       for (let xm = 3; xm < mm.length; xm += 4)
+         if (0 !== mm[xm]) return !0;
+       return !1
+     }
+     Qm.d(xm, {
+       c: () => am
+     })
+   },
+   39837: (mm, xm, Qm) => {
```

#### 8. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L125` → after: `L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/294.js#L234) · [Before (L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/294.js#L125)

```diff
-       h: () => Lm
+       i: () => cm
```

#### 9. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L127-L128` → after: `L236-L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L236-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/294.js#L236-L237) · [Before (L127-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/294.js#L127-L128)

```diff
-     var dm = Um(2061),
-       xm = Um(3784);
+     var am = Qm(2059),
+       Xm = Qm(3804);
```

#### 10. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L134` → after: `L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/294.js#L243) · [Before (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/294.js#L134)

```diff
-         yaw: xm.c.store.yaw + (null !== (Hm = dm.c[mm].previewYaw) && void 0 !== Hm ? Hm : 0)
+         yaw: Xm.c.store.yaw + (null !== (xm = am.d[mm].previewYaw) && void 0 !== xm ? xm : 0)
```

#### 11. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L291` → after: `L400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/294.js#L400) · [Before (L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/294.js#L291)

```diff
-   40125: (mm, Hm, Um) => {
+   39832: (mm, xm, Qm) => {
```

#### 12. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L294-L295` → after: `L403-L404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L403-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/294.js#L403-L404) · [Before (L294-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/294.js#L294-L295)

```diff
-       e: () => Am,
-       h: () => dm.h
+       d: () => Om,
+       f: () => am.i
```

#### 13. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L297` → after: `L406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/294.js#L406) · [Before (L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/294.js#L297)

```diff
-     var dm = Um(40132);
+     var am = Qm(39837);
```

#### 14. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L303-L304` → after: `L412-L413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L412-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/294.js#L412-L413) · [Before (L303-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/294.js#L303-L304)

```diff
-         return Um.e(234).then((() => Um(13842))).then((mm => mm.loadWasmPreviews())).then((() => {
-           const Hm = dm.h.hostNow();
+         return Qm.e(235).then((() => Qm(13729))).then((mm => mm.loadWasmPreviews())).then((() => {
+           const xm = am.i.hostNow();
```

#### 15. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L324-L326` → after: `L433-L642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L433-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/294.js#L433-L642) · [Before (L324-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/294.js#L324-L326)

```diff
-       return dm.h.openMobLineup(mm)
-     }
-     dm.h.setDefaultHost((() => new xm))
+       return am.i.openMobLineup(mm)
+     }
+     am.i.setDefaultHost((() => new Xm))
+   },
+   41957: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       A: () => rm,
+       E: () => Zm,
+       G: () => om,
+       c: () => fm,
+       g: () => tm,
+       i: () => Gm,
+       m: () => Sm,
+       n: () => Am,
+       o: () => km,
+       s: () => Jm,
+ ... (194 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/295.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/295.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617)

#### 1. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L4-L17` → after: `L4-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/295.js#L4-L9) · [Before (L4-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/295.js#L4-L17)

```diff
-   42933: (mm, Hm, Um) => {
-     Um.r(Hm), Um.d(Hm, {
-       default: () => PH
-     });
-     var dm = Um(50),
-       xm = Um(2008);
-     const Am = "newPlayerDeal",
-       Dm = 36e5,
-       Bm = [4, 12, 20, 20, 30];
-     const Pm = 12 * Dm;
- 
-     function Lm(mm) {
-       return mm - Pm
-     }
+   42559: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       b: () => Om
+     });
+     var am = Qm(54),
+       Xm = Qm(6397);
```

#### 2. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L20-L81` → after: `L12-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L12-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/295.js#L12-L16) · [Before (L20-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/295.js#L20-L81)

```diff
-       const dm = Lm(Um);
-       return Hm >= dm && Hm < Um && (null === mm.lastShownAt || mm.lastShownAt < dm)
-     }
- 
-     function hm(mm, Hm) {
-       const {
-         arrival: Um,
-         now: dm,
-         endsAt: xm,
-         playedOnDevice: Am
-       } = Hm;
-       return !(dm >= xm || !Am) && (!(!Fm(mm, dm, xm) && 0 !== mm.shownCount && null !== mm.lastShownAt) || "open" === Um && dm - mm.lastShownAt >= (Pm = mm.shownCount, Bm[Math.min(Math.max(Pm, 1), Bm.length) - 1] * Dm));
-       var Pm
-     }
-     var bm = Um(483),
-       am = Um(1972),
- ... (46 more removed lines; see GitHub link above)
+       const Om = (0, am.useRef)(null),
+         {
+           width: nm,
+           height: gm
+         } = (0, Xm.d)(mm);
```

#### 3. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L83-L258` → after: `L18-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L18-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/295.js#L18-L20) · [Before (L83-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/295.js#L83-L258)

```diff
-         hm && Um(!1)
-       }), [hm, Um]);
-       const bm = null !== Dm && void 0 !== Dm ? Dm : Hm;
-       return (0, ym.j)(bm, Lm), (0, dm.useLayoutEffect)((() => {
-         xm.current = performance.now()
-       }), [xm]), (0, Em.jsxs)("div", {
-         className: "NewPlayerDealPopup",
-         children: [(0, Em.jsx)(em.b, {
-           children: Am("newPlayerDeal:title")
-         }), (0, Em.jsx)("div", {
-           className: "NewPlayerDealPopupSub",
-           children: Am("newPlayerDeal:samePrice")
-         }), (0, Em.jsx)(rm.c, {
-           className: "NewPlayerDealClockBig",
-           endsAt: bm.endsAt,
-           children: (0, Em.jsx)("span", {
- ... (160 more removed lines; see GitHub link above)
+         const Qm = xm(mm.current);
+         return Om.current = Qm, () => {
+           Qm.close(), Om.current = null
```

#### 4. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L260-L395` → after: `L22-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L22-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/295.js#L22-L26) · [Before (L260-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/295.js#L260-L395)

```diff
-       }), [am, Cm]);
-       const nm = null !== (Bm = null === mm || void 0 === mm ? void 0 : mm.endsAt) && void 0 !== Bm ? Bm : null;
-       (0, dm.useEffect)((() => {
-         if (!am || null === nm) return;
-         const mm = Lm(nm) - Date.now();
-         if (mm <= 0 || mm > sm.b) return;
-         const Hm = setTimeout((() => {
-           Cm(!1)
-         }), mm);
-         return () => {
-           clearTimeout(Hm)
-         }
-       }), [am, nm, Cm]);
-       const om = null !== mm && null !== Am && null === Dm;
-       (0, dm.useEffect)((() => {
-         if (null === Mm || !om || jm.current >= Mm.seq) return;
- ... (120 more removed lines; see GitHub link above)
+       }), [mm, xm]), (0, am.useEffect)((() => {
+         nm <= 0 || gm <= 0 || Om.current.resize(nm, gm)
+       }), [nm, gm]), (0, am.useEffect)((() => {
+         Om.current.show(Qm)
+       }), [Qm])
```

#### 5. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L398-L552` → after: `L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/295.js#L29) · [Before (L398-L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/295.js#L398-L552)

```diff
-   40190: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       c: () => Rm,
-       d: () => Im
-     });
-     Um(40192);
-     var dm = Um(50),
-       xm = Um(1319),
-       Am = Um.n(xm),
-       Dm = Um(1471),
-       Bm = Um(1544),
-       Pm = Um(1946),
-       Lm = Um(5346),
-       Fm = Um(1844),
-       hm = Um(4911),
-       bm = Um(5708),
- ... (139 more removed lines; see GitHub link above)
+   42546: (mm, xm, Qm) => {
```

#### 6. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L555-L578` → after: `L32-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L32-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/295.js#L32-L36) · [Before (L555-L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/295.js#L555-L578)

```diff
-       h: () => Zm,
-       j: () => Xm
-     });
-     Um(40192);
-     var dm = Um(5421),
-       xm = Um(1972),
-       Am = Um(5409),
-       Dm = Um(5475),
-       Bm = Um(5552),
-       Pm = Um(5537),
-       Lm = Um(5447),
-       Fm = Um(1471),
-       hm = Um(1814),
-       bm = Um(1376),
-       am = Um(1946),
-       km = Um(1844),
- ... (8 more removed lines; see GitHub link above)
+       f: () => ym,
+       h: () => Ym
+     });
+     var am = Qm(42556),
+       Xm = Qm(42552);
```

#### 7. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L581-L586` → after: `L39-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L39-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/295.js#L39-L102) · [Before (L581-L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/295.js#L581-L586)

```diff
-       return (null === mm || !(0, Nm.l)(mm)) && ((0, xm.reportAnalyticsClick)({
-         id: "store.purchase_done",
-         value: `self:${Hm.pack.packageId}`
-       }), null !== mm && (0, Nm.r)(mm), (0, Im.r)() || tm(Hm.pack.gems), !0)
-     }
-     const qm = "newPlayerDeal";
+       let [Qm, am, Xm] = mm;
+       return [0, .5, 1].map((mm => ({
+         timeFraction: mm,
+         rotation: {
+           Bm: "catmull-rom-spline",
+           point: [Qm, am, Xm + (.5 === mm ? xm : 0)]
+         }
+       })))
+     }
+ 
+     function nm(mm, xm, Qm) {
+       return {
+         Um: 3200,
+         loop: !0,
+         wm: {
+           Root: {
+ ... (48 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L589-L598` → after: `L105-L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L105-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/295.js#L105-L286) · [Before (L589-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/295.js#L589-L598)

```diff
-       const Um = mm.packs[Hm];
-       return void 0 === Um ? null : {
-         pkg: Um.package,
-         hostInput: (0, Pm.b)(qm, null)
-       }
-     }
- 
-     function Xm(mm, Hm) {
-       const Um = null === (0, sm.k)() && !Hm;
-       (0, Pm.i)(Um ? cm(mm, 0) : null), (0, Pm.i)(Um ? cm(mm, 1) : null)
+       mm instanceof Promise ? mm.then(xm).catch((mm => {
+         console.error("Couldn't open the preview", mm)
+       })) : xm(mm)
+     }
+     class gm {
+       constructor(mm) {
+         this.opened = null, this.view = null, this.size = null, this.closed = !1, nm(mm, (mm => {
+           this.closed ? mm.close() : (this.opened = mm, null !== this.size && mm.resize(this.size.width, this.size.height), null !== this.view && mm.show(this.view))
+         }))
+       }
+       show(mm) {
+         var xm;
+         this.view = mm, null === (xm = this.opened) || void 0 === xm || xm.show(mm)
+       }
+       resize(mm, xm) {
+         var Qm;
+ ... (166 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L602-L608` → after: `L290-L347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L290-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/295.js#L290-L347) · [Before (L602-L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/295.js#L602-L608)

```diff
-       hm.NotificationProvider.showCustomPopup({
-         body: Hm => (0, Mm.jsx)(jm, {
-           gems: mm,
-           close: Hm
-         }),
-         middleScreenPopupClassName: "NewPlayerDealAddedPopup",
-         disableExitButton: !0
+       return am.i.openMobLineup(mm)
+     }
+     am.i.setDefaultHost((() => new Xm))
+   },
+   68530: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       FrontlineMvpLineup: () => Km
+     });
+     var am = Qm(54),
+       Xm = Qm(1349),
+       Om = Qm.n(Xm),
+       nm = Qm(39832),
+       gm = Qm(42546),
+       Ym = Qm(42559),
+       cm = Qm(1375);
+     const Km = (0, am.memo)((function(mm) {
+ ... (42 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L610-L699` → after: `L349-L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L349-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/295.js#L349-L350) · [Before (L610-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/295.js#L610-L699)

```diff
-     }
- 
-     function jm(mm) {
-       let {
-         gems: Hm,
-         close: Um
-       } = mm;
-       const {
-         t: dm
-       } = (0, Fm.I)();
-       return (0, Mm.jsxs)("div", {
-         className: "NewPlayerDealAdded",
-         children: [(0, Mm.jsxs)("div", {
-           className: "NewPlayerDealAddedHead",
-           children: [(0, Mm.jsx)(km.d, {
-             name: "circle-check"
- ... (74 more removed lines; see GitHub link above)
+     }))
+   }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/296.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/296.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486)

#### 1. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L4` → after: `L4-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L4-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/296.js#L4-L38) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/296.js#L4)

```diff
-   40201: (mm, Hm, Um) => {
+   68536: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       MobPreview: () => ym
+     });
+     var am = Qm(54),
+       Xm = Qm(1349),
+       Om = Qm.n(Xm),
+       nm = Qm(42559),
+       gm = Qm(39832),
+       Ym = Qm(42546),
+       cm = Qm(1375);
+ 
+     function Km(mm) {
+       return gm.f.openMob(mm)
+     }
+     const ym = (0, am.memo)((function(mm) {
+ ... (19 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L8` → after: `L42-L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L42-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/296.js#L42-L326) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/296.js#L8)

```diff
-     const dm = 10
+     var am = Qm(54),
+       Xm = Qm(6397);
+ 
+     function Om(mm, xm, Qm) {
+       const Om = (0, am.useRef)(null),
+         {
+           width: nm,
+           height: gm
+         } = (0, Xm.d)(mm);
+       (0, am.useEffect)((() => {
+         const Qm = xm(mm.current);
+         return Om.current = Qm, () => {
+           Qm.close(), Om.current = null
+         }
+       }), [mm, xm]), (0, am.useEffect)((() => {
+         nm <= 0 || gm <= 0 || Om.current.resize(nm, gm)
+ ... (269 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/297.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/297.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3)

#### 1. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/297.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/297.js#L2)

```diff
- export const ids = [296, 297, 320];
+ export const ids = [297];
```

#### 2. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L4-L8` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/297.js#L4-L6) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/297.js#L4-L8)

```diff
-   42849: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       b: () => lm,
-       e: () => am,
-       h: () => Rm
+   42510: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       default: () => Yx
```

#### 3. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L10-L18` → after: `L8-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L8-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/297.js#L8-L64) · [Before (L10-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/297.js#L10-L18)

```diff
-     var dm = Um(1319),
-       xm = Um.n(dm),
-       Am = Um(5127),
-       Dm = Um(42873),
-       Bm = Um(42894),
-       Pm = Um(1471),
-       Lm = Um(42858),
-       Fm = Um(42888),
-       hm = Um(1361);
+     var am = Qm(54),
+       Xm = Qm(2014);
+     const Om = "newPlayerDeal",
+       nm = 36e5,
+       gm = [4, 12, 20, 20, 30];
+     const Ym = 12 * nm;
+ 
+     function cm(mm) {
+       return mm - Ym
+     }
+ 
+     function Km(mm, xm, Qm) {
+       const am = cm(Qm);
+       return xm >= am && xm < Qm && (null === mm.lastShownAt || mm.lastShownAt < am)
+     }
+ 
+ ... (41 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L22-L46` → after: `L68-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L68-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/297.js#L68-L70) · [Before (L22-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/297.js#L22-L46)

```diff
-         achievementKey: Hm,
-         unlockedAt: Um
-       } = mm;
-       const {
-         t: dm,
-         selectedLanguage: xm
-       } = (0, Pm.I)(), Bm = (0, Am.m)(Hm), bm = Dm.i.getDefinition(Hm);
-       if (!Bm || !bm) return null;
-       const am = null === Um ? bm.title : `${bm.title}\n${dm("achievements:unlockedOn",{date:(0,Fm.d)(xm.code,Um)})}`;
-       return (0, hm.jsx)("span", {
-         className: "UnlockedAchievementIcon",
-         title: am,
-         children: (0, hm.jsx)(Lm.d, {
-           scope: Bm.scope,
-           id: Bm.name,
-           locked: !1
- ... (9 more removed lines; see GitHub link above)
+         shownView: xm,
+         close: Qm,
+         shownAt: Xm
```

#### 5. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L50-L59` → after: `L74-L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L74-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/297.js#L74-L248) · [Before (L50-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/297.js#L50-L59)

```diff
-       } = (0, Pm.I)(), Am = null === Um.achKey ? null : Dm.i.getDefinition(Um.achKey);
-       if (null !== Um.achKey && !Am) return null;
-       const Bm = null !== Um.achKey ? (0, hm.jsx)(bm, {
-         achievementKey: Um.achKey,
-         unlockedAt: Um.achUnlockedAt
-       }) : (0, hm.jsx)("span", {
-         className: "UnlockedAchievementIcon",
-         title: xm("achievements:secretTitle"),
-         children: (0, hm.jsx)(km, {
-           scope: Um.achScope
+       } = (0, Nm.A)(), nm = (0, hm.Q)(), {
+         purchaseUnderWay: gm,
+         notice: Ym,
+         needsLogin: cm,
+         buyPack: Km
+       } = (0, Mm.f)("popup", (() => {
+         Qm(!1)
+       })), ym = null === nm;
+       (0, am.useEffect)((() => {
+         ym && Qm(!1)
+       }), [ym, Qm]);
+       const em = null !== nm && void 0 !== nm ? nm : xm;
+       return (0, Mm.j)(em, cm), (0, am.useLayoutEffect)((() => {
+         Xm.current = performance.now()
+       }), [Xm]), (0, im.jsxs)("div", {
+         className: "NewPlayerDealPopup",
+ ... (159 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L61-L66` → after: `L250-L420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L250-L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/297.js#L250-L420) · [Before (L61-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/297.js#L61-L66)

```diff
-       });
-       return dm ? (0, hm.jsx)("button", {
-         type: "button",
-         className: "RecentAchievementButton",
-         "aria-label": null !== (Hm = null === Am || void 0 === Am ? void 0 : Am.title) && void 0 !== Hm ? Hm : xm("achievements:secretTitle"),
-         onClick: dm,
+       }), []);
+       (0, am.useEffect)((() => {
+         if (!Fm) return void Zm(null);
+         Gm(!0);
+         const mm = () => {
+           "visible" === document.visibilityState && Gm(!0)
+         };
+         return document.addEventListener("visibilitychange", mm), () => {
+           document.removeEventListener("visibilitychange", mm)
+         }
+       }), [Fm, Gm]);
+       const fm = null !== (gm = null === mm || void 0 === mm ? void 0 : mm.endsAt) && void 0 !== gm ? gm : null;
+       (0, am.useEffect)((() => {
+         if (!Fm || null === fm) return;
+         const mm = cm(fm) - Date.now();
+         if (mm <= 0 || mm > tm.c) return;
+ ... (155 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L68` → after: `L422-L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L422-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/297.js#L422-L432) · [Before (L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/297.js#L68)

```diff
-       }) : Bm
+       } = mm;
+       return (0, bm.jsxs)(gm.e, {
+         level: 2,
+         as: "span",
+         className: Om()("NewPlayerDealClock", Qm),
+         children: [(0, bm.jsx)(Km.d, {
+           name: "hourglass"
+         }), (0, bm.jsx)(cm.h, {
+           toTime: xm
+         }), am]
+       })
```

#### 8. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L73-L159` → after: `L437-L442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L437-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/297.js#L437-L442) · [Before (L73-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/297.js#L73-L159)

```diff
-         scope: Hm
-       } = mm;
-       return (0, hm.jsx)(Lm.d, {
-         scope: Hm,
-         id: "",
-         locked: !1,
-         hidden: !0
-       })
-     }
- 
-     function Rm(mm) {
-       return Dm.i.getKnownKeys(mm)
-     }
- 
-     function lm(mm) {
-       let {
- ... (71 more removed lines; see GitHub link above)
+         offered: xm,
+         needsLogin: Qm,
+         busy: am,
+         highlight: Xm,
+         lit: cm,
+         onBuy: Km
```

#### 9. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L162-L178` → after: `L445-L479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L445-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/297.js#L445-L479) · [Before (L162-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/297.js#L162-L178)

```diff
-         t: Pm,
-         selectedLanguage: Lm
-       } = (0, xm.I)();
-       if (!dm.e && 0 === Um.achShowcase.length) return null;
-       const hm = (0, dm.o)(null !== (Hm = Um.achXp) && void 0 !== Hm ? Hm : 0);
-       return (0, Fm.jsxs)("div", {
-         className: "ProfileCardAchievements",
-         children: [dm.e && (0, Fm.jsxs)("span", {
-           className: "ProfileCardAchievementsLevel SmallTextBold",
-           title: (0, Bm.W)(Pm, Lm.code, hm),
-           style: {
-             color: (0, dm.m)(hm.level)
-           },
-           children: [(0, Fm.jsx)(Am.d, {
-             name: "trophy"
-           }), Pm("achievements:accountLevel", {
- ... (1 more removed lines; see GitHub link above)
+         t: Vm
+       } = (0, nm.A)(), {
+         pack: Dm
+       } = xm, um = (0, em.e)(xm.package), Pm = Vm("newPlayerDeal:split", {
+         usual: Dm.usualGems.toLocaleString(),
+         bonus: (Dm.gems - Dm.usualGems).toLocaleString()
+       });
+       return (0, bm.jsxs)(gm.e, {
+         level: 2,
+         className: Om()("NewPlayerDealPack", {
+           NewPlayerDealPackHighlight: Xm
+         }),
+         children: [(0, bm.jsxs)("div", {
+           className: "NewPlayerDealPackArt",
+           children: [cm && (0, bm.jsxs)("span", {
+             className: "NewPlayerDealPackLight",
+ ... (19 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L180-L182` → after: `L481-L505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L481-L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/297.js#L481-L505) · [Before (L180-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/297.js#L180-L182)

```diff
-         }), (0, Fm.jsx)(Dm.b, {
-           showcase: Um.achShowcase,
-           compact: !0
+         }), (0, bm.jsxs)("div", {
+           className: "NewPlayerDealPackText",
+           children: [(0, bm.jsx)(ym.j, {
+             className: "NewPlayerDealPackAmount",
+             amount: Dm.gems
+           }), cm && (0, bm.jsx)(gm.e, {
+             level: 2,
+             as: "span",
+             className: "NewPlayerDealSplit",
+             children: Pm
+           }), !cm && (0, bm.jsx)("span", {
+             className: "NewPlayerDealSplit",
+             children: Pm
+           })]
+         }), (0, bm.jsx)(Ym.l, {
+           className: "NewPlayerDealBuy",
+ ... (9 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L187-L192` → after: `L552-L556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L552-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/297.js#L552-L556) · [Before (L187-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/297.js#L187-L192)

```diff
-   42899: (mm, Hm, Um) => {
-     Um.r(Hm), Um.d(Hm, {
-       getPlayerAchievementsRequest: () => Mm,
-       invalidatePlayerAchievements: () => Rm,
-       prefetchPlayerAchievements: () => Km,
-       usePlayerAchievements: () => Qm
+   39903: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       b: () => rm,
+       f: () => sm,
+       j: () => Tm
```

#### 12. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L194-L221` → after: `L558-L578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L558-L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/297.js#L558-L578) · [Before (L194-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/297.js#L194-L221)

```diff
-     var dm = Um(50),
-       xm = Um(2238),
-       Am = Um.n(xm),
-       Dm = Um(454),
-       Bm = Um(469),
-       Pm = Um(2483),
-       Lm = Um(1988),
-       Fm = Um(2255),
-       hm = Um(2251),
-       bm = Um(1376);
-     const am = new(Am())({
-         ttl: 6e4,
-         max: 100
-       }),
-       km = new Set;
- 
- ... (12 more removed lines; see GitHub link above)
+     Qm(39894);
+     var am = Qm(5591),
+       Xm = Qm(1969),
+       Om = Qm(5586),
+       nm = Qm(5674),
+       gm = Qm(5755),
+       Ym = Qm(5739),
+       cm = Qm(5624),
+       Km = Qm(1469),
+       ym = Qm(1805),
+       em = Qm(1394),
+       Fm = Qm(1934),
+       bm = Qm(1835),
+       Vm = Qm(4998),
+       Dm = Qm(5522),
+       um = Qm(5689),
+ ... (5 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L224-L234` → after: `L581-L694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L581-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/297.js#L581-L694) · [Before (L224-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/297.js#L224-L234)

```diff
-       const Um = lm(Hm),
-         dm = am.get(Um);
-       if ((null === dm || void 0 === dm ? void 0 : dm.userContext) === mm) return dm.response;
-       const xm = async function(mm, Hm) {
-         try {
-           return await mm()
-         } catch (dm) {
-           var Um;
-           if (!(dm instanceof Dm.b) || 429 !== dm.httpCode) throw dm;
-           if (await (0, Bm.P)((0, Fm.h)(Math.max(sm, null !== (Um = dm.retryAfterMs) && void 0 !== Um ? Um : 0))), !Hm()) throw Nm.add(dm), dm;
-           return mm()
+       return (null === mm || !(0, Pm.n)(mm)) && ((0, Xm.reportAnalyticsClick)({
+         id: "store.purchase_done",
+         value: `self:${xm.pack.packageId}`
+       }), null !== mm && (0, Pm.t)(mm), (0, um.s)() || rm(xm.pack.gems), !0)
+     }
+     const om = "newPlayerDeal";
+ 
+     function Sm(mm, xm) {
+       const Qm = mm.packs[xm];
+       return void 0 === Qm ? null : {
+         pkg: Qm.package,
+         hostInput: (0, Ym.e)(om, null)
+       }
+     }
+ 
+     function Tm(mm, xm) {
+ ... (98 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L327-L503` → after: `L699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/297.js#L699) · [Before (L327-L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/297.js#L327-L503)

```diff
-   42906: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       c: () => bm,
-       f: () => Pm,
-       i: () => hm,
-       j: () => Lm,
-       n: () => Dm,
-       q: () => Bm
-     });
-     var dm = Um(42873),
-       xm = Um(5132),
-       Am = Um(5127);
- 
-     function Dm(mm) {
-       return mm.achRecent.length > 0 || mm.achSets.some((mm => mm.achUnlocked > 0))
-     }
- ... (161 more removed lines; see GitHub link above)
+   39894: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/298.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/298.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89)

#### 1. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/298.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/298.js#L2)

```diff
- export const ids = [296, 298];
+ export const ids = [298];
```

#### 2. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L4-L262` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/298.js#L4) · [Before (L4-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/298.js#L4-L262)

```diff
-   45196: (mm, Hm, Um) => {
-     Um.r(Hm), Um.d(Hm, {
-       GameAchievementsPanel: () => Cm,
-       default: () => Zm
-     });
-     Um(42846);
-     var dm = Um(50),
-       xm = Um(1319),
-       Am = Um.n(xm),
-       Dm = Um(1299),
-       Bm = Um(42873),
-       Pm = Um(45215),
-       Lm = Um(1471),
-       Fm = Um(45204),
-       hm = Um(1544),
-       bm = Um(1946),
- ... (243 more removed lines; see GitHub link above)
+   39912: (mm, xm, Qm) => {
```

#### 3. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L264` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/298.js#L6) · [Before (L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/298.js#L264)

```diff
-       b: () => dm
+       c: () => am
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/299.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/299.js` (25 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8)

#### 1. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/299.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/299.js#L2)

```diff
- export const ids = [296, 299];
+ export const ids = [298, 299, 322];
```

#### 2. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/299.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/299.js#L4)

```diff
-   45369: (mm, Hm, Um) => {
+   42408: (mm, xm, Qm) => {
```

#### 3. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L6-L11` → after: `L6-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/299.js#L6-L10) · [Before (L6-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/299.js#L6-L11)

```diff
-       c: () => Rm,
-       f: () => am
-     });
-     Um(45264);
-     var dm = Um(50),
-       xm = Um(1319),
+       d: () => Dm,
+       h: () => Fm,
+       l: () => Vm
+     });
+     var am = Qm(1349),
```

#### 4. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13-L30` → after: `L12-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L12-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/299.js#L12-L18) · [Before (L13-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/299.js#L13-L30)

```diff
-       Dm = Um(1471),
-       Bm = Um(1544),
-       Pm = Um(42858),
-       Lm = Um(45258),
-       Fm = Um(42888),
-       hm = Um(45374),
-       bm = Um(1361);
- 
-     function am() {
-       const {
-         t: mm
-       } = (0, Dm.I)();
-       return (0, bm.jsx)("span", {
-         className: "AchievementUnverifiedBadge",
-         title: mm("achievements:unverifiedHint"),
-         children: mm("achievements:unverified")
- ... (2 more removed lines; see GitHub link above)
+       Om = Qm(5261),
+       nm = Qm(42432),
+       gm = Qm(42465),
+       Ym = Qm(1469),
+       cm = Qm(42416),
+       Km = Qm(42456),
+       ym = Qm(1375);
```

#### 5. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L34` → after: `L22-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L22-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/299.js#L22-L23) · [Before (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/299.js#L34)

```diff
-         snapshot: Hm
+         achievementKey: xm,
+         unlockedAt: Qm
```

#### 6. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L39-L66` → after: `L28-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L28-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/299.js#L28-L38) · [Before (L39-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/299.js#L39-L66)

```diff
-       } = (0, Dm.I)(), xm = dm.code, Bm = (0, hm.f)(Hm);
-       return (0, bm.jsxs)("div", {
-         className: "AchievementCreatorGames",
-         children: [(0, bm.jsx)("p", {
-           className: "AchievementCreatorGamesNotice",
-           children: 0 === Bm.length ? Um("achievements:creatorGamesEmpty") : Um((0, Fm.Y)() ? "achievements:creatorGamesNotice" : "achievements:creatorGamesNoticeNoXp")
-         }), Bm.map((mm => (0, bm.jsxs)("section", {
-           className: Am()("AchievementCreatorGame", {
-             Current: mm.current
-           }),
-           children: [(0, bm.jsxs)("div", {
-             className: "AchievementCreatorGameHeading",
-             children: [(0, bm.jsx)("span", {
-               className: "AchievementCreatorGameName",
-               children: mm.name
-             }), (0, bm.jsx)(am, {}), (0, bm.jsx)("span", {
- ... (12 more removed lines; see GitHub link above)
+       } = (0, Ym.A)(), gm = (0, Om.m)(xm), em = nm.f.getDefinition(xm);
+       if (!gm || !em) return null;
+       const Fm = null === Qm ? em.title : `${em.title}\n${am("achievements:unlockedOn",{date:(0,Km.e)(Xm.code,Qm)})}`;
+       return (0, ym.jsx)("span", {
+         className: "UnlockedAchievementIcon",
+         title: Fm,
+         children: (0, ym.jsx)(cm.e, {
+           scope: gm.scope,
+           id: gm.name,
+           locked: !1
+         })
```

#### 7. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L69` → after: `L41-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L41-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/299.js#L41-L43) · [Before (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/299.js#L69)

```diff
-     const Rm = (0, dm.memo)((function(mm) {
+ 
+     function Fm(mm) {
+       var xm;
```

#### 8. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L71` → after: `L45-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L45-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/299.js#L45-L46) · [Before (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/299.js#L71)

```diff
-         snapshot: Hm
+         unlock: Qm,
+         onPick: am
```

#### 9. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L75-L83` → after: `L50-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L50-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/299.js#L50-L79) · [Before (L75-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/299.js#L75-L83)

```diff
-       } = (0, Dm.I)();
-       return 0 === (0, hm.f)(Hm).length ? null : (0, bm.jsxs)("section", {
-         className: "AchievementCreatorGamesSection",
-         children: [(0, bm.jsx)("h3", {
-           className: "AchievementCreatorGamesSectionTitle",
-           children: Um("achievements:creatorGames")
-         }), (0, bm.jsx)(km, {
-           snapshot: Hm
-         })]
+       } = (0, Ym.A)(), Om = null === Qm.achKey ? null : nm.f.getDefinition(Qm.achKey);
+       if (null !== Qm.achKey && !Om) return null;
+       const gm = null !== Qm.achKey ? (0, ym.jsx)(em, {
+         achievementKey: Qm.achKey,
+         unlockedAt: Qm.achUnlockedAt
+       }) : (0, ym.jsx)("span", {
+         className: "UnlockedAchievementIcon",
+         title: Xm("achievements:secretTitle"),
+         children: (0, ym.jsx)(bm, {
+           scope: Qm.achScope
+         })
+       });
+       return am ? (0, ym.jsx)("button", {
+         type: "button",
+         className: "RecentAchievementButton",
+         "aria-label": null !== (xm = null === Om || void 0 === Om ? void 0 : Om.title) && void 0 !== xm ? xm : Xm("achievements:secretTitle"),
+ ... (14 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L85-L87` → after: `L81-L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L81-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/299.js#L81-L157) · [Before (L85-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/299.js#L85-L87)

```diff
-     }));
- 
-     function lm(mm) {
+     }
+ 
+     function Vm(mm) {
+       return nm.f.getKnownKeys(mm)
+     }
+ 
+     function Dm(mm) {
+       let {
+         showcase: xm,
+         compact: Qm = !1,
+         showsEmptySlots: am = !1,
+         onPick: Om
+       } = mm;
+       const Ym = Vm(xm);
+       return (0, ym.jsx)("div", {
+         className: Xm()("AchievementShowcaseBanner", {
+ ... (61 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L94-L123` → after: `L164-L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L164-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/299.js#L164-L178) · [Before (L94-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/299.js#L94-L123)

```diff
-       } = (0, Dm.I)(), xm = null === Hm.unlockedAt;
-       return (0, bm.jsxs)(Bm.d, {
-         level: 2,
-         surface: xm ? "panel" : "card",
-         className: Am()("AchievementRow", {
-           Locked: xm
-         }),
-         children: [(0, bm.jsx)(Pm.d, {
-           className: "AchievementRowIcon",
-           scope: Hm.scope,
-           id: Hm.id,
-           locked: xm
-         }), (0, bm.jsxs)("div", {
-           className: "AchievementRowBody",
-           children: [(0, bm.jsx)("span", {
-             className: "AchievementRowTitle",
- ... (14 more removed lines; see GitHub link above)
+       } = (0, Xm.A)();
+       if (!am.b && 0 === Qm.achShowcase.length) return null;
+       const ym = (0, am.n)(null !== (xm = Qm.achXp) && void 0 !== xm ? xm : 0);
+       return (0, Km.jsxs)("div", {
+         className: "ProfileCardAchievements",
+         children: [am.b && (0, Km.jsxs)("span", {
+           className: "ProfileCardAchievementsLevel SmallTextBold",
+           title: (0, gm.V)(Ym, cm.code, ym),
+           style: {
+             color: (0, am.j)(ym.level)
+           },
+           children: [(0, Km.jsx)(Om.d, {
+             name: "trophy"
+           }), Ym("achievements:accountLevel", {
+             level: ym.level.toLocaleString(cm.code)
```

#### 12. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L129-L147` → after: `L187-L270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L187-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/299.js#L187-L270) · [Before (L129-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/299.js#L129-L147)

```diff
-   45273: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       c: () => Pm,
-       e: () => Bm
-     });
-     var dm = Um(5132),
-       xm = Um(1471),
-       Am = Um(42888),
-       Dm = Um(1361);
- 
-     function Bm(mm) {
-       return `AchievementDifficulty-${mm}`
-     }
- 
-     function Pm(mm) {
-       let {
- ... (3 more removed lines; see GitHub link above)
+   42472: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       getPlayerAchievementsRequest: () => Am,
+       invalidatePlayerAchievements: () => Vm,
+       prefetchPlayerAchievements: () => Zm,
+       usePlayerAchievements: () => km
+     });
+     var am = Qm(54),
+       Xm = Qm(2229),
+       Om = Qm.n(Xm),
+       nm = Qm(433),
+       gm = Qm(447),
+       Ym = Qm(2469),
+       cm = Qm(1994),
+       Km = Qm(2244),
+       ym = Qm(2238),
+ ... (68 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L149-L202` → after: `L272-L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L272-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/299.js#L272-L308) · [Before (L149-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/299.js#L149-L202)

```diff
-         t: Pm
-       } = (0, xm.I)(), Lm = dm.e.indexOf(Hm) + 1;
-       return (0, Dm.jsxs)("span", {
-         className: `AchievementDifficultyPips ${Bm(Hm)}`,
-         children: [(0, Dm.jsx)("span", {
-           className: "AchievementDifficultyPipRow",
-           "aria-hidden": !0,
-           children: dm.e.map(((mm, Hm) => (0, Dm.jsx)("span", {
-             className: Hm < Lm ? "AchievementDifficultyPip Filled" : "AchievementDifficultyPip"
-           }, mm)))
-         }), (0, Dm.jsx)("span", {
-           className: Um ? "AchievementDifficultyLabel" : "VisuallyHidden",
-           children: (0, Am.o)(Pm, Hm)
-         })]
-       })
-     }
- ... (38 more removed lines; see GitHub link above)
+         userContext: xm,
+         isUserContextUpdating: Qm
+       } = (0, em.d)(), Xm = null === mm || void 0 === mm ? void 0 : mm.playerUrlId, Om = null === mm || void 0 === mm ? void 0 : mm.playerLowerCaseName, nm = null === mm || void 0 === mm ? void 0 : mm.achScope, gm = null === mm || void 0 === mm ? void 0 : mm.achAll, Ym = mm && Dm … [truncated]
+         key: null,
+         userContext: null,
+         state: {
+           status: "loading"
+         }
+       }), [ym, Fm] = (0, am.useState)(0);
+       return (0, am.useEffect)((() => {
+         const mm = () => {
+           Fm((mm => mm + 1))
+         };
+         return bm.add(mm), () => {
+           bm.delete(mm)
+         }
+ ... (21 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L205-L209` → after: `L311-L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L311-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/299.js#L311-L324) · [Before (L205-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/299.js#L205-L209)

```diff
-         }), (0, Dm.jsx)("span", {
-           className: "AchievementProgressLabel",
-           children: Lm
-         })]
-       })
+         })).catch((Qm => {
+           console.error("Failed to load player achievements", Qm), mm && Km({
+             key: Ym,
+             userContext: xm,
+             state: {
+               status: "failed"
+             }
+           })
+         })), () => {
+           mm = !1
+         }
+       }), [Ym, Qm, xm, ym]), cm.key === Ym ? cm.state : {
+         status: "loading"
+       }
```

#### 15. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L212-L265` → after: `L327-L342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L327-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/299.js#L327-L342) · [Before (L212-L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/299.js#L212-L265)

```diff
-   55359: (mm, Hm, Um) => {
-     Um.r(Hm), Um.d(Hm, {
-       default: () => Vm
-     });
-     var dm = Um(50),
-       xm = Um(483),
-       Am = Um(14),
-       Dm = Um(1321),
-       Bm = Um(1336),
-       Pm = Um(45238),
-       Lm = Um(2202),
-       Fm = Um(45247);
- 
-     function hm(mm) {
-       switch (mm.kind) {
-         case "unlock":
- ... (38 more removed lines; see GitHub link above)
+   42480: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       d: () => em,
+       g: () => Ym,
+       j: () => ym,
+       n: () => cm,
+       o: () => nm,
+       q: () => gm
+     });
+     var am = Qm(42432),
+       Xm = Qm(5268),
+       Om = Qm(5261);
+ 
+     function nm(mm) {
+       return mm.achRecent.length > 0 || mm.achSets.some((mm => mm.achUnlocked > 0))
+     }
```

#### 16. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L269-L290` → after: `L346-L356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L346-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/299.js#L346-L356) · [Before (L269-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/299.js#L269-L290)

```diff
-       const dm = null !== (Um = (0, lm.c)(Hm.companions, mm)) && void 0 !== Um ? Um : null,
-         xm = (0, Zm.b)(Hm, mm);
-       if (xm) {
-         const {
-           scope: Hm,
-           id: Um,
-           title: Am,
-           description: Dm,
-           gameName: Bm
-         } = xm;
-         return {
-           key: mm,
-           scope: Hm,
-           id: Um,
-           title: Am,
-           description: Dm,
- ... (6 more removed lines; see GitHub link above)
+       return xm || (null !== (Qm = mm.achXp) && void 0 !== Qm ? Qm : 0) > 0 || nm(mm)
+     }
+ 
+     function Ym(mm, xm) {
+       let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : am.f;
+       const nm = [],
+         gm = [];
+       let Ym = 0;
+       for (const am of mm) {
+         const mm = Qm.getDefinition(am);
+         mm && Qm.givesClaimAt(am, xm) && (Qm.isClaimableIn(am, []) ? (nm.push(am), Ym += (0, Xm.X)(mm)) : gm.push((0, Om.m)(am).scope))
```

#### 17. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L292-L333` → after: `L358-L364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L358-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/299.js#L358-L364) · [Before (L292-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/299.js#L292-L333)

```diff
-       const Am = (0, Im.m)(mm),
-         Dm = Nm.i.getDefinition(mm);
-       return Am && Dm ? {
-         key: mm,
-         scope: Am.scope,
-         id: Am.name,
-         title: Dm.title,
-         description: Dm.description,
-         difficulty: (0, sm.K)(Dm),
-         claimXp: (0, sm.Z)(Dm),
-         reward: Nm.i.getReward(mm),
-         creatorGameName: null,
-         companion: dm
-       } : (console.warn(`No achievement ${mm} to announce`), null)
-     }
- 
- ... (26 more removed lines; see GitHub link above)
+       if (0 === nm.length && 0 === gm.length) return null;
+       const cm = new Set(gm);
+       return {
+         keys: nm,
+         xp: Ym,
+         inGames: gm.length,
+         inGameScope: 1 === cm.size ? [...cm][0] : null
```

#### 18. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L335-L352` → after: `L366-L438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L366-L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/299.js#L366-L438) · [Before (L335-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/299.js#L335-L352)

```diff
-       const Bm = function(mm, Hm, Um, dm) {
-           const xm = Um.filter((mm => dm.unclaimed.includes(mm.key)));
-           let Am = 0;
-           for (const Lm of xm) Am += Lm.claimXp;
-           const Dm = mm => dm.rewardScopes.includes(mm.scope),
-             [Bm] = xm;
-           if (1 === xm.length && Bm.reward && !Dm(Bm)) return (0, jm.M)(mm, Hm, Am, [Bm.reward], Bm.scope);
-           const Pm = (0, Fm.j)(xm.map((mm => Dm(mm) ? mm.reward : null)));
-           return (0, jm.M)(mm, Hm, Am, Pm, null)
-         }(mm, Hm, dm, xm),
-         Pm = Am && null !== Bm ? mm("achievements:toastToClaim", {
-           what: Bm
-         }) : Bm;
-       if ("backfill" === Um.kind) return {
-         name: (0, jm.H)(mm, Hm, Um.backfill.scope, Um.backfill.keys),
-         happened: null,
- ... (2 more removed lines; see GitHub link above)
+     }
+ 
+     function cm(mm) {
+       return mm.achSets.filter((mm => mm.achScope !== Xm._ && mm.achUnlocked > 0)).sort(((mm, xm) => xm.achUnlocked - mm.achUnlocked || xm.achUnlocked / xm.achTotal - mm.achUnlocked / mm.achTotal))
+     }
+     const Km = 4;
+ 
+     function ym(mm) {
+       return mm > Km + 1 ? Km : mm
+     }
+ 
+     function em(mm) {
+       return mm.achRecent.filter((xm => null === xm.achKey || !mm.achShowcase.includes(xm.achKey)))
+     }
+   },
+   42005: (mm, xm, Qm) => {
+ ... (57 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L354-L644` → after: `L440-L450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L440-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/299.js#L440-L450) · [Before (L354-L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/299.js#L354-L644)

```diff
-       if ("unlock" === Um.kind || 1 === dm.length) {
-         const [Hm] = dm;
-         if (null !== Hm.creatorGameName) return {
-           name: Hm.title,
-           happened: (0, nm.jsxs)(nm.Fragment, {
-             children: [(0, nm.jsx)(cm.f, {}), Jm([mm("achievements:toastCreator"), Hm.creatorGameName])]
-           }),
-           gains: null,
-           description: Hm.description
-         };
-         const Um = null === Hm.companion ? mm("achievements:toastUnlocked") : mm("achievements:toastUnlockedWith", {
-           name: Hm.companion
-         });
-         return {
-           name: Hm.title,
-           happened: (0, nm.jsxs)(nm.Fragment, {
- ... (275 more removed lines; see GitHub link above)
+ 
+     function bm(mm) {
+       return Fm[function(mm) {
+         var xm;
+         return (null !== (xm = em.findLast((xm => {
+           let [, Qm] = xm;
+           return mm >= Qm
+         }))) && void 0 !== xm ? xm : em[0])[0]
+       }(mm)]
+     }
+     const Vm = "trophy"
```

#### 20. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L646-L731` → after: `L452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/299.js#L452) · [Before (L646-L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/299.js#L646-L731)

```diff
-   45229: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       e: () => hm,
-       f: () => Lm,
-       i: () => am
-     });
-     var dm = Um(50),
-       xm = Um(45238);
- 
-     function Am(mm) {
-       let {
-         achRarities: Hm
-       } = mm;
-       return new Map(Object.entries(Hm).map((mm => {
-         let [Hm, {
-           achPercent: Um,
- ... (70 more removed lines; see GitHub link above)
+   42465: (mm, xm, Qm) => {
```

#### 21. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L734-L743` → after: `L455-L485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L455-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/299.js#L455-L485) · [Before (L734-L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/299.js#L734-L743)

```diff
-       e: () => Dm,
-       h: () => Am
-     });
-     const dm = 5e3;
-     let xm = null;
- 
-     function Am(mm) {
-       xm = {
-         key: mm,
-         atMs: performance.now()
+       g: () => gm,
+       j: () => em,
+       l: () => cm,
+       p: () => Fm
+     });
+     var am = Qm(123),
+       Xm = Qm(5261),
+       Om = Qm(5268),
+       nm = Qm(5256);
+     const gm = 3,
+       Ym = 64,
+       cm = 20,
+       Km = 64,
+       ym = 1;
+     new Set(["unlocks", "claims", "counters", "modesPlayed", "showcase", "showcaseChosenAt", "creatorGames", "seeds", "companions", "announcedOutOfGame", "allowanceFullAt", "schema"]), new Set(["equippedTitle", "levelRewardsClaimed", "playXpRate", "pinned"]);
+ 
+ ... (15 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L747-L752` → after: `L489-L495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L489-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/299.js#L489-L495) · [Before (L747-L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/299.js#L747-L752)

```diff
-     function Dm() {
-       return xm && performance.now() - xm.atMs < dm ? xm.key : null
-     }
- 
-     function Bm() {
-       xm = null
+     function Fm(mm) {
+       const xm = new Set(mm.filter((mm => {
+           var xm;
+           return "string" === typeof mm && (null === (xm = (0, Xm.m)(mm)) || void 0 === xm ? void 0 : xm.scope) === Om._
+         }))),
+         Qm = nm.f.filter((mm => xm.has(mm)));
+       return [...new Set([...Qm, ...xm])].slice(0, Km)
```

#### 23. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L755` → after: `L498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/299.js#L498) · [Before (L755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/299.js#L755)

```diff
-   45374: (mm, Hm, Um) => {
+   39912: (mm, xm, Qm) => {
```

#### 24. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L757-L828` → after: `L500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/299.js#L500) · [Before (L757-L828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/299.js#L757-L828)

```diff
-       b: () => Dm,
-       f: () => Am
-     });
-     var dm = Um(5127);
- 
-     function xm(mm, Hm) {
-       let Um = 0;
-       for (const Am in mm.unlocks) {
-         var xm;
-         (null === (xm = (0, dm.m)(Am)) || void 0 === xm ? void 0 : xm.scope) === Hm && Um++
-       }
-       return Um
-     }
- 
-     function Am(mm) {
-       const {
- ... (56 more removed lines; see GitHub link above)
+       c: () => am
```

#### 25. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L831-L832` → after: `L503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/299.js#L503) · [Before (L831-L832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/299.js#L831-L832)

```diff
-   },
-   45264: () => {}
+   }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/300.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/300.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008)

#### 1. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/300.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/300.js#L2)

```diff
- export const ids = [300];
+ export const ids = [298, 300];
```

#### 2. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L4` → after: `L4-L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/300.js#L4-L262) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/300.js#L4)

```diff
-   40289: (mm, Hm, Um) => {
+   44805: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       GameAchievementsPanel: () => Gm,
+       default: () => sm
+     });
+     Qm(42402);
+     var am = Qm(54),
+       Xm = Qm(1349),
+       Om = Qm.n(Xm),
+       nm = Qm(1319),
+       gm = Qm(42432),
+       Ym = Qm(44819),
+       cm = Qm(1469),
+       Km = Qm(44807),
+       ym = Qm(1523),
+       em = Qm(1934),
+ ... (243 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L6-L7` → after: `L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/300.js#L264) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/300.js#L6-L7)

```diff
-       d: () => xm,
-       f: () => Am
+       c: () => am
```

#### 4. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L9-L458` → after: `L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/300.js#L266) · [Before (L9-L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/300.js#L9-L458)

```diff
-     var dm = Um(6866);
- 
-     function xm() {
-       if ("undefined" === typeof BroadcastChannel) return null;
-       const mm = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
-       try {
-         const Hm = new BroadcastChannel(dm.h);
-         Hm.postMessage({
-           stored: mm
-         }), Hm.close()
-       } catch {
-         return null
-       }
-       return mm
-     }
- 
- ... (434 more removed lines; see GitHub link above)
+     const am = 10
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/301.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/301.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad)

#### 1. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/301.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/301.js#L2)

```diff
- export const ids = [301];
+ export const ids = [298, 301];
```

#### 2. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L4` → after: `L4-L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L4-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/301.js#L4-L212) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/301.js#L4)

```diff
-   40295: (mm, Hm, Um) => {
+   44960: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       c: () => Vm,
+       g: () => Fm
+     });
+     Qm(44855);
+     var am = Qm(54),
+       Xm = Qm(1349),
+       Om = Qm.n(Xm),
+       nm = Qm(1469),
+       gm = Qm(1523),
+       Ym = Qm(42416),
+       cm = Qm(44851),
+       Km = Qm(42456),
+       ym = Qm(44964),
+       em = Qm(1375);
+ ... (193 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L6-L9` → after: `L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/301.js#L214) · [Before (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/301.js#L6-L9)

```diff
-       packDisplayName: () => Rm,
-       packModelMessage: () => lm,
-       packModelSummary: () => Nm,
-       refusedPackModels: () => Im
+       default: () => Lm
```

#### 4. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L11-L21` → after: `L216-L841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L216-L841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/301.js#L216-L841) · [Before (L11-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/301.js#L11-L21)

```diff
-     var dm = Um(6797),
-       xm = Um(6801);
-     const Am = "DRACO",
-       Dm = 0,
-       Bm = 1,
-       Pm = 0,
-       Lm = 1,
-       Fm = 32768;
- 
-     function hm(mm) {
-       const Hm = new DataView(mm.buffer, mm.byteOffset, mm.byteLength);
+     var am = Qm(39962),
+       Xm = Qm(54),
+       Om = Qm(454),
+       nm = Qm(16),
+       gm = Qm(1351),
+       Ym = Qm(1361),
+       cm = Qm(44834),
+       Km = Qm(123),
+       ym = Qm(2196),
+       em = Qm(44843);
+ 
+     function Fm(mm) {
+       switch (mm.kind) {
+         case "unlock":
+           return [mm.event.key];
+         case "moreUnlocks":
+ ... (610 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L23-L36` → after: `L843-L872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L843-L872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/301.js#L843-L872) · [Before (L23-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/301.js#L23-L36)

```diff
-       const dm = () => {
-           if (Um >= mm.byteLength) throw new RangeError("past the stream");
-           return mm[Um++]
-         },
-         xm = () => {
-           if (Um + 4 > mm.byteLength) throw new RangeError("past the stream");
-           const dm = Hm.getUint32(Um, !0);
-           return Um += 4, dm
-         },
-         hm = () => {
-           let mm = 0;
-           for (let Hm = 0; Hm < 35; Hm += 7) {
-             const Um = dm();
-             if (mm += (127 & Um) * 2 ** Hm, 0 === (128 & Um)) return mm
+       for (const Om in mm.unlocks) {
+         var Xm;
+         (null === (Xm = (0, am.m)(Om)) || void 0 === Xm ? void 0 : Xm.scope) === xm && Qm++
+       }
+       return Qm
+     }
+ 
+     function Om(mm) {
+       const {
+         creatorSet: xm
+       } = mm, Qm = [];
+       if (xm) {
+         const {
+           scope: Om,
+           name: nm
+         } = xm.game, gm = xm.achievements.map((xm => {
+ ... (14 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L38-L152` → after: `L874-L891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L874-L891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/301.js#L874-L891) · [Before (L38-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/301.js#L38-L152)

```diff
-           throw new RangeError("varint too long")
-         };
-       try {
-         for (let mm = 0; mm < Am.length; mm++)
-           if (dm() !== Am.charCodeAt(mm)) return null;
-         const Hm = dm(),
-           bm = dm(),
-           am = dm(),
-           km = dm(),
-           Rm = dm() | dm() << 8;
-         if (2 !== Hm) return null;
-         0 !== (Rm & Fm) && function(mm, Hm, Um) {
-           const dm = () => {
-               Hm(Um())
-             },
-             xm = () => {
- ... (99 more removed lines; see GitHub link above)
+         }));
+         Qm.push({
+           scope: Om,
+           name: nm,
+           current: !0,
+           unlocked: Xm(mm, Om),
+           total: gm.length,
+           achievements: [...gm.filter((mm => null !== mm.unlockedAt)), ...gm.filter((mm => null === mm.unlockedAt))]
+         })
+       }
+       for (const am of mm.creatorGames) am.scope !== (null === xm || void 0 === xm ? void 0 : xm.game.scope) && Qm.push({
+         scope: am.scope,
+         name: am.name,
+         current: !1,
+         unlocked: Xm(mm, am.scope),
+         total: null,
+ ... (2 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L157-L163` → after: `L896-L911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L896-L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/301.js#L896-L911) · [Before (L157-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/301.js#L157-L163)

```diff
-       const Um = Object.keys(Hm);
-       if (0 === Um.length) return null;
-       if (1 === Um.length) return lm(mm, Um[0], Hm[Um[0]]);
-       const dm = Um.map((mm => `"${mm}" ${Hm[mm]}`)).join("; ");
-       return `Texture pack "${mm}": ${Um.length} models were not loaded (${dm}). The default models are used instead.`
-     }
-   }
+       const Qm = (0, am.m)(xm);
+       if (!Qm || !(0, am.j)(Qm.scope)) return null;
+       const [Xm] = Om(mm), nm = null !== Xm && void 0 !== Xm && Xm.current && Xm.scope === Qm.scope ? Xm.achievements.find((mm => mm.key === xm)) : void 0;
+       return nm ? {
+         ...nm,
+         gameName: Xm.name
+       } : null
+     }
+   },
+   39912: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       c: () => am
+     });
+     const am = 10
+   },
+   44855: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/302.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/302.js` (52 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a)

#### 1. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L5` → after: `L4-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/302.js#L4-L10) · [Before (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/302.js#L5)

```diff
-   43530: (mm, Hm, Um) => {
+   39995: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       e: () => Xm,
+       g: () => Om
+     });
+     var am = Qm(6928);
+ 
```

#### 2. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L7` → after: `L12-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L12-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/302.js#L12-L22) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/302.js#L7)

```diff
-       return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
+       if ("undefined" === typeof BroadcastChannel) return null;
+       const mm = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
+       try {
+         const xm = new BroadcastChannel(am.i);
+         xm.postMessage({
+           stored: mm
+         }), xm.close()
+       } catch {
+         return null
+       }
+       return mm
```

#### 3. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L11` → after: `L26-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L26-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/302.js#L26-L47) · [Before (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/302.js#L11)

```diff
-       return mm instanceof Uint8Array && (!dm() || !Buffer.isBuffer(mm))
+       const xm = "object" === typeof mm && null !== mm ? mm.stored : null;
+       return "string" === typeof xm ? xm : null
+     }
+   },
+   39993: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       c: () => nm,
+       g: () => Xm,
+       j: () => Om
+     });
+     var am = Qm(6928);
+     async function Xm(mm, xm, Qm) {
+       let Xm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
+       const Om = nm(await mm.getItem(am.d, xm));
+       if (null === Om || Xm()) return null;
+       const gm = await mm.getItem(am.f, xm);
+ ... (6 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L15` → after: `L51-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L51-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/302.js#L51-L53) · [Before (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/302.js#L15)

```diff
-       return mm instanceof ArrayBuffer
+       return (0, am.q)() ? Promise.resolve(null) : Xm(mm, !1, (mm => {
+         console.error("Error removing temporary texture pack: ", mm)
+       }), am.q)
```

#### 5. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L19-L37` → after: `L57-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L57-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/302.js#L57-L59) · [Before (L19-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/302.js#L19-L37)

```diff
-       return !!dm() && Buffer.isBuffer(mm)
-     }
-     var Bm = Um(43533).c,
-       Pm = Um(43541).c,
-       Lm = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
-     Hm.e = function(mm) {
-       if (!xm(mm) && !Am(mm) && !Dm(mm)) throw new TypeError(Lm);
-       var Hm = !1,
-         Um = !1;
-       xm(mm) ? Hm = !0 : Am(mm) && (Um = !0, mm = new Uint8Array(mm));
-       var dm, Bm, Fm, hm = new Pm(mm),
-         bm = hm.maxCompressedLength();
-       if (Hm ? (dm = new Uint8Array(bm), Fm = hm.compressToBuffer(dm)) : Um ? (dm = new ArrayBuffer(bm), Bm = new Uint8Array(dm), Fm = hm.compressToBuffer(Bm)) : (dm = Buffer.alloc(bm), Fm = hm.compressToBuffer(dm)), !dm.slice) {
-         var am = new Uint8Array(Array.prototype.slice.call(dm, 0, Fm));
-         if (Hm) return am;
-         if (Um) return am.buffer;
- ... (3 more removed lines; see GitHub link above)
+       if ("object" !== typeof mm || null === mm) return null;
+       const xm = mm.metaData;
+       return "object" !== typeof xm || null === xm || "string" !== typeof xm.id ? null : mm
```

#### 6. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L40-L48` → after: `L62-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L62-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/302.js#L62-L64) · [Before (L40-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/302.js#L40-L48)

```diff
-   43541: (mm, Hm) => {
-     var Um = new Array(15);
- 
-     function dm(mm, Hm) {
-       return 506832829 * mm >>> Hm
-     }
- 
-     function xm(mm, Hm) {
-       return mm[Hm] + (mm[Hm + 1] << 8) + (mm[Hm + 2] << 16) + (mm[Hm + 3] << 24)
+   55936: (mm, xm, Qm) => {
+     function am(mm) {
+       return null === mm.gameSource ? "player" : "customGame"
```

#### 7. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L51-L52` → after: `L74-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L74-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/302.js#L74-L75) · [Before (L51-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/302.js#L51-L52)

```diff
-     function Am(mm, Hm, Um) {
-       return mm[Hm] === mm[Um] && mm[Hm + 1] === mm[Um + 1] && mm[Hm + 2] === mm[Um + 2] && mm[Hm + 3] === mm[Um + 3]
+     function Om(mm) {
+       return "" === mm || "string" === typeof mm && Xm.test(mm)
```

#### 8. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L55-L61` → after: `L78-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L78-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/302.js#L78-L89) · [Before (L55-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/302.js#L55-L61)

```diff
-     function Dm(mm, Hm, Um, dm, xm) {
-       return Um <= 60 ? (dm[xm] = Um - 1 << 2, xm += 1) : Um < 256 ? (dm[xm] = 240, dm[xm + 1] = Um - 1, xm += 2) : (dm[xm] = 244, dm[xm + 1] = Um - 1 & 255, dm[xm + 2] = Um - 1 >>> 8, xm += 3),
-         function(mm, Hm, Um, dm, xm) {
-           var Am;
-           for (Am = 0; Am < xm; Am++) Um[dm + Am] = mm[Hm + Am]
-         }(mm, Hm, dm, xm, Um), xm + Um
-     }
+     function nm(mm) {
+       return "object" === typeof mm && null !== mm && ("earth" === mm.type || Object.entries(mm).every((mm => {
+         let [xm, Qm] = mm;
+         return "type" === xm || Om(Qm)
+       })))
+     }
+     const gm = /(?:src|image|image-set|cross-fade)\(/i,
+       Ym = /url\(\s*(?:"(?<doubleQuoted>[^"]*)"|'(?<singleQuoted>[^']*)'|(?<unquoted>[^"'()\s]*))\s*\)/gi,
+       cm = /url\(/gi,
+       Km = ["https://bloxd.invalid/", "http://bloxd.invalid/"],
+       ym = new Set([...Km.map((mm => new URL(mm).origin)), "https://fonts.gstatic.com"]),
+       em = new Set(["https://i.imgur.com/MEcjBFQ.png"]);
```

#### 9. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L63-L64` → after: `L91-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L91-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/302.js#L91-L110) · [Before (L63-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/302.js#L63-L64)

```diff
-     function Bm(mm, Hm, Um, dm) {
-       return dm < 12 && Um < 2048 ? (mm[Hm] = 1 + (dm - 4 << 2) + (Um >>> 8 << 5), mm[Hm + 1] = 255 & Um, Hm + 2) : (mm[Hm] = 2 + (dm - 1 << 2), mm[Hm + 1] = 255 & Um, mm[Hm + 2] = Um >>> 8, Hm + 3)
+     function Fm(mm) {
+       var xm, Qm;
+       if (mm.includes("\\") || gm.test(mm)) return !0;
+       const am = [...mm.matchAll(Ym)];
+       return am.length !== (null !== (xm = null === (Qm = mm.match(cm)) || void 0 === Qm ? void 0 : Qm.length) && void 0 !== xm ? xm : 0) || !am.every((mm => {
+         var xm, Qm, am;
+         let {
+           groups: Xm
+         } = mm;
+         return function(mm) {
+           try {
+             return Km.every((xm => {
+               const Qm = new URL(mm, xm);
+               return "data:" === Qm.protocol || ym.has(Qm.origin) || em.has(Qm.href)
+             }))
+           } catch {
+ ... (4 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L67-L69` → after: `L113-L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L113-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/302.js#L113-L117) · [Before (L67-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/302.js#L67-L69)

```diff
-     function Pm(mm, Hm, Um, dm) {
-       for (; dm >= 68;) Hm = Bm(mm, Hm, Um, 64), dm -= 64;
-       return dm > 64 && (Hm = Bm(mm, Hm, Um, 60), dm -= 60), Bm(mm, Hm, Um, dm)
+     function bm(mm) {
+       var xm, Qm, am, Xm, gm, Ym, cm;
+       const Km = [...Object.values(null !== (xm = mm.textureOverrides) && void 0 !== xm ? xm : {}), ...Object.values(null !== (Qm = mm.modelOverrides) && void 0 !== Qm ? Qm : {})],
+         ym = [...Object.values(null !== (am = null === (Xm = mm.customCss) || void 0 === Xm ? void 0 : Xm.fontFaces) && void 0 !== am ? am : {}), ...Object.values(null !== (gm = null === (Ym = mm.customCss) || void 0 === Ym ? void 0 : Ym.classStyles) && void 0 !== gm ? gm : {})]. … [truncated]
+       return !Km.every(Om) || !Object.values(null !== (cm = mm.skyBoxes) && void 0 !== cm ? cm : {}).every(nm) || ym.some((mm => "string" === typeof mm && Fm(mm)))
```

#### 11. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L72-L103` → after: `L120-L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L120-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/302.js#L120-L135) · [Before (L72-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/302.js#L72-L103)

```diff
-     function Lm(mm, Hm, Bm, Lm, Fm) {
-       for (var hm = 1; 1 << hm <= Bm && hm <= 14;) hm += 1;
-       var bm = 32 - (hm -= 1);
-       "undefined" === typeof Um[hm] && (Um[hm] = new Uint16Array(1 << hm));
-       var am, km = Um[hm];
-       for (am = 0; am < km.length; am++) km[am] = 0;
-       var Rm, lm, Im, Nm, sm, pm, Mm, Km, Qm, qm, cm = Hm + Bm,
-         Xm = Hm,
-         tm = Hm,
-         jm = !0;
-       if (Bm >= 15)
-         for (Rm = cm - 15, Im = dm(xm(mm, Hm += 1), bm); jm;) {
-           pm = 32, Nm = Hm;
-           do {
-             if (lm = Im, Mm = pm >>> 5, pm += 1, Nm = (Hm = Nm) + Mm, Hm > Rm) {
-               jm = !1;
- ... (16 more removed lines; see GitHub link above)
+     function Vm(mm, xm) {
+       if (null === mm || "player" === xm || !bm(mm)) return mm;
+       const Qm = {
+         ...mm
+       };
+       return mm.textureOverrides && (Qm.textureOverrides = um(mm.textureOverrides, Om, "texture")), mm.modelOverrides && (Qm.modelOverrides = um(mm.modelOverrides, Om, "model")), mm.skyBoxes && (Qm.skyBoxes = um(mm.skyBoxes, nm, "sky")), mm.customCss && (Qm.customCss = function(m … [truncated]
+         const xm = mm => um(mm, (mm => "string" === typeof mm && !Fm(mm)), "CSS"),
+           {
+             fontFaces: Qm,
+             classStyles: am
+           } = Dm(mm) ? mm : {},
+           Xm = {};
+         for (const [Om, nm] of Object.entries(Dm(am) ? am : {})) Xm[Om] = xm(nm);
+         return {
+           fontFaces: (Array.isArray(Qm) ? Qm : []).map(xm),
+           classStyles: Xm
```

#### 12. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L105` → after: `L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/302.js#L137) · [Before (L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/302.js#L105)

```diff
-       return tm < cm && (Fm = Dm(mm, tm, cm - tm, Lm, Fm)), Fm
+       }(mm.customCss)), Qm
```

#### 13. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L109-L138` → after: `L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/302.js#L141) · [Before (L109-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/302.js#L109-L138)

```diff
-       this.array = mm
-     }
-     Fm.prototype.maxCompressedLength = function() {
-       var mm = this.array.length;
-       return 32 + mm + Math.floor(mm / 6)
-     }, Fm.prototype.compressToBuffer = function(mm) {
-       var Hm, Um = this.array,
-         dm = Um.length,
-         xm = 0,
-         Am = 0;
-       for (Am = function(mm, Hm, Um) {
-           do {
-             Hm[Um] = 127 & mm, (mm >>>= 7) > 0 && (Hm[Um] += 128), Um += 1
-           } while (mm > 0);
-           return Um
-         }(dm, mm, Am); xm < dm;) Am = Lm(Um, xm, Hm = Math.min(dm - xm, 65536), mm, Am), xm += Hm;
- ... (14 more removed lines; see GitHub link above)
+       return "object" === typeof mm && null !== mm && !Array.isArray(mm)
```

#### 14. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L141-L198` → after: `L144-L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L144-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/302.js#L144-L155) · [Before (L141-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/302.js#L141-L198)

```diff
-     function Am(mm) {
-       this.array = mm, this.pos = 0
-     }
-     Am.prototype.readUncompressedLength = function() {
-       for (var mm, Hm, Um = 0, dm = 0; dm < 32 && this.pos < this.array.length;) {
-         if (mm = this.array[this.pos], this.pos += 1, (Hm = 127 & mm) << dm >>> dm !== Hm) return -1;
-         if (Um |= Hm << dm, mm < 128) return Um;
-         dm += 7
-       }
-       return -1
-     }, Am.prototype.uncompressToBuffer = function(mm) {
-       for (var Hm, Am, Dm, Bm, Pm = this.array, Lm = Pm.length, Fm = this.pos, hm = 0; Fm < Pm.length;)
-         if (Hm = Pm[Fm], Fm += 1, 0 === (3 & Hm)) {
-           if ((Am = 1 + (Hm >>> 2)) > 60) {
-             if (Fm + 3 >= Lm) return !1;
-             Dm = Am - 60, Am = 1 + ((Am = Pm[Fm] + (Pm[Fm + 1] << 8) + (Pm[Fm + 2] << 16) + (Pm[Fm + 3] << 24)) & Um[Dm]), Fm += Dm
- ... (42 more removed lines; see GitHub link above)
+     function um(mm, xm, Qm) {
+       const am = Object.entries(Dm(mm) ? mm : {}),
+         Xm = am.filter((mm => {
+           let [, Qm] = mm;
+           return !xm(Qm)
+         }));
+       if (Xm.length > 0) {
+         const mm = Xm.map((mm => {
+           let [xm] = mm;
+           return xm
+         }));
+         console.warn(`Ignoring a custom game texture pack's ${Qm} files that name another site: ${mm.join(", ")}`)
```

#### 15. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L202-L304` → after: `L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/302.js#L163) · [Before (L202-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/302.js#L202-L304)

```diff
-   43686: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       e: () => Am,
-       g: () => xm,
-       i: () => Lm,
-       l: () => am,
-       m: () => Dm,
-       n: () => km
-     });
-     var dm = Um(43689);
-     const xm = [96e3, 88200, 64e3, 48e3, 44100, 32e3, 24e3, 22050, 16e3, 12e3, 11025, 8e3, 7350],
-       Am = [-1, 1, 2, 3, 4, 5, 6, 8],
-       Dm = mm => {
-         if (!mm || mm.byteLength < 2) throw new TypeError("AAC description must be at least 2 bytes long.");
-         const Hm = new dm.c(mm),
-           Um = Bm(Hm),
- ... (87 more removed lines; see GitHub link above)
+   55940: (mm, xm, Qm) => {
```

#### 16. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L306` → after: `L165-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L165-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/302.js#L165-L167) · [Before (L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/302.js#L306)

```diff
-       c: () => dm
+       d: () => bm,
+       h: () => tm,
+       j: () => Pm
```

#### 17. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L310-L313` → after: `L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/302.js#L185) · [Before (L310-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/302.js#L310-L313)

```diff
-         this.bytes = mm, this.pos = 0
-       }
-       seekToByte(mm) {
-         this.pos = 8 * mm
+         this.host = mm, this.ready = void 0, this.state = Fm, this.playerPack = null, this.onGamePack = !1, this.confirmGamePack = null, this.skippedKeys = new Set, this.ownAnnouncements = new Set, this.listeners = new Map, this.ownListeners = new Set, this.changes = 0, this.pick … [truncated]
```

#### 18. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L315-L320` → after: `L187-L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L187-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/302.js#L187-L190) · [Before (L315-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/302.js#L315-L320)

```diff
-       readBit() {
-         const mm = Math.floor(this.pos / 8),
-           Hm = this.bytes[mm] ?? 0,
-           Um = 7 - (7 & this.pos),
-           dm = (Hm & 1 << Um) >> Um;
-         return this.pos++, dm
+       readyWithin(mm) {
+         return Promise.race([this.ready, new Promise((xm => {
+           setTimeout(xm, mm)
+         }))])
```

#### 19. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L322-L326` → after: `L192-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L192-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/302.js#L192-L193) · [Before (L322-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/302.js#L322-L326)

```diff
-       readBits(mm) {
-         if (1 === mm) return this.readBit();
-         let Hm = 0;
-         for (let Um = 0; Um < mm; Um++) Hm <<= 1, Hm |= this.readBit();
-         return Hm
+       current() {
+         return this.state
```

#### 20. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L328-L334` → after: `L195-L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L195-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/302.js#L195-L198) · [Before (L328-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/302.js#L328-L334)

```diff
-       writeBits(mm, Hm) {
-         const Um = this.pos + mm;
-         for (let dm = this.pos; dm < Um; dm++) {
-           const mm = Math.floor(dm / 8);
-           let xm = this.bytes[mm];
-           const Am = 7 - (7 & dm);
-           xm &= ~(1 << Am), xm |= (Hm & 1 << Um - dm - 1) >> Um - dm - 1 << Am, this.bytes[mm] = xm
+       playerState() {
+         return {
+           pack: this.playerPack,
+           gameSource: null
```

#### 21. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L338-L342` → after: `L201-L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L201-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/302.js#L201-L204) · [Before (L338-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/302.js#L338-L342)

```diff
-       copyBits(mm, Hm) {
-         let Um = 0;
-         for (; Um < mm - 7; Um += 8) this.writeBits(8, Hm.readBits(8));
-         const dm = mm - Um;
-         dm > 0 && this.writeBits(dm, Hm.readBits(dm))
+       onPlayerPackChange(mm) {
+         return this.ownListeners.add(mm), () => {
+           this.ownListeners.delete(mm)
+         }
```

#### 22. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L344-L348` → after: `L206-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L206-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/302.js#L206-L207) · [Before (L344-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/302.js#L344-L348)

```diff
-       readAlignedByte() {
-         if (this.pos % 8 !== 0) throw new Error("Bitstream is not byte-aligned.");
-         const mm = this.pos / 8,
-           Hm = this.bytes[mm] ?? 0;
-         return this.pos += 8, Hm
+       isUsingCustomGameTexturePack(mm) {
+         return (0, ym.d)(this.state, mm)
```

#### 23. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L350-L351` → after: `L209-L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L209-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/302.js#L209-L210) · [Before (L350-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/302.js#L350-L351)

```diff
-       skipBits(mm) {
-         this.pos += mm
+       setGamePackConfirm(mm) {
+         this.confirmGamePack = mm
```

#### 24. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L353-L354` → after: `L212-L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L212-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/302.js#L212-L217) · [Before (L353-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/302.js#L353-L354)

```diff
-       getBitsLeft() {
-         return 8 * this.bytes.length - this.pos
+       subscribe(mm) {
+         return this.listeners.set(mm, null), this.ready.then((() => {
+           this.deliver(mm)
+         })), () => {
+           this.listeners.delete(mm)
+         }
```

#### 25. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L356-L358` → after: `L219-L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L219-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/302.js#L219-L226) · [Before (L356-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/302.js#L356-L358)

```diff
-       clone() {
-         const mm = new dm(this.bytes);
-         return mm.pos = this.pos, mm
+       async setPlayerPack(mm) {
+         const xm = Dm(mm) ? null : mm;
+         this.picks++, this.playerPicked = !0, this.ownChanges++, this.setOwn(xm), this.change({
+           pack: xm,
+           gameSource: null
+         }, !1);
+         const Qm = await this.storePlayerPack(xm);
+         return Qm && this.announce(), Qm
```

#### 26. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L360-L427` → after: `L228-L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L228-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/302.js#L228-L241) · [Before (L360-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/302.js#L360-L427)

```diff
-     }
-   },
-   43696: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       c: () => mH,
-       d: () => Pm,
-       g: () => HH,
-       k: () => wm,
-       o: () => Lm,
-       p: () => Em,
-       s: () => RH,
-       v: () => Im,
-       x: () => Nm,
-       A: () => Ym,
-       D: () => Mm,
-       F: () => Tm,
- ... (52 more removed lines; see GitHub link above)
+       async packForGame(mm, xm, Qm) {
+         let Xm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !0,
+           Om = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+         await this.readyWithin(Math.max(0, (null !== Qm && void 0 !== Qm ? Qm : performance.now() + Km.d) - performance.now()));
+         const nm = ++this.picks,
+           gm = () => this.UF || this.picks !== nm || !Xm(),
+           Ym = () => {
+             this.UF || this.picks !== nm || Xm() || this.usePlayerPack()
+           },
+           ym = (0, am.g)(mm) ? (0, am.p)(mm) : null;
+         if (null === ym) return void this.usePlayerPack();
+         let Fm = null,
+           bm = null;
+         const Dm = function(mm) {
```

#### 27. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L429-L467` → after: `L243-L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L243-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/302.js#L243-L252) · [Before (L429-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/302.js#L429-L467)

```diff
-           1 === Hm ? mm = dm.getUint8(Um) : 2 === Hm ? mm = dm.getUint16(Um, !1) : 3 === Hm ? mm = (0, xm.sb)(dm, Um, !1) : ((0, xm.H)(4 === Hm), mm = dm.getUint32(Um, !1)), Um += Hm, yield {
-             offset: Um,
-             length: mm
-           }, Um += mm
-         }
-       },
-       km = mm => 31 & mm,
-       Rm = mm => {
-         const Hm = [],
-           Um = mm.length;
-         for (let dm = 0; dm < Um; dm++) dm + 2 < Um && 0 === mm[dm] && 0 === mm[dm + 1] && 3 === mm[dm + 2] ? (Hm.push(0, 0), dm += 2) : Hm.push(mm[dm]);
-         return new Uint8Array(Hm)
-       },
-       lm = new Uint8Array([0, 0, 0, 1]),
-       Im = mm => {
-         const Hm = mm.reduce(((mm, Hm) => mm + lm.byteLength + Hm.byteLength), 0),
- ... (23 more removed lines; see GitHub link above)
+           const Qm = new Promise(((Qm, am) => {
+             xm = setTimeout((() => {
+               am(new Error(`no answer in ${mm} ms`))
+             }), mm)
+           }));
+           return Qm.catch((() => {})), {
+             passed: Qm,
+             clear: () => {
+               clearTimeout(xm)
+             }
```

#### 28. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L469-L473` → after: `L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/302.js#L254) · [Before (L469-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/302.js#L469-L473)

```diff
-           Am += Hm, dm.set(Dm, Am), Am += Dm.byteLength
-         }
-         return dm
-       },
-       sm = mm => {
+         }(2e4);
```

#### 29. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L475-L501` → after: `L256-L259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L256-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/302.js#L256-L259) · [Before (L475-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/302.js#L475-L501)

```diff
-           const Hm = [],
-             Um = [],
-             dm = [];
-           for (const xm of bm(mm)) {
-             const Am = mm.subarray(xm.offset, xm.offset + xm.length),
-               Dm = km(Am[0]);
-             Dm === Pm.SPS ? Hm.push(Am) : Dm === Pm.PPS ? Um.push(Am) : Dm === Pm.SPS_EXT && dm.push(Am)
-           }
-           if (0 === Hm.length) return null;
-           if (0 === Um.length) return null;
-           const Am = Hm[0],
-             Dm = Qm(Am);
-           (0, xm.H)(null !== Dm);
-           const Bm = 100 === Dm.profileIdc || 110 === Dm.profileIdc || 122 === Dm.profileIdc || 144 === Dm.profileIdc;
-           return {
-             configurationVersion: 1,
- ... (11 more removed lines; see GitHub link above)
+           const mm = await Promise.race([xm.packKey(ym), Dm.passed]);
+           if (null !== mm && this.onGamePack && this.state.gameSource === mm) return void Ym();
+           if (null !== mm && this.skippedKeys.has(mm) && !Om) return void(this.UF || this.picks !== nm || this.usePlayerPack());
+           Fm = null === mm ? null : await Promise.race([Vm(ym, mm, xm), Dm.passed])
```

#### 30. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L503-L525` → after: `L261-L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L261-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/302.js#L261-L263) · [Before (L503-L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/302.js#L503-L525)

```diff
-           return Am.b._error("Error building AVC Decoder Configuration Record:", Hm), null
-         }
-       },
-       pm = mm => {
-         const Hm = [];
-         Hm.push(mm.configurationVersion), Hm.push(mm.avcProfileIndication), Hm.push(mm.profileCompatibility), Hm.push(mm.avcLevelIndication), Hm.push(252 | 3 & mm.lengthSizeMinusOne), Hm.push(224 | 31 & mm.sequenceParameterSets.length);
-         for (const Um of mm.sequenceParameterSets) {
-           const mm = Um.byteLength;
-           Hm.push(mm >> 8), Hm.push(255 & mm);
-           for (let dm = 0; dm < mm; dm++) Hm.push(Um[dm])
-         }
-         Hm.push(mm.pictureParameterSets.length);
-         for (const Um of mm.pictureParameterSets) {
-           const mm = Um.byteLength;
-           Hm.push(mm >> 8), Hm.push(255 & mm);
-           for (let dm = 0; dm < mm; dm++) Hm.push(Um[dm])
- ... (7 more removed lines; see GitHub link above)
+           const mm = !this.UF && this.picks === nm && this.holdsOtherGamePack(ym);
+           this.host.warn(`the texture pack of ${ym} didn't load: ${mm?"the player's own shows":"the pack in play stays"}`, tm), mm && this.usePlayerPack(), Ym(), bm = {
+             error: tm
```

#### 31. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L527-L530` → after: `L265-L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L265-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/302.js#L265-L286) · [Before (L527-L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/302.js#L527-L530)

```diff
-         }
-         return new Uint8Array(Hm)
-       },
-       Mm = mm => {
+         } finally {
+           Dm.clear()
+         }
+         if (null !== bm) return void(gm() || this.isUsingCustomGameTexturePack(ym) || !await this.retryAfterFailure(ym, bm.error) || gm() || await this.packForGame(mm, xm, void 0, Xm, Om));
+         if (gm()) return void Ym();
+         null !== Fm && (0, cm.f)(Fm.pack) && (this.host.warn(`the texture pack of ${ym} names files on other sites: the player's own shows`, null), Fm = null);
+         const um = null !== Fm && null !== this.playerPack && (0, em.e)(Fm.pack, this.playerPack),
+           Pm = null === Fm || um || await this.confirmed(Fm.pack, ym) ? null : Fm.key;
+         gm() ? Ym() : (null !== Pm && (this.skippedKeys.add(Pm), Fm = null), null === Fm ? this.usePlayerPack() : (this.skippedKeys.delete(Fm.key), this.onGamePack = !0, this.change({
+           pack: Fm.pack,
+           gameSource: Fm.key
+         }, !0)))
+       }
+       endGamePack() {
+         this.picks++, this.usePlayerPack()
+       }
+ ... (6 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L532-L577` → after: `L288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/302.js#L288) · [Before (L532-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/302.js#L532-L577)

```diff
-           const Hm = (0, xm.dd)(mm);
-           let Um = 0;
-           const dm = Hm.getUint8(Um++),
-             Am = Hm.getUint8(Um++),
-             Dm = Hm.getUint8(Um++),
-             Bm = Hm.getUint8(Um++),
-             Pm = 3 & Hm.getUint8(Um++),
-             Lm = 31 & Hm.getUint8(Um++),
-             Fm = [];
-           for (let xm = 0; xm < Lm; xm++) {
-             const dm = Hm.getUint16(Um, !1);
-             Um += 2, Fm.push(mm.subarray(Um, Um + dm)), Um += dm
-           }
-           const hm = Hm.getUint8(Um++),
-             bm = [];
-           for (let xm = 0; xm < hm; xm++) {
- ... (30 more removed lines; see GitHub link above)
+           return await Qm(mm, xm)
```

#### 33. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L579-L645` → after: `L290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/302.js#L290) · [Before (L579-L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/302.js#L579-L645)

```diff
-           return Am.b._error("Error deserializing AVC Decoder Configuration Record:", Hm), null
-         }
-       },
-       Km = {
-         1: {
-           num: 1,
-           den: 1
-         },
-         2: {
-           num: 12,
-           den: 11
-         },
-         3: {
-           num: 10,
-           den: 11
-         },
- ... (51 more removed lines; see GitHub link above)
+           return this.host.warn(`the texture pack prompt of ${xm} failed: the pack is skipped`, am), !1
```

#### 34. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L647-L648` → after: `L292-L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L292-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/302.js#L292-L296) · [Before (L647-L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/302.js#L647-L648)

```diff
-       },
-       Qm = mm => {
+       }
+       async retryAfterFailure(mm, xm) {
+         var Qm;
+         const am = null === (Qm = this.confirmGamePack) || void 0 === Qm ? void 0 : Qm.failed;
+         if (void 0 === am) return !1;
```

#### 35. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L650-L776` → after: `L298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/302.js#L298) · [Before (L650-L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/302.js#L650-L776)

```diff
-           const Hm = Rm(mm),
-             Um = new Fm.c(Hm);
-           Um.skipBits(1), Um.skipBits(2);
-           if (7 !== Um.readBits(5)) return null;
-           const Am = Um.readAlignedByte(),
-             Dm = Um.readAlignedByte(),
-             Bm = Um.readAlignedByte();
-           (0, xm.vc)(Um);
-           let Pm = 1,
-             Lm = 0,
-             hm = 0,
-             bm = 0;
-           if (100 === Am || 110 === Am || 122 === Am || 244 === Am || 44 === Am || 83 === Am || 86 === Am || 118 === Am || 128 === Am) {
-             Pm = (0, xm.vc)(Um), 3 === Pm && (bm = Um.readBits(1)), Lm = (0, xm.vc)(Um), hm = (0, xm.vc)(Um), Um.skipBits(1);
-             if (Um.readBits(1))
-               for (let mm = 0; mm < (3 !== Pm ? 8 : 12); mm++) {
- ... (111 more removed lines; see GitHub link above)
+           return await am(mm, xm)
```

#### 36. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L778-L790` → after: `L300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/302.js#L300) · [Before (L778-L790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/302.js#L778-L790)

```diff
-           return Am.b._error("Error parsing AVC SPS:", Hm), null
-         }
-       },
-       qm = mm => {
-         const Hm = (0, xm.vc)(mm);
-         mm.skipBits(4), mm.skipBits(4);
-         for (let Um = 0; Um <= Hm; Um++)(0, xm.vc)(mm), (0, xm.vc)(mm), mm.skipBits(1);
-         mm.skipBits(5), mm.skipBits(5), mm.skipBits(5), mm.skipBits(5)
-       },
-       cm = (mm, Hm) => {
-         if (Hm.description) {
-           const Um = 3 & (0, xm.fd)(Hm.description)[21];
-           return am(mm, Um + 1)
+           return this.host.warn(`the texture pack failure prompt of ${mm} failed: the pack is skipped`, xm), !1
```

#### 37. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L792-L795` → after: `L302-L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L302-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/302.js#L302-L308) · [Before (L792-L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/302.js#L792-L795)

```diff
-         return bm(mm)
-       },
-       Xm = mm => mm >> 1 & 63,
-       tm = mm => {
+       }
+       async readPlayerPack() {
+         let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
+         if (null !== mm && this.ownAnnouncements.delete(mm)) return;
+         await this.ready;
+         const xm = this.ownChanges;
+         let Qm;
```

#### 38. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L797-L937` → after: `L310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/302.js#L310) · [Before (L797-L937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/302.js#L797-L937)

```diff
-           const Hm = [],
-             Um = [],
-             dm = [],
-             Dm = [];
-           for (const xm of bm(mm)) {
-             const Am = mm.subarray(xm.offset, xm.offset + xm.length),
-               Bm = Xm(Am[0]);
-             Bm === Lm.VPS_NUT ? Hm.push(Am) : Bm === Lm.SPS_NUT ? Um.push(Am) : Bm === Lm.PPS_NUT ? dm.push(Am) : Bm !== Lm.PREFIX_SEI_NUT && Bm !== Lm.SUFFIX_SEI_NUT || Dm.push(Am)
-           }
-           if (0 === Um.length || 0 === dm.length) return null;
-           const Bm = (mm => {
-             try {
-               const Hm = new Fm.c(Rm(mm));
-               Hm.skipBits(16), Hm.readBits(4);
-               const Um = Hm.readBits(3),
-                 dm = Hm.readBits(1),
- ... (125 more removed lines; see GitHub link above)
+           Qm = await this.host.store.getItem(nm.b, !0)
```

#### 39. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L939-L1061` → after: `L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/302.js#L312) · [Before (L939-L1061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/302.js#L939-L1061)

```diff
-           return Am.b._error("Error building HEVC Decoder Configuration Record:", Hm), null
-         }
-       },
-       jm = (mm, Hm) => {
-         const Um = mm.readBits(2),
-           dm = mm.readBits(1),
-           xm = mm.readBits(5);
-         let Am = 0;
-         for (let Fm = 0; Fm < 32; Fm++) Am = Am << 1 | mm.readBits(1);
-         const Dm = new Uint8Array(6);
-         for (let Fm = 0; Fm < 6; Fm++) Dm[Fm] = mm.readBits(8);
-         const Bm = mm.readBits(8),
-           Pm = [],
-           Lm = [];
-         for (let Fm = 0; Fm < Hm; Fm++) Pm.push(mm.readBits(1)), Lm.push(mm.readBits(1));
-         if (Hm > 0)
- ... (107 more removed lines; see GitHub link above)
+           return void this.host.warn("the stored texture pack didn't read again: the pack in play stays", Xm)
```

#### 40. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L1063-L1065` → after: `L314-L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L314-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/302.js#L314-L366) · [Before (L1063-L1065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/302.js#L1063-L1065)

```diff
-         return new Uint8Array(Hm)
-       },
-       Tm = mm => {
+         if (this.UF || this.ownChanges !== xm) return;
+         const am = um(Qm);
+         (0, em.g)(am, this.playerPack) || (this.ownChanges++, this.setOwn(am), this.onGamePack || this.change({
+           pack: am,
+           gameSource: null
+         }, !1))
+       }
+       joinedWithout() {
+         this.picks++
+       }
+       dispose() {
+         this.UF = !0, this.listeners.clear()
+       }
+       async readStored() {
+         const {
+           store: mm,
+ ... (37 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L1067-L1129` → after: `L368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/302.js#L368) · [Before (L1067-L1129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/302.js#L1067-L1129)

```diff
-           const Hm = (0, xm.dd)(mm);
-           let Um = 0;
-           const dm = Hm.getUint8(Um++),
-             Am = Hm.getUint8(Um++),
-             Dm = Am >> 6 & 3,
-             Bm = Am >> 5 & 1,
-             Pm = 31 & Am,
-             Lm = Hm.getUint32(Um, !1);
-           Um += 4;
-           const Fm = mm.subarray(Um, Um + 6);
-           Um += 6;
-           const hm = Hm.getUint8(Um++),
-             bm = (15 & Hm.getUint8(Um++)) << 8 | Hm.getUint8(Um++),
-             am = 3 & Hm.getUint8(Um++),
-             km = 3 & Hm.getUint8(Um++),
-             Rm = 7 & Hm.getUint8(Um++),
- ... (47 more removed lines; see GitHub link above)
+           am = um(await this.host.fetchLatest(xm))
```

#### 42. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L1131-L1350` → after: `L370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/302.js#L370) · [Before (L1131-L1350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/302.js#L1131-L1350)

```diff
-           return Am.b._error("Error deserializing HEVC Decoder Configuration Record:", Hm), null
-         }
-       };
-     var em;
-     ! function(mm) {
-       mm[mm.audAllowed = 0] = "audAllowed", mm[mm.beforeFirstVcl = 1] = "beforeFirstVcl", mm[mm.afterFirstVcl = 2] = "afterFirstVcl", mm[mm.eoBitstreamAllowed = 3] = "eoBitstreamAllowed", mm[mm.noMoreDataAllowed = 4] = "noMoreDataAllowed"
-     }(em || (em = {}));
-     const Sm = {
-         1: {
-           colourPrimaries: 5,
-           transferCharacteristics: 6,
-           matrixCoefficients: 5
-         },
-         2: {
-           colourPrimaries: 1,
-           transferCharacteristics: 1,
- ... (204 more removed lines; see GitHub link above)
+           return void this.host.warn(`texture pack ${xm} didn't update to version ${Qm}`, Om)
```

#### 43. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L1352-L1359` → after: `L372-L386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L372-L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/302.js#L372-L386) · [Before (L1352-L1359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/302.js#L1352-L1359)

```diff
-       },
-       Wm = [480, 960, 1920, 2880, 480, 960, 1920, 2880, 480, 960, 1920, 2880, 480, 960, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960],
-       Om = mm => {
-         const Hm = mm[0] >> 3,
-           Um = 3 & mm[0];
-         let dm;
-         return dm = 0 === Um ? 1 : 1 === Um || 2 === Um ? 2 : 63 & mm[1], {
-           durationInSamples: Wm[Hm] * dm
+         null === am || this.UF || this.playerPack !== mm || (this.ownChanges++, this.setOwn(am), this.onGamePack || this.change({
+           pack: am,
+           gameSource: null
+         }, !1), await this.storePlayerPack(am) && this.announce())
+       }
+       announce() {
+         const mm = (0, gm.e)();
+         null !== mm && this.ownAnnouncements.add(mm)
+       }
+       setOwn(mm) {
+         this.playerPack = mm;
+         for (const Qm of [...this.ownListeners]) try {
+           Qm()
+         } catch (xm) {
+           this.host.warn("a texture pack listener threw", xm)
```

#### 44. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L1361-L1389` → after: `L388-L399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L388-L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/302.js#L388-L399) · [Before (L1361-L1389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/302.js#L1361-L1389)

```diff
-       },
-       fm = mm => {
-         if (mm.length < 7) throw new Error("Setup header is too short.");
-         if (5 !== mm[0]) throw new Error("Wrong packet type in Setup header.");
-         if ("vorbis" !== String.fromCharCode(...mm.slice(1, 7))) throw new Error("Invalid packet signature in Setup header.");
-         const Hm = mm.length,
-           Um = new Uint8Array(Hm);
-         for (let Fm = 0; Fm < Hm; Fm++) Um[Fm] = mm[Hm - 1 - Fm];
-         const dm = new Fm.c(Um);
-         let xm = 0;
-         for (; dm.getBitsLeft() > 97;)
-           if (1 === dm.readBits(1)) {
-             xm = dm.pos;
-             break
-           } if (0 === xm) throw new Error("Invalid Setup header: framing bit not found.");
-         let Am = 0,
- ... (13 more removed lines; see GitHub link above)
+       }
+       usePlayerPack() {
+         this.onGamePack && this.change({
+           pack: this.playerPack,
+           gameSource: null
+         }, !1)
+       }
+       async storePlayerPack(mm) {
+         try {
+           return null === mm ? (await this.host.store.removeItem(nm.b), !0) : await this.host.store.setItem(nm.b, mm)
+         } catch (xm) {
+           return this.host.warn("the texture pack wasn't stored: it shows until the page reloads", xm), !1
```

#### 45. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L1391-L1398` → after: `L401-L405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L401-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/302.js#L401-L405) · [Before (L1391-L1398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/302.js#L1391-L1398)

```diff
-         if (!Dm) throw new Error("Invalid Setup header: mode header not found.");
-         if (Bm > 63) throw new Error(`Unsupported mode count: ${Bm}.`);
-         const Pm = Bm;
-         dm.pos = 0, dm.skipBits(xm);
-         const Lm = Array(Pm).fill(0);
-         for (let Fm = Pm - 1; Fm >= 0; Fm--) dm.skipBits(40), Lm[Fm] = dm.readBits(1);
-         return {
-           modeBlockflags: Lm
+       }
+       change(mm, xm) {
+         if (!this.UF) {
+           this.changes++, this.onGamePack = xm, this.state = mm;
+           for (const mm of [...this.listeners.keys()]) this.deliver(mm)
```

#### 46. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L1400-L1477` → after: `L407-L414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L407-L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/302.js#L407-L414) · [Before (L1400-L1477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/302.js#L1400-L1477)

```diff
-       },
-       Gm = (mm, Hm, Um) => {
-         switch (mm) {
-           case "avc":
-             for (const mm of ((mm, Hm) => {
-                 if (Hm.description) {
-                   const Um = 3 & (0, xm.fd)(Hm.description)[4];
-                   return am(mm, Um + 1)
-                 }
-                 return bm(mm)
-               })(Um, Hm)) {
-               const Hm = Um[mm.offset],
-                 dm = km(Hm);
-               if (dm >= Pm.NON_IDR_SLICE && dm <= Pm.SLICE_DPC) return "delta";
-               if (dm === Pm.IDR) return "key";
-               if (dm === Pm.SEI && !(0, xm.Cb)()) {
- ... (62 more removed lines; see GitHub link above)
+       }
+       deliver(mm) {
+         if (!this.UF && this.listeners.has(mm) && this.listeners.get(mm) !== this.state) {
+           this.listeners.set(mm, this.state);
+           try {
+             mm(this.state)
+           } catch (xm) {
+             this.host.warn("a texture pack listener threw", xm)
```

#### 47. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L1485-L2897` → after: `L425-L431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L425-L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/302.js#L425-L431) · [Before (L1485-L2897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/302.js#L1485-L2897)

```diff
-     var wm;
-     ! function(mm) {
-       mm[mm.STREAMINFO = 0] = "STREAMINFO", mm[mm.VORBIS_COMMENT = 4] = "VORBIS_COMMENT", mm[mm.PICTURE = 6] = "PICTURE"
-     }(wm || (wm = {}));
-     const Ym = (mm, Hm, Um) => {
-         const dm = [mm],
-           Am = xm.$c.encode(hm.b);
-         let Dm = new Uint8Array(4 + Am.length),
-           Bm = new DataView(Dm.buffer);
-         Bm.setUint32(0, Am.length, !0), Dm.set(Am, 4), dm.push(Dm);
-         const Pm = [],
-           Lm = (mm, Hm) => {
-             const Um = `${mm}=${Hm}`,
-               Am = xm.$c.encode(Um);
-             Dm = new Uint8Array(4 + Am.length), Bm = new DataView(Dm.buffer), Bm.setUint32(0, Am.length, !0), Dm.set(Am, 4), dm.push(Dm), Pm.push(mm)
-           };
- ... (1397 more removed lines; see GitHub link above)
+       const Xm = await Qm.packKey(mm);
+       if (null === Xm) return null;
+       const Om = (0, Ym.c)(await Qm.fetchPack(Xm));
+       if (null === Om) throw new Error(`no texture pack at ${Xm}`);
+       return {
+         pack: Om,
+         key: Xm
```

#### 48. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L2900-L2952` → after: `L434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/302.js#L434) · [Before (L2900-L2952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/302.js#L2900-L2952)

```diff
-     const Dm = mm => {
-         if (!mm || "object" !== typeof mm) throw new TypeError("tags must be an object.");
-         if (void 0 !== mm.title && "string" !== typeof mm.title) throw new TypeError("tags.title, when provided, must be a string.");
-         if (void 0 !== mm.description && "string" !== typeof mm.description) throw new TypeError("tags.description, when provided, must be a string.");
-         if (void 0 !== mm.artist && "string" !== typeof mm.artist) throw new TypeError("tags.artist, when provided, must be a string.");
-         if (void 0 !== mm.album && "string" !== typeof mm.album) throw new TypeError("tags.album, when provided, must be a string.");
-         if (void 0 !== mm.albumArtist && "string" !== typeof mm.albumArtist) throw new TypeError("tags.albumArtist, when provided, must be a string.");
-         if (void 0 !== mm.trackNumber && (!Number.isInteger(mm.trackNumber) || mm.trackNumber <= 0)) throw new TypeError("tags.trackNumber, when provided, must be a positive integer.");
-         if (void 0 !== mm.tracksTotal && (!Number.isInteger(mm.tracksTotal) || mm.tracksTotal <= 0)) throw new TypeError("tags.tracksTotal, when provided, must be a positive integer.");
-         if (void 0 !== mm.discNumber && (!Number.isInteger(mm.discNumber) || mm.discNumber <= 0)) throw new TypeError("tags.discNumber, when provided, must be a positive integer.");
-         if (void 0 !== mm.discsTotal && (!Number.isInteger(mm.discsTotal) || mm.discsTotal <= 0)) throw new TypeError("tags.discsTotal, when provided, must be a positive integer.");
-         if (void 0 !== mm.genre && "string" !== typeof mm.genre) throw new TypeError("tags.genre, when provided, must be a string.");
-         if (void 0 !== mm.date && (!(mm.date instanceof Date) || Number.isNaN(mm.date.getTime()))) throw new TypeError("tags.date, when provided, must be a valid Date.");
-         if (void 0 !== mm.beatsPerMinute && (!Number.isInteger(mm.beatsPerMinute) || mm.beatsPerMinute <= 0)) throw new TypeError("tags.beatsPerMinute, when provided, must be a positive integer.");
-         if (void 0 !== mm.lyrics && "string" !== typeof mm.lyrics) throw new TypeError("tags.lyrics, when provided, must be a string.");
-         if (void 0 !== mm.images) {
- ... (37 more removed lines; see GitHub link above)
+ 
```

#### 49. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L2954-L3597` → after: `L436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/302.js#L436) · [Before (L2954-L3597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/302.js#L2954-L3597)

```diff
-       if (!mm) throw new Error("Assertion failed.")
-     }
-     Um.d(Hm, {
-       $b: () => fm,
-       $c: () => tm,
-       A: () => wm,
-       Ac: () => Tm,
-       B: () => XH,
-       Bb: () => zm,
-       Cb: () => aH,
-       D: () => vH,
-       Db: () => RH,
-       Dc: () => hm,
-       Eb: () => hH,
-       Ec: () => im,
-       G: () => gm,
- ... (628 more removed lines; see GitHub link above)
+       return null === mm || mm.metaData.id === Xm.e
```

#### 50. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L3599-L3632` → after: `L438-L441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L438-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/302.js#L438-L441) · [Before (L3599-L3632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/302.js#L3599-L3632)

```diff
-     const Lm = (mm, Hm) => {
-         if (mm.filePos < mm.start || mm.filePos + Hm > mm.end) throw new RangeError(`Tried reading [${mm.filePos}, ${mm.filePos+Hm}), but slice is [${mm.start}, ${mm.end}). This is likely an internal error, please report it alongside the file that caused it.`)
-       },
-       Fm = (mm, Hm) => {
-         Lm(mm, Hm);
-         const Um = mm.bytes.subarray(mm.bufferPos, mm.bufferPos + Hm);
-         return mm.bufferPos += Hm, Um
-       };
-     var hm, bm;
-     ! function(mm) {
-       mm[mm.Unsynchronisation = 128] = "Unsynchronisation", mm[mm.ExtendedHeader = 64] = "ExtendedHeader", mm[mm.ExperimentalIndicator = 32] = "ExperimentalIndicator", mm[mm.Footer = 16] = "Footer"
-     }(hm || (hm = {})),
-     function(mm) {
-       mm[mm.ISO_8859_1 = 0] = "ISO_8859_1", mm[mm.UTF_16_WITH_BOM = 1] = "UTF_16_WITH_BOM", mm[mm.UTF_16_BE_NO_BOM = 2] = "UTF_16_BE_NO_BOM", mm[mm.UTF_8 = 3] = "UTF_8"
-     }(bm || (bm = {}));
-     var am = Um(43676);
- ... (18 more removed lines; see GitHub link above)
+ 
+     function um(mm) {
+       const xm = (0, Ym.c)(mm);
+       return Dm(xm) ? null : xm
```

#### 51. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L3634-L3684` → after: `L443-L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L443-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/302.js#L443-L449) · [Before (L3634-L3684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/302.js#L3634-L3684)

```diff
-     var Rm = Um(43696),
-       lm = Um(43689);
-     var Im = Um(43711),
-       Nm = Um(43707);
-     class sm {
-       constructor(mm) {
-         this.writer = mm, this.helper = new Uint8Array(8), this.helperView = new DataView(this.helper.buffer), this.offsets = new WeakMap
-       }
-       writeU32(mm) {
-         this.helperView.setUint32(0, mm, !1), this.writer.write(this.helper.subarray(0, 4))
-       }
-       writeU64(mm) {
-         this.helperView.setUint32(0, Math.floor(mm / 2 ** 32), !1), this.helperView.setUint32(4, mm, !1), this.writer.write(this.helper.subarray(0, 8))
-       }
-       writeAscii(mm) {
-         for (let Hm = 0; Hm < mm.length; Hm++) this.helperView.setUint8(Hm % 8, mm.charCodeAt(Hm)), Hm % 8 === 7 && this.writer.write(this.helper);
- ... (35 more removed lines; see GitHub link above)
+     async function Pm(mm) {
+       let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Om.c;
+       if (null === mm.pack) return null;
+       const {
+         packAssets: am
+       } = await Qm.e(63).then((() => Qm(66814)));
+       return am(mm, xm)
```

#### 52. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L3686-L8303` → after: `L451-L458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L451-L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/302.js#L451-L458) · [Before (L3686-L8303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/302.js#L3686-L8303)

```diff
-     const pm = new Uint8Array(8),
-       Mm = new DataView(pm.buffer),
-       Km = mm => [(mm % 256 + 256) % 256],
-       Qm = mm => (Mm.setUint16(0, mm, !1), [pm[0], pm[1]]),
-       qm = mm => (Mm.setInt16(0, mm, !1), [pm[0], pm[1]]),
-       cm = mm => (Mm.setUint32(0, mm, !1), [pm[1], pm[2], pm[3]]),
-       Xm = mm => (Mm.setUint32(0, mm, !1), [pm[0], pm[1], pm[2], pm[3]]),
-       tm = mm => (Mm.setInt32(0, mm, !1), [pm[0], pm[1], pm[2], pm[3]]),
-       jm = mm => (Mm.setUint32(0, Math.floor(mm / 2 ** 32), !1), Mm.setUint32(4, mm, !1), [pm[0], pm[1], pm[2], pm[3], pm[4], pm[5], pm[6], pm[7]]),
-       Zm = mm => (Mm.setInt32(0, Math.floor(mm / 2 ** 32), !1), Mm.setUint32(4, mm, !1), [pm[0], pm[1], pm[2], pm[3], pm[4], pm[5], pm[6], pm[7]]),
-       Cm = mm => (Mm.setInt16(0, 256 * mm, !1), [pm[0], pm[1]]),
-       nm = mm => (Mm.setInt32(0, 65536 * mm, !1), [pm[0], pm[1], pm[2], pm[3]]),
-       om = mm => (Mm.setInt32(0, 2 ** 30 * mm, !1), [pm[0], pm[1], pm[2], pm[3]]),
-       zm = (mm, Hm) => {
-         const Um = [];
-         let dm = mm;
- ... (4602 more removed lines; see GitHub link above)
+ 
+     function tm(mm) {
+       const xm = (0, nm.t)();
+       return null === xm ? () => {} : (xm.onmessage = xm => {
+         mm.readPlayerPack((0, gm.g)(xm.data))
+       }, () => {
+         xm.close()
+       })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/303.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/303.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a)

#### 1. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/303.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/303.js#L4)

```diff
-   44658: (mm, Hm, Um) => {
+   39997: (mm, xm, Qm) => {
```

#### 2. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L6` → after: `L6-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/303.js#L6-L9) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/303.js#L6)

```diff
-       default: () => Am
+       packDisplayName: () => Vm,
+       packModelMessage: () => Dm,
+       packModelSummary: () => Pm,
+       refusedPackModels: () => um
```

#### 3. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L8-L9` → after: `L11-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L11-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/303.js#L11-L18) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/303.js#L8-L9)

```diff
-     var dm = Um(42325),
-       xm = Um.n(dm);
+     var am = Qm(6857),
+       Xm = Qm(6863);
+     const Om = "DRACO",
+       nm = 0,
+       gm = 1,
+       Ym = 0,
+       cm = 1,
+       Km = 32768;
```

#### 4. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L11-L17` → after: `L20-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L20-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/303.js#L20-L39) · [Before (L11-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/303.js#L11-L17)

```diff
-     function Am() {
-       return xm()('/*! For license information please see replayMoments.worker.74e1ce41.worker.js.LICENSE.txt */\n(()=>{var mm={9:(mm,Hm,Um)=>{var dm=Um(18),xm=Um(35);mm.exports={Protocol:dm.Service,assemble:dm.assembleProtocol},xm.copyOwnProperties(dm,mm.exports)},18:(mm,Hm,Um)= … [truncated]
-     }
-   },
-   42325: mm => {
-     mm.exports = function(mm, Hm, Um, dm) {
-       var xm = self || window;
+     function ym(mm) {
+       const xm = new DataView(mm.buffer, mm.byteOffset, mm.byteLength);
+       let Qm = 0;
+       const am = () => {
+           if (Qm >= mm.byteLength) throw new RangeError("past the stream");
+           return mm[Qm++]
+         },
+         Xm = () => {
+           if (Qm + 4 > mm.byteLength) throw new RangeError("past the stream");
+           const am = xm.getUint32(Qm, !0);
+           return Qm += 4, am
+         },
+         ym = () => {
+           let mm = 0;
+           for (let xm = 0; xm < 35; xm += 7) {
+             const Qm = am();
+ ... (4 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L19-L24` → after: `L41-L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L41-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/303.js#L41-L81) · [Before (L19-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/303.js#L19-L24)

```diff
-         try {
-           var Am;
-           try {
-             Am = new xm.Blob([mm])
-           } catch (Lm) {
-             (Am = new(xm.BlobBuilder || xm.WebKitBlobBuilder || xm.MozBlobBuilder || xm.MSBlobBuilder)).append(mm), Am = Am.getBlob()
+         for (let mm = 0; mm < Om.length; mm++)
+           if (am() !== Om.charCodeAt(mm)) return null;
+         const xm = am(),
+           em = am(),
+           Fm = am(),
+           bm = am(),
+           Vm = am() | am() << 8;
+         if (2 !== xm) return null;
+         0 !== (Vm & Km) && function(mm, xm, Qm) {
+           const am = () => {
+               xm(Qm())
+             },
+             Xm = () => {
+               let Qm = 1,
+                 Xm = !0;
+               for (; Qm > 0;) {
+ ... (25 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L33-L35` → after: `L84-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L84-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/303.js#L84-L93) · [Before (L33-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/303.js#L33-L35)

```diff
-       } catch (Lm) {
-         if (!dm) throw Error("Inline worker is not supported");
-         return new xm[Hm](dm, Um)
+         if (bm !== cm) return null;
+         am(), em < 2 && ym();
+         const um = ym();
+         return {
+           faces: ym(),
+           vertices: um,
+           minor: em
+         }
+       } catch {
+         return null
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/304.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/304.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc)

#### 1. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L4-L12` → after: `L5-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L5-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/304.js#L5-L8) · [Before (L4-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/304.js#L4-L12)

```diff
-   42327: (mm, Hm, Um) => {
-     Um.r(Hm), Um.d(Hm, {
-       CAPPED_COUNTS_VISIT_CAP: () => Am,
-       reportCappedWasmFailure: () => Pm,
-       reportUncappedWasmFailure: () => Bm,
-       reportWasmCrash: () => xm,
-       reportWasmFailure: () => Dm
-     });
-     var dm = Um(2483);
+   43182: (mm, xm, Qm) => {
+     function am() {
+       return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
+     }
```

#### 2. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L15` → after: `L11-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L11-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/304.js#L11-L60) · [Before (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/304.js#L15)

```diff
-       (0, dm.reportClientError)("wasm_load", mm.message, mm.code)
+       return mm instanceof Uint8Array && (!am() || !Buffer.isBuffer(mm))
+     }
+ 
+     function Om(mm) {
+       return mm instanceof ArrayBuffer
+     }
+ 
+     function nm(mm) {
+       return !!am() && Buffer.isBuffer(mm)
+     }
+     var gm = Qm(43188).d,
+       Ym = Qm(43196).c,
+       cm = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
+     xm.c = function(mm) {
+       if (!Xm(mm) && !Om(mm) && !nm(mm)) throw new TypeError(cm);
+       var xm = !1,
+ ... (34 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L20-L22` → after: `L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/304.js#L64) · [Before (L20-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/304.js#L20-L22)

```diff
-       (0, dm.reportClientError)(mm, Hm, Um, !1, dm.MAX_ERRORS_PER_VISIT, {
-         context: xm
-       })
+       return am < 12 && Qm < 2048 ? (mm[xm] = 1 + (am - 4 << 2) + (Qm >>> 8 << 5), mm[xm + 1] = 255 & Qm, xm + 2) : (mm[xm] = 2 + (am - 1 << 2), mm[xm + 1] = 255 & Qm, mm[xm + 2] = Qm >>> 8, xm + 3)
```

#### 4. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L26-L28` → after: `L68-L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L68-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/304.js#L68-L133) · [Before (L26-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/304.js#L26-L28)

```diff
-       (0, dm.reportClientError)(mm, Hm, Um, !1, 1 / 0, {
-         context: xm
-       })
+       for (; am >= 68;) xm = gm(mm, xm, Qm, 64), am -= 64;
+       return am > 64 && (xm = gm(mm, xm, Qm, 60), am -= 60), gm(mm, xm, Qm, am)
+     }
+ 
+     function cm(mm, xm, gm, cm, Km) {
+       for (var ym = 1; 1 << ym <= gm && ym <= 14;) ym += 1;
+       var em = 32 - (ym -= 1);
+       "undefined" === typeof Qm[ym] && (Qm[ym] = new Uint16Array(1 << ym));
+       var Fm, bm = Qm[ym];
+       for (Fm = 0; Fm < bm.length; Fm++) bm[Fm] = 0;
+       var Vm, Dm, um, Pm, tm, Jm, Am, Zm, km, om, Sm = xm + gm,
+         Tm = xm,
+         rm = xm,
+         dm = !0;
+       if (gm >= 15)
+         for (Vm = Sm - 15, um = am(Xm(mm, xm += 1), em); dm;) {
+ ... (50 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L32-L34` → after: `L137-L8303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L137-L8303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/304.js#L137-L8303) · [Before (L32-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/304.js#L32-L34)

```diff
-       (0, dm.reportClientError)(mm, Hm, Um, !1, Am, {
-         context: xm
-       })
+       var Xm;
+       for (Xm = 0; Xm < am; Xm++) mm[xm + Xm] = mm[xm - Qm + Xm]
+     }
+ 
+     function Om(mm) {
+       this.array = mm, this.pos = 0
+     }
+     Om.prototype.readUncompressedLength = function() {
+       for (var mm, xm, Qm = 0, am = 0; am < 32 && this.pos < this.array.length;) {
+         if (mm = this.array[this.pos], this.pos += 1, (xm = 127 & mm) << am >>> am !== xm) return -1;
+         if (Qm |= xm << am, mm < 128) return Qm;
+         am += 7
+       }
+       return -1
+     }, Om.prototype.uncompressToBuffer = function(mm) {
+       for (var xm, Om, nm, gm, Ym = this.array, cm = Ym.length, Km = this.pos, ym = 0; Km < Ym.length;)
+ ... (8151 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/305.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/305.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e)

#### 1. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L4-L8` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/305.js#L4-L6) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/305.js#L4-L8)

```diff
-   42335: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       b: () => dm,
-       e: () => xm,
-       h: () => Am
+   44297: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       default: () => Om
```

#### 2. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L10-L226` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/305.js#L8-L9) · [Before (L10-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/305.js#L10-L226)

```diff
-     const dm = 1024,
-       xm = 1024 * dm;
- 
-     function Am(mm) {
-       return (mm / xm).toFixed(1)
-     }
-   },
-   42589: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       b: () => Zm,
-       f: () => fm,
-       h: () => Om,
-       l: () => Wm,
-       n: () => em,
-       r: () => Vm,
-       t: () => ym
- ... (201 more removed lines; see GitHub link above)
+     var am = Qm(41921),
+       Xm = Qm.n(am);
```

#### 3. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L229-L234` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/305.js#L12) · [Before (L229-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/305.js#L229-L234)

```diff
-       var mm;
-       return (null !== (mm = zm) && void 0 !== mm ? mm : Tm()).basis
-     }
- 
-     function fm(mm, Hm) {
-       return mm.setChunkCap(Hm.chunkCap)
+       return Xm()('/*! For license information please see replayMoments.worker.b242b5b4.worker.js.LICENSE.txt */\n(()=>{var mm={12:(mm,xm,Qm)=>{var am=Qm(19),Xm=Qm(43);mm.exports={Protocol:am.Service,assemble:am.assembleProtocol},Xm.copyOwnProperties(am,mm.exports)},19:(mm,xm,Qm) … [truncated]
```

#### 4. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L237-L307` → after: `L15-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L15-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/305.js#L15-L31) · [Before (L237-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/305.js#L237-L307)

```diff
-   42602: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       c: () => hm,
-       d: () => Dm,
-       g: () => Fm,
-       i: () => Lm
-     });
-     var dm = Um(42335);
-     const xm = 216 * dm.e,
-       Am = 92 * dm.b,
-       Dm = 64 * dm.e,
-       Bm = 136 * dm.e,
-       Pm = 16 * dm.e;
- 
-     function Lm() {
-       var mm, Hm;
- ... (55 more removed lines; see GitHub link above)
+   41921: mm => {
+     mm.exports = function(mm, xm, Qm, am) {
+       var Xm = self || window;
+       try {
+         try {
+           var Om;
+           try {
+             Om = new Xm.Blob([mm])
+           } catch (cm) {
+             (Om = new(Xm.BlobBuilder || Xm.WebKitBlobBuilder || Xm.MozBlobBuilder || Xm.MSBlobBuilder)).append(mm), Om = Om.getBlob()
+           }
+           var nm = Xm.URL || Xm.webkitURL,
+             gm = nm.createObjectURL(Om),
+             Ym = new Xm[xm](gm, Qm);
+           return nm.revokeObjectURL(gm), Ym
+         } catch (cm) {
+ ... (1 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/306.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/306.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2)

#### 1. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L4-L8` → after: `L4-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/306.js#L4-L10) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/306.js#L4-L8)

```diff
-   42335: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       b: () => dm,
-       e: () => xm,
-       h: () => Am
+   41923: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       CAPPED_COUNTS_VISIT_CAP: () => Om,
+       reportCappedWasmFailure: () => Ym,
+       reportUncappedWasmFailure: () => gm,
+       reportWasmCrash: () => Xm,
+       reportWasmFailure: () => nm
```

#### 2. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L10-L11` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/306.js#L12) · [Before (L10-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/306.js#L10-L11)

```diff
-     const dm = 1024,
-       xm = 1024 * dm;
+     var am = Qm(2469);
```

#### 3. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L14` → after: `L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/306.js#L15) · [Before (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/306.js#L14)

```diff
-       return (mm / xm).toFixed(1)
+       (0, am.reportClientError)("wasm_load", mm.message, mm.code)
```

#### 4. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L16-L29` → after: `L17-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L17-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/306.js#L17-L22) · [Before (L16-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/306.js#L16-L29)

```diff
-   },
-   42680: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       b: () => dm,
-       d: () => Fm,
-       g: () => Dm,
-       j: () => xm,
-       l: () => Bm,
-       m: () => Lm
-     });
-     class dm extends Error {
-       constructor() {
-         super(...arguments), this.name = "CoreCorruption"
-       }
+     const Om = am.MAX_ERRORS_PER_VISIT - 4;
+ 
+     function nm(mm, xm, Qm, Xm) {
+       (0, am.reportClientError)(mm, xm, Qm, !1, am.MAX_ERRORS_PER_VISIT, {
+         context: Xm
+       })
```

#### 5. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L32-L39` → after: `L25-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L25-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/306.js#L25-L28) · [Before (L32-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/306.js#L32-L39)

```diff
-     function xm(mm) {
-       return mm instanceof RangeError && /call stack/i.test(mm.message) || mm instanceof Error && "InternalError" === mm.name && /recursion/i.test(mm.message)
-     }
-     const Am = /wasm:\/\/|wasm-function\[|\[wasm code\]/;
- 
-     function Dm(mm) {
-       var Hm;
-       return mm instanceof WebAssembly.RuntimeError || mm instanceof dm || xm(mm) && Am.test(null !== (Hm = mm.stack) && void 0 !== Hm ? Hm : "")
+     function gm(mm, xm, Qm, Xm) {
+       (0, am.reportClientError)(mm, xm, Qm, !1, 1 / 0, {
+         context: Xm
+       })
```

#### 6. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L42-L141` → after: `L31-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L31-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/306.js#L31-L34) · [Before (L42-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/306.js#L42-L141)

```diff
-     function Bm(mm, Hm) {
-       if (Dm(mm)) throw mm;
-       console.error(Hm, mm)
-     }
- 
-     function Pm(mm, Hm, Um, xm, Am) {
-       if (Hm % xm !== 0 || Hm + Um > mm.byteLength) throw new dm(`${Am}: ${Um} bytes at ${Hm}, ${xm}-aligned, outside ${mm.byteLength} bytes of memory`)
-     }
- 
-     function Lm(mm, Hm, Um, dm, xm) {
-       return 0 === Um ? null : (Pm(Hm, Um, dm * mm.BYTES_PER_ELEMENT, mm.BYTES_PER_ELEMENT, xm), new mm(Hm, Um, dm))
-     }
- 
-     function Fm(mm, Hm, Um, dm, xm) {
-       return 0 === Hm ? null : (Pm(mm, Hm, Um, dm, xm), new DataView(mm, Hm, Um))
-     }
- ... (84 more removed lines; see GitHub link above)
+     function Ym(mm, xm, Qm, Xm) {
+       (0, am.reportClientError)(mm, xm, Qm, !1, Om, {
+         context: Xm
+       })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/307.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/307.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a)

#### 1. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/307.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/307.js#L4)

```diff
-   45175: (mm, Hm, Um) => {
+   41929: (mm, xm, Qm) => {
```

#### 2. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L7` → after: `L7-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L7-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/307.js#L7-L8) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/307.js#L7)

```diff
-       f: () => Dm
+       h: () => Xm,
+       l: () => Om
```

#### 3. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L9-L17` → after: `L10-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L10-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/307.js#L10-L14) · [Before (L9-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/307.js#L9-L17)

```diff
-     var dm = Um(2714);
-     let xm = !1;
- 
-     function Am() {
-       xm = !0
-     }
- 
-     function Dm() {
-       xm && (xm = !1, (0, dm.d)())
+     const am = 1024,
+       Xm = 1024 * am;
+ 
+     function Om(mm) {
+       return (mm / Xm).toFixed(1)
```

#### 4. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L20-L44` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/307.js#L17) · [Before (L20-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/307.js#L20-L44)

```diff
-   43050: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       c: () => Am,
-       f: () => Dm,
-       g: () => Bm
-     });
-     let dm = !1;
-     const xm = [];
- 
-     function Am() {
-       return dm
-     }
- 
-     function Dm(mm) {
-       if (dm === mm) return !1;
-       dm = mm;
- ... (9 more removed lines; see GitHub link above)
+   42204: (mm, xm, Qm) => {
```

#### 5. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L47-L48` → after: `L20-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L20-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/307.js#L20-L25) · [Before (L47-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/307.js#L47-L48)

```diff
-       i: () => Am,
-       k: () => Bm
+       g: () => qm,
+       j: () => jm,
+       m: () => Wm,
+       o: () => Im,
+       p: () => im,
+       s: () => lm
```

#### 6. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L50-L100` → after: `L27-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L27-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/307.js#L27-L50) · [Before (L50-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/307.js#L50-L100)

```diff
-     var dm = Um(44727),
-       xm = Um(42722);
-     new Set(Object.keys({
-       glCalls: !0,
-       glDraws: !0,
-       glBufferBinds: !0,
-       glRangeBinds: !0,
-       glAttributes: !0,
-       glUniforms: !0,
-       glBufferWrites: !0,
-       glBufferBytes: !0,
-       glTextureUploads: !0,
-       glTextureBytes: !0,
-       glPrograms: !0,
-       glTextureBinds: !0
-     }));
- ... (35 more removed lines; see GitHub link above)
+     var am = Qm(898),
+       Xm = Qm(89),
+       Om = Qm(822),
+       nm = Qm(950),
+       gm = Qm(6602),
+       Ym = Qm(7523),
+       cm = Qm(1186),
+       Km = Qm(1610),
+       ym = Qm(7526),
+       em = Qm(3265),
+       Fm = Qm(7528),
+       bm = Qm(42212),
+       Vm = Qm(42219),
+       Dm = Qm(42221);
+     const um = 1048576,
+       Pm = 1024 * um,
+ ... (8 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L102-L110` → after: `L52-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L52-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/307.js#L52-L53) · [Before (L102-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/307.js#L102-L110)

```diff
-         terrainOpaque: Hm,
-         terrainTransparent: Um,
-         earthSky: dm,
-         skyMeshes: xm,
-         regular: Am,
-         thin: Dm,
-         line: Bm,
-         text: Pm,
-         particles: Lm
+         os: Qm,
+         deviceMemory: am
```

#### 8. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L112-L148` → after: `L55-L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L55-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/307.js#L55-L233) · [Before (L112-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/307.js#L112-L148)

```diff
-       return Hm + Um + dm + xm + Am + Dm + Bm + Pm + Lm
-     }
- 
-     function Bm() {
-       const mm = (0, xm.h)();
-       return !0 === (null === mm || void 0 === mm ? void 0 : mm.isCoreRunning) ? function(mm) {
-         const Hm = Am(mm);
-         if (null === Hm) return [];
-         const {
-           terrainOpaque: Um,
-           terrainTransparent: dm,
-           terrainPack: xm,
-           earthSky: Bm,
-           skyMeshes: Pm,
-           regular: Lm,
-           thin: Fm,
- ... (21 more removed lines; see GitHub link above)
+       if (mm.oldIosLowMem) return {
+         footprintBytes: om,
+         basis: "ios-old",
+         namesLimit: !0
+       };
+       if ("ios" === Qm) switch ((0, nm.e)(mm)) {
+         case "ipad_m":
+           return {
+             footprintBytes: rm(bm.e, xm), basis: "ipad-m", namesLimit: !1
+           };
+         case "ipad":
+           return {
+             footprintBytes: km, basis: "ipad", namesLimit: !0
+           };
+         case "iphone_6gb":
+           return {
+ ... (163 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L151-L395` → after: `L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/307.js#L236) · [Before (L151-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/307.js#L151-L395)

```diff
-   45136: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       b: () => km,
-       c: () => bm,
-       f: () => am
-     });
-     var dm = Um(2719),
-       xm = Um(13597),
-       Am = Um(1597),
-       Dm = Um(44753),
-       Bm = Um(45144),
-       Pm = Um(44758),
-       Lm = Um(44779);
-     const Fm = new Am.d;
-     let hm = !1;
- 
- ... (229 more removed lines; see GitHub link above)
+   42219: (mm, xm, Qm) => {
```

#### 10. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L399` → after: `L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/307.js#L240) · [Before (L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/307.js#L399)

```diff
-       h: () => om,
+       g: () => Km,
```
