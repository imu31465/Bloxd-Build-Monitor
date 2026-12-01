# Changed — Bundle Modifications Report (Part 006 / 077)

- **Updated at**: `2026-12-02T00:22 JST`
- **Part**: `6 / 77` (**292** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 005](part-005.md) · [Part 007 →](part-007.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/126.js` (u1vbvt.471173eb → pvr3rl.a3e107be · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/126.js` (64 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b)

#### 4. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L118-L123` → after: `L27-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L27-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/126.js#L27-L29) · [Before (L118-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/126.js#L118-L123)

```diff
-       function bC() {
-         oC()
-       }
-       return "prompt" === aC ? (0, WC.jsx)(mC, {
-         onApply: async function() {
-           PC("downloading");
+     function WF(FF, jF, pF, HF) {
+       return new(pF || (pF = Promise))((function(oF, vF) {
+         function WF(FF) {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L125-L147` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/126.js#L31) · [Before (L125-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/126.js#L125-L147)

```diff
-             const CC = await async function(CC, DC) {
-               const lC = await (0, OC.b)(DC);
-               if (lC) return {
-                 pack: lC,
-                 key: DC
-               };
-               const oC = await yC.userContextManager.getCurrentUserContext(),
-                 aC = (await NC.e.getGame(oC, CC, !0)).customTexturePackKey;
-               if (!aC) return null;
-               const PC = await (0, OC.b)(aC);
-               if (!PC) throw new Error("The texture pack could not be found");
-               return {
-                 pack: PC,
-                 key: aC
-               }
-             }(DC, lC);
- ... (7 more removed lines; see GitHub link above)
+             KF(HF.next(FF))
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L149` → after: `L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/126.js#L33) · [Before (L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/126.js#L149)

```diff
-             LC(CC instanceof Error ? CC.message : String(CC)), PC("error")
+             vF(jF)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L234-L251` → after: `L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/126.js#L37) · [Before (L234-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/126.js#L234-L251)

```diff
-     function ZD(CC) {
-       return !0 === (null === CC || void 0 === CC ? void 0 : CC.isError()) && !0 === CC.asError().debugResult.serverWaitEnded
-     }
-     async function UD(CC, DC, lC, oC) {
-       const AC = (0, hD.H)(DC);
-       async function KC(CC, DC, lC, KC) {
-         if (KC.aborted) return null;
-         null === aC.e.get("gameEntrySource") && (0, aC.k)("directPlayUrl"), yD.I && (0, VC.loadWasmPlay)().catch((() => {})), aC.e.set({
-           gameState: "findingLobby"
-         }), iC.h.zb("loadingScreenState", "loadingPage:findingLobby");
-         const vC = await yC.userContextManager.getCurrentUserContext();
-         LC.gameBridge.send("setRequestedGame", {
-           gameNameWithVariation: DC,
-           discordContext: CC instanceof dC.i ? CC.getSerialisableParams() : null
-         });
-         const bC = HC.f.playInputAt();
- ... (2 more removed lines; see GitHub link above)
+         function tF(FF) {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L253` → after: `L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/126.js#L39) · [Before (L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/126.js#L253)

```diff
-             await (0, uD.j)(PC.reqLibsLoadedPromise, BD, "Required libraries timed out")
+             KF(HF.throw(FF))
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L255-L259` → after: `L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/126.js#L41) · [Before (L255-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/126.js#L255-L259)

```diff
-             const CC = LC instanceof uD.f ? `Required libraries still loading after ${BD/1e3} s: ${(0,PC.requiredLibsPending)().join(", ")}` : LC.toString();
-             return XC.d.errorWithCode(CC, rC.k.LOAD_REQUIRED_LIBS, {
-               error: LC,
-               severity: "medium"
-             })
+             vF(jF)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L261-L279` → after: `L43-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L43-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/126.js#L43-L45) · [Before (L261-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/126.js#L261-L279)

```diff
-           return iC.h.zb("matchmakeAndPlayStepCompleted", {
-             step: rC.k.LOAD_REQUIRED_LIBS,
-             totalSubSteps: 1
-           }), KC.mark("phase_libs"), (0, PC.matchmakeAndPlayMaybeUnloaded)(CC, DC, lC, oC, aC, AC, KC)
-         }(CC, DC, lC, vC, KC, AC, oC), hC = cC.isError() ? cC.asError() : null;
-         if (KC.aborted) return hC && (0, KD.e)(cC), LC.gameBridge.send("leaveGame", {
-           reloadPath: null
-         }), null;
-         if (null !== hC && void 0 !== hC && hC.debugResult.NC) return console.log("Join cancelled:", hC.message), null;
-         if (hC) return cC;
-         const {
-           gameNameWithVariation: kC,
-           lobbyName: QC
-         } = cC.getValue();
-         return SD(), (0, QD.U)().setGameViewShown(!0), vC.recordJoin(kC, QC), (0, IC.e)(kC), (0, xC.P)(), cC
-       }
- ... (3 more removed lines; see GitHub link above)
+         }
+ 
+         function KF(FF) {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L281-L296` → after: `L47-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L47-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/126.js#L47-L49) · [Before (L281-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/126.js#L281-L296)

```diff
-           let oC = CC,
-             LC = await KC(oC, DC, lC, aC);
-           for (let CC = 0; AC && CC < hD.j; CC++) {
-             if (ZD(LC)) {
-               if ("string" !== typeof oC || !(0, eC.E)(oC)) break;
-               CC = hD.j - 1, (0, kD.g)(aC)
-             }
-             if (!sD(LC) || !await (0, hD.L)((0, hD.q)(CC), aC)) break;
-             oC = (0, hD.s)(oC, CC + 1, "string" === typeof oC && (0, eC.E)(oC)), LC = await KC(oC, DC, lC, aC)
-           }
-           return null !== (PC = LC) && void 0 !== PC && PC.isError() && (0, KD.e)(LC), LC
-         } catch (vC) {
-           if ((0, AD.reportClientError)("matchmake_failed", vC, "unexpected"), LC.gameBridge.send("leaveGame", {
-               reloadPath: aC.aborted ? null : "/"
-             }), aC.aborted) return null;
-           throw vC
+           FF.done ? oF(FF.value) : (jF = FF.value, jF instanceof pF ? jF : new pF((function(FF) {
+             FF(jF)
+           }))).then(WF, tF)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L298-L306` → after: `L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/126.js#L51) · [Before (L298-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/126.js#L298-L306)

```diff
-       }), (async CC => {
-         var lC;
-         if (AC) return;
-         const oC = (0, xC.G)();
-         null !== oC && (await oC, CC.aborted) || (null !== (lC = TC.d[DC]) && void 0 !== lC && lC.playAdBeforeMatchmaking ? (HC.f.skipPlayWait(), await new Promise((CC => {
-           (0, xC.cb)((() => {
-             CC(!0)
-           }), "video_start")
-         }))) : (0, xC.cb)((() => {}), "video_start"))
+         KF((HF = HF.apply(FF, jF || [])).next())
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L310-L319` → after: `L55-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L55-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/126.js#L55-L63) · [Before (L310-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/126.js#L310-L319)

```diff
-     function TD() {
-       const {
-         t: CC
-       } = (0, cC.E)(), DC = (0, vC.useNavigatePreserveSearch)(), lC = (0, oC.r)(), ZC = (0, oC.z)(), dC = (0, AC.useRef)({
-         t: CC,
-         navigate: DC
-       });
-       dC.current = {
-         t: CC,
-         navigate: DC
+     function tF(FF, jF) {
+       var pF, HF, oF, vF, WF = {
+         label: 0,
+         sent: function() {
+           if (1 & oF[0]) throw oF[1];
+           return oF[1]
+         },
+         trys: [],
+         ops: []
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L321-L517` → after: `L65-L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L65-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/126.js#L65-L98) · [Before (L321-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/126.js#L321-L517)

```diff
-       const IC = (0, AC.useRef)("");
-       IC.current = lC.pathname + lC.search;
-       const {
-         gameState: qC,
-         clientEscMenuOptions: FC
-       } = (0, aC.n)(["gameState", "clientEscMenuOptions"]), JC = (0, AC.useRef)(null), OC = (0, AC.useRef)(!1), mC = (0, AC.useRef)(!1), [fC, YC] = (0, AC.useState)(0);
-       var pC;
-       (0, KC.h)(QD.d, (() => {
-         mC.current = !0, YC((CC => CC + 1))
-       })), (0, AC.useEffect)((() => () => {
-         iC.h.zb("leftPlayPage")
-       }), []), (0, LD.j)(), (0, LD.n)(), pC = yD.I, (0, AC.useEffect)((() => {
-         if (!pC) return;
-         let CC = !0;
-         return (0, VC.loadWasmPlay)().then((DC => {
-           CC && zC(DC)
- ... (181 more removed lines; see GitHub link above)
+       return vF = {
+         next: tF(0),
+         throw: tF(1),
+         return: tF(2)
+       }, "function" === typeof Symbol && (vF[Symbol.iterator] = function() {
+         return this
+       }), vF;
+ 
+       function tF(tF) {
+         return function(KF) {
+           return function(tF) {
+             if (pF) throw new TypeError("Generator is already executing.");
+             for (; vF && (vF = 0, tF[0] && (WF = 0)), WF;) try {
+               if (pF = 1, HF && (oF = 2 & tF[0] ? HF.return : tF[0] ? HF.throw || ((oF = HF.return) && oF.call(HF), 0) : HF.next) && !(oF = oF.call(HF, tF[1])).done) return oF;
+               switch (HF = 0, oF && (tF = [2 & tF[0], oF.value]), tF[0]) {
+                 case 0:
+ ... (18 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L519-L544` → after: `L100-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L100-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/126.js#L100-L102) · [Before (L519-L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/126.js#L519-L544)

```diff
-                   const DC = yC instanceof uD.f;
-                   let lC = (0, hC.d)(oC.message);
-                   DC ? lC = KC("general:gameFilesStalled") : oC.debugResult.gameServerUnreachable && (lC = KC((0, EC.isMobile)() ? "general:gameServerUnreachableMobile" : "general:gameServerUnreachable"));
-                   XC = bC.NotificationProvider.showPromptPopup({
-                     icon: CC,
-                     title: rC.B[oC.code],
-                     subtitle: (0, WC.jsxs)(WC.Fragment, {
-                       children: [lC, yC instanceof Error && !DC && (0, WC.jsx)("div", {
-                         style: {
-                           fontSize: "0.9rem",
-                           paddingTop: "1rem"
-                         },
-                         children: (0, WC.jsx)(uC.e, {
-                           errorString: yC.stack
-                         })
-                       })]
- ... (10 more removed lines; see GitHub link above)
+                   if (3 === tF[0] && (!oF || tF[1] > oF[0] && tF[1] < oF[3])) {
+                     WF.label = tF[1];
+                     break
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L546-L561` → after: `L104-L113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L104-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/126.js#L104-L113) · [Before (L546-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/126.js#L546-L561)

```diff
-                 })), LC.gameBridge.send("leaveGame", {
-                   reloadPath: "/"
-                 }), XD()
-               } else {
-                 const {
-                   gameNameWithVariation: DC,
-                   lobbyName: lC
-                 } = CC.getValue();
-                 JC.current = {
-                   gameNameWithVariation: DC,
-                   lobbyName: lC
-                 };
-                 const oC = jD(DC, lC);
-                 cC(oC, {
-                   replace: !0
-                 })
+                   if (6 === tF[0] && WF.label < oF[1]) {
+                     WF.label = oF[1], oF = tF;
+                     break
+                   }
+                   if (oF && WF.label < oF[2]) {
+                     WF.label = oF[2], WF.ops.push(tF);
+                     break
+                   }
+                   oF[2] && WF.ops.pop(), WF.trys.pop();
+                   continue
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L563-L645` → after: `L115-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L115-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/126.js#L115-L126) · [Before (L563-L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/126.js#L563-L645)

```diff
-           })).catch((CC => {
-             if (!xD()) return;
-             iC.h.zb("joinFailed", {
-               step: null,
-               severity: "unexpected"
-             });
-             const DC = (0, UC.i)();
-             bC.NotificationProvider.showPromptPopup({
-               icon: "face-dizzy",
-               title: "Unexpected Error",
-               subtitle: (0, WC.jsxs)(WC.Fragment, {
-                 children: [KC("homePage:pleaseCopyError"), (0, WC.jsx)("div", {
-                   style: {
-                     fontSize: "0.9rem",
-                     paddingTop: "1rem"
-                   },
- ... (67 more removed lines; see GitHub link above)
+               tF = jF.call(FF, WF)
+             } catch (KF) {
+               tF = [6, KF], HF = 0
+             } finally {
+               pF = oF = 0
+             }
+             if (5 & tF[0]) throw tF[1];
+             return {
+               value: tF[0] ? tF[1] : void 0,
+               done: !0
+             }
+           }([tF, KF])
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L647-L700` → after: `L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/126.js#L128) · [Before (L647-L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/126.js#L647-L700)

```diff
-       });
-       if (404 === DC.status || 403 === DC.status) return null;
-       if (!DC.ok) throw new Error(`Failed to download the texture pack (${DC.status})`);
-       return await DC.json()
-     }
-   },
-   10327: (CC, DC, lC) => {
-     lC.d(DC, {
-       d: () => yC,
-       f: () => iC
-     });
-     var oC = lC(191),
-       aC = lC(226),
-       PC = lC(1180),
-       AC = lC(1194),
-       KC = lC(1355),
- ... (38 more removed lines; see GitHub link above)
+       }
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L704-L720` → after: `L133-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L133-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/126.js#L133-L136) · [Before (L704-L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/126.js#L704-L720)

```diff
-       !0 !== (null === DC || void 0 === DC ? void 0 : DC.takenDown) ? xC(CC, CC("general:cantJoinThisGame"), aC.b.customGameTakenDown.text) : RC(CC, "lock", CC("studio:gameTakenDownTitle", {
-         game: DC.name
-       }), CC("studio:viewInStudio"), DC.schematicId)
-     }
- 
-     function XC() {
-       return (0, PC.n)(LC.gameBridge.latest("connectedGame").gameNameWithVariation)
-     }
-     async function RC(CC, DC, lC, oC, aC) {
-       !0 === await cC.NotificationProvider.showPromptPopup({
-         icon: DC,
-         title: lC,
-         confirmText: oC,
-         cancelText: CC("general:cancel")
-       }).getResult() && (0, QC.navigatePreserveSearch)((0, rC.r)((0, AC.d)(aC), "manage"))
-     }
- ... (1 more removed lines; see GitHub link above)
+       var pF = "function" === typeof Symbol && FF[Symbol.iterator];
+       if (!pF) return FF;
+       var HF, oF, vF = pF.call(FF),
+         WF = [];
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L722` → after: `L138-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L138-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/126.js#L138-L139) · [Before (L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/126.js#L722)

```diff
-         return await bC.e.getGame(await hC.userContextManager.getCurrentUserContext(), CC, !0)
+         for (;
+           (void 0 === jF || jF-- > 0) && !(HF = vF.next()).done;) WF.push(HF.value)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L724` → after: `L141-L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L141-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/126.js#L141-L149) · [Before (L724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/126.js#L724)

```diff
-         return (0, bC.i)(DC) || console.error(`Failed to get game ${CC}`, DC), null
+         oF = {
+           error: tF
+         }
+       } finally {
+         try {
+           HF && !HF.done && (pF = vF.return) && pF.call(vF)
+         } finally {
+           if (oF) throw oF.error
+         }
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L729-L735` → after: `L155-L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L155-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/126.js#L155-L157) · [Before (L729-L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/126.js#L729-L735)

```diff
-       cC.NotificationProvider.showPromptPopup({
-         icon: "lock",
-         title: DC,
-         subtitle: lC,
-         confirmText: CC("general:ok"),
-         cancelText: ""
-       })
+       if (pF || 2 === arguments.length)
+         for (var HF, oF = 0, vF = jF.length; oF < vF; oF++) !HF && oF in jF || (HF || (HF = Array.prototype.slice.call(jF, 0, oF)), HF[oF] = jF[oF]);
+       return FF.concat(HF || Array.prototype.slice.call(jF))
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L737-L744` → after: `L159-L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L159-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/126.js#L159-L242) · [Before (L737-L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/126.js#L737-L744)

```diff
-   },
-   10357: (CC, DC, lC) => {
-     lC.d(DC, {
-       c: () => AC
-     });
-     var oC = lC(1557),
-       aC = lC(1355),
-       PC = lC(702);
+     Object.create;
+     "function" === typeof SuppressedError && SuppressedError;
+     var CF = new Map([
+       ["aac", "audio/aac"],
+       ["abw", "application/x-abiword"],
+       ["arc", "application/x-freearc"],
+       ["avif", "image/avif"],
+       ["avi", "video/x-msvideo"],
+       ["azw", "application/vnd.amazon.ebook"],
+       ["bin", "application/octet-stream"],
+       ["bmp", "image/bmp"],
+       ["bz", "application/x-bzip"],
+       ["bz2", "application/x-bzip2"],
+       ["cda", "application/x-cdf"],
+       ["csh", "application/x-csh"],
+       ["css", "text/css"],
+ ... (68 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L746-L758` → after: `L244-L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L244-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/126.js#L244-L255) · [Before (L746-L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/126.js#L746-L758)

```diff
-     function AC(CC) {
-       return CC = function(CC, DC) {
-         var lC;
-         const oC = new URLSearchParams(DC),
-           aC = oC.get("lobby"),
-           PC = oC.get("vm"),
-           AC = null !== (lC = aC) && void 0 !== lC ? lC : CC.lobbyName,
-           KC = null !== PC && void 0 !== PC ? PC : CC.directJoinVmUrl;
-         if (AC === CC.lobbyName && KC === CC.directJoinVmUrl) return CC;
-         return {
-           ...CC,
-           lobbyName: AC,
-           directJoinVmUrl: KC
+     function qF(FF, jF) {
+       var pF = function(FF) {
+         var jF = FF.name;
+         if (jF && -1 !== jF.lastIndexOf(".") && !FF.type) {
+           var pF = jF.split(".").pop().toLowerCase(),
+             HF = CF.get(pF);
+           HF && Object.defineProperty(FF, "type", {
+             value: HF,
+             writable: !1,
+             configurable: !1,
+             enumerable: !0
+           })
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L765-L792` → after: `L258-L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L258-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/126.js#L258-L266) · [Before (L765-L792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/126.js#L765-L792)

```diff
-       }(CC = function(CC) {
-         if ((0, PC.O)(CC.gameNameWithVariation)) return CC;
-         return CC.gameNameWithVariation = (0, oC.m)(CC.gameNameWithVariation), CC
-       }(CC))
-     }
-   },
-   10352: (CC, DC, lC) => {
-     lC.d(DC, {
-       e: () => aC,
-       g: () => AC
-     });
-     var oC = lC(216);
-     class aC {
-       constructor() {
-         this.marks = new Map, this.fromTap = !1
-       }
- ... (12 more removed lines; see GitHub link above)
+       }(FF);
+       if ("string" !== typeof pF.path) {
+         var HF = FF.webkitRelativePath;
+         Object.defineProperty(pF, "path", {
+           value: "string" === typeof jF ? jF : "string" === typeof HF && HF.length > 0 ? HF : FF.name,
+           writable: !1,
+           configurable: !1,
+           enumerable: !0
+         })
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L795` → after: `L270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/126.js#L270) · [Before (L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/126.js#L795)

```diff
-     const PC = new aC;
+     var gF = [".DS_Store", "Thumbs.db"];
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L798` → after: `L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/126.js#L273) · [Before (L798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/126.js#L798)

```diff
-       PC.mark(CC)
+       return "object" === typeof FF && null !== FF
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L820-L824` → after: `L276-L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L276-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/126.js#L276-L279) · [Before (L820-L824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/126.js#L820-L824)

```diff
-     function hC() {
-       const CC = vC.currentUrl.getSearchParam(vC.MATCH_REPLAY_PARAM);
-       return null === CC ? null : (vC.currentUrl.removeSearchParam(vC.MATCH_REPLAY_PARAM), function(CC) {
-         return "string" === typeof CC && AC.test(CC)
-       }(CC) ? CC : null)
+     function lF(FF) {
+       return JF(FF.target.files).map((function(FF) {
+         return qF(FF)
+       }))
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L827-L828` → after: `L282-L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L282-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/126.js#L282-L316) · [Before (L827-L828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/126.js#L827-L828)

```diff
-     function kC() {
-       return vC.currentUrl.getSearchParam(vC.MATCH_REPLAY_PARAM)
+     function sF(FF) {
+       return WF(this, void 0, void 0, (function() {
+         return tF(this, (function(jF) {
+           switch (jF.label) {
+             case 0:
+               return [4, Promise.all(FF.map((function(FF) {
+                 return FF.getFile()
+               })))];
+             case 1:
+               return [2, jF.sent().map((function(FF) {
+                 return qF(FF)
+               }))]
+           }
+         }))
+       }))
+     }
+ ... (19 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L832-L835` → after: `L320-L322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L320-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/126.js#L320-L322) · [Before (L832-L835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/126.js#L832-L835)

```diff
-       let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kC();
-       if (null === DC) return CC;
-       const lC = new URL(CC, window.location.origin);
-       return lC.searchParams.set(vC.MATCH_REPLAY_PARAM, DC), lC.pathname + lC.search + lC.hash
+       return FF.filter((function(FF) {
+         return -1 === gF.indexOf(FF.name)
+       }))
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L837-L852` → after: `L324-L329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L324-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/126.js#L324-L329) · [Before (L837-L852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/126.js#L837-L852)

```diff
-     async function rC(CC) {
-       (0, cC.k)(cC.d.matchDownloading);
-       try {
-         return {
-           bytes: await LC.e.getMatchReplay(await bC.userContextManager.getCurrentUserContext(), CC),
-           source: {
-             fileName: CC.slice(CC.lastIndexOf("/") + 1)
-           }
-         }
-       } catch (lC) {
-         const CC = lC instanceof KC.e && 435 === lC.httpCode && ("object" === typeof(DC = lC.responseBody) && null !== DC && DC.reason === oC.reason) ? cC.d.matchNotKept : cC.d.matchDownloadFailed;
-         throw new Error(CC.text, {
-           cause: lC
-         })
-       } finally {
-         (0, cC.h)(cC.d.matchDownloading)
+ 
+     function JF(FF) {
+       if (null === FF) return [];
+       for (var jF = [], pF = 0; pF < FF.length; pF++) {
+         var HF = FF[pF];
+         jF.push(HF)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L854` → after: `L331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/126.js#L331) · [Before (L854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/126.js#L854)

```diff
-       var DC
+       return jF
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L974` → after: `L335-L337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L335-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/126.js#L335-L337) · [Before (L974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/126.js#L974)

```diff
-       return CC instanceof Error && KC.has(CC.message) ? CC.message : void 0
+       if ("function" !== typeof FF.webkitGetAsEntry) return hF(FF);
+       var jF = FF.webkitGetAsEntry();
+       return jF && jF.isDirectory ? OF(jF) : hF(FF)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L978` → after: `L341-L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L341-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/126.js#L341-L343) · [Before (L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/126.js#L978)

```diff
-       oC.h.zb("hideBottomMessage", CC.text)
+       return FF.reduce((function(FF, jF) {
+         return zF(zF([], KF(FF), !1), KF(Array.isArray(jF) ? DF(jF) : [jF]), !1)
+       }), [])
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L982-L988` → after: `L347-L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L347-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/126.js#L347-L350) · [Before (L982-L988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/126.js#L982-L988)

```diff
-       var DC;
-       const lC = null !== (DC = CC.timeoutMs) && void 0 !== DC ? DC : "Error" === CC.type ? aC : PC;
-       oC.h.zb("showBottomMessage", {
-         message: CC.text,
-         timeoutLength: lC,
-         type: CC.type
-       })
+       var jF = FF.getAsFile();
+       if (!jF) return Promise.reject("".concat(FF, " is not a File"));
+       var pF = qF(jF);
+       return Promise.resolve(pF)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L999` → after: `L354-L358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L354-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/126.js#L354-L358) · [Before (L999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/126.js#L999)

```diff
-       oC = CC
+       return WF(this, void 0, void 0, (function() {
+         return tF(this, (function(jF) {
+           return [2, FF.isDirectory ? OF(FF) : YF(FF)]
+         }))
+       }))
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L1002-L1003` → after: `L361-L394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L361-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/126.js#L361-L394) · [Before (L1002-L1003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/126.js#L1002-L1003)

```diff
-     function PC() {
-       return oC
+     function OF(FF) {
+       var jF = FF.createReader();
+       return new Promise((function(FF, pF) {
+         var HF = [];
+         ! function oF() {
+           var vF = this;
+           jF.readEntries((function(jF) {
+             return WF(vF, void 0, void 0, (function() {
+               var vF, WF, KF;
+               return tF(this, (function(tF) {
+                 switch (tF.label) {
+                   case 0:
+                     if (jF.length) return [3, 5];
+                     tF.label = 1;
+                   case 1:
+                     return tF.trys.push([1, 3, , 4]), [4, Promise.all(HF)];
+ ... (18 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L1017-L1018` → after: `L397-L409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L397-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/126.js#L397-L409) · [Before (L1017-L1018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/126.js#L1017-L1018)

```diff
-     function PC(CC, DC) {
-       return `${DC}\n${null!==CC&&void 0!==CC?CC:""}`
+     function YF(FF) {
+       return WF(this, void 0, void 0, (function() {
+         return tF(this, (function(jF) {
+           return [2, new Promise((function(jF, pF) {
+             FF.file((function(pF) {
+               var HF = qF(pF, FF.fullPath);
+               jF(HF)
+             }), (function(FF) {
+               pF(FF)
+             }))
+           }))]
+         }))
+       }))
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L1022` → after: `L414-L420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L414-L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/126.js#L414-L420) · [Before (L1022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/126.js#L1022)

```diff
-       null === CC && aC++, oC = CC
+       return function(FF) {
+         if (Array.isArray(FF)) return xF(FF)
+       }(FF) || function(FF) {
+         if ("undefined" !== typeof Symbol && null != FF[Symbol.iterator] || null != FF["@@iterator"]) return Array.from(FF)
+       }(FF) || LF(FF) || function() {
+         throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
+       }()
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L1025` → after: `L423-L430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L423-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/126.js#L423-L430) · [Before (L1025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/126.js#L1025)

```diff
-     function KC() {
+     function mF(FF, jF) {
+       var pF = Object.keys(FF);
+       if (Object.getOwnPropertySymbols) {
+         var HF = Object.getOwnPropertySymbols(FF);
+         jF && (HF = HF.filter((function(jF) {
+           return Object.getOwnPropertyDescriptor(FF, jF).enumerable
+         }))), pF.push.apply(pF, HF)
+       }
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L1030-L1031` → after: `L435-L443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L435-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/126.js#L435-L443) · [Before (L1030-L1031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/126.js#L1030-L1031)

```diff
-       const DC = oC;
-       return oC = null, null !== DC && DC.key === CC ? DC.settled : null
+       for (var jF = 1; jF < arguments.length; jF++) {
+         var pF = null != arguments[jF] ? arguments[jF] : {};
+         jF % 2 ? mF(Object(pF), !0).forEach((function(jF) {
+           MF(FF, jF, pF[jF])
+         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(FF, Object.getOwnPropertyDescriptors(pF)) : mF(Object(pF)).forEach((function(jF) {
+           Object.defineProperty(FF, jF, Object.getOwnPropertyDescriptor(pF, jF))
+         }))
+       }
+       return FF
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L1034-L1041` → after: `L446-L452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L446-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/126.js#L446-L452) · [Before (L1034-L1041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/126.js#L1034-L1041)

```diff
-     function vC(CC, DC, lC, oC) {
-       let aC = !1;
-       const PC = () => {
-         null !== DC && !aC && oC() && (aC = !0, DC())
-       };
-       null !== DC && setTimeout(PC, 0), CC.then((CC => {
-         PC(), lC(CC)
-       }))
+     function MF(FF, jF, pF) {
+       return jF in FF ? Object.defineProperty(FF, jF, {
+         value: pF,
+         enumerable: !0,
+         configurable: !0,
+         writable: !0
+       }) : FF[jF] = pF, FF
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L1060-L1061` → after: `L455-L478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L455-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/126.js#L455-L478) · [Before (L1060-L1061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/126.js#L1060-L1061)

```diff
-     function cC() {
-       return Promise.all([lC.e(92), lC.e(106), lC.e(247), lC.e(246), lC.e(157), lC.e(154), lC.e(254), lC.e(72)]).then((() => lC(43183)))
+     function TF(FF, jF) {
+       return function(FF) {
+         if (Array.isArray(FF)) return FF
+       }(FF) || function(FF, jF) {
+         var pF = null == FF ? null : "undefined" !== typeof Symbol && FF[Symbol.iterator] || FF["@@iterator"];
+         if (null == pF) return;
+         var HF, oF, vF = [],
+           WF = !0,
+           tF = !1;
+         try {
+           for (pF = pF.call(FF); !(WF = (HF = pF.next()).done) && (vF.push(HF.value), !jF || vF.length !== jF); WF = !0);
+         } catch (KF) {
+           tF = !0, oF = KF
+         } finally {
+           try {
+             WF || null == pF.return || pF.return()
+ ... (8 more added lines; see GitHub link above)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L1064-L1065` → after: `L481-L486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L481-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/126.js#L481-L486) · [Before (L1064-L1065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/126.js#L1064-L1065)

```diff
-     function hC() {
-       return Promise.all([lC.e(89), lC.e(92), lC.e(106), lC.e(247), lC.e(246), lC.e(157), lC.e(154), lC.e(226), lC.e(182), lC.e(249), lC.e(104), lC.e(235), lC.e(254), lC.e(77)]).then((() => lC(43210)))
+     function LF(FF, jF) {
+       if (FF) {
+         if ("string" === typeof FF) return xF(FF, jF);
+         var pF = Object.prototype.toString.call(FF).slice(8, -1);
+         return "Object" === pF && FF.constructor && (pF = FF.constructor.name), "Map" === pF || "Set" === pF ? Array.from(FF) : "Arguments" === pF || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(pF) ? xF(FF, jF) : void 0
+       }
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L1068-L1069` → after: `L489-L492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L489-L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/126.js#L489-L492) · [Before (L1068-L1069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/126.js#L1068-L1069)

```diff
-     function kC() {
-       Promise.all([lC.e(86), lC.e(90), lC.e(87), lC.e(88), lC.e(89), lC.e(106), lC.e(103), lC.e(313), lC.e(216), lC.e(287), lC.e(252), lC.e(235), lC.e(56)]).then((() => lC(43341))).catch((() => {}))
+     function xF(FF, jF) {
+       (null == jF || jF > FF.length) && (jF = FF.length);
+       for (var pF = 0, HF = new Array(jF); pF < jF; pF++) HF[pF] = FF[pF];
+       return HF
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L1072-L1082` → after: `L523-L525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L523-L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/126.js#L523-L525) · [Before (L1072-L1082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/126.js#L1072-L1082)

```diff
-     function QC() {
-       return AC.b.cancelDownloadForJoin(), (0, KC.e)(), (0, aC.i)(), (0, LC.g)(), (0, PC.k)(), kC(), cC().then((CC => {
-         let {
-           startJoinLoad: DC
-         } = CC;
-         DC()
-       }), (() => {})), bC ??= hC().then((CC => ((0, vC.g)("phase_chunk"), CC.startWasmPlay(), (0, vC.g)("phase_start"), CC.followPageUiPack((CC => {
-         oC.e.showGamePack(CC)
-       })), CC)), (CC => {
-         throw bC = null, CC
-       })), bC
+     function UF(FF, jF) {
+       var pF = "application/x-moz-file" === FF.type || (0, XF.e)(FF, jF);
+       return [pF, pF ? null : dF(jF)]
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L1085-L1088` → after: `L528-L536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L528-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/126.js#L528-L536) · [Before (L1085-L1088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/126.js#L1085-L1088)

```diff
-     function rC() {
-       return kC(), lC.e(127).then((() => lC(43390))).catch((() => {})), hC().then((() => {
-         (0, vC.g)("phase_chunk")
-       }))
+     function eF(FF, jF, pF) {
+       if (GF(FF.size))
+         if (GF(jF) && GF(pF)) {
+           if (FF.size > pF) return [!1, nF(pF)];
+           if (FF.size < jF) return [!1, BF(jF)]
+         } else {
+           if (GF(jF) && FF.size < jF) return [!1, BF(jF)];
+           if (GF(pF) && FF.size > pF) return [!1, nF(pF)]
+         } return [!0, null]
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L1091-L1094` → after: `L539-L540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L539-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/126.js#L539-L540) · [Before (L1091-L1094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/126.js#L1091-L1094)

```diff
-     function yC() {
-       return hC().then((CC => {
-         CC.startWasmPreviews(), CC.prefetchWasmPreviews()
-       }))
+     function GF(FF) {
+       return void 0 !== FF && null !== FF
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L1110` → after: `L544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/126.js#L544) · [Before (L1110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/126.js#L1110)

```diff
-       return !0 !== CC.NC && !(0, KC.d)(CC.error)
+       return "function" === typeof FF.isPropagationStopped ? FF.isPropagationStopped() : "undefined" !== typeof FF.cancelBubble && FF.cancelBubble
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L1114-L1128` → after: `L548-L550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L548-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/126.js#L548-L550) · [Before (L1114-L1128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/126.js#L1114-L1128)

```diff
-       const DC = CC.asError(),
-         {
-           debugResult: lC
-         } = DC;
-       if (LC.has(lC) || !vC(lC)) return;
-       LC.add(lC), console.log("Failed to join lobby:", DC.message);
-       const KC = "timedOut" === lC.gameServerUnreachable;
-       (0, aC.reportClientError)("matchmake_failed", DC.message, KC ? "CONNECT_TO_GAME_SERVER_TIMEOUT" : oC.k[DC.code]);
-       const {
-         error: bC
-       } = lC;
-       if (bC instanceof PC.n && "default" !== bC.packSource) {
-         const CC = (0, AC.f)("js", "game" === bC.packSource ? "game" : "page", (0, AC.g)(bC));
-         (0, aC.reportClientError)("texture_pack", bC, CC)
-       }
+       return FF.dataTransfer ? Array.prototype.some.call(FF.dataTransfer.types, (function(FF) {
+         return "Files" === FF || "application/x-moz-file" === FF
+       })) : !!FF.target && !!FF.target.files
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L1143` → after: `L554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/126.js#L554) · [Before (L1143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/126.js#L1143)

```diff
-       return AC(CC) === oC.b.gameOrPluginOnPlayerAuthRejected.code
+       FF.preventDefault()
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L1146-L1147` → after: `L557-L564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L557-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/126.js#L557-L564) · [Before (L1146-L1147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/126.js#L1146-L1147)

```diff
-     function AC(CC) {
-       return "object" === typeof CC && null !== CC ? CC.code : void 0
+     function uF() {
+       for (var FF = arguments.length, jF = new Array(FF), pF = 0; pF < FF; pF++) jF[pF] = arguments[pF];
+       return function(FF) {
+         for (var pF = arguments.length, HF = new Array(pF > 1 ? pF - 1 : 0), oF = 1; oF < pF; oF++) HF[oF - 1] = arguments[oF];
+         return jF.some((function(jF) {
+           return !SF(FF) && jF && jF.apply(void 0, [FF].concat(HF)), SF(FF)
+         }))
+       }
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L1151-L1152` → after: `L568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/126.js#L568) · [Before (L1151-L1152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/126.js#L1151-L1152)

```diff
-       var DC;
-       return null !== (DC = Object.keys(aC.b).find((DC => aC.b[DC] === CC))) && void 0 !== DC ? DC : null
+       return "audio/*" === FF || "video/*" === FF || "image/*" === FF || "text/*" === FF || /\w+\/[-+.\w]+/g.test(FF)
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L1156-L1162` → after: `L572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/126.js#L572) · [Before (L1156-L1162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/126.js#L1156-L1162)

```diff
-       return "notWhitelisted" === CC ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
-     }
-     const vC = {
-       private: "customLobby:cantJoinPrivate",
-       notWhitelisted: "customLobby:cantJoinNotWhitelisted",
-       banned: "customLobby:cantJoinBanned",
-       adminLocked: "customLobby:cantJoinAdminLocked"
+       return /^.*\.[\w]+$/.test(FF)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L1164-L1170` → after: `L574-L577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L574-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/126.js#L574-L577) · [Before (L1164-L1170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/126.js#L1164-L1170)

```diff
-   },
-   10321: (CC, DC, lC) => {
-     lC.d(DC, {
-       c: () => vC,
-       d: () => LC
-     });
-     var oC = lC(382);
+     var PF = ["children"],
+       NF = ["open"],
+       Fj = ["refKey", "role", "onKeyDown", "onFocus", "onBlur", "onClick", "onDragEnter", "onDragOver", "onDragLeave", "onDrop"],
+       jj = ["refKey", "onChange", "onClick"];
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L1173-L1177` → after: `L580-L608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L580-L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/126.js#L580-L608) · [Before (L1173-L1177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/126.js#L1173-L1177)

```diff
-       if (!CC.startsWith("{")) return CC;
-       let DC;
-       try {
-         DC = JSON.parse(CC)
-       } catch {
+       return function(FF) {
+         if (Array.isArray(FF)) return vj(FF)
+       }(FF) || function(FF) {
+         if ("undefined" !== typeof Symbol && null != FF[Symbol.iterator] || null != FF["@@iterator"]) return Array.from(FF)
+       }(FF) || oj(FF) || function() {
+         throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
+       }()
+     }
+ 
+     function Hj(FF, jF) {
+       return function(FF) {
+         if (Array.isArray(FF)) return FF
+       }(FF) || function(FF, jF) {
+         var pF = null == FF ? null : "undefined" !== typeof Symbol && FF[Symbol.iterator] || FF["@@iterator"];
+         if (null == pF) return;
+         var HF, oF, vF = [],
+ ... (13 more added lines; see GitHub link above)
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L1191-L1192` → after: `L623-L626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L623-L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/126.js#L623-L626) · [Before (L1191-L1192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/126.js#L1191-L1192)

```diff
-     function KC(CC) {
-       return (0, PC.A)(AC.e.get().getCurrentLanguageCode(), CC.translationKey, CC.params)
+     function vj(FF, jF) {
+       (null == jF || jF > FF.length) && (jF = FF.length);
+       for (var pF = 0, HF = new Array(jF); pF < jF; pF++) HF[pF] = FF[pF];
+       return HF
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L1195-L1197` → after: `L629-L637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L629-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/126.js#L629-L637) · [Before (L1195-L1197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/126.js#L1195-L1197)

```diff
-     function LC(CC) {
-       const DC = aC(CC);
-       return "string" === typeof DC ? DC : KC(DC)
+     function Wj(FF, jF) {
+       var pF = Object.keys(FF);
+       if (Object.getOwnPropertySymbols) {
+         var HF = Object.getOwnPropertySymbols(FF);
+         jF && (HF = HF.filter((function(jF) {
+           return Object.getOwnPropertyDescriptor(FF, jF).enumerable
+         }))), pF.push.apply(pF, HF)
+       }
+       return pF
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L1201-L1207` → after: `L641-L649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L641-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/126.js#L641-L649) · [Before (L1201-L1207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/126.js#L1201-L1207)

```diff
-       const DC = aC(CC);
-       return "string" === typeof DC ? DC : KC({
-         translationKey: "moderation:kicked",
-         params: {
-           reason: KC(DC)
-         }
-       })
+       for (var jF = 1; jF < arguments.length; jF++) {
+         var pF = null != arguments[jF] ? arguments[jF] : {};
+         jF % 2 ? Wj(Object(pF), !0).forEach((function(jF) {
+           Kj(FF, jF, pF[jF])
+         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(FF, Object.getOwnPropertyDescriptors(pF)) : Wj(Object(pF)).forEach((function(jF) {
+           Object.defineProperty(FF, jF, Object.getOwnPropertyDescriptor(pF, jF))
+         }))
+       }
+       return FF
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L1219-L1220` → after: `L652-L658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L652-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/126.js#L652-L658) · [Before (L1219-L1220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/126.js#L1219-L1220)

```diff
-     function PC(CC) {
-       aC.add(CC)
+     function Kj(FF, jF, pF) {
+       return jF in FF ? Object.defineProperty(FF, jF, {
+         value: pF,
+         enumerable: !0,
+         configurable: !0,
+         writable: !0
+       }) : FF[jF] = pF, FF
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L1222-L1224` → after: `L660-L672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L660-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/126.js#L660-L672) · [Before (L1222-L1224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/126.js#L1222-L1224)

```diff
-     class AC {
-       constructor(CC, DC) {
-         this.joinSignal = CC, this.onWaiting = DC, this.deadline = null, this.waits = 0, aC.has(CC) && (this.deadline = performance.now())
+ 
+     function zj(FF, jF) {
+       if (null == FF) return {};
+       var pF, HF, oF = function(FF, jF) {
+         if (null == FF) return {};
+         var pF, HF, oF = {},
+           vF = Object.keys(FF);
+         for (HF = 0; HF < vF.length; HF++) pF = vF[HF], jF.indexOf(pF) >= 0 || (oF[pF] = FF[pF]);
+         return oF
+       }(FF, jF);
+       if (Object.getOwnPropertySymbols) {
+         var vF = Object.getOwnPropertySymbols(FF);
+         for (HF = 0; HF < vF.length; HF++) pF = vF[HF], jF.indexOf(pF) >= 0 || Object.prototype.propertyIsEnumerable.call(FF, pF) && (oF[pF] = FF[pF])
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L1226-L1245` → after: `L674-L966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L674-L966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/126.js#L674-L966) · [Before (L1226-L1245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/126.js#L1226-L1245)

```diff
-       async waitToAskAgain(CC) {
-         if (this.joinSignal.aborted) return "left";
-         const DC = function(CC, DC) {
-             let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
-             const oC = Math.min(Math.max(CC * 2 ** DC, 2e3), 15e3);
-             return Math.round(oC * (.75 + .5 * lC()))
-           }(CC, this.waits),
-           lC = performance.now();
-         return this.deadline ??= lC + 18e4, lC + DC > this.deadline ? "over" : (this.waits++, this.onWaiting(!0), await
-           function(CC, DC) {
-             if (DC.aborted) return Promise.resolve(!1);
-             return new Promise((lC => {
-               const oC = () => {
-                   clearTimeout(aC), lC(!1)
-                 },
-                 aC = setTimeout((() => {
- ... (4 more removed lines; see GitHub link above)
+       return oF
+     }
+     var Cj = (0, HF.forwardRef)((function(FF, jF) {
+       var pF = FF.children,
+         oF = ij(zj(FF, PF)),
+         vF = oF.open,
+         WF = zj(oF, NF);
+       return (0, HF.useImperativeHandle)(jF, (function() {
+         return {
+           open: vF
+         }
+       }), [vF]), HF.createElement(HF.Fragment, null, pF(tj(tj({}, WF), {}, {
+         open: vF
+       })))
+     }));
+     Cj.displayName = "Dropzone";
+ ... (277 more added lines; see GitHub link above)
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L1248-L1272` → after: `L976-L1042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L976-L1042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/126.js#L976-L1042) · [Before (L1248-L1272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/126.js#L1248-L1272)

```diff
-           }(DC, this.joinSignal) ? "again" : "left")
-       }
-       placed() {
-         this.waits > 0 && this.onWaiting(!1)
-       }
-     }
-     async function KC(CC, DC, lC) {
-       let aC = CC;
-       for (;;) {
-         if (!aC.result.isError()) return lC.placed(), aC;
-         const CC = aC.result.asError(),
-           {
-             retryAfterMs: PC,
-             ...AC
-           } = CC.debugResult;
-         if (void 0 === PC) return aC;
- ... (9 more removed lines; see GitHub link above)
+           } else EF.current && (BF({
+             type: "openDialog"
+           }), fF(), EF.current.value = null, EF.current.click())
+         }), [BF, fF, aF, JF, Rj, ij, xF, KF]),
+         bj = (0, HF.useCallback)((function(FF) {
+           VF.current && VF.current.isEqualNode(FF.target) && (" " !== FF.key && "Enter" !== FF.key && 32 !== FF.keyCode && 13 !== FF.keyCode || (FF.preventDefault(), hj()))
+         }), [VF, hj]),
+         Oj = (0, HF.useCallback)((function() {
+           BF({
+             type: "focus"
+           })
+         }), []),
+         Yj = (0, HF.useCallback)((function() {
+           BF({
+             type: "blur"
+           })
+ ... (51 more added lines; see GitHub link above)
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L1274-L1275` → after: `L1044-L1111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR1044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L1044-L1111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/126.js#L1044-L1111) · [Before (L1274-L1275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/126.js#L1274-L1275)

```diff
-         }
-         aC = await DC()
+         }), [VF, bj, Oj, Yj, Xj, Zj, yj, Jj, Dj, bF, OF, oF]),
+         Lj = (0, HF.useCallback)((function(FF) {
+           FF.stopPropagation()
+         }), []),
+         xj = (0, HF.useMemo)((function() {
+           return function() {
+             var FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
+               jF = FF.refKey,
+               pF = void 0 === jF ? "ref" : jF,
+               HF = FF.onChange,
+               oF = FF.onClick,
+               vF = zj(FF, jj);
+             return tj(tj({}, Kj({
+               accept: LF,
+               multiple: KF,
+               type: "file",
+ ... (52 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/127.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/127.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596)

#### 1. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L4-L6` → after: `L4-L446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L4-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/127.js#L4-L446) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/127.js#L4-L6)

```diff
-   6143: (CC, DC, lC) => {
-     lC.d(DC, {
-       b: () => aC
+   6284: (FF, jF, pF) => {
+     function HF(FF) {
+       return HF = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(FF) {
+         return typeof FF
+       } : function(FF) {
+         return FF && "function" == typeof Symbol && FF.constructor === Symbol && FF !== Symbol.prototype ? "symbol" : typeof FF
+       }, HF(FF)
+     }
+     Object.defineProperty(jF, "__esModule", {
+       value: !0
+     }), jF.default = void 0;
+     var oF = qF(pF(1233)),
+       vF = function(FF, jF) {
+         if (!jF && FF && FF.__esModule) return FF;
+         if (null === FF || "object" !== HF(FF) && "function" !== typeof FF) return {
+           default: FF
+ ... (427 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8-L18` → after: `L448-L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L448-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/127.js#L448-L449) · [Before (L8-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/127.js#L8-L18)

```diff
-     var oC = lC(1321);
-     async function aC(CC) {
-       const DC = await fetch(`${oC.clientSideServerUrls.s3Url}/${CC}`, {
-         headers: {
-           Accept: "application/json"
-         }
-       });
-       if (404 === DC.status || 403 === DC.status) return null;
-       if (!DC.ok) throw new Error(`Failed to download the texture pack (${DC.status})`);
-       return await DC.json()
-     }
+     var bF = hF;
+     jF.default = bF
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L20` → after: `L451-L518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L451-L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/127.js#L451-L518) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/127.js#L20)

```diff
-   43390: (CC, DC, lC) => {
+   6277: (FF, jF, pF) => {
+     var HF;
+     jF.b = void 0;
+     var oF = ((HF = pF(6284)) && HF.__esModule ? HF : {
+       default: HF
+     }).default;
+     jF.b = oF
+   },
+   6295: (FF, jF) => {
+     Object.defineProperty(jF, "__esModule", {
+       value: !0
+     }), jF.capitalize = function(FF) {
+       return FF.charAt(0).toUpperCase() + FF.substr(1)
+     }, jF.clamp = function(FF, jF, pF) {
+       return Math.min(Math.max(FF, jF), pF)
+     }
+ ... (52 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L22` → after: `L520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/127.js#L520) · [Before (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/127.js#L22)

```diff
-       gamePackSource: () => PC
+       default: () => YF
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L24-L27` → after: `L522-L701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L522-L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/127.js#L522-L701) · [Before (L24-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/127.js#L24-L27)

```diff
-     var oC = lC(6143),
-       aC = lC(1750);
- 
-     function PC(CC) {
+     var HF = function() {
+         if ("undefined" !== typeof Map) return Map;
+ 
+         function FF(FF, jF) {
+           var pF = -1;
+           return FF.some((function(FF, HF) {
+             return FF[0] === jF && (pF = HF, !0)
+           })), pF
+         }
+         return function() {
+           function jF() {
+             this.__entries__ = []
+           }
+           return Object.defineProperty(jF.prototype, "size", {
+             get: function() {
+               return this.__entries__.length
+ ... (164 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L29-L32` → after: `L703-L799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L703-L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/127.js#L703-L799) · [Before (L29-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/127.js#L29-L32)

```diff
-         packKey: async DC => (await aC.e.getGame(CC, DC, !0)).customTexturePackKey,
-         fetchPack: oC.b
-       }
-     }
+         x: FF,
+         y: jF,
+         width: pF,
+         height: HF
+       }
+     }
+     var RF = function() {
+         function FF(FF) {
+           this.broadcastWidth = 0, this.broadcastHeight = 0, this.contentRect_ = JF(0, 0, 0, 0), this.target = FF
+         }
+         return FF.prototype.isActive = function() {
+           var FF = yF(this.target);
+           return this.contentRect_ = FF, FF.width !== this.broadcastWidth || FF.height !== this.broadcastHeight
+         }, FF.prototype.broadcastRect = function() {
+           var FF = this.contentRect_;
+           return this.broadcastWidth = FF.width, this.broadcastHeight = FF.height, FF
+ ... (81 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/128.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/128.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc)

#### 1. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/128.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/128.js#L2)

```diff
- export const ids = [127, 128];
+ export const ids = [128, 133];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L4` → after: `L4-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L4-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/128.js#L4-L54) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/128.js#L4)

```diff
-   6143: (CC, DC, lC) => {
+   6249: (FF, jF, pF) => {
+     var HF = pF(6254);
+ 
+     function oF() {}
+ 
+     function vF() {}
+     vF.resetWarningCache = oF, FF.exports = function() {
+       function FF(FF, jF, pF, oF, vF, WF) {
+         if (WF !== HF) {
+           var tF = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
+           throw tF.name = "Invariant Violation", tF
+         }
+       }
+ 
+       function jF() {
+         return FF
+ ... (35 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L6` → after: `L56-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L56-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/128.js#L56-L57) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/128.js#L6)

```diff
-       b: () => aC
+       d: () => CF,
+       h: () => zF
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L8-L12` → after: `L59-L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L59-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/128.js#L59-L213) · [Before (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/128.js#L8-L12)

```diff
-     var oC = lC(1321);
-     async function aC(CC) {
-       const DC = await fetch(`${oC.clientSideServerUrls.s3Url}/${CC}`, {
-         headers: {
-           Accept: "application/json"
+     var HF = pF(51),
+       oF = pF(1665),
+       vF = pF(1314),
+       WF = pF(84),
+       tF = pF(4651),
+       KF = pF(1429);
+ 
+     function zF() {
+       return !(0, WF.isMobile)()
+     }
+ 
+     function CF(FF) {
+       let {
+         disabled: jF,
+         openFolderPicker: pF,
+         onFiles: WF
+ ... (139 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L15-L22` → after: `L658-L699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L658-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/128.js#L658-L699) · [Before (L15-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/128.js#L15-L22)

```diff
-       if (404 === DC.status || 403 === DC.status) return null;
-       if (!DC.ok) throw new Error(`Failed to download the texture pack (${DC.status})`);
-       return await DC.json()
-     }
-   },
-   43390: (CC, DC, lC) => {
-     lC.r(DC), lC.d(DC, {
-       gamePackSource: () => PC
+       const {
+         pending: WF
+       } = FF;
+       if (null === FF.brokenError || WF && !WF.error || vF.push({
+           tone: "warning",
+           text: oF("shaderPackListing:ownerBroken"),
+           detail: FF.brokenError
+         }), null !== WF && void 0 !== WF && WF.error) vF.push({
+         tone: "warning",
+         text: oF(jF ? "shaderPackListing:ownerUpdateFailed" : "shaderPackListing:ownerFirstFailed"),
+         detail: (0, HF.m)(WF.error) ? null : WF.error
+       });
+       else if (WF) {
+         const FF = null === WF.renderNotBefore ? 0 : WF.renderNotBefore - pF,
+           HF = String(Math.ceil(FF / 6e4)),
+           tF = oF(jF ? FF > 0 ? "shaderPackListing:ownerUpdateWaiting" : "shaderPackListing:ownerUpdateSoon" : FF > 0 ? "shaderPackListing:ownerFirstWaiting" : "shaderPackListing:ownerFirstSoon", {
+ ... (26 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L24-L40` → after: `L701-L731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L701-L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/128.js#L701-L731) · [Before (L24-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/128.js#L24-L40)

```diff
-     var oC = lC(6143),
-       aC = lC(1750);
- 
-     function PC(CC) {
-       return {
-         packKey: async DC => (await aC.e.getGame(CC, DC, !0)).customTexturePackKey,
-         fetchPack: oC.b
-       }
-     }
-   },
-   55440: (CC, DC, lC) => {
-     lC.r(DC), lC.d(DC, {
-       fetchGuestContext: () => hC,
-       guestJoinTarget: () => RC,
-       guestJoinWithPack: () => QC,
-       guestPackForGame: () => kC,
- ... (1 more removed lines; see GitHub link above)
+     var HF = pF(51),
+       oF = pF(29);
+ 
+     function vF(FF, jF) {
+       var pF;
+       const [vF, WF] = (0, HF.useState)(null !== (pF = oF.j.getItem(FF)) && void 0 !== pF ? pF : jF);
+       return [vF, jF => {
+         oF.j.setItem(FF, jF), WF(jF)
+       }]
+     }
+   },
+   7917: (FF, jF, pF) => {
+     pF.d(jF, {
+       B: () => tF,
+       F: () => WF,
+       I: () => HF,
+ ... (15 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L42-L82` → after: `L733-L774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L733-L774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/128.js#L733-L774) · [Before (L42-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/128.js#L42-L82)

```diff
-     var oC = lC(1321),
-       aC = lC(1750),
-       PC = lC(125),
-       AC = lC(38617),
-       KC = lC(1237),
-       LC = lC(38257),
-       vC = lC(43390),
-       bC = lC(43220);
- 
-     function cC() {
-       if (PC.featureFlags.useTurnstile) throw new LC.TurnstilePageError
-     }
- 
-     function hC() {
-       return (0, KC.fetchAnonymousUserContext)(!0).catch((CC => (console.warn("the guest context didn't load", CC), null)))
-     }
- ... (25 more removed lines; see GitHub link above)
+     const HF = ["forest", "desert", "water", "night", "cave"];
+     const oF = {
+         full: {
+           width: 3840,
+           height: 2160
+         },
+         large: {
+           width: 1920,
+           height: 1080
+         },
+         thumb: {
+           width: 640,
+           height: 360
+         }
+       },
+       vF = ["popular", "updated", "newest"],
+ ... (26 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L84-L108` → after: `L776-L788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L776-L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/128.js#L776-L788) · [Before (L84-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/128.js#L84-L108)

```diff
-       await (null === (CC = rC) || void 0 === CC ? void 0 : CC.invalidateTrafficCode())
-     }
-     async function RC(CC, DC, lC) {
-       let PC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
-       cC();
-       const LC = null !== PC && void 0 !== PC ? PC : await (0, KC.fetchAnonymousUserContext)(!0);
-       if (rC = LC, LC.isLoggedIn()) throw new Error("the shell's page joins as a guest only");
-       const vC = await aC.e.matchmakePlayer(LC, DC, CC, (0, AC.d)()),
-         hC = performance.now();
-       if (!("gameServerHost" in vC)) throw new Error(`matchmaking refused: ${vC.failReason}`);
-       const kC = oC.clientSideServerUrls.getServerWebSocketUrlFromServerUrl(vC.gameServerHost);
-       if (kC.isError()) throw new Error(`no socket URL for ${vC.gameServerHost}: ${kC.asError().message}`);
-       const QC = {
-         endpoint: kC.getValue(),
-         gameNameWithVariation: vC.gameNameWithVariation,
-         lobbyName: vC.lobbyName
- ... (9 more removed lines; see GitHub link above)
+       return FF === yF || null !== (jF = null === FF || void 0 === FF ? void 0 : FF.startsWith(JF)) && void 0 !== jF && jF
+     }
+ 
+     function DF(FF, jF) {
+       return `shaderPacks/${FF}/${jF}.json`
+     }
+ 
+     function hF(FF, jF, pF, HF) {
+       return null === jF.renderId ? bF(FF, jF.baselineVersion, pF, HF) : `${FF}/${function(FF,jF,pF,HF){return`shaderPacks/${FF}/${jF}/${pF}-${HF}.webp`}(jF.packId,jF.renderId,pF,HF)}`
+     }
+ 
+     function bF(FF, jF, pF, HF) {
+       return `${FF}/${function(FF,jF,pF){return`shaderPacks/baseline/${FF}/${jF}-${pF}.webp`}(jF,pF,HF)}`
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/129.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/129.js` (60 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/129.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/129.js#L2)

```diff
- export const ids = [129];
+ export const ids = [129, 191];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L4-L9` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/129.js#L4-L6) · [Before (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/129.js#L4-L9)

```diff
-   6157: (CC, DC, lC) => {
-     lC.d(DC, {
-       c: () => QC,
-       d: () => EC,
-       f: () => rC,
-       g: () => RC
+   10473: (FF, jF, pF) => {
+     pF.r(jF), pF.d(jF, {
+       default: () => Aj
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L11-L21` → after: `L8-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L8-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/129.js#L8-L56) · [Before (L11-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/129.js#L11-L21)

```diff
-     var oC = lC(81),
-       aC = lC(6160),
-       PC = lC(5380),
-       AC = lC(1621),
-       KC = lC(4426),
-       LC = lC(1214),
-       vC = lC.n(LC),
-       bC = lC(1607),
-       cC = lC(2004),
-       hC = lC(6174),
-       kC = lC(1431);
+     var HF = pF(1742),
+       oF = pF(20),
+       vF = pF(5846),
+       WF = pF(51),
+       tF = pF(1659);
+     var KF = pF(2223),
+       zF = pF(1730),
+       CF = pF(1571),
+       qF = pF(1314),
+       gF = pF(10475),
+       iF = pF(10477),
+       lF = pF(5744),
+       sF = pF(147),
+       ZF = pF(1252),
+       yF = pF(23),
+       JF = pF(1380),
+ ... (33 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L25-L31` → after: `L60-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L60-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/129.js#L60-L61) · [Before (L25-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/129.js#L25-L31)

```diff
-         label: DC,
-         onClick: lC,
-         checked: oC,
-         circleInfoText: aC,
-         className: KC,
-         disabled: LC,
-         note: bC
+         onApply: jF,
+         onSkip: pF
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L33-L38` → after: `L63-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L63-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/129.js#L63-L77) · [Before (L33-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/129.js#L33-L38)

```diff
-       return (0, kC.jsxs)("div", {
-         "aria-disabled": LC || void 0,
-         "data-pad-focusable": !0,
-         className: vC()("SettingBox CheckboxContainer", {
-           [KC]: KC,
-           SettingBoxDisabled: LC
+       const {
+         t: HF
+       } = (0, qF.C)();
+       return cF(), (0, wF.jsx)(BF.f, {
+         icon: "download",
+         title: "customTexturePack:downloadTitle",
+         subtitle: (0, wF.jsxs)("div", {
+           className: "CustomTexturePackDownloaderSubtitleText",
+           children: [HF("customTexturePack:downloadPrompt"), (0, wF.jsx)("div", {
+             className: "CustomTexturePackDownloaderWarningText",
+             children: HF("customTexturePack:authorWarning")
+           }), (0, wF.jsx)("div", {
+             className: "CustomTexturePackDownloaderSecondaryText",
+             children: HF("customTexturePack:existingPackSaved")
+           })]
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L40-L41` → after: `L79-L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L79-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/129.js#L79-L81) · [Before (L40-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/129.js#L40-L41)

```diff
-         onClick: () => {
-           LC || lC(!oC)
+         confirm: {
+           text: "general:apply",
+           onClick: jF
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L43-L66` → after: `L83-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L83-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/129.js#L83-L86) · [Before (L43-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/129.js#L43-L66)

```diff
-         children: [(0, kC.jsxs)("div", {
-           className: "CheckboxInputAndText",
-           children: [(0, kC.jsx)("label", {
-             className: "CheckboxClickableLabel",
-             children: (0, kC.jsx)(PC.c, {
-               className: "SettingsCheckbox",
-               checked: oC,
-               disabled: LC,
-               onChange: () => {}
-             })
-           }), (0, kC.jsxs)("div", {
-             className: "CheckboxText",
-             children: [DC, aC && (0, kC.jsx)("span", {
-               onClick: CC => CC.stopPropagation(),
-               children: (0, kC.jsx)(AC.d, {
-                 className: "SettingsTextInputCircleInfo",
- ... (8 more removed lines; see GitHub link above)
+         cancel: {
+           text: "customTexturePack:skip",
+           onClick: pF
+         }
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L72-L87` → after: `L92-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L92-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/129.js#L92-L93) · [Before (L72-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/129.js#L72-L87)

```diff
-         name: DC,
-         onChange: lC,
-         min: aC,
-         max: PC,
-         step: KC,
-         initValue: LC,
-         circleInfoText: bC,
-         format: cC,
-         className: hC,
-         padStep: QC,
-         disabled: rC = !1,
-         selectableMax: yC,
-         cappedNote: iC,
-         note: RC,
-         onChangeComplete: EC,
-         labelAction: xC
+         onRetry: jF,
+         onSkip: pF
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L89-L137` → after: `L95-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L95-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/129.js#L95-L106) · [Before (L89-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/129.js#L89-L137)

```diff
-       const [nC, wC] = (0, oC.useState)(LC), uC = (0, oC.useRef)(LC);
-       (0, oC.useEffect)((() => {
-         uC.current = LC, wC(LC)
-       }), [LC]);
-       const jC = void 0 !== yC && yC < PC,
-         SC = jC ? {
-           "--slider-selectable": (yC - aC) / (PC - aC)
-         } : void 0,
-         BC = jC && iC ? iC : RC,
-         sC = (0, kC.jsxs)("div", {
-           className: "SliderText",
-           children: [`${DC}: ${cC?cC(nC):nC}`, bC && (0, kC.jsx)(AC.d, {
-             className: "SettingsTextInputCircleInfo",
-             hoverInfo: bC
-           })]
-         });
- ... (33 more removed lines; see GitHub link above)
+       return cF(), (0, wF.jsx)(BF.f, {
+         icon: "face-worried",
+         title: "customTexturePack:errorTitle",
+         subtitle: "customTexturePack:checkFailed",
+         confirm: {
+           text: "general:tryAgain",
+           onClick: jF
+         },
+         cancel: {
+           text: "customTexturePack:skip",
+           onClick: pF
+         }
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L140` → after: `L109-L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L109-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/129.js#L109-L124) · [Before (L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/129.js#L140)

```diff
-     const yC = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]);
+     async function kF(FF, jF) {
+       let pF = !1;
+       const HF = CF.NotificationProvider.showCustomPopup({
+           body: jF => FF((() => {
+             pF = !0, jF()
+           }), jF),
+           disableExitButton: !0,
+           disablePressBackgroundToClose: !0
+         }),
+         oF = () => {
+           HF.tearDownNotification()
+         };
+       return null === jF || void 0 === jF || jF.addEventListener("abort", oF, {
+         once: !0
+       }), await HF.getResult(), null === jF || void 0 === jF || jF.removeEventListener("abort", oF), pF && !(null !== jF && void 0 !== jF && jF.aborted)
+     }
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L143-L144` → after: `L127-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L127-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/129.js#L127-L167) · [Before (L143-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/129.js#L143-L144)

```diff
-       var DC;
-       return (null !== (DC = String(CC).split(".")[1]) && void 0 !== DC ? DC : "").length
+       return kF(((FF, jF) => (0, wF.jsx)(rF, {
+         onRetry: FF,
+         onSkip: jF
+       })), FF)
+     }
+ 
+     function NF() {
+       return kF(((FF, jF) => (0, wF.jsx)(uF, {
+         onApply: FF,
+         onSkip: jF
+       })))
+     }
+     NF.failed = (FF, jF) => (0, eF.g)(jF) ? Promise.resolve(!1) : PF();
+     let Fj = {
+       wanted: !1
+     };
+ ... (25 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L149-L164` → after: `L172-L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L172-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/129.js#L172-L175) · [Before (L149-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/129.js#L149-L164)

```diff
-         value: DC,
-         min: lC,
-         max: PC,
-         step: AC,
-         onChange: KC,
-         orientation: LC,
-         reverse: vC,
-         setIsChanging: bC,
-         tooltip: cC,
-         labels: QC,
-         handleLabel: rC,
-         format: XC,
-         onChangeStart: RC,
-         onChangeComplete: EC,
-         padStep: xC,
-         disabled: nC = !1
+         schematicId: jF,
+         texturePackKey: pF,
+         fetched: HF,
+         onClose: oF
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L166-L181` → after: `L177-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L177-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/129.js#L177-L196) · [Before (L166-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/129.js#L166-L181)

```diff
-       const wC = (0, oC.useRef)(null),
-         uC = (0, oC.useRef)(null);
-       (0, oC.useLayoutEffect)((() => {
-         var CC, DC, lC;
-         const oC = null !== (CC = null === (DC = wC.current) || void 0 === DC ? void 0 : DC.querySelector(".rangeslider")) && void 0 !== CC ? CC : null;
-         null === oC || void 0 === oC || oC.setAttribute("data-pad-slider", ""), null === oC || void 0 === oC || oC.setAttribute("data-pad-focusable", ""), null === oC || void 0 === oC || null === (lC = oC.querySelector(".rangeslider__handle")) || void 0 === lC || lC.setAttribute( … [truncated]
-       }), []), (0, oC.useLayoutEffect)((() => {
-         var CC, DC;
-         nC ? null === (CC = uC.current) || void 0 === CC || CC.setAttribute("aria-disabled", "true") : null === (DC = uC.current) || void 0 === DC || DC.removeAttribute("aria-disabled")
-       }), [nC]);
-       const jC = Math.max(iC(AC), iC(lC)),
-         SC = CC => {
-           if (CC >= PC) return PC;
-           if (CC <= lC) return lC;
-           const DC = Number((Math.round((CC - lC) / AC) * AC + lC).toFixed(jC));
-           return Math.min(PC, Math.max(lC, DC))
+       const [vF, tF] = (0, WF.useState)("prompt"), [KF, zF] = (0, WF.useState)(null), CF = (0, Hj.b)();
+ 
+       function qF() {
+         oF()
+       }
+       return "prompt" === vF ? (0, wF.jsx)(uF, {
+         onApply: async function() {
+           tF("downloading");
+           try {
+             const FF = null !== HF && void 0 !== HF ? HF : await Kj(jF, pF);
+             if (!CF.current) return;
+             if (!FF) return void oF();
+             if ((0, EF.i)(FF.pack)) return void tF("refused");
+             const vF = nF.d.toJson(),
+               WF = nF.d.isUsingTemporaryTexturePack() ? "customGame" : "player";
+             if (nF.d.setFromJson(FF.pack, "customGame"), await nF.d.saveTemporaryTexturePack(FF.key), CF.current) return void(0, RF.reloadBloxd)();
+ ... (4 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L183-L192` → after: `L198-L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L198-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/129.js#L198-L220) · [Before (L183-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/129.js#L183-L192)

```diff
-         BC = (0, oC.useRef)(EC);
-       BC.current = EC, (0, oC.useEffect)((() => {
-         const CC = wC.current;
-         if (!CC) return;
-         const DC = CC => {
-           var DC;
-           yC.has(CC.key) && (null === (DC = BC.current) || void 0 === DC || DC.call(BC))
-         };
-         return CC.addEventListener("keyup", DC), () => {
-           CC.removeEventListener("keyup", DC)
+         onSkip: qF
+       }) : "downloading" === vF ? (0, wF.jsx)(BF.f, {
+         icon: "download",
+         title: "customTexturePack:downloading",
+         subtitle: (0, wF.jsx)("div", {
+           className: "CustomTexturePackDownloaderLogoLoaderContainer",
+           children: (0, wF.jsx)(AF.b, {
+             showFace: !0
+           })
+         })
+       }) : "error" === vF ? (0, wF.jsx)(BF.f, {
+         icon: "face-worried",
+         title: "customTexturePack:errorTitle",
+         subtitle: KF,
+         confirm: {
+           text: "customTexturePack:refreshPage",
+ ... (7 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L194-L216` → after: `L222-L228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L222-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/129.js#L222-L228) · [Before (L194-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/129.js#L194-L216)

```diff
-       }), []);
-       const sC = (0, oC.useRef)(null),
-         ZC = (0, oC.useRef)((() => {}));
-       ZC.current = () => {
-         null === bC || void 0 === bC || bC(!1), null === EC || void 0 === EC || EC()
-       }, (0, oC.useLayoutEffect)((() => {
-         const CC = sC.current,
-           DC = wC.current;
-         let lC = !1;
-         const oC = () => {
-             CC.state.active && CC.handleEnd()
-           },
-           aC = CC => {
-             lC = Array.from(CC.touches).some((CC => CC.target instanceof Node && DC.contains(CC.target))), "touchcancel" !== CC.type || lC || oC()
-           },
-           PC = () => {
- ... (7 more removed lines; see GitHub link above)
+       }) : "refused" === vF ? (0, wF.jsx)(BF.f, {
+         icon: "face-worried",
+         title: "customTexturePack:cantApplyTitle",
+         subtitle: "customTexturePack:gamePackHasExternalUrls",
+         confirm: {
+           text: "general:continue",
+           onClick: qF
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L218-L233` → after: `L230-L256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L230-L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/129.js#L230-L256) · [Before (L218-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/129.js#L218-L233)

```diff
-       }), []);
-       const UC = (0, oC.useRef)(!1);
-       return (0, hC.g)(uC, {
-         adjust: CC => {
-           if (nC) return;
-           const oC = null !== xC && void 0 !== xC ? xC : Math.max(AC, Math.round((PC - lC) / 20 / AC) * AC),
-             aC = SC(DC + CC * oC * (vC ? -1 : 1));
-           aC !== DC && (null === RC || void 0 === RC || RC(), KC(aC), null === EC || void 0 === EC || EC())
-         },
-         setFraction: CC => {
-           if (nC) return;
-           const oC = SC(lC + (vC ? 1 - CC : CC) * (PC - lC));
-           oC !== DC && (UC.current || (UC.current = !0, null === RC || void 0 === RC || RC()), KC(oC))
-         },
-         endDrag: () => {
-           UC.current && (UC.current = !1, null === EC || void 0 === EC || EC())
+       }) : null
+     }
+     async function Cj(FF, jF) {
+       await nF.d.indexedDbValuesAreLoaded();
+       const pF = await ZF.userContextManager.getCurrentUserContext(),
+         HF = (0, fF.m)(FF);
+       let oF;
+       try {
+         oF = await (0, UF.i)(pF, HF)
+       } catch (zF) {
+         return console.error("Failed to get game", zF), void(null !== jF && void 0 !== jF && jF.aborted || (0, eF.g)(zF) || nF.d.isUsingCustomGameTexturePack(HF) || !await PF(jF) || await Cj(FF, jF))
+       }
+       if (null !== jF && void 0 !== jF && jF.aborted) return;
+       const vF = oF.customTexturePackKey;
+       if (!vF) return void(nF.d.isUsingTemporaryTexturePack() && ((0, RF.reloadBloxd)(), await new Promise((() => {}))));
+       if (nF.d.isUsingTemporaryTexturePack() && nF.d.getTemporaryTexturePackSource() === vF) return;
+ ... (11 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L235-L266` → after: `L258-L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L258-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/129.js#L258-L277) · [Before (L235-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/129.js#L235-L266)

```diff
-       }), (0, kC.jsx)("div", {
-         ref: wC,
-         style: {
-           display: "contents"
-         },
-         children: (0, kC.jsx)(aC.b, {
-           ref: sC,
-           value: DC,
-           min: lC,
-           max: PC,
-           step: AC,
-           onChange: (CC, DC) => {
-             if ("keydown" !== DC.type) {
-               if ("mousemove" === DC.type && 0 === DC.buttons) return void sC.current.handleEnd();
-               if (sC.current.state.limit <= 0) return
-             }
- ... (16 more removed lines; see GitHub link above)
+         if (null !== jF && void 0 !== jF && jF.aborted || null === FF) return;
+         if (void 0 !== FF && !(0, EF.i)(FF.pack) && (0, Wj.b)(FF.pack, nF.d.toJson())) return void nF.d.noteOwnPackIsGamePack(FF.key);
+         WF = FF
+       }
+       const tF = CF.NotificationProvider.showCustomPopup({
+           body: FF => (0, wF.jsx)(zj, {
+             schematicId: HF,
+             texturePackKey: vF,
+             fetched: WF,
+             onClose: FF
+           }),
+           disableExitButton: !0,
+           disablePressBackgroundToClose: !0
+         }),
+         KF = () => {
+           tF.tearDownNotification()
+ ... (4 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L268-L277` → after: `L279-L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L279-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/129.js#L279-L312) · [Before (L268-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/129.js#L268-L277)

```diff
-     async function RC() {
-       const CC = bC.NotificationProvider.showPromptPopup({
-         title: "settingsMenu:reloadPagePopupTitle",
-         subtitle: "settingsMenu:reloadPagePopupSubtitle",
-         confirmText: "settingsMenu:reloadPagePopupConfirm",
-         confirmTooltip: "",
-         cancelText: "general:cancel",
-         cancelTooltip: ""
-       });
-       !0 === await CC.getResult() && (0, cC.reloadBloxd)()
+     var qj = pF(10504),
+       gj = pF(5354),
+       ij = pF(2059),
+       lj = pF(10500),
+       sj = pF(2038),
+       Zj = pF(10510),
+       yj = pF(2420),
+       Jj = pF(10519),
+       Rj = pF(5102);
+     class Dj extends Error {
+       constructor() {
+         super("A later join started before matchmaking ahead could")
+       }
+     }
+     var hj = pF(5903),
+       bj = pF(10525),
+ ... (18 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L281-L302` → after: `L322-L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L322-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/129.js#L322-L324) · [Before (L281-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/129.js#L281-L302)

```diff
-       let {
-         label: DC,
-         options: lC,
-         value: oC,
-         onChange: aC,
-         circleInfoText: PC
-       } = CC;
-       return (0, kC.jsxs)("div", {
-         className: "SettingBox SegmentedSettingRow",
-         children: [(0, kC.jsxs)("div", {
-           className: "SliderText",
-           children: [DC, PC && (0, kC.jsx)(AC.d, {
-             className: "SettingsTextInputCircleInfo",
-             hoverInfo: PC
-           })]
-         }), (0, kC.jsx)(KC.b, {
- ... (6 more removed lines; see GitHub link above)
+       if (null === FF || void 0 === FF || !FF.isError()) return !1;
+       const jF = FF.asError();
+       return jF.code === sF.j.REQUEST_TO_MATCHMAKING && !(0, Yj.e)(jF.debugResult.error)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L339-L356` → after: `L328-L371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L328-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/129.js#L328-L371) · [Before (L339-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/129.js#L339-L356)

```diff
-       let {
-         details: DC,
-         owner: lC,
-         onChanged: aC
-       } = CC;
-       const {
-         t: AC
-       } = (0, EC.E)(), KC = (0, bC.useNavigatePreserveSearch)(), {
-         userContext: LC
-       } = (0, iC.b)(), [hC, kC] = (0, oC.useState)(!1), [QC, rC] = (0, oC.useState)(null), [yC, RC] = (0, oC.useState)(!1), {
-         packId: xC,
-         name: nC,
-         description: ZC,
-         live: UC
-       } = DC;
-       async function TC(CC) {
- ... (2 more removed lines; see GitHub link above)
+       return !0 === (null === FF || void 0 === FF ? void 0 : FF.isError()) && !0 === FF.asError().debugResult.serverWaitEnded
+     }
+     async function Bj(FF, jF, pF, HF) {
+       const WF = (0, hj.M)(jF);
+       async function tF(FF, jF, pF, tF) {
+         if (tF.aborted) return null;
+         null === oF.e.get("gameEntrySource") && (0, oF.n)("directPlayUrl"), Xj.G && (0, GF.loadWasmPlay)().catch((() => {})), oF.e.set({
+           gameState: "findingLobby"
+         }), yF.l.Hq("loadingScreenState", "loadingPage:findingLobby");
+         const zF = await ZF.userContextManager.getCurrentUserContext();
+         KF.gameBridge.send("setRequestedGame", {
+           gameNameWithVariation: jF,
+           discordContext: FF instanceof xF.h ? FF.getSerialisableParams() : null
+         });
+         const CF = SF.d.playInputAt();
+         (0, ij.h)(null !== CF && void 0 !== CF ? CF : performance.now()), HF.fromTap = null !== CF, HF.mark("phase_join_started");
+ ... (28 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L358` → after: `L373-L384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L373-L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/129.js#L373-L384) · [Before (L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/129.js#L358)

```diff
-           await CC(), DC()
+           var vF;
+           let HF = FF,
+             KF = await tF(HF, jF, pF, oF);
+           for (let FF = 0; WF && FF < hj.m; FF++) {
+             if (nj(KF)) {
+               if ("string" !== typeof HF || !(0, VF.K)(HF)) break;
+               FF = hj.m - 1, (0, bj.l)(oF)
+             }
+             if (!dj(KF) || !await (0, hj.N)((0, hj.u)(FF), oF)) break;
+             HF = (0, hj.y)(HF, FF + 1, "string" === typeof HF && (0, VF.K)(HF)), KF = await tF(HF, jF, pF, oF)
+           }
+           return null !== (vF = KF) && void 0 !== vF && vF.isError() && (0, Zj.e)(KF), KF
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L360-L362` → after: `L386-L389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L386-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/129.js#L386-L389) · [Before (L360-L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/129.js#L360-L362)

```diff
-           console.error("Failed to change a shader pack", lC), rC((0, SC.w)(lC, AC, "shaderPackListing:ownerActionFailed"))
-         } finally {
-           kC(!1)
+           if ((0, sj.reportClientError)("matchmake_failed", zF, "unexpected"), KF.gameBridge.send("leaveGame", {
+               reloadPath: oF.aborted ? null : "/"
+             }), oF.aborted) return null;
+           throw zF
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L364-L443` → after: `L391-L531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L391-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/129.js#L391-L531) · [Before (L364-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/129.js#L364-L443)

```diff
-       }
-       const dC = (0, SC.r)(LC);
-       return (0, BC.jsxs)("section", {
-         className: "ShaderPackOwnerPanel",
-         children: [(0, BC.jsx)("h2", {
-           className: "ShaderPackSectionTitle",
-           children: AC("general:manage")
-         }), (0, SC.T)(lC, !(null === UC || void 0 === UC || !UC.renderId), Date.now(), AC).map((CC => (0, BC.jsxs)("div", {
-           className: wC()("ShaderPackOwnerNotice", {
-             Warning: "warning" === CC.tone
-           }),
-           children: [(0, BC.jsx)(uC.b, {
-             name: "warning" === CC.tone ? "triangle-exclamation" : "circle-info"
-           }), (0, BC.jsxs)("div", {
-             children: [CC.text, CC.detail && (0, BC.jsx)("pre", {
-               className: "ShaderPackOwnerNoticeDetail",
- ... (64 more removed lines; see GitHub link above)
+       }), (async FF => {
+         var pF;
+         if (WF) return;
+         const HF = (0, hF.E)();
+         null !== HF && (await HF, FF.aborted) || (null !== (pF = LF.c[jF]) && void 0 !== pF && pF.playAdBeforeMatchmaking ? (SF.d.skipPlayWait(), await new Promise((FF => {
+           (0, hF.$)((() => {
+             FF(!0)
+           }), "video_start")
+         }))) : (0, hF.$)((() => {}), "video_start"))
+       }))
+     }
+ 
+     function Aj() {
+       const {
+         t: FF
+       } = (0, qF.C)(), jF = (0, zF.useNavigatePreserveSearch)(), pF = (0, HF.q)(), MF = (0, HF.v)(), xF = (0, WF.useRef)({
+ ... (125 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L445-L469` → after: `L533-L644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L533-L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/129.js#L533-L644) · [Before (L445-L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/129.js#L445-L469)

```diff
-             },
-             children: [(0, BC.jsx)(uC.b, {
-               name: lC.listed ? "eye-slash" : "eye"
-             }), " ", AC(lC.listed ? "shaderPackListing:unlist" : "shaderPackListing:relist")]
-           }), !lC.isBanned && (0, BC.jsxs)(cC.f, {
-             disabled: hC,
-             onClick: () => {
-               RC(!yC)
-             },
-             children: [(0, BC.jsx)(uC.b, {
-               name: "upload"
-             }), " ", AC("shaderPackListing:uploadVersion")]
-           }), (0, BC.jsxs)(cC.M, {
-             disabled: hC || lC.isBanned,
-             onClick: () => {
-               !async function() {
- ... (9 more removed lines; see GitHub link above)
+             })
+           }(PF.lobbyName, PF.game, cF, tj)
+         };
+         var jj;
+         const Hj = null !== nF.current;
+         nF.current = null, (0, yj.j)(null);
+         const oj = () => {
+           UF ? (0, zF.navigateToHomePage)() : (BF.current = Hj, qF(-1))
+         };
+         let vj = !1;
+         const Wj = pF.pathname + pF.search,
+           tj = () => !vj && aF.current === Wj;
+         return (0, Jj.d)(OF, NF, (FF => {
+           let {
+             shouldMatchmake: jF,
+             discordContext: pF
+ ... (96 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L471-L498` → after: `L646-L697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L646-L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/129.js#L646-L697) · [Before (L471-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/129.js#L471-L498)

```diff
-                 }))
-               }()
-             },
-             children: [(0, BC.jsx)(uC.b, {
-               name: "trash-can"
-             }), " ", AC("general:delete")]
-           }), dC && (0, BC.jsxs)(cC.M, {
-             disabled: hC,
-             onClick: () => {
-               TC((() => XC.e.setShaderPackBanned(LC, xC, !lC.isBanned)))
-             },
-             children: [(0, BC.jsx)(uC.b, {
-               name: lC.isBanned ? "circle-check" : "ban"
-             }), " ", lC.isBanned ? "Unban" : "Ban"]
-           })]
-         }), yC && (0, BC.jsx)(oC.Suspense, {
- ... (12 more removed lines; see GitHub link above)
+                 })]
+               }),
+               confirmText: tF("general:tryAgain"),
+               cancelText: tF("general:cancel")
+             }).getResult().then((FF => {
+               !0 === FF && (0, RF.reloadBloxd)(aj(bF.gameNameWithVariation, bF.lobbyName, jF))
+             })), oj()
+           })) : qF(-1))
+         }), tj), () => {
+           vj = !0, EF.abort()
+         }
+       }), [MF, pF.search, pF.pathname, UF]), (0, WF.useEffect)((() => {
+         const FF = "inGame" === EF && (0, OF.j)();
+         dF.disableFullscreen && (0, bF.c)() ? (0, bF.g)() : dF.disableFullscreen || !(0, bF.e)() || FF || (0, bF.m)({
+           automatic: !0
+         })
+ ... (36 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L501-L508` → after: `L700-L744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L700-L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/129.js#L700-L744) · [Before (L501-L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/129.js#L501-L508)

```diff
-     var UC = lC(100),
-       TC = lC(2178),
-       dC = lC(1413),
-       MC = lC(6174),
-       IC = lC(1321),
-       eC = lC(7808),
-       qC = lC(7803),
-       tC = lC(7819);
+   },
+   6262: (FF, jF, pF) => {
+     pF.d(jF, {
+       e: () => WF,
+       i: () => vF
+     });
+     var HF = pF(1324),
+       oF = pF(1712);
+     async function vF(FF, jF) {
+       try {
+         return await oF.e.getGame(FF, jF, !0)
+       } catch (pF) {
+         if ((0, oF.g)(pF)) throw pF;
+         return console.error("Failed to get game, asking again", pF), await oF.e.getGame(FF, jF, !0)
+       }
+     }
+ ... (29 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L510-L513` → after: `L746-L761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L746-L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/129.js#L746-L761) · [Before (L510-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/129.js#L510-L513)

```diff
-     function FC(CC) {
-       let {
-         item: DC
-       } = CC;
+     function ZF(FF, jF) {
+       const pF = !0 === jF.debugResult.gameRefused,
+         vF = pF || jF.code === HF.j.REQUEST_TO_MATCHMAKING ? (0, iF.m)(jF.message) : null;
+       if (null !== vF) return hF(FF, FF((0, iF.p)(vF)), FF(iF.n[vF])), !0;
+       if (pF) return async function(FF) {
+         const {
+           gameNameWithVariation: jF,
+           lobbyName: pF,
+           shownLobbyName: HF
+         } = KF.gameBridge.latest("connectedGame"), oF = "classic" === jF && (0, tF.I)(pF) ? HF : await (0, zF.g)(FF, jF, pF);
+         return "" !== oF ? FF("general:cantJoinGame", {
+           game: oF
+         }) : FF("general:cantJoinThisGame")
+       }(FF).then((pF => {
+         hF(FF, pF, jF.message)
+       })), !0;
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L515-L583` → after: `L763-L808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L763-L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/129.js#L763-L808) · [Before (L515-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/129.js#L515-L583)

```diff
-         t: lC
-       } = (0, EC.E)(), [aC] = (0, eC.i)(), [AC, KC] = (0, oC.useState)(aC), [LC, vC] = (0, oC.useState)(!1), [bC, cC] = (0, oC.useState)(!1), {
-         s3Url: hC
-       } = IC.clientSideServerUrls, {
-         width: kC,
-         height: QC
-       } = PC.t.large, rC = (0, PC.v)(hC, DC, AC, "large"), {
-         renderVersion: yC
-       } = DC;
-       return (0, BC.jsxs)("div", {
-         className: "ShaderPackPreviews",
-         children: [(0, BC.jsx)(tC.c, {
-           selected: AC,
-           onSelect: CC => {
-             KC(CC), vC(!1)
-           },
- ... (53 more removed lines; see GitHub link above)
+         joinFailure: WF
+       } = jF.debugResult, CF = "refused" === (null === WF || void 0 === WF ? void 0 : WF.at) ? WF.code : null;
+       return CF === oF.e.schematicNotPublished.code ? (async function(FF, jF) {
+         const pF = JF(),
+           HF = await DF(pF);
+         if (null === HF || HF.gamePublished) return void hF(FF, FF("general:cantJoinThisGame"), jF);
+         await RF(FF, "rocket-launch", FF("studio:gameNotPublishedTitle", {
+           game: HF.name
+         }), FF("studio:publishInStudio"), pF)
+       }(FF, jF.message), !0) : (CF === oF.e.schematicBanned.code || CF === oF.e.customGameTakenDown.code) && (DF(JF()).then((jF => {
+         yF(FF, jF)
+       })), !0)
+     }
+ 
+     function yF(FF, jF) {
+       !0 !== (null === jF || void 0 === jF ? void 0 : jF.takenDown) ? hF(FF, FF("general:cantJoinThisGame"), oF.e.customGameTakenDown.text) : RF(FF, "lock", FF("studio:gameTakenDownTitle", {
+ ... (30 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L588-L600` → after: `L821-L832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L821-L832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/129.js#L821-L832) · [Before (L588-L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/129.js#L588-L600)

```diff
-       let {
-         fullUrl: DC,
-         largeUrl: lC,
-         alt: aC,
-         onClose: PC
-       } = CC;
-       const AC = (0, oC.useRef)(null);
-       return (0, dC.r)("popup", AC, PC), (0, oC.useEffect)((() => {
-         function CC(CC) {
-           "Escape" === CC.key && (CC.stopPropagation(), PC())
-         }
-         return window.addEventListener("keydown", CC, !0), () => {
-           window.removeEventListener("keydown", CC, !0)
+       return FF = function(FF, jF) {
+         var pF;
+         const HF = new URLSearchParams(jF),
+           oF = HF.get("lobby"),
+           vF = HF.get("vm"),
+           WF = null !== (pF = oF) && void 0 !== pF ? pF : FF.lobbyName,
+           tF = null !== vF && void 0 !== vF ? vF : FF.directJoinVmUrl;
+         if (WF === FF.lobbyName && tF === FF.directJoinVmUrl) return FF;
+         return {
+           ...FF,
+           lobbyName: WF,
+           directJoinVmUrl: tF
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L602-L618` → after: `L834-L867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L834-L867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/129.js#L834-L867) · [Before (L602-L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/129.js#L602-L618)

```diff
-       }), [PC]), (0, UC.createPortal)((0, BC.jsxs)("div", {
-         ref: AC,
-         className: "ShaderPackFullSize",
-         onClick: PC,
-         children: [(0, BC.jsx)("img", {
-           className: "ShaderPackFullSizeImage",
-           src: DC,
-           alt: aC,
-           draggable: !1,
-           style: {
-             backgroundImage: `url(${lC})`
-           }
-         }), (0, BC.jsx)(cC.i, {
-           className: "ShaderPackFullSizeClose",
-           onClick: PC
-         })]
- ... (1 more removed lines; see GitHub link above)
+       }(FF, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ""), FF = function(FF) {
+         if ((0, vF.P)(FF.directJoinVmUrl)) return FF;
+         const jF = (0, oF.bb)(FF.directJoinVmUrl);
+         null === jF && (FF.directJoinVmUrl = void 0);
+         return FF
+       }(FF = function(FF) {
+         if ((0, vF.P)(FF.gameNameWithVariation)) return FF;
+         return FF.gameNameWithVariation = (0, HF.i)(FF.gameNameWithVariation), FF
+       }(FF))
+     }
+   },
+   10500: (FF, jF, pF) => {
+     pF.d(jF, {
+       b: () => oF,
+       f: () => WF
+     });
+ ... (18 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L620` → after: `L869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/129.js#L869) · [Before (L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/129.js#L620)

```diff
-     const OC = 5;
+     const vF = new oF;
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L623-L633` → after: `L872-L892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L872-L892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/129.js#L872-L892) · [Before (L623-L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/129.js#L623-L633)

```diff
-       let {
-         item: DC,
-         packUrl: lC,
-         baselineUrl: aC
-       } = CC;
-       const {
-         t: AC
-       } = (0, EC.E)(), [KC, LC] = (0, oC.useState)(50), vC = (0, oC.useRef)(!1), bC = (0, oC.useRef)(null), {
-         width: cC,
-         height: hC
-       } = PC.t.large;
+       vF.mark(FF)
+     }
+   },
+   10483: (FF, jF, pF) => {
+     pF.d(jF, {
+       b: () => sF,
+       e: () => lF,
+       i: () => iF,
+       k: () => gF
+     });
+     const HF = {
+       reason: "matchNotKept"
+     };
+     const oF = "replays/m/",
+       vF = "A-Za-z0-9_",
+       WF = new RegExp(`^${oF.replace(/\//g,"\\/")}\\d{8}\\/[${vF}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);
+ ... (5 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L635-L637` → after: `L894-L899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L894-L899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/129.js#L894-L899) · [Before (L635-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/129.js#L635-L637)

```diff
-       function kC(CC) {
-         LC((DC => (0, TC.g)(DC + CC, 0, 100)))
-       }
+     function gF() {
+       const FF = zF.currentUrl.getSearchParam(zF.MATCH_REPLAY_PARAM);
+       return null === FF ? null : (zF.currentUrl.removeSearchParam(zF.MATCH_REPLAY_PARAM), function(FF) {
+         return "string" === typeof FF && WF.test(FF)
+       }(FF) ? FF : null)
+     }
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L639-L641` → after: `L901-L926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L901-L926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/129.js#L901-L926) · [Before (L639-L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/129.js#L639-L641)

```diff
-       function QC(CC) {
-         const DC = CC.currentTarget.getBoundingClientRect();
-         LC((0, TC.g)((CC.clientX - DC.left) / DC.width * 100, 0, 100))
+     function iF() {
+       return zF.currentUrl.getSearchParam(zF.MATCH_REPLAY_PARAM)
+     }
+ 
+     function lF(FF) {
+       let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : iF();
+       if (null === jF) return FF;
+       const pF = new URL(FF, window.location.origin);
+       return pF.searchParams.set(zF.MATCH_REPLAY_PARAM, jF), pF.pathname + pF.search + pF.hash
+     }
+     async function sF(FF) {
+       (0, qF.k)(qF.c.matchDownloading);
+       try {
+         return {
+           bytes: await KF.e.getMatchReplay(await CF.userContextManager.getCurrentUserContext(), FF),
+           source: {
+ ... (10 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L643-L645` → after: `L928-L944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L928-L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/129.js#L928-L944) · [Before (L643-L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/129.js#L643-L645)

```diff
-       return (0, MC.g)(bC, {
-         adjust: CC => {
-           kC(CC * OC)
+       var jF
+     }
+   },
+   10486: (FF, jF, pF) => {
+     pF.d(jF, {
+       c: () => WF,
+       g: () => zF,
+       k: () => CF,
+       o: () => KF
+     });
+     var HF = pF(23);
+     const oF = 1500,
+       vF = 1e3,
+       WF = {
+         recordingStarted: {
+           text: "Started recording",
+ ... (1 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L647-L648` → after: `L946-L948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L946-L948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/129.js#L946-L948) · [Before (L647-L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/129.js#L647-L648)

```diff
-         setFraction: CC => {
-           LC(100 * CC)
+         recordingStopped: {
+           text: "Stopped recording",
+           type: "Success"
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L650-L663` → after: `L950-L952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L950-L952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/129.js#L950-L952) · [Before (L650-L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/129.js#L650-L663)

```diff
-         endDrag: () => {}
-       }), (0, BC.jsxs)("div", {
-         ref: bC,
-         className: "ShaderPackCompare",
-         "data-pad-slider": "",
-         "data-pad-focusable": "",
-         role: "slider",
-         tabIndex: 0,
-         "aria-label": AC("shaderPackListing:compare"),
-         "aria-valuemin": 0,
-         "aria-valuemax": 100,
-         "aria-valuenow": Math.round(KC),
-         style: {
-           "--split": `${KC}%`
+         recordingSaved: {
+           text: "Recording saved",
+           type: "Success"
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L665-L667` → after: `L954-L956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L954-L956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/129.js#L954-L956) · [Before (L665-L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/129.js#L665-L667)

```diff
-         onKeyDown: function(CC) {
-           const DC = "ArrowLeft" === CC.key ? -OC : "ArrowRight" === CC.key ? OC : 0;
-           0 !== DC && (CC.preventDefault(), kC(DC))
+         clipSaved: {
+           text: "Clip saved",
+           type: "Success"
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L669-L670` → after: `L958-L960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L958-L960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/129.js#L958-L960) · [Before (L669-L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/129.js#L669-L670)

```diff
-         onPointerDown: CC => {
-           vC.current = !0, CC.currentTarget.setPointerCapture(CC.pointerId), QC(CC)
+         limitReached: {
+           text: "Your recording reached its size limit, so it was saved.",
+           type: "Warning"
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L672-L673` → after: `L962-L964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L962-L964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/129.js#L962-L964) · [Before (L672-L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/129.js#L672-L673)

```diff
-         onPointerMove: CC => {
-           vC.current && QC(CC)
+         recordingDiscarded: {
+           text: "Your recording stopped and couldn't be saved.",
+           type: "Error"
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L675-L676` → after: `L966-L969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L966-L969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/129.js#L966-L969) · [Before (L675-L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/129.js#L675-L676)

```diff
-         onPointerUp: () => {
-           vC.current = !1
+         recordingTurnedOff: {
+           text: "This game turned off recording, so your recording was discarded",
+           type: "Error",
+           timeoutMs: 3e3
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L678-L679` → after: `L971-L973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L971-L973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/129.js#L971-L973) · [Before (L678-L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/129.js#L678-L679)

```diff
-         onPointerCancel: () => {
-           vC.current = !1
+         recordingFailed: {
+           text: "Your recording couldn't be saved, so try again.",
+           type: "Error"
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L681-L704` → after: `L975-L1053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L975-L1053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/129.js#L975-L1053) · [Before (L681-L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/129.js#L681-L704)

```diff
-         children: [(0, BC.jsx)("img", {
-           className: "ShaderPackCompareBaseline",
-           src: aC,
-           width: cC,
-           height: hC,
-           alt: "",
-           draggable: !1,
-           style: {
-             backgroundImage: `url(${lC})`
-           }
-         }), (0, BC.jsx)("div", {
-           className: "ShaderPackCompareLine"
-         }), (0, BC.jsx)("img", {
-           className: "ShaderPackComparePack",
-           src: lC,
-           width: cC,
- ... (8 more removed lines; see GitHub link above)
+         clipFailed: {
+           text: "Your clip couldn't be saved, so try again.",
+           type: "Error"
+         },
+         clipEmpty: {
+           text: "Clip buffer is empty",
+           type: "Error"
+         },
+         clippingNotOn: {
+           text: "Clipping is not enabled",
+           type: "Error"
+         },
+         disallowed: {
+           text: "Recording is turned off in this game",
+           type: "Error"
+         },
+ ... (63 more added lines; see GitHub link above)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L708-L720` → after: `L1057-L1066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1057-L1066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/129.js#L1057-L1066) · [Before (L708-L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/129.js#L708-L720)

```diff
-       let {
-         side: DC,
-         onClick: lC,
-         children: oC
-       } = CC;
-       return (0, BC.jsx)("button", {
-         type: "button",
-         className: `ShaderPackStageButton ${DC}`,
-         onClick: lC,
-         children: (0, BC.jsx)("span", {
-           className: "ShaderPackStageButtonFace SmallTextBold",
-           children: oC
-         })
+       HF.l.Hq("hideBottomMessage", FF.text)
+     }
+ 
+     function CF(FF) {
+       var jF;
+       const pF = null !== (jF = FF.timeoutMs) && void 0 !== jF ? jF : "Error" === FF.type ? oF : vF;
+       HF.l.Hq("showBottomMessage", {
+         message: FF.text,
+         timeoutLength: pF,
+         type: FF.type
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L723-L733` → after: `L1069-L1075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1069-L1075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/129.js#L1069-L1075) · [Before (L723-L733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/129.js#L723-L733)

```diff
-     var WC = lC(6157),
-       mC = lC(359),
-       fC = lC(7893);
-     const GC = {
-       compiler: "shaderPack:compilerUnavailable",
-       download: "shaderPackListing:useDownloadFailed",
-       apiVersion: "shaderPackListing:useOtherApiVersion",
-       invalid: "shaderPackListing:useInvalid",
-       errors: "shaderPackListing:useFailsHere",
-       save: "shaderPack:saveFailed"
-     };
+   },
+   10531: (FF, jF, pF) => {
+     pF.d(jF, {
+       b: () => vF,
+       d: () => oF
+     });
+     let HF = Promise.resolve();
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L736-L780` → after: `L1078-L1097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1078-L1097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/129.js#L1078-L1097) · [Before (L736-L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/129.js#L736-L780)

```diff
-       const {
-         userContext: DC
-       } = (0, iC.b)(), [aC, PC] = (0, oC.useState)(null), [AC, KC] = (0, oC.useState)(!1), [LC, vC] = (0, oC.useState)(!1), [bC, cC] = (0, oC.useState)(null), hC = null === CC || void 0 === CC ? void 0 : CC.packId, kC = null === CC || void 0 === CC ? void 0 : CC.sourceHash;
-       return (0, oC.useEffect)((() => {
-         if (KC(!1), cC(null), void 0 === hC) return;
-         let CC = !1;
-         return Promise.all([(0, RC.hasUsableWebGpuAdapter)(), (0, fC.h)()]).then((DC => {
-           let [lC, oC] = DC;
-           var aC;
-           CC || (PC(lC), KC((null === oC || void 0 === oC || null === (aC = oC.listing) || void 0 === aC ? void 0 : aC.packId) === hC && oC.listing.sourceHash === kC))
-         })).catch((DC => {
-           console.error("Failed to check whether this shader pack can be used", DC), CC || PC(!1)
-         })), () => {
-           CC = !0
-         }
-       }), [hC, kC]), {
- ... (29 more removed lines; see GitHub link above)
+       HF = FF
+     }
+ 
+     function vF() {
+       return HF
+     }
+   },
+   10519: (FF, jF, pF) => {
+     pF.d(jF, {
+       d: () => zF,
+       h: () => vF,
+       k: () => tF,
+       o: () => WF,
+       r: () => KF
+     });
+     let HF = null,
+ ... (4 more added lines; see GitHub link above)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L784-L812` → after: `L1101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/129.js#L1101) · [Before (L784-L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/129.js#L784-L812)

```diff
-       let {
-         packUse: DC
-       } = CC;
-       const {
-         t: lC
-       } = (0, EC.E)(), {
-         webGpuUsable: oC,
-         inUse: aC,
-         busy: PC,
-         errorKey: AC,
-         use: KC
-       } = DC;
-       return (0, BC.jsxs)("div", {
-         className: "ShaderPackUse",
-         children: [(0, BC.jsxs)(cC.k, {
-           disabled: !0 !== oC || aC,
- ... (13 more removed lines; see GitHub link above)
+       null === FF && oF++, HF = FF
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L816-L824` → after: `L1105-L1106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1105-L1106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/129.js#L1105-L1106) · [Before (L816-L824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/129.js#L816-L824)

```diff
-       var CC;
-       const {
-         t: DC
-       } = (0, EC.E)(), lC = (0, bC.useNavigatePreserveSearch)(), {
-         packId: PC
-       } = (0, aC.z)(), {
-         userContext: AC,
-         isUserContextUpdating: KC
-       } = (0, iC.b)(), [hC, QC] = (0, oC.useState)(null), [rC, RC] = (0, oC.useState)(null), [xC, nC] = (0, oC.useState)(0), wC = (0, oC.useRef)(0);
+       return oF
+     }
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L826-L839` → after: `L1108-L1114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1108-L1114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/129.js#L1108-L1114) · [Before (L826-L839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/129.js#L826-L839)

```diff
-       function uC() {
-         var CC;
-         null !== (CC = (0, bC.getPreviousLocation)()) && void 0 !== CC && CC.startsWith(SC.P) ? lC(-1) : lC(SC.P)
-       }(0, yC.e)(uC), (0, eC.e)(), (0, oC.useEffect)((() => {
-         if (KC || void 0 === PC) return;
-         const CC = ++wC.current;
-         RC(null), XC.e.getShaderPack(AC, PC).then((DC => {
-           wC.current === CC && QC(DC)
-         })).catch((DC => {
-           wC.current === CC && (console.error("Failed to get the shader pack", DC), QC(null), RC({
-             error: DC
-           }))
-         }))
-       }), [PC, AC, KC, xC]);
+     function KF(FF) {
+       const jF = HF;
+       return HF = null, null !== jF && jF.key === FF ? jF.settled : null
+     }
+ 
+     function zF(FF, jF, pF, HF) {
+       let oF = !1;
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L841-L888` → after: `L1116-L1161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1116-L1161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/129.js#L1116-L1161) · [Before (L841-L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/129.js#L841-L888)

```diff
-           nC((CC => CC + 1))
-         },
-         sC = (null === hC || void 0 === hC ? void 0 : hC.packId) === PC ? hC : null,
-         UC = (0, eC.j)(),
-         TC = gC(null !== (CC = null === sC || void 0 === sC ? void 0 : sC.live) && void 0 !== CC ? CC : null),
-         dC = null !== sC && void 0 !== sC && sC.live ? (0, BC.jsx)(NC, {
-           item: sC.live,
-           favourites: UC,
-           packUse: TC
-         }) : null;
-       return (0, BC.jsxs)("article", {
-         className: "ShaderPackInformation AnimFadeIn",
-         children: [null !== sC && (0, BC.jsx)(kC.c, {
-           meta: (0, LC.R)(sC.name)
-         }), (0, BC.jsx)(cC.c, {
-           onClick: uC,
- ... (32 more removed lines; see GitHub link above)
+         null !== jF && !oF && HF() && (oF = !0, jF())
+       };
+       null !== jF && setTimeout(vF, 0), FF.then((FF => {
+         vF(), pF(FF)
+       }))
+     }
+   },
+   10495: (FF, jF, pF) => {
+     pF.r(jF), pF.d(jF, {
+       importClientLoad: () => qF,
+       loadWasmPlay: () => lF,
+       loadWasmPlayAhead: () => sF,
+       loadWasmPreviews: () => ZF
+     });
+     var HF = pF(4678),
+       oF = pF(3177),
+ ... (30 more added lines; see GitHub link above)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L892-L910` → after: `L1189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/129.js#L1189) · [Before (L892-L910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/129.js#L892-L910)

```diff
-       let {
-         item: DC,
-         favourites: lC,
-         packUse: oC
-       } = CC;
-       const aC = lC.isFavourite(DC.packId);
-       return (0, BC.jsxs)("div", {
-         className: "ShaderPackInformationActions",
-         children: [RC.featureFlags.settings.canUseShaderPacks && (0, BC.jsx)(zC, {
-           packUse: oC
-         }), (0, BC.jsx)(cC.t, {
-           className: "ShaderPackInformationLike",
-           onClick: () => {
-             lC.toggle(DC.packId)
-           },
-           isLiked: !0 === aC,
- ... (3 more removed lines; see GitHub link above)
+       return !0 !== FF.xF && !(0, tF.e)(FF.error)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L914-L919` → after: `L1193-L1200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1193-L1200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/129.js#L1193-L1200) · [Before (L914-L919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/129.js#L914-L919)

```diff
-       let {
-         item: DC,
-         ownerPreview: lC,
-         bloxdhubSlug: oC,
-         actions: aC
-       } = CC;
+       const jF = FF.asError(),
+         {
+           debugResult: pF
+         } = jF;
+       if (KF.has(pF) || !zF(pF)) return;
+       KF.add(pF), console.log("Failed to join lobby:", jF.message);
+       const tF = "timedOut" === pF.gameServerUnreachable;
+       (0, oF.reportClientError)("matchmake_failed", jF.message, tF ? "CONNECT_TO_GAME_SERVER_TIMEOUT" : HF.j[jF.code]);
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L921-L1002` → after: `L1202-L1222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1202-L1222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/129.js#L1202-L1222) · [Before (L921-L1002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/129.js#L921-L1002)

```diff
-         t: KC
-       } = (0, EC.E)(), LC = (0, rC.q)(), vC = null === oC ? null : (0, PC.f)(oC);
-       return (0, BC.jsxs)("div", {
-         className: "ShaderPackFacts",
-         children: [DC.description && (0, BC.jsx)("p", {
-           className: "ShaderPackDescription",
-           children: DC.description
-         }), (0, BC.jsxs)("div", {
-           className: "ShaderPackFeatureList",
-           children: [(null !== lC || null !== vC) && (0, BC.jsx)("div", {
-             className: "ShaderPackAuthor",
-             children: null !== lC ? (0, BC.jsxs)(BC.Fragment, {
-               children: [(0, BC.jsx)(QC.g, {
-                 playerSocialPreview: lC,
-                 showLocation: !1,
-                 linkToProfile: !0
- ... (66 more removed lines; see GitHub link above)
+         error: CF
+       } = pF;
+       if (CF instanceof vF.s && "default" !== CF.packSource) {
+         const FF = (0, WF.d)("js", "game" === CF.packSource ? "game" : "page", (0, WF.e)(CF));
+         (0, oF.reportClientError)("texture_pack", CF, FF)
+       }
+     }
+   },
+   10479: (FF, jF, pF) => {
+     pF.d(jF, {
+       e: () => vF,
+       i: () => WF,
+       m: () => tF,
+       n: () => zF,
+       p: () => KF
+     });
+ ... (5 more added lines; see GitHub link above)
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L1006-L1020` → after: `L1226-L1257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1226-L1257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/129.js#L1226-L1257) · [Before (L1006-L1020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/129.js#L1006-L1020)

```diff
-       let {
-         label: DC,
-         time: lC,
-         now: oC
-       } = CC;
-       const {
-         t: aC,
-         selectedLanguage: PC
-       } = (0, EC.E)(), AC = new Date(lC);
-       let LC = AC.toLocaleDateString();
-       if (oC - lC <= 30 * KC.k) {
-         const CC = (0, EC.o)(PC.code, "shaderPackListing:timeAgo");
-         LC = aC("shaderPackListing:timeAgo", {
-           time: (0, KC._)(CC, lC, oC)
-         })
+       return "object" === typeof FF && null !== FF ? FF.code : void 0
+     }
+ 
+     function tF(FF) {
+       var jF;
+       return null !== (jF = Object.keys(oF.b).find((jF => oF.b[jF] === FF))) && void 0 !== jF ? jF : null
+     }
+ 
+     function KF(FF) {
+       return "notWhitelisted" === FF ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
+     }
+     const zF = {
+       private: "customLobby:cantJoinPrivate",
+       notWhitelisted: "customLobby:cantJoinNotWhitelisted",
+       banned: "customLobby:cantJoinBanned",
+       adminLocked: "customLobby:cantJoinAdminLocked"
+ ... (16 more added lines; see GitHub link above)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L1022-L1030` → after: `L1259-L1285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1259-L1285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/129.js#L1259-L1285) · [Before (L1022-L1030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/129.js#L1022-L1030)

```diff
-       return (0, BC.jsx)(hC.f, {
-         tooltipInner: AC.toLocaleString(),
-         children: (0, BC.jsxs)("div", {
-           children: [(0, BC.jsx)("dt", {
-             children: DC
-           }), (0, BC.jsx)("dd", {
-             children: LC
-           })]
-         })
+       return function(FF) {
+         if (null === (0, HF.Ke)(FF)) return !1;
+         const {
+           params: jF
+         } = FF;
+         return void 0 === jF || "object" === typeof jF && null !== jF && Object.values(jF).every((FF => "string" === typeof FF))
+       }(jF) ? jF : FF
+     }
+     var vF = pF(1314),
+       WF = pF(1389);
+ 
+     function tF(FF) {
+       return (0, vF.v)(WF.h.get().getCurrentLanguageCode(), FF.translationKey, FF.params)
+     }
+ 
+     function KF(FF) {
+ ... (11 more added lines; see GitHub link above)
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L1034` → after: `L1289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/129.js#L1289) · [Before (L1034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/129.js#L1034)

```diff
-   6174: (CC, DC, lC) => {
+   10525: (FF, jF, pF) => {
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L1036-L1037` → after: `L1291-L1295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1291-L1295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/129.js#L1291-L1295) · [Before (L1036-L1037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/129.js#L1036-L1037)

```diff
-       c: () => PC,
-       g: () => AC
+       e: () => gF,
+       g: () => KF,
+       i: () => zF,
+       l: () => qF,
+       m: () => iF
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L1039-L1041` → after: `L1297-L1363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1297-L1363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/129.js#L1297-L1363) · [Before (L1039-L1041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/129.js#L1039-L1041)

```diff
-     var oC = lC(81);
-     const aC = new WeakMap,
-       PC = CC => {
+     var HF = pF(147),
+       oF = pF(1380),
+       vF = pF(2083);
+     const WF = 5e3;
+ 
+     function tF(FF) {
+       return FF.code !== HF.j.REQUEST_TO_MATCHMAKING || !0 === FF.debugResult.xF ? null : void 0 !== FF.debugResult.error ? (0, vF.c)(FF.debugResult.error) ? "unreachable" : null : FF.message === HF.l ? "noServer" : null
+     }
+ 
+     function KF(FF, jF) {
+       return oF.e.errorWithCode(FF, HF.j.REQUEST_TO_MATCHMAKING, {
+         severity: "low",
+         ...void 0 !== jF && Number.isFinite(jF) ? {
+           retryAfterMs: jF
+         } : {}
+       })
+ ... (51 more added lines; see GitHub link above)
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L1043-L1062` → after: `L1365-L1386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1365-L1386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/129.js#L1365-L1386) · [Before (L1043-L1062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/129.js#L1043-L1062)

```diff
-         const lC = CC.closest("[data-pad-slider]");
-         return lC && null !== (DC = aC.get(lC)) && void 0 !== DC ? DC : null
-       },
-       AC = (CC, DC) => {
-         const lC = (0, oC.useRef)(DC);
-         lC.current = DC, (0, oC.useEffect)((() => {
-           if (CC.current) return ((CC, DC) => (aC.set(CC, DC), () => {
-             aC.get(CC) === DC && aC.delete(CC)
-           }))(CC.current, {
-             adjust: CC => {
-               lC.current.adjust(CC)
-             },
-             setFraction: CC => {
-               lC.current.setFraction(CC)
-             },
-             endDrag: () => {
- ... (4 more removed lines; see GitHub link above)
+         if (!HF.result.isError()) return pF.placed(), HF;
+         const FF = HF.result.asError(),
+           {
+             retryAfterMs: zF,
+             ...CF
+           } = FF.debugResult,
+           qF = void 0 === zF ? tF(FF) : null;
+         if (void 0 === zF && null === qF) return HF;
+         const gF = await pF.waitToAskAgain(null !== zF && void 0 !== zF ? zF : WF, null === qF ? null : null !== (KF = HF.askedAt) && void 0 !== KF ? KF : HF.at);
+         if ("left" === gF) return null;
+         if ("over" === gF) {
+           if (null !== qF && !vF) return HF;
+           return {
+             result: oF.e.errorWithCode(FF.message, FF.code, {
+               ...CF,
+               serverWaitEnded: !0
+ ... (6 more added lines; see GitHub link above)
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L1065-L1075` → after: `L1390-L1410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1390-L1410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/129.js#L1390-L1410) · [Before (L1065-L1075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/129.js#L1065-L1075)

```diff
-   7893: (CC, DC, lC) => {
-     lC.d(DC, {
-       d: () => aC,
-       h: () => PC
-     });
-     var oC = lC(46);
-     const aC = "shaderPack";
-     async function PC() {
-       var CC;
-       let DC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-       return null !== (CC = await oC.h.getItem(aC, DC)) && void 0 !== CC ? CC : null
+   6327: (FF, jF, pF) => {
+     function HF(FF, jF) {
+       return WF(FF, jF)
+     }
+ 
+     function oF(FF, jF) {
+       return WF(vF(FF), vF(jF))
+     }
+ 
+     function vF(FF) {
+       var jF, pF, HF, oF, vF;
+       return {
+         textureOverrides: null !== (jF = FF.textureOverrides) && void 0 !== jF ? jF : {},
+         modelOverrides: null !== (pF = FF.modelOverrides) && void 0 !== pF ? pF : {},
+         skyBoxes: null !== (HF = FF.skyBoxes) && void 0 !== HF ? HF : {},
+         customCss: null !== (oF = FF.customCss) && void 0 !== oF ? oF : {
+ ... (5 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/130.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/130.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66)

#### 1. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/130.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/130.js#L2)

```diff
- export const ids = [130];
+ export const ids = [130, 131];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/130.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/130.js#L4)

```diff
-   6214: (CC, DC, lC) => {
+   6262: (FF, jF, pF) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L9-L14` → after: `L9-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L9-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/130.js#L9-L161) · [Before (L9-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/130.js#L9-L14)

```diff
-     var oC = lC(81),
-       aC = lC(1700),
-       PC = lC(1312),
-       AC = lC(125),
-       KC = lC(4573),
-       LC = lC(1431);
+     var HF = pF(1324),
+       oF = pF(1712);
+     async function vF(FF, jF) {
+       try {
+         return await oF.e.getGame(FF, jF, !0)
+       } catch (pF) {
+         if ((0, oF.g)(pF)) throw pF;
+         return console.error("Failed to get game, asking again", pF), await oF.e.getGame(FF, jF, !0)
+       }
+     }
+     async function WF(FF) {
+       const jF = await fetch(`${HF.clientSideServerUrls.s3Url}/${FF}`, {
+         headers: {
+           Accept: "application/json"
+         }
+       });
+ ... (137 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L17-L39` → after: `L164-L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L164-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/130.js#L164-L211) · [Before (L17-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/130.js#L17-L39)

```diff
-       return !(0, AC.isMobile)()
-     }
- 
-     function bC(CC) {
-       let {
-         disabled: DC,
-         openFolderPicker: lC,
-         onFiles: AC
-       } = CC;
-       const {
-         t: bC
-       } = (0, PC.E)(), cC = (0, oC.useRef)(null);
-       return (0, LC.jsxs)("div", {
-         className: "PackPickButtons",
-         "data-pad-mouse-only": !0,
-         children: [(0, LC.jsx)("input", {
- ... (7 more removed lines; see GitHub link above)
+       if (WF.featureFlags.useTurnstile) throw new CF.TurnstilePageError
+     }
+ 
+     function lF() {
+       return (0, zF.fetchAnonymousUserContext)(!0).catch((FF => (console.warn("the guest context didn't load", FF), null)))
+     }
+     async function sF(FF, jF, pF, HF) {
+       try {
+         const oF = await pF;
+         if (null === oF) return void console.warn(`the texture pack step for ${FF} has no guest context: the pack in play stays`);
+         await jF.packForGame(FF, (0, qF.gamePackSource)(oF), HF)
+       } catch (oF) {
+         console.warn(`the texture pack step for ${FF} failed: the pack in play stays`, oF)
+       }
+     }
+     async function ZF(FF, jF, pF, HF) {
+ ... (32 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L41-L180` → after: `L213-L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L213-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/130.js#L213-L216) · [Before (L41-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/130.js#L41-L180)

```diff
-         }), vC() && (0, LC.jsx)(aC.f, {
-           disabled: DC,
-           onClick: lC,
-           children: bC("general:chooseFolder")
-         }), (0, LC.jsx)(aC.f, {
-           disabled: DC,
-           onClick: () => {
-             (0, KC.h)(cC.current)
-           },
-           children: bC("general:chooseZip")
-         })]
-       })
-     }
-   },
-   6189: (CC, DC, lC) => {
-     lC.d(DC, {
- ... (124 more removed lines; see GitHub link above)
+           return {
+             result: zF,
+             at: performance.now(),
+             askedAt: WF
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L182-L449` → after: `L218-L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L218-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/130.js#L218-L237) · [Before (L182-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/130.js#L182-L449)

```diff
-         }), SC && (0, XC.jsxs)("div", {
-           className: "ShaderPackPublishSummary",
-           children: [(0, XC.jsx)("div", {
-             className: "ShaderPackPublishPackName",
-             children: SC.pack.manifest.name
-           }), (0, XC.jsxs)("div", {
-             className: "ShaderPackPublishPackSize",
-             children: [wC("shaderPackListing:sizeValue", {
-               kilobytes: String((0, iC.K)(SC.sourceBytes))
-             }), " \xb7", " ", wC("shaderPackListing:filesValue", {
-               files: String(SC.pack.files.length)
-             })]
-           }), (0, XC.jsx)(EC, {
-             picked: SC
-           })]
-         }), !RC && (0, XC.jsxs)(XC.Fragment, {
- ... (252 more removed lines; see GitHub link above)
+         }, WF = new KF.e((new AbortController).signal, (() => {})), zF = await (0, KF.m)(await oF(!1), oF, WF);
+         if (!zF.result.isError()) return zF.result.getValue();
+         const CF = zF.result.asError(),
+           {
+             error: qF
+           } = CF.debugResult;
+         if (qF instanceof Error) throw qF;
+         if (void 0 !== qF) throw new Error(CF.message);
+         throw new Error(`matchmaking refused: ${CF.message}`)
+       }(CF, jF, FF), lF = performance.now(), sF = oF.clientSideServerUrls.getServerWebSocketUrlFromServerUrl(qF.gameServerHost);
+       if (sF.isError()) throw new Error(`no socket URL for ${qF.gameServerHost}: ${sF.asError().message}`);
+       const ZF = {
+         endpoint: sF.getValue(),
+         gameNameWithVariation: qF.gameNameWithVariation,
+         lobbyName: qF.lobbyName
+       };
+ ... (4 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L451-L524` → after: `L239-L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L239-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/130.js#L239-L240) · [Before (L451-L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/130.js#L451-L524)

```diff
-         KC = new Set(aC.map((CC => {
-           let [DC] = CC;
-           return AC(DC)?.root ?? DC
-         }))),
-         LC = (CC, lC) => {
-           const oC = CC.replace(/_?0$/, "");
-           return (DC[lC]?.numAnimStates ?? 0) > 1 && !KC.has(oC) ? oC : CC
-         },
-         vC = new Map;
-       for (const [QC, rC] of aC) vC.set(rC, LC(AC(QC)?.root ?? QC, rC));
-       const bC = aC.reduce(((CC, DC) => {
-           let [, lC] = DC;
-           return Math.max(CC, lC + 1)
-         }), 0),
-         cC = Array.from({
-           length: bC
- ... (58 more removed lines; see GitHub link above)
+         matchedAt: lF,
+         freshMs: gF.e
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/131.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/131.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703)

#### 1. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/131.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/131.js#L2)

```diff
- export const ids = [131, 134, 155, 156];
+ export const ids = [131];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L4-L256` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/131.js#L4) · [Before (L4-L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/131.js#L4-L256)

```diff
-   6198: (CC, DC, lC) => {
-     lC.d(DC, {
-       d: () => oC.k,
-       g: () => aC,
-       i: () => oC.u
-     });
-     var oC = lC(6206);
-     const aC = [!1, !0].flatMap((CC => ["terrain", "liquid", "model"].map((DC => ({
-       strict: CC,
-       program: DC
-     })))))
-   },
-   43027: (CC, DC, lC) => {
-     lC.d(DC, {
-       d: () => cC,
-       installListedShaderPack: () => bC
- ... (237 more removed lines; see GitHub link above)
+   6262: (FF, jF, pF) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L261-L264` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/131.js#L9-L10) · [Before (L261-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/131.js#L261-L264)

```diff
-     var oC = lC(7886),
-       aC = lC(7869),
-       PC = lC(143);
-     const AC = 100;
+     var HF = pF(1324),
+       oF = pF(1712);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L285-L304` → after: `L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/131.js#L13) · [Before (L285-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/131.js#L285-L304)

```diff
-         const DC = await Promise.all(AC.validationModules.map((DC => async function(CC, DC, lC) {
-           DC.pushErrorScope("validation");
-           const oC = DC.createShaderModule({
-               code: lC.code
-             }),
-             aC = DC.popErrorScope(),
-             {
-               messages: PC
-             } = await oC.getCompilationInfo(),
-             AC = PC.filter((CC => "error" === CC.type)).map((DC => CC.mapValidationMessage(lC, DC))),
-             KC = await aC;
-           KC && 0 === AC.length && AC.push({
-             file: null,
-             line: 0,
-             message: KC.message,
-             variants: [lC.key]
- ... (4 more removed lines; see GitHub link above)
+         return await oF.e.getGame(FF, jF, !0)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L306-L308` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/131.js#L15-L16) · [Before (L306-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/131.js#L306-L308)

```diff
-         return console.error("Couldn't validate the shader pack on WebGPU.", bC), null
-       } finally {
-         KC.destroy()
+         if ((0, oF.g)(pF)) throw pF;
+         return console.error("Failed to get game, asking again", pF), await oF.e.getGame(FF, jF, !0)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L311-L334` → after: `L19-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L19-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/131.js#L19-L27) · [Before (L311-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/131.js#L311-L334)

```diff
-     async function LC(CC, DC) {
-       var lC;
-       if (!(0, oC.shaderPackNeedsCheck)(CC, DC) || (0, oC.isOtherApiVersion)(CC)) return CC;
-       const aC = await KC(DC, (0, oC.storedShaderPackFiles)(CC));
-       if (!aC) return CC;
-       const PC = !1 === (null === (lC = CC.validation) || void 0 === lC ? void 0 : lC.ok) && !CC.validation.fromRecheck,
-         AC = {
-           ...CC,
-           validation: PC ? aC : {
-             ...aC,
-             fromRecheck: !0
-           }
-         };
-       return await (0, oC.replaceShaderPack)(CC, AC, DC) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), AC
-     }
- 
- ... (8 more removed lines; see GitHub link above)
+     async function WF(FF) {
+       const jF = await fetch(`${HF.clientSideServerUrls.s3Url}/${FF}`, {
+         headers: {
+           Accept: "application/json"
+         }
+       });
+       if (404 === jF.status || 403 === jF.status) return null;
+       if (!jF.ok) throw new Error(`Failed to download the texture pack (${jF.status})`);
+       return await jF.json()
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L337-L348` → after: `L30-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L30-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/131.js#L30-L32) · [Before (L337-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/131.js#L337-L348)

```diff
-   6206: (CC, DC, lC) => {
-     lC.d(DC, {
-       A: () => bC,
-       B: () => hC,
-       e: () => KC,
-       i: () => AC,
-       k: () => oC,
-       m: () => rC,
-       q: () => cC,
-       u: () => aC,
-       w: () => PC,
-       x: () => vC
+   43665: (FF, jF, pF) => {
+     pF.r(jF), pF.d(jF, {
+       gamePackSource: () => oF
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L350` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/131.js#L34) · [Before (L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/131.js#L350)

```diff
-     const oC = 5;
+     var HF = pF(6262);
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L504-L515` → after: `L38-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L38-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/131.js#L38-L39) · [Before (L504-L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/131.js#L504-L515)

```diff
-         named: [...hC].sort(((CC, DC) => {
-           let [lC] = CC, [oC] = DC;
-           return lC < oC ? -1 : lC > oC ? 1 : 0
-         })).map((CC => {
-           let [DC, lC] = CC;
-           return {
-             name: DC,
-             id: lC
-           }
-         })),
-         aliases: [...kC.values()],
-         layers: cC
+         packKey: async jF => (await (0, HF.i)(FF, jF)).customTexturePackKey,
+         fetchPack: HF.e
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/132.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/132.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7)

#### 1. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/132.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/132.js#L2)

```diff
- export const ids = [132, 134, 155, 156];
+ export const ids = [132];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/132.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/132.js#L4)

```diff
-   6198: (CC, DC, lC) => {
+   6274: (FF, jF, pF) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/132.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/132.js#L6)

```diff
-       d: () => oC.k,
+       e: () => lF,
+       f: () => DF,
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L8` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/132.js#L9) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/132.js#L8)

```diff
-       i: () => oC.u
+       j: () => RF
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L10-L14` → after: `L11-L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L11-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/132.js#L11-L303) · [Before (L10-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/132.js#L10-L14)

```diff
-     var oC = lC(6206);
-     const aC = [!1, !0].flatMap((CC => ["terrain", "liquid", "model"].map((DC => ({
-       strict: CC,
-       program: DC
-     })))))
+     var HF = pF(51),
+       oF = pF(6277),
+       vF = pF(5463),
+       WF = pF(1587),
+       tF = pF(4474),
+       KF = pF(1233),
+       zF = pF.n(KF),
+       CF = pF(1571),
+       qF = pF(2007),
+       gF = pF(6299),
+       iF = pF(1429);
+ 
+     function lF(FF) {
+       let {
+         label: jF,
+         onClick: pF,
+ ... (277 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L16` → after: `L305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/132.js#L305) · [Before (L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/132.js#L16)

```diff
-   7886: (CC, DC, lC) => {
+   8e3: (FF, jF, pF) => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L18-L31` → after: `L307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/132.js#L307) · [Before (L18-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/132.js#L18-L31)

```diff
-       forgetShaderPackActiveHint: () => sC,
-       isOtherApiVersion: () => uC,
-       isShaderPackActive: () => EC,
-       isShaderPackChangePending: () => wC,
-       markShaderPackChangePending: () => nC,
-       pageShaderPackValidationVersion: () => jC,
-       reconcileStoredShaderPackHint: () => BC,
-       removeShaderPack: () => RC,
-       replaceShaderPack: () => yC,
-       saveShaderPack: () => rC,
-       shaderPackNeedsCheck: () => SC,
-       storedPackOutcome: () => xC,
-       storedShaderPackFiles: () => hC,
-       toStoredShaderPack: () => cC
+       default: () => kF
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L33-L48` → after: `L309-L362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L309-L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/132.js#L309-L362) · [Before (L33-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/132.js#L33-L48)

```diff
-     var oC = lC(6206),
-       aC = lC(6198),
-       PC = lC(46),
-       AC = lC(4965),
-       KC = lC(7893),
-       LC = lC(7869);
-     const vC = "shaderPackChangePending";
-     let bC = null;
- 
-     function cC(CC, DC, lC) {
-       return {
-         manifest: CC.manifest,
-         files: (0, oC.A)(CC.files),
-         validation: DC,
-         ...lC && {
-           listing: lC
+     var HF = pF(51),
+       oF = pF(1742),
+       vF = pF(7917),
+       WF = pF(1348),
+       tF = pF(362),
+       KF = pF(1764),
+       zF = pF(1545),
+       CF = pF(1730),
+       qF = pF(1665),
+       gF = pF(1587),
+       iF = pF(1845),
+       lF = pF(3850),
+       sF = pF(3981),
+       ZF = pF(5710),
+       yF = pF(1247),
+       JF = pF(1712),
+ ... (38 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L51-L78` → after: `L365-L812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L365-L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/132.js#L365-L812) · [Before (L51-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/132.js#L51-L78)

```diff
-     }
- 
-     function hC(CC) {
-       return Object.keys(CC.files).map((DC => ({
-         path: DC,
-         source: CC.files[DC]
-       })))
-     }
-     let kC = Promise.resolve();
- 
-     function QC(CC) {
-       const DC = kC.then(CC);
-       return kC = DC.catch((() => {})), DC
-     }
- 
-     function rC(CC, DC) {
- ... (12 more removed lines; see GitHub link above)
+       const xF = (0, QF.p)(KF);
+       return (0, mF.jsxs)("section", {
+         className: "ShaderPackOwnerPanel",
+         children: [(0, mF.jsx)("h2", {
+           className: "ShaderPackSectionTitle",
+           children: WF("general:manage")
+         }), (0, QF.S)(pF, !(null === TF || void 0 === TF || !TF.renderId), Date.now(), WF).map((FF => (0, mF.jsxs)("div", {
+           className: OF()("ShaderPackOwnerNotice", {
+             Warning: "warning" === FF.tone
+           }),
+           children: [(0, mF.jsx)(YF.e, {
+             name: "warning" === FF.tone ? "triangle-exclamation" : "circle-info"
+           }), (0, mF.jsxs)("div", {
+             children: [FF.text, FF.detail && (0, mF.jsx)("pre", {
+               className: "ShaderPackOwnerNoticeDetail",
+               children: FF.detail
+ ... (432 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L91-L222` → after: `L817-L1019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L817-L1019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/132.js#L817-L1019) · [Before (L91-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/132.js#L91-L222)

```diff
-       return null === CC ? {
-         kind: "none",
-         reason: "nothingStored"
-       } : uC(CC) ? {
-         kind: "none",
-         reason: "otherApiVersion"
-       } : !1 !== (null === (lC = CC.validation) || void 0 === lC ? void 0 : lC.ok) || CC.validation.fromRecheck ? null === DC ? {
-         kind: "none",
-         reason: "noCompiler"
-       } : SC(CC, DC) ? {
-         kind: "blocked",
-         messageKey: "shaderPack:failedUnchecked"
-       } : CC.validation.ok ? {
-         kind: "active"
-       } : {
-         kind: "blocked",
- ... (116 more removed lines; see GitHub link above)
+       const {
+         t: jF
+       } = (0, DF.C)(), pF = (0, CF.useNavigatePreserveSearch)(), {
+         packId: vF
+       } = (0, oF.v)(), {
+         userContext: WF,
+         isUserContextUpdating: tF
+       } = (0, yF.c)(), [gF, lF] = (0, HF.useState)(null), [sF, RF] = (0, HF.useState)(null), [hF, bF] = (0, HF.useState)(0), OF = (0, HF.useRef)(0);
+ 
+       function YF() {
+         var FF;
+         null !== (FF = (0, CF.getPreviousLocation)()) && void 0 !== FF && FF.startsWith(QF.P) ? pF(-1) : pF(QF.P)
+       }(0, ZF.b)(YF), (0, VF.e)(), (0, HF.useEffect)((() => {
+         if (tF || void 0 === vF) return;
+         const FF = ++OF.current;
+         RF(null), JF.e.getShaderPack(WF, vF).then((jF => {
+ ... (187 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L225-L231` → after: `L1022-L1059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R1022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L1022-L1059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/132.js#L1022-L1059) · [Before (L225-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/132.js#L225-L231)

```diff
-       return DC.sort(((CC, DC) => cC(CC.path, DC.path))),
-         function(CC) {
-           if (0 === CC.length) return "The pack has no .wgsl files.";
-           if (CC.length > KC) return `The pack has more than ${KC} .wgsl files.`;
-           const DC = new Set;
-           for (const {
-               path: lC
+       return (0, mF.jsx)(gF.f, {
+         tooltipInner: WF.toLocaleString(),
+         children: (0, mF.jsxs)("div", {
+           children: [(0, mF.jsx)("dt", {
+             children: jF
+           }), (0, mF.jsx)("dd", {
+             children: KF
+           })]
+         })
+       })
+     }
+   },
+   6299: (FF, jF, pF) => {
+     pF.d(jF, {
+       e: () => vF,
+       i: () => WF
+ ... (22 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L233-L285` → after: `L1061-L1062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R1061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L1061-L1062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/132.js#L1061-L1062) · [Before (L233-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/132.js#L233-L285)

```diff
-             of CC) {
-             const CC = kC(lC);
-             if (null !== CC) return CC;
-             if (DC.has(lC)) return `The pack has two files at ${lC}.`;
-             DC.add(lC)
-           }
-           return hC(CC) > AC ? `The pack's .wgsl files are over ${AC/1024} KB in total.` : null
-         }(DC) ?? DC
-     }
- 
-     function bC(CC) {
-       const DC = {};
-       for (const lC of CC) DC[lC.path] = lC.source;
-       return DC
-     }
- 
- ... (37 more removed lines; see GitHub link above)
+           })
+         }), [FF])
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/133.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/133.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61)

#### 1. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/133.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/133.js#L2)

```diff
- export const ids = [133, 134, 155];
+ export const ids = [133];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L4-L96` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/133.js#L4) · [Before (L4-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/133.js#L4-L96)

```diff
-   6198: (CC, DC, lC) => {
-     lC.d(DC, {
-       d: () => oC.k,
-       g: () => aC,
-       i: () => oC.u
-     });
-     var oC = lC(6206);
-     const aC = [!1, !0].flatMap((CC => ["terrain", "liquid", "model"].map((DC => ({
-       strict: CC,
-       program: DC
-     })))))
-   },
-   41335: (CC, DC, lC) => {
-     lC.r(DC), lC.d(DC, {
-       ShaderPackPage: () => LC,
-       harnessShaderPackMode: () => hC,
- ... (77 more removed lines; see GitHub link above)
+   6315: (FF, jF, pF) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L101-L106` → after: `L9-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L9-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/133.js#L9-L52) · [Before (L101-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/133.js#L101-L106)

```diff
-     var oC = lC(46);
-     const aC = "shaderPack";
-     async function PC() {
-       var CC;
-       let DC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-       return null !== (CC = await oC.h.getItem(aC, DC)) && void 0 !== CC ? CC : null
+     var HF = pF(51),
+       oF = pF(1665),
+       vF = pF(1314),
+       WF = pF(84),
+       tF = pF(4651),
+       KF = pF(1429);
+ 
+     function zF() {
+       return !(0, WF.isMobile)()
+     }
+ 
+     function CF(FF) {
+       let {
+         disabled: jF,
+         openFolderPicker: pF,
+         onFiles: WF
+ ... (28 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L109` → after: `L55-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L55-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/133.js#L55-L111) · [Before (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/133.js#L109)

```diff
-   7869: (CC, DC, lC) => {
+   6312: (FF, jF, pF) => {
+     pF.d(jF, {
+       c: () => tF,
+       e: () => WF,
+       g: () => vF
+     });
+     var HF = pF(4103);
+     const oF = [FF => FF.strict ? "strict" : "nonStrict", FF => FF.program];
+ 
+     function vF(FF, jF) {
+       let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+       const HF = {};
+       for (const oF in pF) HF[oF] = `\0${oF}\0`;
+       return FF(jF, HF).replace(/\0(\w+)\0/g, ((FF, jF) => pF[jF]))
+     }
+ 
+ ... (41 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L111-L112` → after: `L113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/133.js#L113) · [Before (L111-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/133.js#L111-L112)

```diff
-       loadShaderPackTextures: () => AC,
-       shaderPackTextures: () => KC
+       ShaderPackPublishForm: () => RF
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L114-L116` → after: `L115-L314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L115-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/133.js#L115-L314) · [Before (L114-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/133.js#L114-L116)

```diff
-     var oC = lC(6206);
-     let aC = null,
-       PC = null;
+     var HF = pF(51),
+       oF = pF(7917),
+       vF = pF(185),
+       WF = pF(4112),
+       tF = pF(1550),
+       KF = pF(1665),
+       zF = pF(1920),
+       CF = pF(1247),
+       qF = pF(7943),
+       gF = pF(7947),
+       iF = pF(1712),
+       lF = pF(1314),
+       sF = pF(7960),
+       ZF = pF(7989),
+       yF = pF(7911),
+       JF = pF(1429);
+ ... (184 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L119-L313` → after: `L317-L331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L317-L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/133.js#L317-L331) · [Before (L119-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/133.js#L119-L313)

```diff
-       return PC ??= Promise.all([lC.e(86), lC.e(215)]).then((() => lC(43023))).then((CC => {
-         let {
-           FORMER_BLOCK_IMAGE_NAMES: DC,
-           textureNameToIndex: lC,
-           textureAnimationData: PC
-         } = CC;
-         return aC ??= (0, oC.m)(lC, PC, DC), aC
-       })), PC
-     }
- 
-     function KC() {
-       if (null === aC) throw new Error("Shader pack textures read before loadShaderPackTextures");
-       return aC
-     }
-   },
-   6206: (CC, DC, lC) => {
- ... (179 more removed lines; see GitHub link above)
+       const {
+         t: FF
+       } = (0, lF.C)(), [jF, pF] = FF("shaderPackListing:bloxdhubHelp", {
+         site: hF
+       }).split(hF);
+       return (0, JF.jsxs)("p", {
+         className: "ShaderPackPublishIntro",
+         children: [jF, (0, JF.jsx)("a", {
+           className: "ShaderPackPublishLink",
+           href: oF.i,
+           target: "_blank",
+           rel: "noopener noreferrer",
+           children: oF.c
+         }), pF]
+       })
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/134.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/134.js` (25 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e)

#### 1. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L2` → after: `L3`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR3) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/134.js#L3) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/134.js#L2)

```diff
- export const ids = [134, 155];
+ export const ids = [134];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L4` → after: `L5-L15828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L5-L15828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/134.js#L5-L15828) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/134.js#L4)

```diff
-   7869: (CC, DC, lC) => {
+   7473: function(FF, jF, pF) {
+     var HF;
+     ! function() {
+       var oF, vF = 1e9,
+         WF = {
+           precision: 20,
+           rounding: 4,
+           toExpNeg: -7,
+           toExpPos: 21,
+           LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"
+         },
+         tF = !0,
+         KF = "[DecimalError] ",
+         zF = KF + "Invalid argument: ",
+         CF = KF + "Exponent out of range: ",
+         qF = Math.floor,
+ ... (15808 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L6-L7` → after: `L15830-L19190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR15830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L15830-L19190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/134.js#L15830-L19190) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/134.js#L6-L7)

```diff
-       loadShaderPackTextures: () => AC,
-       shaderPackTextures: () => KC
+       scaleBand: () => oF.e,
+       scaleDiverging: () => qv,
+       scaleDivergingLog: () => gv,
+       scaleDivergingPow: () => lv,
+       scaleDivergingSqrt: () => sv,
+       scaleDivergingSymlog: () => iv,
+       scaleIdentity: () => uj,
+       scaleImplicit: () => zp.d,
+       scaleLinear: () => cj,
+       scaleLog: () => op,
+       scaleOrdinal: () => zp.c,
+       scalePoint: () => oF.g,
+       scalePow: () => lp,
+       scaleQuantile: () => Qp,
+       scaleQuantize: () => mp,
+       scaleRadial: () => yp,
+ ... (3345 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L9-L11` → after: `L19192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR19192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L19192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/134.js#L19192) · [Before (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/134.js#L9-L11)

```diff
-     var oC = lC(6206);
-     let aC = null,
-       PC = null;
+     var HF = pF(7269);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L13-L21` → after: `L19194-L19199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR19194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L19194-L19199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/134.js#L19194-L19199) · [Before (L13-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/134.js#L13-L21)

```diff
-     function AC() {
-       return PC ??= Promise.all([lC.e(86), lC.e(215)]).then((() => lC(43023))).then((CC => {
-         let {
-           FORMER_BLOCK_IMAGE_NAMES: DC,
-           textureNameToIndex: lC,
-           textureAnimationData: PC
-         } = CC;
-         return aC ??= (0, oC.m)(lC, PC, DC), aC
-       })), PC
+     function oF(FF) {
+       return oF = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(FF) {
+         return typeof FF
+       } : function(FF) {
+         return FF && "function" == typeof Symbol && FF.constructor === Symbol && FF !== Symbol.prototype ? "symbol" : typeof FF
+       }, oF(FF)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L24-L25` → after: `L19202-L19221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR19202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L19202-L19221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/134.js#L19202-L19221) · [Before (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/134.js#L24-L25)

```diff
-     function KC() {
-       if (null === aC) throw new Error("Shader pack textures read before loadShaderPackTextures");
+     function vF(FF, jF) {
+       var pF = Object.keys(FF);
+       if (Object.getOwnPropertySymbols) {
+         var HF = Object.getOwnPropertySymbols(FF);
+         jF && (HF = HF.filter((function(jF) {
+           return Object.getOwnPropertyDescriptor(FF, jF).enumerable
+         }))), pF.push.apply(pF, HF)
+       }
+       return pF
+     }
+ 
+     function WF(FF) {
+       for (var jF = 1; jF < arguments.length; jF++) {
+         var pF = null != arguments[jF] ? arguments[jF] : {};
+         jF % 2 ? vF(Object(pF), !0).forEach((function(jF) {
+           tF(FF, jF, pF[jF])
+ ... (4 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L29` → after: `L19301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR19301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L19301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/134.js#L19301) · [Before (L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/134.js#L29)

```diff
-   6206: (CC, DC, lC) => {
+   6436: (FF, jF, pF) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L32` → after: `L19304-L19306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR19304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L19304-L19306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/134.js#L19304-L19306) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/134.js#L32)

```diff
-       B: () => hC,
+       E: () => lF,
+       G: () => iF,
+       J: () => RF,
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L34-L37` → after: `L19308-L19312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR19308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L19308-L19312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/134.js#L19308-L19312) · [Before (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/134.js#L34-L37)

```diff
-       i: () => AC,
-       k: () => oC,
-       m: () => rC,
-       q: () => cC,
+       h: () => YF,
+       l: () => hF,
+       o: () => XF,
+       r: () => DF,
+       s: () => bF,
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L40` → after: `L19315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR19315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L19315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/134.js#L19315) · [Before (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/134.js#L40)

```diff
-       x: () => vC
+       z: () => yF
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L42` → after: `L19317-L19376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR19317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L19317-L19376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/134.js#L19317-L19376) · [Before (L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/134.js#L42)

```diff
-     const oC = 5;
+     var HF = pF(6439),
+       oF = pF.n(HF),
+       vF = pF(6449),
+       WF = pF.n(vF),
+       tF = pF(6456),
+       KF = pF.n(tF),
+       zF = pF(6454),
+       CF = pF.n(zF),
+       qF = pF(6710),
+       gF = pF.n(qF),
+       iF = function(FF) {
+         return 0 === FF ? 0 : FF > 0 ? 1 : -1
+       },
+       lF = function(FF) {
+         return oF()(FF) && FF.indexOf("%") === FF.length - 1
+       },
+ ... (44 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L44-L45` → after: `L19378-L19433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR19378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L19378-L19433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/134.js#L19378-L19433) · [Before (L44-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/134.js#L44-L45)

```diff
-     function aC(CC) {
-       return CC === oC
+     function YF(FF, jF, pF) {
+       return FF && FF.length ? FF.find((function(FF) {
+         return FF && ("function" === typeof jF ? jF(FF) : KF()(FF, jF)) === pF
+       })) : null
+     }
+     var XF = function(FF) {
+         if (!FF || !FF.length) return null;
+         for (var jF = FF.length, pF = 0, HF = 0, oF = 0, vF = 0, WF = 1 / 0, tF = -1 / 0, KF = 0, zF = 0, CF = 0; CF < jF; CF++) pF += KF = FF[CF].cx || 0, HF += zF = FF[CF].cy || 0, oF += KF * zF, vF += KF * KF, WF = Math.min(WF, KF), tF = Math.max(tF, KF);
+         var qF = jF * vF !== pF * pF ? (jF * oF - pF * HF) / (jF * vF - pF * pF) : 0;
+         return {
+           xmin: WF,
+           xmax: tF,
+           a: qF,
+           b: (HF - qF * pF) / jF
+         }
+       },
+ ... (40 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L49` → after: `L19445-L19460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR19445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L19445-L19460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/134.js#L19445-L19460) · [Before (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/134.js#L49)

```diff
-       return [...CC.features]
+       return HF = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(FF) {
+         return typeof FF
+       } : function(FF) {
+         return FF && "function" == typeof Symbol && FF.constructor === Symbol && FF !== Symbol.prototype ? "symbol" : typeof FF
+       }, HF(FF)
+     }
+ 
+     function oF(FF, jF) {
+       var pF = Object.keys(FF);
+       if (Object.getOwnPropertySymbols) {
+         var HF = Object.getOwnPropertySymbols(FF);
+         jF && (HF = HF.filter((function(jF) {
+           return Object.getOwnPropertyDescriptor(FF, jF).enumerable
+         }))), pF.push.apply(pF, HF)
+       }
+       return pF
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L56-L63` → after: `L19464-L19470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR19464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L19464-L19470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/134.js#L19464-L19470) · [Before (L56-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/134.js#L56-L63)

```diff
-       if ("object" !== typeof CC || null === CC || Array.isArray(CC)) return "The pack has no files.";
-       const DC = [];
-       for (const [lC, oC] of Object.entries(CC)) {
-         if ("string" !== typeof oC) return `${lC} isn't text.`;
-         DC.push({
-           path: lC,
-           source: oC
-         })
+       for (var jF = 1; jF < arguments.length; jF++) {
+         var pF = null != arguments[jF] ? arguments[jF] : {};
+         jF % 2 ? oF(Object(pF), !0).forEach((function(jF) {
+           WF(FF, jF, pF[jF])
+         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(FF, Object.getOwnPropertyDescriptors(pF)) : oF(Object(pF)).forEach((function(jF) {
+           Object.defineProperty(FF, jF, Object.getOwnPropertyDescriptor(pF, jF))
+         }))
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L65-L71` → after: `L19472-L19749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR19472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L19472-L19749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/134.js#L19472-L19749) · [Before (L65-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/134.js#L65-L71)

```diff
-       return DC.sort(((CC, DC) => cC(CC.path, DC.path))),
-         function(CC) {
-           if (0 === CC.length) return "The pack has no .wgsl files.";
-           if (CC.length > KC) return `The pack has more than ${KC} .wgsl files.`;
-           const DC = new Set;
-           for (const {
-               path: lC
+       return FF
+     }
+ 
+     function WF(FF, jF, pF) {
+       return (jF = function(FF) {
+         var jF = function(FF, jF) {
+           if ("object" != HF(FF) || !FF) return FF;
+           var pF = FF[Symbol.toPrimitive];
+           if (void 0 !== pF) {
+             var oF = pF.call(FF, jF || "default");
+             if ("object" != HF(oF)) return oF;
+             throw new TypeError("@@toPrimitive must return a primitive value.")
+           }
+           return ("string" === jF ? String : Number)(FF)
+         }(FF, "string");
+         return "symbol" == HF(jF) ? jF : jF + ""
+ ... (262 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L79-L80` → after: `L19752-L19768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR19752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L19752-L19768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/134.js#L19752-L19768) · [Before (L79-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/134.js#L79-L80)

```diff
-           return hC(CC) > AC ? `The pack's .wgsl files are over ${AC/1024} KB in total.` : null
-         }(DC) ?? DC
+         })), pF
+       },
+       dF = function(FF) {
+         var jF = FF && FF.type;
+         return jF && bF[jF] ? bF[jF] : null
+       },
+       nF = function(FF, jF) {
+         return QF(jF).indexOf(FF)
+       }
+   },
+   6748: (FF, jF, pF) => {
+     function HF(FF, jF) {
+       for (var pF in FF)
+         if ({}.hasOwnProperty.call(FF, pF) && (!{}.hasOwnProperty.call(jF, pF) || FF[pF] !== jF[pF])) return !1;
+       for (var HF in jF)
+         if ({}.hasOwnProperty.call(jF, HF) && !{}.hasOwnProperty.call(FF, HF)) return !1;
+ ... (1 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L84-L86` → after: `L19783-L19787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR19783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L19783-L19787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/134.js#L19783-L19787) · [Before (L84-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/134.js#L84-L86)

```diff
-       const DC = {};
-       for (const lC of CC) DC[lC.path] = lC.source;
-       return DC
+       return WF = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(FF) {
+         return typeof FF
+       } : function(FF) {
+         return FF && "function" == typeof Symbol && FF.constructor === Symbol && FF !== Symbol.prototype ? "symbol" : typeof FF
+       }, WF(FF)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L90` → after: `L19791-L19905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR19791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L19791-L19905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/134.js#L19791-L19905) · [Before (L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/134.js#L90)

```diff
-       return CC < DC ? -1 : CC > DC ? 1 : 0
+       var pF = Object.keys(FF);
+       if (Object.getOwnPropertySymbols) {
+         var HF = Object.getOwnPropertySymbols(FF);
+         jF && (HF = HF.filter((function(jF) {
+           return Object.getOwnPropertyDescriptor(FF, jF).enumerable
+         }))), pF.push.apply(pF, HF)
+       }
+       return pF
+     }
+ 
+     function KF(FF) {
+       for (var jF = 1; jF < arguments.length; jF++) {
+         var pF = null != arguments[jF] ? arguments[jF] : {};
+         jF % 2 ? tF(Object(pF), !0).forEach((function(jF) {
+           zF(FF, jF, pF[jF])
+         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(FF, Object.getOwnPropertyDescriptors(pF)) : tF(Object(pF)).forEach((function(jF) {
+ ... (99 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L94-L97` → after: `L19956-L19981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR19956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L19956-L19981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/134.js#L19956-L19981) · [Before (L94-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/134.js#L94-L97)

```diff
-       const DC = new TextEncoder;
-       let lC = 0;
-       for (const {
-           source: oC
+       if ("object" === typeof FF && null !== FF) {
+         var jF = FF.$$typeof;
+         switch (jF) {
+           case HF:
+             switch (FF = FF.type) {
+               case vF:
+               case tF:
+               case WF:
+               case gF:
+               case iF:
+                 return FF;
+               default:
+                 switch (FF = FF && FF.$$typeof) {
+                   case CF:
+                   case zF:
+                   case qF:
+ ... (10 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L99` → after: `L19983-L20008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR19983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L19983-L20008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/134.js#L19983-L20008) · [Before (L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/134.js#L99)

```diff
-         of CC) lC += DC.encode(oC).byteLength;
+       }
+     }
+     pF = Symbol.for("react.module.reference"), jF.isFragment = function(FF) {
+       return yF(FF) === vF
+     }
+   },
+   6731: (FF, jF, pF) => {
+     FF.exports = pF(6739)
+   },
+   6358: (FF, jF, pF) => {
+     function HF(FF) {
+       var jF, pF, oF = "";
+       if ("string" == typeof FF || "number" == typeof FF) oF += FF;
+       else if ("object" == typeof FF)
+         if (Array.isArray(FF)) {
+           var vF = FF.length;
+ ... (10 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L104-L107` → after: `L20072-L20075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR20072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L20072-L20075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/134.js#L20072-L20075) · [Before (L104-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/134.js#L104-L107)

```diff
-       if (!CC.toLowerCase().endsWith(".wgsl")) return `${CC} isn't a .wgsl file.`;
-       if (CC.length > LC) return `A file path is over ${LC} characters.`;
-       if (CC.includes("\\") || /[\u0000-\u001f]/.test(CC)) return `${CC} isn't a valid file path.`;
-       return CC.split("/").some((CC => "" === CC || "." === CC || ".." === CC)) ? `${CC} isn't a valid file path.` : null
+       var jF = FF.copy;
+       return FF.padding = FF.paddingOuter, delete FF.paddingInner, delete FF.paddingOuter, FF.copy = function() {
+         return WF(jF())
+       }, FF
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L112-L188` → after: `L20084-L20091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR20084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L20084-L20091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/134.js#L20084-L20091) · [Before (L112-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/134.js#L112-L188)

```diff
-       let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Map;
-       const oC = new Map;
-       DC.forEach(((CC, DC) => {
-         let {
-           numAnimStates: lC,
-           animStartIdx: aC
-         } = CC;
-         for (let PC = 1; PC < lC; PC++) oC.set(aC + PC - 1, DC)
-       }));
-       const aC = Object.entries(CC),
-         PC = new Map;
-       for (const [rC, yC] of aC) {
-         const CC = QC.exec(rC);
-         "1" === CC?.[2] && PC.set(CC[1], yC + 1)
-       }
-       const AC = CC => {
- ... (61 more removed lines; see GitHub link above)
+       switch (arguments.length) {
+         case 0:
+           break;
+         case 1:
+           this.range(FF);
+           break;
+         default:
+           this.range(jF).domain(FF)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L190-L193` → after: `L20093-L20104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR20093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L20093-L20104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/134.js#L20093-L20104) · [Before (L190-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/134.js#L190-L193)

```diff
-       for (const QC of hC.keys()) kC.delete(QC);
-       for (const [QC, rC] of lC) {
-         const CC = hC.get(rC);
-         void 0 === CC || hC.has(QC) || (hC.set(QC, CC), kC.delete(QC))
+       return this
+     }
+ 
+     function oF(FF, jF) {
+       switch (arguments.length) {
+         case 0:
+           break;
+         case 1:
+           "function" === typeof FF ? this.interpolator(FF) : this.range(FF);
+           break;
+         default:
+           this.domain(FF), "function" === typeof jF ? this.interpolator(jF) : this.range(jF)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L195-L203` → after: `L20106-L20249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR20106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L20106-L20249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/134.js#L20106-L20249) · [Before (L195-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/134.js#L195-L203)

```diff
-       return {
-         named: [...hC].sort(((CC, DC) => {
-           let [lC] = CC, [oC] = DC;
-           return lC < oC ? -1 : lC > oC ? 1 : 0
-         })).map((CC => {
-           let [DC, lC] = CC;
-           return {
-             name: DC,
-             id: lC
+       return this
+     }
+     pF.d(jF, {
+       e: () => oF,
+       i: () => HF
+     })
+   },
+   7430: (FF, jF, pF) => {
+     pF.d(jF, {
+       c: () => CF,
+       d: () => zF
+     });
+     class HF extends Map {
+       constructor(FF) {
+         let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tF;
+         if (super(), Object.defineProperties(this, {
+ ... (128 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L205-L207` → after: `L20251-L20338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR20251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L20251-L20338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/134.js#L20251-L20338) · [Before (L205-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/134.js#L205-L207)

```diff
-         })),
-         aliases: [...kC.values()],
-         layers: cC
+         }(FF)
+       }
+       moveTo(FF, jF) {
+         this._append`M${this._x0=this._x1=+FF},${this._y0=this._y1=+jF}`
+       }
+       closePath() {
+         null !== this._x1 && (this._x1 = this._x0, this._y1 = this._y0, this._append`Z`)
+       }
+       lineTo(FF, jF) {
+         this._append`L${this._x1=+FF},${this._y1=+jF}`
+       }
+       quadraticCurveTo(FF, jF, pF, HF) {
+         this._append`Q${+FF},${+jF},${this._x1=+pF},${this._y1=+HF}`
+       }
+       bezierCurveTo(FF, jF, pF, HF, oF, vF) {
+         this._append`C${+FF},${+jF},${+pF},${+HF},${this._x1=+oF},${this._y1=+vF}`
+ ... (72 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/135.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/135.js` (150 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e)

#### 1. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L1` → after: `L1`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/135.js#L1) · [Before (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/135.js#L1)

```diff
- /*! For license information please see u1vbvt.135.7f20e5ea.chunk.js.LICENSE.txt */
+ /*! For license information please see pvr3rl.135.1e9696b5.chunk.js.LICENSE.txt */
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L5-L34` → after: `L5-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L5-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/135.js#L5-L41) · [Before (L5-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/135.js#L5-L34)

```diff
-   7399: function(CC, DC, lC) {
-     var oC;
-     ! function() {
-       var aC, PC = 1e9,
-         AC = {
-           precision: 20,
-           rounding: 4,
-           toExpNeg: -7,
-           toExpPos: 21,
-           LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"
-         },
-         KC = !0,
-         LC = "[DecimalError] ",
-         vC = LC + "Invalid argument: ",
-         bC = LC + "Exponent out of range: ",
-         cC = Math.floor,
- ... (14 more removed lines; see GitHub link above)
+   7725: (FF, jF, pF) => {
+     pF.r(jF), pF.d(jF, {
+       Graph: () => BF,
+       debug: () => Mp,
+       default: () => Lp,
+       graphlib: () => vF,
+       layout: () => ip,
+       util: () => Tp,
+       version: () => vj
+     });
+     var HF = Object.defineProperty,
+       oF = (FF, jF, pF) => ((FF, jF, pF) => jF in FF ? HF(FF, jF, {
+         enumerable: !0,
+         configurable: !0,
+         writable: !0,
+         value: pF
+ ... (21 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L36-L131` → after: `L43-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L43-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/135.js#L43-L44) · [Before (L36-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/135.js#L36-L131)

```diff
-         for ((LC = vC.length) - (PC = bC.length) < 0 && (PC = LC, oC = bC, bC = vC, vC = oC), lC = 0; PC;) lC = (vC[--PC] = vC[PC] + bC[PC] + lC) / QC | 0, vC[PC] %= QC;
-         for (lC && (vC.unshift(lC), ++aC), LC = vC.length; 0 == vC[--LC];) vC.pop();
-         return DC.d = vC, DC.e = aC, KC ? sC(DC, hC) : DC
-       }
- 
-       function RC(CC, DC, lC) {
-         if (CC !== ~~CC || CC < DC || CC > lC) throw Error(vC + CC)
-       }
- 
-       function EC(CC) {
-         var DC, lC, oC, aC = CC.length - 1,
-           PC = "",
-           AC = CC[0];
-         if (aC > 0) {
-           for (PC += AC, DC = 1; DC < aC; DC++)(lC = 7 - (oC = CC[DC] + "").length) && (PC += jC(lC)), PC += oC;
-           (lC = 7 - (oC = (AC = CC[DC]) + "").length) && (PC += jC(lC))
- ... (80 more removed lines; see GitHub link above)
+         isDirected() {
+           return this._isDirected
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L133-L139` → after: `L46-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L46-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/135.js#L46-L47) · [Before (L133-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/135.js#L133-L139)

```diff
-         return CC && DC > lC ? DC : lC
-       }, iC.squareRoot = iC.sqrt = function() {
-         var CC, DC, lC, oC, aC, PC, AC, vC = this,
-           bC = vC.constructor;
-         if (vC.s < 1) {
-           if (!vC.s) return new bC(0);
-           throw Error(LC + "NaN")
+         isMultigraph() {
+           return this._isMultigraph
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L141-L160` → after: `L49-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L49-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/135.js#L49-L50) · [Before (L141-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/135.js#L141-L160)

```diff
-         for (CC = wC(vC), KC = !1, 0 == (aC = Math.sqrt(+vC)) || aC == 1 / 0 ? (((DC = EC(vC.d)).length + CC) % 2 == 0 && (DC += "0"), aC = Math.sqrt(DC), CC = cC((CC + 1) / 2) - (CC < 0 || CC % 2), oC = new bC(DC = aC == 1 / 0 ? "1e" + CC : (DC = aC.toExponential()).slice(0, DC. … [truncated]
-           if (oC = (PC = oC).plus(xC(vC, PC, AC + 2)).times(.5), EC(PC.d).slice(0, AC) === (DC = EC(oC.d)).slice(0, AC)) {
-             if (DC = DC.slice(AC - 3, AC + 1), aC == AC && "4999" == DC) {
-               if (sC(PC, lC + 1, 0), PC.times(PC).eq(vC)) {
-                 oC = PC;
-                 break
-               }
-             } else if ("9999" != DC) break;
-             AC += 4
-           } return KC = !0, sC(oC, lC)
-       }, iC.times = iC.mul = function(CC) {
-         var DC, lC, oC, aC, PC, AC, LC, vC, bC, cC = this,
-           hC = cC.constructor,
-           kC = cC.d,
-           rC = (CC = new hC(CC)).d;
-         if (!cC.s || !CC.s) return new hC(0);
- ... (4 more removed lines; see GitHub link above)
+         isCompound() {
+           return this._isCompound
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L162-L189` → after: `L52-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L52-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/135.js#L52-L53) · [Before (L162-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/135.js#L162-L189)

```diff
-         for (; !PC[--AC];) PC.pop();
-         return DC ? ++lC : PC.shift(), CC.d = PC, CC.e = lC, KC ? sC(CC, hC.precision) : CC
-       }, iC.toDecimalPlaces = iC.todp = function(CC, DC) {
-         var lC = this,
-           oC = lC.constructor;
-         return lC = new oC(lC), void 0 === CC ? lC : (RC(CC, 0, PC), void 0 === DC ? DC = oC.rounding : RC(DC, 0, 8), sC(lC, CC + wC(lC) + 1, DC))
-       }, iC.toExponential = function(CC, DC) {
-         var lC, oC = this,
-           aC = oC.constructor;
-         return void 0 === CC ? lC = UC(oC, !0) : (RC(CC, 0, PC), void 0 === DC ? DC = aC.rounding : RC(DC, 0, 8), lC = UC(oC = sC(new aC(oC), CC + 1, DC), !0, CC + 1)), lC
-       }, iC.toFixed = function(CC, DC) {
-         var lC, oC, aC = this,
-           AC = aC.constructor;
-         return void 0 === CC ? UC(aC) : (RC(CC, 0, PC), void 0 === DC ? DC = AC.rounding : RC(DC, 0, 8), lC = UC((oC = sC(new AC(aC), CC + wC(aC) + 1, DC)).abs(), !1, CC + wC(oC) + 1), aC.isneg() && !aC.isZero() ? "-" + lC : lC)
-       }, iC.toInteger = iC.toint = function() {
-         var CC = this,
- ... (12 more removed lines; see GitHub link above)
+         setGraph(FF) {
+           return this._label = FF, this
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L191-L218` → after: `L55-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L55-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/135.js#L55-L56) · [Before (L191-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/135.js#L191-L218)

```diff
-         if (bC.eq(aC)) return bC;
-         if (oC = hC.precision, CC.eq(aC)) return sC(bC, oC);
-         if (vC = (DC = CC.e) >= (lC = CC.d.length - 1), AC = bC.s, vC) {
-           if ((lC = kC < 0 ? -kC : kC) <= rC) {
-             for (PC = new hC(aC), DC = Math.ceil(oC / 7 + 4), KC = !1; lC % 2 && TC((PC = PC.times(bC)).d, DC), 0 !== (lC = cC(lC / 2));) TC((bC = bC.times(bC)).d, DC);
-             return KC = !0, CC.s < 0 ? new hC(aC).div(PC) : sC(PC, oC)
-           }
-         } else if (AC < 0) throw Error(LC + "NaN");
-         return AC = AC < 0 && 1 & CC.d[Math.max(DC, lC)] ? -1 : 1, bC.s = 1, KC = !1, PC = CC.times(SC(bC, oC + 12)), KC = !0, (PC = nC(PC)).s = AC, PC
-       }, iC.toPrecision = function(CC, DC) {
-         var lC, oC, aC = this,
-           AC = aC.constructor;
-         return void 0 === CC ? oC = UC(aC, (lC = wC(aC)) <= AC.toExpNeg || lC >= AC.toExpPos) : (RC(CC, 1, PC), void 0 === DC ? DC = AC.rounding : RC(DC, 0, 8), oC = UC(aC = sC(new AC(aC), CC, DC), CC <= (lC = wC(aC)) || lC <= AC.toExpNeg, CC)), oC
-       }, iC.toSignificantDigits = iC.tosd = function(CC, DC) {
-         var lC = this.constructor;
-         return void 0 === CC ? (CC = lC.precision, DC = lC.rounding) : (RC(CC, 1, PC), void 0 === DC ? DC = lC.rounding : RC(DC, 0, 8)), sC(new lC(this), CC, DC)
- ... (12 more removed lines; see GitHub link above)
+         graph() {
+           return this._label
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L220-L229` → after: `L58-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L58-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/135.js#L58-L59) · [Before (L220-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/135.js#L220-L229)

```diff
- 
-         function DC(CC, DC, lC, oC) {
-           var aC, PC;
-           if (lC != oC) PC = lC > oC ? 1 : -1;
-           else
-             for (aC = PC = 0; aC < lC; aC++)
-               if (CC[aC] != DC[aC]) {
-                 PC = CC[aC] > DC[aC] ? 1 : -1;
-                 break
-               } return PC
+         setDefaultNodeLabel(FF) {
+           return this._defaultNodeLabelFn = "function" != typeof FF ? () => FF : FF, this
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L231-L234` → after: `L61-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L61-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/135.js#L61-L68) · [Before (L231-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/135.js#L231-L234)

```diff
- 
-         function lC(CC, DC, lC) {
-           for (var oC = 0; lC--;) CC[lC] -= oC, oC = CC[lC] < DC[lC] ? 1 : 0, CC[lC] = oC * QC + CC[lC] - DC[lC];
-           for (; !CC[0] && CC.length > 1;) CC.shift()
+         nodeCount() {
+           return this._nodeCount
+         }
+         nodes() {
+           return Object.keys(this._nodes)
+         }
+         sources() {
+           return this.nodes().filter((FF => 0 === Object.keys(this._in[FF]).length))
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L236-L247` → after: `L70-L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L70-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/135.js#L70-L98) · [Before (L236-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/135.js#L236-L247)

```diff
-         return function(oC, aC, PC, AC) {
-           var KC, vC, bC, cC, hC, kC, rC, yC, iC, XC, RC, EC, xC, nC, uC, jC, SC, BC, ZC = oC.constructor,
-             UC = oC.s == aC.s ? 1 : -1,
-             TC = oC.d,
-             dC = aC.d;
-           if (!oC.s) return new ZC(oC);
-           if (!aC.s) throw Error(LC + "Division by zero");
-           for (vC = oC.e - aC.e, SC = dC.length, uC = TC.length, yC = (rC = new ZC(UC)).d = [], bC = 0; dC[bC] == (TC[bC] || 0);) ++bC;
-           if (dC[bC] > (TC[bC] || 0) && --vC, (EC = null == PC ? PC = ZC.precision : AC ? PC + (wC(oC) - wC(aC)) + 1 : PC) < 0) return new ZC(0);
-           if (EC = EC / 7 + 2 | 0, bC = 0, 1 == SC)
-             for (cC = 0, dC = dC[0], EC++;
-               (bC < uC || cC) && EC--; bC++) xC = cC * QC + (TC[bC] || 0), yC[bC] = xC / dC | 0, cC = xC % dC | 0;
+         sinks() {
+           return this.nodes().filter((FF => 0 === Object.keys(this._out[FF]).length))
+         }
+         setNodes(FF, jF) {
+           return FF.forEach((FF => {
+             void 0 !== jF ? this.setNode(FF, jF) : this.setNode(FF)
+           })), this
+         }
+         setNode(FF, jF) {
+           return FF in this._nodes ? (arguments.length > 1 && (this._nodes[FF] = jF), this) : (this._nodes[FF] = arguments.length > 1 ? jF : this._defaultNodeLabelFn(FF), this._isCompound && (this._parent[FF] = "\0", this._children[FF] = {}, this._children["\0"][FF] = !0), this._ … [truncated]
+         }
+         node(FF) {
+           return this._nodes[FF]
+         }
+         hasNode(FF) {
+           return FF in this._nodes
+ ... (13 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L249-L253` → after: `L100-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L100-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/135.js#L100-L102) · [Before (L249-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/135.js#L249-L253)

```diff
-             for ((cC = QC / (dC[0] + 1) | 0) > 1 && (dC = CC(dC, cC), TC = CC(TC, cC), SC = dC.length, uC = TC.length), nC = SC, XC = (iC = TC.slice(0, SC)).length; XC < SC;) iC[XC++] = 0;
-             (BC = dC.slice()).unshift(0), jC = dC[0], dC[1] >= QC / 2 && ++jC;
-             do {
-               cC = 0, (KC = DC(dC, iC, SC, XC)) < 0 ? (RC = iC[0], SC != XC && (RC = RC * QC + (iC[1] || 0)), (cC = RC / jC | 0) > 1 ? (cC >= QC && (cC = QC - 1), 1 == (KC = DC(hC = CC(dC, cC), iC, kC = hC.length, XC = iC.length)) && (cC--, lC(hC, SC < kC ? BC : dC, kC))) : (0 == … [truncated]
-             } while ((nC++ < uC || void 0 !== iC[0]) && EC--)
+             for (let pF = jF += ""; void 0 !== pF; pF = this.parent(pF))
+               if (pF === FF) throw new Error("Setting " + jF + " as parent of " + FF + " would create a cycle");
+             this.setNode(jF)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L255` → after: `L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/135.js#L104) · [Before (L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/135.js#L255)

```diff
-           return yC[0] || yC.shift(), rC.e = vC, sC(rC, AC ? PC + wC(rC) + 1 : PC)
+           return this.setNode(FF), this._removeFromParentsChildList(FF), this._parent[FF] = jF, this._children[jF][FF] = !0, this
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L257-L270` → after: `L106-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L106-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/135.js#L106-L109) · [Before (L257-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/135.js#L257-L270)

```diff
-       }();
- 
-       function nC(CC, DC) {
-         var lC, oC, PC, AC, LC, vC = 0,
-           cC = 0,
-           kC = CC.constructor,
-           QC = kC.precision;
-         if (wC(CC) > 16) throw Error(bC + wC(CC));
-         if (!CC.s) return new kC(aC);
-         for (null == DC ? (KC = !1, LC = QC) : LC = DC, AC = new kC(.03125); CC.abs().gte(.1);) CC = CC.times(AC), cC += 5;
-         for (LC += Math.log(hC(2, cC)) / Math.LN10 * 2 + 5 | 0, lC = oC = PC = new kC(aC), kC.precision = LC;;) {
-           if (oC = sC(oC.times(CC), LC), lC = lC.times(++vC), EC((AC = PC.plus(xC(oC, lC, LC))).d).slice(0, LC) === EC(PC.d).slice(0, LC)) {
-             for (; cC--;) PC = sC(PC.times(PC), LC);
-             return kC.precision = QC, null == DC ? (KC = !0, sC(PC, QC)) : PC
+         parent(FF) {
+           if (this._isCompound) {
+             let jF = this._parent[FF];
+             if ("\0" !== jF) return jF
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L274-L304` → after: `L112-L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L112-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/135.js#L112-L121) · [Before (L274-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/135.js#L274-L304)

```diff
-       }
- 
-       function wC(CC) {
-         for (var DC = 7 * CC.e, lC = CC.d[0]; lC >= 10; lC /= 10) DC++;
-         return DC
-       }
- 
-       function uC(CC, DC, lC) {
-         if (DC > CC.LN10.sd()) throw KC = !0, lC && (CC.precision = lC), Error(LC + "LN10 precision limit exceeded");
-         return sC(new CC(CC.LN10), DC)
-       }
- 
-       function jC(CC) {
-         for (var DC = ""; CC--;) DC += "0";
-         return DC
-       }
- ... (15 more removed lines; see GitHub link above)
+         children() {
+           let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "\0";
+           if (this._isCompound) {
+             let jF = this._children[FF];
+             if (jF) return Object.keys(jF)
+           } else {
+             if ("\0" === FF) return this.nodes();
+             if (this.hasNode(FF)) return []
+           }
+           return []
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L306-L330` → after: `L123-L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L123-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/135.js#L123-L125) · [Before (L306-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/135.js#L306-L330)

```diff
-       }
- 
-       function BC(CC, DC) {
-         var lC, oC, aC;
-         for ((lC = DC.indexOf(".")) > -1 && (DC = DC.replace(".", "")), (oC = DC.search(/e/i)) > 0 ? (lC < 0 && (lC = oC), lC += +DC.slice(oC + 1), DC = DC.substring(0, oC)) : lC < 0 && (lC = DC.length), oC = 0; 48 === DC.charCodeAt(oC);) ++oC;
-         for (aC = DC.length; 48 === DC.charCodeAt(aC - 1);) --aC;
-         if (DC = DC.slice(oC, aC)) {
-           if (aC -= oC, lC = lC - oC - 1, CC.e = cC(lC / 7), CC.d = [], oC = (lC + 1) % 7, lC < 0 && (oC += 7), oC < aC) {
-             for (oC && CC.d.push(+DC.slice(0, oC)), aC -= 7; oC < aC;) CC.d.push(+DC.slice(oC, oC += 7));
-             oC = 7 - (DC = DC.slice(oC)).length
-           } else oC -= aC;
-           for (; oC--;) DC += "0";
-           if (CC.d.push(+DC), KC && (CC.e > yC || CC.e < -yC)) throw Error(bC + lC)
-         } else CC.s = 0, CC.e = 0, CC.d = [0];
-         return CC
-       }
- ... (9 more removed lines; see GitHub link above)
+         predecessors(FF) {
+           let jF = this._preds[FF];
+           if (jF) return Object.keys(jF)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L332-L340` → after: `L127-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L127-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/135.js#L127-L138) · [Before (L332-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/135.js#L332-L340)

```diff
-         if (void 0 !== lC && (LC = kC / (PC = hC(10, AC - aC - 1)) % 10 | 0, vC = DC < 0 || void 0 !== iC[rC + 1] || kC % PC, vC = lC < 4 ? (LC || vC) && (0 == lC || lC == (CC.s < 0 ? 3 : 2)) : LC > 5 || 5 == LC && (4 == lC || vC || 6 == lC && (oC > 0 ? aC > 0 ? kC / hC(10, AC -  … [truncated]
-         if (0 == oC ? (iC.length = rC, PC = 1, rC--) : (iC.length = rC + 1, PC = hC(10, 7 - oC), iC[rC] = aC > 0 ? (kC / hC(10, AC - aC) % hC(10, aC) | 0) * PC : 0), vC)
-           for (;;) {
-             if (0 == rC) {
-               (iC[0] += PC) == QC && (iC[0] = 1, ++CC.e);
-               break
-             }
-             if (iC[rC] += PC, iC[rC] != QC) break;
-             iC[rC--] = 0, PC = 1
+         successors(FF) {
+           let jF = this._sucs[FF];
+           if (jF) return Object.keys(jF)
+         }
+         neighbors(FF) {
+           let jF = this.predecessors(FF);
+           if (jF) {
+             let pF = new Set(jF),
+               HF = this.successors(FF);
+             if (HF)
+               for (let FF of HF) pF.add(FF);
+             return Array.from(pF.values())
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L361-L365` → after: `L141-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L141-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/135.js#L141-L218) · [Before (L361-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/135.js#L361-L365)

```diff
-         for (cC && (lC = vC, vC = hC, hC = lC, DC.s = -DC.s), LC = vC.length, aC = hC.length - LC; aC > 0; --aC) vC[LC++] = 0;
-         for (aC = hC.length; aC > AC;) {
-           if (vC[--aC] < hC[aC]) {
-             for (PC = aC; PC && 0 === vC[--PC];) vC[PC] = QC - 1;
-             --vC[PC], vC[aC] += QC
+         isLeaf(FF) {
+           var jF;
+           let pF;
+           return pF = this.isDirected() ? this.successors(FF) : this.neighbors(FF), 0 === (null != (jF = null == pF ? void 0 : pF.length) ? jF : 0)
+         }
+         filterNodes(FF) {
+           let jF = new this.constructor({
+             directed: this._isDirected,
+             multigraph: this._isMultigraph,
+             compound: this._isCompound
+           });
+           jF.setGraph(this.graph()), Object.entries(this._nodes).forEach((pF => {
+             let [HF, oF] = pF;
+             FF(HF) && jF.setNode(HF, oF)
+           })), Object.values(this._edgeObjs).forEach((FF => {
+             jF.hasNode(FF.v) && jF.hasNode(FF.w) && jF.setEdge(FF, this.edge(FF))
+ ... (62 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L367` → after: `L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/135.js#L220) · [Before (L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/135.js#L367)

```diff
-           vC[aC] -= hC[aC]
+           return this
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L369-L372` → after: `L222-L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L222-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/135.js#L222-L242) · [Before (L369-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/135.js#L369-L372)

```diff
-         for (; 0 === vC[--LC];) vC.pop();
-         for (; 0 === vC[0]; vC.shift()) --oC;
-         return vC[0] ? (DC.d = vC, DC.e = oC, KC ? sC(DC, rC) : DC) : new kC(0)
-       }
+         inEdges(FF, jF) {
+           return this.isDirected() ? this.filterEdges(this._in[FF], FF, jF) : this.nodeEdges(FF, jF)
+         }
+         outEdges(FF, jF) {
+           return this.isDirected() ? this.filterEdges(this._out[FF], FF, jF) : this.nodeEdges(FF, jF)
+         }
+         nodeEdges(FF, jF) {
+           if (FF in this._nodes) return this.filterEdges({
+             ...this._in[FF],
+             ...this._out[FF]
+           }, FF, jF)
+         }
+         _removeFromParentsChildList(FF) {
+           delete this._children[this._parent[FF]][FF]
+         }
+         filterEdges(FF, jF, pF) {
+ ... (5 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L374-L379` → after: `L244-L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L244-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/135.js#L244-L246) · [Before (L374-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/135.js#L374-L379)

```diff
-       function UC(CC, DC, lC) {
-         var oC, aC = wC(CC),
-           PC = EC(CC.d),
-           AC = PC.length;
-         return DC ? (lC && (oC = lC - AC) > 0 ? PC = PC.charAt(0) + "." + PC.slice(1) + jC(oC) : AC > 1 && (PC = PC.charAt(0) + "." + PC.slice(1)), PC = PC + (aC < 0 ? "e" : "e+") + aC) : aC < 0 ? (PC = "0." + jC(-aC - 1) + PC, lC && (oC = lC - AC) > 0 && (PC += jC(oC))) : aC >=  … [truncated]
-       }
+     function zF(FF, jF) {
+       FF[jF] ? FF[jF]++ : FF[jF] = 1
+     }
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L381-L383` → after: `L248-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L248-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/135.js#L248-L250) · [Before (L381-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/135.js#L381-L383)

```diff
-       function TC(CC, DC) {
-         if (CC.length > DC) return CC.length = DC, !0
-       }
+     function CF(FF, jF) {
+       void 0 !== FF[jF] && !--FF[jF] && delete FF[jF]
+     }
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L385-L396` → after: `L252-L257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L252-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/135.js#L252-L257) · [Before (L385-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/135.js#L385-L396)

```diff
-       function dC(CC) {
-         if (!CC || "object" !== typeof CC) throw Error(LC + "Object expected");
-         var DC, lC, oC, aC = ["precision", 1, PC, "rounding", 0, 8, "toExpNeg", -1 / 0, 0, "toExpPos", 0, 1 / 0];
-         for (DC = 0; DC < aC.length; DC += 3)
-           if (void 0 !== (oC = CC[lC = aC[DC]])) {
-             if (!(cC(oC) === oC && oC >= aC[DC + 1] && oC <= aC[DC + 2])) throw Error(vC + lC + ": " + oC);
-             this[lC] = oC
-           } if (void 0 !== (oC = CC[lC = "LN10"])) {
-           if (oC != Math.LN10) throw Error(vC + lC + ": " + oC);
-           this[lC] = new this(oC)
-         }
-         return this
+     function qF(FF, jF, pF, HF) {
+       let oF = "" + jF,
+         vF = "" + pF;
+       if (!FF && oF > vF) {
+         let FF = oF;
+         oF = vF, vF = FF
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L398-L399` → after: `L259-L260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L259-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/135.js#L259-L260) · [Before (L398-L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/135.js#L398-L399)

```diff
-       AC = function CC(DC) {
-         var lC, oC, aC;
+       return oF + "\x01" + vF + "\x01" + (void 0 === HF ? "\0" : HF)
+     }
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L401-L435` → after: `L262-L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L262-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/135.js#L262-L264) · [Before (L401-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/135.js#L401-L435)

```diff
-         function PC(CC) {
-           var DC = this;
-           if (!(DC instanceof PC)) return new PC(CC);
-           if (DC.constructor = PC, CC instanceof PC) return DC.s = CC.s, DC.e = CC.e, void(DC.d = (CC = CC.d) ? CC.slice() : CC);
-           if ("number" === typeof CC) {
-             if (0 * CC !== 0) throw Error(vC + CC);
-             if (CC > 0) DC.s = 1;
-             else {
-               if (!(CC < 0)) return DC.s = 0, DC.e = 0, void(DC.d = [0]);
-               CC = -CC, DC.s = -1
-             }
-             return CC === ~~CC && CC < 1e7 ? (DC.e = 0, void(DC.d = [CC])) : BC(DC, CC.toString())
-           }
-           if ("string" !== typeof CC) throw Error(vC + CC);
-           if (45 === CC.charCodeAt(0) ? (CC = CC.slice(1), DC.s = -1) : DC.s = 1, !kC.test(CC)) throw Error(vC + CC);
-           BC(DC, CC)
- ... (19 more removed lines; see GitHub link above)
+     function gF(FF, jF) {
+       return qF(FF, jF.v, jF.w, jF.name)
+     }
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L438-L443` → after: `L267-L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L267-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/135.js#L267-L277) · [Before (L438-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/135.js#L438-L443)

```diff
-       var DC = -1,
-         lC = null == CC ? 0 : CC.length;
-       for (this.clear(); ++DC < lC;) {
-         var oC = CC[DC];
-         this.set(oC[0], oC[1])
-       }
+       let jF = {
+           options: {
+             directed: FF.isDirected(),
+             multigraph: FF.isMultigraph(),
+             compound: FF.isCompound()
+           },
+           nodes: lF(FF),
+           edges: sF(FF)
+         },
+         pF = FF.graph();
+       return void 0 !== pF && (jF.value = structuredClone(pF)), jF
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L455-L460` → after: `L281-L288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L281-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/135.js#L281-L288) · [Before (L455-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/135.js#L455-L460)

```diff
-       var DC = -1,
-         lC = null == CC ? 0 : CC.length;
-       for (this.clear(); ++DC < lC;) {
-         var oC = CC[DC];
-         this.set(oC[0], oC[1])
-       }
+       return FF.nodes().map((jF => {
+         let pF = FF.node(jF),
+           HF = FF.parent(jF),
+           oF = {
+             v: jF
+           };
+         return void 0 !== pF && (oF.value = pF), void 0 !== HF && (oF.parent = HF), oF
+       }))
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L476-L481` → after: `L292-L299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L292-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/135.js#L292-L299) · [Before (L476-L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/135.js#L476-L481)

```diff
-       var DC = -1,
-         lC = null == CC ? 0 : CC.length;
-       for (this.clear(); ++DC < lC;) {
-         var oC = CC[DC];
-         this.set(oC[0], oC[1])
-       }
+       return FF.edges().map((jF => {
+         let pF = FF.edge(jF),
+           HF = {
+             v: jF.v,
+             w: jF.w
+           };
+         return void 0 !== jF.name && (HF.name = jF.name), void 0 !== pF && (HF.value = pF), HF
+       }))
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L499-L501` → after: `L303-L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L303-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/135.js#L303-L312) · [Before (L499-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/135.js#L499-L501)

```diff
-       var DC = -1,
-         lC = null == CC ? 0 : CC.length;
-       for (this.__data__ = new oC; ++DC < lC;) this.add(CC[DC])
+       let jF = new KF(FF.options);
+       return void 0 !== FF.value && jF.setGraph(FF.value), FF.nodes.forEach((FF => {
+         jF.setNode(FF.v, FF.value), FF.parent && jF.setParent(FF.v, FF.parent)
+       })), FF.edges.forEach((FF => {
+         jF.setEdge({
+           v: FF.v,
+           w: FF.w,
+           name: FF.name
+         }, FF.value)
+       })), jF
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L503-L511` → after: `L314-L335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L314-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/135.js#L314-L335) · [Before (L503-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/135.js#L503-L511)

```diff
-     AC.prototype.add = AC.prototype.push = aC, AC.prototype.has = PC, CC.exports = AC
-   },
-   6775: (CC, DC, lC) => {
-     var oC = lC(6505),
-       aC = lC(6777),
-       PC = lC(6781),
-       AC = lC(6788),
-       KC = lC(6790),
-       LC = lC(6799);
+     tF({}, {
+       read: () => ZF,
+       write: () => iF
+     });
+     var yF = {};
+     tF(yF, {
+       CycleException: () => MF,
+       bellmanFord: () => RF,
+       components: () => DF,
+       dijkstra: () => OF,
+       dijkstraAll: () => YF,
+       findCycles: () => QF,
+       floydWarshall: () => IF,
+       isAcyclic: () => LF,
+       postorder: () => VF,
+       preorder: () => EF,
+ ... (6 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L513-L515` → after: `L337-L378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L337-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/135.js#L337-L378) · [Before (L513-L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/135.js#L513-L515)

```diff
-     function vC(CC) {
-       var DC = this.__data__ = new oC(CC);
-       this.size = DC.size
+     function RF(FF, jF, pF, HF) {
+       return function(FF, jF, pF, HF) {
+         let oF, vF = {},
+           WF = 0,
+           tF = FF.nodes(),
+           KF = function(FF) {
+             let jF = vF[FF.v],
+               HF = vF[FF.w];
+             if (!jF || !HF) return;
+             let WF = pF(FF);
+             jF.distance + WF < HF.distance && (vF[FF.w] = {
+               distance: jF.distance + WF,
+               predecessor: FF.v
+             }, oF = !0)
+           },
+           zF = function() {
+ ... (26 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L517-L541` → after: `L380-L387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L380-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/135.js#L380-L387) · [Before (L517-L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/135.js#L517-L541)

```diff
-     vC.prototype.clear = aC, vC.prototype.delete = PC, vC.prototype.get = AC, vC.prototype.has = KC, vC.prototype.set = LC, CC.exports = vC
-   },
-   6333: (CC, DC, lC) => {
-     var oC = lC(6294).Symbol;
-     CC.exports = oC
-   },
-   6867: (CC, DC, lC) => {
-     var oC = lC(6294).Uint8Array;
-     CC.exports = oC
-   },
-   6996: (CC, DC, lC) => {
-     var oC = lC(6451)(lC(6294), "WeakMap");
-     CC.exports = oC
-   },
-   7124: CC => {
-     CC.exports = function(CC, DC, lC) {
- ... (9 more removed lines; see GitHub link above)
+ 
+     function DF(FF) {
+       let jF, pF = {},
+         HF = [];
+ 
+       function oF(HF) {
+         var vF, WF;
+         HF in pF || (pF[HF] = !0, jF.push(HF), null == (vF = FF.successors(HF)) || vF.forEach(oF), null == (WF = FF.predecessors(HF)) || WF.forEach(oF))
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L543` → after: `L389-L391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L389-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/135.js#L389-L391) · [Before (L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/135.js#L543)

```diff
-       return CC.apply(DC, lC)
+       return FF.nodes().forEach((function(FF) {
+         jF = [], oF(FF), jF.length && HF.push(jF)
+       })), HF
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L545-L550` → after: `L393-L491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L393-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/135.js#L393-L491) · [Before (L545-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/135.js#L545-L550)

```diff
-   },
-   7465: CC => {
-     CC.exports = function(CC, DC) {
-       for (var lC = -1, oC = null == CC ? 0 : CC.length; ++lC < oC;)
-         if (!DC(CC[lC], lC, CC)) return !1;
-       return !0
+     var hF = class {
+         constructor() {
+           this._arr = [], this._keyIndices = {}
+         }
+         size() {
+           return this._arr.length
+         }
+         keys() {
+           return this._arr.map((FF => FF.key))
+         }
+         has(FF) {
+           return FF in this._keyIndices
+         }
+         priority(FF) {
+           let jF = this._keyIndices[FF];
+           if (void 0 !== jF) return this._arr[jF].priority
+ ... (83 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L552-L559` → after: `L493-L497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L493-L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/135.js#L493-L497) · [Before (L552-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/135.js#L552-L559)

```diff
-   },
-   6904: CC => {
-     CC.exports = function(CC, DC) {
-       for (var lC = -1, oC = null == CC ? 0 : CC.length, aC = 0, PC = []; ++lC < oC;) {
-         var AC = CC[lC];
-         DC(AC, lC, CC) && (PC[aC++] = AC)
-       }
-       return PC
+ 
+     function YF(FF, jF, pF) {
+       return FF.nodes().reduce((function(HF, oF) {
+         return HF[oF] = OF(FF, oF, jF, pF), HF
+       }), {})
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L561-L565` → after: `L499-L534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L499-L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/135.js#L499-L534) · [Before (L561-L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/135.js#L561-L565)

```diff
-   },
-   7187: (CC, DC, lC) => {
-     var oC = lC(7195);
-     CC.exports = function(CC, DC) {
-       return !!(null == CC ? 0 : CC.length) && oC(CC, DC, 0) > -1
+ 
+     function XF(FF) {
+       let jF = 0,
+         pF = [],
+         HF = {},
+         oF = [];
+ 
+       function vF(WF) {
+         var tF;
+         let KF = HF[WF] = {
+           onStack: !0,
+           lowlink: jF,
+           index: jF++
+         };
+         if (pF.push(WF), null == (tF = FF.successors(WF)) || tF.forEach((function(FF) {
+             if (FF in HF) {
+ ... (20 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L567-L572` → after: `L536-L542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L536-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/135.js#L536-L542) · [Before (L567-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/135.js#L567-L572)

```diff
-   },
-   7218: CC => {
-     CC.exports = function(CC, DC, lC) {
-       for (var oC = -1, aC = null == CC ? 0 : CC.length; ++oC < aC;)
-         if (lC(DC, CC[oC])) return !0;
-       return !1
+ 
+     function QF(FF) {
+       return XF(FF).filter((function(jF) {
+         var pF;
+         let HF = jF[0];
+         return !!HF && (jF.length > 1 || 1 === jF.length && (null != (pF = FF.outEdges(HF, HF)) ? pF : []).length > 0)
+       }))
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L574-L592` → after: `L544-L586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L544-L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/135.js#L544-L586) · [Before (L574-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/135.js#L574-L592)

```diff
-   },
-   6913: (CC, DC, lC) => {
-     var oC = lC(6917),
-       aC = lC(6739),
-       PC = lC(6363),
-       AC = lC(6921),
-       KC = lC(6701),
-       LC = lC(6933),
-       vC = Object.prototype.hasOwnProperty;
-     CC.exports = function(CC, DC) {
-       var lC = PC(CC),
-         bC = !lC && aC(CC),
-         cC = !lC && !bC && AC(CC),
-         hC = !lC && !bC && !cC && LC(CC),
-         kC = lC || bC || cC || hC,
-         QC = kC ? oC(CC.length, String) : [],
- ... (3 more removed lines; see GitHub link above)
+     var mF = () => 1;
+ 
+     function IF(FF, jF, pF) {
+       return function(FF, jF, pF) {
+         let HF = {},
+           oF = FF.nodes();
+         return oF.forEach((function(FF) {
+           let vF = {};
+           HF[FF] = vF, vF[FF] = {
+             distance: 0,
+             predecessor: ""
+           }, oF.forEach((function(jF) {
+             FF !== jF && (vF[jF] = {
+               distance: Number.POSITIVE_INFINITY,
+               predecessor: ""
+             })
+ ... (27 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L594-L597` → after: `L588-L602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L588-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/135.js#L588-L602) · [Before (L594-L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/135.js#L594-L597)

```diff
-   },
-   6609: CC => {
-     CC.exports = function(CC, DC) {
-       for (var lC = -1, oC = null == CC ? 0 : CC.length, aC = Array(oC); ++lC < oC;) aC[lC] = DC(CC[lC], lC, CC);
+     var MF = class extends Error {
+       constructor(FF) {
+         super(FF), this.name = "CycleException"
+       }
+     };
+ 
+     function TF(FF) {
+       let jF = {},
+         pF = {},
+         HF = [];
+       if (FF.sinks().forEach((function oF(vF) {
+           var WF;
+           if (vF in pF) throw new MF;
+           vF in jF || (pF[vF] = !0, jF[vF] = !0, null == (WF = FF.predecessors(vF)) || WF.forEach(oF), delete pF[vF], HF.push(vF))
+         })), Object.keys(jF).length !== FF.nodeCount()) throw new MF;
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L600-L604` → after: `L605-L613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L605-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/135.js#L605-L613) · [Before (L600-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/135.js#L600-L604)

```diff
-   },
-   6728: CC => {
-     CC.exports = function(CC, DC) {
-       for (var lC = -1, oC = DC.length, aC = CC.length; ++lC < oC;) CC[aC + lC] = DC[lC];
-       return CC
+ 
+     function LF(FF) {
+       try {
+         TF(FF)
+       } catch (jF) {
+         if (jF instanceof MF) return !1;
+         throw jF
+       }
+       return !0
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L606-L611` → after: `L615-L626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L615-L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/135.js#L615-L626) · [Before (L606-L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/135.js#L606-L611)

```diff
-   },
-   6846: CC => {
-     CC.exports = function(CC, DC) {
-       for (var lC = -1, oC = null == CC ? 0 : CC.length; ++lC < oC;)
-         if (DC(CC[lC], lC, CC)) return !0;
-       return !1
+ 
+     function xF(FF, jF, pF, HF, oF) {
+       Array.isArray(jF) || (jF = [jF]);
+       let vF = jF => {
+           var pF;
+           return null != (pF = FF.isDirected() ? FF.successors(jF) : FF.neighbors(jF)) ? pF : []
+         },
+         WF = {};
+       return jF.forEach((function(jF) {
+         if (!FF.hasNode(jF)) throw new Error("Graph does not have node: " + jF);
+         oF = fF(FF, jF, "post" === pF, WF, vF, HF, oF)
+       })), oF
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L613-L616` → after: `L628-L632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L628-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/135.js#L628-L632) · [Before (L613-L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/135.js#L613-L616)

```diff
-   },
-   7275: CC => {
-     CC.exports = function(CC) {
-       return CC.split("")
+ 
+     function fF(FF, jF, pF, HF, oF, vF, WF) {
+       return jF in HF || (HF[jF] = !0, pF || (WF = vF(WF, jF)), oF(jF).forEach((function(jF) {
+         WF = fF(FF, jF, pF, HF, oF, vF, WF)
+       })), pF && (WF = vF(WF, jF))), WF
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L618-L624` → after: `L634-L638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L634-L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/135.js#L634-L638) · [Before (L618-L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/135.js#L618-L624)

```diff
-   },
-   6526: (CC, DC, lC) => {
-     var oC = lC(6535);
-     CC.exports = function(CC, DC) {
-       for (var lC = CC.length; lC--;)
-         if (oC(CC[lC][0], DC)) return lC;
-       return -1
+ 
+     function aF(FF, jF, pF) {
+       return xF(FF, jF, pF, (function(FF, jF) {
+         return FF.push(jF), FF
+       }), [])
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L626-L635` → after: `L640-L642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L640-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/135.js#L640-L642) · [Before (L626-L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/135.js#L626-L635)

```diff
-   },
-   7459: (CC, DC, lC) => {
-     var oC = lC(7141);
-     CC.exports = function(CC, DC, lC) {
-       "__proto__" == DC && oC ? oC(CC, DC, {
-         configurable: !0,
-         enumerable: !0,
-         value: lC,
-         writable: !0
-       }) : CC[DC] = lC
+ 
+     function VF(FF, jF) {
+       return aF(FF, jF, "post")
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L637-L649` → after: `L644-L646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L644-L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/135.js#L644-L646) · [Before (L637-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/135.js#L637-L649)

```diff
-   },
-   7078: (CC, DC, lC) => {
-     var oC = lC(7086),
-       aC = lC(7097)(oC);
-     CC.exports = aC
-   },
-   7471: (CC, DC, lC) => {
-     var oC = lC(7078);
-     CC.exports = function(CC, DC) {
-       var lC = !0;
-       return oC(CC, (function(CC, oC, aC) {
-         return lC = !!DC(CC, oC, aC)
-       })), lC
+ 
+     function EF(FF, jF) {
+       return aF(FF, jF, "pre")
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L651-L659` → after: `L648-L661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L648-L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/135.js#L648-L661) · [Before (L651-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/135.js#L651-L659)

```diff
-   },
-   7356: (CC, DC, lC) => {
-     var oC = lC(6324);
-     CC.exports = function(CC, DC, lC) {
-       for (var aC = -1, PC = CC.length; ++aC < PC;) {
-         var AC = CC[aC],
-           KC = DC(AC);
-         if (null != KC && (void 0 === LC ? KC === KC && !oC(KC) : lC(KC, LC))) var LC = KC,
-           vC = AC
+ 
+     function dF(FF, jF) {
+       var pF;
+       let HF, oF = new KF,
+         vF = {},
+         WF = new hF;
+ 
+       function tF(FF) {
+         let pF = FF.v === HF ? FF.w : FF.v,
+           oF = WF.priority(pF);
+         if (void 0 !== oF) {
+           let tF = jF(FF);
+           tF < oF && (vF[pF] = HF, WF.decrease(pF, tF))
+         }
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L661-L679` → after: `L663-L676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L663-L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/135.js#L663-L676) · [Before (L661-L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/135.js#L661-L679)

```diff
-       return vC
-     }
-   },
-   7203: CC => {
-     CC.exports = function(CC, DC, lC, oC) {
-       for (var aC = CC.length, PC = lC + (oC ? 1 : -1); oC ? PC-- : ++PC < aC;)
-         if (DC(CC[PC], PC, CC)) return PC;
-       return -1
-     }
-   },
-   6723: (CC, DC, lC) => {
-     var oC = lC(6728),
-       aC = lC(6731);
-     CC.exports = function CC(DC, lC, PC, AC, KC) {
-       var LC = -1,
-         vC = DC.length;
- ... (3 more removed lines; see GitHub link above)
+       if (0 === FF.nodeCount()) return oF;
+       FF.nodes().forEach((function(FF) {
+         WF.add(FF, Number.POSITIVE_INFINITY), oF.setNode(FF)
+       }));
+       let zF = FF.nodes()[0];
+       void 0 !== zF && WF.decrease(zF, 0);
+       let CF = !1;
+       for (; WF.size() > 0;) {
+         if (HF = WF.removeMin(), HF in vF) oF.setEdge(HF, vF[HF]);
+         else {
+           if (CF) throw new Error("Input graph is not connected: " + FF);
+           CF = !0
+         }
+         null == (pF = FF.nodeEdges(HF)) || pF.forEach(tF)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L683-L692` → after: `L680-L705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L680-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/135.js#L680-L705) · [Before (L683-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/135.js#L683-L692)

```diff
-   },
-   7092: (CC, DC, lC) => {
-     var oC = lC(7095)();
-     CC.exports = oC
-   },
-   7086: (CC, DC, lC) => {
-     var oC = lC(7092),
-       aC = lC(6909);
-     CC.exports = function(CC, DC) {
-       return CC && oC(CC, DC, aC)
+ 
+     function nF(FF, jF, pF, HF) {
+       return function(FF, jF, pF, HF) {
+         if (void 0 === pF) return OF(FF, jF, pF, HF);
+         let oF = !1,
+           vF = FF.nodes();
+         for (let WF = 0; WF < vF.length; WF++) {
+           let tF = vF[WF];
+           if (void 0 === tF) continue;
+           let KF = HF(tF);
+           for (let FF = 0; FF < KF.length; FF++) {
+             let jF = KF[FF];
+             if (!jF) continue;
+             let HF = jF.v === tF ? jF.v : jF.w;
+             pF({
+               v: HF,
+ ... (10 more added lines; see GitHub link above)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L694-L722` → after: `L707-L712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L707-L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/135.js#L707-L712) · [Before (L694-L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/135.js#L694-L722)

```diff
-   },
-   6383: (CC, DC, lC) => {
-     var oC = lC(6390),
-       aC = lC(6613);
-     CC.exports = function(CC, DC) {
-       for (var lC = 0, PC = (DC = oC(DC, CC)).length; null != CC && lC < PC;) CC = CC[aC(DC[lC++])];
-       return lC && lC == PC ? CC : void 0
-     }
-   },
-   6890: (CC, DC, lC) => {
-     var oC = lC(6728),
-       aC = lC(6363);
-     CC.exports = function(CC, DC, lC) {
-       var PC = DC(CC);
-       return aC(CC) ? PC : oC(PC, lC(CC))
-     }
- ... (13 more removed lines; see GitHub link above)
+     var BF = KF;
+ 
+     function AF(FF, jF, pF, HF) {
+       let oF = HF;
+       for (; FF.hasNode(oF);) oF = NF(HF);
+       return pF.dummy = jF, FF.setNode(oF, pF), oF
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L724-L727` → after: `L714-L723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L714-L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/135.js#L714-L723) · [Before (L724-L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/135.js#L724-L727)

```diff
-   },
-   7040: CC => {
-     CC.exports = function(CC, DC) {
-       return null != CC && DC in Object(CC)
+ 
+     function UF(FF) {
+       let jF = new BF({
+         multigraph: FF.isMultigraph()
+       }).setGraph(FF.graph());
+       return FF.nodes().forEach((pF => {
+         FF.children(pF).length || jF.setNode(pF, FF.node(pF))
+       })), FF.edges().forEach((pF => {
+         jF.setEdge(pF, FF.edge(pF))
+       })), jF
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L729-L735` → after: `L725-L737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L725-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/135.js#L725-L737) · [Before (L729-L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/135.js#L729-L735)

```diff
-   },
-   7195: (CC, DC, lC) => {
-     var oC = lC(7203),
-       aC = lC(7210),
-       PC = lC(7213);
-     CC.exports = function(CC, DC, lC) {
-       return DC === DC ? PC(CC, DC, lC) : oC(CC, aC, lC)
+ 
+     function eF(FF, jF) {
+       let pF, HF, oF = FF.x,
+         vF = FF.y,
+         WF = jF.x - oF,
+         tF = jF.y - vF,
+         KF = FF.width / 2,
+         zF = FF.height / 2;
+       if (!WF && !tF) throw new Error("Not possible to find intersection inside of the rectangle");
+       return Math.abs(tF) * KF > Math.abs(WF) * zF ? (tF < 0 && (zF = -zF), pF = zF * WF / tF, HF = zF) : (WF < 0 && (KF = -KF), pF = KF, HF = KF * tF / WF), {
+         x: oF + pF,
+         y: vF + HF
+       }
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L737-L742` → after: `L739-L746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L739-L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/135.js#L739-L746) · [Before (L737-L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/135.js#L737-L742)

```diff
-   },
-   6748: (CC, DC, lC) => {
-     var oC = lC(6326),
-       aC = lC(6348);
-     CC.exports = function(CC) {
-       return aC(CC) && "[object Arguments]" == oC(CC)
+ 
+     function GF(FF) {
+       let jF = Fj(uF(FF) + 1).map((() => []));
+       return FF.nodes().forEach((pF => {
+         let HF = FF.node(pF),
+           oF = HF.rank;
+         void 0 !== oF && (jF[oF] || (jF[oF] = []), jF[oF][HF.order] = pF)
+       })), jF
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L744-L749` → after: `L748-L754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L748-L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/135.js#L748-L754) · [Before (L744-L749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/135.js#L744-L749)

```diff
-   },
-   6802: (CC, DC, lC) => {
-     var oC = lC(6809),
-       aC = lC(6348);
-     CC.exports = function CC(DC, lC, PC, AC, KC) {
-       return DC === lC || (null == DC || null == lC || !aC(DC) && !aC(lC) ? DC !== DC && lC !== lC : oC(DC, lC, PC, AC, CC, KC))
+ 
+     function SF(FF, jF, pF, HF) {
+       let oF = {
+         width: 0,
+         height: 0
+       };
+       return arguments.length >= 4 && (oF.rank = pF, oF.order = HF), AF(FF, "border", oF, jF)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L751-L785` → after: `L756-L769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L756-L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/135.js#L756-L769) · [Before (L751-L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/135.js#L751-L785)

```diff
-   },
-   6809: (CC, DC, lC) => {
-     var oC = lC(6775),
-       aC = lC(6814),
-       PC = lC(6858),
-       AC = lC(6884),
-       KC = lC(6979),
-       LC = lC(6363),
-       vC = lC(6921),
-       bC = lC(6933),
-       cC = "[object Arguments]",
-       hC = "[object Array]",
-       kC = "[object Object]",
-       QC = Object.prototype.hasOwnProperty;
-     CC.exports = function(CC, DC, lC, rC, yC, iC) {
-       var XC = LC(CC),
- ... (19 more removed lines; see GitHub link above)
+     var wF = 65535;
+ 
+     function cF(FF, jF) {
+       if (jF.length > wF) {
+         let pF = function(FF) {
+           let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : wF,
+             pF = [];
+           for (let HF = 0; HF < FF.length; HF += jF) {
+             let oF = FF.slice(HF, HF + jF);
+             pF.push(oF)
+           }
+           return pF
+         }(jF);
+         return FF(...pF.map((jF => FF(...jF))))
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L787` → after: `L771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/135.js#L771) · [Before (L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/135.js#L787)

```diff
-       return !!uC && (iC || (iC = new oC), AC(CC, DC, lC, rC, yC, iC))
+       return FF(...jF)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L789-L814` → after: `L773-L779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L773-L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/135.js#L773-L779) · [Before (L789-L814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/135.js#L789-L814)

```diff
-   },
-   6768: (CC, DC, lC) => {
-     var oC = lC(6775),
-       aC = lC(6802);
-     CC.exports = function(CC, DC, lC, PC) {
-       var AC = lC.length,
-         KC = AC,
-         LC = !PC;
-       if (null == CC) return !KC;
-       for (CC = Object(CC); AC--;) {
-         var vC = lC[AC];
-         if (LC && vC[2] ? vC[1] !== CC[vC[0]] : !(vC[0] in CC)) return !1
-       }
-       for (; ++AC < KC;) {
-         var bC = (vC = lC[AC])[0],
-           cC = CC[bC],
- ... (10 more removed lines; see GitHub link above)
+ 
+     function uF(FF) {
+       let jF = FF.nodes().map((jF => {
+         let pF = FF.node(jF).rank;
+         return void 0 === pF ? Number.MIN_VALUE : pF
+       }));
+       return cF(Math.max, jF)
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L816-L819` → after: `L781-L788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L781-L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/135.js#L781-L788) · [Before (L816-L819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/135.js#L816-L819)

```diff
-   },
-   7210: CC => {
-     CC.exports = function(CC) {
-       return CC !== CC
+ 
+     function rF(FF, jF) {
+       let pF = Date.now();
+       try {
+         return jF()
+       } finally {
+         console.log(FF + " time: " + (Date.now() - pF) + "ms")
+       }
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L821-L834` → after: `L790-L792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L790-L792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/135.js#L790-L792) · [Before (L821-L834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/135.js#L821-L834)

```diff
-   },
-   6454: (CC, DC, lC) => {
-     var oC = lC(6458),
-       aC = lC(6463),
-       PC = lC(6281),
-       AC = lC(6474),
-       KC = /^\[object .+?Constructor\]$/,
-       LC = Function.prototype,
-       vC = Object.prototype,
-       bC = LC.toString,
-       cC = vC.hasOwnProperty,
-       hC = RegExp("^" + bC.call(cC).replace(/[\\^$.*+?()[\]{}|]/g, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$");
-     CC.exports = function(CC) {
-       return !(!PC(CC) || aC(CC)) && (oC(CC) ? hC : KC).test(AC(CC))
+ 
+     function kF(FF, jF) {
+       return jF()
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L836-L843` → after: `L794-L797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L794-L797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/135.js#L794-L797) · [Before (L836-L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/135.js#L836-L843)

```diff
-   },
-   6941: (CC, DC, lC) => {
-     var oC = lC(6326),
-       aC = lC(6693),
-       PC = lC(6348),
-       AC = {};
-     AC["[object Float32Array]"] = AC["[object Float64Array]"] = AC["[object Int8Array]"] = AC["[object Int16Array]"] = AC["[object Int32Array]"] = AC["[object Uint8Array]"] = AC["[object Uint8ClampedArray]"] = AC["[object Uint16Array]"] = AC["[object Uint32Array]"] = !0, AC["[obj … [truncated]
-       return PC(CC) && aC(CC.length) && !!AC[oC(CC)]
+     var PF = 0;
+ 
+     function NF(FF) {
+       return FF + "" + ++PF
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L845-L853` → after: `L799-L807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L799-L807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/135.js#L799-L807) · [Before (L845-L853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/135.js#L845-L853)

```diff
-   },
-   6761: (CC, DC, lC) => {
-     var oC = lC(6763),
-       aC = lC(7024),
-       PC = lC(7047),
-       AC = lC(6363),
-       KC = lC(7056);
-     CC.exports = function(CC) {
-       return "function" == typeof CC ? CC : null == CC ? PC : "object" == typeof CC ? AC(CC) ? aC(CC[0], CC[1]) : oC(CC) : KC(CC)
+ 
+     function Fj(FF, jF) {
+       let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
+       null == jF && (jF = FF, FF = 0);
+       let HF = FF => FF < jF;
+       pF < 0 && (HF = FF => jF < FF);
+       let oF = [];
+       for (let vF = FF; HF(vF); vF += pF) oF.push(vF);
+       return oF
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L855-L863` → after: `L809-L812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L809-L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/135.js#L809-L812) · [Before (L855-L863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/135.js#L855-L863)

```diff
-   },
-   6959: (CC, DC, lC) => {
-     var oC = lC(6967),
-       aC = lC(6973),
-       PC = Object.prototype.hasOwnProperty;
-     CC.exports = function(CC) {
-       if (!oC(CC)) return aC(CC);
-       var DC = [];
-       for (var lC in Object(CC)) PC.call(CC, lC) && "constructor" != lC && DC.push(lC);
+ 
+     function jj(FF, jF) {
+       let pF = {};
+       for (let HF of jF) void 0 !== FF[HF] && (pF[HF] = FF[HF]);
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L866-L869` → after: `L815-L821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L815-L821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/135.js#L815-L821) · [Before (L866-L869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/135.js#L866-L869)

```diff
-   },
-   7371: CC => {
-     CC.exports = function(CC, DC) {
-       return CC < DC
+ 
+     function pj(FF, jF) {
+       let pF;
+       return pF = "string" == typeof jF ? FF => FF[jF] : jF, Object.entries(FF).reduce(((FF, jF) => {
+         let [HF, oF] = jF;
+         return FF[HF] = pF(oF, HF), FF
+       }), {})
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L871-L880` → after: `L823-L842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L823-L842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/135.js#L823-L842) · [Before (L871-L880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/135.js#L871-L880)

```diff
-   },
-   7074: (CC, DC, lC) => {
-     var oC = lC(7078),
-       aC = lC(6688);
-     CC.exports = function(CC, DC) {
-       var lC = -1,
-         PC = aC(CC) ? Array(CC.length) : [];
-       return oC(CC, (function(CC, oC, aC) {
-         PC[++lC] = DC(CC, oC, aC)
-       })), PC
+     var Hj = "\0";
+ 
+     function oj(FF, jF, pF) {
+       var HF, oF, vF, WF, tF, KF;
+       if (!(FF && jF && pF && "edge" === jF.dummy && "edge" === pF.dummy && jF.edgeObj && pF.edgeObj && FF[jF.edgeObj.v] && FF[pF.edgeObj.v] && FF[jF.edgeObj.w] && FF[pF.edgeObj.w])) return 0;
+       let zF = !0;
+       jF.edgeObj.w === pF.edgeObj.w && (zF = !1);
+       let CF = zF ? null != (oF = null == (HF = FF[jF.edgeObj.v]) ? void 0 : HF.rank) ? oF : NaN : null != (WF = null == (vF = FF[jF.edgeObj.w]) ? void 0 : vF.rank) ? WF : NaN,
+         qF = Object.entries(FF).find((FF => {
+           var pF, HF;
+           return (null == (pF = FF[1].edgeObj) ? void 0 : pF.v) === jF.edgeObj.v && (null == (HF = FF[1].edgeObj) ? void 0 : HF.w) === jF.edgeObj.w && FF[1].rank === CF
+         })),
+         gF = Object.entries(FF).find((FF => {
+           var jF, HF;
+           return (null == (jF = FF[1].edgeObj) ? void 0 : jF.v) === pF.edgeObj.v && (null == (HF = FF[1].edgeObj) ? void 0 : HF.w) === pF.edgeObj.w && FF[1].rank === CF
+         }));
+ ... (4 more added lines; see GitHub link above)
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L882-L891` → after: `L844-L847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L844-L847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/135.js#L844-L847) · [Before (L882-L891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/135.js#L882-L891)

```diff
-   },
-   6763: (CC, DC, lC) => {
-     var oC = lC(6768),
-       aC = lC(7003),
-       PC = lC(7015);
-     CC.exports = function(CC) {
-       var DC = aC(CC);
-       return 1 == DC.length && DC[0][2] ? PC(DC[0][0], DC[0][1]) : function(lC) {
-         return lC === CC || oC(lC, CC, DC)
-       }
+     var vj = "3.1.1";
+ 
+     function Wj(FF) {
+       FF._prev._next = FF._next, FF._next._prev = FF._prev, delete FF._next, delete FF._prev
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L893-L906` → after: `L849-L851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L849-L851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/135.js#L849-L851) · [Before (L893-L906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/135.js#L893-L906)

```diff
-   },
-   7024: (CC, DC, lC) => {
-     var oC = lC(6802),
-       aC = lC(6379),
-       PC = lC(7032),
-       AC = lC(6396),
-       KC = lC(7010),
-       LC = lC(7015),
-       vC = lC(6613);
-     CC.exports = function(CC, DC) {
-       return AC(CC) && KC(DC) ? LC(vC(CC), DC) : function(lC) {
-         var AC = aC(lC, CC);
-         return void 0 === AC && AC === DC ? PC(lC, CC) : oC(DC, AC, 3)
-       }
+ 
+     function tj(FF, jF) {
+       if ("_next" !== FF && "_prev" !== FF) return jF
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L908-L933` → after: `L853-L857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L853-L857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/135.js#L853-L857) · [Before (L908-L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/135.js#L908-L933)

```diff
-   },
-   6756: (CC, DC, lC) => {
-     var oC = lC(6609),
-       aC = lC(6383),
-       PC = lC(6761),
-       AC = lC(7074),
-       KC = lC(7102),
-       LC = lC(6950),
-       vC = lC(7104),
-       bC = lC(7047),
-       cC = lC(6363);
-     CC.exports = function(CC, DC, lC) {
-       DC = DC.length ? oC(DC, (function(CC) {
-         return cC(CC) ? function(DC) {
-           return aC(DC, 1 === CC.length ? CC[0] : CC)
-         } : CC
- ... (10 more removed lines; see GitHub link above)
+     var Kj = class {
+         constructor() {
+           oF(this, "_sentinel");
+           let FF = {};
+           FF._next = FF._prev = FF, this._sentinel = FF
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L935-L938` → after: `L859-L929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L859-L929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/135.js#L859-L929) · [Before (L935-L938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/135.js#L935-L938)

```diff
-       }));
-       return KC(kC, (function(CC, DC) {
-         return vC(CC, DC, lC)
-       }))
+         dequeue() {
+           let FF = this._sentinel,
+             jF = FF._prev;
+           if (jF !== FF) return Wj(jF), jF
+         }
+         enqueue(FF) {
+           let jF = this._sentinel;
+           FF._prev && FF._next && Wj(FF), FF._next = jF._next, jF._next._prev = FF, jF._next = FF, FF._prev = jF
+         }
+         toString() {
+           let FF = [],
+             jF = this._sentinel,
+             pF = jF._prev;
+           for (; pF !== jF;) FF.push(JSON.stringify(pF, tj)), pF = pF._prev;
+           return "[" + FF.join(", ") + "]"
+         }
+ ... (55 more added lines; see GitHub link above)
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L940-L945` → after: `L931-L947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L931-L947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/135.js#L931-L947) · [Before (L940-L945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/135.js#L940-L945)

```diff
-   },
-   7063: CC => {
-     CC.exports = function(CC) {
-       return function(DC) {
-         return null == DC ? void 0 : DC[CC]
-       }
+ 
+     function qj(FF, jF, pF, HF, oF) {
+       let vF = [],
+         WF = oF ? vF : void 0;
+       return (FF.inEdges(HF.v) || []).forEach((HF => {
+         let WF = FF.edge(HF),
+           tF = FF.node(HF.v);
+         oF && vF.push({
+           v: HF.v,
+           w: HF.w
+         }), tF.out -= WF, gj(jF, pF, tF)
+       })), (FF.outEdges(HF.v) || []).forEach((HF => {
+         let oF = FF.edge(HF),
+           vF = HF.w,
+           WF = FF.node(vF);
+         WF.in -= oF, gj(jF, pF, WF)
+ ... (1 more added lines; see GitHub link above)
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L947-L953` → after: `L949-L952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L949-L952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/135.js#L949-L952) · [Before (L947-L953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/135.js#L947-L953)

```diff
-   },
-   7072: (CC, DC, lC) => {
-     var oC = lC(6383);
-     CC.exports = function(CC) {
-       return function(DC) {
-         return oC(DC, CC)
-       }
+ 
+     function gj(FF, jF, pF) {
+       var HF, oF, vF;
+       pF.out ? pF.in ? null == (vF = FF[pF.out - pF.in + jF]) || vF.enqueue(pF) : null == (oF = FF[FF.length - 1]) || oF.enqueue(pF) : null == (HF = FF[0]) || HF.enqueue(pF)
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L955-L961` → after: `L954-L992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L954-L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/135.js#L954-L992) · [Before (L955-L961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/135.js#L955-L961)

```diff
-   },
-   6678: CC => {
-     var DC = Math.ceil,
-       lC = Math.max;
-     CC.exports = function(CC, oC, aC, PC) {
-       for (var AC = -1, KC = lC(DC((oC - CC) / (aC || 1)), 0), LC = Array(KC); KC--;) LC[PC ? KC : ++AC] = CC, CC += aC;
-       return LC
+ 
+     function ij(FF, jF) {
+       var pF;
+       ("greedy" === FF.graph().acyclicer ? Cj(FF, (pF = FF, FF => pF.edge(FF).weight)) : function(FF, jF) {
+         let pF = [],
+           HF = {},
+           oF = {};
+ 
+         function vF(jF) {
+           Object.hasOwn(oF, jF) || (oF[jF] = !0, HF[jF] = !0, FF.outEdges(jF).forEach((FF => {
+             Object.hasOwn(HF, FF.w) ? pF.push(FF) : vF(FF.w)
+           })), delete HF[jF])
+         }
+ 
+         function WF(vF) {
+           var tF;
+ ... (23 more added lines; see GitHub link above)
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L963-L969` → after: `L994-L1017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L994-L1017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/135.js#L994-L1017) · [Before (L963-L969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/135.js#L963-L969)

```diff
-   },
-   7116: (CC, DC, lC) => {
-     var oC = lC(7047),
-       aC = lC(7119),
-       PC = lC(7130);
-     CC.exports = function(CC, DC) {
-       return PC(aC(CC, DC, oC), CC + "")
+ 
+     function lj(FF) {
+       FF.graph().dummyChains = [], FF.edges().forEach((jF => function(FF, jF) {
+         let pF, HF, oF, vF = jF.v,
+           WF = FF.node(vF).rank,
+           tF = jF.w,
+           KF = FF.node(tF).rank,
+           zF = jF.name,
+           CF = FF.edge(jF),
+           qF = CF.labelRank;
+         if (KF === WF + 1) return;
+         for (FF.removeEdge(jF), oF = 0, ++WF; WF < KF; ++oF, ++WF) CF.points = [], HF = {
+           width: 0,
+           height: 0,
+           edgeLabel: CF,
+           edgeObj: jF,
+ ... (8 more added lines; see GitHub link above)
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L971-L992` → after: `L1019-L1030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR1019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L1019-L1030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/135.js#L1019-L1030) · [Before (L971-L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/135.js#L971-L992)

```diff
-   },
-   7134: (CC, DC, lC) => {
-     var oC = lC(7138),
-       aC = lC(7141),
-       PC = lC(7047),
-       AC = aC ? function(CC, DC) {
-         return aC(CC, "toString", {
-           configurable: !0,
-           enumerable: !1,
-           value: oC(DC),
-           writable: !0
-         })
-       } : PC;
-     CC.exports = AC
-   },
-   7260: CC => {
- ... (6 more removed lines; see GitHub link above)
+ 
+     function sj(FF) {
+       let jF = {};
+       FF.sources().forEach((function pF(HF) {
+         let oF = FF.node(HF);
+         if (Object.hasOwn(jF, HF)) return oF.rank;
+         jF[HF] = !0;
+         let vF = FF.outEdges(HF),
+           WF = vF ? vF.map((jF => null == jF ? Number.POSITIVE_INFINITY : pF(jF.w) - FF.edge(jF).minlen)) : [],
+           tF = cF(Math.min, WF);
+         return tF === Number.POSITIVE_INFINITY && (tF = 0), oF.rank = tF
+       }))
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L994-L1001` → after: `L1032-L1034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR1032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L1032-L1034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/135.js#L1032-L1034) · [Before (L994-L1001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/135.js#L994-L1001)

```diff
-   },
-   7538: (CC, DC, lC) => {
-     var oC = lC(7078);
-     CC.exports = function(CC, DC) {
-       var lC;
-       return oC(CC, (function(CC, oC, aC) {
-         return !(lC = DC(CC, oC, aC))
-       })), !!lC
+ 
+     function Zj(FF, jF) {
+       return FF.node(jF.w).rank - FF.node(jF.v).rank - FF.edge(jF).minlen
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L1003-L1007` → after: `L1036-L1044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR1036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L1036-L1044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/135.js#L1036-L1044) · [Before (L1003-L1007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/135.js#L1003-L1007)

```diff
-   },
-   7102: CC => {
-     CC.exports = function(CC, DC) {
-       var lC = CC.length;
-       for (CC.sort(DC); lC--;) CC[lC] = CC[lC].value;
+     var yj = function(FF) {
+       let jF = new BF({
+           directed: !1
+         }),
+         pF = FF.nodes();
+       if (0 === pF.length) throw new Error("Graph must have at least one node");
+       let HF, oF, vF = pF[0],
+         WF = FF.nodeCount();
+       for (jF.setNode(vF, {}); Jj(jF, FF) < WF && (HF = Rj(jF, FF), HF);) oF = jF.hasNode(HF.v) ? Zj(FF, HF) : -Zj(FF, HF), Dj(jF, FF, oF);
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L1010-L1014` → after: `L1058-L1063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR1058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L1058-L1063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/135.js#L1058-L1063) · [Before (L1010-L1014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/135.js#L1010-L1014)

```diff
-   },
-   6917: CC => {
-     CC.exports = function(CC, DC) {
-       for (var lC = -1, oC = Array(CC); ++lC < CC;) oC[lC] = DC(lC);
-       return oC
+ 
+     function Rj(FF, jF) {
+       return jF.edges().reduce(((pF, HF) => {
+         let oF = Number.POSITIVE_INFINITY;
+         return FF.hasNode(HF.v) !== FF.hasNode(HF.w) && (oF = Zj(jF, HF)), oF < pF[0] ? [oF, HF] : pF
+       }), [Number.POSITIVE_INFINITY, null])[1]
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L1016-L1029` → after: `L1065-L1067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR1065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L1065-L1067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/135.js#L1065-L1067) · [Before (L1016-L1029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/135.js#L1016-L1029)

```diff
-   },
-   6601: (CC, DC, lC) => {
-     var oC = lC(6333),
-       aC = lC(6609),
-       PC = lC(6363),
-       AC = lC(6324),
-       KC = oC ? oC.prototype : void 0,
-       LC = KC ? KC.toString : void 0;
-     CC.exports = function CC(DC) {
-       if ("string" == typeof DC) return DC;
-       if (PC(DC)) return aC(DC, CC) + "";
-       if (AC(DC)) return LC ? LC.call(DC) : "";
-       var lC = DC + "";
-       return "0" == lC && 1 / DC == -1 / 0 ? "-0" : lC
+ 
+     function Dj(FF, jF, pF) {
+       FF.nodes().forEach((FF => jF.node(FF).rank += pF))
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L1031-L1036` → after: `L1069-L1090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR1069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L1069-L1090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/135.js#L1069-L1090) · [Before (L1031-L1036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/135.js#L1031-L1036)

```diff
-   },
-   6311: (CC, DC, lC) => {
-     var oC = lC(6316),
-       aC = /^\s+/;
-     CC.exports = function(CC) {
-       return CC ? CC.slice(0, oC(CC) + 1).replace(aC, "") : CC
+     var {
+       preorder: hj,
+       postorder: bj
+     } = yF, Oj = Yj;
+ 
+     function Yj(FF) {
+       FF = function(FF) {
+         let jF = (new BF).setGraph(FF.graph());
+         return FF.nodes().forEach((pF => jF.setNode(pF, FF.node(pF)))), FF.edges().forEach((pF => {
+           let HF = jF.edge(pF.v, pF.w) || {
+               weight: 0,
+               minlen: 1
+             },
+             oF = FF.edge(pF);
+           jF.setEdge(pF.v, pF.w, {
+             weight: HF.weight + oF.weight,
+ ... (6 more added lines; see GitHub link above)
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L1038-L1043` → after: `L1092-L1099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR1092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L1092-L1099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/135.js#L1092-L1099) · [Before (L1038-L1043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/135.js#L1038-L1043)

```diff
-   },
-   6950: CC => {
-     CC.exports = function(CC) {
-       return function(DC) {
-         return CC(DC)
-       }
+ 
+     function Xj(FF, jF) {
+       let pF = bj(FF, FF.nodes());
+       pF = pF.slice(0, pF.length - 1), pF.forEach((pF => function(FF, jF, pF) {
+         let HF = FF.node(pF).parent,
+           oF = FF.edge(pF, HF);
+         oF.cutvalue = Qj(FF, jF, pF)
+       }(FF, jF, pF)))
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L1045-L1056` → after: `L1101-L1103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR1101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L1101-L1103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/135.js#L1101-L1103) · [Before (L1045-L1056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/135.js#L1045-L1056)

```diff
-   },
-   7184: (CC, DC, lC) => {
-     var oC = lC(6822),
-       aC = lC(7187),
-       PC = lC(7218),
-       AC = lC(6850),
-       KC = lC(7224),
-       LC = lC(6879);
-     CC.exports = function(CC, DC, lC) {
-       var vC = -1,
-         bC = aC,
-         cC = CC.length,
+ 
+     function Qj(FF, jF, pF) {
+       let HF = FF.node(pF).parent,
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L1058-L1080` → after: `L1105-L1122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR1105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L1105-L1122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/135.js#L1105-L1122) · [Before (L1058-L1080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/135.js#L1058-L1080)

```diff
-         kC = [],
-         QC = kC;
-       if (lC) hC = !1, bC = PC;
-       else if (cC >= 200) {
-         var rC = DC ? null : KC(CC);
-         if (rC) return LC(rC);
-         hC = !1, bC = AC, QC = new oC
-       } else QC = DC ? [] : kC;
-       CC: for (; ++vC < cC;) {
-         var yC = CC[vC],
-           iC = DC ? DC(yC) : yC;
-         if (yC = lC || 0 !== yC ? yC : 0, hC && iC === iC) {
-           for (var XC = QC.length; XC--;)
-             if (QC[XC] === iC) continue CC;
-           DC && QC.push(iC), kC.push(yC)
-         } else bC(QC, iC, lC) || (QC !== kC && QC.push(iC), kC.push(yC))
- ... (7 more removed lines; see GitHub link above)
+         vF = jF.edge(pF, HF),
+         WF = 0;
+       vF || (oF = !1, vF = jF.edge(HF, pF)), WF = vF.weight;
+       let tF = jF.nodeEdges(pF);
+       return tF && tF.forEach((vF => {
+         let tF = vF.v === pF,
+           KF = tF ? vF.w : vF.v;
+         if (KF !== HF) {
+           let HF = tF === oF,
+             zF = jF.edge(vF).weight;
+           if (WF += HF ? zF : -zF, function(FF, jF, pF) {
+               return FF.hasEdge(jF, pF)
+             }(FF, pF, KF)) {
+             let jF = FF.edge(pF, KF).cutvalue;
+             WF += HF ? -jF : jF
+           }
+ ... (2 more added lines; see GitHub link above)
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L1082-L1089` → after: `L1124-L1126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR1124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L1124-L1126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/135.js#L1124-L1126) · [Before (L1082-L1089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/135.js#L1082-L1089)

```diff
-   },
-   6390: (CC, DC, lC) => {
-     var oC = lC(6363),
-       aC = lC(6396),
-       PC = lC(6403),
-       AC = lC(6597);
-     CC.exports = function(CC, DC) {
-       return oC(CC) ? CC : aC(CC, DC) ? [CC] : PC(AC(CC))
+ 
+     function mj(FF, jF) {
+       arguments.length < 2 && (jF = FF.nodes()[0]), Ij(FF, {}, 1, jF)
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L1091-L1096` → after: `L1128-L1136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR1128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L1128-L1136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/135.js#L1128-L1136) · [Before (L1091-L1096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/135.js#L1091-L1096)

```diff
-   },
-   7253: (CC, DC, lC) => {
-     var oC = lC(7260);
-     CC.exports = function(CC, DC, lC) {
-       var aC = CC.length;
-       return lC = void 0 === lC ? aC : lC, !DC && lC >= aC ? CC : oC(CC, DC, lC)
+ 
+     function Ij(FF, jF, pF, HF, oF) {
+       let vF = pF,
+         WF = FF.node(HF);
+       jF[HF] = !0;
+       let tF = FF.neighbors(HF);
+       return tF && tF.forEach((oF => {
+         Object.hasOwn(jF, oF) || (pF = Ij(FF, jF, pF, oF, HF))
+       })), WF.low = vF, WF.lim = pF++, oF ? WF.parent = oF : delete WF.parent, pF
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L1098-L1114` → after: `L1138-L1140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR1138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L1138-L1140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/135.js#L1138-L1140) · [Before (L1098-L1114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/135.js#L1098-L1114)

```diff
-   },
-   7110: (CC, DC, lC) => {
-     var oC = lC(6324);
-     CC.exports = function(CC, DC) {
-       if (CC !== DC) {
-         var lC = void 0 !== CC,
-           aC = null === CC,
-           PC = CC === CC,
-           AC = oC(CC),
-           KC = void 0 !== DC,
-           LC = null === DC,
-           vC = DC === DC,
-           bC = oC(DC);
-         if (!LC && !bC && !AC && CC > DC || AC && KC && vC && !LC && !bC || aC && KC && vC || !lC && vC || !PC) return 1;
-         if (!aC && !AC && !bC && CC < DC || bC && lC && PC && !aC && !AC || LC && lC && PC || !KC && PC || !vC) return -1
-       }
- ... (1 more removed lines; see GitHub link above)
+ 
+     function Mj(FF) {
+       return FF.edges().find((jF => FF.edge(jF).cutvalue < 0))
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L1116-L1124` → after: `L1142-L1151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR1142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L1142-L1151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/135.js#L1142-L1151) · [Before (L1116-L1124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/135.js#L1116-L1124)

```diff
-   },
-   7104: (CC, DC, lC) => {
-     var oC = lC(7110);
-     CC.exports = function(CC, DC, lC) {
-       for (var aC = -1, PC = CC.criteria, AC = DC.criteria, KC = PC.length, LC = lC.length; ++aC < KC;) {
-         var vC = oC(PC[aC], AC[aC]);
-         if (vC) return aC >= LC ? vC : vC * ("desc" == lC[aC] ? -1 : 1)
-       }
-       return CC.index - DC.index
+ 
+     function Tj(FF, jF, pF) {
+       let HF = pF.v,
+         oF = pF.w;
+       jF.hasEdge(HF, oF) || (HF = pF.w, oF = pF.v);
+       let vF = FF.node(HF),
+         WF = FF.node(oF),
+         tF = vF,
+         KF = !1;
+       return vF.lim > WF.lim && (tF = WF, KF = !0), jF.edges().filter((jF => KF === xj(FF, FF.node(jF.v), tF) && KF !== xj(FF, FF.node(jF.w), tF))).reduce(((FF, pF) => Zj(jF, pF) < Zj(jF, FF) ? pF : FF))
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L1126-L1140` → after: `L1153-L1168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR1153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L1153-L1168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/135.js#L1153-L1168) · [Before (L1126-L1140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/135.js#L1126-L1140)

```diff
-   },
-   6470: (CC, DC, lC) => {
-     var oC = lC(6294)["__core-js_shared__"];
-     CC.exports = oC
-   },
-   7097: (CC, DC, lC) => {
-     var oC = lC(6688);
-     CC.exports = function(CC, DC) {
-       return function(lC, aC) {
-         if (null == lC) return lC;
-         if (!oC(lC)) return CC(lC, aC);
-         for (var PC = lC.length, AC = DC ? PC : -1, KC = Object(lC);
-           (DC ? AC-- : ++AC < PC) && !1 !== aC(KC[AC], AC, KC););
-         return lC
-       }
+ 
+     function Lj(FF, jF, pF, HF) {
+       let oF = pF.v,
+         vF = pF.w;
+       FF.removeEdge(oF, vF), FF.setEdge(HF.v, HF.w, {}), mj(FF), Xj(FF, jF),
+         function(FF, jF) {
+           let pF = FF.nodes().find((jF => !FF.node(jF).parent));
+           if (!pF) return;
+           let HF = hj(FF, [pF]);
+           HF = HF.slice(1), HF.forEach((pF => {
+             let HF = FF.node(pF).parent,
+               oF = jF.edge(pF, HF),
+               vF = !1;
+             oF || (oF = jF.edge(HF, pF), vF = !0), jF.node(pF).rank = jF.node(HF).rank + (vF ? oF.minlen : -oF.minlen)
+           }))
+         }(FF, jF)
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L1142-L1151` → after: `L1170-L1172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR1170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L1170-L1172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/135.js#L1170-L1172) · [Before (L1142-L1151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/135.js#L1142-L1151)

```diff
-   },
-   7095: CC => {
-     CC.exports = function(CC) {
-       return function(DC, lC, oC) {
-         for (var aC = -1, PC = Object(DC), AC = oC(DC), KC = AC.length; KC--;) {
-           var LC = AC[CC ? KC : ++aC];
-           if (!1 === lC(PC[LC], LC, PC)) break
-         }
-         return DC
-       }
+ 
+     function xj(FF, jF, pF) {
+       return pF.low <= jF.lim && jF.lim <= pF.lim
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L1153-L1165` → after: `L1174-L1190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR1174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L1174-L1190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/135.js#L1174-L1190) · [Before (L1153-L1165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/135.js#L1153-L1165)

```diff
-   },
-   7247: (CC, DC, lC) => {
-     var oC = lC(7253),
-       aC = lC(7262),
-       PC = lC(7266),
-       AC = lC(6597);
-     CC.exports = function(CC) {
-       return function(DC) {
-         DC = AC(DC);
-         var lC = aC(DC) ? PC(DC) : void 0,
-           KC = lC ? lC[0] : DC.charAt(0),
-           LC = lC ? oC(lC, 1).join("") : DC.slice(1);
-         return KC[CC]() + LC
+     Yj.initLowLimValues = mj, Yj.initCutValues = Xj, Yj.calcCutValue = Qj, Yj.leaveEdge = Mj, Yj.enterEdge = Tj, Yj.exchangeEdges = Lj;
+     var fj = function(FF) {
+       let jF = FF.graph().ranker;
+       if ("function" == typeof jF) return jF(FF);
+       switch (jF) {
+         case "network-simplex":
+         default:
+           Vj(FF);
+           break;
+         case "tight-tree":
+           ! function(FF) {
+             sj(FF), yj(FF)
+           }(FF);
+           break;
+         case "longest-path":
+           aj(FF);
+ ... (1 more added lines; see GitHub link above)
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L1168-L1179` → after: `L1198-L1244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR1198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L1198-L1244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/135.js#L1198-L1244) · [Before (L1168-L1179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/135.js#L1168-L1179)

```diff
-   },
-   7557: (CC, DC, lC) => {
-     var oC = lC(6761),
-       aC = lC(6688),
-       PC = lC(6909);
-     CC.exports = function(CC) {
-       return function(DC, lC, AC) {
-         var KC = Object(DC);
-         if (!aC(DC)) {
-           var LC = oC(lC, 3);
-           DC = PC(DC), lC = function(CC) {
-             return LC(KC[CC], CC, KC)
+     var Ej = function(FF) {
+       let jF = function(FF) {
+           let jF = {},
+             pF = 0;
+ 
+           function HF(oF) {
+             let vF = pF;
+             FF.children(oF).forEach(HF), jF[oF] = {
+               low: vF,
+               lim: pF++
+             }
+           }
+           return FF.children(Hj).forEach(HF), jF
+         }(FF),
+         pF = FF.graph();
+       if (!Array.isArray(pF.dummyChains)) return;
+ ... (31 more added lines; see GitHub link above)
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L1181-L1245` → after: `L1246-L1248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR1246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L1246-L1248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/135.js#L1246-L1248) · [Before (L1181-L1245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/135.js#L1181-L1245)

```diff
-         }
-         var vC = CC(DC, lC, AC);
-         return vC > -1 ? KC[LC ? DC[vC] : vC] : void 0
-       }
-     }
-   },
-   6674: (CC, DC, lC) => {
-     var oC = lC(6678),
-       aC = lC(6680),
-       PC = lC(6709);
-     CC.exports = function(CC) {
-       return function(DC, lC, AC) {
-         return AC && "number" != typeof AC && aC(DC, lC, AC) && (lC = AC = void 0), DC = PC(DC), void 0 === lC ? (lC = DC, DC = 0) : lC = PC(lC), AC = void 0 === AC ? DC < lC ? 1 : -1 : PC(AC), oC(DC, lC, AC, CC)
-       }
-     }
-   },
- ... (49 more removed lines; see GitHub link above)
+           if (!CF) {
+             for (; KF < WF.length - 1 && FF.node(WF[KF + 1]).minRank <= HF.rank;) KF++;
+             zF = WF[KF]
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L1247-L1249` → after: `L1250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR1250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L1250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/135.js#L1250) · [Before (L1247-L1249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/135.js#L1247-L1249)

```diff
-         } else if (iC !== XC && !KC(iC, XC, lC, AC, LC)) {
-           rC = !1;
-           break
+           void 0 !== zF && FF.setParent(pF, zF), pF = FF.successors(pF)[0]
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L1251-L1293` → after: `L1252-L1308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR1252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L1252-L1308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/135.js#L1252-L1308) · [Before (L1251-L1293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/135.js#L1251-L1293)

```diff
-       }
-       return LC.delete(CC), LC.delete(DC), rC
-     }
-   },
-   6858: (CC, DC, lC) => {
-     var oC = lC(6333),
-       aC = lC(6867),
-       PC = lC(6535),
-       AC = lC(6814),
-       KC = lC(6874),
-       LC = lC(6879),
-       vC = oC ? oC.prototype : void 0,
-       bC = vC ? vC.valueOf : void 0;
-     CC.exports = function(CC, DC, lC, oC, vC, cC, hC) {
-       switch (lC) {
-         case "[object DataView]":
- ... (27 more removed lines; see GitHub link above)
+       }))
+     };
+ 
+     function dj(FF) {
+       let jF = AF(FF, "root", {}, "_root"),
+         pF = function(FF) {
+           let jF = {};
+ 
+           function pF(HF, oF) {
+             let vF = FF.children(HF);
+             vF && vF.length && vF.forEach((FF => pF(FF, oF + 1))), jF[HF] = oF
+           }
+           return FF.children(Hj).forEach((FF => pF(FF, 1))), jF
+         }(FF),
+         HF = Object.values(pF),
+         oF = cF(Math.max, HF) - 1,
+ ... (41 more added lines; see GitHub link above)
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L1295-L1319` → after: `L1310-L1316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR1310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L1310-L1316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/135.js#L1310-L1316) · [Before (L1295-L1319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/135.js#L1295-L1319)

```diff
-   },
-   6884: (CC, DC, lC) => {
-     var oC = lC(6888),
-       aC = Object.prototype.hasOwnProperty;
-     CC.exports = function(CC, DC, lC, PC, AC, KC) {
-       var LC = 1 & lC,
-         vC = oC(CC),
-         bC = vC.length;
-       if (bC != oC(DC).length && !LC) return !1;
-       for (var cC = bC; cC--;) {
-         var hC = vC[cC];
-         if (!(LC ? hC in DC : aC.call(DC, hC))) return !1
-       }
-       var kC = KC.get(CC),
-         QC = KC.get(DC);
-       if (kC && QC) return kC == DC && QC == CC;
- ... (9 more removed lines; see GitHub link above)
+     var Bj = function(FF) {
+       FF.children(Hj).forEach((function jF(pF) {
+         let HF = FF.children(pF),
+           oF = FF.node(pF);
+         if (HF.length && HF.forEach(jF), oF && Object.hasOwn(oF, "minRank")) {
+           oF.borderLeft = [], oF.borderRight = [];
+           for (let jF = oF.minRank, HF = oF.maxRank + 1; jF < HF; ++jF) Aj(FF, "borderLeft", "_bl", pF, oF, jF), Aj(FF, "borderRight", "_br", pF, oF, jF)
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L1321-L1328` → after: `L1318-L1332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR1318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L1318-L1332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/135.js#L1318-L1332) · [Before (L1321-L1328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/135.js#L1321-L1328)

```diff
-         yC || (yC = "constructor" == hC)
-       }
-       if (rC && !yC) {
-         var EC = CC.constructor,
-           xC = DC.constructor;
-         EC == xC || !("constructor" in CC) || !("constructor" in DC) || "function" == typeof EC && EC instanceof EC && "function" == typeof xC && xC instanceof xC || (rC = !1)
-       }
-       return KC.delete(CC), KC.delete(DC), rC
+       }))
+     };
+ 
+     function Aj(FF, jF, pF, HF, oF, vF) {
+       let WF = {
+           width: 0,
+           height: 0,
+           rank: vF,
+           borderType: jF
+         },
+         tF = oF[jF][vF - 1],
+         KF = AF(FF, "border", WF, pF);
+       oF[jF][vF] = KF, FF.setParent(KF, HF), tF && FF.setEdge(tF, KF, {
+         weight: 1
+       })
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L1330-L1340` → after: `L1334-L1350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR1334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L1334-L1350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/135.js#L1334-L1350) · [Before (L1330-L1340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/135.js#L1330-L1340)

```diff
-   },
-   6299: (CC, DC, lC) => {
-     var oC = "object" == typeof lC.g && lC.g && lC.g.Object === Object && lC.g;
-     CC.exports = oC
-   },
-   6888: (CC, DC, lC) => {
-     var oC = lC(6890),
-       aC = lC(6899),
-       PC = lC(6909);
-     CC.exports = function(CC) {
-       return oC(CC, PC, aC)
+ 
+     function Uj(FF) {
+       var jF;
+       let pF = null == (jF = FF.graph().rankdir) ? void 0 : jF.toLowerCase();
+       ("bt" === pF || "rl" === pF) && function(FF) {
+         FF.nodes().forEach((jF => Sj(FF.node(jF)))), FF.edges().forEach((jF => {
+           var pF;
+           let HF = FF.edge(jF);
+           null == (pF = HF.points) || pF.forEach(Sj), Object.hasOwn(HF, "y") && Sj(HF)
+         }))
+       }(FF), ("lr" === pF || "rl" === pF) && (function(FF) {
+         FF.nodes().forEach((jF => wj(FF.node(jF)))), FF.edges().forEach((jF => {
+           var pF;
+           let HF = FF.edge(jF);
+           null == (pF = HF.points) || pF.forEach(wj), Object.hasOwn(HF, "x") && wj(HF)
+         }))
+ ... (1 more added lines; see GitHub link above)
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L1342-L1347` → after: `L1352-L1354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR1352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L1352-L1354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/135.js#L1352-L1354) · [Before (L1342-L1347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/135.js#L1342-L1347)

```diff
-   },
-   6564: (CC, DC, lC) => {
-     var oC = lC(6572);
-     CC.exports = function(CC, DC) {
-       var lC = CC.__data__;
-       return oC(DC) ? lC["string" == typeof DC ? "string" : "hash"] : lC.map
+ 
+     function ej(FF) {
+       FF.nodes().forEach((jF => Gj(FF.node(jF)))), FF.edges().forEach((jF => Gj(FF.edge(jF))))
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L1349-L1359` → after: `L1356-L1359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR1356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L1356-L1359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/135.js#L1356-L1359) · [Before (L1349-L1359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/135.js#L1349-L1359)

```diff
-   },
-   7003: (CC, DC, lC) => {
-     var oC = lC(7010),
-       aC = lC(6909);
-     CC.exports = function(CC) {
-       for (var DC = aC(CC), lC = DC.length; lC--;) {
-         var PC = DC[lC],
-           AC = CC[PC];
-         DC[lC] = [PC, AC, oC(AC)]
-       }
-       return DC
+ 
+     function Gj(FF) {
+       let jF = FF.width;
+       FF.width = FF.height, FF.height = jF
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L1361-L1367` → after: `L1361-L1363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR1361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L1361-L1363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/135.js#L1361-L1363) · [Before (L1361-L1367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/135.js#L1361-L1367)

```diff
-   },
-   6451: (CC, DC, lC) => {
-     var oC = lC(6454),
-       aC = lC(6481);
-     CC.exports = function(CC, DC) {
-       var lC = aC(CC, DC);
-       return oC(lC) ? lC : void 0
+ 
+     function Sj(FF) {
+       FF.y = -FF.y
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L1369-L1388` → after: `L1365-L1368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR1365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L1365-L1368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/135.js#L1365-L1368) · [Before (L1369-L1388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/135.js#L1369-L1388)

```diff
-   },
-   7514: (CC, DC, lC) => {
-     var oC = lC(6977)(Object.getPrototypeOf, Object);
-     CC.exports = oC
-   },
-   6337: (CC, DC, lC) => {
-     var oC = lC(6333),
-       aC = Object.prototype,
-       PC = aC.hasOwnProperty,
-       AC = aC.toString,
-       KC = oC ? oC.toStringTag : void 0;
-     CC.exports = function(CC) {
-       var DC = PC.call(CC, KC),
-         lC = CC[KC];
-       try {
-         CC[KC] = void 0;
- ... (4 more removed lines; see GitHub link above)
+ 
+     function wj(FF) {
+       let jF = FF.x;
+       FF.x = FF.y, FF.y = jF
```
