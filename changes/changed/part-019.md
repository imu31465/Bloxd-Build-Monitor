# Changed — Bundle Modifications Report (Part 019 / 087)

- **Updated at**: `2026-12-24T23:15 JST`
- **Part**: `19 / 87` (**314** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 018](part-018.md) · [Part 020 →](part-020.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/285.js` (teh2lt.de3f7299 → 4rici8.5a649d89 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/285.js` (30 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b)

#### 7. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L372-L531` → after: `L98-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L98-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/285.js#L98-L112) · [Before (L372-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/285.js#L372-L531)

```diff
-         const XV = this.step - 1;
-         XV < 0 || iV < this.upUntilMs[XV] || (this.cleanRun >= (this.climbing ? oV.climbWindows : oV.cleanWindows) ? this.tryUp(VV, iV, "up") : this.probeShare > 0 && this.keptAfterDip(this.step) && this.probeQuiet >= tV.windows && this.baseCount > 0 && iV >= this.probeUntilMs[XV … [truncated]
-       }
-       rungBlock(VV) {
-         let {
-           mainShare: GV,
-           gpuBusy: FV
-         } = VV;
-         return null !== GV && GV >= qV.cpuBoundShare ? "cpu_bound" : this.gpuBoundOnly ? null === FV ? "gpu_unread" : FV < qV.gpuBusyShare ? "gpu_light" : null : null
-       }
-       tryUp(VV, GV, FV) {
-         const kV = this.probeShare > 0 ? this.baseMedian() : 0;
-         this.phase = {
-           kind: "up",
-           from: this.step,
-           judged: 0,
- ... (144 more removed lines; see GitHub link above)
+         return {
+           ok: !1,
+           reason: qi.has(ui.reason) ? ui.reason : "unavailable"
+         }
+       }(Ri);
+       return null === Wi ? (console.error("Redeeming a gift card got an answer it can't read:", Ri), {
+         ok: !1,
+         reason: "failed"
+       }) : Wi
+     }
+     var ri = Ui(39145),
+       ki = Ui(39163),
+       ji = Ui(1366);
+     const ni = 6e4,
+       Vi = 5e3;
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L534-L537` → after: `L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/285.js#L115) · [Before (L534-L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/285.js#L534-L537)

```diff
-       var GV;
-       const FV = Math.floor(VV + 1e-6),
-         kV = null !== (GV = sV[FV]) && void 0 !== GV ? GV : "many";
-       return VV - FV < .001 ? kV : `${kV} plus`
+       return null === (0, Ri.i)(ii) && ii.replace(/[\s-]/g, "").length >= Ri.c
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L542-L543` → after: `L120-L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L120-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/285.js#L120-L121) · [Before (L542-L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/285.js#L542-L543)

```diff
-         fps: GV,
-         targetFps: FV
+         initialCode: ui,
+         onSpend: Ui
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L547-L655` → after: `L124-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L124-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/285.js#L124-L134) · [Before (L547-L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/285.js#L547-L655)

```diff
-         cleanShare: kV,
-         dropShare: iV
-       } = IV.c.target;
-       return GV >= FV * kV ? "fps at target" : GV < FV * iV ? "fps dropping" : "fps near target"
-     }
- 
-     function bV(VV) {
-       let {
-         dpr: GV,
-         displayScale: FV
-       } = VV;
-       return null === FV ? "display scale none" : Math.abs(GV - FV) < .001 ? "display scale same" : "display scale zoomed"
-     }
- 
-     function hV() {
-       var VV, GV;
- ... (93 more removed lines; see GitHub link above)
+         t: ti
+       } = (0, mi.H)(), Ti = function() {
+         const ii = (0, ri.e)(),
+           [ui, Ui] = (0, ei.useState)(!1);
+         return (0, ei.useEffect)((() => {
+           if (null !== ii) return;
+           const ui = setTimeout((() => {
+             Ui(!0)
+           }), Vi);
+           return () => {
+             clearTimeout(ui)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L658-L812` → after: `L159-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L159-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/285.js#L159-L161) · [Before (L658-L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/285.js#L658-L812)

```diff
-       }
-       return qG
-     }
- 
-     function TG() {
-       return AG().share
-     }
- 
-     function cG() {
-       return AG().byUrl ? XG : dG
-     }
- 
-     function pG() {
-       const VV = RV.j.getItem(cG());
-       return "object" !== typeof VV || null === VV || "string" !== typeof VV.gpu ? null : VV
-     }
- ... (139 more removed lines; see GitHub link above)
+       }), [Mi]);
+       const uu = null === ai || void 0 === ai ? void 0 : ai.reason;
+       if ((0, ei.useEffect)((() => {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L814-L866` → after: `L163-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L163-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/285.js#L163-L193) · [Before (L814-L866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/285.js#L814-L866)

```diff
-           null === (VV = wG) || void 0 === VV || VV.stop(), null === (GV = PG) || void 0 === GV || GV.hidden()
-         } catch (FV) {
-           TF(), console.error("The quality steps stopped", FV)
-         }
-       }))
-     }
-     let lF = 0,
-       fF = !0,
-       KF = !0;
- 
-     function yF(VV) {
-       KF && RF(VV)
-     }
- 
-     function IF() {
-       var VV;
- ... (37 more removed lines; see GitHub link above)
+           "enter" === ci.kind && "invalid" === uu && (null === (ii = Bi.current) || void 0 === ii || ii.focus(), null === (ui = Bi.current) || void 0 === ui || ui.select())
+         }), [ci.kind, uu]), "on" !== Ti) return (0, ji.jsxs)("div", {
+         className: "GiftCardRedeemStep",
+         children: [(0, ji.jsx)(Zi.c, {
+           children: ti("giftCardRedeem:title")
+         }), null === Ti ? (0, ji.jsx)(Si.e, {}) : (0, ji.jsx)("div", {
+           className: "GiftCardRedeemText",
+           children: ti("offSite" === Ti ? "giftCardRedeem:notHere" : "giftCardRedeem:unavailable")
+         })]
+       });
+       async function Uu() {
+         if (null === Ci || Fi) return;
+         xi(!0), Ai(null);
+         const ii = await
+         function(ii) {
+           return gi(((ii, ui) => (0, Oi.postJsonWithMetricsCookiesAndJsonResponse)(`${si.clientSideServerUrls.indexUrl}${ii}`, ui, {
+ ... (15 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L868-L896` → after: `L195-L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L195-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/285.js#L195-L208) · [Before (L868-L896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/285.js#L868-L896)

```diff
-         }(VV, iV);
-         null !== GV && tG(GV, {
-           milestone: "desktop_floor_step",
-           value: GV,
-           atMs: performance.now()
-         })
-       };
-       PG = new vV({
-           changed: (VV, GV) => {
-             NG(), jF(GV.why, LF(GV)), lV(GV)
-           },
-           judged: VV => {
-             jF(VV.why, LF(VV), !0), lV(VV)
-           },
-           slow: VV => {
-             let {
- ... (13 more removed lines; see GitHub link above)
+           Ai(ui), (0, ki.f)(ui) && (bi(Ci), oi({
+             kind: "enter"
+           }))
+         }
+       }
+       const eu = ai && (0, ji.jsx)("div", {
+           className: ("notYetRedeemable" === ai.reason ? "GiftCardRedeemWait" : "GiftCardRedeemError") + " SmallTextBold",
+           children: (0, ki.d)(ti, ai)
+         }),
+         Ru = (0, ji.jsx)(Qi.d, {
+           disabled: Fi,
+           onClick: () => {
+             Ai(null), oi({
+               kind: "enter"
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L899-L912` → after: `L211-L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L211-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/285.js#L211-L245) · [Before (L899-L912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/285.js#L899-L912)

```diff
-           held: VV => {
-             var GV;
-             const FV = eG()[VV],
-               kV = {
-                 heldN: FV,
-                 heldAt: Date.now(),
-                 heldTarget: jG()
-               };
-             (null === (GV = pG()) || void 0 === GV ? void 0 : GV.failedUpN) === FV && (kV.failedUpN = void 0), yF(kV)
-           },
-           upFailed: VV => {
-             yF({
-               failedUpN: eG()[VV],
-               failedUpAt: Date.now()
+           children: ti("giftCardRedeem:changeCode")
+         });
+       if ("done" === ci.kind) return (0, ji.jsxs)("div", {
+         className: "GiftCardRedeemStep GiftCardRedeemDone",
+         children: [(0, ji.jsx)(Ii.c, {
+           showSignal: Ji
+         }), ci.alreadyRedeemed ? (0, ji.jsxs)(ji.Fragment, {
+           children: [(0, ji.jsx)(Zi.c, {
+             children: ti("giftCardRedeem:title")
+           }), (0, ji.jsx)("div", {
+             className: "GiftCardRedeemText",
+             children: ti("giftCardRedeem:alreadyRedeemed")
+           })]
+         }) : (0, ji.jsxs)(ji.Fragment, {
+           children: [(0, ji.jsx)(Zi.c, {
+             children: ti("giftCardRedeem:doneTitle")
+ ... (19 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L915-L917` → after: `L248-L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L248-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/285.js#L248-L273) · [Before (L915-L917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/285.js#L915-L917)

```diff
-           noGain: VV => {
-             RF({
-               noGain: null === VV ? void 0 : aG(VV)
+           children: ti("giftCardRedeem:another")
+         })]
+       });
+       if ("confirm" === ci.kind && (Ei || !iu)) return (0, ji.jsxs)("div", {
+         className: "GiftCardRedeemStep",
+         children: [(0, ji.jsx)(Zi.c, {
+           children: ti("giftCardRedeem:loginTitle")
+         }), Ei ? (0, ji.jsx)(Si.e, {}) : (0, ji.jsxs)(ji.Fragment, {
+           children: [(0, ji.jsx)("div", {
+             className: "GiftCardRedeemText",
+             children: ti("giftCardRedeem:loginText")
+           }), (0, ji.jsx)(vi.e, {
+             showProgressUpdateMessage: !1
+           })]
+         }), Ru]
+       });
+ ... (10 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L919-L949` → after: `L275-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L275-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/285.js#L275-L283) · [Before (L919-L949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/285.js#L919-L949)

```diff
-           }
-         }, {
-           lowest: vG(FV, lF, kV),
-           startStep: kV,
-           noGain: fF ? BG(GV.noGain) : null,
-           storesNoGain: fF,
-           upWait: SG(GV, FV),
-           probeShare: TG(),
-           fpsCap: (0, XV.h)(),
-           gpuBoundRung: iV,
-           gpuBoundOnly: "floor075_gpu" === (0, MV.j)(),
-           causeStep: YG(lF)
-         }), HG.reset(),
-         function(VV) {
-           const GV = {
-             get step() {
- ... (15 more removed lines; see GitHub link above)
+           }), (0, ji.jsx)("div", {
+             className: "GiftCardRedeemCode",
+             children: (0, Ri.f)(Ci)
+           }), eu, (0, ji.jsx)(Di.j, {
+             className: "GiftCardRedeemPrimary",
+             loading: Fi,
+             padDefaultFocus: !0,
+             onClick: () => {
+               Uu()
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L951-L964` → after: `L285-L298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L285-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/285.js#L285-L298) · [Before (L951-L964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/285.js#L951-L964)

```diff
-             log: VV.log,
-             windows: VV.windows
-           };
-           Object.defineProperty(window, "__qualitySteps", {
-             value: GV,
-             configurable: !0
-           })
-         }(PG), NG()
-     }
- 
-     function dF() {
-       if (null !== PG && jG() !== lF) {
-         const VV = MF();
-         uG = null, IF(), jF("target", VV)
+             children: ti("giftCardRedeem:redeem")
+           }), (0, ji.jsxs)("div", {
+             className: "GiftCardRedeemLinks",
+             children: [Ru, !(0, Wi.e)(fi) && (0, ji.jsx)(Qi.d, {
+               disabled: Fi,
+               onClick: () => {
+                 (0, Gi.f)(qi.whamm)
+               },
+               children: ti("giftCardRedeem:switchAccount", {
+                 name: ii
+               })
+             })]
+           })]
+         })
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L967-L1073` → after: `L336-L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L336-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/285.js#L336-L343) · [Before (L967-L1073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/285.js#L967-L1073)

```diff
-     const XF = new class {
-       constructor(VV, GV) {
-         this.send = VV, this.read = GV, this.last = null
-       }
-       start() {
-         this.guarded((() => {
-           this.last = this.read()
-         }))
-       }
-       lastAuto() {
-         return null === this.last ? null : this.last.auto
-       }
-       note(VV, GV) {
-         let FV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         const kV = this.last;
-         null !== kV && this.guarded((() => {
- ... (91 more removed lines; see GitHub link above)
+   },
+   39145: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       e: () => Wi,
+       g: () => mi
+     });
+     var ei = Ui(121),
+       Ri = Ui(4439);
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L1076-L1080` → after: `L346-L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L346-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/285.js#L346-L348) · [Before (L1076-L1080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/285.js#L1076-L1080)

```diff
-       var VV, GV, FV, kV, iV;
-       return {
-         fps: null !== (VV = null === (GV = PG) || void 0 === GV || null === (FV = GV.windows.at(-1)) || void 0 === FV ? void 0 : FV.fps) && void 0 !== VV ? VV : null,
-         targetFps: null !== (kV = null === (iV = PG) || void 0 === iV ? void 0 : iV.lastTarget()) && void 0 !== kV ? kV : null
-       }
+       const ii = ei.featureFlags.isOwnTopLevelSite,
+         ui = Ri.c.useAnswer(ii);
+       return ii ? null === ui ? null : ui ? "on" : "off" : "offSite"
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L1083-L1093` → after: `L351-L352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L351-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/285.js#L351-L352) · [Before (L1083-L1093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/285.js#L1083-L1093)

```diff
-     function LF(VV) {
-       const GV = {
-         fps: "left" === VV.why ? null : VV.fps,
-         targetFps: VV.targetFps
-       };
-       return void 0 !== VV.evidence && (GV.evidence = VV.evidence), GV
-     }
- 
-     function jF(VV, GV) {
-       let FV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-       null !== PG && jG() !== lF || XF.note(VV, GV, FV)
+     function mi() {
+       return "on" === Wi()
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L1097-L1100` → after: `L364-L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L364-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/285.js#L364-L366) · [Before (L1097-L1100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/285.js#L1097-L1100)

```diff
-       RV.j.setItem(cG(), {
-         ...pG(),
-         ...VV,
-         gpu: xG
+       return new Date(ii).toLocaleString(void 0, {
+         dateStyle: "medium",
+         timeStyle: "short"
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L1108-L1126` → after: `L370-L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L370-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/285.js#L370-L374) · [Before (L1108-L1126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/285.js#L1108-L1126)

```diff
-     function oF() {
-       eF++
-     }
- 
-     function OF(VV, GV, FV) {
-       let kV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
-       if (dF(), null === PG) return;
-       VV - YF >= 1e3 && (wF = eF - gF > IV.c.sceneChange.meshesPerSecond, gF = eF, YF = VV);
-       const iV = JG(),
-         lV = XF.lastAuto();
-       var KV;
-       if (null !== lV && iV !== lV && jF("chosen", MF()), kG.b.isHeld() || FG.e.isHeld()) return null === (KV = wG) || void 0 === KV || KV.stop(), void PG.paused(VV);
-       const yV = FV && !document.hidden;
-       null !== wG && (yV ? wG.frame(VV, GV, iV && PG.currentStep() === oG) : wG.stop()), PG.frame(VV, GV, yV && iV, wF || kV > 0 || (0, fV.n)())
-     }
- 
- ... (3 more removed lines; see GitHub link above)
+     function Wi(ii) {
+       const ui = new Date(ii);
+       return ui.toDateString() === (new Date).toDateString() ? ui.toLocaleTimeString(void 0, {
+         timeStyle: "short"
+       }) : Ri(ii)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L1130-L1131` → after: `L378-L398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L378-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/285.js#L378-L398) · [Before (L1130-L1131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/285.js#L1130-L1131)

```diff
-       var FV;
-       VV >= 0 && (null === (FV = PG) || void 0 === FV || FV.mainWork(VV, GV))
+       switch (ui.reason) {
+         case "notYetRedeemable":
+           return ii("giftCardRedeem:notYetRedeemable", {
+             time: Ri(ui.redeemableAt)
+           });
+         case "verifyHuman":
+           return ii("accountRecovery:verifyHuman");
+         case "tooFast":
+           return ii(ei.i);
+         case "rateLimited":
+         case "dailyLimit":
+           return ii(`giftCardRedeem:${ui.reason}`, {
+             time: Wi(ui.retryAt)
+           });
+         case "invalid":
+         case "loginRequired":
+ ... (5 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L1134-L1135` → after: `L401-L402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L401-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/285.js#L401-L402) · [Before (L1134-L1135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/285.js#L1134-L1135)

```diff
-     function AF(VV, GV) {
-       HG.read(VV, GV) && null !== PG && PG.gpuFrames(HG.timed, HG.us)
+     function li(ii) {
+       return "invalid" === ii.reason || "notYetRedeemable" === ii.reason
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L1138-L1150` → after: `L417-L418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L417-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/285.js#L417-L418) · [Before (L1138-L1150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/285.js#L1138-L1150)

```diff
-     function TF() {
-       if (nG) return;
-       nG = !0;
-       const VV = MF();
-       null !== PG && (PG = null, fF && RF({
-         noGain: void 0
-       }));
-       try {
-         NG()
-       } catch (GV) {
-         console.error("The quality steps' resize to the player's n failed", GV)
-       }
-       jF("stopped", VV)
+     function mi(ii) {
+       return "notRequired" !== (null === ii || void 0 === ii ? void 0 : ii.cancellationWaiver)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L1152-L1155` → after: `L420-L421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L420-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/285.js#L420-L421) · [Before (L1152-L1155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/285.js#L1152-L1155)

```diff
- 
-     function cF() {
-       var VV;
-       null === (VV = PG) || void 0 === VV || VV.resized(performance.now())
+     const li = {
+       cancellationWaiver: "1"
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L1158` → after: `L424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/285.js#L424) · [Before (L1158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/285.js#L1158)

```diff
-   39179: (VV, GV, FV) => {
+   39166: (ii, ui, Ui) => {
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L1160` → after: `L426-L428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L426-L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/285.js#L426-L428) · [Before (L1160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/285.js#L1160)

```diff
-       e: () => lV
+       c: () => Ri,
+       f: () => li,
+       i: () => mi
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L1162-L1163` → after: `L430-L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L430-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/285.js#L430-L432) · [Before (L1162-L1163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/285.js#L1162-L1163)

```diff
-     var kV = FV(116),
-       iV = FV(829);
+     const ei = "0123456789ABCDEFGHJKMNPQRSTVWXYZ",
+       Ri = 16,
+       Wi = 4;
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L1165-L1187` → after: `L434-L445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L434-L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/285.js#L434-L445) · [Before (L1165-L1187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/285.js#L1165-L1187)

```diff
-     function lV(VV, GV, FV) {
-       if ("webgpu" === VV) return FV ? ((0, kV.seedGpuVendor)(FV), {
-         vendor: FV,
-         renderer: ""
-       }) : null;
-       try {
-         const FV = function(VV, GV) {
-           if ("transferControlToOffscreen" in GV) return "webgl" === VV ? GV.getContext("webgl2") : GV.getContext("webgl");
-           return GV.getContext("webgl2")
-         }(VV, GV);
-         "webgl" === VV && FV && (0, iV.F)(FV);
-         const lV = null === FV || void 0 === FV ? void 0 : FV.getExtension("WEBGL_debug_renderer_info");
-         if (FV && lV) {
-           const VV = String(FV.getParameter(lV.UNMASKED_VENDOR_WEBGL)),
-             GV = String(FV.getParameter(lV.UNMASKED_RENDERER_WEBGL));
-           return (0, kV.seedGpuVendor)(VV), (0, iV.L)(VV, GV), {
- ... (7 more removed lines; see GitHub link above)
+     function mi(ii) {
+       const ui = ii.toUpperCase().replace(/[\s-]/g, "").replace(/O/g, "0").replace(/[IL]/g, "1");
+       if (ui.length !== Ri) return null;
+       for (const Ui of ui)
+         if (!ei.includes(Ui)) return null;
+       return ui
+     }
+ 
+     function li(ii) {
+       const ui = [];
+       for (let Ui = 0; Ui < ii.length; Ui += Wi) ui.push(ii.slice(Ui, Ui + Wi));
+       return ui.join("-")
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/286.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/preprod.bloxd.io/chunks/js/286.js` (61 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L4-L54` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/286.js#L4-L6) · [Before (L4-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/286.js#L4-L54)

```diff
-   41656: (VV, GV, FV) => {
-     FV.d(GV, {
-       e: () => kV,
-       i: () => iV
-     });
-     const kV = "renderer",
-       iV = "bloxdRenderer"
-   },
-   41648: (VV, GV, FV) => {
-     FV.d(GV, {
-       c: () => jF,
-       d: () => eG,
-       e: () => KG,
-       f: () => YF,
-       h: () => AG,
-       k: () => EG,
- ... (35 more removed lines; see GitHub link above)
+   42706: (ii, ui, Ui) => {
+     Ui.r(ui), Ui.d(ui, {
+       default: () => hu
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L56-L337` → after: `L8-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L8-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/286.js#L8-L27) · [Before (L56-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/286.js#L56-L337)

```diff
-     var kV = FV(846),
-       iV = FV(481),
-       lV = FV(983),
-       fV = FV(989),
-       KV = FV(21),
-       yV = FV(1754),
-       IV = FV(1708),
-       dV = FV(6986),
-       XV = FV(41656),
-       MV = FV(5834),
-       LV = FV(116),
-       jV = FV(838),
-       RV = FV(862),
-       eV = FV(1042),
-       gV = FV(36),
-       YV = FV(1035),
- ... (266 more removed lines; see GitHub link above)
+     Ui(42712);
+     var ei = Ui(2128),
+       Ri = Ui(1470),
+       Wi = Ui(5476),
+       mi = Ui(6462),
+       li = Ui(7566),
+       Gi = Ui(2013),
+       Ii = Ui(39401),
+       vi = Ui(1557),
+       Si = (Ui(5283), Ui(80)),
+       Pi = Ui(1320),
+       Di = Ui.n(Pi),
+       Zi = Ui(5294),
+       Xi = Ui(5312),
+       Qi = Ui(1939),
+       zi = Ui(7103),
+ ... (4 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L340-L355` → after: `L30-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L30-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/286.js#L30-L37) · [Before (L340-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/286.js#L340-L355)

```diff
-       return VV.includes("Web page caused context loss and was blocked")
-     }
- 
-     function lG() {
-       const VV = document.createElement("canvas");
-       let GV = "";
-       VV.addEventListener("webglcontextcreationerror", (VV => {
-         GV = VV.statusMessage
-       }));
-       try {
-         var FV, kV;
-         null === (FV = VV.getContext("webgl")) || void 0 === FV || null === (kV = FV.getExtension("WEBGL_lose_context")) || void 0 === kV || kV.loseContext()
-       } catch (iV) {
-         return String(iV)
-       }
-       return GV
+       let {
+         close: ui,
+         children: Ui
+       } = ii;
+       return (0, di.createPortal)((0, Oi.jsx)(si.c, {
+         close: ui,
+         body: Ui
+       }), document.body)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L359-L362` → after: `L41-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L41-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/286.js#L41-L68) · [Before (L359-L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/286.js#L359-L362)

```diff
-       let GV;
-       try {
-         GV = VV.getContext("webgl", {
-           powerPreference: cV.d
+       let {
+         title: ui,
+         close: Ui,
+         onContinue: ei
+       } = ii;
+       const {
+         t: Wi
+       } = (0, Ri.H)(), [mi, li] = (0, Si.useState)(!1);
+       return (0, Oi.jsx)(ti, {
+         close: Ui,
+         children: (0, Oi.jsxs)("div", {
+           className: "GiftCardCheckoutStep",
+           children: [(0, Oi.jsx)(Yi.c, {
+             children: ui
+           }), (0, Oi.jsxs)("label", {
+             className: "GiftCardConsent",
+ ... (12 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L364-L421` → after: `L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/286.js#L70) · [Before (L364-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/286.js#L364-L421)

```diff
-       } catch {
-         GV = null
-       }
-       if (null === GV) return null;
-       let FV = null;
-       try {
-         const VV = GV.getParameter(GV.MAX_TEXTURE_SIZE);
-         FV = "number" === typeof VV && VV > 0 ? VV : null
-       } catch {
-         FV = null
-       }
-       try {
-         var kV;
-         null === (kV = GV.getExtension("WEBGL_lose_context")) || void 0 === kV || kV.loseContext()
-       } catch {}
-       return FV
- ... (42 more removed lines; see GitHub link above)
+       })
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L425-L433` → after: `L82-L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L82-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/286.js#L82-L119) · [Before (L425-L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/286.js#L425-L433)

```diff
-       let GV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-       return BG((() => {
-         var FV, kV, iV, KV;
-         const yV = null !== (FV = null === (kV = VV.info) || void 0 === kV ? void 0 : kV.vendor) && void 0 !== FV ? FV : "";
-         return "windows" === (0, LV.getOperatingSystem)() && "" !== yV && "intel" !== (0, LV.normaliseGpuVendor)(yV) ? null : ((0, LV.seedGpuVendor)(yV), (0, tV.g)() ? "webgl_default" : OG((0, lV.g)(), function(VV, GV, FV) {
-           let kV = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-           return FV !== IG || "" !== VV && !(0, fV.r)(VV, IG) ? kV && null !== FV && (0, fV.r)(VV, FV) ? FV : (0, fV.k)(VV, GV) : IG
-         }(yV, null !== (iV = null === (KV = VV.info) || void 0 === KV ? void 0 : KV.architecture) && void 0 !== iV ? iV : "", (0, fV.s)(), GV), RV.siteUsed))
-       }))
+       let {
+         card: ui,
+         to: Ui,
+         from: ei,
+         message: Wi
+       } = ii;
+       const {
+         t: mi
+       } = (0, Ri.H)();
+       return (0, Oi.jsxs)("div", {
+         className: "GiftCardPrintCard",
+         children: [(0, Oi.jsx)("div", {
+           className: "GiftCardPrintCardBrand",
+           children: "bloxd.io"
+         }), "" !== Ui && (0, Oi.jsx)("div", {
+           children: mi("giftCard:printCardTo", {
+ ... (22 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L459-L642` → after: `L124-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L124-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/286.js#L124-L136) · [Before (L459-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/286.js#L459-L642)

```diff
-       return {
-         gpu: null !== (VV = navigator.gpu) && void 0 !== VV ? VV : null,
-         webgl2: uV.i,
-         webgl1: () => function(VV) {
-           let GV, FV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : BV.c;
-           try {
-             GV = VV.getContext("webgl")
-           } catch {
-             GV = null
-           }
-           if (null === GV) return [FG];
-           const kV = [];
-           try {
-             for (const iV of FV.extensions) null === GV.getExtension(iV) && kV.push(iV);
-             for (const [iV, lV] of Object.entries(FV.limits)) {
-               const VV = GV[iV],
- ... (168 more removed lines; see GitHub link above)
+       let {
+         cards: Ui
+       } = ii;
+       const {
+         t: ei
+       } = (0, Ri.H)(), [Wi, mi] = (0, Si.useState)(Ui[0].code), [li, Gi] = (0, Si.useState)(""), [Ii, vi] = (0, Si.useState)(""), [Pi, Di] = (0, Si.useState)(""), Zi = null !== (ui = Ui.find((ii => ii.code === Wi))) && void 0 !== ui ? ui : Ui[0];
+       (0, ji.d)(Hi, !0);
+       const Xi = ii => `${ei("giftCard:codeGems",{gems:ii.gems.toLocaleString()})} \xb7 ${(0,qi.f)(ii.code)}`,
+         zi = {
+           card: Zi,
+           to: li,
+           from: Ii,
+           message: Pi
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L644-L688` → after: `L138-L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L138-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/286.js#L138-L176) · [Before (L644-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/286.js#L644-L688)

```diff
-         if (!("gpu" in MV)) return gV(MV.refused);
-         let YV;
-         try {
-           YV = await (0, mV.l)((0, pV.o)(MV.gpu, {
-             compatibility: EG(VV, MV)
-           }), RF, `requestAdapter didn't settle in ${RF/1e3} s`)
-         } catch {
-           return gV("adapter_error")
-         }
-         if ("string" === typeof YV) return gV(YV);
-         const {
-           adapter: wV,
-           compatibility: oV
-         } = YV;
-         oV && (eV = {
-           featureLevel: "compatibility"
- ... (29 more removed lines; see GitHub link above)
+       return (0, Oi.jsxs)("div", {
+         className: "GiftCardPrint",
+         children: [(0, Oi.jsx)("h2", {
+           children: ei("giftCard:printTitle")
+         }), (0, Oi.jsxs)("div", {
+           className: "GiftCardPrintFields",
+           children: [Ui.length > 1 && (0, Oi.jsx)(ri.e, {
+             options: Ui.map((ii => ({
+               value: ii.code,
+               label: Xi(ii)
+             }))),
+             value: Zi.code,
+             onChange: ii => {
+               mi(ii.value)
+             },
+             keyboard: !0,
+ ... (23 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L691-L720` → after: `L183-L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L183-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/286.js#L183-L202) · [Before (L691-L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/286.js#L691-L720)

```diff
-           rV = !UV || "check" !== BV && "passed" !== BV ? null : null === (yV = null === (IV = VV.drawsIndirect) || void 0 === IV ? void 0 : IV.call(VV, uV, !0)) || void 0 === yV || yV,
-           ZV = "passed" === BV && !0 === rV && !0 === (null === (dV = VV.oldIntelPassDirect) || void 0 === dV ? void 0 : dV.call(VV)),
-           WV = UV && ("check" === BV || ZV);
-         if (UV && (WV || !0 === (null === (XV = VV.drawCheckAsked) || void 0 === XV ? void 0 : XV.call(VV)))) {
-           var vV, SV, PV, HV;
-           const GV = null === (vV = WV ? rV : null === (SV = VV.drawsIndirect) || void 0 === SV ? void 0 : SV.call(VV, uV, !1)) || void 0 === vV || vV;
-           if ("pass" !== (null !== (PV = await (null === (HV = VV.oldIntelDrawCheck) || void 0 === HV ? void 0 : HV.call(VV, WV, GV))) && void 0 !== PV ? PV : "error")) return gV("old_intel_selftest", OV)
-         }
-         return EV
-       }(VV).finally(TV.C);
-       if (CG(GV.reason)) return {
-         backend: "webgpu",
-         ...GV
-       };
-       const FV = "webgl1" === VV.override(),
-         kV = "not_requested" === GV.reason && ("override" === GV.source || "claim" === GV.source),
- ... (14 more removed lines; see GitHub link above)
+           children: ei("giftCard:print")
+         })]
+       })
+     }
+     var Ni = Ui(39163),
+       yi = Ui(39156),
+       Ki = Ui(1478),
+       ci = Ui(1399);
+     const oi = {
+         redeemed: "giftCard:statusRedeemed",
+         voided: "giftCard:statusVoided"
+       },
+       Fi = [3e3, 6e3, 12e3, 24e3];
+ 
+     function xi(ii, ui) {
+       const Ui = ui.filter((ui => void 0 !== ui.intentId && ii.includes(ui.intentId))),
+ ... (4 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L724` → after: `L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/286.js#L206) · [Before (L724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/286.js#L724)

```diff
-     function JG(VV, GV, FV) {
+     function ai(ii) {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L726-L728` → after: `L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/286.js#L208) · [Before (L726-L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/286.js#L726-L728)

```diff
-         intelGen9: kV,
-         webGlArm: iV,
-         webGlDefaultFamily: lV
+         card: ui
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L730` → after: `L210-L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L210-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/286.js#L210-L231) · [Before (L730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/286.js#L730)

```diff
-       return "default" !== VV ? null : kV && FV.intelGen9OnWebGl() ? "intel_gen9" : null !== iV && FV.gpuClassOnWebGl(iV) ? "gpu_class_webgl" : lV ? "gpu_wasm_arm" : null
+       const {
+         t: Ui
+       } = (0, Ri.H)(), ei = ui.gems.toLocaleString();
+       return (0, Oi.jsxs)("li", {
+         className: "GiftCardCode",
+         children: [(0, Oi.jsx)("span", {
+           className: "SmallTextBold",
+           children: Ui("giftCard:codeGems", {
+             gems: ei
+           })
+         }), "active" === ui.status ? (0, Oi.jsx)(gi.c, {
+           text: (0, qi.f)(ui.code)
+         }) : (0, Oi.jsx)("span", {
+           className: "GiftCardCodeStatus",
+           children: Ui(oi[ui.status])
+         }), "active" === ui.status && ui.redeemableAt > Date.now() && (0, Oi.jsx)("span", {
+ ... (6 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L733` → after: `L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/286.js#L234) · [Before (L733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/286.js#L733)

```diff
-     function EG(VV, GV) {
+     function Ai(ii) {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L735` → after: `L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/286.js#L236) · [Before (L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/286.js#L735)

```diff
-         source: FV
+         intentIds: ui
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L737-L796` → after: `L238-L323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L238-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/286.js#L238-L323) · [Before (L737-L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/286.js#L737-L796)

```diff
-       return "pack" === FV || "claim" === FV ? void 0 : (0, EV.f)(FV, VV.defaultCompatibility)
-     }
- 
-     function uG(VV) {
-       const GV = VV.override(),
-         FV = VV.webGpuSetting(),
-         kV = null === GV && !0 !== FV && VV.DL(),
-         iV = null !== GV || null !== FV || kV ? null : VV.claimed(),
-         lV = null !== GV ? "override" : !0 === FV ? "setting" : kV ? "pack" : !1 === FV ? "setting" : null !== iV ? "claim" : "default",
-         fV = function(VV) {
-           return "override" === VV || "setting" === VV
-         }(lV);
-       if ("webgl" === GV || "webgl1" === GV || "webgl" === iV || "setting" === lV && !1 === FV) return {
-         source: lV,
-         asked: fV,
-         refused: "not_requested"
- ... (44 more removed lines; see GitHub link above)
+       const {
+         t: Ui
+       } = (0, Ri.H)(), [ei, Wi] = (0, Si.useState)(null), [mi, li] = (0, Si.useState)(!1), [Gi, Ii] = (0, Si.useState)(!0), [vi, Pi] = (0, Si.useState)(0), [Di, Zi] = (0, Si.useState)(ui);
+       Di !== ui && (Zi(ui), Pi(0)), (0, Si.useEffect)((() => {
+         let ii, Ui = !1;
+         Ii(!0);
+         const ei = ui => {
+           Ii(!1);
+           const Ui = Fi[vi];
+           ui || void 0 === Ui || (ii = setTimeout((() => {
+             Pi(vi + 1)
+           }), Ui))
+         };
+         return async function() {
+           return (await (0, ci.postJsonWithMetricsCookiesAndJsonResponse)(`${Ki.clientSideServerUrls.indexUrl}${yi.d}`, {}, {
+             retries: 1
+ ... (70 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L798-L807` → after: `L325-L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L325-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/286.js#L325-L326) · [Before (L798-L807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/286.js#L798-L807)

```diff
-     function vG(VV, GV) {
-       return "vega_webgpu_no_indirect" === VV.vegaArm || (!(null === VV.adapter || !(0, wV.B)(VV.adapter, GV) || "gen9_no_indirect" !== jV.e.intel_gen9_indirect_v1) || (!(null === VV.adapter || !(0, wV.y)(VV.adapter, GV)) || null))
-     }
-     async function SG(VV, GV) {
-       let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : AG().gpu,
-         kV = arguments.length > 3 ? arguments[3] : void 0;
-       const iV = WG(VV, GV, kV);
-       if (null !== iV) return iV;
-       if (null === FV) return !1;
-       try {
+     function Uu() {
+       return uu ??= async function() {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L809-L853` → after: `L328-L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L328-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/286.js#L328-L338) · [Before (L809-L853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/286.js#L809-L853)

```diff
-         const VV = await (0, mV.l)(FV.requestAdapter({
-           powerPreference: "low-power"
-         }).then((async VV => (null !== VV && await (0, pV.f)(VV), VV))), RF, `the low-power requestAdapter didn't settle in ${RF/1e3} s`);
-         return (0, wV.y)(null !== (lV = null === VV || void 0 === VV ? void 0 : VV.info) && void 0 !== lV ? lV : {}, kV)
-       } catch (fV) {
-         return fV instanceof mV.f
-       }
-     }
- 
-     function PG(VV, GV, FV) {
-       let kV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, LV.pageOperatingSystem)();
-       if ("webgpu" !== VV.backend) return !1;
-       const iV = kF(VV, GV, "terrainFetch", "texture", "storage");
-       return null !== iV ? iV : null !== VV.adapter && ((0, wV.r)(VV.adapter, FV) || (0, wV.n)(VV.adapter, kV))
-     }
- 
- ... (29 more removed lines; see GitHub link above)
+         await ci.userContextManager.getCurrentUserContext().catch((() => {}));
+         const {
+           offering: ui
+         } = await (0, Bi.getBillingClient)().getOfferings(bi.h);
+         return {
+           packages: new Map((null !== (ii = null === ui || void 0 === ui ? void 0 : ui.packages) && void 0 !== ii ? ii : []).filter(wi.d).map((ii => [ii.productId, ii]))),
+           waiverRequired: (0, yi.n)(null === ui || void 0 === ui ? void 0 : ui.hostDetails)
+         }
+       }().catch((ii => {
+         throw uu = null, ii
+       })), uu
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L858-L870` → after: `L343-L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L343-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/286.js#L343-L348) · [Before (L858-L870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/286.js#L858-L870)

```diff
-       return "webgl" !== VV.backend ? null : null !== (kV = kF(VV, GV, "lifeformFold", "1", "0")) && void 0 !== kV ? kV : !FV && null
-     }
- 
-     function hG(VV, GV) {
-       if ("webgl" === VV.backend) {
-         var FV;
-         const kV = !0 === kF(VV, GV, "glFenceTrim", "on", "off"),
-           iV = !0 === kF(VV, GV, "constantArrays", "on", "off"),
-           lV = null !== (FV = kF(VV, GV, "particleRecords", "inst", "tex")) && void 0 !== FV ? FV : "inst" === jV.e.infernal_records_inst_v1;
-         return (kV ? JV.f : 0) | (iV ? JV.b : 0) | (lV ? JV.j : 0)
-       }
-       if ("webgpu" === VV.backend) {
-         return (!0 === kF(VV, GV, "gpuWorkDoneTrim", "on", "off") ? JV.g : 0) | ("vega_webgpu_pacing" === VV.vegaArm ? JV.l : 0)
+       return {
+         definition: ii,
+         tier: null !== (ei = iu.get(ii.sku)) && void 0 !== ei ? ei : 0,
+         bonusPercent: (0, Ji.j)(ii.usdPrice, ii.gems),
+         package: ui,
+         price: Ui
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L891-L903` → after: `L360-L369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L360-L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/286.js#L360-L369) · [Before (L891-L903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/286.js#L891-L903)

```diff
-       return "webgpu" !== VV.backend || GV && (null === VV.adapter || !(0, YV.N)(VV.adapter))
-     }
- 
-     function FF(VV, GV, FV, kV) {
-       const iV = new URLSearchParams(GV).get(FV),
-         lV = null !== iV && void 0 !== iV ? iV : null === VV ? null : (0, IV.h)(FV);
-       return null !== lV && kV(lV) ? (rG ||= null === iV && "webgpu" === (null === VV || void 0 === VV ? void 0 : VV.backend), lV) : null
-     }
- 
-     function kF(VV, GV, FV, kV, iV) {
-       const lV = FF(VV, GV, FV, (VV => VV === kV || VV === iV));
-       return null === lV ? null : lV === kV
-     }
+       const Ui = mu[ii];
+       return (Math.floor(ui / Ui) + 1) * Ui
+     }
+     var Gu = Ui(5117),
+       Iu = Ui(5070),
+       vu = Ui(5139),
+       Su = Ui(31),
+       Pu = Ui(1521);
+     const Du = 6e5;
+     let Zu = !1;
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L906` → after: `L372-L378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L372-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/286.js#L372-L378) · [Before (L906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/286.js#L906)

```diff
-       return null !== VV && "missing" in VV
+       return {
+         kind: "info",
+         key: "giftCard:paymentUnconfirmed",
+         values: {
+           reference: ii
+         }
+       }
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L909-L911` → after: `L381-L388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L381-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/286.js#L381-L388) · [Before (L909-L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/286.js#L909-L911)

```diff
-     function lF(VV) {
-       return 1 === VV.missing.length && VV.missing[0] === FG
-     }
+     function Qu() {
+       const ii = (0, vu.c)(),
+         [ui, Ui] = (0, Si.useState)(null),
+         [ei, Ri] = (0, Si.useState)([]),
+         [Wi, mi] = (0, Si.useState)((() => Zu)),
+         [li] = (0, Si.useState)((() => new Gu.b(Bi.getBillingClient, Bi.addPurchaseRecordOrTimerListener))),
+         Gi = (0, Si.useRef)(new Set),
+         Ii = (0, Si.useRef)(!1);
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L913-L927` → after: `L390-L493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L390-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/286.js#L390-L493) · [Before (L913-L927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/286.js#L913-L927)

```diff
-     function fF(VV) {
-       let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : !IF(),
-         FV = arguments.length > 2 ? arguments[2] : void 0;
-       return GV ? function(VV) {
-         let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : KV.e,
-           FV = arguments.length > 2 ? arguments[2] : void 0;
-         try {
-           const kV = "start_failed" === VV || "pipeline_failed" === VV,
-             iV = (0, VG.h)(VV, FV),
-             lV = GV.turnOffWebGpuAfterDeviceLoss(kV ? "visible" : (0, YV.o)((0, eV.i)()), kV, iV);
-           return rG && (0, IV.y)("webgpuLoss"), GV.isWebGpuOffAfterLoss() && "webgpu" === DG(gV.j.getItem(XV.i)) && gV.j.removeItem(XV.i), (0, yV.o)("webgpuloss") && (0, dV.c)((GV => {
-             var FV;
-             GV.noteWebGpuLoss(lV ? VV : `${VV}, which storage didn't keep`, null !== (FV = iV.message) && void 0 !== FV ? FV : null)
-           })), lV
-         } catch {
+       function vi(ii) {
+         Ri((ui => ui.includes(ii) ? ui : [...ui, ii]))
+       }(0, Si.useEffect)((() => {
+         Ii.current = !0;
+         const ii = li.listen(),
+           ui = Gi.current;
+         return () => {
+           Ii.current = !1, ii();
+           for (const ii of ui) clearTimeout(ii);
+           ui.clear()
+         }
+       }), [li]);
+       const Pi = void 0 !== (null === ui || void 0 === ui ? void 0 : ui.pendingIntentId);
+       return {
+         buyHeld: ii || Pi,
+         notice: ui,
+ ... (88 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L949-L997` → after: `L500-L503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L500-L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/286.js#L500-L503) · [Before (L949-L997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/286.js#L949-L997)

```diff
-       return !!XF(VV) || VV instanceof Error && !(VV instanceof WebAssembly.RuntimeError) && VV.message.startsWith(`${aV.z.RenderSurfaceUnusable}:`)
-     }
- 
-     function XF(VV) {
-       const {
-         name: GV,
-         message: FV
-       } = null !== VV && void 0 !== VV ? VV : {};
-       return "InvalidStateError" === GV && "string" === typeof FV && FV.startsWith("GPUDevice.")
-     }
- 
-     function MF(VV) {
-       const GV = VV;
-       return "function" === typeof GV.Rx && "function" === typeof GV.Nx ? GV : null
-     }
- 
- ... (33 more removed lines; see GitHub link above)
+       const ui = Math.max(1, ii);
+       return {
+         "--gift-card-columns": ui,
+         "--gift-card-phone-columns": 4 === ui ? 2 : ui
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L1036-L1084` → after: `L508-L613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L508-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/286.js#L508-L613) · [Before (L1036-L1084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/286.js#L1036-L1084)

```diff
-       return (0, iV.i)() || (0, fV.shaderPackPresetV2ArmLowAppliesOnGl)() || (0, lV.f)() ? "low" : "classic"
-     }
-     const yV = {
-         classic: 0,
-         low: 1
-       },
-       IV = 0,
-       dV = 1,
-       XV = 2,
-       MV = 3,
-       LV = {
-         [dV]: "another build's",
-         [XV]: "altered",
-         [MV]: "not a look's file"
-       },
-       jV = {};
- ... (33 more removed lines; see GitHub link above)
+       const {
+         t: ii
+       } = (0, Ri.H)(), {
+         onSale: ui,
+         cards: Ui,
+         waiverRequired: ei
+       } = function() {
+         var ii, ui;
+         const [Ui, ei] = (0, Si.useState)(null), [Ri, Wi] = (0, Si.useState)(!0), [mi, li] = (0, Si.useState)(0);
+         (0, Si.useEffect)((() => {
+           let ii, ui = !1;
+           return Uu().then((ii => {
+             ui || (ei(ii), Wi(!1))
+           }), (Ui => {
+             console.warn("Billing: loading the gift card offering failed, so the page shows US list prices until it loads:", Ui), ui || (Wi(!1), ii = setTimeout((() => {
+               li((ii => ii + 1))
+ ... (90 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L1087-L1099` → after: `L619-L647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L619-L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/286.js#L619-L647) · [Before (L1087-L1099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/286.js#L1087-L1099)

```diff
-     function gV(VV) {
-       const GV = VV;
-       return "function" !== typeof GV.lGV || "function" !== typeof GV.iGV ? null : new eV(GV)
-     }
-   },
-   41669: (VV, GV, FV) => {
-     FV.d(GV, {
-       e: () => kV,
-       h: () => fV,
-       i: () => iV,
-       l: () => lV
-     });
-     const kV = 1e4;
+     function tu() {
+       const {
+         t: ii
+       } = (0, Ri.H)(), [ui, Ui] = (0, Si.useState)(!1);
+       return (0, Oi.jsxs)(Oi.Fragment, {
+         children: [(0, Oi.jsx)(su.d, {
+           onClick: () => {
+             Ui(!0)
+           },
+           children: ii("giftCard:termsTitle")
+         }), ui && (0, Oi.jsx)(ti, {
+           close: () => {
+             Ui(!1)
+           },
+           children: (0, Oi.jsxs)("div", {
+             className: "GiftCardTerms",
+ ... (13 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L1101-L1102` → after: `L649-L733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L649-L733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/286.js#L649-L733) · [Before (L1101-L1102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/286.js#L1101-L1102)

```diff
-     function iV(VV) {
-       return VV instanceof Error && /GPU device creation failed: the WebGL[12]? context is lost/.test(VV.message)
+     function hu() {
+       const {
+         t: ii
+       } = (0, Ri.H)();
+       return (0, du.p)() ? (0, Oi.jsxs)(li.e, {
+         children: [(0, Oi.jsxs)("main", {
+           className: "GiftCardPageBody",
+           children: [(0, Oi.jsxs)("header", {
+             className: "GiftCardPageHeader",
+             children: [(0, Oi.jsx)("h1", {
+               className: "FullyFancyText",
+               children: ii("giftCard:heading")
+             }), (0, Oi.jsx)("p", {
+               className: "SmallTextBold",
+               children: ii("giftCard:subline")
+             })]
+ ... (69 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L1105-L1142` → after: `L736-L742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L736-L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/286.js#L736-L742) · [Before (L1105-L1142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/286.js#L1105-L1142)

```diff
-     function lV(VV) {
-       return VV instanceof Error && /^\d+: (GPU device creation failed: the WebGL[12]? context is lost|no GPU adapter: the browser has no WebGL[12]? \(a new canvas has one\))/.test(VV.message)
-     }
-     class fV {
-       constructor(VV) {
-         var GV, FV;
-         this.lossSeen = !1, this.restoredSeen = !1, this.wake = null, this.target = void 0, this.onLost = VV => {
-           var GV;
-           VV.preventDefault(), this.lossSeen = !0, this.restoredSeen = !1, null === (GV = this.wake) || void 0 === GV || GV.call(this)
-         }, this.onRestored = () => {
-           var VV;
-           this.restoredSeen = !0, null === (VV = this.wake) || void 0 === VV || VV.call(this)
-         };
-         const kV = VV;
-         this.target = "function" === typeof(null === kV || void 0 === kV ? void 0 : kV.addEventListener) && "function" === typeof kV.removeEventListener ? kV : null, null === (GV = this.target) || void 0 === GV || GV.addEventListener("webglcontextlost", this.onLost), null === (FV … [truncated]
-       }
- ... (22 more removed lines; see GitHub link above)
+     function gu() {
+       const {
+         t: ii
+       } = (0, Ri.H)();
+       return null === (0, Wi.f)() ? null : (0, Oi.jsx)("li", {
+         children: ii("giftCard:what3")
+       })
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L1145` → after: `L745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/286.js#L745) · [Before (L1145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/286.js#L1145)

```diff
-   41679: (VV, GV, FV) => {
+   39410: (ii, ui, Ui) => {
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L1147-L1157` → after: `L747-L748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L747-L748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/286.js#L747-L748) · [Before (L1147-L1157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/286.js#L1147-L1157)

```diff
-       b: () => dV,
-       f: () => yV,
-       g: () => IV,
-       j: () => jV,
-       l: () => LV,
-       m: () => eV,
-       o: () => RV,
-       r: () => MV,
-       v: () => XV,
-       w: () => YV,
-       z: () => gV
+       d: () => Ii,
+       h: () => vi
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L1159-L1176` → after: `L750-L760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L750-L760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/286.js#L750-L760) · [Before (L1159-L1176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/286.js#L1159-L1176)

```diff
-     var kV = FV(838),
-       iV = FV(116);
-     const lV = 1,
-       fV = 2,
-       KV = 3,
-       yV = 4,
-       IV = 8,
-       dV = 16,
-       XV = 32,
-       MV = 64,
-       LV = 128,
-       jV = 512,
-       RV = 256,
-       eV = 1024;
- 
-     function gV(VV, GV) {
- ... (2 more removed lines; see GitHub link above)
+     const ei = Ui.p + "static/media/giftCard2100.1e9900c2f585fe0ff91c.webp",
+       Ri = Ui.p + "static/media/giftCard2100_small.163477753d762e232e88.webp",
+       Wi = Ui.p + "static/media/giftCard5250.2ed4e9ee30146af0e587.webp",
+       mi = Ui.p + "static/media/giftCard11000.3e5f7d5784d8e615234e.webp",
+       li = Ui.p + "static/media/giftCard22000.df0ce854936817fd62f1.webp",
+       Gi = new Map([
+         [2100, ei],
+         [5250, Wi],
+         [11e3, mi],
+         [22e3, li]
+       ]);
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L1179-L1185` → after: `L763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/286.js#L763) · [Before (L1179-L1185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/286.js#L1179-L1185)

```diff
-       var GV;
-       const FV = (0, iV.pageOperatingSystem)();
-       return null !== (GV = function(VV, GV, FV, kV) {
-         if ("android" === GV && !FV) return "flush" === kV ? "webgl" === VV ? lV : void 0 : "pause_compiles" !== kV || "webgl" !== VV && "webgpu" !== VV ? void 0 : fV
-       }(VV, FV, (0, iV.isMobileApp)(), kV.e.android_held_frames_v1)) && void 0 !== GV ? GV : function(VV, GV, FV) {
-         return "windows" !== GV || "webgl" !== VV && "webgpu" !== VV || "capped" !== FV ? void 0 : KV
-       }(VV, FV, kV.e.cpu_warm_links_v1)
+       return Gi.get(ii)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L1188` → after: `L767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/286.js#L767) · [Before (L1188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/286.js#L1188)

```diff
-   41639: (VV, GV, FV) => {
+   39163: (ii, ui, Ui) => {
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L1191-L1212` → after: `L770-L771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L770-L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/286.js#L770-L771) · [Before (L1191-L1212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/286.js#L1191-L1212)

```diff
-       g: () => VG,
-       k: () => LG,
-       n: () => bV,
-       p: () => RG,
-       s: () => XG,
-       w: () => zV,
-       z: () => QV,
-       B: () => sV,
-       E: () => kG,
-       H: () => lG,
-       I: () => tG,
-       L: () => OG,
-       O: () => dG,
-       P: () => GG,
-       R: () => yG,
-       U: () => AG,
- ... (6 more removed lines; see GitHub link above)
+       e: () => Ri,
+       f: () => li
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L1214-L1236` → after: `L773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/286.js#L773) · [Before (L1214-L1236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/286.js#L1214-L1236)

```diff
-     var kV = FV(162),
-       iV = FV(21),
-       lV = FV(6596),
-       fV = FV(116),
-       KV = FV(829),
-       yV = FV(5915),
-       IV = FV(2522),
-       dV = FV(1042),
-       XV = FV(1035),
-       MV = FV(36),
-       LV = FV(2520),
-       jV = FV(1021),
-       RV = FV(41648),
-       eV = FV(41702),
-       gV = FV(41677),
-       YV = FV(41710),
- ... (7 more removed lines; see GitHub link above)
+     var ei = Ui(39156);
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L1239-L1243` → after: `L776-L779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L776-L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/286.js#L776-L779) · [Before (L1239-L1243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/286.js#L1239-L1243)

```diff
-       return function(VV, GV, FV, kV) {
-         if ("webgl" !== VV || "windows" !== GV) return;
-         const iV = kV();
-         return null !== iV && (qV.has(iV) || AV.has(iV) && "capped" === FV) ? tV : void 0
-       }(VV.backend, (0, fV.pageOperatingSystem)(), oV.e.khr_warm_links_v1, (() => (0, OV.c)(VV)))
+       return new Date(ii).toLocaleString(void 0, {
+         dateStyle: "medium",
+         timeStyle: "short"
+       })
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L1247-L1304` → after: `L783-L786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L783-L786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/286.js#L783-L786) · [Before (L1247-L1304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/286.js#L1247-L1304)

```diff
-       return function(VV, GV, FV) {
-         if ("android" === GV) return !1;
-         if ("webgl" !== VV || "windows" !== GV) return;
-         const kV = FV();
-         return (null === kV || !TV.has(kV)) && void 0
-       }(VV.backend, (0, fV.pageOperatingSystem)(), (() => (0, OV.c)(VV)))
-     }
-     var aV = FV(41735),
-       BV = (FV(41788), FV(41919)),
-       mV = FV(983),
-       DV = FV(989),
-       CV = FV(862),
-       UV = FV(913);
-     const JV = new Set(["windows", "macos", "chrome_os"]);
- 
-     function EV() {
- ... (42 more removed lines; see GitHub link above)
+       const ui = new Date(ii);
+       return ui.toDateString() === (new Date).toDateString() ? ui.toLocaleTimeString(void 0, {
+         timeStyle: "short"
+       }) : Ri(ii)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L1311-L1323` → after: `L790-L809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L790-L809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/286.js#L790-L809) · [Before (L1311-L1323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/286.js#L1311-L1323)

```diff
-       let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
-       switch (VV) {
-         case "override":
-           return `override:${null!==GV&&void 0!==GV?GV:"unknown"}`;
-         case "setting":
-           return `setting:${(0,WV.g)(!1,FV)}`;
-         case "claim":
-           return "claim:diag";
-         case "pack":
-         case "default":
-           return VV;
-         default:
-           return VV
+       switch (ui.reason) {
+         case "notYetRedeemable":
+           return ii("giftCardRedeem:notYetRedeemable", {
+             time: Ri(ui.redeemableAt)
+           });
+         case "verifyHuman":
+           return ii("accountRecovery:verifyHuman");
+         case "tooFast":
+           return ii(ei.i);
+         case "rateLimited":
+         case "dailyLimit":
+           return ii(`giftCardRedeem:${ui.reason}`, {
+             time: Wi(ui.retryAt)
+           });
+         case "invalid":
+         case "loginRequired":
+ ... (4 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L1333-L1500` → after: `L814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/286.js#L814) · [Before (L1333-L1500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/286.js#L1333-L1500)

```diff
-       xV = VV
-     }
-     let NV = !1;
- 
-     function zV() {
-       NV = !0
-     }
- 
-     function bV() {
-       return NV
-     }
-     let hV = !1;
- 
-     function QV() {
-       hV = !0
-     }
- ... (152 more removed lines; see GitHub link above)
+       return "invalid" === ii.reason || "notYetRedeemable" === ii.reason
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L1503` → after: `L817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/286.js#L817) · [Before (L1503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/286.js#L1503)

```diff
-   41677: (VV, GV, FV) => {
+   39401: (ii, ui, Ui) => {
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L1505-L1506` → after: `L819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/286.js#L819) · [Before (L1505-L1506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/286.js#L1505-L1506)

```diff
-       d: () => KV,
-       g: () => lV
+       d: () => Ri
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L1508-L1509` → after: `L821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/286.js#L821) · [Before (L1508-L1509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/286.js#L1508-L1509)

```diff
-     var kV = FV(989);
-     const iV = "provokingVertex";
+     var ei = Ui(1366);
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L1511-L1539` → after: `L823-L833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L823-L833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/286.js#L823-L833) · [Before (L1511-L1539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/286.js#L1511-L1539)

```diff
-     function lV(VV, GV) {
-       if ("webgl" !== VV) return;
-       const FV = new URLSearchParams(GV).get(iV);
-       return "first" === FV || "last" !== FV && null
-     }
-     const fV = new WeakSet;
- 
-     function KV(VV, GV) {
-       var FV, iV;
-       let lV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null !== (FV = null === (iV = globalThis.navigator) || void 0 === iV ? void 0 : iV.userAgent) && void 0 !== FV ? FV : "";
-       try {
-         !1 === GV || fV.has(VV) || (fV.add(VV), VV.addEventListener("webglcontextrestored", (() => {
-           KV(VV, GV, lV)
-         })));
-         const FV = VV.getContext("webgl2");
-         if (null === FV || FV.isContextLost()) return !1;
- ... (13 more removed lines; see GitHub link above)
+     function Ri(ii) {
+       let {
+         title: ui
+       } = ii;
+       return (0, ei.jsx)("h2", {
+         className: "StoreSectionDivider",
+         children: (0, ei.jsx)("span", {
+           className: "StoreSectionDividerTitle",
+           children: ui
+         })
+       })
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L1542` → after: `L836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/286.js#L836) · [Before (L1542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/286.js#L1542)

```diff
-   41694: (VV, GV, FV) => {
+   39175: (ii, ui, Ui) => {
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L1544-L1547` → after: `L838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/286.js#L838) · [Before (L1544-L1547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/286.js#L1544-L1547)

```diff
-       c: () => IV,
-       f: () => KV,
-       h: () => dV,
-       k: () => fV
+       c: () => Gi
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L1549-L1567` → after: `L840-L844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L840-L844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/286.js#L840-L844) · [Before (L1549-L1567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/286.js#L1549-L1567)

```diff
-     var kV = FV(1044),
-       iV = FV(1061);
-     let lV;
- 
-     function fV(VV) {
-       var GV;
-       const FV = lV;
-       return lV = void 0, null !== (GV = yV(VV)) && void 0 !== GV ? GV : FV
-     }
- 
-     function KV(VV) {
-       let GV;
-       try {
-         GV = yV(VV), void 0 !== GV && (lV = GV, (0, iV.e)((0, kV.q)(GV.reason, GV.message)))
-       } catch (FV) {
-         console.warn("Couldn't keep the WebGPU loss's cause", FV)
- ... (3 more removed lines; see GitHub link above)
+     var ei = Ui(5711),
+       Ri = Ui(1470),
+       Wi = Ui(5753),
+       mi = Ui(1939),
+       li = Ui(1366);
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L1570-L1583` → after: `L847-L874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L847-L874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/286.js#L847-L874) · [Before (L1570-L1583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/286.js#L1570-L1583)

```diff
-       var GV;
-       const FV = null === VV || void 0 === VV || null === (GV = VV.JN) || void 0 === GV ? void 0 : GV.call(VV),
-         kV = null === VV || void 0 === VV ? void 0 : VV.mN();
-       if (void 0 === kV) return;
-       const iV = new Error(kV);
-       return void 0 !== FV && (iV.reason = FV), iV
-     }
- 
-     function IV(VV) {
-       return VV instanceof Error ? VV : void 0
-     }
- 
-     function dV(VV, GV) {
-       return "lost" !== VV && "frames_refused" !== VV ? {} : (0, kV.q)("frames_refused" === VV ? VV : null === GV || void 0 === GV ? void 0 : GV.reason, null === GV || void 0 === GV ? void 0 : GV.message)
+       let {
+         text: ui,
+         shareLabel: Ui
+       } = ii;
+       const {
+         t: Gi
+       } = (0, Ri.H)(), [Ii, vi] = (0, Wi.k)(), Si = void 0 !== Ui && (0, Wi.f)();
+       return (0, li.jsxs)("div", {
+         className: "CopyTextRow",
+         children: [(0, li.jsx)("div", {
+           className: "CopyTextRowText",
+           children: ui
+         }), (0, li.jsx)(mi.e, {
+           className: "CopyTextRowButton",
+           onClick: () => {
+             Si ? (0, Wi.j)(ui, {
+ ... (12 more added lines; see GitHub link above)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L1586` → after: `L877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/286.js#L877) · [Before (L1586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/286.js#L1586)

```diff
-   41735: (VV, GV, FV) => {
+   39508: (ii, ui, Ui) => {
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L1591-L1627` → after: `L881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/286.js#L881) · [Before (L1591-L1627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/286.js#L1591-L1627)

```diff
-     var kV = FV(41744);
-     const iV = new WeakSet;
-     const lV = {
-         webgpu: async () => (function() {
-           let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : globalThis.GPUAdapter;
-           if (void 0 === VV || iV.has(VV.prototype)) return;
-           iV.add(VV.prototype);
-           const GV = VV.prototype.requestDevice;
-           VV.prototype.requestDevice = function(VV) {
-             var FV;
-             const iV = null !== (FV = null === VV || void 0 === VV ? void 0 : VV.requiredLimits) && void 0 !== FV ? FV : {},
-               lV = Object.keys(iV).filter((VV => !(VV in this.limits)));
-             if (0 === lV.length) return GV.call(this, VV);
-             const fV = Object.fromEntries(Object.entries(iV).filter((VV => {
-               let [GV] = VV;
-               return GV in this.limits
- ... (21 more removed lines; see GitHub link above)
+     var ei = Ui(80);
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L1629-L1649` → after: `L883-L888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L883-L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/286.js#L883-L888) · [Before (L1629-L1649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/286.js#L1629-L1649)

```diff
-     function yV() {
-       return KV ??= function() {
-         let VV = null;
-         try {
-           var GV, FV, iV;
-           const fV = document.createElement("canvas"),
-             KV = {
-               powerPreference: lV.d
-             };
-           if (VV = null !== (GV = fV.getContext("webgl2", KV)) && void 0 !== GV ? GV : fV.getContext("webgl", KV), !VV) return null;
-           const yV = VV.getExtension("WEBGL_debug_renderer_info");
-           if (!yV) return "unknown";
-           const IV = String(null !== (FV = VV.getParameter(yV.UNMASKED_RENDERER_WEBGL)) && void 0 !== FV ? FV : "");
-           return "" === IV ? "unknown" : (0, kV.m)(String(null !== (iV = VV.getParameter(yV.UNMASKED_VENDOR_WEBGL)) && void 0 !== iV ? iV : ""), IV)
-         } catch {
-           return null
- ... (5 more removed lines; see GitHub link above)
+     function Ri(ii, ui) {
+       (0, ei.useLayoutEffect)((() => {
+         if (!ui) return;
+         const Ui = document.documentElement.classList;
+         return Ui.add(ii), () => {
+           Ui.remove(ii)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L1651-L1660` → after: `L890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/286.js#L890) · [Before (L1651-L1660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/286.js#L1651-L1660)

```diff
-       }(), KV
-     }
- 
-     function IV(VV) {
-       const GV = (0, iV.pageOperatingSystem)();
-       return null === GV ? null : function(VV, GV, FV) {
-         const iV = "software_adapter" === VV.reason ? null : VV.adapter,
-           lV = null === iV || "" === iV.vendor ? null : (0, kV.k)(iV.vendor, iV.architecture);
-         return null !== lV && "other_intel" !== lV ? lV : fV.has(GV) ? null : FV()
-       }(VV, GV, yV)
+       }), [ii, ui])
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L1663` → after: `L893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/286.js#L893) · [Before (L1663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/286.js#L1663)

```diff
-   39189: (VV, GV, FV) => {
+   39156: (ii, ui, Ui) => {
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L1665-L1667` → after: `L895-L899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L895-L899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/286.js#L895-L899) · [Before (L1665-L1667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/286.js#L1665-L1667)

```diff
-       c: () => IV,
-       e: () => MV,
-       f: () => XV
+       d: () => Ri,
+       h: () => ei,
+       i: () => Wi,
+       k: () => li,
+       n: () => mi
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L1669-L1699` → after: `L901-L903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L901-L903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/286.js#L901-L903) · [Before (L1669-L1699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/286.js#L1669-L1699)

```diff
-     var kV = FV(989),
-       iV = FV(5926),
-       lV = FV(116),
-       fV = FV(825),
-       KV = FV(1072);
-     const yV = new Set;
- 
-     function IV() {
-       let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : yV;
-       if (KV.h) return;
-       const GV = (0, lV.pageOperatingSystem)();
-       if ("android" !== GV && "windows" !== GV) return;
-       if ("windows" === GV) {
-         if ((0, KV.e)("webgl_default")) return;
-         return VV => "qualcomm" === (0, lV.normaliseGpuVendor)((0, fV.b)(VV).vendor)
-       }
- ... (15 more removed lines; see GitHub link above)
+     const ei = "/index/gift-cards/redeem",
+       Ri = "/index/gift-cards/purchased",
+       Wi = "giftCardRedeem:tooFast";
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L1701-L1702` → after: `L905-L906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L905-L906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/286.js#L905-L906) · [Before (L1701-L1702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/286.js#L1701-L1702)

```diff
-     function XV(VV, GV) {
-       return "override" === VV ? () => !0 : GV()
+     function mi(ii) {
+       return "notRequired" !== (null === ii || void 0 === ii ? void 0 : ii.cancellationWaiver)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L1704-L1716` → after: `L908-L909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L908-L909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/286.js#L908-L909) · [Before (L1704-L1716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/286.js#L1704-L1716)

```diff
-     async function MV() {
-       try {
-         const VV = IV(),
-           GV = navigator.gpu;
-         if (void 0 === VV || void 0 === GV) return !1;
-         const FV = await (0, fV.o)(GV, {
-           seed: !1,
-           compatibility: VV
-         });
-         return "string" !== typeof FV && FV.compatibility && !(0, fV.i)(FV.adapter)
-       } catch (VV) {
-         return console.error("WebGPU compatibility-mode adapter request failed.", VV), !1
-       }
+     const li = {
+       cancellationWaiver: "1"
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L1719` → after: `L912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/286.js#L912) · [Before (L1719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/286.js#L1719)

```diff
-   41688: (VV, GV, FV) => {
+   39166: (ii, ui, Ui) => {
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L1721` → after: `L914-L915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L914-L915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/286.js#L914-L915) · [Before (L1721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/286.js#L1721)

```diff
-       e: () => KV,
+       c: () => Ri,
+       f: () => li,
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L1724-L1743` → after: `L918-L920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L918-L920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/286.js#L918-L920) · [Before (L1724-L1743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/286.js#L1724-L1743)

```diff
-     var kV = FV(829);
-     let iV = !1;
- 
-     function lV() {
-       let VV = null;
-       try {
-         return VV = document.createElement("canvas").getContext("webgl2"), null !== VV
-       } catch {
-         return !1
-       } finally {
-         try {
-           var GV, FV;
-           null === (GV = VV) || void 0 === GV || null === (FV = GV.getExtension("WEBGL_lose_context")) || void 0 === FV || FV.loseContext()
-         } catch {}
-       }
-     }
- ... (4 more removed lines; see GitHub link above)
+     const ei = "0123456789ABCDEFGHJKMNPQRSTVWXYZ",
+       Ri = 16,
+       Wi = 4;
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L1745-L1746` → after: `L922-L927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L922-L927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/286.js#L922-L927) · [Before (L1745-L1746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/286.js#L1745-L1746)

```diff
-     function KV() {
-       iV || "visible" !== document.visibilityState || !(0, kV.s)() && !lV() || (iV = !0, document.addEventListener("visibilitychange", fV))
+     function mi(ii) {
+       const ui = ii.toUpperCase().replace(/[\s-]/g, "").replace(/O/g, "0").replace(/[IL]/g, "1");
+       if (ui.length !== Ri) return null;
+       for (const Ui of ui)
+         if (!ei.includes(Ui)) return null;
+       return ui
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L1749-L1750` → after: `L930-L933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L930-L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/286.js#L930-L933) · [Before (L1749-L1750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/286.js#L1749-L1750)

```diff
-     function yV() {
-       return iV || lV()
+     function li(ii) {
+       const ui = [];
+       for (let Ui = 0; Ui < ii.length; Ui += Wi) ui.push(ii.slice(Ui, Ui + Wi));
+       return ui.join("-")
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L1752` → after: `L935-L936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L935-L936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/286.js#L935-L936) · [Before (L1752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/286.js#L1752)

```diff
-   }
+   },
+   42712: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/287.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/preprod.bloxd.io/chunks/js/287.js` (32 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3)

#### 1. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L4-L31` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/287.js#L4-L8) · [Before (L4-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/287.js#L4-L31)

```diff
-   39271: (VV, GV, FV) => {
-     FV.r(GV), FV.d(GV, {
-       MAX_BLOCK_ID: () => kV,
-       armourReductionOf: () => PV,
-       clipSizeOf: () => SV,
-       creativeAltNames: () => XG,
-       creativeCategoryOf: () => kG,
-       creativeItemCategories: () => yV,
-       creativeItemCategoryIcons: () => IV,
-       creativeItemIds: () => VG,
-       dashImpulseOf: () => HV,
-       descriptionOf: () => ZV,
-       displayNameOf: () => rV,
-       dropsNothing: () => sV,
-       enchantmentPerksOf: () => hV,
-       gunTypeOf: () => xV,
- ... (12 more removed lines; see GitHub link above)
+   39210: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       d: () => Wi,
+       h: () => Ri,
+       i: () => ei
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L33-L54` → after: `L10-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L10-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/287.js#L10-L56) · [Before (L33-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/287.js#L33-L54)

```diff
-     const kV = 13186,
-       iV = "''WL&M3GT%cM)MK$YE1aM2'I+F+O_*c^*=%'%%%%%%%K>F>%%)K=H=%%[*W5_5['[R$ZW$S%[X&NH&L5C$W$5,KS&%]]&I%^Z&NM&b7TK$Y6G,Y>%M%M7P6$WD%Vc$LZ$OY$%+Q[&;S$/G$N&W%F$W%F$S$N&G'.F$c%`'1+%)41(1(+49$(2=b$/`N,RN,K/CO-%%%HK1Q0EC$O(''P`&O$%-%%^R2-*)&%;NV/ZT%IT%3XM$%%%%%_U$%b73.%%`-T-%%%%%%L … [truncated]
-       lV = "O]<%%%%%UF%%%%%'%%%%3%%%%'%%%%'%%%%HH%+-+-D$+-+-D$+-+-D$+-+-%%'%&T$55W/+++++++++5MV$%%%%ZL$)&[$&3Z$&[$>.'/'>3?.Z1'%4'$_a<bP=]2:9/@%'%+OX$VH$%IO$1+-%'%%(B%%%%M$1+-%'%%(B%%%%M$1+-%'%%(B%%%%M$1+-%'%%(B%%%%C$%'%&)%'%&)%'%&+%+-%%%%%%%'%&+%+-%%%%%%%'%&+%+-%%%%%%%'%&+%+-%%%% … [truncated]
-       fV = "S-$SW$$R&$bN2$GY'$/$/$/$/$/$/$/$/$/$/$/$/$/$/$/$`b&$MU$$]D9$+$QQ7$)$'$)$4$)$X*$I6$-$%$%$JE:$`E:$%%%$]5$b7$ZI=$%$%$%$%$%$%$%$%$%$)$N+$EG&$ZT%$IT%$3$XM$$%$%$%$%$%$Z1$Y[$$Wa9$'$'$'$-&+&%&)&4&1&(&1*(*+&4&9&$&(&2&=&E$&'&%&%&%&1%_%$IY%$'%'$/%VN?$%$D.$$$Uc&$S$$S$$S$$S$$S$$S$ … [truncated]
-       KV = "Crafting Table|Cauldron|Sign|One-Way Glass|Green One-Way Glass|White One-Way Glass|Light Gray One-Way Glass|Gray One-Way Glass|Black One-Way Glass|Brown One-Way Glass|Red One-Way Glass|Orange One-Way Glass|Yellow One-Way Glass|Lime One-Way Glass|Cyan One-Way Glass|Lig … [truncated]
-       yV = ["building", "colours", "nature", "decoration", "utility", "tools", "combat", "food", "mobs", "materials", "worldTools"],
-       IV = {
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
+     const ei = 64,
+       Ri = 1e6;
+     class Wi {
+       constructor() {
+         this.timedTotal = 0, this.usTotal = 0, this.primed = !1, this.timed = 0, this.us = 0
+       }
+       read(ii, ui) {
+         const Ui = ii - this.timedTotal >>> 0,
+           Wi = ui - this.usTotal >>> 0,
+           mi = this.primed;
+         return this.timedTotal = ii, this.usTotal = ui, this.primed = !0, !(!mi || Ui > ei || Wi > Ui * Ri) && (this.timed = Ui, this.us = Wi, !0)
+       }
+       reset() {
+         this.primed = !1
+       }
+     }
+ ... (31 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L56-L60` → after: `L58-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L58-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/287.js#L58-L118) · [Before (L56-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/287.js#L56-L60)

```diff
-     function LV(VV) {
-       let GV = null;
-       return FV => {
-         var kV;
-         return GV ??= (0, XV.F)(VV, 14759), null !== (kV = GV[FV]) && void 0 !== kV ? kV : 0
+     function Zi() {
+       return null !== Di && !(0, Wi.isMobile)()
+     }
+     var Xi = Ui(6357),
+       Qi = Ui(6366),
+       zi = Ui(45);
+     class Yi {
+       constructor() {
+         this.windows = 0, this.fpsSum = 0, this.masked = !1, this.clean = 0, this.cleanFpsSum = 0, this.minFps = 1 / 0, this.cleanMinFps = 1 / 0, this.gpuTimed = 0, this.gpuUs = 0, this.held = 0, this.mainMs = 0, this.mainSpanMs = 0, this.cleanMainMs = 0, this.cleanMainSpanMs = 0
+       }
+       add(ii, ui, Ui) {
+         this.windows += ui, this.fpsSum += ii * ui, this.minFps = Math.min(this.minFps, ii), this.masked ||= Ui.masked, Ui.masked || (this.clean += ui, this.cleanFpsSum += ii * ui, this.cleanMinFps = Math.min(this.cleanMinFps, ii)), this.held += Ui.held, this.mainMs += Ui.mainMs, … [truncated]
+       }
+       fps() {
+         return this.clean > 0 ? this.cleanFpsSum / this.clean : this.fpsSum / this.windows
+       }
+ ... (45 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L65-L70` → after: `L123-L530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L123-L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/287.js#L123-L530) · [Before (L65-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/287.js#L65-L70)

```diff
-       const kV = LV(VV);
-       let iV = null,
-         lV = [];
-       return VV => {
-         const fV = kV(VV);
-         if (0 !== fV) return null === iV && (iV = GV.split(XV.w), lV = new Array(iV.length)), lV[fV - 1] ??= FV(iV[fV - 1])
+       const {
+         fast: ei,
+         masked: Ri,
+         longFrame: Wi,
+         paced: mi
+       } = ii;
+       return !Wi && (ei && !mi || ui) ? Ri && !Ui ? "hold" : "rise" : Ri ? ii.dropping ? "break" : "hold" : (Wi ? ei || ui : ei && !Ui) ? "hold" : "break"
+     }
+     const fi = di.windowMs,
+       Ni = di.settleMs,
+       yi = di.graceMs,
+       Ki = di.minIntervals,
+       ci = 1e3 * Ki / fi,
+       oi = Math.floor(1e4 / fi),
+       Fi = Ti.backoffMs,
+       xi = Ti.maxMs;
+ ... (392 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L75` → after: `L541-L544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L541-L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/287.js#L541-L544) · [Before (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/287.js#L75)

```diff
-       return VV
+       var ui;
+       const Ui = Math.floor(ii + 1e-6),
+         ei = null !== (ui = Li[Ui]) && void 0 !== ui ? ui : "many";
+       return ii - Ui < .001 ? ei : `${ei} plus`
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L79` → after: `L548-L557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L548-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/287.js#L548-L557) · [Before (L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/287.js#L79)

```diff
-       return VV === XV.g ? null : (0, XV.G)(VV)
+       let {
+         fps: ui,
+         targetFps: Ui
+       } = ii;
+       if (null === ui || null === Ui || Ui <= 0) return "fps unread";
+       const {
+         cleanShare: ei,
+         dropShare: Ri
+       } = Ii.e.target;
+       return ui >= Ui * ei ? "fps at target" : ui < Ui * Ri ? "fps dropping" : "fps near target"
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L108-L112` → after: `L561-L565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L561-L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/287.js#L561-L565) · [Before (L108-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/287.js#L108-L112)

```diff
-       const GV = gV(VV);
-       return null !== GV ? GV : tV(wV, VV, (() => {
-         const GV = (0, dV.f)(VV);
-         return void 0 === GV ? void 0 : (0, XV.M)(GV)
-       }))
+       let {
+         dpr: ui,
+         displayScale: Ui
+       } = ii;
+       return null === Ui ? "display scale none" : Math.abs(ui - Ui) < .001 ? "display scale same" : "display scale zoomed"
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L115-L120` → after: `L568-L572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L568-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/287.js#L568-L572) · [Before (L115-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/287.js#L115-L120)

```diff
-     function ZV(VV) {
-       const GV = YV(VV);
-       return null !== GV ? GV : tV(oV, VV, (() => {
-         var GV;
-         return null !== (GV = (0, XV.J)(rV(VV))) && void 0 !== GV ? GV : void 0
-       }))
+     function Uu() {
+       var ii, ui;
+       if ("undefined" === typeof document) return !1;
+       const Ui = document;
+       return null !== (null !== (ii = null !== (ui = Ui.fullscreenElement) && void 0 !== ui ? ui : Ui.webkitFullscreenElement) && void 0 !== ii ? ii : null) || "function" === typeof window.matchMedia && window.matchMedia("(display-mode: fullscreen)").matches
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L123-L124` → after: `L613-L614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L613-L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/287.js#L613-L614) · [Before (L123-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/287.js#L123-L124)

```diff
-     function WV(VV) {
-       return qV(VV)
+     function Yu() {
+       return (0, Gi.G)(Ri.c.get("clientEscMenuOptions").pixelScale) * (0, Gi.B)()
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L127-L128` → after: `L617-L618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L617-L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/287.js#L617-L618) · [Before (L127-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/287.js#L127-L128)

```diff
-     function vV(VV) {
-       return AV(VV)
+     function du() {
+       return (0, Si.d)() || (0, Qi.h)()
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L131-L132` → after: `L621-L627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L621-L627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/287.js#L621-L627) · [Before (L131-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/287.js#L131-L132)

```diff
-     function SV(VV) {
-       return TV(VV)
+     function su() {
+       const ii = Yu(),
+         ui = (0, Gi.q)(ii);
+       return du() ? function(ii, ui) {
+         const Ui = Au(ii, ui) + 1;
+         return ii.slice(Ui < ii.length ? Ui : 0)
+       }(ui, ii) : Ou() ? (0, Pi.m)(ui, ii) : null === (0, Si.k)() ? ui : ui.slice(Au(ui, ii))
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L135-L136` → after: `L630-L631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L630-L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/287.js#L630-L631) · [Before (L135-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/287.js#L135-L136)

```diff
-     function PV(VV) {
-       return cV(VV)
+     function Ou() {
+       return !du() && (0, Pi.p)() && !(0, Xi.h)()
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L140` → after: `L635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/287.js#L635) · [Before (L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/287.js#L140)

```diff
-       return pV(VV)
+       return null === (0, Pi.h)() || du() || (0, Xi.h)() ? null : (0, Pi.d)((0, Gi.q)(ii), ii)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L143-L144` → after: `L641-L642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L641-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/287.js#L641-L642) · [Before (L143-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/287.js#L143-L144)

```diff
-     function nV(VV) {
-       return aV(VV)
+     function gu(ii, ui) {
+       hu.has(ii) || (hu.add(ii), (0, Pu.o)(ui))
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L147-L148` → after: `L646-L666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L646-L666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/287.js#L646-L666) · [Before (L147-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/287.js#L147-L148)

```diff
-     function xV(VV) {
-       return BV(VV)
+     function ku() {
+       if (null === ru) {
+         const ii = new URLSearchParams(window.location.search).get("stepProbe"),
+           {
+             keepShare: ui,
+             weakKeepShare: Ui
+           } = Ii.e.probe;
+         if (null === ii) ru = {
+           share: (0, vi.g)() ? Ui : 0,
+           byUrl: !1
+         };
+         else {
+           const ei = Number(ii),
+             Ri = 1 === ei ? (0, Wu.f)() ? Ui : ui : ei > .5 && ei < 1 ? ei : 0;
+           0 !== ei && 0 === Ri && console.warn(`?stepProbe=${ii} is not 0, 1 or a share over 0.5 and under 1: the probe is off`), ru = {
+             share: Ri,
+ ... (5 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L151-L152` → after: `L669-L670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L669-L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/287.js#L669-L670) · [Before (L151-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/287.js#L151-L152)

```diff
-     function sV(VV) {
-       return 0 !== DV(VV)
+     function ju() {
+       return ku().share
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L155-L156` → after: `L673-L674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L673-L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/287.js#L673-L674) · [Before (L155-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/287.js#L155-L156)

```diff
-     function NV(VV) {
-       return CV(VV)
+     function nu() {
+       return ku().byUrl ? Xu : Zu
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L159-L160` → after: `L677-L679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L677-L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/287.js#L677-L679) · [Before (L159-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/287.js#L159-L160)

```diff
-     function zV(VV) {
-       return 0 !== mV(VV)
+     function Vu() {
+       const ii = zi.i.getItem(nu());
+       return "object" !== typeof ii || null === ii || "string" !== typeof ii.gpu ? null : ii
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L164-L167` → after: `L683-L687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L683-L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/287.js#L683-L687) · [Before (L164-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/287.js#L164-L167)

```diff
-       const GV = UV(VV);
-       if (void 0 === GV || GV.startsWith(XV.s)) return null === GV || void 0 === GV ? void 0 : GV.slice(XV.s.length);
-       const FV = (0, dV.f)(VV);
-       return void 0 === FV ? void 0 : `${FV}${XV.w}${GV}`
+       return {
+         untilEpochMs: Date.now() + (ii.untilMs - performance.now()),
+         backoffMs: ii.backoffMs,
+         fps: ii.fps
+       }
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L171-L172` → after: `L691-L695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L691-L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/287.js#L691-L695) · [Before (L171-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/287.js#L171-L172)

```diff
-       var GV;
-       return null !== (GV = JV(VV)) && void 0 !== GV ? GV : MV
+       return void 0 === ii || "number" !== typeof ii.fps ? null : {
+         untilMs: performance.now() + (ii.untilEpochMs - Date.now()),
+         backoffMs: ii.backoffMs,
+         fps: ii.fps
+       }
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L178-L182` → after: `L701-L702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L701-L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/287.js#L701-L702) · [Before (L178-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/287.js#L178-L182)

```diff
-         const VV = [],
-           GV = new XV.A(iV);
-         let FV = 0;
-         for (; !GV.done;) FV += (0, XV.P)(GV.next()), VV.push(FV);
-         QV = Object.freeze(VV)
+         const ii = new URLSearchParams(window.location.search).get("msaa");
+         fu = Ri.c.get("clientEscMenuOptions").antiAliasing && ("0" === ii || "1" !== ii && (!(0, li.h)("antiAliasing") && (0, Wu.f)() || !(0, li.h)("antiAliasing") && (0, Qi.h)()))
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L189-L203` → after: `L708-L714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L708-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/287.js#L708-L714) · [Before (L189-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/287.js#L189-L203)

```diff
-       const GV = VG(),
-         FV = function() {
-           if (null === GG) {
-             const VV = new Map,
-               GV = new XV.A(lV);
-             let FV = 0;
-             for (; !GV.done;) FV += (0, XV.P)(GV.next()), VV.set(FV, VV.size);
-             GG = VV
-           }
-           return GG
-         }();
-       return VV.some((VV => FV.has(GV[VV]))) ? VV.sort(((VV, kV) => {
-         var iV, lV;
-         return (null !== (iV = FV.get(GV[VV])) && void 0 !== iV ? iV : 0) - (null !== (lV = FV.get(GV[kV])) && void 0 !== lV ? lV : 0)
-       })) : VV
+       const ui = "number" === typeof ii ? Date.now() - ii : -1;
+       return ui >= 0 && ui < Qu
+     }
+     let Ku = null;
+ 
+     function cu() {
+       return Ku ??= (0, Wi.getDeviceDefaultPixelScale)(), ou(Ku)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L207` → after: `L718-L749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L718-L749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/287.js#L718-L749) · [Before (L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/287.js#L207)

```diff
-       return EV(VV)
+       const ui = Ri.c.get("clientEscMenuOptions");
+       return ui.pixelSmoothing && !(0, li.h)("pixelScale") && ui.pixelScale === ii
+     }
+     let Fu = null,
+       xu = 0;
+ 
+     function au() {
+       if (null === Fu || xu !== Yu()) {
+         var ii;
+         xu = Yu();
+         const ui = Number(null !== (ii = new URLSearchParams(window.location.search).get(zu)) && void 0 !== ii ? ii : ""),
+           Ui = su();
+         if (ui > 0 && ui <= 1) Fu = (0, Gi.z)(Ui, Ui[0] / ui);
+         else {
+           const ii = Vu(),
+             ui = Au(Ui, Yu()),
+ ... (16 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L212` → after: `L754-L807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L754-L807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/287.js#L754-L807) · [Before (L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/287.js#L212)

```diff
-       return 0 !== ((null !== (FV = uV(VV)) && void 0 !== FV ? FV : 0) & GV)
+       const ei = ui.indexOf(null !== (Ui = ii.failedUpN) && void 0 !== Ui ? Ui : -1);
+       return ei >= 0 && yu(ii.failedUpAt) ? {
+         step: ei,
+         untilMs: performance.now() + Ii.e.stepUp.failWaitsMs[0]
+       } : null
+     }
+     let Ju = null;
+     const wu = new Mi.d;
+     let Bu = !1,
+       pu = "";
+     const Lu = new Set;
+ 
+     function Cu() {
+       for (const ii of Lu) ii()
+     }
+ 
+ ... (38 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L216` → after: `L811-L829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L811-L829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/287.js#L811-L829) · [Before (L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/287.js#L216)

```diff
-       return iG(VV, XV.d.OnlyInSearch)
+       return Lu.add(ii), () => {
+         Lu.delete(ii)
+       }
+     }
+ 
+     function GU(ii, ui, Ui) {
+       var Ri;
+       if (null !== Ju || Bu || (0, Wu.j)()) return;
+       const Wi = (0, Ru.g)(ii, ui, Ui);
+       null !== Wi && ((0, Wu.n)(Wi.vendor), (0, Qi.p)(), "" !== Wi.renderer && (0, ei.v)(Wi.vendor, Wi.renderer)), pu = `${ii}:${(null===Wi||void 0===Wi?void 0:Wi.renderer)||(null===Wi||void 0===Wi?void 0:Wi.vendor)||""}`, (null === (Ri = Vu()) || void 0 === Ri ? void 0 : Ri.gpu) … [truncated]
+         gpu: pu
+       }), Fu = null), DU(), XU.start(), document.addEventListener("visibilitychange", (() => {
+         if (document.hidden) try {
+           var ii, ui;
+           null === (ii = Tu) || void 0 === ii || ii.stop(), null === (ui = Ju) || void 0 === ui || ui.hidden()
+         } catch (Ui) {
+ ... (3 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L220` → after: `L836-L1091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L836-L1091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/287.js#L836-L1091) · [Before (L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/287.js#L220)

```diff
-       return iG(VV, XV.d.OnlyInCategory)
+       SU && dU(ii)
+     }
+ 
+     function DU() {
+       var ii;
+       const ui = null !== (ii = Vu()) && void 0 !== ii ? ii : {
+           gpu: pu
+         },
+         Ui = su();
+       IU = Yu();
+       const ei = au();
+       vU = Ui[0] === (0, Gi.q)(IU)[0] && null === (0, Si.k)(), SU = !(0, Qi.h)();
+       const Ri = function(ii, ui) {
+         return Ou() && (0, Pi.g)((0, Gi.q)(ui), ui) ? ii.length - 1 : null
+       }(Ui, IU);
+       qu = null !== Ri && void 0 !== Ri ? Ri : -1, Tu ??= null === (0, Pi.h)() ? null : new Su;
+ ... (240 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L224` → after: `L1095-L1104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R1095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L1095-L1104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/287.js#L1095-L1104) · [Before (L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/287.js#L224)

```diff
-       return iG(VV, XV.d.DevOnly)
+       const ui = {
+         fps: "left" === ii.why ? null : ii.fps,
+         targetFps: ii.targetFps
+       };
+       return void 0 !== ii.evidence && (ui.evidence = ii.evidence), ui
+     }
+ 
+     function YU(ii, ui) {
+       let Ui = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+       null !== Ju && Yu() !== IU || XU.note(ii, ui, Ui)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L228` → after: `L1108-L1120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R1108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L1108-L1120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/287.js#L1108-L1120) · [Before (L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/287.js#L228)

```diff
-       return !iG(VV, XV.d.HiddenByDefault) && void 0
+       zi.i.setItem(nu(), {
+         ...Vu(),
+         ...ii,
+         gpu: pu
+       })
+     }
+     let sU = 0,
+       OU = 0,
+       tU = 0,
+       TU = !1;
+ 
+     function qU() {
+       sU++
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L231` → after: `L1123-L1128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R1123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L1123-L1128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/287.js#L1123-L1128) · [Before (L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/287.js#L231)

```diff
-     function IG(VV, GV, FV, kV) {
+     function hU(ii, ui, Ui) {
+       let ei = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
+       if (ZU(), null === Ju) return;
+       ii - tU >= 1e3 && (TU = sU - OU > Ii.e.sceneChange.meshesPerSecond, OU = sU, tU = ii);
+       const Ri = cu(),
+         Wi = XU.lastAuto();
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L233-L234` → after: `L1130-L1132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R1130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L1130-L1132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/287.js#L1130-L1132) · [Before (L233-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/287.js#L233-L234)

```diff
-       const lV = null !== (iV = uV(VV)) && void 0 !== iV ? iV : 0;
-       return 0 !== (lV & XV.d.DisabledInPublicLobbies) && GV || 0 !== (lV & XV.d.DisabledInProduction) && !0 || !FV || !kV && 0 !== (lV & XV.d.DevOnly)
+       if (null !== Wi && Ri !== Wi && YU("chosen", QU()), lu.d.isHeld() || mu.d.isHeld() || Zi()) return null === (li = Tu) || void 0 === li || li.stop(), void Ju.paused(ii);
+       const Gi = Ui && !document.hidden;
+       null !== Tu && (Gi ? Tu.frame(ii, ui, Ri && Ju.currentStep() === qu) : Tu.stop()), Ju.frame(ii, ui, Gi && Ri, TU || ei > 0 || (0, mi.q)())
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L239-L250` → after: `L1136-L1159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R1136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L1136-L1159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/287.js#L1136-L1159) · [Before (L239-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/287.js#L239-L250)

```diff
-       if (null === dG) {
-         const VV = KV.split(XV.w),
-           GV = new Map,
-           FV = new XV.A(fV);
-         let kV = 0,
-           iV = 0;
-         for (; !FV.done;) {
-           kV += (0, XV.P)(FV.next());
-           const lV = FV.next();
-           GV.set(kV, Object.freeze(VV.slice(iV, iV + lV))), iV += lV
-         }
-         dG = GV
+       var ii, ui;
+       return null !== (ii = null === (ui = Ju) || void 0 === ui ? void 0 : ui.wantsCause()) && void 0 !== ii && ii
+     }
+ 
+     function rU(ii, ui) {
+       var Ui;
+       ii >= 0 && (null === (Ui = Ju) || void 0 === Ui || Ui.mainWork(ii, ui))
+     }
+ 
+     function kU(ii, ui) {
+       wu.read(ii, ui) && null !== Ju && Ju.gpuFrames(wu.timed, wu.us)
+     }
+ 
+     function jU() {
+       if (Bu) return;
+       Bu = !0;
+ ... (8 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L252` → after: `L1161-L1166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R1161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L1161-L1166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/287.js#L1161-L1166) · [Before (L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/287.js#L252)

```diff
-       return dG
+       YU("stopped", ii)
+     }
+ 
+     function nU() {
+       var ii;
+       null === (ii = Ju) || void 0 === ii || ii.resized(performance.now())
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/288.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/preprod.bloxd.io/chunks/js/288.js` (31 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468)

#### 1. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L4-L8` → after: `L4-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L4-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/288.js#L4-L31) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/288.js#L4-L8)

```diff
-   41500: (VV, GV, FV) => {
-     FV.d(GV, {
-       c: () => qV,
-       d: () => AV,
-       g: () => cV
+   39328: (ii, ui, Ui) => {
+     Ui.r(ui), Ui.d(ui, {
+       MAX_BLOCK_ID: () => ei,
+       armourReductionOf: () => Ai,
+       clipSizeOf: () => ai,
+       creativeAltNames: () => Du,
+       creativeCategoryOf: () => Wu,
+       creativeItemCategories: () => Gi,
+       creativeItemCategoryIcons: () => Ii,
+       creativeItemIds: () => Uu,
+       dashImpulseOf: () => Mi,
+       descriptionOf: () => oi,
+       displayNameOf: () => ci,
+       dropsNothing: () => wi,
+       enchantmentPerksOf: () => iu,
+       gunTypeOf: () => Ji,
+ ... (12 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L10-L30` → after: `L33-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L33-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/288.js#L33-L54) · [Before (L10-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/288.js#L10-L30)

```diff
-     var kV = FV(41492),
-       iV = FV(6476),
-       lV = FV(41509),
-       fV = FV(6482);
-     const KV = new(FV(41513).d)(new URL(FV.p + FV.u(43), FV.b), {
-       name: "figurePictureWorker",
-       type: "module"
-     });
-     var yV = FV(1173),
-       IV = FV(116);
-     const dV = 3e4,
-       XV = 1e4;
-     let MV = null,
-       LV = !1,
-       jV = 0;
-     const RV = new Map;
- ... (5 more removed lines; see GitHub link above)
+     const ei = 13186,
+       Ri = "''WL&M3GT%cM)MK$YE1aM2'I+F+O_*c^*=%'%%%%%%%K>F>%%)K=H=%%[*W5_5['[R$ZW$S%[X&NH&L5C$W$5,KS&%]]&I%^Z&NM&b7TK$Y6G,Y>%M%M7P6$WD%Vc$LZ$OY$%+Q[&;S$/G$N&W%F$W%F$S$N&G'.F$c%`'1+%)41(1(+49$(2=b$/`N,RN,K/CO-%%%HK1Q0EC$O(''P`&O$%-%%^R2-*)&%;NV/ZT%IT%3XM$%%%%%_U$%b73.%%`-T-%%%%%%L … [truncated]
+       Wi = "O]<%%%%%UF%%%%%'%%%%3%%%%'%%%%'%%%%HH%+-+-D$+-+-D$+-+-D$+-+-%%'%&T$55W/+++++++++5MV$%%%%ZL$)&[$&3Z$&[$>.'/'>3?.Z1'%4'$_a<bP=]2:9/@%'%+OX$VH$%IO$1+-%'%%(B%%%%M$1+-%'%%(B%%%%M$1+-%'%%(B%%%%M$1+-%'%%(B%%%%C$%'%&)%'%&)%'%&+%+-%%%%%%%'%&+%+-%%%%%%%'%&+%+-%%%%%%%'%&+%+-%%%% … [truncated]
+       mi = "S-$SW$$R&$bN2$GY'$/$/$/$/$/$/$/$/$/$/$/$/$/$/$/$`b&$MU$$]D9$+$QQ7$)$'$)$4$)$X*$I6$-$%$%$JE:$`E:$%%%$]5$b7$ZI=$%$%$%$%$%$%$%$%$%$)$N+$EG&$ZT%$IT%$3$XM$$%$%$%$%$%$Z1$Y[$$Wa9$'$'$'$-&+&%&)&4&1&(&1*(*+&4&9&$&(&2&=&E$&'&%&%&%&1%_%$IY%$'%'$/%VN?$%$D.$$$Uc&$S$$S$$S$$S$$S$$S$ … [truncated]
+       li = "Crafting Table|Cauldron|Sign|One-Way Glass|Green One-Way Glass|White One-Way Glass|Light Gray One-Way Glass|Gray One-Way Glass|Black One-Way Glass|Brown One-Way Glass|Red One-Way Glass|Orange One-Way Glass|Yellow One-Way Glass|Lime One-Way Glass|Cyan One-Way Glass|Lig … [truncated]
+       Gi = ["building", "colours", "nature", "decoration", "utility", "tools", "combat", "food", "mobs", "materials", "worldTools"],
+       Ii = {
+         building: "Stone Bricks",
+         colours: "Magenta Wool",
+         nature: "Grass Block",
+         decoration: "Lantern",
+         utility: "Workbench",
+         tools: "Iron Pickaxe",
+         combat: "Iron Sword",
+         food: "Apple",
+         mobs: "Pig Spawn Orb",
+ ... (6 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L33-L38` → after: `L57-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L57-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/288.js#L57-L61) · [Before (L33-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/288.js#L33-L38)

```diff
-       var GV;
-       LV || console.warn(`[loading-character] pictures are taken on the page, as their worker ${VV}`), LV = !0, null === (GV = MV) || void 0 === GV || GV.then((VV => {
-         VV.terminate()
-       }), (() => {})), MV = null;
-       for (const FV of RV.values()) FV("failed");
-       RV.clear()
+       let ui = null;
+       return Ui => {
+         var ei;
+         return ui ??= (0, Si.y)(ii, 14759), null !== (ei = ui[Ui]) && void 0 !== ei ? ei : 0
+       }
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L41-L61` → after: `L64-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L64-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/288.js#L64-L71) · [Before (L41-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/288.js#L41-L61)

```diff
-     function wV() {
-       return MV ??= (async () => {
-         const VV = await async function() {
-           return await KV.ready(), KV.start()
-         }(), GV = new Promise(((GV, FV) => {
-           VV.onmessage = FV => {
-             var kV;
-             let {
-               data: iV
-             } = FV;
-             "started" !== iV.type ? "failed" !== iV.type ? (null === (kV = RV.get(iV.id)) || void 0 === kV || kV(iV.url), RV.delete(iV.id)) : YV(`failed a picture (${iV.message})`) : GV(VV)
-           }, VV.onerror = VV => {
-             VV.preventDefault();
-             const GV = VV.message || "its script did not load or run";
-             YV(`stopped (${GV})`), FV(new Error(GV))
-           }
- ... (5 more removed lines; see GitHub link above)
+     function Zi(ii, ui, Ui) {
+       const ei = Di(ii);
+       let Ri = null,
+         Wi = [];
+       return ii => {
+         const mi = ei(ii);
+         if (0 !== mi) return null === Ri && (Ri = ui.split(Si.r), Wi = new Array(Ri.length)), Wi[mi - 1] ??= Ui(Ri[mi - 1])
+       }
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L71-L77` → after: `L74-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L74-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/288.js#L74-L75) · [Before (L71-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/288.js#L71-L77)

```diff
-     function tV(VV, GV) {
-       try {
-         performance.measure(VV, {
-           start: GV,
-           end: performance.now()
-         })
-       } catch {}
+     function Xi(ii) {
+       return ii
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L81-L88` → after: `L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/288.js#L79) · [Before (L81-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/288.js#L81-L88)

```diff
-       const GV = Math.min(VV.width, Math.round(VV.height * iV.f));
-       return {
-         canvas: VV,
-         x: Math.round((VV.width - GV) / 2),
-         width: GV,
-         y: 0,
-         height: VV.height
-       }
+       return ii === Si.f ? null : (0, Si.C)(ii)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L91-L187` → after: `L87-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L87-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/288.js#L87-L90) · [Before (L91-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/288.js#L91-L187)

```diff
-     function AV(VV, GV, FV, iV) {
-       return new Promise((lV => {
-         let KV = !1;
-         const dV = iV => {
-           (0, kV.c)((() => {
-             if (!GV() || !VV.isConnected) return void lV();
-             const kV = qV(VV),
-               MV = TV(kV);
-             if (null === MV) return void lV();
-             if ("tX" === FV.wanted(MV.height)) return FV.tX(), void lV();
-             const oV = (0, fV.j)(),
-               AV = () => {
-                 iV > 1 && GV() ? dV(iV - 1) : lV()
-               },
-               pV = VV => {
-                 const GV = performance.now();
- ... (81 more removed lines; see GitHub link above)
+     function ti(ii, ui, Ui) {
+       Oi !== (0, vi.h)() && (Oi = (0, vi.h)(), di.clear(), si.clear());
+       let ei = ii.get(ui);
+       return void 0 === ei && (ei = Ui(), void 0 !== ei && ii.set(ui, ei)), ei
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L191-L200` → after: `L108-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L108-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/288.js#L108-L112) · [Before (L191-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/288.js#L191-L200)

```diff
-       let {
-         width: GV,
-         height: FV
-       } = VV;
-       if (GV <= 0 || FV <= 0) return null;
-       const kV = Math.min(1, oV / FV);
-       return {
-         width: Math.max(1, Math.round(GV * kV)),
-         height: Math.max(1, Math.round(FV * kV))
-       }
+       const ui = zi(ii);
+       return null !== ui ? ui : ti(di, ii, (() => {
+         const ui = (0, vi.d)(ii);
+         return void 0 === ui ? void 0 : (0, Si.I)(ui)
+       }))
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L205-L217` → after: `L117-L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L117-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/288.js#L117-L120) · [Before (L205-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/288.js#L205-L217)

```diff
-       if (null === GV) return null;
-       const {
-         canvas: FV,
-         x: kV,
-         width: iV,
-         y: fV,
-         height: KV
-       } = VV, yV = document.createElement("canvas");
-       yV.width = GV.width, yV.height = GV.height;
-       const IV = yV.getContext("2d", {
-         willReadFrequently: !0
-       });
-       return IV ? (IV.drawImage(FV, kV, fV, iV, KV, 0, 0, yV.width, yV.height), (0, lV.d)(IV.getImageData(0, 0, yV.width, yV.height).data) ? yV.toDataURL("image/webp", .85) : null) : null
+       return null !== ui ? ui : ti(si, ii, (() => {
+         var ui;
+         return null !== (ui = (0, Si.G)(ci(ii))) && void 0 !== ui ? ui : void 0
+       }))
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L219-L220` → after: `L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/288.js#L122) · [Before (L219-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/288.js#L219-L220)

```diff
-   },
-   41509: (VV, GV, FV) => {
+ 
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L222-L224` → after: `L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/288.js#L124) · [Before (L222-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/288.js#L222-L224)

```diff
-       for (let GV = 3; GV < VV.length; GV += 4)
-         if (0 !== VV[GV]) return !0;
-       return !1
+       return Ti(ii)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L239-L243` → after: `L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/288.js#L128) · [Before (L239-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/288.js#L239-L243)

```diff
-       var GV;
-       return {
-         ...iV.e.store,
-         yaw: iV.e.store.yaw + (null !== (GV = kV.b[VV].previewYaw) && void 0 !== GV ? GV : 0)
-       }
+       return qi(ii)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L246-L271` → after: `L131-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L131-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/288.js#L131-L132) · [Before (L246-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/288.js#L246-L271)

```diff
-     function fV(VV, GV) {
-       VV instanceof Promise ? VV.then(GV).catch((VV => {
-         console.error("Couldn't open the preview", VV)
-       })) : GV(VV)
-     }
-     class KV {
-       constructor(VV) {
-         this.opened = null, this.view = null, this.size = null, this.closed = !1, fV(VV, (VV => {
-           this.closed ? VV.close() : (this.opened = VV, null !== this.size && VV.resize(this.size.width, this.size.height), null !== this.view && VV.show(this.view))
-         }))
-       }
-       show(VV) {
-         var GV;
-         this.view = VV, null === (GV = this.opened) || void 0 === GV || GV.show(VV)
-       }
-       resize(VV, GV) {
- ... (10 more removed lines; see GitHub link above)
+     function ai(ii) {
+       return gi(ii)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L273-L356` → after: `L134-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L134-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/288.js#L134-L136) · [Before (L273-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/288.js#L273-L356)

```diff
-     class yV {
-       constructor(VV) {
-         this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.sceneShown = !1, this.closed = !1, this.ready = Promise.resolve(VV).then((VV => VV.ready)), fV(VV, (VV => {
-           if (this.closed) VV.close();
-           else {
-             this.opened = VV, null !== this.size && VV.resize(...this.size);
-             for (const [GV, FV] of this.cosmetics) VV.setCosmetic(GV, FV);
-             null !== this.armour && VV.setArmour(this.armour), this.still && VV.setStill(!0), this.sceneShown && VV.showScene(!0), this.parked && VV.setParked(!0)
-           }
-         }))
-       }
-       get dev() {
-         return this.opened.dev
-       }
-       isReady() {
-         var VV, GV;
- ... (68 more removed lines; see GitHub link above)
+ 
+     function Ai(ii) {
+       return ri(ii)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L358-L392` → after: `L138-L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L138-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/288.js#L138-L140) · [Before (L358-L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/288.js#L358-L392)

```diff
-     const IV = new class {
-       constructor() {
-         this.host = null, this.makeDefault = null
-       }
-       setHost(VV) {
-         this.host = VV
-       }
-       setDefaultHost(VV) {
-         this.makeDefault = VV
-       }
-       hostNow() {
-         return this.current()
-       }
-       current() {
-         if (null === this.host) {
-           if (null === this.makeDefault) throw new Error("no preview host");
- ... (19 more removed lines; see GitHub link above)
+ 
+     function Mi(ii) {
+       return ki(ii)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L394-L424` → after: `L142-L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L142-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/288.js#L142-L144) · [Before (L394-L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/288.js#L394-L424)

```diff
-   },
-   39350: (VV, GV, FV) => {
-     FV.d(GV, {
-       d: () => kV.b,
-       e: () => lV,
-       f: () => kV.c
-     });
-     var kV = FV(39353);
-     class iV {
-       constructor() {
-         this.client = "wasm"
-       }
-       open(VV) {
-         return FV.e(229).then((() => FV(13140))).then((VV => VV.loadWasmPreviews())).then((() => {
-           const GV = kV.c.hostNow();
-           if (GV === this) throw new Error("the wasm client's previews set no host");
- ... (15 more removed lines; see GitHub link above)
+ 
+     function bi(ii) {
+       return ji(ii)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L428` → after: `L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/288.js#L148) · [Before (L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/288.js#L428)

```diff
-       return kV.c.openMobLineup(VV)
+       return ni(ii)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L464-L469` → after: `L151-L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L151-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/288.js#L151-L152) · [Before (L464-L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/288.js#L464-L469)

```diff
-     function wV() {
-       0 === IV && (XV = !1, MV = !1, LV = null, jV = !1), IV++;
-       let VV = !1;
-       return () => {
-         VV || (VV = !0, IV--)
-       }
+     function wi(ii) {
+       return 0 !== Hi(ii)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L472-L484` → after: `L155-L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L155-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/288.js#L155-L156) · [Before (L472-L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/288.js#L472-L484)

```diff
-     function oV() {
-       var VV;
-       let GV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : iV,
-         FV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-       IV + dV.length === 0 && (XV = !1);
-       const kV = {
-         fps: GV,
-         costAware: null !== (VV = FV.costAware) && void 0 !== VV && VV
-       };
-       return kV.costAware && !dV.some(aV) && (gV = []), dV.push(kV), () => {
-         const VV = dV.indexOf(kV);
-         VV >= 0 && dV.splice(VV, 1)
-       }
+     function Bi(ii) {
+       return Ei(ii)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L488` → after: `L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/288.js#L160) · [Before (L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/288.js#L488)

```diff
-       VV && !MV && (MV = !0, LV = performance.now())
+       return 0 !== Vi(ii)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L491-L492` → after: `L163-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L163-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/288.js#L163-L167) · [Before (L491-L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/288.js#L491-L492)

```diff
-     function tV() {
-       return LV
+     function Ci(ii) {
+       const ui = fi(ii);
+       if (void 0 === ui || ui.startsWith(Si.n)) return null === ui || void 0 === ui ? void 0 : ui.slice(Si.n.length);
+       const Ui = (0, vi.d)(ii);
+       return void 0 === Ui ? void 0 : `${Ui}${Si.r}${ui}`
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L496` → after: `L171-L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L171-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/288.js#L171-L172) · [Before (L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/288.js#L496)

```diff
-       jV = VV
+       var ui;
+       return null !== (ui = Ni(ii)) && void 0 !== ui ? ui : Pi
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L504` → after: `L189-L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L189-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/288.js#L189-L203) · [Before (L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/288.js#L504)

```diff
-       XV = VV
+       const ui = Uu(),
+         Ui = function() {
+           if (null === eu) {
+             const ii = new Map,
+               ui = new Si.s(Wi);
+             let Ui = 0;
+             for (; !ui.done;) Ui += (0, Si.K)(ui.next()), ii.set(Ui, ii.size);
+             eu = ii
+           }
+           return eu
+         }();
+       return ii.some((ii => Ui.has(ui[ii]))) ? ii.sort(((ii, ei) => {
+         var Ri, Wi;
+         return (null !== (Ri = Ui.get(ui[ii])) && void 0 !== Ri ? Ri : 0) - (null !== (Wi = Ui.get(ui[ei])) && void 0 !== Wi ? Wi : 0)
+       })) : ii
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L507-L508` → after: `L206-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L206-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/288.js#L206-L207) · [Before (L507-L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/288.js#L507-L508)

```diff
-     function cV() {
-       return IV > 0
+     function Wu(ii) {
+       return yi(ii)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L511-L518` → after: `L210-L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L210-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/288.js#L210-L212) · [Before (L511-L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/288.js#L511-L518)

```diff
-     function pV(VV) {
-       if ((0, kV.b)(VV), IV + dV.length > 0) {
-         const GV = BV() ? gV.length < yV ? 0 : Math.min(...gV) : 0;
-         if (XV || VV - RV < function(VV, GV) {
-             return Math.max(1e3 / VV, fV * GV)
-           }(Math.min(IV > 0 ? iV : 1 / 0, ...dV.map((VV => VV.fps))), GV) - lV) return !1
-       }
-       return RV = VV, !0
+     function mu(ii, ui) {
+       var Ui;
+       return 0 !== ((null !== (Ui = Ki(ii)) && void 0 !== Ui ? Ui : 0) & ui)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L522` → after: `L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/288.js#L216) · [Before (L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/288.js#L522)

```diff
-       return VV.costAware
+       return mu(ii, Si.c.OnlyInSearch)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L525-L526` → after: `L219-L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L219-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/288.js#L219-L220) · [Before (L525-L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/288.js#L525-L526)

```diff
-     function BV() {
-       return 0 === IV && dV.length > 0 && dV.every(aV)
+     function Gu(ii) {
+       return mu(ii, Si.c.OnlyInCategory)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L529-L535` → after: `L223-L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L223-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/288.js#L223-L224) · [Before (L529-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/288.js#L529-L535)

```diff
-     function mV() {
-       const VV = {
-         draws: 0,
-         costMs: 0,
-         maxMs: 0
-       };
-       return YV.push(VV), () => (YV = YV.filter((GV => GV !== VV)), VV)
+     function Iu(ii) {
+       return mu(ii, Si.c.DevOnly)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L539-L541` → after: `L228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/288.js#L228) · [Before (L539-L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/288.js#L539-L541)

```diff
-       return eV.push(VV), () => {
-         eV = eV.filter((GV => GV !== VV))
-       }
+       return !mu(ii, Si.c.HiddenByDefault) && void 0
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L544-L554` → after: `L231-L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L231-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/288.js#L231-L234) · [Before (L544-L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/288.js#L544-L554)

```diff
-     function CV(VV) {
-       BV() && (gV.push(VV), gV.length > KV && gV.shift());
-       for (const kV of YV) kV.draws++, kV.costMs += VV, kV.maxMs = Math.max(kV.maxMs, VV);
-       if (0 === eV.length) return;
-       const GV = eV;
-       eV = [];
-       for (const kV of GV) try {
-         kV()
-       } catch (FV) {
-         console.warn("[bloxd-previews] an after-draw callback threw", FV)
-       }
+     function Su(ii, ui, Ui, ei) {
+       var Ri;
+       const Wi = null !== (Ri = Ki(ii)) && void 0 !== Ri ? Ri : 0;
+       return 0 !== (Wi & Si.c.DisabledInPublicLobbies) && ui || 0 !== (Wi & Si.c.DisabledInProduction) && !0 || !Ui || !ei && 0 !== (Wi & Si.c.DevOnly)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L556-L634` → after: `L236-L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L236-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/288.js#L236-L248) · [Before (L556-L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/288.js#L556-L634)

```diff
-   },
-   41513: (VV, GV, FV) => {
-     FV.d(GV, {
-       d: () => iV
-     });
-     const kV = {
-       wait: function(VV) {
-         return new Promise((GV => {
-           setTimeout(GV, VV)
-         }))
-       },
-       stallMs: 2e4
-     };
-     class iV {
-       constructor(VV) {
-         let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
- ... (63 more removed lines; see GitHub link above)
+     let Pu = null;
+ 
+     function Du() {
+       if (null === Pu) {
+         const ii = li.split(Si.r),
+           ui = new Map,
+           Ui = new Si.s(mi);
+         let ei = 0,
+           Ri = 0;
+         for (; !Ui.done;) {
+           ei += (0, Si.K)(Ui.next());
+           const Wi = Ui.next();
+           ui.set(ei, Object.freeze(ii.slice(Ri, Ri + Wi))), Ri += Wi
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/289.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/preprod.bloxd.io/chunks/js/289.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd)

#### 1. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/289.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/289.js#L4)

```diff
-   42065: (VV, GV, FV) => {
+   41600: (ii, ui, Ui) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L8-L94` → after: `L235-L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L235-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/289.js#L235-L236) · [Before (L8-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/289.js#L8-L94)

```diff
-     var kV = FV(76),
-       iV = FV(5753);
- 
-     function lV(VV, GV, FV) {
-       const lV = (0, kV.useRef)(null),
-         {
-           width: fV,
-           height: KV
-         } = (0, iV.d)(VV);
-       (0, kV.useEffect)((() => {
-         const FV = GV(VV.current);
-         return lV.current = FV, () => {
-           FV.close(), lV.current = null
-         }
-       }), [VV, GV]), (0, kV.useEffect)((() => {
-         fV <= 0 || KV <= 0 || lV.current.resize(fV, KV)
- ... (71 more removed lines; see GitHub link above)
+     var ei = Ui(2067),
+       Ri = Ui(4785);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L100` → after: `L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/289.js#L242) · [Before (L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/289.js#L100)

```diff
-         yaw: iV.e.store.yaw + (null !== (GV = kV.b[VV].previewYaw) && void 0 !== GV ? GV : 0)
+         yaw: Ri.e.store.yaw + (null !== (ui = ei.b[ii].previewYaw) && void 0 !== ui ? ui : 0)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L201` → after: `L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/289.js#L343) · [Before (L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/289.js#L201)

```diff
-         } : null !== (VV = null === (GV = (FV = this.opened).drawWaitState) || void 0 === GV ? void 0 : GV.call(FV)) && void 0 !== VV ? VV : {}
+         } : null !== (ii = null === (ui = (Ui = this.opened).drawWaitState) || void 0 === ui ? void 0 : ui.call(Ui)) && void 0 !== ii ? ii : {}
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L253` → after: `L395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/289.js#L395) · [Before (L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/289.js#L253)

```diff
-   39350: (VV, GV, FV) => {
+   39387: (ii, ui, Ui) => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L255` → after: `L397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/289.js#L397) · [Before (L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/289.js#L255)

```diff
-       d: () => kV.b,
+       d: () => ei.c,
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L257` → after: `L399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/289.js#L399) · [Before (L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/289.js#L257)

```diff
-       f: () => kV.c
+       i: () => ei.e
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L259` → after: `L401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/289.js#L401) · [Before (L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/289.js#L259)

```diff
-     var kV = FV(39353);
+     var ei = Ui(39391);
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L265-L266` → after: `L407-L408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L407-L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/289.js#L407-L408) · [Before (L265-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/289.js#L265-L266)

```diff
-         return FV.e(229).then((() => FV(13140))).then((VV => VV.loadWasmPreviews())).then((() => {
-           const GV = kV.c.hostNow();
+         return Ui.e(231).then((() => Ui(13439))).then((ii => ii.loadWasmPreviews())).then((() => {
+           const ui = ei.e.hostNow();
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L286-L288` → after: `L428-L430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L428-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/289.js#L428-L430) · [Before (L286-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/289.js#L286-L288)

```diff
-       return kV.c.openMobLineup(VV)
-     }
-     kV.c.setDefaultHost((() => new iV))
+       return ei.e.openMobLineup(ii)
+     }
+     ei.e.setDefaultHost((() => new Ri))
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L290-L292` → after: `L432-L445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L432-L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/289.js#L432-L445) · [Before (L290-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/289.js#L290-L292)

```diff
-   67917: (VV, GV, FV) => {
-     FV.r(GV), FV.d(GV, {
-       FrontlineMvpLineup: () => dV
+   41589: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       A: () => ti,
+       E: () => qi,
+       e: () => Hi,
+       g: () => di,
+       i: () => Vi,
+       m: () => gi,
+       n: () => Oi,
+       q: () => Ti,
+       r: () => si,
+       s: () => Ei,
+       t: () => ri,
+       x: () => ki
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L294-L317` → after: `L447-L629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L447-L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/289.js#L447-L629) · [Before (L294-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/289.js#L294-L317)

```diff
-     var kV = FV(76),
-       iV = FV(1414),
-       lV = FV.n(iV),
-       fV = FV(39350),
-       KV = FV(42049),
-       yV = FV(42065),
-       IV = FV(1444);
-     const dV = (0, kV.memo)((function(VV) {
-       let {
-         players: GV,
-         className: FV
-       } = VV;
-       const iV = (0, kV.useRef)(null),
-         dV = (0, kV.useMemo)((() => GV.map((VV => {
-           let {
-             cosmetics: GV,
- ... (8 more removed lines; see GitHub link above)
+     var ei = Ui(7442);
+     const Ri = 30,
+       Wi = 4,
+       mi = 10,
+       li = 5,
+       Gi = 3;
+     let Ii = 0,
+       vi = [],
+       Si = !1,
+       Pi = !1,
+       Di = null,
+       Zi = !1,
+       Xi = Number.NEGATIVE_INFINITY,
+       Qi = [],
+       zi = [],
+       Yi = [];
+ ... (167 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L319-L345` → after: `L631-L637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L631-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/289.js#L631-L637) · [Before (L319-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/289.js#L319-L345)

```diff
-         }))), [GV]),
-         XV = function(VV) {
-           const [GV, FV] = (0, kV.useState)([]);
-           return (0, kV.useEffect)((() => {
-             FV(VV.map((() => !1)));
-             const GV = VV.map(((VV, GV) => {
-               let {
-                 showAfterMs: kV
-               } = VV;
-               return window.setTimeout((() => {
-                 FV((VV => VV.map(((VV, FV) => VV || FV === GV))))
-               }), kV)
-             }));
-             return () => {
-               for (const VV of GV) window.clearTimeout(VV)
-             }
- ... (11 more removed lines; see GitHub link above)
+         } catch {
+           return !1
+         } finally {
+           clearTimeout(ei), ui.removeEventListener("abort", Wi)
+         }
+       }
+     }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/290.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/preprod.bloxd.io/chunks/js/290.js` (22 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L4-L38` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/290.js#L4) · [Before (L4-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/290.js#L4-L38)

```diff
-   67926: (VV, GV, FV) => {
-     FV.r(GV), FV.d(GV, {
-       MobPreview: () => XV
-     });
-     var kV = FV(76),
-       iV = FV(1414),
-       lV = FV.n(iV),
-       fV = FV(42065),
-       KV = FV(39350),
-       yV = FV(42049),
-       IV = FV(1444);
- 
-     function dV(VV) {
-       return KV.f.openMob(VV)
-     }
-     const XV = (0, kV.memo)((function(VV) {
- ... (19 more removed lines; see GitHub link above)
+   42167: (ii, ui, Ui) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L40-L43` → after: `L6-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/290.js#L6-L9) · [Before (L40-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/290.js#L40-L43)

```diff
-       e: () => lV
-     });
-     var kV = FV(76),
-       iV = FV(5753);
+       d: () => Wi
+     });
+     var ei = Ui(80),
+       Ri = Ui(6035);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L50` → after: `L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/290.js#L16) · [Before (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/290.js#L50)

```diff
-         } = (0, iV.d)(VV);
+         } = (0, Ri.b)(ii);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L63` → after: `L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/290.js#L29) · [Before (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/290.js#L63)

```diff
-   42049: (VV, GV, FV) => {
+   42145: (ii, ui, Ui) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L65` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/290.js#L31) · [Before (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/290.js#L65)

```diff
-       d: () => MV,
+       b: () => Pi,
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L67-L70` → after: `L33-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L33-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/290.js#L33-L36) · [Before (L67-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/290.js#L67-L70)

```diff
-       g: () => yV
-     });
-     var kV = FV(42060),
-       iV = FV(42055);
+       j: () => Gi
+     });
+     var ei = Ui(42159),
+       Ri = Ui(42154);
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L77-L78` → after: `L43-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L43-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/290.js#L43-L44) · [Before (L77-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/290.js#L77-L78)

```diff
-           xV: "catmull-rom-spline",
-           point: [FV, kV, iV + (.5 === VV ? GV : 0)]
+           Fe: "catmull-rom-spline",
+           point: [Ui, ei, Ri + (.5 === ii ? ui : 0)]
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L85` → after: `L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/290.js#L51) · [Before (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/290.js#L85)

```diff
-         vV: 3200,
+         Ne: 3200,
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L87` → after: `L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/290.js#L53) · [Before (L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/290.js#L87)

```diff
-         PV: {
+         Ke: {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L92` → after: `L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/290.js#L58) · [Before (L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/290.js#L92)

```diff
-                 xV: "catmull-rom-spline",
+                 Fe: "catmull-rom-spline",
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L101` → after: `L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/290.js#L67) · [Before (L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/290.js#L101)

```diff
-                 xV: "catmull-rom-spline",
+                 Fe: "catmull-rom-spline",
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L116` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/290.js#L82) · [Before (L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/290.js#L116)

```diff
-       yV = (0, iV.d)((0, kV.e)(KV), "mobIdle"),
+       Gi = (0, Ri.d)((0, ei.d)(li), "mobIdle"),
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L119-L120` → after: `L85-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L85-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/290.js#L85-L86) · [Before (L119-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/290.js#L119-L120)

```diff
-       XV = (0, iV.d)((0, kV.e)(IV), "gunReady"),
-       MV = (0, iV.d)((0, kV.e)(dV), "gunAimed")
+       Si = (0, Ri.d)((0, ei.d)(Ii), "gunReady"),
+       Pi = (0, Ri.d)((0, ei.d)(vi), "gunAimed")
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L122` → after: `L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/290.js#L88) · [Before (L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/290.js#L122)

```diff
-   39353: (VV, GV, FV) => {
+   39391: (ii, ui, Ui) => {
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L124-L128` → after: `L90-L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L90-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/290.js#L90-L94) · [Before (L124-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/290.js#L124-L128)

```diff
-       b: () => lV,
-       c: () => IV
-     });
-     var kV = FV(2099),
-       iV = FV(4554);
+       c: () => Wi,
+       e: () => Ii
+     });
+     var ei = Ui(2067),
+       Ri = Ui(4785);
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L134` → after: `L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/290.js#L100) · [Before (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/290.js#L134)

```diff
-         yaw: iV.e.store.yaw + (null !== (GV = kV.b[VV].previewYaw) && void 0 !== GV ? GV : 0)
+         yaw: Ri.e.store.yaw + (null !== (ui = ei.b[ii].previewYaw) && void 0 !== ui ? ui : 0)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L235` → after: `L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/290.js#L201) · [Before (L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/290.js#L235)

```diff
-         } : null !== (VV = null === (GV = (FV = this.opened).drawWaitState) || void 0 === GV ? void 0 : GV.call(FV)) && void 0 !== VV ? VV : {}
+         } : null !== (ii = null === (ui = (Ui = this.opened).drawWaitState) || void 0 === ui ? void 0 : ui.call(Ui)) && void 0 !== ii ? ii : {}
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L287` → after: `L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/290.js#L253) · [Before (L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/290.js#L287)

```diff
-   39350: (VV, GV, FV) => {
+   39387: (ii, ui, Ui) => {
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L289` → after: `L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/290.js#L255) · [Before (L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/290.js#L289)

```diff
-       d: () => kV.b,
+       d: () => ei.c,
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L291-L293` → after: `L257-L259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L257-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/290.js#L257-L259) · [Before (L291-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/290.js#L291-L293)

```diff
-       f: () => kV.c
-     });
-     var kV = FV(39353);
+       i: () => ei.e
+     });
+     var ei = Ui(39391);
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L299-L300` → after: `L265-L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L265-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/290.js#L265-L266) · [Before (L299-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/290.js#L299-L300)

```diff
-         return FV.e(229).then((() => FV(13140))).then((VV => VV.loadWasmPreviews())).then((() => {
-           const GV = kV.c.hostNow();
+         return Ui.e(231).then((() => Ui(13439))).then((ii => ii.loadWasmPreviews())).then((() => {
+           const ui = ei.e.hostNow();
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L320-L322` → after: `L286-L345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L286-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/290.js#L286-L345) · [Before (L320-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/290.js#L320-L322)

```diff
-       return kV.c.openMobLineup(VV)
-     }
-     kV.c.setDefaultHost((() => new iV))
+       return ei.e.openMobLineup(ii)
+     }
+     ei.e.setDefaultHost((() => new Ri))
+   },
+   68060: (ii, ui, Ui) => {
+     Ui.r(ui), Ui.d(ui, {
+       FrontlineMvpLineup: () => vi
+     });
+     var ei = Ui(80),
+       Ri = Ui(1320),
+       Wi = Ui.n(Ri),
+       mi = Ui(39387),
+       li = Ui(42145),
+       Gi = Ui(42167),
+       Ii = Ui(1366);
+     const vi = (0, ei.memo)((function(ii) {
+ ... (44 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/291.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/preprod.bloxd.io/chunks/js/291.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade)

#### 1. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/291.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/291.js#L4)

```diff
-   42012: (VV, GV, FV) => {
+   68065: (ii, ui, Ui) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L6-L13` → after: `L6-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L6-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/291.js#L6-L14) · [Before (L6-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/291.js#L6-L13)

```diff
-       default: () => fG
-     });
-     var kV = FV(76),
-       iV = FV(2054);
-     const lV = "newPlayerDeal",
-       fV = 36e5,
-       KV = [4, 12, 20, 20, 30];
-     const yV = 12 * fV;
+       MobPreview: () => Si
+     });
+     var ei = Ui(80),
+       Ri = Ui(1320),
+       Wi = Ui.n(Ri),
+       mi = Ui(42167),
+       li = Ui(39387),
+       Gi = Ui(42145),
+       Ii = Ui(1366);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L16-L17` → after: `L17-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L17-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/291.js#L17-L43) · [Before (L16-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/291.js#L16-L17)

```diff
-       return VV - yV
-     }
+       return li.i.openMob(ii)
+     }
+     const Si = (0, ei.memo)((function(ii) {
+       let {
+         mobType: ui,
+         variation: Ui = null,
+         animation: Ri = Gi.j,
+         className: li
+       } = ii;
+       const Si = (0, ei.useRef)(null),
+         Pi = (0, ei.useMemo)((() => ({
+           mobType: ui,
+           variation: Ui,
+           animation: Ri
+         })), [ui, Ui, Ri]);
+       return (0, mi.d)(Si, vi, Pi), (0, Ii.jsx)("div", {
+ ... (11 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L20-L22` → after: `L46-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L46-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/291.js#L46-L70) · [Before (L20-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/291.js#L20-L22)

```diff
-       const kV = IV(FV);
-       return GV >= kV && GV < FV && (null === VV.lastShownAt || VV.lastShownAt < kV)
-     }
+       const Wi = (0, ei.useRef)(null),
+         {
+           width: mi,
+           height: li
+         } = (0, Ri.b)(ii);
+       (0, ei.useEffect)((() => {
+         const Ui = ui(ii.current);
+         return Wi.current = Ui, () => {
+           Ui.close(), Wi.current = null
+         }
+       }), [ii, ui]), (0, ei.useEffect)((() => {
+         mi <= 0 || li <= 0 || Wi.current.resize(mi, li)
+       }), [mi, li]), (0, ei.useEffect)((() => {
+         Wi.current.show(Ui)
+       }), [Ui])
+     }
+ ... (9 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L25-L63` → after: `L73-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L73-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/291.js#L73-L128) · [Before (L25-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/291.js#L25-L63)

```diff
-       const {
-         arrival: FV,
-         now: kV,
-         endsAt: iV,
-         playedOnDevice: lV
-       } = GV;
-       return !(kV >= iV || !lV) && (!(!dV(VV, kV, iV) && 0 !== VV.shownCount && null !== VV.lastShownAt) || "open" === FV && kV - VV.lastShownAt >= (yV = VV.shownCount, KV[Math.min(Math.max(yV, 1), KV.length) - 1] * fV));
-       var yV
-     }
-     var MV = FV(481),
-       LV = FV(1996),
-       jV = FV(21),
-       RV = FV(2208),
-       eV = FV(2727),
-       gV = FV(4801),
-       YV = FV(4808),
- ... (23 more removed lines; see GitHub link above)
+       let [Ui, ei, Ri] = ii;
+       return [0, .5, 1].map((ii => ({
+         timeFraction: ii,
+         rotation: {
+           Fe: "catmull-rom-spline",
+           point: [Ui, ei, Ri + (.5 === ii ? ui : 0)]
+         }
+       })))
+     }
+ 
+     function mi(ii, ui, Ui) {
+       return {
+         Ne: 3200,
+         loop: !0,
+         Ke: {
+           Root: {
+ ... (40 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L66-L115` → after: `L131-L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L131-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/291.js#L131-L172) · [Before (L66-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/291.js#L66-L115)

```diff
-       let {
-         shownView: GV,
-         close: FV,
-         shownAt: iV
-       } = VV;
-       const {
-         t: lV
-       } = (0, JV.D)(), fV = (0, CV.U)(), {
-         purchaseUnderWay: KV,
-         notice: yV,
-         needsLogin: IV,
-         buyPack: dV
-       } = (0, vV.f)("popup", (() => {
-         FV(!1)
-       })), XV = null === fV;
-       (0, kV.useEffect)((() => {
- ... (34 more removed lines; see GitHub link above)
+       var ui;
+       return {
+         ...Ri.e.store,
+         yaw: Ri.e.store.yaw + (null !== (ui = ei.b[ii].previewYaw) && void 0 !== ui ? ui : 0)
+       }
+     }
+ 
+     function mi(ii, ui) {
+       ii instanceof Promise ? ii.then(ui).catch((ii => {
+         console.error("Couldn't open the preview", ii)
+       })) : ui(ii)
+     }
+     class li {
+       constructor(ii) {
+         this.opened = null, this.view = null, this.size = null, this.closed = !1, mi(ii, (ii => {
+           this.closed ? ii.close() : (this.opened = ii, null !== this.size && ii.resize(this.size.width, this.size.height), null !== this.view && ii.show(this.view))
+ ... (26 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L117-L131` → after: `L174-L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L174-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/291.js#L174-L316) · [Before (L117-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/291.js#L117-L131)

```diff
-         }), (0, SV.jsx)(rV.b, {
-           notice: yV,
-           className: "SmallTextBold NewPlayerDealNotice",
-           boxed: !0
-         }), (0, SV.jsx)(EV.e, {
-           className: "NewPlayerDealNoThanks",
-           padDestructive: !0,
-           onClick: () => {
-             LV((() => {
-               FV(!0)
-             }))
-           },
-           children: lV("newPlayerDeal:noThanks")
-         })]
-       })
+         }))
+       }
+       get dev() {
+         return this.opened.dev
+       }
+       isReady() {
+         var ii, ui;
+         return null !== (ii = null === (ui = this.opened) || void 0 === ui ? void 0 : ui.isReady()) && void 0 !== ii && ii
+       }
+       setCosmetic(ii, ui) {
+         var Ui;
+         this.cosmetics.set(ii, ui), null === (Ui = this.opened) || void 0 === Ui || Ui.setCosmetic(ii, ui)
+       }
+       setNametag(ii) {
+         var ui;
+         null === (ui = this.opened) || void 0 === ui || ui.setNametag(ii)
+ ... (127 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L135-L700` → after: `L320-L323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L320-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/291.js#L320-L323) · [Before (L135-L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/291.js#L135-L700)

```diff
-       let {
-         arm: GV,
-         children: FV
-       } = VV;
-       return (0, kV.useEffect)((() => {
-         (0, CV.N)(!0)
-       }), []), (0, CV.V)(GV, "popup"), FV
-     }
- 
-     function nV(VV) {
-       let GV = null;
-       const FV = {
-         current: 1 / 0
-       };
-       let kV = () => {};
-       tV.NotificationProvider.showCustomPopup({
- ... (550 more removed lines; see GitHub link above)
+       return ei.e.openMobLineup(ii)
+     }
+     ei.e.setDefaultHost((() => new Ri))
+   }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/292.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/preprod.bloxd.io/chunks/js/292.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93)

#### 1. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L4` → after: `L4-L399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L4-L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/292.js#L4-L399) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/292.js#L4)

```diff
-   39427: (VV, GV, FV) => {
+   42103: (ii, ui, Ui) => {
+     Ui.r(ui), Ui.d(ui, {
+       default: () => Gu
+     });
+     var ei = Ui(80),
+       Ri = Ui(2020);
+     const Wi = "newPlayerDeal",
+       mi = 36e5,
+       li = [4, 12, 20, 20, 30];
+     const Gi = 12 * mi;
+ 
+     function Ii(ii) {
+       return ii - Gi
+     }
+ 
+     function vi(ii, ui, Ui) {
+ ... (380 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L6` → after: `L401-L402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L401-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/292.js#L401-L402) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/292.js#L6)

```diff
-       d: () => kV
+       d: () => Xi,
+       g: () => zi
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L8-L9` → after: `L404-L700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L404-L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/292.js#L404-L700) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/292.js#L8-L9)

```diff
-     const kV = 10
-   }
+     Ui(39448);
+     var ei = Ui(80),
+       Ri = Ui(1320),
+       Wi = Ui.n(Ri),
+       mi = Ui(1470),
+       li = Ui(1557),
+       Gi = Ui(1939),
+       Ii = Ui(4933),
+       vi = Ui(1845),
+       Si = Ui(4469),
+       Pi = Ui(5280),
+       Di = Ui(3240),
+       Zi = Ui(1366);
+ 
+     function Xi(ii) {
+       let {
+ ... (281 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/293.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/preprod.bloxd.io/chunks/js/293.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22)

#### 1. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/293.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/293.js#L2)

```diff
- export const ids = [292, 293, 314];
+ export const ids = [293];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L4-L498` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/293.js#L4) · [Before (L4-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/293.js#L4-L498)

```diff
-   41930: (VV, GV, FV) => {
-     FV.d(GV, {
-       e: () => eV,
-       g: () => LV,
-       i: () => RV
-     });
-     var kV = FV(1414),
-       iV = FV.n(kV),
-       lV = FV(4497),
-       fV = FV(41940),
-       KV = FV(41970),
-       yV = FV(1565),
-       IV = FV(41933),
-       dV = FV(41961),
-       XV = FV(1444);
- 
- ... (479 more removed lines; see GitHub link above)
+   39455: (ii, ui, Ui) => {
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/294.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/preprod.bloxd.io/chunks/js/294.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79)

#### 1. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/294.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/294.js#L2)

```diff
- export const ids = [292, 294];
+ export const ids = [293, 294, 316];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L4-L11` → after: `L4-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/294.js#L4-L10) · [Before (L4-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/294.js#L4-L11)

```diff
-   44367: (VV, GV, FV) => {
-     FV.r(GV), FV.d(GV, {
-       GameAchievementsPanel: () => mV,
-       default: () => BV
-     });
-     FV(41924);
-     var kV = FV(76),
-       iV = FV(1414),
+   42026: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       b: () => Qi,
+       f: () => Di,
+       i: () => Xi
+     });
+     var ei = Ui(1320),
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L13-L29` → after: `L12-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L12-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/294.js#L12-L18) · [Before (L13-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/294.js#L13-L29)

```diff
-       fV = FV(1387),
-       KV = FV(41940),
-       yV = FV(44388),
-       IV = FV(1565),
-       dV = FV(44374),
-       XV = FV(1649),
-       MV = FV(1979),
-       LV = FV(1897),
-       jV = FV(44403),
-       RV = FV(44435),
-       eV = (FV(44444), FV(4500)),
-       gV = FV(41933),
-       YV = FV(44450),
-       wV = FV(44455),
-       oV = FV(44465),
-       OV = FV(41961),
- ... (1 more removed lines; see GitHub link above)
+       Wi = Ui(4724),
+       mi = Ui(42039),
+       li = Ui(42062),
+       Gi = Ui(1470),
+       Ii = Ui(42034),
+       vi = Ui(42056),
+       Si = Ui(1366);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L33-L50` → after: `L22-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L22-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/294.js#L22-L23) · [Before (L33-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/294.js#L33-L50)

```diff
-         view: GV,
-         className: FV
-       } = VV;
-       const {
-         t: kV
-       } = (0, IV.D)(), iV = (0, OV.r)(kV, GV);
-       return null !== iV && (0, tV.jsx)("span", {
-         className: lV()("AchievementProgressNote", FV),
-         title: kV("achievements:progressLimitDetail"),
-         children: iV
-       })
-     }
-     var AV = FV(44462);
- 
-     function TV(VV) {
-       let {
- ... (2 more removed lines; see GitHub link above)
+         achievementKey: ui,
+         unlockedAt: Ui
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L55-L62` → after: `L28-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L28-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/294.js#L28-L97) · [Before (L55-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/294.js#L55-L62)

```diff
-       } = (0, IV.D)(), fV = null === GV.unlockedAt, KV = (0, OV.l)(kV, GV), yV = fV || GV.toClaim ? (0, OV.I)(kV, iV.code, GV.xp) : null, dV = FV.rarities.get(GV.key), MV = (0, wV.i)(kV, iV.code, GV, Date.now()), jV = null === FV.claims && GV.scope !== eV.V ? kV("achievements:cla … [truncated]
-         game: (0, OV.t)(kV, GV.scope)
-       }) : kV("achievements:toClaimTag");
-       return (0, tV.jsxs)(XV.e, {
-         level: 2,
-         surface: fV ? "panel" : "card",
-         className: lV()("AchievementRow", (0, YV.h)(GV.difficulty), {
-           Locked: fV
+       } = (0, Gi.H)(), li = (0, Wi.k)(ui), Pi = mi.g.getDefinition(ui);
+       if (!li || !Pi) return null;
+       const Di = null === Ui ? Pi.title : `${Pi.title}\n${ei("achievements:unlockedOn",{date:(0,vi.e)(Ri.code,Ui)})}`;
+       return (0, Si.jsx)("span", {
+         className: "UnlockedAchievementIcon",
+         title: Di,
+         children: (0, Si.jsx)(Ii.c, {
+           scope: li.scope,
+           id: li.name,
+           locked: !1
+         })
+       })
+     }
+ 
+     function Di(ii) {
+       var ui;
+ ... (54 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L64-L79` → after: `L99-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L99-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/294.js#L99-L110) · [Before (L64-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/294.js#L64-L79)

```diff
-         children: [(0, tV.jsx)(gV.d, {
-           className: "AchievementRowIcon",
-           scope: GV.scope,
-           id: GV.id,
-           locked: fV,
-           hidden: GV.hidden
-         }), (0, tV.jsxs)("div", {
-           className: "AchievementRowBody",
-           children: [(0, tV.jsxs)("div", {
-             className: "AchievementRowHeading",
-             children: [(0, tV.jsxs)("span", {
-               className: "AchievementRowTitle",
-               children: [(0, OV.x)(kV, GV), GV.tier && (0, tV.jsx)("span", {
-                 className: "AchievementRowTier",
-                 title: (0, OV.v)(kV, GV.tier),
-                 children: `${(0,AV.y)(GV.tier.index)}/${(0,AV.y)(GV.tier.count)}`
+         children: Array.from({
+           length: ei ? li.e : Gi.length
+         }, ((ii, ui) => {
+           const ei = ui < Gi.length ? Gi[ui] : null,
+             li = null === ei ? null : mi.g.getDefinition(ei),
+             Ii = (0, Si.jsxs)(Si.Fragment, {
+               children: [null !== ei && (0, Si.jsx)(Pi, {
+                 achievementKey: ei,
+                 unlockedAt: null
+               }), !Ui && li && (0, Si.jsx)("span", {
+                 className: "AchievementShowcaseSlotTitle",
+                 children: li.title
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L81-L88` → after: `L112-L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L112-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/294.js#L112-L119) · [Before (L81-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/294.js#L81-L88)

```diff
-             }), null !== yV && (0, tV.jsx)("span", {
-               className: "AchievementRowXp",
-               children: yV
-             }), (0, tV.jsx)(YV.d, {
-               difficulty: GV.difficulty
-             })]
-           }), KV && (0, tV.jsx)("span", {
-             className: "AchievementRowDescription",
+             });
+           return Wi && null !== ei && li ? (0, Si.jsx)("button", {
+             type: "button",
+             className: "AchievementShowcaseSlot Pickable",
+             "aria-label": li.title,
+             onClick: () => {
+               Wi(ei)
+             },
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L90-L117` → after: `L121-L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L121-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/294.js#L121-L127) · [Before (L90-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/294.js#L90-L117)

```diff
-           }), (0, tV.jsx)(qV, {
-             view: GV
-           }), (0, tV.jsxs)("div", {
-             className: "AchievementRowMeta",
-             children: [GV.progress && (0, tV.jsx)(RV.e, {
-               value: GV.progress.value,
-               target: GV.progress.target
-             }), !fV && (0, tV.jsx)("span", {
-               children: kV("achievements:unlockedOn", {
-                 date: (0, OV.e)(iV.code, GV.unlockedAt)
-               })
-             }), GV.toClaim && (0, tV.jsx)("span", {
-               className: "AchievementRowToClaim",
-               children: jV
-             }), null !== MV && (0, tV.jsx)("span", {
-               children: MV
- ... (12 more removed lines; see GitHub link above)
+           }, ei) : (0, Si.jsx)("div", {
+             className: Ri()("AchievementShowcaseSlot", {
+               Empty: null === li
+             }),
+             children: Ii
+           }, null !== ei && void 0 !== ei ? ei : `empty${ui}`)
+         }))
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L123` → after: `L148-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L148-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/294.js#L148-L159) · [Before (L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/294.js#L123)

```diff
-         secrets: GV
+         player: ui
+       } = ii;
+       const Ui = (0, Gi.usePlayerAchievements)((0, Gi.getPlayerAchievementsRequest)(ui));
+       return "loaded" === Ui.status && null !== Ui.response.achView && (0, Ii.l)(Ui.response.achView, !1) ? (0, vi.jsx)(Pi, {
+         view: Ui.response.achView
+       }) : null
+     }
+ 
+     function Pi(ii) {
+       var ui;
+       let {
+         view: Ui
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L128-L157` → after: `L164-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L164-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/294.js#L164-L182) · [Before (L128-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/294.js#L128-L157)

```diff
-       } = (0, IV.D)();
-       return (0, tV.jsxs)(XV.e, {
-         level: 2,
-         surface: "panel",
-         className: "AchievementRow Locked AchievementSecretsRow",
-         children: [(0, tV.jsx)(gV.d, {
-           className: "AchievementRowIcon",
-           scope: GV[0].scope,
-           id: GV[0].id,
-           locked: !0,
-           hidden: !0
-         }), (0, tV.jsxs)("div", {
-           className: "AchievementRowBody",
-           children: [(0, tV.jsx)("span", {
-             className: "AchievementRowTitle",
-             children: 1 === GV.length ? FV("achievements:secretCountOne") : FV("achievements:secretCountMany", {
- ... (14 more removed lines; see GitHub link above)
+       } = (0, Ri.H)();
+       if (!ei.b && 0 === Ui.achShowcase.length) return null;
+       const Si = (0, ei.l)(null !== (ui = Ui.achXp) && void 0 !== ui ? ui : 0);
+       return (0, vi.jsxs)("div", {
+         className: "ProfileCardAchievements",
+         children: [ei.b && (0, vi.jsxs)("span", {
+           className: "ProfileCardAchievementsLevel SmallTextBold",
+           title: (0, li.Z)(Gi, Ii.code, Si),
+           style: {
+             color: (0, ei.i)(Si.level)
+           },
+           children: [(0, vi.jsx)(Wi.e, {
+             name: "trophy"
+           }), Gi("achievements:accountLevel", {
+             level: Si.level.toLocaleString(Ii.code)
+           })]
+ ... (3 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L161-L164` → after: `L186-L344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L186-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/294.js#L186-L344) · [Before (L161-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/294.js#L161-L164)

```diff
-     var pV = FV(41979);
-     const aV = 6;
- 
-     function BV(VV) {
+   },
+   42068: (ii, ui, Ui) => {
+     Ui.r(ui), Ui.d(ui, {
+       getPlayerAchievementsRequest: () => Oi,
+       invalidatePlayerAchievements: () => Xi,
+       prefetchPlayerAchievements: () => ti,
+       usePlayerAchievements: () => Ti
+     });
+     var ei = Ui(80),
+       Ri = Ui(2240),
+       Wi = Ui.n(Ri),
+       mi = Ui(433),
+       li = Ui(458),
+       Gi = Ui(2396),
+       Ii = Ui(1996),
+       vi = Ui(2248),
+ ... (143 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L166-L170` → after: `L346-L490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L346-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/294.js#L346-L490) · [Before (L166-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/294.js#L166-L170)

```diff
-       let {
-         gameNameWithVariation: FV,
-         inEventPanel: kV
-       } = VV;
-       const iV = function(VV) {
+       return ui || (null !== (Ui = ii.achXp) && void 0 !== Ui ? Ui : 0) > 0 || mi(ii)
+     }
+ 
+     function Gi(ii, ui) {
+       let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ei.g;
+       const mi = [],
+         li = [];
+       let Gi = 0;
+       for (const ei of ii) {
+         const ii = Ui.getDefinition(ei);
+         ii && Ui.givesClaimAt(ei, ui) && (Ui.isClaimableIn(ei, []) ? (mi.push(ei), Gi += (0, Ri.fb)(ii)) : li.push((0, Wi.k)(ei).scope))
+       }
+       if (0 === mi.length && 0 === li.length) return null;
+       const Ii = new Set(li);
+       return {
+         keys: mi,
+ ... (129 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L172-L259` → after: `L492-L495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L492-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/294.js#L492-L495) · [Before (L172-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/294.js#L172-L259)

```diff
-           return null !== (GV = KV.e.getAchievementSetsForGame((0, fV.f)(VV, !0))[0]) && void 0 !== GV ? GV : null
-         }(FV),
-         lV = (0, pV.usePlayerAchievements)(iV && {
-           achScope: iV.scope
-         }),
-         IV = "loaded" === lV.status ? lV.response : null;
-       return iV && null !== (null === IV || void 0 === IV ? void 0 : IV.achView) && (0, yV.g)(null !== (GV = null === IV || void 0 === IV ? void 0 : IV.achReleasedScopes) && void 0 !== GV ? GV : yV.b.releasedSets, iV.scope) ? (0, tV.jsx)(mV, {
-         set: iV,
-         response: IV,
-         inEventPanel: kV
-       }) : null
-     }
- 
-     function mV(VV) {
-       let {
-         set: GV,
- ... (72 more removed lines; see GitHub link above)
+           return "string" === typeof ii && (null === (ui = (0, Ri.k)(ii)) || void 0 === ui ? void 0 : ui.scope) === Wi.mb
+         }))),
+         Ui = mi.d.filter((ii => ui.has(ii)));
+       return [...new Set([...Ui, ...ui])].slice(0, vi)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L262` → after: `L498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/294.js#L498) · [Before (L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/294.js#L262)

```diff
-   39427: (VV, GV, FV) => {
+   39455: (ii, ui, Ui) => {
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/295.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/preprod.bloxd.io/chunks/js/295.js` (17 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad)

#### 1. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/295.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/295.js#L2)

```diff
- export const ids = [292, 295];
+ export const ids = [293, 295];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L4-L7` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/295.js#L4-L7) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/295.js#L4-L7)

```diff
-   44539: (VV, GV, FV) => {
-     FV.d(GV, {
-       c: () => RV,
-       e: () => LV
+   44344: (ii, ui, Ui) => {
+     Ui.r(ui), Ui.d(ui, {
+       GameAchievementsPanel: () => Vi,
+       default: () => ni
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L9-L11` → after: `L9-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/295.js#L9-L11) · [Before (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/295.js#L9-L11)

```diff
-     FV(44444);
-     var kV = FV(76),
-       iV = FV(1414),
+     Ui(42023);
+     var ei = Ui(80),
+       Ri = Ui(1320),
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L13-L21` → after: `L13-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L13-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/295.js#L13-L35) · [Before (L13-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/295.js#L13-L21)

```diff
-       fV = FV(1565),
-       KV = FV(1649),
-       yV = FV(41933),
-       IV = FV(44435),
-       dV = FV(41961),
-       XV = FV(44546),
-       MV = FV(1444);
- 
-     function LV() {
+       mi = Ui(1294),
+       li = Ui(42039),
+       Gi = Ui(44367),
+       Ii = Ui(1470),
+       vi = Ui(44350),
+       Si = Ui(1557),
+       Pi = Ui(1939),
+       Di = Ui(1845),
+       Zi = Ui(44376),
+       Xi = Ui(44399),
+       Qi = (Ui(44408), Ui(4729)),
+       zi = Ui(42034),
+       Yi = Ui(44410),
+       di = Ui(44418),
+       si = Ui(44433),
+       Oi = Ui(42056),
+ ... (7 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L24-L34` → after: `L38-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L38-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/295.js#L38-L50) · [Before (L24-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/295.js#L24-L34)

```diff
-       } = (0, fV.D)();
-       return (0, MV.jsx)("span", {
-         className: "AchievementUnverifiedBadge",
-         title: VV("achievements:unverifiedHint"),
-         children: VV("achievements:unverified")
-       })
-     }
- 
-     function jV(VV) {
-       let {
-         snapshot: GV
+       } = (0, Ii.H)(), Ri = (0, Oi.v)(ei, ui);
+       return null !== Ri && (0, ti.jsx)("span", {
+         className: Wi()("AchievementProgressNote", Ui),
+         title: ei("achievements:progressLimitDetail"),
+         children: Ri
+       })
+     }
+     var qi = Ui(44425);
+ 
+     function gi(ii) {
+       let {
+         view: ui,
+         context: Ui
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L39-L94` → after: `L55-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L55-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/295.js#L55-L57) · [Before (L39-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/295.js#L39-L94)

```diff
-       } = (0, fV.D)(), iV = kV.code, KV = (0, XV.c)(GV);
-       return (0, MV.jsxs)("div", {
-         className: "AchievementCreatorGames",
-         children: [(0, MV.jsx)("p", {
-           className: "AchievementCreatorGamesNotice",
-           children: 0 === KV.length ? FV("achievements:creatorGamesEmpty") : FV((0, dV.N)() ? "achievements:creatorGamesNotice" : "achievements:creatorGamesNoticeNoXp")
-         }), KV.map((VV => (0, MV.jsxs)("section", {
-           className: lV()("AchievementCreatorGame", {
-             Current: VV.current
-           }),
-           children: [(0, MV.jsxs)("div", {
-             className: "AchievementCreatorGameHeading",
-             children: [(0, MV.jsx)("span", {
-               className: "AchievementCreatorGameName",
-               children: VV.name
-             }), (0, MV.jsx)(LV, {}), (0, MV.jsx)("span", {
- ... (40 more removed lines; see GitHub link above)
+       } = (0, Ii.H)(), mi = null === ui.unlockedAt, li = (0, Oi.n)(ei, ui), Gi = mi || ui.toClaim ? (0, Oi.S)(ei, Ri.code, ui.xp) : null, vi = Ui.rarities.get(ui.key), Pi = (0, di.g)(ei, Ri.code, ui, Date.now()), Zi = null === Ui.claims && ui.scope !== Qi.mb ? ei("achievements:cl … [truncated]
+         game: (0, Oi.B)(ei, ui.scope)
+       }) : ei("achievements:toClaimTag");
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L98` → after: `L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/295.js#L61) · [Before (L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/295.js#L98)

```diff
-         className: lV()("AchievementRow", {
+         className: Wi()("AchievementRow", (0, Yi.g)(ui.difficulty), {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L101` → after: `L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/295.js#L64) · [Before (L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/295.js#L101)

```diff
-         children: [(0, MV.jsx)(yV.d, {
+         children: [(0, ti.jsx)(zi.c, {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L105` → after: `L68-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L68-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/295.js#L68-L138) · [Before (L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/295.js#L105)

```diff
-           locked: iV
+           locked: mi,
+           hidden: ui.hidden
+         }), (0, ti.jsxs)("div", {
+           className: "AchievementRowBody",
+           children: [(0, ti.jsxs)("div", {
+             className: "AchievementRowHeading",
+             children: [(0, ti.jsxs)("span", {
+               className: "AchievementRowTitle",
+               children: [(0, Oi.I)(ei, ui), ui.tier && (0, ti.jsx)("span", {
+                 className: "AchievementRowTier",
+                 title: (0, Oi.F)(ei, ui.tier),
+                 children: `${(0,qi.E)(ui.tier.index)}/${(0,qi.E)(ui.tier.count)}`
+               })]
+             }), null !== Gi && (0, ti.jsx)("span", {
+               className: "AchievementRowXp",
+               children: Gi
+ ... (55 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L110-L121` → after: `L143-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L143-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/295.js#L143-L154) · [Before (L110-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/295.js#L110-L121)

```diff
-             children: GV.title
-           }), (0, MV.jsx)("span", {
-             className: "AchievementRowDescription",
-             children: GV.description
-           }), (0, MV.jsxs)("div", {
-             className: "AchievementRowMeta",
-             children: [GV.progress && (0, MV.jsx)(IV.e, {
-               value: GV.progress.value,
-               target: GV.progress.target
-             }), null !== GV.unlockedAt && (0, MV.jsx)("span", {
-               children: FV("achievements:unlockedOn", {
-                 date: (0, dV.e)(kV.code, GV.unlockedAt)
+             children: 1 === ui.length ? Ui("achievements:secretCountOne") : Ui("achievements:secretCountMany", {
+               count: ui.length.toLocaleString(ei.code)
+             })
+           }), (0, qi.q)(ui).map((ii => {
+             let [ui, Ri] = ii;
+             return (0, ti.jsx)("span", {
+               className: "AchievementRowDescription",
+               children: 1 === Ri ? Ui("achievements:secretHint", {
+                 hint: ui
+               }) : Ui("achievements:secretHintShared", {
+                 hint: ui,
+                 count: Ri.toLocaleString(ei.code)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L123-L124` → after: `L156-L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L156-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/295.js#L156-L157) · [Before (L123-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/295.js#L123-L124)

```diff
-             })]
-           })]
+             }, ui)
+           }))]
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L128-L179` → after: `L161-L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L161-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/295.js#L161-L189) · [Before (L128-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/295.js#L128-L179)

```diff
-   },
-   44450: (VV, GV, FV) => {
-     FV.d(GV, {
-       d: () => yV,
-       h: () => KV
-     });
-     var kV = FV(4500),
-       iV = FV(1565),
-       lV = FV(41961),
-       fV = FV(1444);
- 
-     function KV(VV) {
-       return `AchievementDifficulty-${VV}`
-     }
- 
-     function yV(VV) {
- ... (36 more removed lines; see GitHub link above)
+     var ki = Ui(42068);
+     const ji = 6;
+ 
+     function ni(ii) {
+       var ui;
+       let {
+         gameNameWithVariation: Ui,
+         inEventPanel: ei
+       } = ii;
+       const Ri = function(ii) {
+           var ui;
+           return null !== (ui = li.g.getAchievementSetsForGame((0, mi.e)(ii, !0))[0]) && void 0 !== ui ? ui : null
+         }(Ui),
+         Wi = (0, ki.usePlayerAchievements)(Ri && {
+           achScope: Ri.scope
+         }),
+ ... (13 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L184-L190` → after: `L194-L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L194-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/295.js#L194-L217) · [Before (L184-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/295.js#L184-L190)

```diff
-       } = (0, lV.D)(), IV = KV("achievements:progress", {
-         value: GV.toLocaleString(yV.code),
-         target: FV.toLocaleString(yV.code)
-       });
-       return (0, fV.jsxs)("div", {
-         className: iV()("AchievementProgress", {
-           Compact: kV
+       } = (0, Ii.H)(), [Qi, zi] = (0, ei.useState)(!1), Yi = (0, ei.useMemo)((() => function(ii) {
+         var ui, Ui, ei, Ri, Wi, mi, li, Ii;
+         return (0, vi.e)({
+           hasRecord: null !== ii,
+           releasedScopes: null !== (ui = null === ii || void 0 === ii ? void 0 : ii.achReleasedScopes) && void 0 !== ui ? ui : Gi.d.releasedSets,
+           scopes: [],
+           rewardScopes: [],
+           unlocks: null !== (Ui = null === ii || void 0 === ii || null === (ei = ii.achOwnSet) || void 0 === ei ? void 0 : ei.achUnlocks) && void 0 !== Ui ? Ui : {},
+           claims: null !== (Ri = null === ii || void 0 === ii || null === (Wi = ii.achOwnSet) || void 0 === Wi ? void 0 : Wi.achClaims) && void 0 !== Ri ? Ri : {},
+           counters: null !== (mi = null === ii || void 0 === ii || null === (li = ii.achOwnSet) || void 0 === li ? void 0 : li.achCounters) && void 0 !== mi ? mi : {},
+           showcase: null !== (Ii = null === ii || void 0 === ii ? void 0 : ii.achView.achShowcase) && void 0 !== Ii ? Ii : [],
+           creatorGames: [],
+           creatorSet: null,
+           companions: {}
+         })
+       }(Ui)), [Ui]), di = (0, qi.t)(Yi, ui), si = di.filter((ii => !ii.hidden)), Oi = di.filter((ii => ii.hidden)), Ti = (0, qi.A)(Yi, ui), ki = {
+ ... (8 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L192-L439` → after: `L219-L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L219-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/295.js#L219-L255) · [Before (L192-L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/295.js#L192-L439)

```diff
-         children: [(0, fV.jsx)("div", {
-           className: "AchievementProgressBar",
-           role: "progressbar",
-           "aria-valuemin": 0,
-           "aria-valuemax": FV,
-           "aria-valuenow": GV,
-           "aria-valuetext": IV,
-           children: (0, fV.jsx)("div", {
-             className: "AchievementProgressBarFill",
-             style: {
-               width: `${Math.min(100,100*GV/FV)}%`
-             }
-           })
-         }), (0, fV.jsx)("span", {
-           className: "AchievementProgressLabel",
-           children: IV
- ... (232 more removed lines; see GitHub link above)
+         children: (0, ti.jsxs)(Si.e, {
+           level: 3,
+           size: "medium",
+           surface: "panel",
+           className: "GameAchievementsPanelCard",
+           children: [(0, ti.jsxs)("div", {
+             className: "GameAchievementsPanelHeader",
+             children: [(0, ti.jsxs)("h2", {
+               className: "GameAchievementsPanelTitle",
+               children: [(0, ti.jsx)(Di.e, {
+                 name: "trophy"
+               }), mi("achievements:tab")]
+             }), null !== Ui && Ti.total > 0 && (0, ti.jsx)(Xi.d, {
+               value: Ti.unlocked,
+               target: Ti.total,
+               compact: !0
+ ... (21 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L483-L596` → after: `L259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/295.js#L259) · [Before (L483-L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/295.js#L483-L596)

```diff
-       },
-       isClaimable: VV => uV(VV, yV.achievementClientState.getSnapshot()),
-       show: rV
-     });
-     const WV = new class {
-       constructor(VV) {
-         this.options = VV, this.pending = [], this.flushTimeout = null, this.waiting = [], this.isHeld = !1, this.isFeedScheduled = !1
-       }
-       attach(VV) {
-         const GV = [VV.onUnlock((VV => {
-           this.push(VV)
-         })), VV.onBackfill((VV => {
-           this.pushBackfill(VV)
-         })), VV.onClaimed((VV => {
-           this.pushClaimed(VV)
-         })), VV.subscribe((() => {
- ... (98 more removed lines; see GitHub link above)
+       })
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L599-L779` → after: `L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/295.js#L262) · [Before (L599-L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/295.js#L599-L779)

```diff
-   44403: (VV, GV, FV) => {
-     FV.d(GV, {
-       c: () => XV,
-       d: () => IV,
-       e: () => LV
-     });
-     var kV = FV(76),
-       iV = FV(44411);
- 
-     function lV(VV) {
-       let {
-         achRarities: GV
-       } = VV;
-       return new Map(Object.entries(GV).map((VV => {
-         let [GV, {
-           achPercent: FV,
- ... (165 more removed lines; see GitHub link above)
+   39455: (ii, ui, Ui) => {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L784-L785` → after: `L267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/295.js#L267) · [Before (L784-L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/295.js#L784-L785)

```diff
-   },
-   44444: () => {}
+   }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/296.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/preprod.bloxd.io/chunks/js/296.js` (16 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/296.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/296.js#L2)

```diff
- export const ids = [296];
+ export const ids = [293, 296];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/296.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/296.js#L4)

```diff
-   39528: (VV, GV, FV) => {
+   44513: (ii, ui, Ui) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L6-L7` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/296.js#L6-L7) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/296.js#L6-L7)

```diff
-       b: () => iV,
-       c: () => lV
+       c: () => Xi,
+       e: () => Di
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L9` → after: `L9-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L9-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/296.js#L9-L19) · [Before (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/296.js#L9)

```diff
-     var kV = FV(6291);
+     Ui(44408);
+     var ei = Ui(80),
+       Ri = Ui(1320),
+       Wi = Ui.n(Ri),
+       mi = Ui(1470),
+       li = Ui(1557),
+       Gi = Ui(42034),
+       Ii = Ui(44399),
+       vi = Ui(42056),
+       Si = Ui(44517),
+       Pi = Ui(1366);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L12-L27` → after: `L22-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L22-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/296.js#L22-L126) · [Before (L12-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/296.js#L12-L27)

```diff
-       if ("undefined" === typeof BroadcastChannel) return null;
-       const VV = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
-       try {
-         const GV = new BroadcastChannel(kV.k);
-         GV.postMessage({
-           stored: VV
-         }), GV.close()
-       } catch {
-         return null
-       }
-       return VV
-     }
- 
-     function lV(VV) {
-       const GV = "object" === typeof VV && null !== VV ? VV.stored : null;
-       return "string" === typeof GV ? GV : null
+       const {
+         t: ii
+       } = (0, mi.H)();
+       return (0, Pi.jsx)("span", {
+         className: "AchievementUnverifiedBadge",
+         title: ii("achievements:unverifiedHint"),
+         children: ii("achievements:unverified")
+       })
+     }
+ 
+     function Zi(ii) {
+       let {
+         snapshot: ui
+       } = ii;
+       const {
+         t: Ui,
+ ... (89 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L30` → after: `L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/296.js#L129) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/296.js#L30)

```diff
-   39525: (VV, GV, FV) => {
+   44410: (ii, ui, Ui) => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L32-L33` → after: `L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/296.js#L131) · [Before (L32-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/296.js#L32-L33)

```diff
-       b: () => fV,
-       c: () => iV,
+       e: () => Gi,
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L36-L46` → after: `L134-L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L134-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/296.js#L134-L162) · [Before (L36-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/296.js#L36-L46)

```diff
-     var kV = FV(6291);
-     async function iV(VV, GV, FV) {
-       let iV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
-       const lV = fV(await VV.getItem(kV.f, GV));
-       if (null === lV || iV()) return null;
-       const KV = await VV.getItem(kV.i, GV);
-       return iV() ? null : (await async function(VV) {
-         await Promise.all([VV.removeItem(kV.f), VV.removeItem(kV.i)])
-       }(VV).catch(FV), {
-         pack: lV,
-         source: "string" === typeof KV ? KV : null
+     var ei = Ui(4729),
+       Ri = Ui(1470),
+       Wi = Ui(42056),
+       mi = Ui(1366);
+ 
+     function li(ii) {
+       return `AchievementDifficulty-${ii}`
+     }
+ 
+     function Gi(ii) {
+       let {
+         difficulty: ui,
+         labelShown: Ui = !0
+       } = ii;
+       const {
+         t: Gi
+ ... (13 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L62-L65` → after: `L166-L646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L166-L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/296.js#L166-L646) · [Before (L62-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/296.js#L62-L65)

```diff
-   55267: (VV, GV, FV) => {
-     function kV(VV) {
-       return null === VV.gameSource ? "player" : "customGame"
-     }
+   44399: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       d: () => li
+     });
+     var ei = Ui(1320),
+       Ri = Ui.n(ei),
+       Wi = Ui(1470),
+       mi = Ui(1366);
+ 
+     function li(ii) {
+       let {
+         value: ui,
+         target: Ui,
+         compact: ei = !1
+       } = ii;
+       const {
+ ... (465 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L68-L70` → after: `L649-L650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L649-L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/296.js#L649-L650) · [Before (L68-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/296.js#L68-L70)

```diff
-       h: () => RV,
-       k: () => jV,
-       o: () => kV
+       f: () => Ii,
+       g: () => Di
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L72-L81` → after: `L652-L667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L652-L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/296.js#L652-L667) · [Before (L72-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/296.js#L72-L81)

```diff
-     const iV = /^data:[\w.+/-]*;base64,[A-Za-z0-9+/]*={0,2}$/;
- 
-     function lV(VV) {
-       return "" === VV || "string" === typeof VV && iV.test(VV)
-     }
- 
-     function fV(VV) {
-       return "object" === typeof VV && null !== VV && ("earth" === VV.type || Object.entries(VV).every((VV => {
-         let [GV, FV] = VV;
-         return "type" === GV || lV(FV)
+     var ei = Ui(80),
+       Ri = Ui(44385);
+ 
+     function Wi(ii) {
+       let {
+         achRarities: ui
+       } = ii;
+       return new Map(Object.entries(ui).map((ii => {
+         let [ui, {
+           achPercent: Ui,
+           achTier: ei
+         }] = ii;
+         return [ui, {
+           percent: Ui,
+           tier: ei
+         }]
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L84-L160` → after: `L670-L728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L670-L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/296.js#L670-L728) · [Before (L84-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/296.js#L84-L160)

```diff
-     const KV = /(?:src|image|image-set|cross-fade)\(/i,
-       yV = /url\(\s*(?:"(?<doubleQuoted>[^"]*)"|'(?<singleQuoted>[^']*)'|(?<unquoted>[^"'()\s]*))\s*\)/gi,
-       IV = /url\(/gi,
-       dV = ["https://bloxd.invalid/", "http://bloxd.invalid/"],
-       XV = new Set([...dV.map((VV => new URL(VV).origin)), "https://fonts.gstatic.com"]),
-       MV = new Set(["https://i.imgur.com/MEcjBFQ.png"]);
- 
-     function LV(VV) {
-       var GV, FV;
-       if (VV.includes("\\") || KV.test(VV)) return !0;
-       const kV = [...VV.matchAll(yV)];
-       return kV.length !== (null !== (GV = null === (FV = VV.match(IV)) || void 0 === FV ? void 0 : FV.length) && void 0 !== GV ? GV : 0) || !kV.every((VV => {
-         var GV, FV, kV;
-         let {
-           groups: iV
-         } = VV;
- ... (61 more removed lines; see GitHub link above)
+     var mi = Ui(1996),
+       li = Ui(1399),
+       Gi = Ui(22);
+ 
+     function Ii() {
+       const [ii, ui] = (0, ei.useState)((() => Ri.achievementClientState.getSnapshot()));
+       return (0, ei.useEffect)((() => (ui(Ri.achievementClientState.getSnapshot()), Ri.achievementClientState.subscribe((() => {
+         ui(Ri.achievementClientState.getSnapshot())
+       })))), []), ii
+     }
+     const vi = new class {
+       constructor(ii) {
+         let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
+         this.fetchRarities = ii, this.now = ui, this.rarities = new Map, this.listeners = new Set, this.fetchedAtMs = null, this.fetching = !1, this.mocked = !1
+       }
+       get() {
+ ... (43 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L163` → after: `L731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/296.js#L731) · [Before (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/296.js#L163)

```diff
-   55270: (VV, GV, FV) => {
+   44531: (ii, ui, Ui) => {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L167` → after: `L735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/296.js#L735) · [Before (L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/296.js#L167)

```diff
-       j: () => YV
+       i: () => Wi
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L169-L251` → after: `L737-L793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L737-L793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/296.js#L737-L793) · [Before (L169-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/296.js#L169-L251)

```diff
-     var kV = FV(167),
-       iV = FV(3054),
-       lV = FV(6276),
-       fV = FV(6291),
-       KV = FV(39528),
-       yV = FV(39525),
-       IV = FV(55267),
-       dV = FV(44282),
-       XV = FV(44253),
-       MV = FV(8143);
-     const LV = {
-       pack: null,
-       gameSource: null
-     };
-     class jV {
-       constructor(VV) {
- ... (67 more removed lines; see GitHub link above)
+     const ei = 5e3;
+     let Ri = null;
+ 
+     function Wi(ii) {
+       Ri = {
+         key: ii,
+         atMs: performance.now()
+       }
+     }
+ 
+     function mi() {
+       return Ri && performance.now() - Ri.atMs < ei ? Ri.key : null
+     }
+ 
+     function li() {
+       Ri = null
+ ... (41 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L253-L459` → after: `L795-L832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L795-L832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/296.js#L795-L832) · [Before (L253-L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/296.js#L253-L459)

```diff
-         }(2e4);
-         try {
-           const VV = await Promise.race([GV.packKey(yV), jV.passed]);
-           if (null !== VV && this.onGamePack && this.state.gameSource === VV) return void KV();
-           if (null !== VV && VV === this.skippedKey) return void(this.jj || this.picks !== lV || this.usePlayerPack());
-           XV = null === VV ? null : await Promise.race([RV(yV, VV, GV), jV.passed])
-         } catch (YV) {
-           const VV = !this.jj && this.picks === lV && this.holdsOtherGamePack(yV);
-           this.host.warn(`the texture pack of ${yV} didn't load: ${VV?"the player's own shows":"the pack in play stays"}`, YV), VV && this.usePlayerPack(), KV(), LV = {
-             error: YV
-           }
-         } finally {
-           jV.clear()
-         }
-         if (null !== LV) return void(fV() || this.isUsingCustomGameTexturePack(yV) || !await this.retryAfterFailure(yV, LV.error) || fV() || await this.packForGame(VV, GV, void 0, iV));
-         if (fV()) return void KV();
- ... (191 more removed lines; see GitHub link above)
+         }));
+         Ui.push({
+           scope: Wi,
+           name: mi,
+           current: !0,
+           unlocked: Ri(ii, Wi),
+           total: li.length,
+           achievements: [...li.filter((ii => null !== ii.unlockedAt)), ...li.filter((ii => null === ii.unlockedAt))]
+         })
+       }
+       for (const ei of ii.creatorGames) ei.scope !== (null === ui || void 0 === ui ? void 0 : ui.game.scope) && Ui.push({
+         scope: ei.scope,
+         name: ei.name,
+         current: !1,
+         unlocked: Ri(ii, ei.scope),
+         total: null,
+ ... (22 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/297.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/preprod.bloxd.io/chunks/js/297.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e)

#### 1. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L4-L9` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/297.js#L4-L7) · [Before (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/297.js#L4-L9)

```diff
-   39537: (VV, GV, FV) => {
-     FV.r(GV), FV.d(GV, {
-       packDisplayName: () => RV,
-       packModelMessage: () => eV,
-       packModelSummary: () => YV,
-       refusedPackModels: () => gV
+   39546: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       d: () => Ri,
+       g: () => Wi
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L11-L39` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/297.js#L9-L13) · [Before (L11-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/297.js#L11-L39)

```diff
-     var kV = FV(6201),
-       iV = FV(6206);
-     const lV = "DRACO",
-       fV = 0,
-       KV = 1,
-       yV = 0,
-       IV = 1,
-       dV = 32768;
- 
-     function XV(VV) {
-       const GV = new DataView(VV.buffer, VV.byteOffset, VV.byteLength);
-       let FV = 0;
-       const kV = () => {
-           if (FV >= VV.byteLength) throw new RangeError("past the stream");
-           return VV[FV++]
-         },
- ... (13 more removed lines; see GitHub link above)
+     var ei = Ui(6574);
+ 
+     function Ri() {
+       if ("undefined" === typeof BroadcastChannel) return null;
+       const ii = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L41-L91` → after: `L15-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L15-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/297.js#L15-L18) · [Before (L41-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/297.js#L41-L91)

```diff
-         for (let VV = 0; VV < lV.length; VV++)
-           if (kV() !== lV.charCodeAt(VV)) return null;
-         const GV = kV(),
-           MV = kV(),
-           LV = kV(),
-           jV = kV(),
-           RV = kV() | kV() << 8;
-         if (2 !== GV) return null;
-         0 !== (RV & dV) && function(VV, GV, FV) {
-           const kV = () => {
-               GV(FV())
-             },
-             iV = () => {
-               let FV = 1,
-                 iV = !0;
-               for (; FV > 0;) {
- ... (35 more removed lines; see GitHub link above)
+         const ui = new BroadcastChannel(ei.h);
+         ui.postMessage({
+           stored: ii
+         }), ui.close()
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L98-L100` → after: `L145-L292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L145-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/297.js#L145-L292) · [Before (L98-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/297.js#L98-L100)

```diff
-       var kV, iV;
-       if (null === (kV = null === (iV = VV.extensionsUsed) || void 0 === iV ? void 0 : iV.includes("KHR_draco_mesh_compression")) || void 0 === kV || !kV) return null;
-       for (const RV of null !== (lV = VV.meshes) && void 0 !== lV ? lV : []) {
+       const ei = Object.entries(Qi(ii) ? ii : {}),
+         Ri = ei.filter((ii => {
+           let [, Ui] = ii;
+           return !ui(Ui)
+         }));
+       if (Ri.length > 0) {
+         const ii = Ri.map((ii => {
+           let [ui] = ii;
+           return ui
+         }));
+         console.warn(`Ignoring a custom game texture pack's ${Ui} files that name another site: ${ii.join(", ")}`)
+       }
+       return Object.fromEntries(ei.filter((ii => {
+         let [, Ui] = ii;
+         return ui(Ui)
+       })))
+ ... (132 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L102-L137` → after: `L294-L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L294-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/297.js#L294-L306) · [Before (L102-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/297.js#L102-L137)

```diff
-         for (const kV of RV.primitives) {
-           var fV, KV, yV, IV, dV, MV;
-           const iV = null === (fV = kV.extensions) || void 0 === fV ? void 0 : fV.KHR_draco_mesh_compression;
-           if ("object" !== typeof iV || null === iV) continue;
-           const lV = null === (KV = VV.bufferViews) || void 0 === KV ? void 0 : KV[iV.bufferView];
-           if (null === GV || void 0 === lV) return LV;
-           const RV = null !== (yV = lV.byteOffset) && void 0 !== yV ? yV : 0,
-             eV = XV(GV.subarray(RV, RV + lV.byteLength));
-           if (null === eV && !FV) continue;
-           const gV = null !== (IV = VV.accessors) && void 0 !== IV ? IV : [],
-             YV = null === (dV = gV[kV.attributes.POSITION]) || void 0 === dV ? void 0 : dV.count,
-             wV = void 0 === kV.indices ? 0 : null === (MV = gV[kV.indices]) || void 0 === MV ? void 0 : MV.count;
-           if (null === eV || void 0 === YV || void 0 === wV || 3 * eV.faces !== wV || eV.vertices > YV) return LV;
-           if (FV && eV.minor < 2) return jV
-         }
-       }
- ... (20 more removed lines; see GitHub link above)
+         const ei = null === (Ui = this.confirmGamePack) || void 0 === Ui ? void 0 : Ui.failed;
+         if (void 0 === ei) return !1;
+         try {
+           return await ei(ii, ui)
+         } catch (ui) {
+           return this.host.warn(`the texture pack failure prompt of ${ii} failed: the pack is skipped`, ui), !1
+         }
+       }
+       async readPlayerPack() {
+         let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
+         if (null !== ii && this.ownAnnouncements.delete(ii)) return;
+         await this.ready;
+         const ui = this.ownChanges;
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L139-L146` → after: `L308-L413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L308-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/297.js#L308-L413) · [Before (L139-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/297.js#L139-L146)

```diff
-         if (yV.startsWith("data:")) try {
-           const VV = new Uint8Array((0, iV.t)(yV));
-           if (GV = (0, kV.b)(VV), null === GV) {
-             const {
-               json: FV,
-               bin: kV
-             } = (0, iV.v)(VV);
-             GV = MV(FV, kV, lV)
+         try {
+           Ui = await this.host.store.getItem(mi.b, !0)
+         } catch (Ri) {
+           return void this.host.warn("the stored texture pack didn't read again: the pack in play stays", Ri)
+         }
+         if (this.JD || this.ownChanges !== ui) return;
+         const ei = zi(Ui);
+         (0, Pi.g)(ei, this.playerPack) || (this.ownChanges++, this.setOwn(ei), this.onGamePack || this.change({
+           pack: ei,
+           gameSource: null
+         }, !1))
+       }
+       joinedWithout() {
+         this.picks++
+       }
+       dispose() {
+ ... (90 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L148-L161` → after: `L415-L457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L415-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/297.js#L415-L457) · [Before (L148-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/297.js#L148-L161)

```diff
-         } catch {
-           GV = "is not a binary glTF 2.0 file"
-         } else GV = "loads data from outside the file";
-         GV && (fV[KV] = GV, FV && console.warn(eV(VV, KV, GV)))
-       }
-       return fV
-     }
- 
-     function YV(VV, GV) {
-       const FV = Object.keys(GV);
-       if (0 === FV.length) return null;
-       if (1 === FV.length) return eV(VV, FV[0], GV[FV[0]]);
-       const kV = FV.map((VV => `"${VV}" ${GV[VV]}`)).join("; ");
-       return `Texture pack "${VV}": ${FV.length} models were not loaded (${kV}). The default models are used instead.`
+         }
+       }
+     }
+     async function Xi(ii, ui, Ui) {
+       const ei = (0, Gi.e)(await Ui.fetchPack(ui));
+       if (null !== ei) return {
+         pack: ei,
+         key: ui
+       };
+       const Ri = await Ui.packKey(ii);
+       if (null === Ri) return null;
+       const Wi = (0, Gi.e)(await Ui.fetchPack(Ri));
+       if (null === Wi) throw new Error(`no texture pack at ${Ri}`);
+       return {
+         pack: Wi,
+         key: Ri
+ ... (27 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/298.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/preprod.bloxd.io/chunks/js/298.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L5-L12` → after: `L4-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L4-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/298.js#L4-L18) · [Before (L5-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/298.js#L5-L12)

```diff
-   42732: (VV, GV, FV) => {
-     function kV() {
-       return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
-     }
- 
-     function iV(VV) {
-       return VV instanceof Uint8Array && (!kV() || !Buffer.isBuffer(VV))
-     }
+   39548: (ii, ui, Ui) => {
+     Ui.r(ui), Ui.d(ui, {
+       packDisplayName: () => Xi,
+       packModelMessage: () => Qi,
+       packModelSummary: () => Yi,
+       refusedPackModels: () => zi
+     });
+     var ei = Ui(6510),
+       Ri = Ui(6513);
+     const Wi = "DRACO",
+       mi = 0,
+       li = 1,
+       Gi = 0,
+       Ii = 1,
+       vi = 32768;
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L15-L35` → after: `L21-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L21-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/298.js#L21-L93) · [Before (L15-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/298.js#L15-L35)

```diff
-       return VV instanceof ArrayBuffer
-     }
- 
-     function fV(VV) {
-       return !!kV() && Buffer.isBuffer(VV)
-     }
-     var KV = FV(42735).b,
-       yV = FV(42740).e,
-       IV = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
-     GV.b = function(VV) {
-       if (!iV(VV) && !lV(VV) && !fV(VV)) throw new TypeError(IV);
-       var GV = !1,
-         FV = !1;
-       iV(VV) ? GV = !0 : lV(VV) && (FV = !0, VV = new Uint8Array(VV));
-       var kV, KV, dV, XV = new yV(VV),
-         MV = XV.maxCompressedLength();
- ... (5 more removed lines; see GitHub link above)
+       const ui = new DataView(ii.buffer, ii.byteOffset, ii.byteLength);
+       let Ui = 0;
+       const ei = () => {
+           if (Ui >= ii.byteLength) throw new RangeError("past the stream");
+           return ii[Ui++]
+         },
+         Ri = () => {
+           if (Ui + 4 > ii.byteLength) throw new RangeError("past the stream");
+           const ei = ui.getUint32(Ui, !0);
+           return Ui += 4, ei
+         },
+         Si = () => {
+           let ii = 0;
+           for (let ui = 0; ui < 35; ui += 7) {
+             const Ui = ei();
+             if (ii += (127 & Ui) * 2 ** ui, 0 === (128 & Ui)) return ii
+ ... (57 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L52-L106` → after: `L98-L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L98-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/298.js#L98-L121) · [Before (L52-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/298.js#L52-L106)

```diff
-       return VV[GV] === VV[FV] && VV[GV + 1] === VV[FV + 1] && VV[GV + 2] === VV[FV + 2] && VV[GV + 3] === VV[FV + 3]
-     }
- 
-     function fV(VV, GV, FV, kV, iV) {
-       return FV <= 60 ? (kV[iV] = FV - 1 << 2, iV += 1) : FV < 256 ? (kV[iV] = 240, kV[iV + 1] = FV - 1, iV += 2) : (kV[iV] = 244, kV[iV + 1] = FV - 1 & 255, kV[iV + 2] = FV - 1 >>> 8, iV += 3),
-         function(VV, GV, FV, kV, iV) {
-           var lV;
-           for (lV = 0; lV < iV; lV++) FV[kV + lV] = VV[GV + lV]
-         }(VV, GV, kV, iV, FV), iV + FV
-     }
- 
-     function KV(VV, GV, FV, kV) {
-       return kV < 12 && FV < 2048 ? (VV[GV] = 1 + (kV - 4 << 2) + (FV >>> 8 << 5), VV[GV + 1] = 255 & FV, GV + 2) : (VV[GV] = 2 + (kV - 1 << 2), VV[GV + 1] = 255 & FV, VV[GV + 2] = FV >>> 8, GV + 3)
-     }
- 
-     function yV(VV, GV, FV, kV) {
- ... (39 more removed lines; see GitHub link above)
+       var ei, Ri;
+       if (null === (ei = null === (Ri = ii.extensionsUsed) || void 0 === Ri ? void 0 : Ri.includes("KHR_draco_mesh_compression")) || void 0 === ei || !ei) return null;
+       for (const Xi of null !== (Wi = ii.meshes) && void 0 !== Wi ? Wi : []) {
+         var Wi;
+         for (const ei of Xi.primitives) {
+           var mi, li, Gi, Ii, vi, Pi;
+           const Ri = null === (mi = ei.extensions) || void 0 === mi ? void 0 : mi.KHR_draco_mesh_compression;
+           if ("object" !== typeof Ri || null === Ri) continue;
+           const Wi = null === (li = ii.bufferViews) || void 0 === li ? void 0 : li[Ri.bufferView];
+           if (null === ui || void 0 === Wi) return Di;
+           const Xi = null !== (Gi = Wi.byteOffset) && void 0 !== Gi ? Gi : 0,
+             Qi = Si(ui.subarray(Xi, Xi + Wi.byteLength));
+           if (null === Qi && !Ui) continue;
+           const zi = null !== (Ii = ii.accessors) && void 0 !== Ii ? Ii : [],
+             Yi = null === (vi = zi[ei.attributes.POSITION]) || void 0 === vi ? void 0 : vi.count,
+             di = void 0 === ei.indices ? 0 : null === (Pi = zi[ei.indices]) || void 0 === Pi ? void 0 : Pi.count;
+ ... (8 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L133` → after: `L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/298.js#L125) · [Before (L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/298.js#L133)

```diff
-       for (lV = 0; lV < iV; lV++) FV[kV + lV] = VV[GV + lV]
+       return null !== (ui = ii.name) && void 0 !== ui ? ui : ii.fromFolderName || ii.id
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L136-L138` → after: `L128-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L128-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/298.js#L128-L129) · [Before (L136-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/298.js#L136-L138)

```diff
-     function iV(VV, GV, FV, kV) {
-       var iV;
-       for (iV = 0; iV < kV; iV++) VV[GV + iV] = VV[GV - FV + iV]
+     function Qi(ii, ui, Ui) {
+       return `Texture pack "${ii}": model "${ui}" was not loaded because it ${Ui}. The default model is used instead.`
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L141-L1624` → after: `L132-L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L132-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/298.js#L132-L137) · [Before (L141-L1624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/298.js#L141-L1624)

```diff
-     function lV(VV) {
-       this.array = VV, this.pos = 0
-     }
-     lV.prototype.readUncompressedLength = function() {
-       for (var VV, GV, FV = 0, kV = 0; kV < 32 && this.pos < this.array.length;) {
-         if (VV = this.array[this.pos], this.pos += 1, (GV = 127 & VV) << kV >>> kV !== GV) return -1;
-         if (FV |= GV << kV, VV < 128) return FV;
-         kV += 7
-       }
-       return -1
-     }, lV.prototype.uncompressToBuffer = function(VV) {
-       for (var GV, lV, fV, KV, yV = this.array, IV = yV.length, dV = this.pos, XV = 0; dV < yV.length;)
-         if (GV = yV[dV], dV += 1, 0 === (3 & GV)) {
-           if ((lV = 1 + (GV >>> 2)) > 60) {
-             if (dV + 3 >= IV) return !1;
-             fV = lV - 60, lV = 1 + ((lV = yV[dV] + (yV[dV + 1] << 8) + (yV[dV + 2] << 16) + (yV[dV + 3] << 24)) & FV[fV]), dV += fV
- ... (1468 more removed lines; see GitHub link above)
+     function zi(ii, ui, Ui) {
+       let {
+         strictDraco: Wi = !1
+       } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
+       const mi = {};
+       for (const [li, Gi] of Object.entries(ui)) {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L1626-L2336` → after: `L139-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L139-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/298.js#L139-L146) · [Before (L1626-L2336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/298.js#L1626-L2336)

```diff
-         jV = iV < 3 ? fV[iV] / 1e3 : KV[yV] / 1e3;
-         return {
-           dataRate: Math.round((kV + 1) * jV / (16 * LV)),
-           substreams: [{
-             fscod: iV,
-             fscod2: yV,
-             bsid: MV,
-             bsmod: 0,
-             acmod: IV,
-             lfeon: XV,
-             numDepSub: 0,
-             chanLoc: 0
-           }]
-         }
-       },
-       kG = [0, 8e3, 16e3, 32e3, 0, 0, 11025, 22050, 44100, 0, 0, 12e3, 24e3, 48e3, 96e3, 192e3],
- ... (695 more removed lines; see GitHub link above)
+         if (Gi.startsWith("data:")) try {
+           const ii = new Uint8Array((0, Ri.n)(Gi));
+           if (ui = (0, ei.b)(ii), null === ui) {
+             const {
+               json: Ui,
+               bin: ei
+             } = (0, Ri.u)(ii);
+             ui = Pi(Ui, ei, Wi)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L2338-L2681` → after: `L148-L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L148-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/298.js#L148-L151) · [Before (L2338-L2681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/298.js#L2338-L2681)

```diff
-           const GV = IV.profile,
-             FV = IV.level.toString().padStart(2, "0"),
-             fV = IV.tier ? "H" : "M",
-             KV = IV.bitDepth.toString().padStart(2, "0"),
-             yV = IV.monochrome ? "1" : "0",
-             dV = 100 * IV.chromaSubsamplingX + 10 * IV.chromaSubsamplingY + 1 * (IV.chromaSubsamplingX && IV.chromaSubsamplingY ? IV.chromaSamplePosition : 0);
-           let XV, LV, jV, eV;
-           (0, kV.n)(IV) ? (XV = IV.colourPrimaries, LV = IV.transferCharacteristics, jV = IV.matrixCoefficients, eV = IV.videoFullRangeFlag) : (XV = lV?.primaries ? iV.i[lV.primaries] : 1, LV = lV?.transfer ? iV.z[lV.transfer] : 1, jV = lV?.matrix ? iV.s[lV.matrix] : 1, eV = lV?. … [truncated]
-           let gV = `av01.${GV}.${FV}${fV}.${KV}`;
-           return gV += `.${yV}.${dV.toString().padStart(3,"0")}`, gV += `.${XV.toString().padStart(2,"0")}`, gV += `.${LV.toString().padStart(2,"0")}`, gV += `.${jV.toString().padStart(2,"0")}`, gV += `.${eV}`, gV.endsWith(RV) && (gV = gV.slice(0, -17)), gV
-         }
-         if ("prores" === GV) return dV ?? "apch";
-         throw null !== GV && (0, iV.L)(GV), new TypeError(`Unhandled codec '${GV}'.`)
-       },
-       qV = (VV, GV, FV) => {
-         if ("aac" === VV) return GV >= 2 && FV <= 24e3 ? "mp4a.40.29" : FV <= 24e3 ? "mp4a.40.5" : "mp4a.40.2";
- ... (328 more removed lines; see GitHub link above)
+         } catch {
+           ui = "is not a binary glTF 2.0 file"
+         } else ui = "loads data from outside the file";
+         ui && (mi[li] = ui, Ui && console.warn(Qi(ii, li, ui)))
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L2684-L8303` → after: `L155-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L155-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/298.js#L155-L161) · [Before (L2684-L8303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/298.js#L2684-L8303)

```diff
-     const LV = {
-         "very-low": 0,
-         low: .25,
-         medium: .5,
-         high: .75,
-         "very-high": 1
-       },
-       jV = {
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
+     function Yi(ii, ui) {
+       const Ui = Object.keys(ui);
+       if (0 === Ui.length) return null;
+       if (1 === Ui.length) return Qi(ii, Ui[0], ui[Ui[0]]);
+       const ei = Ui.map((ii => `"${ii}" ${ui[ii]}`)).join("; ");
+       return `Texture pack "${ii}": ${Ui.length} models were not loaded (${ei}). The default models are used instead.`
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/299.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/preprod.bloxd.io/chunks/js/299.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L4-L10` → after: `L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/299.js#L5) · [Before (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/299.js#L4-L10)

```diff
-   43863: (VV, GV, FV) => {
-     FV.r(GV), FV.d(GV, {
-       default: () => lV
-     });
-     var kV = FV(41449),
-       iV = FV.n(kV);
- 
+   42734: (ii, ui, Ui) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L12` → after: `L7-L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L7-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/299.js#L7-L133) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/299.js#L12)

```diff
-       return iV()('/*! For license information please see replayMoments.worker.e50118d7.worker.js.LICENSE.txt */\n(()=>{var VV={9:(VV,GV,FV)=>{var kV=FV(13),iV=FV(34);VV.exports={Protocol:kV.Service,assemble:kV.assembleProtocol},iV.copyOwnProperties(kV,VV.exports)},13:(VV,GV,FV)= … [truncated]
+       return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
+     }
+ 
+     function Ri(ii) {
+       return ii instanceof Uint8Array && (!ei() || !Buffer.isBuffer(ii))
+     }
+ 
+     function Wi(ii) {
+       return ii instanceof ArrayBuffer
+     }
+ 
+     function mi(ii) {
+       return !!ei() && Buffer.isBuffer(ii)
+     }
+     var li = Ui(42741).c,
+       Gi = Ui(42747).c,
+ ... (111 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L15` → after: `L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/299.js#L178) · [Before (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/299.js#L15)

```diff
-   41449: VV => {
+   41539: ii => {
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/300.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/preprod.bloxd.io/chunks/js/300.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03)

#### 1. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/300.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/300.js#L4)

```diff
-   41451: (VV, GV, FV) => {
+   43845: (ii, ui, Ui) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L6-L10` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/300.js#L6) · [Before (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/300.js#L6-L10)

```diff
-       CAPPED_COUNTS_VISIT_CAP: () => lV,
-       reportCappedWasmFailure: () => yV,
-       reportUncappedWasmFailure: () => KV,
-       reportWasmCrash: () => iV,
-       reportWasmFailure: () => fV
+       default: () => Wi
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L12` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/300.js#L8-L9) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/300.js#L12)

```diff
-     var kV = FV(2461);
+     var ei = Ui(41539),
+       Ri = Ui.n(ei);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L14-L15` → after: `L11-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/300.js#L11-L12) · [Before (L14-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/300.js#L14-L15)

```diff
-     function iV(VV) {
-       (0, kV.reportClientError)("wasm_load", VV.message, VV.code)
+     function Wi() {
+       return Ri()('/*! For license information please see replayMoments.worker.d74a9bb6.worker.js.LICENSE.txt */\n(()=>{var ii={4:(ii,ui,Ui)=>{var ei=Ui(13),Ri=Ui(29);ii.exports={Protocol:ei.Service,assemble:ei.assembleProtocol},Ri.copyOwnProperties(ei,ii.exports)},13:(ii,ui,Ui)= … [truncated]
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L17-L34` → after: `L14-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L14-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/300.js#L14-L36) · [Before (L17-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/300.js#L17-L34)

```diff
-     const lV = kV.MAX_ERRORS_PER_VISIT - 4;
- 
-     function fV(VV, GV, FV, iV) {
-       (0, kV.reportClientError)(VV, GV, FV, !1, kV.MAX_ERRORS_PER_VISIT, {
-         context: iV
-       })
-     }
- 
-     function KV(VV, GV, FV, iV) {
-       (0, kV.reportClientError)(VV, GV, FV, !1, 1 / 0, {
-         context: iV
-       })
-     }
- 
-     function yV(VV, GV, FV, iV) {
-       (0, kV.reportClientError)(VV, GV, FV, !1, lV, {
- ... (2 more removed lines; see GitHub link above)
+   },
+   41539: ii => {
+     ii.exports = function(ii, ui, Ui, ei) {
+       var Ri = self || window;
+       try {
+         try {
+           var Wi;
+           try {
+             Wi = new Ri.Blob([ii])
+           } catch (Ii) {
+             (Wi = new(Ri.BlobBuilder || Ri.WebKitBlobBuilder || Ri.MozBlobBuilder || Ri.MSBlobBuilder)).append(ii), Wi = Wi.getBlob()
+           }
+           var mi = Ri.URL || Ri.webkitURL,
+             li = mi.createObjectURL(Wi),
+             Gi = new Ri[ui](li, Ui);
+           return mi.revokeObjectURL(li), Gi
+ ... (7 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/301.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/preprod.bloxd.io/chunks/js/301.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9)

#### 1. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L4-L7` → after: `L4-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/301.js#L4-L10) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/301.js#L4-L7)

```diff
-   44330: (VV, GV, FV) => {
-     FV.d(GV, {
-       b: () => lV,
-       f: () => fV
+   41544: (ii, ui, Ui) => {
+     Ui.r(ui), Ui.d(ui, {
+       CAPPED_COUNTS_VISIT_CAP: () => Wi,
+       reportCappedWasmFailure: () => Gi,
+       reportUncappedWasmFailure: () => li,
+       reportWasmCrash: () => Ri,
+       reportWasmFailure: () => mi
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L9-L10` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/301.js#L12) · [Before (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/301.js#L9-L10)

```diff
-     var kV = FV(2657);
-     let iV = !1;
+     var ei = Ui(2396);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L12-L13` → after: `L14-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L14-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/301.js#L14-L22) · [Before (L12-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/301.js#L12-L13)

```diff
-     function lV() {
-       iV = !0
+     function Ri(ii) {
+       (0, ei.reportClientError)("wasm_load", ii.message, ii.code)
+     }
+     const Wi = ei.MAX_ERRORS_PER_VISIT - 4;
+ 
+     function mi(ii, ui, Ui, Ri) {
+       (0, ei.reportClientError)(ii, ui, Ui, !1, ei.MAX_ERRORS_PER_VISIT, {
+         context: Ri
+       })
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L16-L30` → after: `L25-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L25-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/301.js#L25-L28) · [Before (L16-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/301.js#L16-L30)

```diff
-     function fV() {
-       iV && (iV = !1, (0, kV.c)())
-     }
-   },
-   42131: (VV, GV, FV) => {
-     FV.d(GV, {
-       e: () => lV,
-       h: () => fV,
-       i: () => KV
-     });
-     let kV = !1;
-     const iV = [];
- 
-     function lV() {
-       return kV
+     function li(ii, ui, Ui, Ri) {
+       (0, ei.reportClientError)(ii, ui, Ui, !1, 1 / 0, {
+         context: Ri
+       })
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L33-L358` → after: `L31-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L31-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/301.js#L31-L33) · [Before (L33-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/301.js#L33-L358)

```diff
-     function fV(VV) {
-       if (kV === VV) return !1;
-       kV = VV;
-       for (const GV of iV) GV();
-       return !0
-     }
- 
-     function KV(VV) {
-       iV.push(VV)
-     }
-   },
-   44326: (VV, GV, FV) => {
-     FV.d(GV, {
-       c: () => fV,
-       g: () => lV,
-       j: () => KV
- ... (310 more removed lines; see GitHub link above)
+     function Gi(ii, ui, Ui, Ri) {
+       (0, ei.reportClientError)(ii, ui, Ui, !1, Wi, {
+         context: Ri
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/302.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/preprod.bloxd.io/chunks/js/302.js` (54 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L4-L13` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/302.js#L4) · [Before (L4-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/302.js#L4-L13)

```diff
-   41535: (VV, GV, FV) => {
-     function kV(VV, GV, FV) {
-       if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(VV, GV).getContext("2d", FV);
-       const kV = document.createElement("canvas");
-       return kV.width = VV, kV.height = GV, kV.getContext("2d", FV)
-     }
- 
-     function iV(VV, GV) {
-       return VV.getContext("2d", GV)
-     }
+   44318: (ii, ui, Ui) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L15-L21` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/302.js#L6-L7) · [Before (L15-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/302.js#L15-L21)

```diff
-       b: () => iV,
-       d: () => kV
-     })
-   },
-   41796: (VV, GV, FV) => {
-     FV.d(GV, {
-       c: () => KV
+       d: () => Wi,
+       g: () => mi
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L23-L26` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/302.js#L9-L10) · [Before (L23-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/302.js#L23-L26)

```diff
-     const kV = 1 << 20,
-       iV = 1 << 21,
-       lV = 1024,
-       fV = 2048;
+     var ei = Ui(2622);
+     let Ri = !1;
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L28-L32` → after: `L12-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L12-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/302.js#L12-L17) · [Before (L28-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/302.js#L28-L32)

```diff
-     function KV(VV, GV, FV) {
-       const KV = VV + kV,
-         yV = GV + lV,
-         IV = FV + kV;
-       return KV < 0 || KV >= iV || IV < 0 || IV >= iV || yV < 0 || yV >= fV ? -1 : (KV * iV + IV) * fV + yV
+     function Wi() {
+       Ri = !0
+     }
+ 
+     function mi() {
+       Ri && (Ri = !1, (0, ei.d)())
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L35` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/302.js#L20) · [Before (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/302.js#L35)

```diff
-   41788: (VV, GV, FV) => {
+   42232: (ii, ui, Ui) => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L39-L44` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/302.js#L24) · [Before (L39-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/302.js#L39-L44)

```diff
-       j: () => iV,
-       l: () => lV,
-       o: () => dV,
-       r: () => IV,
-       t: () => yV,
-       u: () => KV
+       k: () => li
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L46-L49` → after: `L26-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/302.js#L26-L27) · [Before (L46-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/302.js#L46-L49)

```diff
-     FV(5841);
-     FV(41796);
- 
-     function kV(VV) {}
+     let ei = !1;
+     const Ri = [];
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L51-L53` → after: `L29-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L29-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/302.js#L29-L31) · [Before (L51-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/302.js#L51-L53)

```diff
-     function iV(VV) {}
- 
-     function lV(VV) {}
+     function Wi() {
+       return ei
+     }
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L55` → after: `L33-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L33-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/302.js#L33-L38) · [Before (L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/302.js#L55)

```diff
-     function fV(VV) {}
+     function mi(ii) {
+       if (ei === ii) return !1;
+       ei = ii;
+       for (const ui of Ri) ui();
+       return !0
+     }
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L57` → after: `L40-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L40-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/302.js#L40-L65) · [Before (L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/302.js#L57)

```diff
-     function KV(VV) {}
+     function li(ii) {
+       Ri.push(ii)
+     }
+   },
+   44311: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       c: () => mi,
+       d: () => Wi,
+       g: () => li
+     });
+     var ei = Ui(43919),
+       Ri = Ui(41913);
+     new Set(Object.keys({
+       glCalls: !0,
+       glDraws: !0,
+       glBufferBinds: !0,
+ ... (10 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L59` → after: `L67-L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L67-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/302.js#L67-L98) · [Before (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/302.js#L59)

```diff
-     function yV(VV, GV, FV) {}
+     function Wi(ii) {
+       if (ii.queries.drawCensus() < ei.Db.BYTES) return null;
+       const ui = ii.memoryData(ii.scratch(), ei.Db.BYTES, 4, "the draw census");
+       return null === ui ? null : {
+         terrainOpaque: ei.Db.terrainOpaque(ui, 0),
+         terrainTransparent: ei.Db.terrainTransparent(ui, 0),
+         terrainPack: ei.Db.terrainPack(ui, 0),
+         earthSky: ei.Db.earthSky(ui, 0),
+         skyMeshes: ei.Db.skyMeshes(ui, 0),
+         regular: ei.Db.regular(ui, 0),
+         thin: ei.Db.thin(ui, 0),
+         line: ei.Db.line(ui, 0),
+         text: ei.Db.text(ui, 0),
+         particles: ei.Db.particles(ui, 0),
+         terrainParts: ei.Db.terrainParts(ui, 0),
+         terrainCompiling: ei.Db.terrainCompiling(ui, 0),
+ ... (16 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L61` → after: `L100-L113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L100-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/302.js#L100-L113) · [Before (L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/302.js#L61)

```diff
-     function IV(VV) {}
+     function mi(ii) {
+       const {
+         terrainOpaque: ui,
+         terrainTransparent: Ui,
+         earthSky: ei,
+         skyMeshes: Ri,
+         regular: Wi,
+         thin: mi,
+         line: li,
+         text: Gi,
+         particles: Ii
+       } = ii;
+       return ui + Ui + ei + Ri + Wi + mi + li + Gi + Ii
+     }
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L63` → after: `L115-L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L115-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/302.js#L115-L149) · [Before (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/302.js#L63)

```diff
-     function dV(VV) {}
+     function li() {
+       const ii = (0, Ri.k)();
+       return !0 === (null === ii || void 0 === ii ? void 0 : ii.isCoreRunning) ? function(ii) {
+         const ui = Wi(ii);
+         if (null === ui) return [];
+         const {
+           terrainOpaque: Ui,
+           terrainTransparent: ei,
+           terrainPack: Ri,
+           earthSky: li,
+           skyMeshes: Gi,
+           regular: Ii,
+           thin: vi,
+           line: Si,
+           text: Pi,
+           particles: Di
+ ... (19 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L65` → after: `L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/302.js#L151) · [Before (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/302.js#L65)

```diff
-   41773: (VV, GV, FV) => {
+   44288: (ii, ui, Ui) => {
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L67-L83` → after: `L153-L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L153-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/302.js#L153-L155) · [Before (L67-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/302.js#L67-L83)

```diff
-       b: () => OV,
-       e: () => eV,
-       g: () => bV,
-       k: () => BV,
-       o: () => sV,
-       q: () => CV,
-       r: () => UV,
-       v: () => oV,
-       z: () => YV,
-       A: () => wV,
-       C: () => aV,
-       D: () => PV,
-       G: () => AV,
-       J: () => ZV,
-       K: () => zV,
-       N: () => JV,
- ... (1 more removed lines; see GitHub link above)
+       c: () => Xi,
+       f: () => Di,
+       j: () => Zi
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L85-L183` → after: `L157-L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L157-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/302.js#L157-L165) · [Before (L85-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/302.js#L85-L183)

```diff
-     var kV = FV(7861),
-       iV = FV(41782),
-       lV = (FV(41788), FV(15));
-     class fV {
-       constructor(VV, GV) {
-         this.memory = VV, this.access = GV, this.cursor = 0, this.dropped = 0, this.buffer = null, this.ptr = 0, this.capacity = 0, this.u32 = new lV.p(0), this.f32 = new lV.i(0), this.u8 = new lV.e(0), this.dataView = new lV.l(new ArrayBuffer(0)), this.refresh()
-       }
-       refresh() {
-         this.ptr = this.access.ptr(), this.capacity = this.access.capacity(), this.buffer = (0, lV.S)(this.memory()), this.u32 = new lV.p(this.buffer, this.ptr, this.capacity >>> 2), this.f32 = new lV.i(this.buffer, this.ptr, this.capacity >>> 2), this.u8 = new lV.e(this.buffer,  … [truncated]
-       }
-       ensureViews() {
-         (0, lV.S)(this.memory()) !== this.buffer && this.refresh()
-       }
-       get view() {
-         return this.ensureViews(), this.dataView
-       }
- ... (83 more removed lines; see GitHub link above)
+     var ei = Ui(2624),
+       Ri = Ui(13197),
+       Wi = Ui(1605),
+       mi = Ui(41913),
+       li = Ui(43943),
+       Gi = Ui(43950),
+       Ii = Ui(43964);
+     const vi = new Wi.b;
+     let Si = !1;
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L186-L189` → after: `L168-L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L168-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/302.js#L168-L169) · [Before (L186-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/302.js#L186-L189)

```diff
-       if (0 === VV) return KV;
-       const GV = new lV.e(kV.hc);
-       for (let FV = 0; FV < kV.hc; FV++) GV[FV] = VV >>> 8 * FV & 255;
-       return GV
+       const ui = (0, mi.k)();
+       return null !== ui && +ii === ui.api.localId
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L191-L208` → after: `L171-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L171-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/302.js#L171-L182) · [Before (L191-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/302.js#L191-L208)

```diff
-     class IV {
-       constructor(VV, GV) {
-         this.input = void 0, this.net = void 0, this.worker = void 0, this.cmd = void 0, this.input = new fV(GV, {
-           ptr: () => VV.vL(),
-           capacity: () => VV.E_(),
-           reserve: GV => VV.VVV(GV)
-         }), this.net = new fV(GV, {
-           ptr: () => VV.Q_(),
-           capacity: () => VV.h_(),
-           reserve: GV => VV.GVV(GV)
-         }), this.worker = new fV(GV, {
-           ptr: () => VV.JVV(),
-           capacity: () => VV.UVV(),
-           reserve: GV => VV.FVV(GV)
-         }), this.cmd = new fV(GV, {
-           ptr: () => VV.B5(),
- ... (2 more removed lines; see GitHub link above)
+ 
+     function Di() {
+       Si || (Si = !0, (0, Ii.l)(li.n, (ii => {
+         var ui, Ui;
+         const ei = (0, Gi.h)(li.n, ii);
+         if (!(0, Gi.e)(ei)) return;
+         const Wi = ei;
+         (0, Ri.d)(Wi.tU, Pi) && Zi(Wi.TU, {
+           icon: Wi.hU,
+           level: Wi.rU,
+           displayName: null !== (ui = Wi.qU) && void 0 !== ui ? ui : null,
+           durationMs: null !== (Ui = Wi.gU) && void 0 !== Ui ? Ui : null
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L210-L213` → after: `L184-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L184-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/302.js#L184-L193) · [Before (L210-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/302.js#L210-L213)

```diff
-       }
-       reset(VV, GV, FV) {
-         this.input.consume(VV), this.worker.consume(GV), this.cmd.consume(FV)
-       }
+       })), (0, Ii.l)(li.O, (ii => {
+         const ui = (0, Gi.h)(li.O, ii);
+         if (!(0, Gi.e)(ui)) return;
+         const Ui = ui;
+         (0, Ri.d)(Ui.tU, Pi) && ei.c.remove(Ui.TU)
+       })), (0, Ii.f)((() => {
+         ei.c.clear()
+       })), (0, Ri.j)((() => {
+         ei.c.clear()
+       })))
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L241-L252` → after: `L197-L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L197-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/302.js#L197-L198) · [Before (L241-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/302.js#L241-L252)

```diff
-       VV.forEachWorkerOut(((FV, iV, lV) => {
-         if ((0, kV.ue)(FV)) try {
-           var fV;
-           null === (fV = GV.worldgen) || void 0 === fV || fV.take(FV, lV)
-         } catch (yV) {
-           VV.crash(AV, yV)
-         } else try {
-           var KV;
-           null === (KV = GV.mesh) || void 0 === KV || KV.take(FV, iV, lV)
-         } catch (yV) {
-           VV.crash(UV, yV)
-         }
+       ei.c.update(ii, ui), vi.forEach((ui => {
+         ui(ii)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L255-L263` → after: `L201-L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L201-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/302.js#L201-L203) · [Before (L255-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/302.js#L255-L263)

```diff
-     const EV = 1048576;
- 
-     function uV(VV, GV) {
-       let FV = !1;
-       const kV = () => {
-         FV = !1, GV()
-       };
-       return () => {
-         !FV && VV.cursor >= EV && (FV = !0, queueMicrotask(kV))
+     const Xi = {
+       localEffectUpdated: {
+         watch: ii => vi.add(ii)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L266-L283` → after: `L206-L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L206-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/302.js#L206-L217) · [Before (L266-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/302.js#L266-L283)

```diff
-     const rV = new Set([gV, YV, AV, UV]);
- 
-     function ZV(VV) {
-       return DV.has(VV.site) ? VV.error instanceof WebAssembly.RuntimeError || (0, iV.m)(VV.error) : !rV.has(VV.site) && VV.error instanceof Error
-     }
-     const WV = "events",
-       vV = [],
-       SV = "debugLog",
-       PV = "terrainTextures",
-       HV = "setShaderPack",
-       nV = "sunShadowTextures",
-       xV = "joinWarm",
-       sV = {
-         Home: 0,
-         Play: 1,
-         Joined: 2
- ... (2 more removed lines; see GitHub link above)
+   },
+   44291: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       e: () => vi
+     });
+     var ei = Ui(8128),
+       Ri = Ui(8120),
+       Wi = Ui(43952),
+       mi = Ui(43964);
+     const li = new Set(ei.db),
+       Gi = ei.db.map((ii => (new TextEncoder).encode(ii))),
+       Ii = new Map;
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L286-L438` → after: `L220-L228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L220-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/302.js#L220-L228) · [Before (L286-L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/302.js#L286-L438)

```diff
-       const {
-         site: FV,
-         error: iV,
-         header: lV
-       } = VV, fV = lV ? (0, kV.pe)(lV.lastError) : "noFrame", KV = `CORE-${FV===gV?fV:FV}`, yV = null === iV || void 0 === iV ? "" : ` ${(0,XV.f)(iV)}`, IV = {
-         site: FV,
-         wasmBuild: GV.wasm,
-         clientVersion: GV.client
-       };
-       return lV && (IV.status = String(lV.status), IV.lastError = fV, IV.lastErrorCode = String(lV.lastError), IV.lastErrorDetail = String(lV.lastErrorDetail), IV.errorCount = String(lV.errorCount), IV.frameIndex = String(lV.frameIndex), IV.tickIndex = String(lV.tickIndex)), {
-         code: KV,
-         message: `core ${FV}, last error ${fV};${yV}`,
-         details: IV
-       }
-     }
-     class bV {
- ... (137 more removed lines; see GitHub link above)
+       var Ui;
+       return null === (Ui = Ii.get(ii)) || void 0 === Ui ? void 0 : Ui[ui]
+     }(0, mi.l)(ei.Dc.NewOtherEntitySettings, (ii => {
+       ii.payloadKind === Ri.Jc.Msgpack && Gi.some((ui => function(ii, ui) {
+         const Ui = ui[0];
+         for (let ei = ii.indexOf(Ui); - 1 !== ei && ei + ui.length <= ii.length; ei = ii.indexOf(Ui, ei + 1)) {
+           let Ui = 1;
+           for (; Ui < ui.length && ii[ei + Ui] === ui[Ui];) Ui++;
+           if (Ui === ui.length) return !0
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L440-L447` → after: `L230-L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L230-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/302.js#L230-L239) · [Before (L440-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/302.js#L440-L447)

```diff
-         for (const lV of this.envEvents) {
-           if (this.stopped) return !1;
-           try {
-             var FV, kV;
-             null === (FV = (kV = this.handlers).onEnvEvent) || void 0 === FV || FV.call(kV, lV)
-           } catch (iV) {
-             return this.crashOn(pV, iV), !1
-           }
+         return !1
+       }(ii.payload, ui))) && function(ii) {
+         if (null === ii || "object" !== typeof ii || null === ii.settings || "object" !== typeof ii.settings) return;
+         const ui = String(ii.eId),
+           Ui = ii.settings;
+         let ei = Ii.get(ui);
+         for (const Ri in Ui) {
+           if (!li.has(Ri)) continue;
+           const ii = Ui[Ri];
+           null === ii || void 0 === ii ? ei && delete ei[Ri] : (ei ??= {}, ei[Ri] = ii)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L449-L480` → after: `L241-L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L241-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/302.js#L241-L280) · [Before (L449-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/302.js#L449-L480)

```diff
-         return !this.stopped
-       }
-       setEventWalker(VV) {
-         this.eventWalker = VV
-       }
-       get afterWalkMs() {
-         var VV;
-         return null !== (VV = this.frameEvents.afterWalkMs) && void 0 !== VV ? VV : 0
-       }
-       writePendingInput() {
-         if (this.stopped) return !1;
-         const {
-           input: VV
-         } = this.rings;
-         try {
-           const GV = this.unsentUiPrefs;
- ... (16 more removed lines; see GitHub link above)
+         ei && Ii.set(ui, ei)
+       }((0, Wi.c)(ii.payload))
+     })), (0, mi.f)((() => {
+       Ii.clear()
+     }))
+   },
+   44279: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       c: () => Pi,
+       f: () => Gi,
+       i: () => vi
+     });
+     var ei = Ui(2618),
+       Ri = Ui(1605),
+       Wi = Ui(43943),
+       mi = Ui(43950),
+ ... (24 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L486-L598` → after: `L283-L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L283-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/302.js#L283-L284) · [Before (L486-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/302.js#L486-L598)

```diff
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
-           ...VV
-         }
-       }
-       setLookPrefs(VV) {
- ... (97 more removed lines; see GitHub link above)
+         for (const ei of ii.aR) {
+           const ii = this.members.get(ei);
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L600-L756` → after: `L286-L289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L286-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/302.js#L286-L289) · [Before (L600-L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/302.js#L600-L756)

```diff
-           null === (iV = kV.Y_) || void 0 === iV || iV.call(kV, VV, GV, FV)
-         }))
-       }
-       firstViewTerrainCodes() {
-         return this.callCore(xV, null, (VV => {
-           var GV, FV;
-           return null !== (GV = null === (FV = VV.q_) || void 0 === FV ? void 0 : FV.call(VV)) && void 0 !== GV ? GV : null
-         }))
-       }
-       takeHeldRows() {
-         return this.callCore(YV, [], (VV => {
-           var GV, FV;
-           return null !== (GV = null === (FV = VV.BVV) || void 0 === FV ? void 0 : FV.call(VV)) && void 0 !== GV ? GV : []
-         }))
-       }
-       sunShadowWantedTextures() {
- ... (141 more removed lines; see GitHub link above)
+           if (ii) this.members.delete(ei), ui.removed.push({
+             playerId: ei,
+             name: null !== (Ui = ii.name) && void 0 !== Ui ? Ui : void 0
+           })
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L760-L842` → after: `L293-L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L293-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/302.js#L293-L294) · [Before (L760-L842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/302.js#L760-L842)

```diff
-       takeSends(VV) {
-         this.atSendsStop = !0;
-         try {
-           VV()
-         } catch (GV) {
-           this.crashOn(mV, GV)
-         } finally {
-           this.atSendsStop = !1
-         }
-         return !this.stopped
-       }
-       forEachNetOut(VV) {
-         this.forEachOut(tV, "net-out", kV.Bb.NetOutPtr, kV.Bb.NetOutLen, kV.ic, 0, ((GV, FV, iV, lV) => {
-           const fV = (0, kV.Ce)(FV);
-           fV === kV.jc.Frame ? VV((0, kV.ye)(FV), iV) : this.crash(tV, `net-out record at ${lV} is kind ${fV}, not a frame`)
-         }))
- ... (67 more removed lines; see GitHub link above)
+       has(ii) {
+         return this.members.has(ii)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L844-L845` → after: `L296-L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L296-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/302.js#L296-L297) · [Before (L844-L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/302.js#L844-L845)

```diff
-       headerReadable() {
-         return !this.stopped && (null !== this.lastHeader || this.atSendsStop)
+       ids() {
+         return [...this.members.keys()]
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L847-L855` → after: `L299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/302.js#L299) · [Before (L847-L855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/302.js#L847-L855)

```diff
-       readLoadCounts(VV) {
-         const GV = this.loadCountWords();
-         return null !== GV && (VV.chunksReceived = GV[kV.Wb.ChunksReceived], VV.chunksCancelled = this.headerView()[kV.Bb.ChunksCancelled], VV.chunksStored = GV[kV.Wb.ChunksStored], VV.jobsSent = GV[kV.Wb.JobsSent], VV.jobsDone = GV[kV.Wb.JobsDone], VV.jobsInFlight = GV[kV.Wb.Job … [truncated]
-       }
-       readWorldgenCounts(VV) {
-         const GV = this.loadCountWords();
-         return null !== GV && (VV.results = GV[kV.Wb.WorldgenResults], VV.workerMs = GV[kV.Wb.WorldgenWorkerMs], VV.tX = GV[kV.Wb.WorldgenKept], VV.replaced = GV[kV.Wb.WorldgenReplaced], !0)
-       }
-       readViewQueuedPrograms() {
+       getName(ii) {
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L857-L858` → after: `L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/302.js#L301) · [Before (L857-L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/302.js#L857-L858)

```diff
-         const FV = null !== (VV = null === (GV = this.loadCountWords()) || void 0 === GV ? void 0 : GV[kV.Wb.ViewQueuedPrograms]) && void 0 !== VV ? VV : 0;
-         return 0 === FV ? null : FV - 1
+         return null !== (ui = null === (Ui = this.members.get(ii)) || void 0 === Ui ? void 0 : Ui.name) && void 0 !== ui ? ui : void 0
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L860-L862` → after: `L303-L305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L303-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/302.js#L303-L305) · [Before (L860-L862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/302.js#L860-L862)

```diff
-       readFirstViewWait(VV, GV) {
-         const FV = this.loadCountWords();
-         return null === FV ? null : [FV[kV.Wb.FirstViewLinkMs], FV[kV.Wb.FirstViewTerrainMs], FV[kV.Wb.FirstViewHeldMs], FV[kV.Wb.FirstViewOtherMs], FV[kV.Wb.FirstViewGaps], FV[kV.Wb.FirstViewGapMs], VV, GV]
+       getSettings(ii) {
+         var ui;
+         return null === (ui = this.members.get(ii)) || void 0 === ui ? void 0 : ui.settings
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L864-L869` → after: `L307-L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L307-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/302.js#L307-L309) · [Before (L864-L869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/302.js#L864-L869)

```diff
-       loadCountWords() {
-         if (this.stopped || null === this.lastHeader) return null;
-         const VV = this.core.bL();
-         if (0 === VV) return null;
-         const GV = this.memory().buffer;
-         return GV !== this.loadCountsBuffer && (this.loadCountsBuffer = GV, this.loadCounts = new Uint32Array(GV, VV, kV.Tb)), this.loadCounts
+       getSetting(ii, ui) {
+         var Ui;
+         return null === (Ui = this.members.get(ii)) || void 0 === Ui ? void 0 : Ui.settings[ui]
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L871-L873` → after: `L311-L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L311-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/302.js#L311-L312) · [Before (L871-L873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/302.js#L871-L873)

```diff
-       headerView() {
-         const VV = this.memory().buffer;
-         return VV !== this.headerBuffer && (this.headerBuffer = VV, this.header = new Uint32Array(VV, this.core.J_(), kV.xb)), this.header
+       clear() {
+         this.members.clear()
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L877` → after: `L389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/302.js#L389) · [Before (L877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/302.js#L877)

```diff
-   41802: (VV, GV, FV) => {
+   44303: (ii, ui, Ui) => {
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L879-L880` → after: `L391-L394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L391-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/302.js#L391-L394) · [Before (L879-L880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/302.js#L879-L880)

```diff
-       c: () => fV,
-       g: () => lV
+       d: () => ki,
+       h: () => Qi,
+       l: () => Hi,
+       o: () => Ei
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L882-L883` → after: `L396-L406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L396-L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/302.js#L396-L406) · [Before (L882-L883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/302.js#L882-L883)

```diff
-     var kV = FV(7670);
-     let iV = null;
+     var ei = Ui(1545),
+       Ri = Ui(442),
+       Wi = Ui(121),
+       mi = Ui(8128),
+       li = Ui(43919),
+       Gi = Ui(43937),
+       Ii = Ui(41913),
+       vi = Ui(44291),
+       Si = Ui(44279),
+       Pi = Ui(43950),
+       Di = Ui(43964);
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L886-L892` → after: `L409-L425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L409-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/302.js#L409-L425) · [Before (L886-L892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/302.js#L886-L892)

```diff
-       iV = {
-         scanned: !1
-       };
-       try {
-         return VV()
-       } finally {
-         iV = null
+       let {
+         deadEId: ui,
+         killerEId: Ui,
+         killerLifeformType: ei,
+         withItem: Ri,
+         killstreak: Wi
+       } = ii;
+       return {
+         killer: si({
+           eId: Ui,
+           lifeformType: ei
+         }),
+         victim: si({
+           eId: ui
+         }),
+         withItem: Ri,
+ ... (1 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L896-L900` → after: `L429-L440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L429-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/302.js#L429-L440) · [Before (L896-L900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/302.js#L896-L900)

```diff
-     function fV() {
-       const VV = iV;
-       if (null === VV) return (0, kV.d)();
-       const GV = (0, kV.d)(!VV.scanned);
-       return VV.scanned = !0, GV
+     function Xi(ii) {
+       let {
+         killer: ui,
+         victim: Ui,
+         withItem: ei
+       } = ii;
+       return {
+         killer: si(ui),
+         victim: si(Ui),
+         withItem: ei,
+         killstreak: 0
+       }
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L902-L910` → after: `L442-L444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L442-L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/302.js#L442-L444) · [Before (L902-L910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/302.js#L902-L910)

```diff
-   },
-   41919: (VV, GV, FV) => {
-     FV.d(GV, {
-       b: () => kV
-     });
-     const kV = {
-       webgpu: "rust_webgpu",
-       webgl: "rust_webgl2",
-       webgl1: "rust_webgl1"
+ 
+     function Qi(ii) {
+       qi && ri((() => "killed" === ii.kind ? Zi(ii.body) : Xi(ii.body)))
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L912-L920` → after: `L446-L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L446-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/302.js#L446-L447) · [Before (L912-L920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/302.js#L912-L920)

```diff
-   },
-   41866: (VV, GV, FV) => {
-     FV.d(GV, {
-       d: () => yV,
-       h: () => lV,
-       k: () => fV
-     });
-     var kV = FV(5888),
-       iV = FV(5880);
+     const zi = "#2727f1",
+       Yi = "#912c2c";
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L923-L925` → after: `L450-L463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L450-L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/302.js#L450-L463) · [Before (L923-L925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/302.js#L923-L925)

```diff
-       if (void 0 === VV.builtIn) return function(VV, GV) {
-         const FV = VV.filter((VV => (0, kV.s)([VV], GV))),
-           iV = VV => FV.some((GV => GV[VV]));
+       var Ui;
+       return Si.f.has(ii) ? null === (Ui = Si.f.getSettings(ii)) || void 0 === Ui ? void 0 : Ui[ui] : (0, vi.e)(ii, ui)
+     }
+ 
+     function si(ii) {
+       var ui, Ui, mi, li, vi;
+       let {
+         eId: Pi,
+         name: Di,
+         colour: Zi,
+         lifeformType: Xi
+       } = ii;
+       if (void 0 === Pi || null === Pi || "" === Pi) {
+         const ii = Di || null;
```
