# Changed — Bundle Modifications Report (Part 034 / 102)

- **Updated at**: `2026-12-18T01:20 JST`
- **Part**: `34 / 102` (**312** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 033](part-033.md) · [Part 035 →](part-035.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/291.js` (awn0ps.888c7eee → kq0h7.48001e13 · continued)

- **File**: `bundles/bloxd.io/chunks/js/291.js` (44 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4)

#### 15. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L715-L723` → after: `L285-L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L285-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/291.js#L285-L312) · [Before (L715-L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/291.js#L715-L723)

```diff
-       return "default" !== ww ? null : Fw && Uw.intelGen9OnWebGl() ? "intel_gen9" : null !== Dw && Uw.gpuClassOnWebGl(Dw) ? "gpu_class_webgl" : uw ? "gpu_wasm_arm" : null
-     }
- 
-     function xP(ww, Pw) {
-       let {
-         source: Uw
-       } = Pw;
-       return "pack" === Uw || "claim" === Uw ? void 0 : (0, kw.g)(Uw, ww.defaultCompatibility)
-     }
+       const {
+         t: uO
+       } = (0, IO.E)();
+       return (0, sO.jsxs)("div", {
+         className: HO()("OnboardingSignIn", {
+           OnboardingSignInHeld: SO
+         }),
+         "aria-hidden": SO || void 0,
+         children: [(0, sO.jsx)(UO.b, {
+           className: "OnboardingSignInIcon",
+           name: "user"
+         }), (0, sO.jsx)("div", {
+           className: "OnboardingSignInText",
+           children: uO("appPrompts:signInTitleOptional")
+         }), (0, sO.jsx)(QO.f, {
+           className: "OnboardingSignInButton",
+ ... (12 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L726-L791` → after: `L315-L328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L315-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/291.js#L315-L328) · [Before (L726-L791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/291.js#L726-L791)

```diff
-       const Pw = ww.override(),
-         Uw = ww.webGpuSetting(),
-         Fw = null === Pw && !0 !== Uw && ww.me(),
-         Dw = null !== Pw || null !== Uw || Fw ? null : ww.claimed(),
-         uw = null !== Pw ? "override" : !0 === Uw ? "setting" : Fw ? "pack" : !1 === Uw ? "setting" : null !== Dw ? "claim" : "default",
-         jw = function(ww) {
-           return "override" === ww || "setting" === ww
-         }(uw);
-       if ("webgl" === Pw || "webgl1" === Pw || "webgl" === Dw || "setting" === uw && !1 === Uw) return {
-         source: uw,
-         asked: jw,
-         refused: "not_requested"
-       };
-       if (!ww.gpu) return {
-         source: uw,
-         asked: jw,
- ... (50 more removed lines; see GitHub link above)
+       const {
+         t: DO
+       } = (0, IO.E)(), {
+         userContext: MO,
+         isUserContextUpdating: SO
+       } = (0, KO.d)(), HO = SO ? null : MO.getPlayerName(), uO = (0, TO.useRef)(null), [kO, aO] = (0, TO.useState)((() => null === HO ? (0, hO.e)() : null)), [LO, gO] = (0, TO.useState)(null), [EO, PO] = (0, TO.useState)(!1), [xO, XO] = (0, TO.useState)(!1), pO = (0, TO.useRef)(" … [truncated]
+         uO.current && (uO.current.value = OO), aO(OO)
+       }, iO = (0, TO.useRef)(!1);
+       (0, TO.useEffect)((() => {
+         var OO, DO;
+         !xO && iO.current && (iO.current = !1, null === (OO = uO.current) || void 0 === OO || OO.focus(), null === (DO = uO.current) || void 0 === DO || DO.select())
+       }), [xO]);
+       const YO = (0, TO.useRef)(null);
+       (0, TO.useEffect)((() => {
```

#### 17. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L793-L896` → after: `L330-L386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L330-L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/291.js#L330-L386) · [Before (L793-L896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/291.js#L793-L896)

```diff
-         const ww = await (0, Bw.n)(Uw.requestAdapter({
-           powerPreference: "low-power"
-         }).then((async ww => (null !== ww && await (0, Mw.f)(ww), ww))), hU, `the low-power requestAdapter didn't settle in ${hU/1e3} s`);
-         return (0, nw.u)(null !== (uw = null === ww || void 0 === ww ? void 0 : ww.info) && void 0 !== uw ? uw : {}, Fw)
-       } catch (jw) {
-         return jw instanceof Bw.h
-       }
-     }
- 
-     function cP(ww, Pw, Uw) {
-       let Fw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, Qw.pageOperatingSystem)();
-       if ("webgpu" !== ww.backend) return !1;
-       const Dw = UU(ww, Pw, "terrainFetch", "texture", "storage");
-       return null !== Dw ? Dw : null !== ww.adapter && ((0, nw.k)(ww.adapter, Uw) || (0, nw.j)(ww.adapter, Fw))
-     }
- 
- ... (88 more removed lines; see GitHub link above)
+         null !== LO && (null === (OO = YO.current) || void 0 === OO || OO.scrollIntoView({
+           block: "nearest"
+         }))
+       }), [LO]);
+       const WO = (OO, DO) => {
+         const MO = document.activeElement === uO.current || iO.current;
+         XO(!0), gO(null), OO.then((OO => {
+           wO.current && (XO(!1), iO.current = MO, DO(OO))
+         }))
+       };
+       (0, TO.useEffect)((() => {
+         var OO, DO;
+         rO.e.get("isTouchScreen") || (null === (OO = uO.current) || void 0 === OO || OO.focus(), null === (DO = uO.current) || void 0 === DO || DO.select())
+       }), []);
+       const fO = () => {
+           (0, zO.m)(pO.current), OO()
+ ... (41 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L898-L912` → after: `L388-L470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L388-L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/291.js#L388-L470) · [Before (L898-L912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/291.js#L898-L912)

```diff
-       }(ww, pw.d, Uw) ? null : "storage won't keep WebGPU off" : "the URL asks for WebGPU"
-     }
-     const jU = "framePacing";
- 
-     function pU(ww, Pw) {
-       const Uw = PU("webgpu" === (null === Pw || void 0 === Pw ? void 0 : Pw.backend) ? Pw : null, ww, jU, (ww => /^\d{1,9}$/.test(ww)));
-       return null !== Uw ? Number(Uw) : "webgpu" === (null === Pw || void 0 === Pw ? void 0 : Pw.backend) && "vega_webgpu_pacing" === Pw.vegaArm ? WP : void 0
-     }
- 
-     function oU() {
-       let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window.location.search;
-       try {
-         return "webgpu" === YP(new URLSearchParams(ww).get(tw.e))
-       } catch {
-         return !1
+       }), [xO, HO]), (0, TO.useEffect)((() => {
+         if (null === HO) return;
+         const OO = CO.current && "LL" === pO.current && MO.isLoggedIn();
+         CO.current = !1, RO.current = null, "noAccount" === (null === LO || void 0 === LO ? void 0 : LO.kind) && gO(null), OO && yO(HO), AO.current && (AO.current = !1, XO(!1), qO(OO ? HO : jO))
+       }), [HO]);
+       const mO = "error" === (null === LO || void 0 === LO ? void 0 : LO.kind) ? LO.message : "noAccount" === (null === LO || void 0 === LO ? void 0 : LO.kind) ? DO("homePage:onboardingNameNoAccount") : null;
+       return {
+         field: (0, sO.jsxs)("div", {
+           className: "OnboardingNameField",
+           ref: YO,
+           onFocus: OO => {
+             OO.target === uO.current && PO(!0)
+           },
+           children: [(0, sO.jsx)("div", {
+             className: "OnboardingSubtitle",
+             children: DO("general:name")
+ ... (67 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L917-L930` → after: `L475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/291.js#L475) · [Before (L917-L930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/291.js#L917-L930)

```diff
-       return !!KU(ww) || ww instanceof Error && !(ww instanceof WebAssembly.RuntimeError) && ww.message.startsWith(`${mw.o.RenderSurfaceUnusable}:`)
-     }
- 
-     function KU(ww) {
-       const {
-         name: Pw,
-         message: Uw
-       } = null !== ww && void 0 !== ww ? ww : {};
-       return "InvalidStateError" === Pw && "string" === typeof Uw && Uw.startsWith("GPUDevice.")
-     }
- 
-     function tU(ww) {
-       const Pw = ww;
-       return "function" === typeof Pw.h_ && "function" === typeof Pw.A_ ? Pw : null
+       return OO < 500
```

#### 20. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L934-L989` → after: `L479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/291.js#L479) · [Before (L934-L989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/291.js#L934-L989)

```diff
-       return "function" === typeof ww.wQ ? ww : null
-     }
-     const QU = "openRenderer";
-     const hU = 5e3,
-       EU = 15e3;
-     async function ZU(ww, Pw, Uw, Fw, Dw, uw) {
-       const jw = () => (0, Bw.n)(function(ww, Pw, Uw, Fw, Dw, uw) {
-           const jw = (0, zw.h)(ww, Pw, (() => ww.wQ(Uw, Fw, Dw, uw.indirectHangs, uw.storagePullBreaks, uw.splitPassBreaks, uw.earlySky, uw.instancedTerrain, uw.cellLight, uw.framesAhead, uw.webGpuRestores, uw.bufferCopiesCrash, uw.khrWarmLinks, uw.heldFrames, uw.lifeformFold, uw … [truncated]
-             {
-               firstVertex: pw
-             } = uw;
-           return void 0 === pw ? jw : jw.then((ww => ((0, Sw.c)(Uw, pw), ww)))
-         }(ww, Pw, Uw, Fw, Dw, uw), EU, `${mw.o.RenderSurfaceUnusable}: the renderer didn't open in ${EU/1e3} s`, WU),
-         pw = new Yw.g(Uw);
-       try {
-         return await jw()
- ... (40 more removed lines; see GitHub link above)
+       return OO < 320
```

#### 21. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L1002-L1042` → after: `L483-L501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L483-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/291.js#L483-L501) · [Before (L1002-L1042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/291.js#L1002-L1042)

```diff
-       return (0, Dw.j)() ? "low" : "classic"
-     }
-     const jw = {
-         classic: 0,
-         low: 1
-       },
-       pw = 0,
-       ow = 1,
-       Lw = 2,
-       Kw = 3,
-       tw = {
-         [ow]: "another build's",
-         [Lw]: "altered",
-         [Kw]: "not a look's file"
-       },
-       ew = {};
- ... (25 more removed lines; see GitHub link above)
+       const OO = {
+           finished: !1,
+           signIn: !1
+         },
+         DO = {
+           press: null
+         };
+       return kO.NotificationProvider.showCustomPopup({
+         body: MO => (0, sO.jsx)(vO, {
+           onFinish: DO => {
+             OO.finished || ((0, zO.g)(), DO && (0, zO.x)(), OO.finished = !0, OO.signIn = DO, MO())
+           },
+           doneRef: DO
+         }),
+         middleScreenPopupClassName: "OnboardingPopup",
+         disableExitButton: !0,
+ ... (3 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L1044-L1068` → after: `L503-L508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L503-L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/291.js#L503-L508) · [Before (L1044-L1068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/291.js#L1044-L1068)

```diff
-           const Dw = this.module.BPw(jw[ww], Pw);
-           if (Dw !== pw) throw Dw === Lw && (0, Fw.m)("bloxd_wasm_webgl", "optional"), new Error(`WebGL2's ${ww} look's file was refused (${null!==(Uw=tw[Dw])&&void 0!==Uw?Uw:Dw})`)
-         }));
-         return Pw.catch((() => {
-           this.loading[ww] === Pw && delete this.loading[ww]
-         })), Pw
-       }
-     }
- 
-     function Ew(ww) {
-       const Pw = ww;
-       return "function" !== typeof Pw.BPw || "function" !== typeof Pw.fPw ? null : new hw(Pw)
-     }
-   },
-   41318: (ww, Pw, Uw) => {
-     Uw.d(Pw, {
- ... (9 more removed lines; see GitHub link above)
+           null === (OO = DO.press) || void 0 === OO || OO.call(DO)
+         },
+         onClose: () => {
+           OO.finished || (0, zO.e)(), OO.signIn && (0, aO.f)()
+         }
+       })
```

#### 23. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L1072-L1082` → after: `L512-L577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L512-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/291.js#L512-L577) · [Before (L1072-L1082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/291.js#L1072-L1082)

```diff
-       return ww instanceof Error && /^\d+: (GPU device creation failed: the WebGL[12]? context is lost|no GPU adapter: the browser has no WebGL[12]? \(a new canvas has one\))/.test(ww.message)
-     }
-     class jw {
-       constructor(ww) {
-         var Pw, Uw;
-         this.lossSeen = !1, this.restoredSeen = !1, this.wake = null, this.target = void 0, this.onLost = ww => {
-           var Pw;
-           ww.preventDefault(), this.lossSeen = !0, this.restoredSeen = !1, null === (Pw = this.wake) || void 0 === Pw || Pw.call(this)
-         }, this.onRestored = () => {
-           var ww;
-           this.restoredSeen = !0, null === (ww = this.wake) || void 0 === ww || ww.call(this)
+       let {
+         onFinish: DO,
+         doneRef: MO
+       } = OO;
+       const {
+         t: SO
+       } = (0, IO.E)(), [kO, aO] = (0, TO.useState)(!1), EO = (0, TO.useRef)(!1), PO = mO((() => {
+         DO(EO.current)
+       })), xO = OO => {
+         EO.current = OO, aO(OO), PO.submit()
+       };
+       (0, TO.useEffect)((() => {
+         !PO.busy && kO && aO(!1)
+       }), [PO.busy, kO]);
+       const XO = PO.busy ? kO ? "signIn" : "done" : null,
+         pO = OO => ({
+ ... (50 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L1084-L1093` → after: `L579-L593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L579-L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/291.js#L579-L593) · [Before (L1084-L1093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/291.js#L1084-L1093)

```diff
-         const Fw = ww;
-         this.target = "function" === typeof(null === Fw || void 0 === Fw ? void 0 : Fw.addEventListener) && "function" === typeof Fw.removeEventListener ? Fw : null, null === (Pw = this.target) || void 0 === Pw || Pw.addEventListener("webglcontextlost", this.onLost), null === (Uw … [truncated]
-       }
-       waitForRestore() {
-         if (null === this.target) return Promise.resolve("no_loss_event");
-         const ww = Date.now();
-         return new Promise((Pw => {
-           let Uw = null;
-           const Dw = ww => {
-               this.wake = null, null !== Uw && clearTimeout(Uw), Pw(ww)
+       return (0, TO.useEffect)((() => {
+         (0, zO.q)()
+       }), []), (0, sO.jsxs)("div", {
+         className: HO()("Onboarding", {
+           OnboardingShort: jO
+         }),
+         children: [(0, sO.jsx)(LO.b, {
+           children: SO("homePage:onboardingTitle")
+         }), (0, sO.jsxs)("div", {
+           className: "OnboardingBody",
+           ref: eO,
+           children: [PO.field, null !== CO && (0, sO.jsx)(qO, {
+             ...pO("signIn"),
+             onPress: () => {
+               xO(!0)
```

#### 25. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L1095-L1145` → after: `L595-L616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L595-L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/291.js#L595-L616) · [Before (L1095-L1145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/291.js#L1095-L1145)

```diff
-             uw = () => {
-               if (this.restoredSeen) return void Dw("restored");
-               null !== Uw && clearTimeout(Uw);
-               const Pw = Date.now() - ww,
-                 jw = this.lossSeen ? Fw : 1e3;
-               Pw >= jw ? Dw(this.lossSeen ? "not_restored" : "no_loss_event") : Uw = setTimeout(uw, jw - Pw)
-             };
-           this.wake = uw, uw()
-         }))
-       }
-       stop() {
-         var ww, Pw;
-         this.wake = null, null === (ww = this.target) || void 0 === ww || ww.removeEventListener("webglcontextlost", this.onLost), null === (Pw = this.target) || void 0 === Pw || Pw.removeEventListener("webglcontextrestored", this.onRestored)
-       }
-     }
-   },
- ... (35 more removed lines; see GitHub link above)
+             held: "held" === CO
+           }), (0, sO.jsx)(NO, {
+             moreOptions: UO,
+             onToggleMoreOptions: iO,
+             moreOptionsBelowPresets: !yO
+           })]
+         }), (0, sO.jsxs)("div", {
+           className: "OnboardingFooter",
+           children: [yO && (0, sO.jsx)(RO, {
+             open: UO,
+             onToggle: iO
+           }), (0, sO.jsx)(QO.m, {
+             className: "OnboardingPrimaryButton",
+             padDefaultFocus: !0,
+             ...pO("done"),
+             onClick: () => {
+ ... (6 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L1148` → after: `L619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/291.js#L619) · [Before (L1148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/291.js#L1148)

```diff
-   41293: (ww, Pw, Uw) => {
+   39115: (OO, DO, MO) => {
```

#### 27. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L1150-L1171` → after: `L621-L622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L621-L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/291.js#L621-L622) · [Before (L1150-L1171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/291.js#L1150-L1171)

```diff
-       d: () => jP,
-       e: () => bw,
-       h: () => eP,
-       l: () => Iw,
-       o: () => hP,
-       q: () => KP,
-       u: () => rw,
-       w: () => Nw,
-       x: () => Jw,
-       B: () => UP,
-       C: () => DP,
-       F: () => sP,
-       G: () => nP,
-       H: () => LP,
-       I: () => wP,
-       J: () => pP,
- ... (6 more removed lines; see GitHub link above)
+       c: () => uO,
+       f: () => IO
```

#### 28. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L1173-L1349` → after: `L624-L649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L624-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/291.js#L624-L649) · [Before (L1173-L1349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/291.js#L1173-L1349)

```diff
-     var Fw = Uw(166),
-       Dw = Uw(18),
-       uw = Uw(6499),
-       jw = Uw(127),
-       pw = Uw(840),
-       ow = Uw(2478),
-       Lw = Uw(1051),
-       Kw = Uw(36),
-       tw = Uw(2472),
-       ew = Uw(1037),
-       Qw = Uw(41297),
-       hw = Uw(41356),
-       Ew = Uw(41323),
-       Zw = Uw(41358),
-       gw = Uw(41331),
-       Ww = Uw(849),
- ... (161 more removed lines; see GitHub link above)
+     var TO = MO(2601),
+       SO = MO(1989);
+     const HO = new class {
+       constructor() {
+         this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1, this.inFlight = Promise.resolve(!0), this.sendsInFlight = 0, this.heldWaiters = []
+       }
+       save(OO, DO) {
+         OO !== this.userContext && this.sendHeld(), this.userContext = OO;
+         for (const [TO, SO] of DO) this.pending.set(TO, SO);
+         if (null !== this.timer) return;
+         const MO = this.lastSentAt + 1100 - Date.now();
+         MO <= 0 ? this.send(OO) : (this.timer = setTimeout((() => {
+           this.sendHeld()
+         }), MO), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
+           "hidden" === document.visibilityState && this.sendHeld()
+         }))))
+ ... (10 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L1351` → after: `L651-L662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L651-L662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/291.js#L651-L662) · [Before (L1351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/291.js#L1351)

```diff
-         }(ww), null === ww || (0, Qw.x)(ww) || (Ow = Mw.c[ww.backend], Dw.d.followGameGpu("webgpu" === ww.backend ? ww.adapter : null), "webgpu" === ww.backend && (0, kw.d)()), ww)))
+         }));
+         this.pending.clear(), this.lastSentAt = Date.now();
+         const MO = this.heldWaiters;
+         this.heldWaiters = [];
+         const TO = SO.d.updateCosmetics(OO, DO).then((() => !0), (OO => (console.error("Failed to update cosmetics", OO), !1))),
+           HO = this.sendsInFlight > 0 ? this.inFlight : Promise.resolve(!0);
+         this.sendsInFlight++, this.inFlight = Promise.all([HO, TO]).then((OO => {
+           let [DO, MO] = OO;
+           return this.sendsInFlight--, DO && MO
+         })), this.inFlight.then((OO => {
+           for (const DO of MO) DO(OO)
+         }))
```

#### 30. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L1353-L1369` → after: `L664-L669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L664-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/291.js#L664-L669) · [Before (L1353-L1369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/291.js#L1353-L1369)

```diff
-       return Rw
-     }
- 
-     function LP() {
-       return Ow
-     }
- 
-     function KP(ww) {
-       return ww ? ww.load() : Promise.resolve().then((function() {
-         var ww = new Error("Cannot find module '@bloxd/wasm/client'");
-         throw ww.code = "MODULE_NOT_FOUND", ww
-       })).then((ww => ww.bloxdWasmClient))
-     }
- 
-     function tP(ww) {
-       Kw.h.setItem(yw, ww)
- ... (1 more removed lines; see GitHub link above)
+       whenSaved() {
+         return null === this.timer ? this.inFlight : new Promise((OO => {
+           this.heldWaiters.push(OO)
+         }))
+       }
+     };
```

#### 31. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L1372` → after: `L672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/291.js#L672) · [Before (L1372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/291.js#L1372)

```diff
-       return null !== Kw.h.getItem(yw)
+       return HO.whenSaved()
```

#### 32. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L1376-L1442` → after: `L676-L682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L676-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/291.js#L676-L682) · [Before (L1376-L1442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/291.js#L1376-L1442)

```diff
-       const Uw = Kw.h.getItem(yw);
-       return null === Uw ? function(ww) {
-         if (!1 === (0, pw.v)()) return "webgl1";
-         if (void 0 !== (0, Fw.e)(ww, "webgpu") && iw()) return "webgpu";
-         return function() {
-           try {
-             return (0, Qw.vb)((0, jw.getOperatingSystem)(), pw.o)
-           } catch (ww) {
-             return console.warn("[bloxd-wasm-client] the WebGL1 guess failed: guessing WebGL2", ww), !1
-           }
-         }() ? "webgl1" : "webgl"
-       }(ww) : "none" === Uw ? null : "string" === typeof Uw && void 0 !== (0, Fw.e)(ww, Uw) ? Uw : (Pw && console.warn(`[bloxd-wasm-client] the last join's build, ${JSON.stringify(Uw)}, is none of this client's: guessing WebGL2's`), "webgl")
-     }
-     async function hP() {
-       if (null === qw.f) return KP(null);
-       const ww = QP(qw.f, !0);
- ... (51 more removed lines; see GitHub link above)
+       for (const [MO, TO] of DO) OO.setPlayerCosmetics(MO, TO);
+       if (null === TO.gameBridge.latest("connectedGame").websocketUrl) HO.save(OO, DO);
+       else
+         for (const [MO, SO] of DO) TO.gameBridge.send("updateMyCosmetic", {
+           lD: MO,
+           dD: SO
+         })
```

#### 33. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L1445` → after: `L685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/291.js#L685) · [Before (L1445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/291.js#L1445)

```diff
-   41323: (ww, Pw, Uw) => {
+   38787: (OO, DO, MO) => {
```

#### 34. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L1448-L1489` → after: `L688-L690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L688-L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/291.js#L688-L690) · [Before (L1448-L1489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/291.js#L1448-L1489)

```diff
-       d: () => uw
-     });
-     var Fw = Uw(997);
-     const Dw = "provokingVertex";
- 
-     function uw(ww, Pw) {
-       if ("webgl" !== ww) return;
-       const Uw = new URLSearchParams(Pw).get(Dw);
-       return "first" === Uw || "last" !== Uw && null
-     }
-     const jw = new WeakSet;
- 
-     function pw(ww, Pw) {
-       var Uw, Dw;
-       let uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null !== (Uw = null === (Dw = globalThis.navigator) || void 0 === Dw ? void 0 : Dw.userAgent) && void 0 !== Uw ? Uw : "";
-       try {
- ... (26 more removed lines; see GitHub link above)
+       g: () => aO,
+       k: () => PO,
+       l: () => EO
```

#### 35. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L1491-L1493` → after: `L692-L702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L692-L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/291.js#L692-L702) · [Before (L1491-L1493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/291.js#L1491-L1493)

```diff
-     var Fw = Uw(1060),
-       Dw = Uw(1073);
-     let uw;
+     var TO = MO(662),
+       SO = MO(1552),
+       HO = MO(1501),
+       IO = MO(1415),
+       uO = MO(2332);
+     const kO = {
+       offline: "homePage:onboardingNameNoAccount",
+       outdated: "general:updatedReloading",
+       busy: "homePage:changeNameTooFast",
+       server: "homePage:changeNameFailed"
+     };
```

#### 36. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L1496-L1498` → after: `L705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/291.js#L705) · [Before (L1496-L1498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/291.js#L1496-L1498)

```diff
-       var Pw;
-       const Uw = uw;
-       return uw = void 0, null !== (Pw = ow(ww)) && void 0 !== Pw ? Pw : Uw
+       return kO[OO]
```

#### 37. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L1502-L1507` → after: `L709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/291.js#L709) · [Before (L1502-L1507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/291.js#L1502-L1507)

```diff
-       try {
-         const Pw = ow(ww);
-         void 0 !== Pw && (uw = Pw, (0, Dw.c)((0, Fw.s)(Pw.reason, Pw.message)))
-       } catch (Pw) {
-         console.warn("Couldn't keep the WebGPU loss's cause", Pw)
-       }
+       return (0, uO.d)(OO) ? "outdated" : OO instanceof TO.b ? 429 === OO.httpCode ? "busy" : "server" : "offline"
```

#### 38. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L1510-L1516` → after: `L712-L718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L712-L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/291.js#L712-L718) · [Before (L1510-L1516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/291.js#L1510-L1516)

```diff
-     function ow(ww) {
-       var Pw;
-       const Uw = null === ww || void 0 === ww || null === (Pw = ww.S_) || void 0 === Pw ? void 0 : Pw.call(ww),
-         Fw = null === ww || void 0 === ww ? void 0 : ww.f_();
-       if (void 0 === Fw) return;
-       const Dw = new Error(Fw);
-       return void 0 !== Uw && (Dw.reason = Uw), Dw
+     function LO(OO, DO, MO) {
+       return (0, IO.postJsonWithMetricsCookiesAndJsonResponse)(`${HO.clientSideServerUrls.indexUrl}${DO}`, MO, {
+         retries: 3
+       }, OO.getMetricsCookies()).catch((OO => (console.error("Bad response from the server when trying to change name:", DO, OO), {
+         outcome: "failed",
+         failure: QO(OO)
+       })))
```

#### 39. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L1520-L1592` → after: `L722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/291.js#L722) · [Before (L1520-L1592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/291.js#L1520-L1592)

```diff
-       return ww instanceof Error ? ww : void 0
-     }
- 
-     function Kw(ww, Pw) {
-       return "lost" !== ww && "frames_refused" !== ww ? {} : (0, Fw.s)("frames_refused" === ww ? ww : null === Pw || void 0 === Pw ? void 0 : Pw.reason, null === Pw || void 0 === Pw ? void 0 : Pw.message)
-     }
-   },
-   41388: (ww, Pw, Uw) => {
-     Uw.d(Pw, {
-       e: () => jw,
-       f: () => uw
-     });
-     var Fw = Uw(41390);
-     const Dw = new WeakSet;
-     const uw = {
-         webgpu: async () => (function() {
- ... (57 more removed lines; see GitHub link above)
+       return "outcome" in OO && "failed" === OO.outcome
```

#### 40. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L1596-L1623` → after: `L726-L728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L726-L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/291.js#L726-L728) · [Before (L1596-L1623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/291.js#L1596-L1623)

```diff
-       const Pw = (0, Dw.pageOperatingSystem)();
-       return null === Pw ? null : function(ww, Pw, Uw) {
-         const Dw = "software_adapter" === ww.reason ? null : ww.adapter,
-           uw = null === Dw || "" === Dw.vendor ? null : (0, Fw.g)(Dw.vendor, Dw.architecture);
-         return null !== uw && "other_intel" !== uw ? uw : jw.has(Pw) ? null : Uw()
-       }(ww, Pw, ow)
-     }
-   },
-   38533: (ww, Pw, Uw) => {
-     Uw.d(Pw, {
-       c: () => ow,
-       d: () => Kw,
-       g: () => Lw
-     });
-     var Fw = Uw(997),
-       Dw = Uw(127),
- ... (12 more removed lines; see GitHub link above)
+       return console.error("Error when trying to get with new name from DB", OO), {
+         outcome: "refused",
+         message: OO
```

#### 41. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L1625-L1626` → after: `L730-L747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L730-L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/291.js#L730-L747) · [Before (L1625-L1626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/291.js#L1625-L1626)

```diff
-       const Uw = (0, Fw.o)();
-       return null !== Uw && ww.has(Uw) ? ww => (0, Fw.k)((0, uw.d)(ww).vendor, Uw) : void 0
+     }
+     async function EO(OO) {
+       const DO = await LO(OO, "/index/name/random", {});
+       return gO(DO) ? DO : "err" in DO ? zO(DO.err) : (OO.setPlayerName(DO.name), {
+         outcome: "changed",
+         name: DO.name
+       })
+     }
+     async function PO(OO, DO) {
+       const MO = await LO(OO, "/index/name/update", {
+         name: DO
+       });
+       return gO(MO) ? MO : "err" in MO ? zO(MO.err) : MO.nameExists ? {
+         outcome: "taken"
+       } : (OO.setPlayerName(DO), {
+         outcome: "changed",
+ ... (2 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L1630` → after: `L751-L754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L751-L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/291.js#L751-L754) · [Before (L1630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/291.js#L1630)

```diff
-       return "override" === ww ? () => !0 : Pw()
+       let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
+       const TO = 1 === DO ? 1 : 10 ** (DO - 1),
+         HO = String(TO + Math.floor(MO() * (10 ** DO - TO)));
+       return `${OO.slice(0,SO.f-DO)}${HO}`
```

#### 43. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L1632-L1643` → after: `L756-L763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L756-L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/291.js#L756-L763) · [Before (L1632-L1643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/291.js#L1632-L1643)

```diff
-     async function Kw() {
-       try {
-         const ww = ow(),
-           Pw = navigator.gpu;
-         if (void 0 === ww || void 0 === Pw) return !1;
-         const Uw = await (0, uw.q)(Pw, {
-           seed: !1,
-           compatibility: ww
-         });
-         return "string" !== typeof Uw && Uw.compatibility && !(0, uw.j)(Uw.adapter)
-       } catch (ww) {
-         return console.error("WebGPU compatibility-mode adapter request failed.", ww), !1
+     const XO = [1, 2, 3, 4];
+     async function pO(OO, DO) {
+       const MO = await PO(OO, DO);
+       if ("taken" !== MO.outcome) return MO;
+       for (const TO of XO) {
+         const MO = xO(DO, TO),
+           SO = await PO(OO, MO);
+         if ("taken" !== SO.outcome) return SO
```

#### 44. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L1645-L1665` → after: `L765-L766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L765-L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/291.js#L765-L766) · [Before (L1645-L1665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/291.js#L1645-L1665)

```diff
-     }
-   },
-   41340: (ww, Pw, Uw) => {
-     Uw.d(Pw, {
-       c: () => pw,
-       f: () => ow
-     });
-     var Fw = Uw(840);
-     let Dw = !1;
- 
-     function uw() {
-       let ww = null;
-       try {
-         return ww = document.createElement("canvas").getContext("webgl2"), null !== ww
-       } catch {
-         return !1
- ... (5 more removed lines; see GitHub link above)
+       return {
+         outcome: "taken"
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/292.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/292.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76)

#### 1. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L4-L30` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/292.js#L4-L6) · [Before (L4-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/292.js#L4-L30)

```diff
-   38707: (ww, Pw, Uw) => {
-     Uw.r(Pw), Uw.d(Pw, {
-       MAX_BLOCK_ID: () => Fw,
-       armourReductionOf: () => Rw,
-       clipSizeOf: () => yw,
-       creativeAltNames: () => LP,
-       creativeCategoryOf: () => PP,
-       creativeItemCategories: () => pw,
-       creativeItemCategoryIcons: () => ow,
-       creativeItemIds: () => wP,
-       dashImpulseOf: () => Ow,
-       descriptionOf: () => Gw,
-       displayNameOf: () => xw,
-       dropsNothing: () => Vw,
-       enchantmentPerksOf: () => Nw,
-       gunTypeOf: () => Jw,
- ... (11 more removed lines; see GitHub link above)
+   38793: (OO, DO, MO) => {
+     MO.d(DO, {
+       b: () => WO
```

#### 2. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L32-L58` → after: `L8-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L8-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/292.js#L8-L51) · [Before (L32-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/292.js#L32-L58)

```diff
-     const Fw = 8832,
-       Dw = "''WL&M3GT%cM)MK$YE1aM2'I+F+O_*c^*=%'%%%%%%%K>F>%%)K=H=%%[*W5_5['[R$ZW$S%[X&NH&L5C$W$5,KS&%]]&I%^Z&NM&b7TK$Y6G,Y>%M%M7P6$WD%Vc$LZ$OY$%+Q[&;S$/G$N&W%F$W%F$S$N&G'.F$c%`'1+%)41(1(+49$(2=b$/`N,RN,K/CO-%%%HK1Q0EC$O(''P`&O$%-%%^R2-*)&%;NV/ZT%IT%3XM$%%%%%_U$%b73.%%`-T-%%%%%%L … [truncated]
-       uw = "S-$SW$$R&$WX2$)$'$)$4$)$X*$I6$-$%$%$FU1$[U1$%%%$]5$b7$VY4$%$%$%$%$%$%$%$%$%$)$N+$EG&$ZT%$IT%$3$XM$$%$%$%$%$%$Z1$Y[$$SP1$'$'$'$-&+&%&)&4&1&(&1*(*+&4&9&$&(&2&=&E$&'&%&%&%&1%_%$IY%$'%'$/%R_6$%$D.$$$Uc&$S$$S$$S$$S$$S$$S$$S$&S$&S$$S$$S$$S$$S$$S$$S$$S$$^1$S$$]I($%$M/$+$N-$% … [truncated]
-       jw = "Crafting Table|Cauldron|Sign|Iron Nugget|Gold Nugget|Diamond Nugget|Moonstone Nugget|Iron Ingot|Gold Ingot|Draugr Knight Sword|Cooked Potato|Cooked Beef|Raw Lamb|Cooked Lamb|Gold Watermelon Stag Antlers|Bear Fur|Cave Golem Eye|Frost Golem Eye|Draugr Knight Heart|Fur B … [truncated]
-       pw = ["building", "colours", "nature", "decoration", "utility", "tools", "combat", "food", "mobs", "materials", "worldTools"],
-       ow = {
-         building: "Stone Bricks",
-         colours: "Magenta Wool",
-         nature: "Grass Block",
-         decoration: "Lantern",
-         utility: "Workbench",
-         tools: "Iron Pickaxe",
-         combat: "Iron Sword",
-         food: "Apple",
-         mobs: "Pig Spawn Orb",
-         materials: "Iron Bar",
- ... (11 more removed lines; see GitHub link above)
+     var TO = MO(63),
+       SO = MO(38814),
+       HO = MO(13),
+       IO = MO(1489),
+       uO = MO(4571),
+       kO = MO(7224),
+       aO = MO(1943),
+       QO = MO(2910),
+       LO = MO(1951),
+       gO = MO(4203),
+       zO = MO(1940),
+       EO = MO(1602),
+       PO = MO(2236),
+       xO = MO(2918),
+       XO = MO(2951),
+       pO = MO(1410),
+ ... (28 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L60-L68` → after: `L53-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L53-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/292.js#L53-L65) · [Before (L60-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/292.js#L60-L68)

```diff
-     }
- 
-     function Qw(ww, Pw, Uw) {
-       const Fw = ew(ww);
-       let Dw = null,
-         uw = [];
-       return ww => {
-         const jw = Fw(ww);
-         if (0 !== jw) return null === Dw && (Dw = Pw.split(Kw.y), uw = new Array(Dw.length)), uw[jw - 1] ??= Uw(Dw[jw - 1])
+       try {
+         SO = await OO(KO.i, {
+           code: MO,
+           trafficCode: TO
+         })
+       } catch (IO) {
+         return IO instanceof wO.b && 435 === IO.httpCode && IO.errorMessageForUser === KO.l ? {
+           ok: !1,
+           reason: "tooFast"
+         } : (console.error("Redeeming a gift card failed:", IO), {
+           ok: !1,
+           reason: "failed"
+         })
```

#### 4. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L73-L146` → after: `L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/292.js#L115) · [Before (L73-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/292.js#L73-L146)

```diff
-       return ww
-     }
- 
-     function Ew(ww) {
-       return ww === Kw.f ? null : (0, Kw.E)(ww)
-     }
-     const Zw = Qw("T$$#&#$T'#$F$#$$%$B#$>#$##=$$1$.)$*#$(&$)#)$N$#$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$+##$&#$$%$*/$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$T$&$($$$*$(#$$1$$1$$1$$1$$1$$1$$)$$)$$)$$)$$)$*)$N2#$.($$1$$)$T$$$,#$4#$)##$V'#$)#[$$+#$#$($$'#%$&$$N)*$4#$ … [truncated]
-       gw = Qw("$J$#$&$$F&$23$$J$$$A$$c$$,^'$&H2$$'$$'$$0$*9$$R$#49$$($$&$$%$$$#,C(##$$#$&U)#$#$$($B+#2R$$1#7$%#+$6#$$)$J$O$#*-$1#M1$$a$$&'#%$&)$$4$.&$(;$*%$$$$$#$$#$,Z/$$T&$&V$$$Z-$###$%/V$O$$&2$*5#X$#$V%.$&2$&#$*&$$5$$E$#c2R1$&$$cc$c]$$$R%$*G=$]/=$2:$J5-$b*#G$$*T+$,(#%$+##$#4+#+ … [truncated]
-       Ww = new Map,
-       nw = new Map;
-     let sw = -1;
- 
-     function aw(ww, Pw, Uw) {
-       sw !== (0, Lw.g)() && (sw = (0, Lw.g)(), Ww.clear(), nw.clear());
-       let Fw = ww.get(Pw);
-       return void 0 === Fw && (Fw = Uw(), void 0 !== Fw && ww.set(Pw, Fw)), Fw
- ... (58 more removed lines; see GitHub link above)
+       return null === (0, SO.j)(OO) && OO.replace(/[\s-]/g, "").length >= SO.e
```

#### 5. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L150` → after: `L119-L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L119-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/292.js#L119-L334) · [Before (L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/292.js#L150)

```diff
-       return 0 !== Bw(ww)
+       let {
+         initialCode: DO,
+         onSpend: MO
+       } = OO;
+       const {
+         t: KO
+       } = (0, IO.E)(), UO = function() {
+         const OO = (0, RO.e)(),
+           [DO, MO] = (0, TO.useState)(!1);
+         return (0, TO.useEffect)((() => {
+           if (null !== OO) return;
+           const DO = setTimeout((() => {
+             MO(!0)
+           }), iO);
+           return () => {
+             clearTimeout(DO)
+ ... (200 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L153-L154` → after: `L345-L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L345-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/292.js#L345-L348) · [Before (L153-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/292.js#L153-L154)

```diff
-     function rw(ww) {
-       return zw(ww)
+     function HO() {
+       const OO = TO.featureFlags.isOwnTopLevelSite,
+         DO = SO.e.useAnswer(OO);
+       return OO ? null === DO ? null : DO ? "on" : "off" : "offSite"
```

#### 7. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L157-L158` → after: `L351-L352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L351-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/292.js#L351-L352) · [Before (L157-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/292.js#L157-L158)

```diff
-     function Iw(ww) {
-       return 0 !== fw(ww)
+     function IO() {
+       return "on" === HO()
```

#### 8. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L162-L165` → after: `L364-L367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L364-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/292.js#L364-L367) · [Before (L162-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/292.js#L162-L165)

```diff
-       const Pw = Yw(ww);
-       if (void 0 === Pw || Pw.startsWith(Kw.u)) return null === Pw || void 0 === Pw ? void 0 : Pw.slice(Kw.u.length);
-       const Uw = (0, Lw.f)(ww);
-       return void 0 === Uw ? void 0 : `${Uw}${Kw.y}${Pw}`
+       return new Date(OO).toLocaleString(void 0, {
+         dateStyle: "medium",
+         timeStyle: "short"
+       })
```

#### 9. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L169-L170` → after: `L371-L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L371-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/292.js#L371-L374) · [Before (L169-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/292.js#L169-L170)

```diff
-       var Pw;
-       return null !== (Pw = Sw(ww)) && void 0 !== Pw ? Pw : tw
+       const DO = new Date(OO);
+       return DO.toDateString() === (new Date).toDateString() ? DO.toLocaleTimeString(void 0, {
+         timeStyle: "short"
+       }) : SO(OO)
```

#### 10. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L174-L180` → after: `L377-L397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L377-L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/292.js#L377-L397) · [Before (L174-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/292.js#L174-L180)

```diff
-     function wP() {
-       if (null === bw) {
-         const ww = [],
-           Pw = new Kw.z(Dw);
-         let Uw = 0;
-         for (; !Pw.done;) Uw += (0, Kw.O)(Pw.next()), ww.push(Uw);
-         bw = Object.freeze(ww)
+     function IO(OO, DO) {
+       switch (DO.reason) {
+         case "notYetRedeemable":
+           return OO("giftCardRedeem:notYetRedeemable", {
+             time: SO(DO.redeemableAt)
+           });
+         case "verifyHuman":
+           return OO("accountRecovery:verifyHuman");
+         case "tooFast":
+           return OO(TO.l);
+         case "rateLimited":
+         case "dailyLimit":
+           return OO(`giftCardRedeem:${DO.reason}`, {
+             time: HO(DO.retryAt)
+           });
+         case "invalid":
+ ... (5 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L186-L191` → after: `L402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/292.js#L402) · [Before (L186-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/292.js#L186-L191)

```diff
-       return iw(ww)
-     }
- 
-     function UP(ww, Pw) {
-       var Uw;
-       return 0 !== ((null !== (Uw = kw(ww)) && void 0 !== Uw ? Uw : 0) & Pw)
+       return "invalid" === OO.reason || "notYetRedeemable" === OO.reason
```

#### 12. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L195` → after: `L418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/292.js#L418) · [Before (L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/292.js#L195)

```diff
-       return UP(ww, Kw.e.OnlyInSearch)
+       return "notRequired" !== (null === OO || void 0 === OO ? void 0 : OO.cancellationWaiver)
```

#### 13. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L197-L199` → after: `L420-L421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L420-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/292.js#L420-L421) · [Before (L197-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/292.js#L197-L199)

```diff
- 
-     function DP(ww) {
-       return UP(ww, Kw.e.OnlyInCategory)
+     const uO = {
+       cancellationWaiver: "1"
```

#### 14. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L203` → after: `L435-L439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L435-L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/292.js#L435-L439) · [Before (L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/292.js#L203)

```diff
-       return UP(ww, Kw.e.DevOnly)
+       const DO = OO.toUpperCase().replace(/[\s-]/g, "").replace(/O/g, "0").replace(/[IL]/g, "1");
+       if (DO.length !== SO) return null;
+       for (const MO of DO)
+         if (!TO.includes(MO)) return null;
+       return DO
```

#### 15. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L207-L231` → after: `L443-L445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L443-L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/292.js#L443-L445) · [Before (L207-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/292.js#L207-L231)

```diff
-       return !UP(ww, Kw.e.HiddenByDefault) && void 0
-     }
- 
-     function pP(ww, Pw, Uw, Fw) {
-       var Dw;
-       const uw = null !== (Dw = kw(ww)) && void 0 !== Dw ? Dw : 0;
-       return 0 !== (uw & Kw.e.DisabledInPublicLobbies) && Pw || 0 !== (uw & Kw.e.DisabledInProduction) && !0 || !Uw || !Fw && 0 !== (uw & Kw.e.DevOnly)
-     }
-     let oP = null;
- 
-     function LP() {
-       if (null === oP) {
-         const ww = jw.split(Kw.y),
-           Pw = new Map,
-           Uw = new Kw.z(uw);
-         let Fw = 0,
- ... (9 more removed lines; see GitHub link above)
+       const DO = [];
+       for (let MO = 0; MO < OO.length; MO += HO) DO.push(OO.slice(MO, MO + HO));
+       return DO.join("-")
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/293.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/293.js` (43 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663)

#### 1. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L4-L191` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/293.js#L4-L6) · [Before (L4-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/293.js#L4-L191)

```diff
-   39025: (ww, Pw, Uw) => {
-     Uw.d(Pw, {
-       d: () => Aw,
-       e: () => dw,
-       i: () => lw
-     });
-     var Fw = Uw(76),
-       Dw = Uw(459),
-       uw = Uw(4325),
-       jw = Uw(1597),
-       pw = Uw(1943),
-       ow = Uw(1853),
-       Lw = Uw(1527),
-       Kw = Uw(18),
-       tw = Uw(1409),
-       ew = Uw(39027),
- ... (172 more removed lines; see GitHub link above)
+   42441: (OO, DO, MO) => {
+     MO.r(DO), MO.d(DO, {
+       default: () => UD
```

#### 2. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L193-L197` → after: `L8-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L8-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/293.js#L8-L17) · [Before (L193-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/293.js#L193-L197)

```diff
-     var Fw = Uw(76);
-     const Dw = "bedwarsLobby";
-     var uw = Uw(4349),
-       jw = Uw(66297),
-       pw = Uw(1390),
+     MO(42446);
+     var TO = MO(2096),
+       SO = MO(1489),
+       HO = MO(7290),
+       IO = MO(6063),
+       uO = MO(2005),
+       kO = MO(39052),
+       aO = MO(1564),
+       QO = (MO(4943), MO(63)),
+       LO = MO(1348),
```

#### 3. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L199-L670` → after: `L19-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L19-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/293.js#L19-L26) · [Before (L199-L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/293.js#L199-L670)

```diff
-       Lw = Uw(459),
-       Kw = Uw(448),
-       tw = Uw(769),
-       ew = Uw(1392),
-       Qw = Uw(12235),
-       hw = Uw(2683),
-       Ew = Uw(1853),
-       Zw = Uw(2581),
-       gw = Uw(1943),
-       Ww = Uw(1527),
-       nw = Uw(66303),
-       sw = Uw(66309),
-       aw = Uw(2780),
-       Aw = Uw(42019),
-       lw = Uw(66311),
-       dw = Uw(38751),
- ... (456 more removed lines; see GitHub link above)
+       zO = MO(4960),
+       EO = MO(4970),
+       PO = MO(1940),
+       xO = MO(6797),
+       XO = MO(1602),
+       pO = MO(80),
+       wO = MO(1809),
+       CO = MO(1386);
```

#### 4. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L674-L1499` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/293.js#L30) · [Before (L674-L1499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/293.js#L674-L1499)

```diff
-         myTeam: Pw
-       } = ww;
-       const {
-         t: Uw
-       } = (0, Ww.F)();
-       return (0, Hw.jsxs)("div", {
-         className: "BedwarsBedLostBanner",
-         children: [(0, Hw.jsxs)("div", {
-           className: "BedwarsBedLostTitle FullyFancyText",
-           children: [(0, Hw.jsx)("span", {
-             className: "BedwarsBedLostItem",
-             children: (0, Hw.jsx)(aw.e, {
-               itemName: (0, dw.i)(Pw),
-               amount: 0
-             })
-           }), Uw(`${dw.f}yourBedDestroyed`)]
- ... (810 more removed lines; see GitHub link above)
+         close: DO,
```

#### 5. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1501-L1589` → after: `L32-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L32-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/293.js#L32-L36) · [Before (L1501-L1589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/293.js#L1501-L1589)

```diff
-       });
-       const Zw = pw[3],
-         gw = null === (Pw = ow.find((ww => ww.wire[1] === Zw))) || void 0 === Pw ? void 0 : Pw.wire,
-         nw = Lw.find((ww => ww[0] === tw));
-       return (0, Hw.jsxs)("div", {
-         className: "BedwarsEliminated",
-         children: [(0, Hw.jsxs)(wP.d, {
-           level: 3,
-           surface: "panel",
-           ref: Qw,
-           className: "BedwarsEliminatedCard",
-           children: [Kw && (0, Hw.jsx)(zw, {
-             result: Kw
-           }), !Kw && (0, Hw.jsxs)(Hw.Fragment, {
-             children: [(0, Hw.jsxs)("div", {
-               className: "BedwarsEliminatedTitle FullyFancyText",
- ... (73 more removed lines; see GitHub link above)
+       } = OO;
+       return (0, pO.createPortal)((0, CO.jsx)(wO.b, {
+         close: DO,
+         body: MO
+       }), document.body)
```

#### 6. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1594-L1597` → after: `L41-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L41-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/293.js#L41-L43) · [Before (L1594-L1597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/293.js#L1594-L1597)

```diff
-         wire: Pw,
-         myTeam: Uw,
-         secondsLeft: Dw,
-         close: uw
+         title: DO,
+         close: MO,
+         onContinue: TO
```

#### 7. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1601-L1602` → after: `L47-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L47-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/293.js#L47-L48) · [Before (L1601-L1602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/293.js#L1601-L1602)

```diff
-       } = (0, Ww.F)(), pw = (0, RP.e)(), Lw = (0, CP.i)(), [Kw] = (0, Fw.useState)((() => performance.now())), tw = (0, SP.k)(Kw), [, ew, , Qw, hw, Zw, nw, aw, Aw, lw] = Pw;
-       return (0, Hw.jsx)(cP.e, {
+       } = (0, SO.E)(), [IO, uO] = (0, QO.useState)(!1);
+       return (0, CO.jsx)(ZO, {
```

#### 8. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1604-L1677` → after: `L50-L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L50-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/293.js#L50-L66) · [Before (L1604-L1677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/293.js#L1604-L1677)

```diff
-         togglePointerLock: !1,
-         closeOnPressBackground: !1,
-         className: "BedwarsResultsScreen MatchResultsScreen",
-         children: (0, Hw.jsxs)("section", {
-           className: ow()("BedwarsResults", "win" === ew ? "Won" : "Lost"),
-           role: "dialog",
-           "aria-modal": "true",
-           "aria-labelledby": "bedwarsResultsTitle",
-           children: [(0, Hw.jsxs)("header", {
-             id: "bedwarsResultsTitle",
-             className: "BedwarsResultsTop",
-             children: [(0, Hw.jsx)(sw.g, {
-               children: fw(jw, Pw)
-             }), "spectated" !== ew && "" !== Qw && (0, Hw.jsx)("div", {
-               className: "BedwarsResultsWhy SmallTextBold",
-               style: (0, dw.o)(Qw),
- ... (58 more removed lines; see GitHub link above)
+         children: (0, CO.jsxs)("div", {
+           className: "GiftCardCheckoutStep",
+           children: [(0, CO.jsx)(XO.b, {
+             children: DO
+           }), (0, CO.jsxs)("label", {
+             className: "GiftCardConsent",
+             children: [(0, CO.jsx)(xO.c, {
+               checked: IO,
+               onChange: OO => {
+                 uO(OO.target.checked)
+               }
+             }), HO("giftCard:consent")]
+           }), (0, CO.jsx)(PO.m, {
+             className: "GiftCardCheckoutContinue",
+             disabled: !IO,
+             onClick: TO,
+ ... (1 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1685` → after: `L82-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L82-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/293.js#L82-L85) · [Before (L1685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/293.js#L1685)

```diff
-         mvp: [Pw, Uw, Fw, , , Dw, uw]
+         card: DO,
+         to: MO,
+         from: TO,
+         message: HO
```

#### 10. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1689-L1698` → after: `L89-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L89-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/293.js#L89-L97) · [Before (L1689-L1698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/293.js#L1689-L1698)

```diff
-       } = (0, Ww.F)(), pw = (0, sw.t)();
-       return (0, Hw.jsxs)(wP.d, {
-         level: 3,
-         surface: "panel",
-         className: "BedwarsResultsMvp",
-         style: (0, dw.o)(Fw),
-         children: [(0, Hw.jsx)("span", {
-           className: "BedwarsResultsCrown",
-           children: (0, Hw.jsx)(Ew.b, {
-             name: "crown"
+       } = (0, SO.E)();
+       return (0, CO.jsxs)("div", {
+         className: "GiftCardPrintCard",
+         children: [(0, CO.jsx)("div", {
+           className: "GiftCardPrintCardBrand",
+           children: "bloxd.io"
+         }), "" !== MO && (0, CO.jsx)("div", {
+           children: IO("giftCard:printCardTo", {
+             name: MO
```

#### 11. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1701-L1703` → after: `L100-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L100-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/293.js#L100-L109) · [Before (L1701-L1703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/293.js#L1701-L1703)

```diff
-           className: "BedwarsResultsMvpHead",
-           children: (0, Hw.jsx)(sw.c, {
-             playerId: Pw
+           className: "GiftCardPrintCardGems",
+           children: IO("giftCard:codeGems", {
+             gems: DO.gems.toLocaleString()
+           })
+         }), "" !== HO && (0, CO.jsx)("p", {
+           className: "GiftCardPrintCardMessage",
+           children: HO
+         }), "" !== TO && (0, CO.jsx)("div", {
+           children: IO("giftCard:printCardFrom", {
+             name: TO
```

#### 12. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1706-L1710` → after: `L112-L113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L112-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/293.js#L112-L113) · [Before (L1706-L1710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/293.js#L1706-L1710)

```diff
-           className: "BedwarsResultsMvpLabel SmallTextBold",
-           children: jw(`${qw}mvp`)
-         }), (0, Hw.jsx)("div", {
-           className: "BedwarsResultsMvpName SmallTextBold",
-           children: pw(Uw)
+           className: "GiftCardPrintCardCode",
+           children: (0, UO.g)(DO.code)
```

#### 13. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1712-L1716` → after: `L115-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L115-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/293.js#L115-L116) · [Before (L1712-L1716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/293.js#L1712-L1716)

```diff
-           className: "BedwarsResultsMvpStats SmallTextBold",
-           children: jw(`${qw}mvpStats`, {
-             finalKills: String(Dw),
-             beds: String(uw)
-           })
+           className: "GiftCardPrintCardRedeem",
+           children: IO("giftCard:printCardRedeem")
```

#### 14. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1723-L1724` → after: `L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/293.js#L124) · [Before (L1723-L1724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/293.js#L1723-L1724)

```diff
-         entry: [Pw, Uw],
-         mine: Fw
+         cards: MO
```

#### 15. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1728-L1736` → after: `L128-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L128-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/293.js#L128-L170) · [Before (L1728-L1736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/293.js#L1728-L1736)

```diff
-       } = (0, Ww.F)();
-       return (0, Hw.jsxs)("li", {
-         className: ow()("BedwarsResultsPlace SmallTextBold", {
-           Mine: Fw
-         }),
-         style: (0, dw.o)(Pw),
-         children: [(0, Hw.jsxs)("span", {
-           className: "BedwarsResultsPlaceNumber",
-           children: ["#", Uw]
+       } = (0, SO.E)(), [HO, IO] = (0, QO.useState)(MO[0].code), [uO, kO] = (0, QO.useState)(""), [aO, LO] = (0, QO.useState)(""), [gO, zO] = (0, QO.useState)(""), EO = null !== (DO = MO.find((OO => OO.code === HO))) && void 0 !== DO ? DO : MO[0];
+       (0, jO.d)(iO, !0);
+       const xO = OO => `${TO("giftCard:codeGems",{gems:OO.gems.toLocaleString()})} \xb7 ${(0,UO.g)(OO.code)}`,
+         XO = {
+           card: EO,
+           to: uO,
+           from: aO,
+           message: gO
+         };
+       return (0, CO.jsxs)("div", {
+         className: "GiftCardPrint",
+         children: [(0, CO.jsx)("h2", {
+           children: TO("giftCard:printTitle")
+         }), (0, CO.jsxs)("div", {
+           className: "GiftCardPrintFields",
+           children: [MO.length > 1 && (0, CO.jsx)(AO.d, {
+ ... (27 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1738-L1741` → after: `L172-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L172-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/293.js#L172-L182) · [Before (L1738-L1741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/293.js#L1738-L1741)

```diff
-           team: Pw
-         }), (0, Hw.jsx)("span", {
-           className: "BedwarsResultsPlaceTeam",
-           children: (0, dw.l)(Dw, Pw)
+           ...XO
+         }), (0, pO.createPortal)((0, CO.jsx)("div", {
+           className: "GiftCardPrintRoot",
+           children: (0, CO.jsx)(YO, {
+             ...XO
+           })
+         }), document.body), (0, CO.jsx)(PO.m, {
+           onClick: () => {
+             window.print()
+           },
+           children: TO("giftCard:print")
```

#### 17. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1749-L1750` → after: `L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/293.js#L207) · [Before (L1749-L1750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/293.js#L1749-L1750)

```diff
-         store: Dw,
-         mode: jw
+         card: DO
```

#### 18. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1752-L1770` → after: `L209-L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L209-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/293.js#L209-L229) · [Before (L1752-L1770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/293.js#L1752-L1770)

```diff
-       const pw = "lobby" !== (null !== (Pw = null === (Uw = (0, lw.f)(Dw, "hud").wire) || void 0 === Uw ? void 0 : Uw[0]) && void 0 !== Pw ? Pw : "lobby");
-       return (0, YP.c)(pw), (0, Fw.useEffect)((() => {
-         const ww = (0, uw.V)((ww => (0, Hw.jsx)(kP, {
-             store: Dw,
-             state: ww,
-             noTierLossKey: jw.noTierLossKey
-           })), {
-             closesOnRespawn: !0
-           }),
-           Pw = (0, uw.O)(((ww, Pw) => (0, Hw.jsx)(GP, {
-             store: Dw,
-             actions: ww,
-             showing: Pw
-           })));
-         return () => {
-           ww(), Pw()
- ... (3 more removed lines; see GitHub link above)
+       const {
+         t: MO
+       } = (0, SO.E)(), TO = DO.gems.toLocaleString();
+       return (0, CO.jsxs)("li", {
+         className: "GiftCardCode",
+         children: [(0, CO.jsx)("span", {
+           className: "SmallTextBold",
+           children: MO("giftCard:codeGems", {
+             gems: TO
+           })
+         }), "active" === DO.status ? (0, CO.jsx)(sO.b, {
+           text: (0, UO.g)(DO.code)
+         }) : (0, CO.jsx)("span", {
+           className: "GiftCardCodeStatus",
+           children: MO(qO[DO.status])
+         }), "active" === DO.status && DO.redeemableAt > Date.now() && (0, CO.jsx)("span", {
+ ... (5 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1775-L1781` → after: `L234-L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L234-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/293.js#L234-L301) · [Before (L1775-L1781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/293.js#L1775-L1781)

```diff
-       return (0, Hw.jsxs)(Hw.Fragment, {
-         children: [(0, Hw.jsx)(zP, {
-           ...ww
-         }), (0, Hw.jsx)(XP, {
-           ...ww
-         }), (0, Hw.jsx)(Vw, {
-           ...ww
+       let {
+         intentIds: DO
+       } = OO;
+       const {
+         t: MO
+       } = (0, SO.E)(), [TO, HO] = (0, QO.useState)(null), [IO, uO] = (0, QO.useState)(!1), [kO, aO] = (0, QO.useState)(!0), [LO, gO] = (0, QO.useState)(0), [zO, xO] = (0, QO.useState)(DO);
+       zO !== DO && (xO(DO), gO(0)), (0, QO.useEffect)((() => {
+         let OO, MO = !1;
+         aO(!0);
+         const TO = DO => {
+           aO(!1);
+           const MO = hO[LO];
+           DO || void 0 === MO || (OO = setTimeout((() => {
+             gO(LO + 1)
+           }), MO))
+         };
+ ... (52 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1785-L1813` → after: `L305-L337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L305-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/293.js#L305-L337) · [Before (L1785-L1813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/293.js#L1785-L1813)

```diff
-     const bP = "BedwarsUi";
-     class wU {
-       constructor(ww) {
-         this.mode = ww, this.store = new Rw, this.votes = null, this.unregisterUi = null
-       }
-       open(ww) {
-         let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-         document.body.classList.add(bP);
-         const Uw = (0, jw.h)(ww);
-         this.votes = Uw, this.unregisterUi = (0, uw.W)((0, Fw.createElement)(Fw.Fragment, null, (0, Fw.createElement)(NP, {
-           store: this.store,
-           votes: Uw,
-           mode: this.mode
-         }), Pw), {
-           content: (0, Fw.createElement)(Sw, {
-             store: this.store,
- ... (13 more removed lines; see GitHub link above)
+     var BO = MO(39055),
+       mO = MO(2093),
+       FO = MO(3216),
+       tO = MO(4652),
+       oO = MO(4654),
+       vO = MO(4937);
+     const VO = new Intl.NumberFormat(void 0, {
+         style: "currency",
+         currency: "USD"
+       }),
+       bO = 15e3,
+       GO = new Map(mO.e.map((OO => {
+         const DO = FO.p.findIndex((DO => {
+           let {
+             usdPrice: MO,
+             amount: TO
+ ... (17 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1817-L1837` → after: `L354-L372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L354-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/293.js#L354-L372) · [Before (L1817-L1837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/293.js#L1817-L1837)

```diff
-   },
-   38751: (ww, Pw, Uw) => {
-     Uw.d(Pw, {
-       B: () => Qw,
-       C: () => ew,
-       D: () => ow,
-       F: () => Kw,
-       G: () => Ww,
-       b: () => uw,
-       f: () => Dw,
-       i: () => pw,
-       j: () => tw,
-       l: () => Lw,
-       o: () => jw,
-       p: () => Ew,
-       t: () => Zw,
- ... (5 more removed lines; see GitHub link above)
+     var MD = MO(4636),
+       TD = MO(390);
+     const SD = {
+       day: TD.l,
+       week: 7 * TD.l
+     };
+     TD.o;
+ 
+     function HD(OO, DO) {
+       const MO = SD[OO];
+       return (Math.floor(DO / MO) + 1) * MO
+     }
+     var ID = MO(4737),
+       uD = MO(4696),
+       kD = MO(4753),
+       aD = MO(18),
+ ... (3 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1840-L1842` → after: `L375-L380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L375-L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/293.js#L375-L380) · [Before (L1840-L1842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/293.js#L1840-L1842)

```diff
-       if ("" !== ww) return {
-         "--team": (0, Fw.U)(ww),
-         "--teamText": (0, Fw.Y)(ww)
+       return {
+         kind: "info",
+         key: "giftCard:paymentUnconfirmed",
+         values: {
+           reference: OO
+         }
```

#### 23. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1846-L1847` → after: `L384-L499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L384-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/293.js#L384-L499) · [Before (L1846-L1847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/293.js#L1846-L1847)

```diff
-     function pw(ww) {
-       return `${(0,Fw.Q)(ww)} Bed`
+     function ED() {
+       const OO = (0, kD.c)(),
+         [DO, MO] = (0, QO.useState)(null),
+         [TO, SO] = (0, QO.useState)([]),
+         [HO, IO] = (0, QO.useState)((() => gD)),
+         [uO] = (0, QO.useState)((() => new ID.c(oO.getBillingClient, oO.addPurchaseRecordOrTimerListener))),
+         kO = (0, QO.useRef)(new Set),
+         aO = (0, QO.useRef)(!1);
+ 
+       function LO(OO) {
+         SO((DO => DO.includes(OO) ? DO : [...DO, OO]))
+       }(0, QO.useEffect)((() => {
+         aO.current = !0;
+         const OO = uO.listen(),
+           DO = kO.current;
+         return () => {
+ ... (100 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1851-L1852` → after: `L503-L507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L503-L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/293.js#L503-L507) · [Before (L1851-L1852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/293.js#L1851-L1852)

```diff
-       const Pw = /^_?(\w+) Bed$/.exec(ww);
-       return Pw ? (0, Fw.G)(Pw[1]) : null
+       const DO = Math.max(1, OO);
+       return {
+         "--gift-card-columns": DO,
+         "--gift-card-phone-columns": 4 === DO ? 2 : DO
+       }
```

#### 25. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1855-L1856` → after: `L510-L616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L510-L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/293.js#L510-L616) · [Before (L1855-L1856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/293.js#L1855-L1856)

```diff
-     function Lw(ww, Pw) {
-       return ww(`${Dw}team_${Pw}`)
+     function xD() {
+       const {
+         t: OO
+       } = (0, SO.E)(), {
+         onSale: DO,
+         cards: MO,
+         waiverRequired: TO
+       } = function() {
+         var OO, DO;
+         const [MO, TO] = (0, QO.useState)(null), [SO, HO] = (0, QO.useState)(!0), [IO, uO] = (0, QO.useState)(0);
+         (0, QO.useEffect)((() => {
+           let OO, DO = !1;
+           return OD().then((OO => {
+             DO || (TO(OO), HO(!1))
+           }), (MO => {
+             console.warn("Billing: loading the gift card offering failed, so the page shows US list prices until it loads:", MO), DO || (HO(!1), OO = setTimeout((() => {
+ ... (91 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1859-L1866` → after: `L622-L647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L622-L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/293.js#L622-L647) · [Before (L1859-L1866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/293.js#L1859-L1866)

```diff
-     function Kw(ww, Pw) {
-       return [...ww.filter((ww => {
-         let [Uw] = ww;
-         return Uw === Pw
-       })), ...ww.filter((ww => {
-         let [Uw] = ww;
-         return Uw !== Pw
-       }))]
+     function CD() {
+       const {
+         t: OO
+       } = (0, SO.E)(), [DO, MO] = (0, QO.useState)(!1);
+       return (0, CO.jsxs)(CO.Fragment, {
+         children: [(0, CO.jsx)(pD.b, {
+           onClick: () => {
+             MO(!0)
+           },
+           children: OO("giftCard:termsTitle")
+         }), DO && (0, CO.jsx)(ZO, {
+           close: () => {
+             MO(!1)
+           },
+           children: (0, CO.jsxs)("div", {
+             className: "GiftCardTerms",
+ ... (10 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1869-L1870` → after: `L652-L736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L652-L736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/293.js#L652-L736) · [Before (L1869-L1870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/293.js#L1869-L1870)

```diff
-     function tw(ww, Pw) {
-       return ww(`${Dw}phase_${Pw}`)
+     function UD() {
+       const {
+         t: OO
+       } = (0, SO.E)();
+       return (0, XD.l)() ? (0, CO.jsxs)(HO.d, {
+         children: [(0, CO.jsxs)("main", {
+           className: "GiftCardPageBody",
+           children: [(0, CO.jsxs)("header", {
+             className: "GiftCardPageHeader",
+             children: [(0, CO.jsx)("h1", {
+               className: "FullyFancyText",
+               children: OO("giftCard:heading")
+             }), (0, CO.jsx)("p", {
+               className: "SmallTextBold",
+               children: OO("giftCard:subline")
+             })]
+ ... (69 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1874-L1890` → after: `L770-L773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L770-L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/293.js#L770-L773) · [Before (L1874-L1890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/293.js#L1874-L1890)

```diff
-       switch (ww) {
-         case "moonstone2":
-         case "moonstone3":
-           return "Moonstone";
-         case "diamond2":
-         case "diamond3":
-           return "Diamond";
-         case "centreGensRare":
-           return "Rare Lucky Block";
-         case "outerGensSuper":
-           return "Super Lucky Block";
-         case "bedsGone":
-           return "Red Bed";
-         case "unfortifyBeds":
-         case "slowerRespawns":
-           return null
- ... (1 more removed lines; see GitHub link above)
+       return new Date(OO).toLocaleString(void 0, {
+         dateStyle: "medium",
+         timeStyle: "short"
+       })
```

#### 29. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1894` → after: `L777-L780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L777-L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/293.js#L777-L780) · [Before (L1894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/293.js#L1894)

```diff
-       return "slowerRespawns" === ww ? "hourglass" : "shield-halved"
+       const DO = new Date(OO);
+       return DO.toDateString() === (new Date).toDateString() ? DO.toLocaleTimeString(void 0, {
+         timeStyle: "short"
+       }) : SO(OO)
```

#### 30. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1898-L1901` → after: `L783-L804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L783-L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/293.js#L783-L804) · [Before (L1898-L1901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/293.js#L1898-L1901)

```diff
-     function Ew(ww, Pw, Uw) {
-       return hw.has(Pw) ? ww(`${Dw}upgrade_${Pw}`, {
-         level: (0, Fw.I)(Uw)
-       }) : ww("alarm" === Pw && Uw >= 2 ? `${Dw}upgrade_recallAlarm` : `${Dw}upgrade_${Pw}`)
+     function IO(OO, DO) {
+       switch (DO.reason) {
+         case "notYetRedeemable":
+           return OO("giftCardRedeem:notYetRedeemable", {
+             time: SO(DO.redeemableAt)
+           });
+         case "verifyHuman":
+           return OO("accountRecovery:verifyHuman");
+         case "tooFast":
+           return OO(TO.l);
+         case "rateLimited":
+         case "dailyLimit":
+           return OO(`giftCardRedeem:${DO.reason}`, {
+             time: HO(DO.retryAt)
+           });
+         case "invalid":
+ ... (6 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1905-L1912` → after: `L808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/293.js#L808) · [Before (L1905-L1912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/293.js#L1905-L1912)

```diff
-       return ww.chest ? null : uw.map((Pw => {
-         let Uw = 0;
-         for (const Dw of ww.player) {
-           var Fw;
-           if ((null === Dw || void 0 === Dw ? void 0 : Dw.name) === Pw) Uw += null !== (Fw = Dw.amount) && void 0 !== Fw ? Fw : 1
-         }
-         return Uw
-       })).join(",")
+       return "invalid" === OO.reason || "notYetRedeemable" === OO.reason
```

#### 32. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1916-L1927` → after: `L818-L827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L818-L827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/293.js#L818-L827) · [Before (L1916-L1927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/293.js#L1916-L1927)

```diff
-       return ww.split(",").map(Number)
-     }
- 
-     function Ww(ww, Pw) {
-       const Uw = null === Pw ? void 0 : gw(Pw);
-       return Object.fromEntries(uw.map(((Pw, Fw) => {
-         var Dw;
-         const uw = ww[Pw],
-           jw = null !== (Dw = null === uw || void 0 === uw ? void 0 : uw.amount) && void 0 !== Dw ? Dw : 0,
-           pw = null === uw || void 0 === uw ? void 0 : uw.inventoryAmount;
-         return [Pw, Uw && void 0 !== pw ? Math.max(0, jw + Uw[Fw] - pw) : jw]
-       })))
+       let {
+         title: DO
+       } = OO;
+       return (0, TO.jsx)("h2", {
+         className: "StoreSectionDivider",
+         children: (0, TO.jsx)("span", {
+           className: "StoreSectionDividerTitle",
+           children: DO
+         })
+       })
```

#### 33. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1930-L1935` → after: `L840-L868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L840-L868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/293.js#L840-L868) · [Before (L1930-L1935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/293.js#L1930-L1935)

```diff
-     function nw(ww, Pw) {
-       const Uw = gw(Pw);
-       return uw.every(((Pw, Fw) => {
-         var Dw;
-         return (null === (Dw = ww[Pw]) || void 0 === Dw ? void 0 : Dw.inventoryAmount) === Uw[Fw]
-       }))
+     function kO(OO) {
+       let {
+         text: DO,
+         shareLabel: MO
+       } = OO;
+       const {
+         t: kO
+       } = (0, SO.E)(), [aO, QO] = (0, HO.k)(), LO = void 0 !== MO && (0, HO.e)();
+       return (0, uO.jsxs)("div", {
+         className: "CopyTextRow",
+         children: [(0, uO.jsx)("div", {
+           className: "CopyTextRowText",
+           children: DO
+         }), (0, uO.jsx)(IO.f, {
+           className: "CopyTextRowButton",
+           onClick: () => {
+ ... (13 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1938` → after: `L871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/293.js#L871) · [Before (L1938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/293.js#L1938)

```diff
-   66281: (ww, Pw, Uw) => {
+   39160: (OO, DO, MO) => {
```

#### 35. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1940` → after: `L873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/293.js#L873) · [Before (L1940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/293.js#L1940)

```diff
-       b: () => pw
+       d: () => SO
```

#### 36. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1942-L1945` → after: `L875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/293.js#L875) · [Before (L1942-L1945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/293.js#L1942-L1945)

```diff
-     var Fw = Uw(472),
-       Dw = Uw(42286),
-       uw = Uw(44715);
-     const jw = ["Leaf Bed", "_Leaf Bed Head", ...Fw.Mc.flatMap((ww => [`${ww} Bed`, `_${ww} Bed Head`, `${ww} Strongbed`, `_${ww} Strongbed Head`]))];
+     var TO = MO(63);
```

#### 37. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1947-L1956` → after: `L877-L882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L877-L882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/293.js#L877-L882) · [Before (L1947-L1956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/293.js#L1947-L1956)

```diff
-     function pw() {
-       let ww;
-       return {
-         onCreate(Pw) {
-           ww = Pw
-         },
-         altVetoBlocks: jw,
-         onPlayerAttemptAltAction(Pw, Uw, Fw, jw, pw, ow) {
-           var Lw;
-           if ((0, Dw.d)(ww.getMetaInfo(pw).rootName) && !ww.isEntityInteractable(ow) && (0, uw.g)(null === (Lw = ww.oR(Pw)) || void 0 === Lw ? void 0 : Lw.typeObj.type)) return "preventAction"
+     function SO(OO, DO) {
+       (0, TO.useLayoutEffect)((() => {
+         if (!DO) return;
+         const MO = document.documentElement.classList;
+         return MO.add(OO), () => {
+           MO.remove(OO)
```

#### 38. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1958` → after: `L884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/293.js#L884) · [Before (L1958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/293.js#L1958)

```diff
-       }
+       }), [OO, DO])
```

#### 39. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1961-L1964` → after: `L887-L897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L887-L897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/293.js#L887-L897) · [Before (L1961-L1964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/293.js#L1961-L1964)

```diff
-   42286: (ww, Pw, Uw) => {
-     function Fw(ww) {
-       return ww.includes("Leaf Bed")
-     }
+   38802: (OO, DO, MO) => {
+     MO.d(DO, {
+       e: () => SO,
+       i: () => TO,
+       l: () => HO,
+       o: () => uO,
+       q: () => IO
+     });
+     const TO = "/index/gift-cards/redeem",
+       SO = "/index/gift-cards/purchased",
+       HO = "giftCardRedeem:tooFast";
```

#### 40. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1967` → after: `L900-L903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L900-L903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/293.js#L900-L903) · [Before (L1967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/293.js#L1967)

```diff
-       return / Bed(?: Head)?(?:\||$)/.test(ww) && !Fw(ww)
+       return "notRequired" !== (null === OO || void 0 === OO ? void 0 : OO.cancellationWaiver)
+     }
+     const uO = {
+       cancellationWaiver: "1"
```

#### 41. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1971` → after: `L917-L921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L917-L921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/293.js#L917-L921) · [Before (L1971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/293.js#L1971)

```diff
-       return ww.includes(" Strongbed")
+       const DO = OO.toUpperCase().replace(/[\s-]/g, "").replace(/O/g, "0").replace(/[IL]/g, "1");
+       if (DO.length !== SO) return null;
+       for (const MO of DO)
+         if (!TO.includes(MO)) return null;
+       return DO
```

#### 42. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1975` → after: `L925-L927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L925-L927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/293.js#L925-L927) · [Before (L1975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/293.js#L1975)

```diff
-       return Fw(ww) || Dw(ww) || uw(ww)
+       const DO = [];
+       for (let MO = 0; MO < OO.length; MO += HO) DO.push(OO.slice(MO, MO + HO));
+       return DO.join("-")
```

#### 43. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1977-L1983` → after: `L929-L930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L929-L930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/293.js#L929-L930) · [Before (L1977-L1983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/293.js#L1977-L1983)

```diff
-     Uw.d(Pw, {
-       d: () => jw,
-       f: () => Fw,
-       j: () => uw,
-       k: () => Dw
-     })
-   }
+   },
+   42446: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/294.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/294.js` (41 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b)

#### 1. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/294.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/294.js#L4)

```diff
-   41149: (ww, Pw, Uw) => {
+   38863: (OO, DO, MO) => {
```

#### 2. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L6-L16` → after: `L6-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L6-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/294.js#L6-L16) · [Before (L6-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/294.js#L6-L16)

```diff
-       d: () => lw,
-       h: () => dw,
-       j: () => qw
-     });
-     var Fw = Uw(41143),
-       Dw = Uw(6376),
-       uw = Uw(41157),
-       jw = Uw(6389);
-     const pw = new(Uw(41160).e)(new URL(Uw.p + Uw.u(44), Uw.b), {
-       name: "figurePictureWorker",
-       type: "module"
+       c: () => zD,
+       g: () => lD,
+       i: () => DM,
+       l: () => OM,
+       m: () => TM,
+       q: () => iD,
+       r: () => fD,
+       v: () => ND,
+       z: () => qD,
+       C: () => MM,
+       F: () => dD
```

#### 3. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L18-L26` → after: `L18-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L18-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/294.js#L18-L56) · [Before (L18-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/294.js#L18-L26)

```diff
-     var ow = Uw(1161),
-       Lw = Uw(127);
-     const Kw = 3e4,
-       tw = 1e4;
-     let ew = null,
-       Qw = !1,
-       hw = 0;
-     const Ew = new Map;
-     const Zw = !1;
+     var TO = MO(901),
+       SO = MO(13),
+       HO = MO(96),
+       IO = MO(2146),
+       uO = MO(6925),
+       kO = MO(5782),
+       aO = MO(5788),
+       QO = MO(5945),
+       LO = MO(5928),
+       gO = MO(5950),
+       zO = MO(5955),
+       EO = MO(27);
+     const {
+       windows: PO,
+       target: xO,
+       stepDown: XO,
+ ... (23 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L28-L29` → after: `L58-L335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L58-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/294.js#L58-L335) · [Before (L28-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/294.js#L28-L29)

```diff
-     function gw() {
-       return !Qw && "undefined" !== typeof Worker && "undefined" !== typeof OffscreenCanvas && "function" === typeof OffscreenCanvas.prototype.convertToBlob && "function" === typeof createImageBitmap && "undefined" !== typeof FileReader && !(0, Lw.isWebKit)()
+     function jO(OO, DO, MO) {
+       const {
+         fast: TO,
+         masked: SO,
+         longFrame: HO,
+         paced: IO
+       } = OO;
+       return !HO && (TO && !IO || DO) ? SO && !MO ? "hold" : "rise" : SO ? OO.dropping ? "break" : "hold" : (HO ? TO || DO : TO && !MO) ? "hold" : "break"
+     }
+     const eO = PO.windowMs,
+       yO = PO.settleMs,
+       iO = PO.graceMs,
+       YO = PO.minIntervals,
+       WO = 1e3 * YO / eO,
+       fO = Math.floor(1e4 / eO),
+       NO = wO.backoffMs,
+ ... (262 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L34-L38` → after: `L344-L367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L344-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/294.js#L344-L367) · [Before (L34-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/294.js#L34-L38)

```diff
-       Qw || console.warn(`[loading-character] pictures are taken on the page, as their worker ${ww}`), Qw = !0, null === (Pw = ew) || void 0 === Pw || Pw.then((ww => {
-         ww.terminate()
-       }), (() => {})), ew = null;
-       for (const Uw of Ew.values()) Uw("failed");
-       Ew.clear()
+       const MO = Math.floor(OO + 1e-6),
+         TO = null !== (DO = cO[MO]) && void 0 !== DO ? DO : "many";
+       return OO - MO < .001 ? TO : `${TO} plus`
+     }
+ 
+     function BO(OO) {
+       let {
+         fps: DO,
+         targetFps: MO
+       } = OO;
+       if (null === DO || null === MO || MO <= 0) return "fps unread";
+       const {
+         cleanShare: TO,
+         dropShare: SO
+       } = aO.c.target;
+       return DO >= MO * TO ? "fps at target" : DO < MO * SO ? "fps dropping" : "fps near target"
+ ... (8 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L42-L61` → after: `L371-L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L371-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/294.js#L371-L374) · [Before (L42-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/294.js#L42-L61)

```diff
-       return ew ??= (async () => {
-         const ww = await async function() {
-           return await pw.ready(), pw.start()
-         }(), Pw = new Promise(((Pw, Uw) => {
-           ww.onmessage = Uw => {
-             var Fw;
-             let {
-               data: Dw
-             } = Uw;
-             "started" !== Dw.type ? "failed" !== Dw.type ? (null === (Fw = Ew.get(Dw.id)) || void 0 === Fw || Fw(Dw.url), Ew.delete(Dw.id)) : Ww(`failed a picture (${Dw.message})`) : Pw(ww)
-           }, ww.onerror = ww => {
-             ww.preventDefault();
-             const Pw = ww.message || "its script did not load or run";
-             Ww(`stopped (${Pw})`), Uw(new Error(Pw))
-           }
-         }));
- ... (4 more removed lines; see GitHub link above)
+       var OO, DO;
+       if ("undefined" === typeof document) return !1;
+       const MO = document;
+       return null !== (null !== (OO = null !== (DO = MO.fullscreenElement) && void 0 !== DO ? DO : MO.webkitFullscreenElement) && void 0 !== OO ? OO : null) || "function" === typeof window.matchMedia && window.matchMedia("(display-mode: fullscreen)").matches
```

#### 7. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L63-L69` → after: `L376-L392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L376-L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/294.js#L376-L392) · [Before (L63-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/294.js#L63-L69)

```diff
-     const sw = 480,
-       aw = {
-         page: "bloxd-figure-picture-page",
-         snapshot: "bloxd-figure-picture-snapshot",
-         worker: "bloxd-figure-picture-worker",
-         keep: "bloxd-figure-picture-keep"
-       };
+     const tO = new class {
+       constructor() {
+         this.sent = new Set, this.governorSent = 0
+       }
+       take(OO) {
+         const DO = !rO.includes(OO);
+         return !(this.sent.has(OO) || DO && this.governorSent >= 3) && (this.sent.add(OO), DO && this.governorSent++, !0)
+       }
+     };
+     var oO = MO(38872),
+       vO = MO(3096),
+       VO = MO(6037),
+       bO = MO(6899);
+     const GO = "autoGraphics",
+       nO = "autoGraphicsProbe",
+       OD = 6048e5,
+ ... (1 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L71-L77` → after: `L394-L395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L394-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/294.js#L394-L395) · [Before (L71-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/294.js#L71-L77)

```diff
-     function Aw(ww, Pw) {
-       try {
-         performance.measure(ww, {
-           start: Pw,
-           end: performance.now()
-         })
-       } catch {}
+     function MD() {
+       return (0, kO.N)(SO.e.get("clientEscMenuOptions").pixelScale) * (0, kO.J)()
```

#### 9. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L80-L184` → after: `L398-L421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L398-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/294.js#L398-L421) · [Before (L80-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/294.js#L80-L184)

```diff
-     function lw(ww) {
-       const Pw = Math.min(ww.width, Math.round(ww.height * Dw.e));
-       return {
-         canvas: ww,
-         x: Math.round((ww.width - Pw) / 2),
-         width: Pw,
-         y: 0,
-         height: ww.height
-       }
-     }
- 
-     function dw(ww, Pw, Uw, Dw) {
-       return new Promise((uw => {
-         let pw = !1;
-         const Kw = Dw => {
-           (0, Fw.e)((() => {
- ... (89 more removed lines; see GitHub link above)
+     function TD() {
+       return (0, LO.e)() || (0, zO.j)()
+     }
+ 
+     function SD() {
+       const OO = MD(),
+         DO = (0, kO.y)(OO);
+       return TD() ? function(OO, DO) {
+         const MO = ZD(OO, DO) + 1;
+         return OO.slice(MO < OO.length ? MO : 0)
+       }(DO, OO) : (0, gO.k)() ? (0, gO.g)(DO, OO) : null === (0, LO.i)() ? DO : DO.slice(ZD(DO, OO))
+     }
+     let HD = null;
+ 
+     function ID() {
+       if (null === HD) {
+ ... (8 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L186-L187` → after: `L423-L445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L423-L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/294.js#L423-L445) · [Before (L186-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/294.js#L186-L187)

```diff
-         Kw(Dw)
-       }))
+         else {
+           const TO = Number(OO),
+             SO = 1 === TO ? (0, vO.f)() ? MO : DO : TO > .5 && TO < 1 ? TO : 0;
+           0 !== TO && 0 === SO && console.warn(`?stepProbe=${OO} is not 0, 1 or a share over 0.5 and under 1: the probe is off`), HD = {
+             share: SO,
+             byUrl: SO > 0
+           }
+         }
+       }
+       return HD
+     }
+ 
+     function uD() {
+       return ID().share
+     }
+ 
+ ... (7 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L198-L199` → after: `L450-L452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L450-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/294.js#L450-L452) · [Before (L198-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/294.js#L198-L199)

```diff
-         width: Math.max(1, Math.round(Pw * Fw)),
-         height: Math.max(1, Math.round(Uw * Fw))
+         untilEpochMs: Date.now() + (OO.untilMs - performance.now()),
+         backoffMs: OO.backoffMs,
+         fps: OO.fps
```

#### 12. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L204-L217` → after: `L457-L461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L457-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/294.js#L457-L461) · [Before (L204-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/294.js#L204-L217)

```diff
-       const Pw = Hw(ww);
-       if (null === Pw) return null;
-       const {
-         canvas: Uw,
-         x: Fw,
-         width: Dw,
-         y: jw,
-         height: pw
-       } = ww, ow = document.createElement("canvas");
-       ow.width = Pw.width, ow.height = Pw.height;
-       const Lw = ow.getContext("2d", {
-         willReadFrequently: !0
-       });
-       return Lw ? (Lw.drawImage(Uw, Fw, jw, Dw, pw, 0, 0, ow.width, ow.height), (0, uw.b)(Lw.getImageData(0, 0, ow.width, ow.height).data) ? ow.toDataURL("image/webp", .85) : null) : null
+       return void 0 === OO || "number" !== typeof OO.fps ? null : {
+         untilMs: performance.now() + (OO.untilEpochMs - Date.now()),
+         backoffMs: OO.backoffMs,
+         fps: OO.fps
+       }
```

#### 13. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L219-L224` → after: `L463-L470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L463-L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/294.js#L463-L470) · [Before (L219-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/294.js#L219-L224)

```diff
-   },
-   41157: (ww, Pw, Uw) => {
-     function Fw(ww) {
-       for (let Pw = 3; Pw < ww.length; Pw += 4)
-         if (0 !== ww[Pw]) return !0;
-       return !1
+     let gD = null;
+ 
+     function zD() {
+       if (null === gD) {
+         const OO = new URLSearchParams(window.location.search).get("msaa");
+         gD = SO.e.get("clientEscMenuOptions").antiAliasing && ("0" === OO || "1" !== OO && (!(0, uO.d)("antiAliasing") && (0, vO.f)() || !(0, uO.d)("antiAliasing") && (0, zO.j)()))
+       }
+       return gD
```

#### 14. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L240-L244` → after: `L474-L475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L474-L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/294.js#L474-L475) · [Before (L240-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/294.js#L240-L244)

```diff
-       var Pw;
-       return {
-         ...Dw.c.store,
-         yaw: Dw.c.store.yaw + (null !== (Pw = Fw.c[ww].previewYaw) && void 0 !== Pw ? Pw : 0)
-       }
+       const DO = "number" === typeof OO ? Date.now() - OO : -1;
+       return DO >= 0 && DO < OD
```

#### 15. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L247-L250` → after: `L479-L480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L479-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/294.js#L479-L480) · [Before (L247-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/294.js#L247-L250)

```diff
-     function pw(ww, Pw) {
-       ww instanceof Promise ? ww.then(Pw).catch((ww => {
-         console.error("Couldn't open the preview", ww)
-       })) : Pw(ww)
+     function xD() {
+       return PD ??= (0, HO.getDeviceDefaultPixelScale)(), XD(PD)
```

#### 16. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L252-L272` → after: `L482-L485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L482-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/294.js#L482-L485) · [Before (L252-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/294.js#L252-L272)

```diff
-     class ow {
-       constructor(ww) {
-         this.opened = null, this.view = null, this.size = null, this.closed = !1, pw(ww, (ww => {
-           this.closed ? ww.close() : (this.opened = ww, null !== this.size && ww.resize(this.size.width, this.size.height), null !== this.view && ww.show(this.view))
-         }))
-       }
-       show(ww) {
-         var Pw;
-         this.view = ww, null === (Pw = this.opened) || void 0 === Pw || Pw.show(ww)
-       }
-       resize(ww, Pw) {
-         var Uw;
-         this.size = {
-           width: ww,
-           height: Pw
-         }, null === (Uw = this.opened) || void 0 === Uw || Uw.resize(ww, Pw)
- ... (5 more removed lines; see GitHub link above)
+ 
+     function XD(OO) {
+       const DO = SO.e.get("clientEscMenuOptions");
+       return DO.pixelSmoothing && !(0, uO.d)("pixelScale") && DO.pixelScale === OO
```

#### 17. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L274-L346` → after: `L487-L491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L487-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/294.js#L487-L491) · [Before (L274-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/294.js#L274-L346)

```diff
-     class Lw {
-       constructor(ww) {
-         this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.closed = !1, this.ready = Promise.resolve(ww).then((ww => ww.ready)), pw(ww, (ww => {
-           if (this.closed) ww.close();
-           else {
-             this.opened = ww, null !== this.size && ww.resize(...this.size);
-             for (const [Pw, Uw] of this.cosmetics) ww.setCosmetic(Pw, Uw);
-             null !== this.armour && ww.setArmour(this.armour), this.still && ww.setStill(!0), this.parked && ww.setParked(!0)
-           }
-         }))
-       }
-       get dev() {
-         return this.opened.dev
-       }
-       isReady() {
-         var ww, Pw;
- ... (57 more removed lines; see GitHub link above)
+     let pD = null,
+       wD = 0;
+ 
+     function CD() {
+       if (null === pD || wD !== MD()) {
```

#### 18. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L348-L364` → after: `L493-L501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L493-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/294.js#L493-L501) · [Before (L348-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/294.js#L348-L364)

```diff
-         this.closed = !0, null === (ww = this.opened) || void 0 === ww || ww.close(), this.opened = null
-       }
-     }
-     const Kw = new class {
-       constructor() {
-         this.host = null, this.makeDefault = null
-       }
-       setHost(ww) {
-         this.host = ww
-       }
-       setDefaultHost(ww) {
-         this.makeDefault = ww
-       }
-       current() {
-         if (null === this.host) {
-           if (null === this.makeDefault) throw new Error("no preview host");
- ... (1 more removed lines; see GitHub link above)
+         wD = MD();
+         const DO = Number(null !== (OO = new URLSearchParams(window.location.search).get(DD)) && void 0 !== OO ? OO : ""),
+           MO = SD();
+         if (DO > 0 && DO <= 1) pD = (0, kO.F)(MO, MO[0] / DO);
+         else {
+           const OO = aD(),
+             DO = ZD(MO, MD()),
+             TO = !(0, vO.o)() && ED(null === OO || void 0 === OO ? void 0 : OO.heldAt) && (null === OO || void 0 === OO ? void 0 : OO.heldTarget) === MD() ? null === OO || void 0 === OO ? void 0 : OO.heldN : void 0;
+           pD = "number" === typeof TO ? Math.min(DO, (0, kO.F)(MO, TO)) : DO
```

#### 19. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L406-L421` → after: `L506-L508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L506-L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/294.js#L506-L508) · [Before (L406-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/294.js#L406-L421)

```diff
-     class uw {
-       constructor() {
-         this.client = "js", this.sharesCharacter = !0, this.mobScene = new Dw((() => Promise.all([Uw.e(137), Uw.e(103), Uw.e(104), Uw.e(107), Uw.e(106), Uw.e(108), Uw.e(105), Uw.e(365), Uw.e(340), Uw.e(339), Uw.e(110), Uw.e(253), Uw.e(135), Uw.e(325), Uw.e(259), Uw.e(167), Uw.e(3 … [truncated]
-       }
-       openMob(ww) {
-         return this.mobScene.run((Pw => Pw.openMobPreview(ww)))
-       }
-       openPet(ww) {
-         return this.mobScene.run((Pw => Pw.openPetPreview(ww)))
-       }
-       openMobLineup(ww) {
-         return this.mobScene.run((Pw => Pw.openMobLineupPreview(ww)))
-       }
-       openCharacter(ww, Pw) {
-         return this.characterScene.run((Uw => Uw.openCharacterPreview(ww, Pw)))
-       }
+ 
+     function ZD(OO, DO) {
+       return (0, kO.F)(OO, (0, kO.I)(DO))
```

#### 20. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L424-L425` → after: `L511-L521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L511-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/294.js#L511-L521) · [Before (L424-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/294.js#L424-L425)

```diff
-     function jw(ww) {
-       return Fw.f.openMobLineup(ww)
+     function KD(OO, DO, MO) {
+       const TO = OO.length - 1,
+         SO = (0, kO.I)(DO),
+         IO = (0, kO.F)(OO, SO);
+       if (!(0, HO.isMobile)()) {
+         const DO = (0, kO.s)(SO);
+         let HO = IO;
+         for (; HO < TO && OO[HO + 1] < DO;) HO++;
+         return Math.max(MO, HO)
+       }
+       return uD() > 0 && ((0, vO.f)() || (0, QO.d)()) ? TO : Math.min(TO, Math.max(MO, IO + aO.c.pixels.mobileRungsBelowStart))
```

#### 21. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L427-L450` → after: `L523-L532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L523-L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/294.js#L523-L532) · [Before (L427-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/294.js#L427-L450)

```diff
-     Fw.f.setDefaultHost((() => new uw))
-   },
-   41143: (ww, Pw, Uw) => {
-     Uw.d(Pw, {
-       A: () => nw,
-       e: () => lw,
-       h: () => hw,
-       l: () => sw,
-       m: () => Zw,
-       q: () => Ww,
-       r: () => Ew,
-       u: () => dw,
-       v: () => aw,
-       x: () => Aw,
-       y: () => gw
-     });
- ... (8 more removed lines; see GitHub link above)
+ 
+     function UD(OO, DO) {
+       var MO;
+       const TO = DO.indexOf(null !== (MO = OO.failedUpN) && void 0 !== MO ? MO : -1);
+       return TO >= 0 && ED(OO.failedUpAt) ? {
+         step: TO,
+         untilMs: performance.now() + aO.c.stepUp.failWaitsMs[0]
+       } : null
+     }
+     let sD = null,
```

#### 22. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L452-L453` → after: `L534-L535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L534-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/294.js#L534-L535) · [Before (L452-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/294.js#L452-L453)

```diff
-       ew = Number.NEGATIVE_INFINITY,
-       Qw = [];
+       RD = "";
+     const jD = new Set;
```

#### 23. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L456-L460` → after: `L538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/294.js#L538) · [Before (L456-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/294.js#L456-L460)

```diff
-       0 === jw && (ow = !1, Lw = !1, Kw = null, tw = !1), jw++;
-       let ww = !1;
-       return () => {
-         ww || (ww = !0, jw--)
-       }
+       for (const OO of jD) OO()
```

#### 24. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L464-L472` → after: `L542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/294.js#L542) · [Before (L464-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/294.js#L464-L472)

```diff
-       let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Dw;
-       jw + pw.length === 0 && (ow = !1);
-       const Pw = {
-         fps: ww
-       };
-       return pw.push(Pw), () => {
-         const ww = pw.indexOf(Pw);
-         ww >= 0 && pw.splice(ww, 1)
-       }
+       return AD ? null : (mD(), null === sD ? (null !== PD || null !== (0, HO.peekGpuVendor)() ? xD() : XD(1)) ? CD() : null : xD() ? sD.currentStep() : null)
```

#### 25. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L475-L476` → after: `L545-L550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L545-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/294.js#L545-L550) · [Before (L475-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/294.js#L475-L476)

```diff
-     function Zw(ww) {
-       ww && !Lw && (Lw = !0, Kw = performance.now())
+     function iD() {
+       const OO = yD();
+       if (null === OO) return null;
+       const DO = SD(),
+         MO = DO[Math.min(OO, DO.length - 1)];
+       return MO === YD() ? null : MO
```

#### 26. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L480` → after: `L554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/294.js#L554) · [Before (L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/294.js#L480)

```diff
-       return Kw
+       return (0, kO.A)(SO.e.get("clientEscMenuOptions").pixelScale, (0, kO.J)())
```

#### 27. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L483-L484` → after: `L557-L560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L557-L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/294.js#L557-L560) · [Before (L483-L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/294.js#L483-L484)

```diff
-     function Ww(ww) {
-       tw = ww
+     function WD() {
+       if (!TD()) return YD();
+       const OO = SD();
+       return OO[ZD(OO, MD())]
```

#### 28. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L488` → after: `L564-L565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L564-L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/294.js#L564-L565) · [Before (L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/294.js#L488)

```diff
-       return tw
+       const OO = null === sD ? null : iD();
+       return null !== OO && OO !== WD()
```

#### 29. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L491-L492` → after: `L568-L570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L568-L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/294.js#L568-L570) · [Before (L491-L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/294.js#L491-L492)

```diff
-     function sw(ww) {
-       ow = ww
+     function ND() {
+       const OO = null === sD ? null : iD();
+       return null !== OO && OO > WD()
```

#### 30. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L496` → after: `L574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/294.js#L574) · [Before (L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/294.js#L496)

```diff
-       return jw > 0
+       eD(), oD("chosen", tD())
```

#### 31. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L500` → after: `L578-L596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L578-L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/294.js#L578-L596) · [Before (L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/294.js#L500)

```diff
-       return (0, Fw.e)(ww), !(jw + pw.length > 0 && (ow || ww - ew < 1e3 / Math.min(jw > 0 ? Dw : 1 / 0, ...pw.map((ww => ww.fps))) - uw)) && (ew = ww, !0)
+       return jD.add(OO), () => {
+         jD.delete(OO)
+       }
+     }
+ 
+     function qD(OO, DO, MO) {
+       var SO;
+       if (null !== sD || AD || (0, vO.o)()) return;
+       const HO = (0, oO.b)(OO, DO, MO);
+       null !== HO && ((0, vO.q)(HO.vendor), (0, zO.n)(), "" !== HO.renderer && (0, TO.w)(HO.vendor, HO.renderer)), RD = `${OO}:${(null===HO||void 0===HO?void 0:HO.renderer)||(null===HO||void 0===HO?void 0:HO.vendor)||""}`, (null === (SO = aD()) || void 0 === SO ? void 0 : SO.gpu) … [truncated]
+         gpu: RD
+       }), pD = null), BD(), FD.start(), document.addEventListener("visibilitychange", (() => {
+         if (document.hidden) try {
+           var OO;
+           null === (OO = sD) || void 0 === OO || OO.hidden()
+         } catch (DO) {
+ ... (3 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L504-L506` → after: `L603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/294.js#L603) · [Before (L504-L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/294.js#L504-L506)

```diff
-       return Qw.push(ww), () => {
-         Qw = Qw.filter((Pw => Pw !== ww))
-       }
+       cD && vD(OO)
```

#### 33. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L510-L516` → after: `L607-L688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L607-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/294.js#L607-L688) · [Before (L510-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/294.js#L510-L516)

```diff
-       if (0 === Qw.length) return;
-       const ww = Qw;
-       Qw = [];
-       for (const Uw of ww) try {
-         Uw()
-       } catch (Pw) {
-         console.warn("[bloxd-previews] an after-draw callback threw", Pw)
+       var OO;
+       const DO = null !== (OO = aD()) && void 0 !== OO ? OO : {
+           gpu: RD
+         },
+         MO = SD();
+       hD = MD();
+       const TO = CD();
+       rD = MO[0] === (0, kO.y)(hD)[0] && null === (0, LO.i)(), cD = !(0, zO.j)(), sD = new dO({
+           changed: (OO, DO) => {
+             eD(), oD(DO.why, {
+               fps: "left" === DO.why ? null : DO.fps,
+               targetFps: DO.targetFps
+             })
+           },
+           LL: () => {
+             JD({
+ ... (66 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L519-L527` → after: `L691-L697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L691-L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/294.js#L691-L697) · [Before (L519-L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/294.js#L519-L527)

```diff
-   },
-   41160: (ww, Pw, Uw) => {
-     Uw.d(Pw, {
-       e: () => Dw
-     });
-     const Fw = {
-       wait: function(ww) {
-         return new Promise((Pw => {
-           setTimeout(Pw, ww)
+     const FD = new class {
+       constructor(OO, DO) {
+         this.send = OO, this.read = DO, this.last = null
+       }
+       start() {
+         this.guarded((() => {
+           this.last = this.read()
```

#### 35. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L529-L541` → after: `L699-L726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L699-L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/294.js#L699-L726) · [Before (L529-L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/294.js#L529-L541)

```diff
-       },
-       stallMs: 2e4
-     };
-     class Dw {
-       constructor(ww) {
-         let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
-           Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Fw;
-         this.url = ww, this.options = Pw, this.timing = Uw, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = ww
-       }
-       ready() {
-         if (null === this.fetched) {
-           const ww = new AbortController;
-           this.fetchAbort = ww, this.fetched = this.fetchWithRetries(ww.signal).then((Pw => (this.fetchAbort === ww && (this.fetchAbort = null), Pw)))
+       }
+       lastAuto() {
+         return null === this.last ? null : this.last.auto
+       }
+       note(OO, DO) {
+         const MO = this.last;
+         null !== MO && this.guarded((() => {
+           const TO = this.read();
+           if (TO.n !== MO.n || TO.target !== MO.target) {
+             const SO = "target" === OO && TO.pixelScale !== MO.pixelScale ? "chosen" : OO;
+             this.send({
+               fromN: MO.n,
+               toN: TO.n,
+               fromTarget: MO.target,
+               toTarget: TO.target,
+               pixelScale: TO.pixelScale,
+ ... (12 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L545-L546` → after: `L729-L783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L729-L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/294.js#L729-L783) · [Before (L545-L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/294.js#L545-L546)

```diff
-       cancel() {
-         null !== this.fetchAbort && (this.fetchAbort.abort(), this.fetchAbort = null, this.fetched = null)
+     }((function(OO) {
+       try {
+         if (!tO.take(OO.why)) return;
+         const DO = function(OO) {
+             var DO;
+             return {
+               ...OO,
+               dpr: (0, kO.q)(),
+               displayScale: null !== (DO = (0, qO.d)()) && void 0 !== DO ? DO : null,
+               fullscreen: FO(),
+               iframe: (0, hO.f)(),
+               pageMs: performance.now()
+             }
+           }(OO),
+           TO = function(OO) {
+             const {
+ ... (39 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L548-L549` → after: `L785-L792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L785-L792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/294.js#L785-L792) · [Before (L548-L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/294.js#L548-L549)

```diff
-       forgetFailedFetch() {
-         this.fetched = null
+     }), (() => {
+       var OO;
+       const DO = (0, kO.N)(SO.e.get("clientEscMenuOptions").pixelScale);
+       return {
+         n: null !== (OO = iD()) && void 0 !== OO ? OO : YD(),
+         target: MD(),
+         pixelScale: DO,
+         auto: xD()
```

#### 38. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L551-L552` → after: `L794-L800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L794-L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/294.js#L794-L800) · [Before (L551-L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/294.js#L551-L552)

```diff
-       get href() {
-         return this.url.href
+     }));
+ 
+     function tD() {
+       var OO, DO, MO, TO, SO;
+       return {
+         fps: null !== (OO = null === (DO = sD) || void 0 === DO || null === (MO = DO.windows.at(-1)) || void 0 === MO ? void 0 : MO.fps) && void 0 !== OO ? OO : null,
+         targetFps: null !== (TO = null === (SO = sD) || void 0 === SO ? void 0 : SO.lastTarget()) && void 0 !== TO ? TO : null
```

#### 39. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L554-L563` → after: `L802-L843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L802-L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/294.js#L802-L843) · [Before (L554-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/294.js#L554-L563)

```diff
-       start() {
-         return new Worker(this.scriptUrl, this.options)
-       }
-       async fetchWithRetries(ww) {
-         for (let Pw = 0;; Pw++) {
-           const Uw = new URL(this.url);
-           if (Pw > 0 && Uw.searchParams.set("cache-bust", `${Date.now()}-${Pw}`), await this.fetchWhole(Uw, ww)) return this.scriptUrl = Uw, !0;
-           if (Pw >= 3 || ww.aborted) return !1;
-           if (await this.timing.wait(500 * 2 ** Pw), ww.aborted) return !1
-         }
+     }
+ 
+     function oD(OO, DO) {
+       null !== sD && MD() !== hD || FD.note(OO, DO)
+     }
+ 
+     function vD(OO) {
+       EO.g.setItem(kD(), {
+         ...aD(),
+         ...OO,
+         gpu: RD
+       })
+     }
+     let VD = 0,
+       bD = 0,
+       GD = 0,
+ ... (26 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L565-L592` → after: `L845-L877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L845-L877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/294.js#L845-L877) · [Before (L565-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/294.js#L565-L592)

```diff
-       async fetchWhole(ww, Pw) {
-         const Uw = new AbortController;
-         let Fw;
-         const Dw = () => {
-             clearTimeout(Fw), Fw = setTimeout((() => {
-               Uw.abort()
-             }), this.timing.stallMs)
-           },
-           uw = () => {
-             Uw.abort()
-           };
-         Pw.addEventListener("abort", uw, {
-           once: !0
-         }), Dw();
-         try {
-           var jw;
- ... (12 more removed lines; see GitHub link above)
+       oD("stopped", OO)
+     }
+ 
+     function TM() {
+       var OO;
+       null === (OO = sD) || void 0 === OO || OO.resized(performance.now())
+     }
+   },
+   38872: (OO, DO, MO) => {
+     MO.d(DO, {
+       b: () => HO
+     });
+     var TO = MO(96),
+       SO = MO(732);
+ 
+     function HO(OO, DO, MO) {
+ ... (17 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L599` → after: `L880-L882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L880-L882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/294.js#L880-L882) · [Before (L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/294.js#L599)

```diff
-       }
+         MO && (0, SO.D)(String(MO.getParameter(MO.VENDOR)), String(MO.getParameter(MO.RENDERER)))
+       } catch {}
+       return null
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/295.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/295.js` (55 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617)

#### 1. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/295.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/295.js#L4)

```diff
-   41712: (ww, Pw, Uw) => {
+   41380: (OO, DO, MO) => {
```

#### 2. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/295.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/295.js#L6)

```diff
-       c: () => uw
+       c: () => TO,
+       e: () => SO
```

#### 3. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L8-L27` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/295.js#L9-L10) · [Before (L8-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/295.js#L8-L27)

```diff
-     var Fw = Uw(76),
-       Dw = Uw(5645);
- 
-     function uw(ww, Pw, Uw) {
-       const uw = (0, Fw.useRef)(null),
-         {
-           width: jw,
-           height: pw
-         } = (0, Dw.b)(ww);
-       (0, Fw.useEffect)((() => {
-         const Uw = Pw(ww.current);
-         return uw.current = Uw, () => {
-           Uw.close(), uw.current = null
-         }
-       }), [ww, Pw]), (0, Fw.useEffect)((() => {
-         jw <= 0 || pw <= 0 || uw.current.resize(jw, pw)
- ... (4 more removed lines; see GitHub link above)
+     const TO = "renderer",
+       SO = "bloxdRenderer"
```

#### 4. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L29` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/295.js#L12) · [Before (L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/295.js#L29)

```diff
-   41692: (ww, Pw, Uw) => {
+   41373: (OO, DO, MO) => {
```

#### 5. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L32-L33` → after: `L16-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L16-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/295.js#L16-L52) · [Before (L32-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/295.js#L32-L33)

```diff
-       f: () => tw,
-       j: () => ow
+       i: () => uD,
+       m: () => xM,
+       q: () => sD,
+       u: () => lD,
+       w: () => ND,
+       z: () => IM,
+       B: () => ZD,
+       D: () => CD,
+       E: () => QM,
+       F: () => MM,
+       G: () => TM,
+       K: () => aM,
+       O: () => kM,
+       R: () => PM,
+       S: () => hD,
+       T: () => WD,
+ ... (21 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L35-L61` → after: `L54-L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L54-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/295.js#L54-L188) · [Before (L35-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/295.js#L35-L61)

```diff
-     var Fw = Uw(41699),
-       Dw = Uw(41695);
- 
-     function uw(ww, Pw) {
-       let [Uw, Fw, Dw] = ww;
-       return [0, .5, 1].map((ww => ({
-         timeFraction: ww,
-         rotation: {
-           HU: "catmull-rom-spline",
-           point: [Uw, Fw, Dw + (.5 === ww ? Pw : 0)]
-         }
-       })))
-     }
- 
-     function jw(ww, Pw, Uw) {
-       return {
- ... (11 more removed lines; see GitHub link above)
+     var TO = MO(754),
+       SO = MO(383),
+       HO = MO(897),
+       IO = MO(901),
+       uO = MO(13),
+       kO = MO(1687),
+       aO = MO(1636),
+       QO = MO(6945),
+       LO = MO(41380),
+       gO = MO(5684),
+       zO = MO(96),
+       EO = MO(748),
+       PO = MO(761),
+       xO = MO(972),
+       XO = MO(27),
+       pO = MO(964),
+ ... (119 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L63-L70` → after: `L190-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L190-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/295.js#L190-L195) · [Before (L63-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/295.js#L63-L70)

```diff
-           HeadMesh: {
-             timeline: [0, .25, .75, 1].map((ww => ({
-               timeFraction: ww,
-               rotation: {
-                 HU: "catmull-rom-spline",
-                 point: [0, .25 === ww ? .12 : .75 === ww ? -.12 : 0, 0]
-               }
-             })))
+           fragment: {
+             module: TO,
+             entryPoint: "fs",
+             targets: [{
+               format: MO
+             }]
```

#### 8. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L72-L73` → after: `L197-L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L197-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/295.js#L197-L198) · [Before (L72-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/295.js#L72-L73)

```diff
-           ArmLeftMesh: {
-             timeline: uw(ww, Uw)
+           primitive: {
+             topology: "triangle-list"
```

#### 9. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L75-L76` → after: `L200-L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L200-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/295.js#L200-L201) · [Before (L75-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/295.js#L75-L76)

```diff
-           ArmRightMesh: {
-             timeline: uw(Pw, -Uw)
+           multisample: {
+             count: 4
```

#### 10. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L78` → after: `L203-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L203-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/295.js#L203-L243) · [Before (L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/295.js#L78)

```diff
-         }
+         }),
+         HO = (DO, MO) => {
+           const TO = OO.createBuffer({
+             size: MO.byteLength,
+             usage: DO | GPUBufferUsage.COPY_DST
+           });
+           return OO.queue.writeBuffer(TO, 0, MO), TO
+         },
+         IO = HO(GPUBufferUsage.VERTEX, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1])),
+         uO = HO(GPUBufferUsage.INDEX, new Uint16Array([0, 1, 2, 2, 1, 3])),
+         kO = HO(GPUBufferUsage.VERTEX, new Uint8Array(mO.flatMap((OO => {
+           let {
+             color: DO
+           } = OO;
+           return [...DO]
+         })))),
+ ... (25 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L81-L93` → after: `L283-L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L283-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/295.js#L283-L318) · [Before (L81-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/295.js#L81-L93)

```diff
-     const pw = jw([0, 0, 0], [0, 0, 0], .07),
-       ow = (0, Dw.b)((0, Fw.g)(pw), "mobIdle"),
-       Lw = jw([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
-       Kw = jw([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
-       tw = (0, Dw.b)((0, Fw.g)(Lw), "gunReady"),
-       ew = (0, Dw.b)((0, Fw.g)(Kw), "gunAimed")
-   },
-   41695: (ww, Pw, Uw) => {
-     Uw.d(Pw, {
-       b: () => Dw,
-       d: () => uw
-     });
-     const Fw = new WeakMap;
+     async function VO(OO, DO) {
+       let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : hO,
+         TO = null,
+         SO = !1;
+       const HO = async () => {
+         const MO = await OO.requestAdapter({
+           powerPreference: RO.b
+         });
+         if (null === MO) return "error";
+         const HO = await MO.requestDevice();
+         if (SO) return HO.destroy(), "timeout";
+         TO = HO;
+         const IO = TO.lost.then((() => "error")),
+           uO = await Promise.race([vO(TO, DO), IO]);
+         return "error" === uO ? "error" : function(OO) {
+           return !(OO.length < JO * qO) && tO.every((DO => {
+ ... (20 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L95-L96` → after: `L320-L325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L320-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/295.js#L320-L325) · [Before (L95-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/295.js#L95-L96)

```diff
-     function Dw(ww, Pw) {
-       return Fw.set(ww, Pw), ww
+     function GO() {
+       try {
+         return new URLSearchParams(window.location.search).has(bO)
+       } catch {
+         return !1
+       }
```

#### 13. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L100-L101` → after: `L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/295.js#L338) · [Before (L100-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/295.js#L100-L101)

```diff
-       var Pw;
-       return null !== (Pw = Fw.get(ww)) && void 0 !== Pw ? Pw : null
+       return OO.includes("Web page caused context loss and was blocked")
```

#### 14. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L113-L117` → after: `L341-L351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L341-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/295.js#L341-L351) · [Before (L113-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/295.js#L113-L117)

```diff
-     function jw(ww) {
-       var Pw;
-       return {
-         ...Dw.c.store,
-         yaw: Dw.c.store.yaw + (null !== (Pw = Fw.c[ww].previewYaw) && void 0 !== Pw ? Pw : 0)
+     function HD() {
+       const OO = document.createElement("canvas");
+       let DO = "";
+       OO.addEventListener("webglcontextcreationerror", (OO => {
+         DO = OO.statusMessage
+       }));
+       try {
+         var MO, TO;
+         null === (MO = OO.getContext("webgl")) || void 0 === MO || null === (TO = MO.getExtension("WEBGL_lose_context")) || void 0 === TO || TO.loseContext()
+       } catch (SO) {
+         return String(SO)
```

#### 15. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L121-L130` → after: `L356-L363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L356-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/295.js#L356-L363) · [Before (L121-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/295.js#L121-L130)

```diff
-     function pw(ww, Pw) {
-       ww instanceof Promise ? ww.then(Pw).catch((ww => {
-         console.error("Couldn't open the preview", ww)
-       })) : Pw(ww)
-     }
-     class ow {
-       constructor(ww) {
-         this.opened = null, this.view = null, this.size = null, this.closed = !1, pw(ww, (ww => {
-           this.closed ? ww.close() : (this.opened = ww, null !== this.size && ww.resize(this.size.width, this.size.height), null !== this.view && ww.show(this.view))
-         }))
+     function ID(OO) {
+       let DO;
+       try {
+         DO = OO.getContext("webgl", {
+           powerPreference: RO.b
+         })
+       } catch {
+         DO = null
```

#### 16. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L132-L134` → after: `L365-L371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L365-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/295.js#L365-L371) · [Before (L132-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/295.js#L132-L134)

```diff
-       show(ww) {
-         var Pw;
-         this.view = ww, null === (Pw = this.opened) || void 0 === Pw || Pw.show(ww)
+       if (null === DO) return null;
+       let MO = null;
+       try {
+         const OO = DO.getParameter(DO.MAX_TEXTURE_SIZE);
+         MO = "number" === typeof OO && OO > 0 ? OO : null
+       } catch {
+         MO = null
```

#### 17. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L136` → after: `L373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/295.js#L373) · [Before (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/295.js#L136)

```diff
-       resize(ww, Pw) {
+       try {
```

#### 18. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L138-L143` → after: `L375-L433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L375-L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/295.js#L375-L433) · [Before (L138-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/295.js#L138-L143)

```diff
-         this.size = {
-           width: ww,
-           height: Pw
-         }, null === (Uw = this.opened) || void 0 === Uw || Uw.resize(ww, Pw)
-       }
-       close() {
+         null === (TO = DO.getExtension("WEBGL_lose_context")) || void 0 === TO || TO.loseContext()
+       } catch {}
+       return MO
+     }
+     const uD = new Set(["android_arm", "chromeos_other", "chromeos_intel", "windows_intel_low", "ios"]),
+       kD = "mali_valhall",
+       aD = "mali_bifrost",
+       QD = "adreno_6",
+       LD = new Map([
+         ["intel_gen11", "gen11_low_webgl2"],
+         ["intel_xe_lp", "n100_webgl2"]
+       ]);
+     const gD = new Set(["nvidia_pre_turing"]),
+       zD = new Set(["intel_gen7_8"]),
+       ED = new Set(["intel_gen11"]);
+ 
+ ... (43 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L145-L146` → after: `L435-L450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L435-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/295.js#L435-L450) · [Before (L145-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/295.js#L145-L146)

```diff
-         this.closed = !0, null === (ww = this.opened) || void 0 === ww || ww.close(), this.opened = null
-       }
+         const MO = function(OO, DO, MO) {
+           const TO = DO.architecture.toLowerCase(),
+             SO = OO => "" === TO || OO.includes(TO);
+           if ("windows" !== OO || "amd" !== (0, zO.normaliseGpuVendor)(DO.vendor) || ![...xD.values()].some(SO)) return !1;
+           const IO = MO(),
+             uO = null === IO ? void 0 : (0, HO.n)(IO.renderer),
+             kO = void 0 === uO ? void 0 : xD.get(uO);
+           return void 0 !== kO && SO(kO)
+         }(null !== (DO = (0, zO.pageOperatingSystem)()) && void 0 !== DO ? DO : "other", OO, (() => {
+           var OO;
+           return null !== (OO = (0, RO.n)()) && void 0 !== OO ? OO : (0, RO.y)()
+         }));
+         if (!MO) return null;
+         const SO = EO.b.vega_igpu_webgpu_v1;
+         return "vega_webgl2" !== SO && TO.tb.has(SO) ? "vega_webgl2" : SO
+       }))
```

#### 20. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L148-L155` → after: `L452-L463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L452-L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/295.js#L452-L463) · [Before (L148-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/295.js#L148-L155)

```diff
-     class Lw {
-       constructor(ww) {
-         this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.closed = !1, this.ready = Promise.resolve(ww).then((ww => ww.ready)), pw(ww, (ww => {
-           if (this.closed) ww.close();
-           else {
-             this.opened = ww, null !== this.size && ww.resize(...this.size);
-             for (const [Pw, Uw] of this.cosmetics) ww.setCosmetic(Pw, Uw);
-             null !== this.armour && ww.setArmour(this.armour), this.still && ww.setStill(!0), this.parked && ww.setParked(!0)
+ 
+     function sD() {
+       var OO;
+       return {
+         gpu: null !== (OO = navigator.gpu) && void 0 !== OO ? OO : null,
+         webgl2: dO.e,
+         webgl1: () => function(OO) {
+           let DO, MO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : yO.c;
+           try {
+             DO = OO.getContext("webgl")
+           } catch {
+             DO = null
```

#### 21. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L157-L172` → after: `L465-L550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L465-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/295.js#L465-L550) · [Before (L157-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/295.js#L157-L172)

```diff
-         }))
-       }
-       get dev() {
-         return this.opened.dev
-       }
-       isReady() {
-         var ww, Pw;
-         return null !== (ww = null === (Pw = this.opened) || void 0 === Pw ? void 0 : Pw.isReady()) && void 0 !== ww && ww
-       }
-       setCosmetic(ww, Pw) {
-         var Uw;
-         this.cosmetics.set(ww, Pw), null === (Uw = this.opened) || void 0 === Uw || Uw.setCosmetic(ww, Pw)
-       }
-       setNametag(ww) {
-         var Pw;
-         null === (Pw = this.opened) || void 0 === Pw || Pw.setNametag(ww)
+           if (null === DO) return [MD];
+           const TO = [];
+           try {
+             for (const SO of MO.extensions) null === DO.getExtension(SO) && TO.push(SO);
+             for (const [SO, HO] of Object.entries(MO.limits)) {
+               const OO = DO[SO],
+                 MO = "number" === typeof OO ? DO.getParameter(OO) : null;
+               ("number" !== typeof MO || MO < HO) && TO.push(`limit:${SO}`)
+             }
+             const OO = DO.getShaderPrecisionFormat(DO.VERTEX_SHADER, DO.HIGH_FLOAT);
+             (null === OO || OO.precision < MO.vertexHighFloatBits) && TO.push("precision:vertex_high_float")
+           } catch {
+             TO.push(TD)
+           }
+           try {
+             var SO;
+ ... (70 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L174-L176` → after: `L552-L586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L552-L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/295.js#L552-L586) · [Before (L174-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/295.js#L174-L176)

```diff
-       playEmote(ww) {
-         var Pw;
-         null === (Pw = this.opened) || void 0 === Pw || Pw.playEmote(ww)
+     }
+ 
+     function AD() {
+       var OO, DO;
+       return null !== (OO = null === (DO = eD(!(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0])) || void 0 === DO ? void 0 : DO.asked) && void 0 !== OO ? OO : null
+     }
+     let RD = null;
+ 
+     function jD() {
+       return RD
+     }
+ 
+     function eD() {
+       let OO = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
+       if ((0, kO.k)("render") && "webgl1" === (0, kO.i)("renderer")) return {
+         asked: "webgl1",
+ ... (19 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L178-L180` → after: `L588-L595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L588-L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/295.js#L588-L595) · [Before (L178-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/295.js#L178-L180)

```diff
-       setArmour(ww) {
-         var Pw;
-         this.armour = ww, null === (Pw = this.opened) || void 0 === Pw || Pw.setArmour(ww)
+       return null
+     }
+ 
+     function yD(OO) {
+       try {
+         return OO()
+       } catch {
+         return null
```

#### 24. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L182-L184` → after: `L597-L603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L597-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/295.js#L597-L603) · [Before (L182-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/295.js#L182-L184)

```diff
-       setParked(ww) {
-         var Pw;
-         this.parked = ww, null === (Pw = this.opened) || void 0 === Pw || Pw.setParked(ww)
+     }
+ 
+     function iD(OO) {
+       try {
+         return OO()
+       } catch {
+         return !1
```

#### 25. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L186-L188` → after: `L605-L708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L605-L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/295.js#L605-L708) · [Before (L186-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/295.js#L186-L188)

```diff
-       setStill(ww) {
-         var Pw;
-         this.still = ww, null === (Pw = this.opened) || void 0 === Pw || Pw.setStill(ww)
+     }
+ 
+     function YD(OO) {
+       return "lite" === OO ? "webgpu" : "webgl2" === OO || "babylon" === OO ? "webgl" : null
+     }
+ 
+     function WD(OO) {
+       return "none" === OO || "compatibility_mode" === OO
+     }
+     async function fD() {
+       let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : sD();
+       const DO = await async function(OO) {
+         var DO, MO, TO, SO, HO, uO, kO, aO, QO, LO;
+         const gO = dD(OO),
+           {
+             source: zO
+ ... (88 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L190-L192` → after: `L710-L767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L710-L767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/295.js#L710-L767) · [Before (L190-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/295.js#L190-L192)

```diff
-       setOrbit(ww) {
-         var Pw;
-         null === (Pw = this.opened) || void 0 === Pw || Pw.setOrbit(ww)
+     }
+ 
+     function ND(OO, DO, MO) {
+       let {
+         intelGen9: TO,
+         webGlArm: SO,
+         webGlDefaultFamily: HO
+       } = DO;
+       return "default" !== OO ? null : TO && MO.intelGen9OnWebGl() ? "intel_gen9" : null !== SO && MO.gpuClassOnWebGl(SO) ? "gpu_class_webgl" : HO ? "gpu_wasm_arm" : null
+     }
+ 
+     function lD(OO, DO) {
+       let {
+         source: MO
+       } = DO;
+       return "pack" === MO || "claim" === MO ? void 0 : (0, lO.i)(MO, OO.defaultCompatibility)
+ ... (42 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L194-L196` → after: `L769-L777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L769-L777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/295.js#L769-L777) · [Before (L194-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/295.js#L194-L196)

```diff
-       resetCamera() {
-         var ww;
-         null === (ww = this.opened) || void 0 === ww || ww.resetCamera()
+     }
+     let qD = !1;
+     async function hD(OO) {
+       let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sD();
+       if (null === OO) return null;
+       const MO = await fD(DO);
+       return qD = !("missing" in MO) && "webgpu" === MO.backend && "claim" === MO.source, "missing" in MO ? MO : {
+         ...MO,
+         load: OO[MO.backend]
```

#### 28. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L198` → after: `L779-L795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L779-L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/295.js#L779-L795) · [Before (L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/295.js#L198)

```diff
-       setZoom(ww) {
+     }
+ 
+     function rD(OO, DO, MO) {
+       var TO;
+       return "webgpu" === OO.backend && (null !== (TO = DM(OO, DO, "indirectDraws", "off", "on")) && void 0 !== TO ? TO : cD(OO, MO))
+     }
+ 
+     function cD(OO, DO) {
+       return "vega_webgpu_no_indirect" === OO.vegaArm || (!(null === OO.adapter || !(0, wO.w)(OO.adapter, DO) || "gen9_no_indirect" !== EO.b.intel_gen9_indirect_v1) || (!(null === OO.adapter || !(0, wO.v)(OO.adapter, DO)) || null))
+     }
+     async function JD(OO, DO) {
+       let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : sD().gpu,
+         TO = arguments.length > 3 ? arguments[3] : void 0;
+       const SO = rD(OO, DO, TO);
+       if (null !== SO) return SO;
+       if (null === MO) return !1;
+ ... (1 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L200` → after: `L797-L802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L797-L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/295.js#L797-L802) · [Before (L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/295.js#L200)

```diff
-         null === (Pw = this.opened) || void 0 === Pw || Pw.setZoom(ww)
+         const OO = await (0, iO.k)(MO.requestAdapter({
+           powerPreference: "low-power"
+         }).then((async OO => (null !== OO && await (0, jO.e)(OO), OO))), zM, `the low-power requestAdapter didn't settle in ${zM/1e3} s`);
+         return (0, wO.v)(null !== (HO = null === OO || void 0 === OO ? void 0 : OO.info) && void 0 !== HO ? HO : {}, TO)
+       } catch (IO) {
+         return IO instanceof iO.e
```

#### 30. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L202` → after: `L804-L842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L804-L842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/295.js#L804-L842) · [Before (L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/295.js#L202)

```diff
-       async untilDrawn(ww) {
+     }
+ 
+     function BD(OO, DO, MO) {
+       let TO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, zO.pageOperatingSystem)();
+       if ("webgpu" !== OO.backend) return !1;
+       const SO = DM(OO, DO, "terrainFetch", "texture", "storage");
+       return null !== SO ? SO : null !== OO.adapter && ((0, wO.q)(OO.adapter, MO) || (0, wO.o)(OO.adapter, TO))
+     }
+ 
+     function mD(OO, DO) {
+       if ("webgpu" !== OO.backend) return !1;
+       const MO = DM(OO, DO, "skyOrder", "early", "last");
+       return null !== MO ? MO : null !== OO.adapter && (0, IO.h)(OO.adapter.vendor, OO.adapter.architecture) === kD
+     }
+     const FD = new Set(["android", "chrome_os", "linux"]);
+ 
+ ... (23 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L204-L214` → after: `L844-L847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L844-L847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/295.js#L844-L847) · [Before (L204-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/295.js#L204-L214)

```diff
-         await this.ready, await (null === (Pw = this.opened) || void 0 === Pw ? void 0 : Pw.untilDrawn(ww))
-       }
-       drawWaitState() {
-         var ww, Pw, Uw;
-         return null === this.opened ? {
-           opened: "false"
-         } : null !== (ww = null === (Pw = (Uw = this.opened).drawWaitState) || void 0 === Pw ? void 0 : Pw.call(Uw)) && void 0 !== ww ? ww : {}
-       }
-       cantDraw() {
-         var ww, Pw, Uw;
-         return null !== (ww = null === (Pw = this.opened) || void 0 === Pw || null === (Uw = Pw.cantDraw) || void 0 === Uw ? void 0 : Uw.call(Pw)) && void 0 !== ww && ww
+         const TO = !0 === DM(OO, DO, "glFenceTrim", "on", "off"),
+           SO = !0 === DM(OO, DO, "constantArrays", "on", "off"),
+           HO = null !== (MO = DM(OO, DO, "particleRecords", "inst", "tex")) && void 0 !== MO ? MO : "inst" === EO.b.infernal_records_inst_v1;
+         return (TO ? NO.d : 0) | (SO ? NO.c : 0) | (HO ? NO.f : 0)
```

#### 32. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L216-L222` → after: `L849-L850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L849-L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/295.js#L849-L850) · [Before (L216-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/295.js#L216-L222)

```diff
-       resize() {
-         for (var ww, Pw = arguments.length, Uw = new Array(Pw), Fw = 0; Fw < Pw; Fw++) Uw[Fw] = arguments[Fw];
-         this.size = Uw, null === (ww = this.opened) || void 0 === ww || ww.resize(...Uw)
-       }
-       close() {
-         var ww;
-         this.closed = !0, null === (ww = this.opened) || void 0 === ww || ww.close(), this.opened = null
+       if ("webgpu" === OO.backend) {
+         return (!0 === DM(OO, DO, "gpuWorkDoneTrim", "on", "off") ? NO.e : 0) | ("vega_webgpu_pacing" === OO.vegaArm ? NO.j : 0)
```

#### 33. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L225-L238` → after: `L854-L902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L854-L902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/295.js#L854-L902) · [Before (L225-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/295.js#L225-L238)

```diff
-     const Kw = new class {
-       constructor() {
-         this.host = null, this.makeDefault = null
-       }
-       setHost(ww) {
-         this.host = ww
-       }
-       setDefaultHost(ww) {
-         this.makeDefault = ww
-       }
-       current() {
-         if (null === this.host) {
-           if (null === this.makeDefault) throw new Error("no preview host");
-           this.host = this.makeDefault()
+ 
+     function GD(OO, DO) {
+       let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, zO.pageOperatingSystem)();
+       if ("webgl" !== OO.backend) return 0;
+       const TO = DM(OO, DO, "vaoPool", "1", "0");
+       if (!(null !== TO && void 0 !== TO ? TO : "ios" === MO)) return 0;
+       const SO = !0 === DM(OO, DO, "vaoPoolSize", "256", "64");
+       return NO.p | (SO ? NO.l : 0)
+     }
+ 
+     function nD(OO, DO) {
+       return "webgpu" !== OO.backend || DO && (null === OO.adapter || !(0, pO.O)(OO.adapter))
+     }
+ 
+     function OM(OO, DO, MO, TO) {
+       const SO = new URLSearchParams(DO).get(MO),
+ ... (33 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L240` → after: `L904-L918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L904-L918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/295.js#L904-L918) · [Before (L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/295.js#L240)

```diff
-         return this.host
+       }(OO, uO.e, MO) ? null : "storage won't keep WebGPU off" : "the URL asks for WebGPU"
+     }
+     const HM = "framePacing";
+ 
+     function IM(OO, DO) {
+       const MO = OM("webgpu" === (null === DO || void 0 === DO ? void 0 : DO.backend) ? DO : null, OO, HM, (OO => /^\d{1,9}$/.test(OO)));
+       return null !== MO ? Number(MO) : "webgpu" === (null === DO || void 0 === DO ? void 0 : DO.backend) && "vega_webgpu_pacing" === DO.vegaArm ? XD : void 0
+     }
+ 
+     function uM() {
+       let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window.location.search;
+       try {
+         return "webgpu" === YD(new URLSearchParams(OO).get(LO.c))
+       } catch {
+         return !1
```

#### 35. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L242-L243` → after: `L920-L962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L920-L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/295.js#L920-L962) · [Before (L242-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/295.js#L242-L243)

```diff
-       openMob(ww) {
-         return new ow(this.current().openMob(ww))
+     }
+ 
+     function kM(OO) {
+       return !!aM(OO) || OO instanceof Error && !(OO instanceof WebAssembly.RuntimeError) && OO.message.startsWith(`${eO.j.RenderSurfaceUnusable}:`)
+     }
+ 
+     function aM(OO) {
+       const {
+         name: DO,
+         message: MO
+       } = null !== OO && void 0 !== OO ? OO : {};
+       return "InvalidStateError" === DO && "string" === typeof MO && MO.startsWith("GPUDevice.")
+     }
+ 
+     function QM(OO) {
+       const DO = OO;
+ ... (27 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L245-L246` → after: `L964-L971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L964-L971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/295.js#L964-L971) · [Before (L245-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/295.js#L245-L246)

```diff
-       openPet(ww) {
-         return new ow(this.current().openPet(ww))
+     }
+     async function xM(OO, DO, MO, TO, SO, HO) {
+       if ("function" !== typeof OO.NOO) throw new Error("this core has no set_renderer");
+       const IO = await PM(DO, gM, MO, SO, TO, HO);
+       try {
+         OO.NOO(IO)
+       } catch (uO) {
+         throw XM(IO), uO
```

#### 37. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L248-L249` → after: `L973-L1040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L973-L1040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/295.js#L973-L1040) · [Before (L248-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/295.js#L248-L249)

```diff
-       openMobLineup(ww) {
-         return new ow(this.current().openMobLineup(ww))
+     }
+ 
+     function XM(OO) {
+       try {
+         OO.free()
+       } catch {}
+     }
+   },
+   41389: (OO, DO, MO) => {
+     MO.d(DO, {
+       c: () => TO
+     });
+     const TO = {
+       extensions: ["ANGLE_instanced_arrays", "OES_vertex_array_object", "OES_element_index_uint", "OES_standard_derivatives"],
+       limits: {
+         MAX_VERTEX_ATTRIBS: 16,
+ ... (52 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L251-L252` → after: `L1042-L1043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R1042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L1042-L1043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/295.js#L1042-L1043) · [Before (L251-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/295.js#L251-L252)

```diff
-       client() {
-         return this.current().client
+       Bp() {
+         return this.module.Bp()
```

#### 39. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L254-L255` → after: `L1045-L1046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R1045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L1045-L1046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/295.js#L1045-L1046) · [Before (L254-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/295.js#L254-L255)

```diff
-       sharesCharacter() {
-         return !0 === this.current().sharesCharacter
+       loaded(OO) {
+         return this.module.xDO(kO[OO])
```

#### 40. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L257-L258` → after: `L1048-L1057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R1048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L1048-L1057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/295.js#L1048-L1057) · [Before (L257-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/295.js#L257-L258)

```diff
-       openCharacter(ww, Pw) {
-         return new Lw(this.current().openCharacter(ww, Pw))
+       ensure(OO) {
+         if (this.loaded(OO)) return Promise.resolve();
+         const DO = this.loading[OO] ??= PO(OO).then((DO => {
+           var MO;
+           const SO = this.module.XDO(kO[OO], DO);
+           if (SO !== aO) throw SO === LO && (0, TO.l)("bloxd_wasm_webgl", "optional"), new Error(`WebGL2's ${OO} look's file was refused (${null!==(MO=zO[SO])&&void 0!==MO?MO:SO})`)
+         }));
+         return DO.catch((() => {
+           this.loading[OO] === DO && delete this.loading[OO]
+         })), DO
```

#### 41. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L260-L261` → after: `L1059-L1064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R1059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L1059-L1064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/295.js#L1059-L1064) · [Before (L260-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/295.js#L260-L261)

```diff
-     };
-     (0, uw.e)((() => Kw.client()))
+     }
+ 
+     function XO(OO) {
+       const DO = OO;
+       return "function" !== typeof DO.XDO || "function" !== typeof DO.xDO ? null : new xO(DO)
+     }
```

#### 42. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L263` → after: `L1066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R1066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L1066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/295.js#L1066) · [Before (L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/295.js#L263)

```diff
-   38831: (ww, Pw, Uw) => {
+   41400: (OO, DO, MO) => {
```

#### 43. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L265-L267` → after: `L1068-L1071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R1068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L1068-L1071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/295.js#L1068-L1071) · [Before (L265-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/295.js#L265-L267)

```diff
-       b: () => Fw.e,
-       d: () => jw,
-       e: () => Fw.f
+       e: () => TO,
+       f: () => IO,
+       j: () => SO,
+       n: () => HO
```

#### 44. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L269` → after: `L1073-L1081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R1073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L1073-L1081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/295.js#L1073-L1081) · [Before (L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/295.js#L269)

```diff
-     var Fw = Uw(38838);
+     const TO = 1e4;
+ 
+     function SO(OO) {
+       return OO instanceof Error && /GPU device creation failed: the WebGL[12]? context is lost/.test(OO.message)
+     }
+ 
+     function HO(OO) {
+       return OO instanceof Error && /^\d+: (GPU device creation failed: the WebGL[12]? context is lost|no GPU adapter: the browser has no WebGL[12]? \(a new canvas has one\))/.test(OO.message)
+     }
```

#### 45. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L272` → after: `L1084-L1093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R1084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L1084-L1093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/295.js#L1084-L1093) · [Before (L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/295.js#L272)

```diff
-         this.load = ww, this.loaded = null, this.loading = null
+         var DO, MO;
+         this.lossSeen = !1, this.restoredSeen = !1, this.wake = null, this.target = void 0, this.onLost = OO => {
+           var DO;
+           OO.preventDefault(), this.lossSeen = !0, this.restoredSeen = !1, null === (DO = this.wake) || void 0 === DO || DO.call(this)
+         }, this.onRestored = () => {
+           var OO;
+           this.restoredSeen = !0, null === (OO = this.wake) || void 0 === OO || OO.call(this)
+         };
+         const TO = OO;
+         this.target = "function" === typeof(null === TO || void 0 === TO ? void 0 : TO.addEventListener) && "function" === typeof TO.removeEventListener ? TO : null, null === (DO = this.target) || void 0 === DO || DO.addEventListener("webglcontextlost", this.onLost), null === (MO … [truncated]
```

#### 46. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L274-L277` → after: `L1095-L1115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R1095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L1095-L1115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/295.js#L1095-L1115) · [Before (L274-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/295.js#L274-L277)

```diff
-       run(ww) {
-         return null !== this.loaded ? ww(this.loaded) : (this.loading ??= this.load().then((ww => (this.loaded = ww, ww)), (ww => {
-           throw this.loading = null, ww
-         })), this.loading.then(ww))
+       waitForRestore() {
+         if (null === this.target) return Promise.resolve("no_loss_event");
+         const OO = Date.now();
+         return new Promise((DO => {
+           let MO = null;
+           const SO = OO => {
+               this.wake = null, null !== MO && clearTimeout(MO), DO(OO)
+             },
+             HO = () => {
+               if (this.restoredSeen) return void SO("restored");
+               null !== MO && clearTimeout(MO);
+               const DO = Date.now() - OO,
+                 IO = this.lossSeen ? TO : 1e3;
+               DO >= IO ? SO(this.lossSeen ? "not_restored" : "no_loss_event") : MO = setTimeout(HO, IO - DO)
+             };
+           this.wake = HO, HO()
+ ... (5 more added lines; see GitHub link above)
```

#### 47. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L280-L282` → after: `L1118-L1270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R1118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L1118-L1270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/295.js#L1118-L1270) · [Before (L280-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/295.js#L280-L282)

```diff
-     class uw {
-       constructor() {
-         this.client = "js", this.sharesCharacter = !0, this.mobScene = new Dw((() => Promise.all([Uw.e(137), Uw.e(103), Uw.e(104), Uw.e(107), Uw.e(106), Uw.e(108), Uw.e(105), Uw.e(365), Uw.e(340), Uw.e(339), Uw.e(110), Uw.e(253), Uw.e(135), Uw.e(325), Uw.e(259), Uw.e(167), Uw.e(3 … [truncated]
+   },
+   41407: (OO, DO, MO) => {
+     MO.d(DO, {
+       c: () => QO,
+       d: () => kO,
+       e: () => aO,
+       f: () => EO,
+       j: () => zO,
+       l: () => gO,
+       p: () => LO,
+       s: () => xO,
+       t: () => PO
+     });
+     var TO = MO(748),
+       SO = MO(96);
+     const HO = 1,
+ ... (137 more added lines; see GitHub link above)
```

#### 48. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L284-L285` → after: `L1272-L1290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R1272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L1272-L1290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/295.js#L1272-L1290) · [Before (L284-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/295.js#L284-L285)

```diff
-       openMob(ww) {
-         return this.mobScene.run((Pw => Pw.openMobPreview(ww)))
+     }
+     var lO = MO(41484),
+       dO = MO(2218),
+       qO = MO(994);
+ 
+     function hO(OO, DO) {
+       let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
+       switch (OO) {
+         case "override":
+           return `override:${null!==DO&&void 0!==DO?DO:"unknown"}`;
+         case "setting":
+           return `setting:${(0,qO.p)(!1,MO)}`;
+         case "claim":
+           return "claim:diag";
+         case "pack":
+         case "default":
+ ... (3 more added lines; see GitHub link above)
```

#### 49. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L287-L288` → after: `L1292-L1368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R1292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L1292-L1368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/295.js#L1292-L1368) · [Before (L287-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/295.js#L287-L288)

```diff
-       openPet(ww) {
-         return this.mobScene.run((Pw => Pw.openPetPreview(ww)))
+     }
+     var rO = MO(41409);
+     const cO = "wasmJoinBuild";
+     let JO = null,
+       BO = null,
+       mO = null;
+ 
+     function FO(OO) {
+       mO = OO
+     }
+     let tO = !1;
+ 
+     function oO() {
+       tO = !0
+     }
+ 
+ ... (61 more added lines; see GitHub link above)
```

#### 50. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L290-L291` → after: `L1370-L1497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R1370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L1370-L1497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/295.js#L1370-L1497) · [Before (L290-L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/295.js#L290-L291)

```diff
-       openMobLineup(ww) {
-         return this.mobScene.run((Pw => Pw.openMobLineupPreview(ww)))
+       return JO
+     }
+ 
+     function kD() {
+       return BO
+     }
+ 
+     function aD(OO) {
+       return OO ? OO.load() : Promise.resolve().then((function() {
+         var OO = new Error("Cannot find module '@bloxd/wasm/client'");
+         throw OO.code = "MODULE_NOT_FOUND", OO
+       })).then((OO => OO.bloxdWasmClient))
+     }
+ 
+     function QD(OO) {
+       QO.g.setItem(cO, OO)
+ ... (112 more added lines; see GitHub link above)
```

#### 51. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L293-L294` → after: `L1499-L1523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R1499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L1499-L1523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/295.js#L1499-L1523) · [Before (L293-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/295.js#L293-L294)

```diff
-       openCharacter(ww, Pw) {
-         return this.characterScene.run((Uw => Uw.openCharacterPreview(ww, Pw)))
+     }
+   },
+   41418: (OO, DO, MO) => {
+     MO.d(DO, {
+       c: () => aO,
+       f: () => uO,
+       i: () => QO,
+       l: () => IO
+     });
+     var TO = MO(976),
+       SO = MO(990);
+     let HO;
+ 
+     function IO(OO) {
+       var DO;
+       const MO = HO;
+ ... (9 more added lines; see GitHub link above)
```

#### 52. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L299` → after: `L1528-L1541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R1528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L1528-L1541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/295.js#L1528-L1541) · [Before (L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/295.js#L299)

```diff
-       return Fw.f.openMobLineup(ww)
+       var DO;
+       const MO = null === OO || void 0 === OO || null === (DO = OO.N7) || void 0 === DO ? void 0 : DO.call(OO),
+         TO = null === OO || void 0 === OO ? void 0 : OO.R7();
+       if (void 0 === TO) return;
+       const SO = new Error(TO);
+       return void 0 !== MO && (SO.reason = MO), SO
+     }
+ 
+     function aO(OO) {
+       return OO instanceof Error ? OO : void 0
+     }
+ 
+     function QO(OO, DO) {
+       return "lost" !== OO && "frames_refused" !== OO ? {} : (0, TO.m)("frames_refused" === OO ? OO : null === DO || void 0 === DO ? void 0 : DO.reason, null === DO || void 0 === DO ? void 0 : DO.message)
```

#### 53. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L303-L305` → after: `L1544-L1547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R1544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L1544-L1547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/295.js#L1544-L1547) · [Before (L303-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/295.js#L303-L305)

```diff
-   68865: (ww, Pw, Uw) => {
-     Uw.r(Pw), Uw.d(Pw, {
-       FrontlineMvpLineup: () => Kw
+   41459: (OO, DO, MO) => {
+     MO.d(DO, {
+       c: () => IO,
+       e: () => HO
```

#### 54. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L307-L330` → after: `L1549-L1569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R1549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L1549-L1569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/295.js#L1549-L1569) · [Before (L307-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/295.js#L307-L330)

```diff
-     var Fw = Uw(76),
-       Dw = Uw(1390),
-       uw = Uw.n(Dw),
-       jw = Uw(38831),
-       pw = Uw(41692),
-       ow = Uw(41712),
-       Lw = Uw(1428);
-     const Kw = (0, Fw.memo)((function(ww) {
-       let {
-         players: Pw,
-         className: Uw
-       } = ww;
-       const Dw = (0, Fw.useRef)(null),
-         Kw = (0, Fw.useMemo)((() => Pw.map((ww => {
-           let {
-             cosmetics: Pw,
- ... (8 more removed lines; see GitHub link above)
+     var TO = MO(41468);
+     const SO = new WeakSet;
+     const HO = {
+         webgpu: async () => (function() {
+           let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : globalThis.GPUAdapter;
+           if (void 0 === OO || SO.has(OO.prototype)) return;
+           SO.add(OO.prototype);
+           const DO = OO.prototype.requestDevice;
+           OO.prototype.requestDevice = function(OO) {
+             var MO;
+             const SO = null !== (MO = null === OO || void 0 === OO ? void 0 : OO.requiredLimits) && void 0 !== MO ? MO : {},
+               HO = Object.keys(SO).filter((OO => !(OO in this.limits)));
+             if (0 === HO.length) return DO.call(this, OO);
+             const IO = Object.fromEntries(Object.entries(SO).filter((OO => {
+               let [DO] = OO;
+               return DO in this.limits
+ ... (5 more added lines; see GitHub link above)
```

#### 55. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L332-L358` → after: `L1571-L1696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R1571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L1571-L1696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/295.js#L1571-L1696) · [Before (L332-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/295.js#L332-L358)

```diff
-         }))), [Pw]),
-         tw = function(ww) {
-           const [Pw, Uw] = (0, Fw.useState)([]);
-           return (0, Fw.useEffect)((() => {
-             Uw(ww.map((() => !1)));
-             const Pw = ww.map(((ww, Pw) => {
-               let {
-                 showAfterMs: Fw
-               } = ww;
-               return window.setTimeout((() => {
-                 Uw((ww => ww.map(((ww, Uw) => ww || Uw === Pw))))
-               }), Fw)
-             }));
-             return () => {
-               for (const ww of Pw) window.clearTimeout(ww)
-             }
- ... (11 more removed lines; see GitHub link above)
+         }(), (await MO.e(8).then((() => MO(46402)))).bloxdWasmWebgpu),
+         webgl: async () => (await MO.e(6).then((() => MO(46406)))).bloxdWasmWebgl,
+         webgl1: async () => (await MO.e(7).then((() => MO(46416)))).bloxdWasmWebgl1
+       },
+       IO = async () => (await MO.e(5).then((() => MO(46425)))).compileAnimationPackInWasm
+   },
+   41455: (OO, DO, MO) => {
+     MO.d(DO, {
+       e: () => aO
+     });
+     var TO = MO(901),
+       SO = MO(96),
+       HO = MO(732);
+     const IO = new Set(["android", "ios"]);
+     let uO = null;
+ 
+ ... (110 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/296.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/296.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486)

#### 1. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/296.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/296.js#L4)

```diff
-   68867: (ww, Pw, Uw) => {
+   38979: (OO, DO, MO) => {
```

#### 2. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L6` → after: `L6-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L6-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/296.js#L6-L30) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/296.js#L6)

```diff
-       MobPreview: () => tw
+       MAX_BLOCK_ID: () => TO,
+       armourReductionOf: () => JO,
+       clipSizeOf: () => cO,
+       creativeAltNames: () => kD,
+       creativeCategoryOf: () => OD,
+       creativeItemCategories: () => uO,
+       creativeItemCategoryIcons: () => kO,
+       creativeItemIds: () => nO,
+       dashImpulseOf: () => BO,
+       descriptionOf: () => qO,
+       displayNameOf: () => dO,
+       dropsNothing: () => tO,
+       enchantmentPerksOf: () => bO,
+       gunTypeOf: () => FO,
+       harvestsNullLevelOf: () => oO,
+       isDevOnlyItem: () => SD,
+ ... (9 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L8-L14` → after: `L32-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L32-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/296.js#L32-L52) · [Before (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/296.js#L8-L14)

```diff
-     var Fw = Uw(76),
-       Dw = Uw(1390),
-       uw = Uw.n(Dw),
-       jw = Uw(41712),
-       pw = Uw(38831),
-       ow = Uw(41692),
-       Lw = Uw(1428);
+     const TO = 8832,
+       SO = "''WL&M3GT%cM)MK$YE1aM2'I+F+O_*c^*=%'%%%%%%%K>F>%%)K=H=%%[*W5_5['[R$ZW$S%[X&NH&L5C$W$5,KS&%]]&I%^Z&NM&b7TK$Y6G,Y>%M%M7P6$WD%Vc$LZ$OY$%+Q[&;S$/G$N&W%F$W%F$S$N&G'.F$c%`'1+%)41(1(+49$(2=b$/`N,RN,K/CO-%%%HK1Q0EC$O(''P`&O$%-%%^R2-*)&%;NV/ZT%IT%3XM$%%%%%_U$%b73.%%`-T-%%%%%%L … [truncated]
+       HO = "S-$SW$$R&$WX2$)$'$)$4$)$X*$I6$-$%$%$FU1$[U1$%%%$]5$b7$VY4$%$%$%$%$%$%$%$%$%$)$N+$EG&$ZT%$IT%$3$XM$$%$%$%$%$%$Z1$Y[$$SP1$'$'$'$-&+&%&)&4&1&(&1*(*+&4&9&$&(&2&=&E$&'&%&%&%&1%_%$IY%$'%'$/%R_6$%$D.$$$Uc&$S$$S$$S$$S$$S$$S$$S$&S$&S$$S$$S$$S$$S$$S$$S$$S$$^1$S$$]I($%$M/$+$N-$% … [truncated]
+       IO = "Crafting Table|Cauldron|Sign|Iron Nugget|Gold Nugget|Diamond Nugget|Moonstone Nugget|Iron Ingot|Gold Ingot|Draugr Knight Sword|Cooked Potato|Cooked Beef|Raw Lamb|Cooked Lamb|Gold Watermelon Stag Antlers|Bear Fur|Cave Golem Eye|Frost Golem Eye|Draugr Knight Heart|Fur B … [truncated]
+       uO = ["building", "colours", "nature", "decoration", "utility", "tools", "combat", "food", "mobs", "materials", "worldTools"],
+       kO = {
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
+ ... (5 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L17` → after: `L55-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L55-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/296.js#L55-L59) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/296.js#L17)

```diff
-       return pw.e.openMob(ww)
+       let DO = null;
+       return MO => {
+         var TO;
+         return DO ??= (0, QO.C)(OO, 10405), null !== (TO = DO[MO]) && void 0 !== TO ? TO : 0
+       }
```

#### 5. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L46-L60` → after: `L63-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L63-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/296.js#L63-L69) · [Before (L46-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/296.js#L46-L60)

```diff
-       const uw = (0, Fw.useRef)(null),
-         {
-           width: jw,
-           height: pw
-         } = (0, Dw.b)(ww);
-       (0, Fw.useEffect)((() => {
-         const Uw = Pw(ww.current);
-         return uw.current = Uw, () => {
-           Uw.close(), uw.current = null
-         }
-       }), [ww, Pw]), (0, Fw.useEffect)((() => {
-         jw <= 0 || pw <= 0 || uw.current.resize(jw, pw)
-       }), [jw, pw]), (0, Fw.useEffect)((() => {
-         uw.current.show(Uw)
-       }), [Uw])
+       const TO = gO(OO);
+       let SO = null,
+         HO = [];
+       return OO => {
+         const IO = TO(OO);
+         if (0 !== IO) return null === SO && (SO = DO.split(QO.t), HO = new Array(SO.length)), HO[IO - 1] ??= MO(SO[IO - 1])
+       }
```

#### 6. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L72-L80` → after: `L72-L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L72-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/296.js#L72-L73) · [Before (L72-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/296.js#L72-L80)

```diff
-     function uw(ww, Pw) {
-       let [Uw, Fw, Dw] = ww;
-       return [0, .5, 1].map((ww => ({
-         timeFraction: ww,
-         rotation: {
-           HU: "catmull-rom-spline",
-           point: [Uw, Fw, Dw + (.5 === ww ? Pw : 0)]
-         }
-       })))
+     function EO(OO) {
+       return OO
```

#### 7. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L84-L113` → after: `L86-L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L86-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/296.js#L86-L165) · [Before (L84-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/296.js#L84-L113)

```diff
-       return {
-         sU: 3200,
-         loop: !0,
-         AU: {
-           Root: {
-             timeline: [0, .5, 1].map((ww => ({
-               timeFraction: ww,
-               position: {
-                 HU: "catmull-rom-spline",
-                 point: [0, .5 === ww ? .18 : 0, 0]
-               }
-             })))
-           },
-           HeadMesh: {
-             timeline: [0, .25, .75, 1].map((ww => ({
-               timeFraction: ww,
- ... (14 more removed lines; see GitHub link above)
+       CO !== (0, aO.l)() && (CO = (0, aO.l)(), pO.clear(), wO.clear());
+       let TO = OO.get(DO);
+       return void 0 === TO && (TO = MO(), void 0 !== TO && OO.set(DO, TO)), TO
+     }
+     const KO = zO("_$CW+###Y$#b'#%$=%/#I'%##7%))+%[%(#%9##%)(#%9(#%?(I$%'('%%('%%('%%('%#(%%%('%%('%%('%#(%%%('%#('%%('%%('%%('%%('%#(%%#(%%#(%%%('%#(%%%(#%I%##%%)M&%A)A%A)b&%b&(Q.%)(#%)(W%%#(1%#(-%#(#%#(Q$%#(G(%/(#%1('%I%$O&%+$+&3(-$%%+$+&3(-$%%+$+&3(-$%%+$+&3(-$?&#%#$3(-$+&#%#$ … [truncated]
+       UO = zO("J,##O$##$#%/$#%/$#%/$-%9$1%#$)%A$#%b&$1%-$[+%S%$%%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%9$M2#+%-$#%/$#%/$#%/$#%%$-&/$-%+$9%3$-%E$$b%%I%$A%#$%%=$b(&-$-&#%/$#%/$#%/$#%%$-&)%'$-%#$7%M'$E+%#$%%#$?%K)$5%#$-&#%%$#%+$#%/$#%/$#%/$#%%$-&Q$%#$-& … [truncated]
+       sO = zO(".IE,#%#%#%#%#%#%#%#%%%#%#%#%%%#%#%#", "30|20|16|1|2|5|7|12|8|100|21|24|22|75", Number),
+       AO = zO("&cW+#####%####################$#%#,#%#####,%&#)#,#.#%#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1$HD$'#*#/#,#&$8'#*#/#,#&$8'#*#/#,#&$8'#*#/#,#&$1'#*# … [truncated]
+       RO = zO("$TY,#######%#$J&($<($<($<($A($7($7($7(", "18|20|22|25|28", Number),
+       jO = zO(">IE,#%#)$)%9$", "none|sniper", EO),
+       eO = zO("*IE,#%#%#%#%$%#)&%(%%%$%%)$)'%&", "semi_automatic|submachine|rifle|pistol|shotgun", EO),
+       yO = gO("]%__+#c&M.$4E2$44$44$44$49$4/$4/$4/$"),
+       iO = gO("$a&#$9$Z$K?$&;$$[($(c($6Y&$$)$$$$&G%$*$$$*$(V*$Z$V$$$#$$#$&+$$#$$%$$$$$$$$$$&$$$#$$($,E0$$T&$&V$$D$`-$(%$6*$$%$T$M$$$L%$6;$$$$$2$$W:$*D^%$$N%$BB$BB$BB$BB$BB$BB$BB$BB$BB$BB$BB$2O'$2*$2*$2*$2*$2*$2*$2*$2*$2*$:*$0=$&^$$$N$$(Q$$$]$$.#$&6$$K%$:.$*I$$*&$*S+$V$,$H&&$.G)$" … [truncated]
+       YO = zO("$VW+#######%#$ZD$$#%#&#'%(#$#%#&#'%(#$#%#&#'%(#$#%#&#'%(#$#%#&#'%(#$#%#&#'%($]$(.1($'(.1($'(.1($'(.1($2(.+($((.+($((.+($((.+($C&($@$", "1|2|3|4|5", (OO => "" === OO ? null : Number(OO))),
+       WO = zO("$F(#$%$$&#$)%$)%$0$$,$$%$$&$$6$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$@$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$'$$I$%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$.#$'&$'&$'&$'&$'&$'&$'&$'&$'&$'&$' … [truncated]
+       fO = zO(",CW+####$/#+#+###+#4####1+##S(+$$#2A#$H%#$%0$%0$%0$%0$%0$%0$%0$%0$%0$U.0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0:C/(:.($Y$$#&#'#(#*++#0$%0&&(&$($$$#&#'#(#*++#0$%0&&(&$($$$#&#'#(#*++#0$%0&&(&$($$$#&#'#(#*++#0$%0&&(&$(?+$#(#0$%0&&(&#(,#+$#(#0$%0&&(&#(,#+$#(#0$%0 … [truncated]
+ ... (64 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L133-L136` → after: `L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/296.js#L170) · [Before (L133-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/296.js#L133-L136)

```diff
-       return {
-         ...Dw.c.store,
-         yaw: Dw.c.store.yaw + (null !== (Pw = Fw.c[ww].previewYaw) && void 0 !== Pw ? Pw : 0)
-       }
+       return null !== (DO = fO(OO)) && void 0 !== DO ? DO : LO
```

#### 9. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L139-L142` → after: `L174-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L174-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/296.js#L174-L182) · [Before (L139-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/296.js#L139-L142)

```diff
-     function pw(ww, Pw) {
-       ww instanceof Promise ? ww.then(Pw).catch((ww => {
-         console.error("Couldn't open the preview", ww)
-       })) : Pw(ww)
+     function nO() {
+       if (null === GO) {
+         const OO = [],
+           DO = new QO.x(SO);
+         let MO = 0;
+         for (; !DO.done;) MO += (0, QO.K)(DO.next()), OO.push(MO);
+         GO = Object.freeze(OO)
+       }
+       return GO
```

#### 10. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L144-L164` → after: `L184-L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L184-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/296.js#L184-L186) · [Before (L144-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/296.js#L144-L164)

```diff
-     class ow {
-       constructor(ww) {
-         this.opened = null, this.view = null, this.size = null, this.closed = !1, pw(ww, (ww => {
-           this.closed ? ww.close() : (this.opened = ww, null !== this.size && ww.resize(this.size.width, this.size.height), null !== this.view && ww.show(this.view))
-         }))
-       }
-       show(ww) {
-         var Pw;
-         this.view = ww, null === (Pw = this.opened) || void 0 === Pw || Pw.show(ww)
-       }
-       resize(ww, Pw) {
-         var Uw;
-         this.size = {
-           width: ww,
-           height: Pw
-         }, null === (Uw = this.opened) || void 0 === Uw || Uw.resize(ww, Pw)
- ... (5 more removed lines; see GitHub link above)
+ 
+     function OD(OO) {
+       return NO(OO)
```

#### 11. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L166-L241` → after: `L188-L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L188-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/296.js#L188-L191) · [Before (L166-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/296.js#L166-L241)

```diff
-     class Lw {
-       constructor(ww) {
-         this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.closed = !1, this.ready = Promise.resolve(ww).then((ww => ww.ready)), pw(ww, (ww => {
-           if (this.closed) ww.close();
-           else {
-             this.opened = ww, null !== this.size && ww.resize(...this.size);
-             for (const [Pw, Uw] of this.cosmetics) ww.setCosmetic(Pw, Uw);
-             null !== this.armour && ww.setArmour(this.armour), this.still && ww.setStill(!0), this.parked && ww.setParked(!0)
-           }
-         }))
-       }
-       get dev() {
-         return this.opened.dev
-       }
-       isReady() {
-         var ww, Pw;
- ... (60 more removed lines; see GitHub link above)
+ 
+     function DD(OO, DO) {
+       var MO;
+       return 0 !== ((null !== (MO = lO(OO)) && void 0 !== MO ? MO : 0) & DO)
```

#### 12. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L243-L296` → after: `L193-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L193-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/296.js#L193-L195) · [Before (L243-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/296.js#L243-L296)

```diff
-     const Kw = new class {
-       constructor() {
-         this.host = null, this.makeDefault = null
-       }
-       setHost(ww) {
-         this.host = ww
-       }
-       setDefaultHost(ww) {
-         this.makeDefault = ww
-       }
-       current() {
-         if (null === this.host) {
-           if (null === this.makeDefault) throw new Error("no preview host");
-           this.host = this.makeDefault()
-         }
-         return this.host
- ... (38 more removed lines; see GitHub link above)
+ 
+     function MD(OO) {
+       return DD(OO, QO.d.OnlyInSearch)
```

#### 13. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L298-L313` → after: `L197-L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L197-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/296.js#L197-L203) · [Before (L298-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/296.js#L298-L313)

```diff
-     class uw {
-       constructor() {
-         this.client = "js", this.sharesCharacter = !0, this.mobScene = new Dw((() => Promise.all([Uw.e(137), Uw.e(103), Uw.e(104), Uw.e(107), Uw.e(106), Uw.e(108), Uw.e(105), Uw.e(365), Uw.e(340), Uw.e(339), Uw.e(110), Uw.e(253), Uw.e(135), Uw.e(325), Uw.e(259), Uw.e(167), Uw.e(3 … [truncated]
-       }
-       openMob(ww) {
-         return this.mobScene.run((Pw => Pw.openMobPreview(ww)))
-       }
-       openPet(ww) {
-         return this.mobScene.run((Pw => Pw.openPetPreview(ww)))
-       }
-       openMobLineup(ww) {
-         return this.mobScene.run((Pw => Pw.openMobLineupPreview(ww)))
-       }
-       openCharacter(ww, Pw) {
-         return this.characterScene.run((Uw => Uw.openCharacterPreview(ww, Pw)))
-       }
+ 
+     function TD(OO) {
+       return DD(OO, QO.d.OnlyInCategory)
+     }
+ 
+     function SD(OO) {
+       return DD(OO, QO.d.DevOnly)
```

#### 14. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L317` → after: `L207-L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L207-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/296.js#L207-L231) · [Before (L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/296.js#L317)

```diff
-       return Fw.f.openMobLineup(ww)
+       return !DD(OO, QO.d.HiddenByDefault) && void 0
+     }
+ 
+     function ID(OO, DO, MO, TO) {
+       var SO;
+       const HO = null !== (SO = lO(OO)) && void 0 !== SO ? SO : 0;
+       return 0 !== (HO & QO.d.DisabledInPublicLobbies) && DO || 0 !== (HO & QO.d.DisabledInProduction) && !0 || !MO || !TO && 0 !== (HO & QO.d.DevOnly)
+     }
+     let uD = null;
+ 
+     function kD() {
+       if (null === uD) {
+         const OO = IO.split(QO.t),
+           DO = new Map,
+           MO = new QO.x(HO);
+         let TO = 0,
+ ... (9 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/297.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/297.js` (42 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3)

#### 1. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L4-L6` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/297.js#L4-L8) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/297.js#L4-L6)

```diff
-   41648: (ww, Pw, Uw) => {
-     Uw.r(Pw), Uw.d(Pw, {
-       default: () => uP
+   39163: (OO, DO, MO) => {
+     MO.d(DO, {
+       b: () => KO,
+       c: () => sO,
+       e: () => UO
```

#### 2. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L8-L12` → after: `L10-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L10-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/297.js#L10-L22) · [Before (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/297.js#L8-L12)

```diff
-     var Fw = Uw(76);
-     const Dw = "newPlayerDeal",
-       uw = 36e5,
-       jw = [4, 12, 20, 20, 30];
-     const pw = 12 * uw;
+     var TO = MO(63),
+       SO = MO(383),
+       HO = MO(4238),
+       IO = MO(1564),
+       uO = MO(1940),
+       kO = MO(1844),
+       aO = MO(1489),
+       QO = MO(13),
+       LO = MO(1372),
+       gO = MO(39166),
+       zO = MO(39171),
+       EO = MO(39197);
+     const PO = ["", "postMatch:potgKill", "postMatch:potgDoubleKill", "postMatch:potgTripleKill", "postMatch:potgQuadKill"];
```

#### 3. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L14-L15` → after: `L24-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L24-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/297.js#L24-L36) · [Before (L14-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/297.js#L14-L15)

```diff
-     function ow(ww) {
-       return ww - pw
+     function xO(OO, DO) {
+       const MO = 0 === OO.kills ? null : DO(1 === OO.kills && OO.finalKill ? "postMatch:potgFinalKill" : PO[Math.min(OO.kills, PO.length - 1)]);
+       if (0 === OO.beds) return null !== MO && void 0 !== MO ? MO : "";
+       if (null === MO) return 1 === OO.beds ? DO("postMatch:potgBedBreak") : DO("postMatch:potgBedBreaks", {
+         count: String(OO.beds)
+       });
+       const TO = 1 === OO.beds ? DO("postMatch:potgBedBreakJoined") : DO("postMatch:potgBedBreaks", {
+         count: String(OO.beds)
+       });
+       return DO("postMatch:potgKillsAndBeds", {
+         kills: MO,
+         beds: TO
+       })
```

#### 4. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L18-L20` → after: `L43-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L43-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/297.js#L43-L61) · [Before (L18-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/297.js#L18-L20)

```diff
-     function Lw(ww, Pw, Uw) {
-       const Fw = ow(Uw);
-       return Pw >= Fw && Pw < Uw && (null === ww.lastShownAt || ww.lastShownAt < Fw)
+     function ZO() {
+       const OO = UO(),
+         DO = function() {
+           const [OO, DO] = (0, TO.useState)(wO);
+           return (0, TO.useEffect)((() => {
+             const OO = () => {
+               DO(wO)
+             };
+             return CO.add(OO), OO(), () => {
+               CO.delete(OO)
+             }
+           }), []), OO
+         }(),
+         MO = (0, XO.l)(),
+         SO = (0, gO.d)(),
+         {
+ ... (3 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L23-L61` → after: `L64-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L64-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/297.js#L64-L93) · [Before (L23-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/297.js#L23-L61)

```diff
-     function Kw(ww, Pw) {
-       const {
-         arrival: Uw,
-         now: Fw,
-         endsAt: Dw,
-         playedOnDevice: pw
-       } = Pw;
-       return !(Fw >= Dw || !pw) && (!(!Lw(ww, Fw, Dw) && 0 !== ww.shownCount && null !== ww.lastShownAt) || "open" === Uw && Fw - ww.lastShownAt >= (ow = ww.shownCount, jw[Math.min(Math.max(ow, 1), jw.length) - 1] * uw));
-       var ow
-     }
-     var tw = Uw(459),
-       ew = Uw(1972),
-       Qw = Uw(18),
-       hw = Uw(2162),
-       Ew = Uw(2725),
-       Zw = Uw(4746),
- ... (23 more removed lines; see GitHub link above)
+     function KO() {
+       const OO = ZO(),
+         DO = function() {
+           const {
+             isTouchScreen: OO,
+             menuStack: DO
+           } = (0, QO.n)(["isTouchScreen", "menuStack"]);
+           return !OO && (0, LO.f)(DO) && !(0, LO.i)(DO, SO.s.SHOP) && !(0, LO.i)(DO, SO.s.WORLD_CODE)
+         }(),
+         {
+           crosshairGameView: MO
+         } = (0, QO.n)(["crosshairGameView"]);
+       return null === OO || !DO || MO ? null : (0, pO.jsx)("div", {
+         className: "MatchReplayMenuRow",
+         children: (0, pO.jsx)(sO, {
+           offer: OO,
+ ... (14 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L65-L67` → after: `L97-L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L97-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/297.js#L97-L98) · [Before (L65-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/297.js#L65-L67)

```diff
-         shownView: Pw,
-         close: Uw,
-         shownAt: Dw
+         offer: DO,
+         close: MO
```

#### 7. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L71-L121` → after: `L102-L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L102-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/297.js#L102-L119) · [Before (L71-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/297.js#L71-L121)

```diff
-       } = (0, Yw.F)(), jw = (0, Bw.M)(), {
-         purchaseUnderWay: pw,
-         notice: ow,
-         needsLogin: Lw,
-         buyPack: Kw
-       } = (0, vw.f)("popup", (() => {
-         Uw(!1)
-       })), tw = null === jw;
-       (0, Fw.useEffect)((() => {
-         tw && Uw(!1)
-       }), [tw, Uw]);
-       const ew = null !== jw && void 0 !== jw ? jw : Pw;
-       (0, Fw.useLayoutEffect)((() => {
-         Dw.current = performance.now()
-       }), [Dw]);
-       const Qw = ww => {
- ... (35 more removed lines; see GitHub link above)
+       } = (0, aO.E)();
+       return (0, pO.jsxs)(IO.b, {
+         level: 2,
+         surface: "hud",
+         className: "MatchReplayCard",
+         children: [null !== DO.play && (0, pO.jsxs)("div", {
+           className: "MatchReplayCardText",
+           children: [(0, pO.jsx)("div", {
+             className: "MatchReplayCardTitle SmallTextBold",
+             children: TO("postMatch:playOfTheGame", {
+               name: DO.play.name
+             })
+           }), (0, pO.jsx)("div", {
+             className: "MatchReplayCardPlay SmallTextLight",
+             children: xO(DO.play, TO)
+           })]
+ ... (2 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L123-L125` → after: `L121-L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L121-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/297.js#L121-L125) · [Before (L123-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/297.js#L123-L125)

```diff
-             Qw((() => {
-               Uw(!0)
-             }))
+             var OO, MO;
+             (0, zO.k)(DO.key, null !== (OO = null === (MO = DO.play) || void 0 === MO ? void 0 : MO.playerEntityId) && void 0 !== OO ? OO : null).catch(EO.g)
+           },
+           analyticsClick: {
+             id: "post_match.watch_replay"
```

#### 9. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L127` → after: `L127-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L127-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/297.js#L127-L134) · [Before (L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/297.js#L127)

```diff
-           children: uw("newPlayerDeal:noThanks")
+           touchPressOn: "pointerup",
+           children: [(0, pO.jsx)(kO.b, {
+             name: "play"
+           }), " ", null !== DO.play ? TO("postMatch:watch") : TO("postMatch:watchMatch")]
+         }), void 0 !== MO && (0, pO.jsx)(uO.k, {
+           className: "MatchReplayCardClose",
+           onClick: MO,
+           touchPressOn: "pointerup"
```

#### 10. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L133-L139` → after: `L148-L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L148-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/297.js#L148-L150) · [Before (L133-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/297.js#L133-L139)

```diff
-       let {
-         arm: Pw,
-         children: Uw
-       } = ww;
-       return (0, Fw.useEffect)((() => {
-         (0, Bw.D)(!0)
-       }), []), (0, Bw.N)(Pw, "popup"), Uw
+       (0, SO.b)("shotDamageToShow", OO);
+       const DO = (0, TO.h)(OO);
+       (0, HO.f)("yourAttackHit", DO), (0, HO.f)("localGunHitmarker", OO), (0, HO.f)("damagedByOtherPlayer", DO)
```

#### 11. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L143-L167` → after: `L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/297.js#L178) · [Before (L143-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/297.js#L143-L167)

```diff
-       let Pw = null;
-       const Uw = {
-         current: 1 / 0
-       };
-       let Fw = () => {};
-       aw.NotificationProvider.showCustomPopup({
-         body: Dw => (Fw = Dw, (0, Cw.jsx)(Rw, {
-           arm: ww.arm,
-           children: (0, Cw.jsx)(yw, {
-             shownView: ww,
-             close: ww => {
-               Pw ??= ww, Dw()
-             },
-             shownAt: Uw
-           })
-         })),
- ... (9 more removed lines; see GitHub link above)
+       return "CubeBlock" === OO || "SlabBlock" === OO || "StairsBlock" === OO
```

#### 12. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L175-L181` → after: `L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/297.js#L182) · [Before (L175-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/297.js#L175-L181)

```diff
-       const Pw = Date.now() + rw;
-       return new Promise((Uw => {
-         const Fw = () => {
-           ww() ? (0, qw.e)() || aw.NotificationProvider.hasPopup() || (0, Hw.h)() || (0, Bw.q)() || (0, hw.u)() ? Date.now() > Pw ? Uw(!1) : setTimeout(Fw, Vw) : Uw(!0) : Uw(!1)
-         };
-         Fw()
-       }))
+       return TO(OO) || "TwoDBlock" === OO
```

#### 13. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L183-L185` → after: `L184-L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L184-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/297.js#L184-L222) · [Before (L183-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/297.js#L183-L185)

```diff
-     const Xw = "newPlayerDealPointerDeferred_";
-     let Nw = !1,
-       bw = null;
+     MO.d(DO, {
+       e: () => TO,
+       f: () => SO
+     })
+   },
+   66482: (OO, DO, MO) => {
+     MO.d(DO, {
+       b: () => nD
+     });
+     var TO = MO(63);
+     const SO = "bedwarsLobby";
+     var HO = MO(4260),
+       IO = MO(66484),
+       uO = MO(1348),
+       kO = MO.n(uO),
+       aO = MO(383),
+ ... (23 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L188-L189` → after: `L225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/297.js#L225) · [Before (L188-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/297.js#L188-L189)

```diff
-       var Uw;
-       return (null === (Uw = bw) || void 0 === Uw ? void 0 : Uw.accountId) === Pw && bw.shownCount === ww.shownCount
+       return OO(jO["player" === DO ? "other" : DO])
```

#### 15. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L192-L222` → after: `L228-L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L228-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/297.js#L228-L234) · [Before (L192-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/297.js#L192-L222)

```diff
-     function PP(ww, Pw, Uw) {
-       return !!wP(Pw, Uw) && (bw = null, (0, Bw.u)(Uw), Ow(ww), !0)
-     }
-     async function UP(ww, Pw, Uw, Fw) {
-       if (Nw) return !1;
-       let Dw;
-       Nw = !0;
-       try {
-         Dw = await async function(ww) {
-           const {
-             newPlayerDeal: Pw,
-             counted: Uw
-           } = await (0, sw.postJsonWithMetricsCookiesAndJsonResponse)(`${nw.clientSideServerUrls.indexUrl}/index/new-player-deal/shown`, {
-             shownCount: ww
-           }, {
-             retries: 1
- ... (15 more removed lines; see GitHub link above)
+     function yO(OO, DO) {
+       const [, MO, TO, SO, HO] = DO;
+       return "spectated" === MO ? "" === SO ? OO(`${RO}matchOver`) : OO(`${RO}teamWins`, {
+         team: (0, sO.l)(OO, SO)
+       }) : "win" === MO ? OO(`${RO}victory`) : 0 === TO || HO.length <= 2 ? OO(`${RO}defeat`) : OO(`${RO}placeTitle`, {
+         place: String(TO)
+       })
```

#### 16. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L226` → after: `L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/297.js#L237) · [Before (L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/297.js#L226)

```diff
-     function DP(ww, Pw, Uw, Dw, uw) {
+     function iO(OO) {
```

#### 17. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L228-L302` → after: `L239-L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L239-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/297.js#L239-L245) · [Before (L228-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/297.js#L228-L302)

```diff
-       const {
-         gameState: pw
-       } = (0, Qw.p)(["gameState"]), ew = "landingPage" === pw, {
-         pointing: hw
-       } = (0, dw.e)(), Ew = (0, Fw.useRef)(hw);
-       Ew.current = hw;
-       const Zw = (0, Fw.useRef)(ww);
-       Zw.current = ww;
-       const gw = (0, Fw.useRef)(Pw);
-       gw.current = Pw;
-       const nw = (0, Fw.useRef)(Uw);
-       nw.current = Uw;
-       const [sw, aw] = (0, Fw.useState)(null), Hw = (0, Fw.useRef)(0), qw = (0, Fw.useRef)(0), Mw = (0, Fw.useRef)(!1), mw = (0, Fw.useCallback)((ww => {
-         "open" === function(ww) {
-           const Pw = ww ? (0, lw.getVisitSessionId)() : (0, lw.peekVisitSessionId)(),
-             Uw = null !== Pw && Pw === FP ? "return" : "open";
- ... (59 more removed lines; see GitHub link above)
+       const MO = null === (DO = (0, UO.e)(OO, "hud").wire) || void 0 === DO ? void 0 : DO[0],
+         {
+           wire: TO,
+           lobbyAt: SO
+         } = (0, UO.e)(OO, "roundEnd"),
+         HO = (0, KO.i)(SO) > 0;
+       return "ended" === MO && "roundEnd" === TO[0] && "spectated" !== TO[1] && HO ? TO : null
```

#### 18. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L305` → after: `L248-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L248-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/297.js#L248-L251) · [Before (L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/297.js#L305)

```diff
-     function uP() {
+     function YO(OO) {
+       let {
+         result: DO
+       } = OO;
```

#### 19. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L307-L394` → after: `L253-L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L253-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/297.js#L253-L269) · [Before (L307-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/297.js#L307-L394)

```diff
-         userContext: ww
-       } = (0, mw.b)(), Pw = (0, Ew.usePurchasesAllowed)(), [Uw, uw] = (0, Fw.useState)(zw.i);
-       (0, Fw.useEffect)((() => (uw((0, zw.i)()), (0, zw.k)(uw))), []);
-       const jw = (0, Bw.b)(ww);
-       ! function(ww, Pw, Uw) {
-         const [uw, jw] = (0, Fw.useState)(0);
-         (0, Fw.useEffect)((() => {
-           if (!Pw || null === ww) return;
-           if (null !== Uw) return void(0, Bw.B)(ww, (0, zw.e)());
-           if (null !== (0, Bw.h)(ww)) return;
-           let Fw, uw = !1;
-           return (0, gw.getBillingClient)().getOfferings(Dw).then((Pw => {
-             let {
-               offering: Uw
-             } = Pw;
-             (0, Bw.B)(ww, null === Uw ? [] : Uw.packages.filter(Zw.isPricedPackage))
- ... (72 more removed lines; see GitHub link above)
+         t: MO
+       } = (0, pO.E)(), TO = DO[3];
+       return (0, AO.jsxs)("div", {
+         className: kO()("BedwarsResultHeading", {
+           Won: "win" === DO[1]
+         }),
+         children: [(0, AO.jsx)("div", {
+           className: "BedwarsResultHeadingTitle FullyFancyText",
+           children: yO(MO, DO)
+         }), "" !== TO && (0, AO.jsx)("div", {
+           className: "BedwarsResultHeadingWinner SmallTextBold",
+           style: (0, sO.m)(TO),
+           children: MO(`${RO}teamWins`, {
+             team: (0, sO.l)(MO, TO)
+           })
+         })]
+ ... (1 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L418-L420` → after: `L274-L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L274-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/297.js#L274-L275) · [Before (L418-L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/297.js#L418-L420)

```diff
-         endsAt: Pw,
-         className: Uw,
-         children: Fw
+         team: DO,
+         gone: MO = !1
```

#### 21. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L422-L430` → after: `L277-L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L277-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/297.js#L277-L284) · [Before (L422-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/297.js#L422-L430)

```diff
-       return (0, hw.jsxs)(pw.d, {
-         level: 2,
-         as: "span",
-         className: uw()("NewPlayerDealClock", Uw),
-         children: [(0, hw.jsx)(Kw.b, {
-           name: "hourglass"
-         }), (0, hw.jsx)(Lw.e, {
-           toTime: Pw
-         }), Fw]
+       return (0, AO.jsx)("span", {
+         className: kO()("BedwarsBedIcon", {
+           Gone: MO
+         }),
+         children: (0, AO.jsx)(ZO.e, {
+           itemName: (0, sO.e)(DO),
+           amount: 0
+         })
```

#### 22. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L436-L441` → after: `L291-L292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L291-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/297.js#L291-L292) · [Before (L436-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/297.js#L436-L441)

```diff
-         offered: Pw,
-         needsLogin: Uw,
-         busy: Fw,
-         highlight: Dw,
-         lit: Lw,
-         onBuy: Kw
+         store: MO,
+         titleKey: TO
```

#### 23. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L445-L454` → after: `L296-L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L296-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/297.js#L296-L301) · [Before (L445-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/297.js#L445-L454)

```diff
-       } = (0, jw.F)(), {
-         pack: Zw
-       } = Pw, gw = (0, ew.f)(Pw.package), Ww = Ew("newPlayerDeal:split", {
-         usual: Zw.usualGems.toLocaleString(),
-         bonus: (Zw.gems - Zw.usualGems).toLocaleString()
-       });
-       return (0, hw.jsxs)(pw.d, {
-         level: 2,
-         className: uw()("NewPlayerDealPack", {
-           NewPlayerDealPackHighlight: Dw
+       } = (0, pO.E)(), IO = (0, UO.e)(MO, "leaderboard"), uO = (0, UO.e)(MO, "spectators"), QO = (0, CO.n)(), [, LO = "", EO = "", xO = "", , ZO = []] = null !== (DO = (0, UO.e)(MO, "hud").wire) && void 0 !== DO ? DO : [], KO = ZO.filter((OO => OO[3] > 0)), jO = (0, sO.C)(KO, xO) … [truncated]
+       return (0, AO.jsx)(wO.j, {
+         titleId: "bedwarsBoardTitle",
+         title: SO(`${RO}${TO}`),
+         className: kO()("BedwarsBoard", {
+           BedwarsBoardCols3: lO(ZO.length)
```

#### 24. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L456-L488` → after: `L303-L313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L303-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/297.js#L303-L313) · [Before (L456-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/297.js#L456-L488)

```diff
-         children: [(0, hw.jsxs)("div", {
-           className: "NewPlayerDealPackArt",
-           children: [Lw && (0, hw.jsxs)("span", {
-             className: "NewPlayerDealPackLight",
-             "aria-hidden": !0,
-             children: [(0, hw.jsx)("span", {
-               className: "NewPlayerDealPackRays"
-             }), (0, hw.jsx)("i", {
-               className: "NewPlayerDealPackSparkle"
-             }), (0, hw.jsx)("i", {
-               className: "NewPlayerDealPackSparkle"
-             }), (0, hw.jsx)("i", {
-               className: "NewPlayerDealPackSparkle"
-             })]
-           }), (0, hw.jsx)("img", {
-             src: Qw.b[Pw.tier],
- ... (17 more removed lines; see GitHub link above)
+         leading: (0, AO.jsxs)(XO.R, {
+           className: "BedwarsBoardLeave",
+           onClick: () => {
+             (0, zO.b)()
+           },
+           children: [(0, AO.jsx)(PO.b, {
+             name: "arrow-left"
+           }), " ", SO(`${RO}leave`)]
+         }),
+         meta: (0, AO.jsxs)(AO.Fragment, {
+           children: [LO && (0, AO.jsx)("span", {
```

#### 25. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L490-L491` → after: `L315-L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L315-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/297.js#L315-L316) · [Before (L490-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/297.js#L490-L491)

```diff
-           }), !Lw && (0, hw.jsx)("span", {
-             className: "NewPlayerDealSplit",
+           }), EO && (0, AO.jsx)("span", {
+             className: "BedwarsBoardMutation",
```

#### 26. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L494-L505` → after: `L319-L344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L319-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/297.js#L319-L344) · [Before (L494-L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/297.js#L494-L505)

```diff
-         }), (0, hw.jsx)(ow.n, {
-           className: "NewPlayerDealBuy",
-           loading: Fw,
-           onClick: Kw,
-           ariaLabel: Ew("newPlayerDeal:buyLabel", {
-             amount: Zw.gems.toLocaleString(),
-             price: gw
-           }),
-           children: Ew(Uw ? "newPlayerDeal:logInToBuy" : "newPlayerDeal:buy", {
-             price: gw
-           })
-         })]
+         }),
+         footer: (0, AO.jsxs)(AO.Fragment, {
+           children: [(0, AO.jsx)("span", {
+             className: "BedwarsBoardWatching",
+             children: uO.length > 0 && (0, AO.jsxs)(AO.Fragment, {
+               children: [(0, AO.jsx)(PO.b, {
+                 name: "eye"
+               }), " ", SO(`${RO}watching`, {
+                 count: uO.length
+               }), " ", (0, AO.jsx)("span", {
+                 className: "BedwarsBoardWatchingNames",
+                 children: uO.map(QO).join(", ")
+               })]
+             })
+           }), (0, AO.jsx)(XO.f, {
+             onClick: () => {
+ ... (10 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L511-L517` → after: `L350-L352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L350-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/297.js#L350-L352) · [Before (L511-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/297.js#L511-L517)

```diff
-         view: Pw,
-         needsLogin: Uw,
-         busy: Dw,
-         highlight: ow,
-         lit: Lw = !1,
-         limitBelow: Kw = !0,
-         onBuy: tw
+         team: [DO, MO, TO, , SO],
+         mine: HO,
+         rows: IO
```

#### 28. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L521-L537` → after: `L356-L377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L356-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/297.js#L356-L377) · [Before (L521-L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/297.js#L521-L537)

```diff
-       } = (0, jw.F)();
-       return (0, hw.jsxs)("div", {
-         className: uw()("NewPlayerDealPacks", Pw.packs.length > 1 ? "NewPlayerDealPacksTwo" : "NewPlayerDealPacksOne"),
-         children: [Pw.packs.map(((ww, Pw) => (0, hw.jsxs)(Fw.Fragment, {
-           children: [Pw > 0 && (0, hw.jsx)("div", {
-             className: "NewPlayerDealDivider",
-             "aria-hidden": !0,
-             children: (0, hw.jsx)("i", {})
-           }), (0, hw.jsx)(Zw, {
-             offered: ww,
-             needsLogin: Uw,
-             busy: Dw,
-             highlight: ow === ww.pack.packageId,
-             lit: Lw,
-             onBuy: () => {
-               tw(ww)
- ... (1 more removed lines; see GitHub link above)
+       } = (0, pO.E)(), aO = (0, CO.n)(), QO = (0, CO.i)(), LO = (0, EO.i)("lobbyLeaderboardRows"), gO = (0, EO.i)("players"), zO = [{
+         key: "name",
+         header: (0, AO.jsxs)("span", {
+           className: "MatchBoardTeam",
+           children: [(0, AO.jsxs)("span", {
+             className: "BedwarsBoardTeamName",
+             children: [(0, AO.jsx)(WO, {
+               team: DO,
+               gone: "gone" === MO
+             }), (0, sO.l)(uO, DO), HO && (0, AO.jsxs)("span", {
+               className: "MatchBoardYou",
+               children: [" \xb7 ", uO(`${RO}you`)]
+             })]
+           }), (0, AO.jsxs)("span", {
+             className: "BedwarsBoardBed",
+             children: ["gone" !== MO && (0, AO.jsxs)(AO.Fragment, {
+ ... (6 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L539-L545` → after: `L379-L416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L379-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/297.js#L379-L416) · [Before (L539-L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/297.js#L539-L545)

```diff
-         }, ww.pack.packageId))), Kw && (0, hw.jsx)("div", {
-           className: "NewPlayerDealUnder",
-           children: (0, hw.jsx)(pw.d, {
-             level: 2,
-             as: "span",
-             className: "NewPlayerDealLimit",
-             children: ew("newPlayerDeal:limit")
+         })
+       }, {
+         key: "kills",
+         header: (0, AO.jsx)("abbr", {
+           title: uO(`${RO}kills`),
+           children: uO(`${RO}killsShort`)
+         })
+       }, {
+         key: "finalKills",
+         header: (0, AO.jsx)("abbr", {
+           title: uO(`${RO}finalKills`),
+           children: uO(`${RO}finalKillsShort`)
+         })
+       }, {
+         key: "beds",
+         header: (0, AO.jsx)("abbr", {
+ ... (22 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L547` → after: `L418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/297.js#L418) · [Before (L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/297.js#L547)

```diff
-         })]
+         }
```

#### 31. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L550-L575` → after: `L421-L424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L421-L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/297.js#L421-L424) · [Before (L550-L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/297.js#L550-L575)

```diff
-   },
-   38921: (ww, Pw, Uw) => {
-     Uw.d(Pw, {
-       e: () => lw,
-       f: () => Hw
-     });
-     Uw(38916);
-     var Fw = Uw(4733),
-       Dw = Uw(1972),
-       uw = Uw(4724),
-       jw = Uw(4779),
-       pw = Uw(4828),
-       ow = Uw(4753),
-       Lw = Uw(1527),
-       Kw = Uw(1813),
-       tw = Uw(1455),
- ... (10 more removed lines; see GitHub link above)
+ 
+     function lO(OO) {
+       return 3 === OO || 5 === OO || 6 === OO
+     }
```

#### 32. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L578-L581` → after: `L427-L558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L427-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/297.js#L427-L558) · [Before (L578-L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/297.js#L578-L581)

```diff
-       return (null === ww || !(0, gw.p)(ww)) && ((0, Dw.reportAnalyticsClick)({
-         id: "store.purchase_done",
-         value: `self:${Pw.pack.packageId}`
-       }), null !== ww && (0, gw.t)(ww), (0, Zw.m)() || lw(Pw.pack.gems), !0)
+       var MO;
+       if ((null === OO || void 0 === OO ? void 0 : OO.name) !== DO) return DO;
+       const TO = null === (MO = OO.cosmetics) || void 0 === MO ? void 0 : MO.nameColour;
+       return (0, AO.jsx)(xO.d, {
+         text: (0, QO.s)(OO.ranks, DO, TO === LO.c ? void 0 : TO)
+       })
+     }
+ 
+     function qO(OO) {
+       var DO, MO;
+       const TO = null === OO || void 0 === OO || null === (DO = OO.values) || void 0 === DO ? void 0 : DO.rank,
+         SO = null === OO || void 0 === OO || null === (MO = OO.values) || void 0 === MO ? void 0 : MO.mmrDisplay;
+       return void 0 === TO || void 0 === SO ? null : (0, AO.jsxs)(AO.Fragment, {
+         children: [(0, AO.jsx)(xO.d, {
+           text: TO
+         }), " \xb7 ", (0, AO.jsx)(xO.d, {
+ ... (116 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L585-L588` → after: `L565-L576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L565-L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/297.js#L565-L576) · [Before (L585-L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/297.js#L585-L588)

```diff
-       Kw.NotificationProvider.showCustomPopup({
-         body: Pw => (0, sw.jsx)(dw, {
-           gems: ww,
-           close: Pw
+       let {
+         store: DO,
+         votes: MO,
+         mode: TO
+       } = OO;
+       const SO = (0, UO.e)(DO, "lobby");
+       if ("lobby" !== SO.wire[0]) return null;
+       const HO = SO.wire;
+       return (0, AO.jsx)(BO.e, {
+         status: (0, AO.jsx)(oO, {
+           wire: HO,
+           startsAt: SO.startsAt
```

#### 34. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L590-L591` → after: `L578-L586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L578-L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/297.js#L578-L586) · [Before (L590-L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/297.js#L590-L591)

```diff
-         middleScreenPopupClassName: "NewPlayerDealAddedPopup",
-         disableExitButton: !0
+         cards: HO[7].length > 0 && (0, AO.jsx)(FO.c, {
+           maps: HO[7],
+           myVoteWeight: HO[8],
+           mapAdd: HO[9],
+           votes: MO,
+           imageDir: TO.mapImageDir,
+           className: "BedwarsVoteStrip",
+           mutationLabel: OO => "" === OO ? null : OO
+         })
```

#### 35. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L597-L598` → after: `L639-L674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L639-L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/297.js#L639-L674) · [Before (L597-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/297.js#L597-L598)

```diff
-         gems: Pw,
-         close: Uw
+         moments: DO
+       } = OO;
+       const {
+         t: MO
+       } = (0, pO.E)(), {
+         isTouchScreen: TO
+       } = (0, bO.n)(["isTouchScreen"]), {
+         bedLost: SO,
+         stamp: HO
+       } = DO;
+       return (0, AO.jsxs)(AO.Fragment, {
+         children: [null !== SO && (0, AO.jsx)("div", {
+           className: "BedwarsBedLostEdge"
+         }, SO), null !== HO && (0, AO.jsx)(HD.e, {
+           place: TO ? "BelowCrosshair" : "OverHotbar",
+           children: (0, AO.jsxs)("div", {
+ ... (20 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L602` → after: `L678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/297.js#L678) · [Before (L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/297.js#L602)

```diff
-       } = (0, Lw.F)();
+       } = (0, pO.E)();
```

#### 37. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L604` → after: `L680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/297.js#L680) · [Before (L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/297.js#L604)

```diff
-         className: "NewPlayerDealAdded",
+         className: "BedwarsBedLostBanner",
```

#### 38. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L606-L617` → after: `L682-L692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L682-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/297.js#L682-L692) · [Before (L606-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/297.js#L606-L617)

```diff
-           className: "NewPlayerDealAddedHead",
-           children: [(0, sw.jsx)(Qw.b, {
-             name: "circle-check"
-           }), (0, sw.jsx)(hw.e, {
-             amount: Pw
-           }), (0, sw.jsx)("span", {
-             children: Fw("newPlayerDeal:added")
-           })]
-         }), (0, sw.jsx)(ew.n, {
-           className: "NewPlayerDealAddedOk",
-           onClick: Uw,
-           children: Fw("general:ok")
+           className: "BedwarsBedLostTitle FullyFancyText",
+           children: [(0, AO.jsx)("span", {
+             className: "BedwarsBedLostItem",
+             children: (0, AO.jsx)(ZO.e, {
+               itemName: (0, sO.e)(DO),
+               amount: 0
+             })
+           }), MO(`${sO.d}yourBedDestroyed`)]
+         }), (0, AO.jsx)("div", {
+           className: "BedwarsBedLostSub SmallTextBold",
+           children: MO(`${sO.d}noMoreRespawns`)
```

#### 39. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L623` → after: `L698-L763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L698-L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/297.js#L698-L763) · [Before (L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/297.js#L623)

```diff
-       let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
+       let {
+         hud: DO,
+         wire: MO,
+         moments: SO,
+         matchEvents: HO,
+         onToastsUnder: IO
+       } = OO;
+       const [uO, aO] = (0, TO.useState)(null), [QO, LO] = (0, TO.useState)(null), {
+         top: gO
+       } = (0, OD.C)(QO, uO), {
+         isTouchScreen: zO
+       } = (0, bO.n)(["isTouchScreen"]), EO = (0, MD.r)(DD.v) && zO;
+       (0, TD.b)(QO, gO), (0, SD.d)(QO, gO, IO);
+       const [, , , PO, , xO, XO, pO, wO] = MO, CO = null !== SO.toast && (0, AO.jsx)(ED, {
+         toast: SO.toast
+       }, `toast-${SO.toast.id}`), ZO = "scheduled" === pO[0] && (0 === XO.length || DO.shrinkAt < DO.scheduleAt[0]);
+ ... (50 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L625-L676` → after: `L765-L785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L765-L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/297.js#L765-L785) · [Before (L625-L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/297.js#L625-L676)

```diff
-         userContext: Uw
-       } = (0, tw.b)(), Dw = (ww, Uw) => {
-         Pw(), (0, uw.c)(ww, Uw, {
-           newPlayerDeal: !0
-         })
-       }, {
-         purchaseUnderWay: pw,
-         notice: Lw,
-         buy: Kw
-       } = (0, jw.s)(Dw), ew = (0, ow.usePageBillingEligible)(Uw), Qw = (0, Ww.i)(), hw = null === Qw ? !ew : Qw.guest && !Uw.isLoggedIn();
-       return {
-         purchaseUnderWay: pw,
-         notice: Lw,
-         needsLogin: hw,
-         buyPack: function(Pw, uw) {
-           (0, gw.z)("new_player_deal.buy", (0, nw.c)(Pw.arm, ww, uw.pack.packageId)), null === Qw ? Kw(function(ww) {
- ... (36 more removed lines; see GitHub link above)
+         t: SO
+       } = (0, pO.E)(), {
+         isTouchScreen: HO
+       } = (0, bO.n)(["isTouchScreen"]), [IO, uO, aO, QO, LO] = DO, gO = "gone" !== uO;
+       return (0, AO.jsxs)(nO.b, {
+         level: 3,
+         className: kO()("BedwarsTeamChip", {
+           Mine: MO,
+           Out: LO,
+           NoBed: !gO && !LO,
+           Flash: TO
+         }),
+         style: (0, sO.m)(IO),
+         children: [LO && (0, AO.jsx)(PO.b, {
+           name: "xmark",
+           className: "BedwarsTeamChipX"
+ ... (5 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L678-L679` → after: `L787-L803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L787-L803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/297.js#L787-L803) · [Before (L678-L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/297.js#L678-L679)

```diff
-         }
-       }
+         }), !LO && !gO && (0, AO.jsx)("span", {
+           className: "BedwarsTeamChipCount",
+           children: aO
+         }), !LO && QO > 1 && (0, AO.jsx)("span", {
+           className: "BedwarsTeamChipPips",
+           children: Array.from({
+             length: QO
+           }, ((OO, DO) => (0, AO.jsx)("i", {
+             className: kO()({
+               On: DO < aO
+             })
+           }, DO)))
+         }), MO && !HO && (0, AO.jsx)("span", {
+           className: "BedwarsYouTag",
+           children: SO(`${sO.d}you`)
+         })]
+ ... (1 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L681-L682` → after: `L805-L1984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L805-L1984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/297.js#L805-L1984) · [Before (L681-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/297.js#L681-L682)

```diff
-   },
-   38916: () => {}
+ 
+     function QD(OO) {
+       let {
+         phase: DO,
+         endsAt: MO
+       } = OO;
+       const {
+         t: TO
+       } = (0, pO.E)(), SO = (0, KO.i)(MO), HO = (0, sO.w)(DO);
+       return (0, AO.jsxs)(nO.b, {
+         level: 3,
+         surface: "hud",
+         className: kO()("BedwarsPhaseChip SmallTextBold", {
+           Red: "bedsGone" === DO,
+           Pulse: SO <= 10
+         }),
+ ... (1164 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/298.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/298.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89)

#### 1. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L4` → after: `L4-L554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L4-L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/298.js#L4-L554) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/298.js#L4)

```diff
-   38945: (ww, Pw, Uw) => {
+   41204: (OO, DO, MO) => {
+     MO.d(DO, {
+       d: () => UO,
+       f: () => sO,
+       g: () => RO
+     });
+     var TO = MO(41194),
+       SO = MO(6402),
+       HO = MO(41211),
+       IO = MO(6408);
+     const uO = new(MO(41217).b)(new URL(MO.p + MO.u(44), MO.b), {
+       name: "figurePictureWorker",
+       type: "module"
+     });
+     var kO = MO(1093),
+       aO = MO(96);
+ ... (535 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L8` → after: `L558-L634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L558-L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/298.js#L558-L634) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/298.js#L8)

```diff
-     const Fw = 10
+     const TO = {
+       wait: function(OO) {
+         return new Promise((DO => {
+           setTimeout(DO, OO)
+         }))
+       },
+       stallMs: 2e4
+     };
+     class SO {
+       constructor(OO) {
+         let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
+           MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : TO;
+         this.url = OO, this.options = DO, this.timing = MO, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = OO
+       }
+       ready() {
+         if (null === this.fetched) {
+ ... (61 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/299.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/299.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8)

#### 1. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/299.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/299.js#L2)

```diff
- export const ids = [298, 299];
+ export const ids = [299];
```

#### 2. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L4` → after: `L4-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L4-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/299.js#L4-L29) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/299.js#L4)

```diff
-   41603: (ww, Pw, Uw) => {
+   41771: (OO, DO, MO) => {
+     MO.d(DO, {
+       b: () => HO
+     });
+     var TO = MO(63),
+       SO = MO(5591);
+ 
+     function HO(OO, DO, MO) {
+       const HO = (0, TO.useRef)(null),
+         {
+           width: IO,
+           height: uO
+         } = (0, SO.b)(OO);
+       (0, TO.useEffect)((() => {
+         const MO = DO(OO.current);
+         return HO.current = MO, () => {
+ ... (10 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L7-L39` → after: `L32-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L32-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/299.js#L32-L96) · [Before (L7-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/299.js#L7-L39)

```diff
-       d: () => Qw,
-       f: () => Ew
-     });
-     var Fw = Uw(1390),
-       Dw = Uw.n(Fw),
-       uw = Uw(4498),
-       jw = Uw(38034),
-       pw = Uw(41611),
-       ow = Uw(1527),
-       Lw = Uw(38027),
-       Kw = Uw(41606),
-       tw = Uw(1428);
- 
-     function ew(ww) {
-       let {
-         achievementKey: Pw,
- ... (17 more removed lines; see GitHub link above)
+       e: () => LO,
+       g: () => kO
+     });
+     var TO = MO(41754),
+       SO = MO(41749);
+ 
+     function HO(OO, DO) {
+       let [MO, TO, SO] = OO;
+       return [0, .5, 1].map((OO => ({
+         timeFraction: OO,
+         rotation: {
+           zT: "catmull-rom-spline",
+           point: [MO, TO, SO + (.5 === OO ? DO : 0)]
+         }
+       })))
+     }
+ ... (49 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L44-L154` → after: `L101-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L101-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/299.js#L101-L111) · [Before (L44-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/299.js#L44-L154)

```diff
-       let {
-         unlock: Uw,
-         onPick: Fw
-       } = ww;
-       const {
-         t: Dw
-       } = (0, ow.F)(), uw = null === Uw.achKey ? null : jw.f.getDefinition(Uw.achKey);
-       if (null !== Uw.achKey && !uw) return null;
-       const pw = null !== Uw.achKey ? (0, tw.jsx)(ew, {
-         achievementKey: Uw.achKey,
-         unlockedAt: Uw.achUnlockedAt
-       }) : (0, tw.jsx)("span", {
-         className: "UnlockedAchievementIcon",
-         title: Dw("achievements:secretTitle"),
-         children: (0, tw.jsx)(hw, {
-           scope: Uw.achScope
- ... (95 more removed lines; see GitHub link above)
+       return null !== (DO = TO.get(OO)) && void 0 !== DO ? DO : null
+     }
+   },
+   39049: (OO, DO, MO) => {
+     MO.d(DO, {
+       b: () => IO,
+       e: () => QO
+     });
+     var TO = MO(2048),
+       SO = MO(4811),
+       HO = MO(4823);
```

#### 5. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L159` → after: `L316-L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L316-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/299.js#L316-L317) · [Before (L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/299.js#L159)

```diff
-         view: Uw
+         players: DO,
+         className: MO
```

#### 6. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L161-L183` → after: `L319-L356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L319-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/299.js#L319-L356) · [Before (L161-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/299.js#L161-L183)

```diff
-       const {
-         t: ow,
-         selectedLanguage: Lw
-       } = (0, Dw.F)();
-       if (!Fw.d && 0 === Uw.achShowcase.length) return null;
-       const tw = (0, Fw.h)(null !== (Pw = Uw.achXp) && void 0 !== Pw ? Pw : 0);
-       return (0, Kw.jsxs)("div", {
-         className: "ProfileCardAchievements",
-         children: [Fw.d && (0, Kw.jsxs)("span", {
-           className: "ProfileCardAchievementsLevel SmallTextBold",
-           title: (0, pw.$)(ow, Lw.code, tw),
-           style: {
-             color: (0, Fw.g)(tw.level)
-           },
-           children: [(0, Kw.jsx)(uw.b, {
-             name: "trophy"
- ... (7 more removed lines; see GitHub link above)
+       const SO = (0, TO.useRef)(null),
+         QO = (0, TO.useMemo)((() => DO.map((OO => {
+           let {
+             cosmetics: DO,
+             size: MO,
+             heldGun: TO
+           } = OO;
+           return {
+             cosmetics: DO,
+             size: MO,
+             lK: TO.name,
+             animation: TO.aimed ? uO.c : uO.e
+           }
+         }))), [DO]),
+         LO = function(OO) {
+           const [DO, MO] = (0, TO.useState)([]);
+ ... (22 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L185-L496` → after: `L358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/299.js#L358) · [Before (L185-L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/299.js#L185-L496)

```diff
-     }
-   },
-   41613: (ww, Pw, Uw) => {
-     Uw.d(Pw, {
-       b: () => aw,
-       c: () => Ew,
-       e: () => Aw
-     });
-     var Fw = Uw(76),
-       Dw = Uw(2224),
-       uw = Uw.n(Dw),
-       jw = Uw(776),
-       pw = Uw(797),
-       ow = Uw(2414),
-       Lw = Uw(1998),
-       Kw = Uw(2245),
- ... (296 more removed lines; see GitHub link above)
+     }))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/300.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/300.js` (19 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008)

#### 1. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/300.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/300.js#L2)

```diff
- export const ids = [298, 300];
+ export const ids = [300];
```

#### 2. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L4-L11` → after: `L4-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/300.js#L4-L9) · [Before (L4-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/300.js#L4-L11)

```diff
-   44530: (ww, Pw, Uw) => {
-     Uw.d(Pw, {
-       c: () => Ew,
-       e: () => Qw
-     });
-     Uw(44536);
-     var Fw = Uw(76),
-       Dw = Uw(1390),
+   68969: (OO, DO, MO) => {
+     MO.r(DO), MO.d(DO, {
+       MobPreview: () => LO
+     });
+     var TO = MO(63),
+       SO = MO(1348),
```

#### 3. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L13-L30` → after: `L11-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L11-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/300.js#L11-L14) · [Before (L13-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/300.js#L13-L30)

```diff
-       jw = Uw(1527),
-       pw = Uw(1597),
-       ow = Uw(38027),
-       Lw = Uw(44524),
-       Kw = Uw(41606),
-       tw = Uw(44542),
-       ew = Uw(1428);
- 
-     function Qw() {
-       const {
-         t: ww
-       } = (0, jw.F)();
-       return (0, ew.jsx)("span", {
-         className: "AchievementUnverifiedBadge",
-         title: ww("achievements:unverifiedHint"),
-         children: ww("achievements:unverified")
- ... (2 more removed lines; see GitHub link above)
+       IO = MO(41771),
+       uO = MO(39046),
+       kO = MO(41745),
+       aO = MO(1386);
```

#### 4. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L33-L67` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/300.js#L17) · [Before (L33-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/300.js#L33-L67)

```diff
-       let {
-         snapshot: Pw
-       } = ww;
-       const {
-         t: Uw,
-         selectedLanguage: Fw
-       } = (0, jw.F)(), Dw = Fw.code, pw = (0, tw.g)(Pw);
-       return (0, ew.jsxs)("div", {
-         className: "AchievementCreatorGames",
-         children: [(0, ew.jsx)("p", {
-           className: "AchievementCreatorGamesNotice",
-           children: 0 === pw.length ? Uw("achievements:creatorGamesEmpty") : Uw((0, Kw.bb)() ? "achievements:creatorGamesNotice" : "achievements:creatorGamesNoticeNoXp")
-         }), pw.map((ww => (0, ew.jsxs)("section", {
-           className: uw()("AchievementCreatorGame", {
-             Current: ww.current
-           }),
- ... (19 more removed lines; see GitHub link above)
+       return uO.i.openMob(OO)
```

#### 5. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L71` → after: `L21-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/300.js#L21-L24) · [Before (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/300.js#L71)

```diff
-         snapshot: Pw
+         mobType: DO,
+         variation: MO = null,
+         animation: SO = kO.g,
+         className: uO
```

#### 6. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L73-L83` → after: `L26-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L26-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/300.js#L26-L34) · [Before (L73-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/300.js#L73-L83)

```diff
-       const {
-         t: Uw
-       } = (0, jw.F)();
-       return 0 === (0, tw.g)(Pw).length ? null : (0, ew.jsxs)("section", {
-         className: "AchievementCreatorGamesSection",
-         children: [(0, ew.jsx)("h3", {
-           className: "AchievementCreatorGamesSectionTitle",
-           children: Uw("achievements:creatorGames")
-         }), (0, ew.jsx)(hw, {
-           snapshot: Pw
-         })]
+       const LO = (0, TO.useRef)(null),
+         gO = (0, TO.useMemo)((() => ({
+           mobType: DO,
+           variation: MO,
+           animation: SO
+         })), [DO, MO, SO]);
+       return (0, IO.b)(LO, QO, gO), (0, aO.jsx)("div", {
+         className: HO()("MobPreview", uO),
+         ref: LO
```

#### 7. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L85-L127` → after: `L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/300.js#L36) · [Before (L85-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/300.js#L85-L127)

```diff
-     }));
- 
-     function Zw(ww) {
-       let {
-         view: Pw
-       } = ww;
-       const {
-         t: Uw,
-         selectedLanguage: Fw
-       } = (0, jw.F)(), Dw = null === Pw.unlockedAt;
-       return (0, ew.jsxs)(pw.d, {
-         level: 2,
-         surface: Dw ? "panel" : "card",
-         className: uw()("AchievementRow", {
-           Locked: Dw
-         }),
- ... (27 more removed lines; see GitHub link above)
+     }))
```

#### 8. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L129` → after: `L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/300.js#L38) · [Before (L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/300.js#L129)

```diff
-   44488: (ww, Pw, Uw) => {
+   41771: (OO, DO, MO) => {
```

#### 9. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L131-L163` → after: `L40-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L40-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/300.js#L40-L60) · [Before (L131-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/300.js#L131-L163)

```diff
-       b: () => ow,
-       d: () => pw
-     });
-     var Fw = Uw(4506),
-       Dw = Uw(1527),
-       uw = Uw(41606),
-       jw = Uw(1428);
- 
-     function pw(ww) {
-       return `AchievementDifficulty-${ww}`
-     }
- 
-     function ow(ww) {
-       let {
-         difficulty: Pw,
-         labelShown: Uw = !0
- ... (17 more removed lines; see GitHub link above)
+       b: () => HO
+     });
+     var TO = MO(63),
+       SO = MO(5591);
+ 
+     function HO(OO, DO, MO) {
+       const HO = (0, TO.useRef)(null),
+         {
+           width: IO,
+           height: uO
+         } = (0, SO.b)(OO);
+       (0, TO.useEffect)((() => {
+         const MO = DO(OO.current);
+         return HO.current = MO, () => {
+           MO.close(), HO.current = null
+         }
+ ... (5 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L166-L599` → after: `L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/300.js#L63) · [Before (L166-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/300.js#L166-L599)

```diff
-   44524: (ww, Pw, Uw) => {
-     Uw.d(Pw, {
-       d: () => pw
-     });
-     var Fw = Uw(1390),
-       Dw = Uw.n(Fw),
-       uw = Uw(1527),
-       jw = Uw(1428);
- 
-     function pw(ww) {
-       let {
-         value: Pw,
-         target: Uw,
-         compact: Fw = !1
-       } = ww;
-       const {
- ... (418 more removed lines; see GitHub link above)
+   41745: (OO, DO, MO) => {
```

#### 11. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L603-L620` → after: `L67-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L67-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/300.js#L67-L79) · [Before (L603-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/300.js#L603-L620)

```diff
-       h: () => Qw
-     });
-     var Fw = Uw(76),
-       Dw = Uw(44422);
- 
-     function uw(ww) {
-       let {
-         achRarities: Pw
-       } = ww;
-       return new Map(Object.entries(Pw).map((ww => {
-         let [Pw, {
-           achPercent: Uw,
-           achTier: Fw
-         }] = ww;
-         return [Pw, {
-           percent: Uw,
- ... (2 more removed lines; see GitHub link above)
+       g: () => kO
+     });
+     var TO = MO(41754),
+       SO = MO(41749);
+ 
+     function HO(OO, DO) {
+       let [MO, TO, SO] = OO;
+       return [0, .5, 1].map((OO => ({
+         timeFraction: OO,
+         rotation: {
+           zT: "catmull-rom-spline",
+           point: [MO, TO, SO + (.5 === OO ? DO : 0)]
+         }
```

#### 12. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L623-L643` → after: `L82-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L82-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/300.js#L82-L111) · [Before (L623-L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/300.js#L623-L643)

```diff
-     var jw = Uw(1998),
-       pw = Uw(1462),
-       ow = Uw(18);
- 
-     function Lw() {
-       const [ww, Pw] = (0, Fw.useState)((() => Dw.achievementClientState.getSnapshot()));
-       return (0, Fw.useEffect)((() => (Pw(Dw.achievementClientState.getSnapshot()), Dw.achievementClientState.subscribe((() => {
-         Pw(Dw.achievementClientState.getSnapshot())
-       })))), []), ww
-     }
-     const Kw = new class {
-       constructor(ww) {
-         let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
-         this.fetchRarities = ww, this.now = Pw, this.rarities = new Map, this.listeners = new Set, this.fetchedAtMs = null, this.fetching = !1, this.mocked = !1
-       }
-       get() {
- ... (5 more removed lines; see GitHub link above)
+ 
+     function IO(OO, DO, MO) {
+       return {
+         uT: 3200,
+         loop: !0,
+         aT: {
+           Root: {
+             timeline: [0, .5, 1].map((OO => ({
+               timeFraction: OO,
+               position: {
+                 zT: "catmull-rom-spline",
+                 point: [0, .5 === OO ? .18 : 0, 0]
+               }
+             })))
+           },
+           HeadMesh: {
+ ... (14 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L646-L682` → after: `L114-L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L114-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/300.js#L114-L120) · [Before (L646-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/300.js#L646-L682)

```diff
-       load() {
-         const ww = this.now();
-         this.mocked || this.fetching || null !== this.fetchedAtMs && ww - this.fetchedAtMs < 6e5 || (this.fetching = !0, this.fetchedAtMs = ww, this.fetchRarities().then((ww => {
-           this.mocked || this.set(uw(ww))
-         }), (ww => {
-           console.error("Failed to load achievement rarities", ww)
-         })).finally((() => {
-           this.fetching = !1
-         })))
-       }
-       setMock(ww) {
-         this.mocked = !0, this.set(uw(ww))
-       }
-       set(ww) {
-         this.rarities = ww;
-         for (const Pw of this.listeners) Pw()
- ... (21 more removed lines; see GitHub link above)
+     }
+     const uO = IO([0, 0, 0], [0, 0, 0], .07),
+       kO = (0, SO.b)((0, TO.g)(uO), "mobIdle"),
+       aO = IO([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
+       QO = IO([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
+       LO = (0, SO.b)((0, TO.g)(aO), "gunReady"),
+       gO = (0, SO.b)((0, TO.g)(QO), "gunAimed")
```

#### 14. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L684` → after: `L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/300.js#L122) · [Before (L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/300.js#L684)

```diff
-   44570: (ww, Pw, Uw) => {
+   39049: (OO, DO, MO) => {
```

#### 15. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L687-L691` → after: `L125-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L125-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/300.js#L125-L129) · [Before (L687-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/300.js#L687-L691)

```diff
-       d: () => jw,
-       h: () => uw
-     });
-     const Fw = 5e3;
-     let Dw = null;
+       e: () => QO
+     });
+     var TO = MO(2048),
+       SO = MO(4811),
+       HO = MO(4823);
```

#### 16. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L694-L706` → after: `L132-L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L132-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/300.js#L132-L279) · [Before (L694-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/300.js#L694-L706)

```diff
-       Dw = {
-         key: ww,
-         atMs: performance.now()
-       }
-     }
- 
-     function jw() {
-       return Dw && performance.now() - Dw.atMs < Fw ? Dw.key : null
-     }
- 
-     function pw() {
-       Dw = null
-     }
+       var DO;
+       return {
+         ...SO.e.store,
+         yaw: SO.e.store.yaw + (null !== (DO = TO.e[OO].previewYaw) && void 0 !== DO ? DO : 0)
+       }
+     }
+ 
+     function uO(OO, DO) {
+       OO instanceof Promise ? OO.then(DO).catch((OO => {
+         console.error("Couldn't open the preview", OO)
+       })) : DO(OO)
+     }
+     class kO {
+       constructor(OO) {
+         this.opened = null, this.view = null, this.size = null, this.closed = !1, uO(OO, (OO => {
+           this.closed ? OO.close() : (this.opened = OO, null !== this.size && OO.resize(this.size.width, this.size.height), null !== this.view && OO.show(this.view))
+ ... (132 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L708` → after: `L281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/300.js#L281) · [Before (L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/300.js#L708)

```diff
-   44542: (ww, Pw, Uw) => {
+   39046: (OO, DO, MO) => {
```

#### 18. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L710-L721` → after: `L283-L313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L283-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/300.js#L283-L313) · [Before (L710-L721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/300.js#L710-L721)

```diff
-       e: () => jw,
-       g: () => uw
-     });
-     var Fw = Uw(4498);
- 
-     function Dw(ww, Pw) {
-       let Uw = 0;
-       for (const uw in ww.unlocks) {
-         var Dw;
-         (null === (Dw = (0, Fw.l)(uw)) || void 0 === Dw ? void 0 : Dw.scope) === Pw && Uw++
-       }
-       return Uw
+       e: () => TO.b,
+       h: () => IO,
+       i: () => TO.e
+     });
+     var TO = MO(39049);
+     class SO {
+       constructor(OO) {
+         this.load = OO, this.loaded = null, this.loading = null
+       }
+       run(OO) {
+         return null !== this.loaded ? OO(this.loaded) : (this.loading ??= this.load().then((OO => (this.loaded = OO, OO)), (OO => {
+           throw this.loading = null, OO
+         })), this.loading.then(OO))
+       }
+     }
+     class HO {
+ ... (15 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L725-L785` → after: `L317-L320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L317-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/300.js#L317-L320) · [Before (L725-L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/300.js#L725-L785)

```diff
-       const {
-         creatorSet: Pw
-       } = ww, Uw = [];
-       if (Pw) {
-         const {
-           scope: uw,
-           name: jw
-         } = Pw.game, pw = Pw.achievements.map((Pw => {
-           const Uw = (0, Fw.f)(uw, Pw.id),
-             Dw = Object.hasOwn(ww.unlocks, Uw) ? ww.unlocks[Uw] : null,
-             jw = Object.hasOwn(ww.counters, Uw) ? ww.counters[Uw] : 0;
-           return {
-             key: Uw,
-             scope: uw,
-             id: Pw.id,
-             title: Pw.title,
- ... (45 more removed lines; see GitHub link above)
+       return TO.e.openMobLineup(OO)
+     }
+     TO.e.setDefaultHost((() => new HO))
+   }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/301.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/301.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad)

#### 1. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/301.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/301.js#L2)

```diff
- export const ids = [298, 301];
+ export const ids = [301];
```

#### 2. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/301.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/301.js#L4)

```diff
-   55297: (ww, Pw, Uw) => {
+   41699: (OO, DO, MO) => {
```

#### 3. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L9-L11` → after: `L8-L406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L8-L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/301.js#L8-L406) · [Before (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/301.js#L9-L11)

```diff
-     Uw(41600);
-     var Fw = Uw(76),
-       Dw = Uw(1390),
+     var TO = MO(63),
+       SO = MO(2014);
+     const HO = "newPlayerDeal",
+       IO = 36e5,
+       uO = [4, 12, 20, 20, 30];
+     const kO = 12 * IO;
+ 
+     function aO(OO) {
+       return OO - kO
+     }
+ 
+     function QO(OO, DO, MO) {
+       const TO = aO(MO);
+       return DO >= TO && DO < MO && (null === OO.lastShownAt || OO.lastShownAt < TO)
+     }
+ 
+ ... (383 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L13-L29` → after: `L408-L509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L408-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/301.js#L408-L509) · [Before (L13-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/301.js#L13-L29)

```diff
-       jw = Uw(1366),
-       pw = Uw(38034),
-       ow = Uw(44455),
-       Lw = Uw(1527),
-       Kw = Uw(44444),
-       tw = Uw(1597),
-       ew = Uw(1943),
-       Qw = Uw(1853),
-       hw = Uw(44468),
-       Ew = Uw(44524),
-       Zw = (Uw(44536), Uw(4506)),
-       gw = Uw(38027),
-       Ww = Uw(44488),
-       nw = Uw(44508),
-       sw = Uw(44528),
-       aw = Uw(41606),
- ... (1 more removed lines; see GitHub link above)
+       IO = MO(1489),
+       uO = MO(1564),
+       kO = MO(1940),
+       aO = MO(4557),
+       QO = MO(1844),
+       LO = MO(4203),
+       gO = MO(4937),
+       zO = MO(3208),
+       EO = MO(1386);
+ 
+     function PO(OO) {
+       let {
+         endsAt: DO,
+         className: MO,
+         children: TO
+       } = OO;
+ ... (86 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L34` → after: `L514-L519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L514-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/301.js#L514-L519) · [Before (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/301.js#L34)

```diff
-         className: Uw
+         needsLogin: MO,
+         busy: SO,
+         highlight: kO,
+         lit: aO = !1,
+         limitBelow: QO = !0,
+         onBuy: LO
```

#### 6. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L38-L89` → after: `L523-L530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L523-L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/301.js#L523-L530) · [Before (L38-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/301.js#L38-L89)

```diff
-       } = (0, Lw.F)(), Dw = (0, aw.q)(Fw, Pw);
-       return null !== Dw && (0, Aw.jsx)("span", {
-         className: uw()("AchievementProgressNote", Uw),
-         title: Fw("achievements:progressLimitDetail"),
-         children: Dw
-       })
-     }
-     var dw = Uw(44483);
- 
-     function Hw(ww) {
-       let {
-         view: Pw,
-         context: Uw
-       } = ww;
-       const {
-         t: Fw,
- ... (36 more removed lines; see GitHub link above)
+       } = (0, IO.E)();
+       return (0, EO.jsxs)("div", {
+         className: HO()("NewPlayerDealPacks", DO.packs.length > 1 ? "NewPlayerDealPacksTwo" : "NewPlayerDealPacksOne"),
+         children: [DO.packs.map(((OO, DO) => (0, EO.jsxs)(TO.Fragment, {
+           children: [DO > 0 && (0, EO.jsx)("div", {
+             className: "NewPlayerDealDivider",
+             "aria-hidden": !0,
+             children: (0, EO.jsx)("i", {})
```

#### 7. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L91-L115` → after: `L532-L539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L532-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/301.js#L532-L539) · [Before (L91-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/301.js#L91-L115)

```diff
-             view: Pw
-           }), (0, Aw.jsxs)("div", {
-             className: "AchievementRowMeta",
-             children: [Pw.progress && (0, Aw.jsx)(Ew.d, {
-               value: Pw.progress.value,
-               target: Pw.progress.target
-             }), !jw && (0, Aw.jsx)("span", {
-               children: Fw("achievements:unlockedOn", {
-                 date: (0, aw.e)(Dw.code, Pw.unlockedAt)
-               })
-             }), Pw.toClaim && (0, Aw.jsx)("span", {
-               className: "AchievementRowToClaim",
-               children: hw
-             }), null !== ew && (0, Aw.jsx)("span", {
-               children: ew
-             }), Kw && (0, Aw.jsx)(sw.d, {
- ... (9 more removed lines; see GitHub link above)
+             offered: OO,
+             needsLogin: MO,
+             busy: SO,
+             highlight: kO === OO.pack.packageId,
+             lit: aO,
+             onBuy: () => {
+               LO(OO)
+             }
```

#### 8. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L123` → after: `L599-L600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L599-L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/301.js#L599-L600) · [Before (L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/301.js#L123)

```diff
-         secrets: Pw
+         gems: DO,
+         close: MO
```

#### 9. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L126-L157` → after: `L603-L619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L603-L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/301.js#L603-L619) · [Before (L126-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/301.js#L126-L157)

```diff
-         t: Uw,
-         selectedLanguage: Fw
-       } = (0, Lw.F)();
-       return (0, Aw.jsxs)(tw.d, {
-         level: 2,
-         surface: "panel",
-         className: "AchievementRow Locked AchievementSecretsRow",
-         children: [(0, Aw.jsx)(gw.d, {
-           className: "AchievementRowIcon",
-           scope: Pw[0].scope,
-           id: Pw[0].id,
-           locked: !0,
-           hidden: !0
-         }), (0, Aw.jsxs)("div", {
-           className: "AchievementRowBody",
-           children: [(0, Aw.jsx)("span", {
- ... (16 more removed lines; see GitHub link above)
+         t: TO
+       } = (0, aO.E)();
+       return (0, CO.jsxs)("div", {
+         className: "NewPlayerDealAdded",
+         children: [(0, CO.jsxs)("div", {
+           className: "NewPlayerDealAddedHead",
+           children: [(0, CO.jsx)(zO.b, {
+             name: "circle-check"
+           }), (0, CO.jsx)(EO.j, {
+             amount: DO
+           }), (0, CO.jsx)("span", {
+             children: TO("newPlayerDeal:added")
+           })]
+         }), (0, CO.jsx)(gO.m, {
+           className: "NewPlayerDealAddedOk",
+           onClick: MO,
+ ... (1 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L161-L207` → after: `L623-L630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L623-L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/301.js#L623-L630) · [Before (L161-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/301.js#L161-L207)

```diff
-     var Mw = Uw(41613);
-     const mw = 6;
- 
-     function fw(ww) {
-       var Pw;
-       let {
-         gameNameWithVariation: Uw,
-         inEventPanel: Fw
-       } = ww;
-       const Dw = function(ww) {
-           var Pw;
-           return null !== (Pw = pw.f.getAchievementSetsForGame((0, jw.f)(ww, !0))[0]) && void 0 !== Pw ? Pw : null
-         }(Uw),
-         uw = (0, Mw.e)(Dw && {
-           achScope: Dw.scope
-         }),
- ... (31 more removed lines; see GitHub link above)
+ 
+     function AO(OO) {
+       let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
+       const {
+         userContext: MO
+       } = (0, LO.d)(), SO = (OO, MO) => {
+         DO(), (0, HO.d)(OO, MO, {
+           newPlayerDeal: !0
```

#### 11. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L209-L259` → after: `L632-L681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L632-L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/301.js#L632-L681) · [Before (L209-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/301.js#L209-L259)

```diff
-       }(Uw)), [Uw]), nw = (0, dw.l)(Ww, Pw), sw = nw.filter((ww => !ww.hidden)), aw = nw.filter((ww => ww.hidden)), lw = (0, dw.t)(Ww, Pw), Mw = {
-         claims: null,
-         saveShowcase: null,
-         rarities: (0, hw.c)(),
-         friends: null
-       }, fw = sw.length > mw || aw.length > 0;
-       return 0 === nw.length ? null : (0, Aw.jsx)("section", {
-         className: uw()("GameAchievementsPanel", {
-           InEventPanel: Dw
-         }),
-         children: (0, Aw.jsxs)(tw.d, {
-           level: 3,
-           size: "medium",
-           surface: "panel",
-           className: "GameAchievementsPanelCard",
-           children: [(0, Aw.jsxs)("div", {
- ... (35 more removed lines; see GitHub link above)
+       }, {
+         purchaseUnderWay: uO,
+         notice: aO,
+         buy: QO
+       } = (0, IO.c)(SO), gO = (0, kO.usePageBillingEligible)(MO), zO = (0, pO.l)(), EO = null === zO ? !gO : zO.guest && !MO.isLoggedIn();
+       return {
+         purchaseUnderWay: uO,
+         notice: aO,
+         needsLogin: EO,
+         buyPack: function(DO, HO) {
+           (0, XO.D)("new_player_deal.buy", (0, wO.c)(DO.arm, OO, HO.pack.packageId)), null === zO ? QO(function(OO) {
+             return {
+               sku: OO.pack.packageId,
+               tier: OO.tier,
+               amount: OO.pack.gems,
+               bonusPercent: 0,
+ ... (34 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L262-L267` → after: `L684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/301.js#L684) · [Before (L262-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/301.js#L262-L267)

```diff
-   38945: (ww, Pw, Uw) => {
-     Uw.d(Pw, {
-       b: () => Fw
-     });
-     const Fw = 10
-   }
+   39094: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/302.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/302.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a)

#### 1. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/302.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/302.js#L4)

```diff
-   38972: (ww, Pw, Uw) => {
+   39102: (OO, DO, MO) => {
```

#### 2. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L6-L8` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/302.js#L6) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/302.js#L6-L8)

```diff
-       d: () => sw,
-       f: () => aw,
-       j: () => nw
+       e: () => TO
```

#### 3. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L10-L587` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/302.js#L8-L9) · [Before (L10-L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/302.js#L10-L587)

```diff
-     var Fw = Uw(1390),
-       Dw = Uw.n(Fw),
-       uw = Uw(2078),
-       jw = Uw(756),
-       pw = Uw(4236),
-       ow = Uw(1527),
-       Lw = Uw(2725),
-       Kw = Uw(1943),
-       tw = Uw(2808),
-       ew = Uw(3239),
-       Qw = Uw(3331),
-       hw = Uw(4697),
-       Ew = Uw(4047),
-       Zw = Uw(4881),
-       gw = Uw(5286),
-       Ww = Uw(1428);
- ... (562 more removed lines; see GitHub link above)
+     const TO = 10
+   }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/303.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/303.js` (50 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a)

#### 1. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/303.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/303.js#L2)

```diff
- export const ids = [303];
+ export const ids = [302, 303];
```

#### 2. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L4-L6` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/303.js#L4-L8) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/303.js#L4-L6)

```diff
-   55337: (ww, Pw, Uw) => {
-     Uw.r(Pw), Uw.d(Pw, {
-       CharacterCustomisationUI: () => AP
+   41646: (OO, DO, MO) => {
+     MO.d(DO, {
+       d: () => xO,
+       g: () => zO,
+       k: () => PO
```

#### 3. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L8-L14` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/303.js#L10) · [Before (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/303.js#L8-L14)

```diff
-     var Fw = Uw(76),
-       Dw = Uw(4044),
-       uw = Uw(6418),
-       jw = Uw(6380),
-       pw = Uw(1455),
-       ow = Uw(1462),
-       Lw = Uw(1390),
+     var TO = MO(1348),
```

#### 4. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L16-L131` → after: `L12-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L12-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/303.js#L12-L18) · [Before (L16-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/303.js#L16-L131)

```diff
-       tw = Uw(824),
-       ew = Uw(769),
-       Qw = Uw(756),
-       hw = Uw(459),
-       Ew = Uw(1527),
-       Zw = Uw(3313),
-       gw = Uw(2069),
-       Ww = Uw(4619),
-       nw = Uw(7195),
-       sw = Uw(4994),
-       aw = Uw(2683),
-       Aw = Uw(1943),
-       lw = Uw(4232),
-       dw = Uw(18),
-       Hw = Uw(55341),
-       qw = Uw(2067),
- ... (100 more removed lines; see GitHub link above)
+       HO = MO(4406),
+       IO = MO(38497),
+       uO = MO(41661),
+       kO = MO(1489),
+       aO = MO(38485),
+       QO = MO(41655),
+       LO = MO(1386);
```

#### 5. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L135-L136` → after: `L22-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L22-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/303.js#L22-L23) · [Before (L135-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/303.js#L135-L136)

```diff
-         wornOutfit: Pw,
-         onApply: Uw
+         achievementKey: DO,
+         unlockedAt: MO
```

#### 6. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L139-L251` → after: `L26-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L26-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/303.js#L26-L32) · [Before (L139-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/303.js#L139-L251)

```diff
-         t: Dw
-       } = (0, Ew.F)(), {
-         accountId: uw,
-         data: jw
-       } = (0, iw.i)(Cw, !1), {
-         userContext: ow
-       } = (0, pw.b)();
- 
-       function Lw(ww) {
-         var Uw;
-         (0, nw.b)(null !== (Uw = Cw.getState().data) && void 0 !== Uw ? Uw : [], Pw, ww) ? xw.d.showMessage({
-           translationKey: "homePage:outfitAlreadySaved"
-         }): Cw.save(ww, Pw)
-       }
-       return (0, Fw.useEffect)((() => {
-         Cw.ensureLoaded()
- ... (97 more removed lines; see GitHub link above)
+         t: TO,
+         selectedLanguage: SO
+       } = (0, kO.E)(), uO = (0, HO.m)(DO), gO = IO.d.getDefinition(DO);
+       if (!uO || !gO) return null;
+       const zO = null === MO ? gO.title : `${gO.title}\n${TO("achievements:unlockedOn",{date:(0,QO.e)(SO.code,MO)})}`;
+       return (0, LO.jsx)("span", {
+         className: "UnlockedAchievementIcon",
```

#### 7. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L253-L311` → after: `L34-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/303.js#L34-L37) · [Before (L253-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/303.js#L253-L311)

```diff
-         subtitle: hw,
-         textOpts: Zw,
-         soldRankUnlocks: gw
-       } = function(ww, Pw, Uw, Fw) {
-         const Dw = ww.find((ww => !(0, Qw.h)(Qw.l, ww)));
-         if (void 0 === Dw) return {
-           title: Uw.unlockWithKey,
-           soldRankUnlocks: !0
-         };
-         if ("youtuber" === Dw) return {
-           title: "homePage:youtuberCape",
-           subtitle: "homePage:youtuberCapeHow",
-           textOpts: {
-             subtitle: {
-               tierRank: Fw
-             }
- ... (43 more removed lines; see GitHub link above)
+         children: (0, LO.jsx)(aO.c, {
+           scope: uO.scope,
+           id: uO.name,
+           locked: !1
```

#### 8. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L455-L460` → after: `L45-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L45-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/303.js#L45-L46) · [Before (L455-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/303.js#L455-L460)

```diff
-         emotes: Pw,
-         equippedEmoteIds: Uw,
-         ownedPacks: Fw,
-         onUpdateLoadout: Dw,
-         onEmoteSelected: uw,
-         onEquipPreviewSkin: jw
+         unlock: MO,
+         onPick: TO
```

#### 9. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L464-L543` → after: `L50-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L50-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/303.js#L50-L68) · [Before (L464-L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/303.js#L464-L543)

```diff
-       } = (0, Ew.F)(), ow = new Set(Uw), Lw = Uw.length >= tw.m;
-       return (0, Rw.jsxs)(Rw.Fragment, {
-         children: [!1, (0, Rw.jsxs)("div", {
-           className: "EmoteLoadoutSummary",
-           children: [(0, Rw.jsx)("span", {
-             className: "EmoteLoadoutSummaryText SmallTextBold",
-             children: pw("emotes:equippedCount", {
-               count: Uw.length,
-               max: tw.m
-             })
-           }), (0, Rw.jsx)("span", {
-             className: "EmoteLoadoutSummaryHint SmallTextLight",
-             children: pw("emotes:loadoutHint")
-           })]
-         }), (0, Rw.jsx)("div", {
-           className: "CharCustomisationSectionItems",
- ... (64 more removed lines; see GitHub link above)
+       } = (0, kO.E)(), HO = null === MO.achKey ? null : IO.d.getDefinition(MO.achKey);
+       if (null !== MO.achKey && !HO) return null;
+       const uO = null !== MO.achKey ? (0, LO.jsx)(gO, {
+         achievementKey: MO.achKey,
+         unlockedAt: MO.achUnlockedAt
+       }) : (0, LO.jsx)("span", {
+         className: "UnlockedAchievementIcon",
+         title: SO("achievements:secretTitle"),
+         children: (0, LO.jsx)(EO, {
+           scope: MO.achScope
+         })
+       });
+       return TO ? (0, LO.jsx)("button", {
+         type: "button",
+         className: "RecentAchievementButton",
+         "aria-label": null !== (DO = null === HO || void 0 === HO ? void 0 : HO.title) && void 0 !== DO ? DO : SO("achievements:secretTitle"),
+ ... (3 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L550-L553` → after: `L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/303.js#L73) · [Before (L550-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/303.js#L550-L553)

```diff
-         jw: Uw,
-         pw: Fw,
-         colourGroup: Dw,
-         onPickColour: uw
+         scope: DO
```

#### 11. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L555-L590` → after: `L75-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L75-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/303.js#L75-L79) · [Before (L555-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/303.js#L555-L590)

```diff
-       const jw = null === (Pw = (0, Zw.j)(Fw)) || void 0 === Pw ? void 0 : Pw[1].toString(),
-         pw = Dw.colours.map(((ww, Pw) => ({
-           colour: ww,
-           index: Pw
-         }))).sort(((ww, Pw) => ww.colour.order - Pw.colour.order));
-       return (0, Rw.jsxs)(KP.d, {
-         level: 3,
-         size: "medium",
-         surface: "panel",
-         className: "CharCustomisationPiecePanel",
-         children: [(0, Rw.jsx)(Bw.b, {
-           className: "CharCustomisationPiecePanelIcon",
-           name: hw.M[Uw]
-         }), (0, Rw.jsx)("div", {
-           className: "CharCustomisationPiecePanelColours",
-           children: pw.map((ww => {
- ... (20 more removed lines; see GitHub link above)
+       return (0, LO.jsx)(aO.c, {
+         scope: DO,
+         id: "",
+         locked: !1,
+         hidden: !0
```

#### 12. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L597-L618` → after: `L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/303.js#L84) · [Before (L597-L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/303.js#L597-L618)

```diff
-       let {
-         name: Pw
-       } = ww;
-       const {
-         t: Uw
-       } = (0, Ew.F)(), {
-         clientEscMenuOptions: Fw
-       } = (0, dw.p)(["clientEscMenuOptions"]), Dw = Fw.ownCosmeticsInFirstPerson;
-       return (0, Rw.jsxs)("label", {
-         className: "CharCustomisationFirstPersonToggle",
-         children: [Uw("general:showInFirstPerson"), (0, Rw.jsx)(QP.b, {
-           checked: (0, eP.f)(Dw, Pw),
-           onChange: ww => {
-             dw.d.setClientEscMenuOptions({
-               ownCosmeticsInFirstPerson: {
-                 ...Dw,
- ... (6 more removed lines; see GitHub link above)
+       return IO.d.getKnownKeys(OO)
```

#### 13. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L644-L647` → after: `L89-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L89-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/303.js#L89-L92) · [Before (L644-L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/303.js#L644-L647)

```diff
-         get: {
-           kind: Pw,
-           pack: Uw
-         }
+         showcase: DO,
+         compact: MO = !1,
+         showsEmptySlots: TO = !1,
+         onPick: HO
```

#### 14. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L649-L661` → after: `L94-L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L94-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/303.js#L94-L127) · [Before (L649-L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/303.js#L649-L661)

```diff
-       const {
-         t: Fw
-       } = (0, Ew.F)();
-       return (0, Rw.jsxs)(Aw.O, {
-         className: "CharCustomisationGet",
-         onClick: () => {
-           (0, EP.f)(Uw, "triedOnGet")
-         },
-         children: [(0, Rw.jsx)(Bw.b, {
-           name: "store"
-         }), "characters" === Pw ? Fw("homePage:getPack", {
-           name: (0, ZP.l)(Uw)
-         }) : Fw(gP[Pw])]
+       const kO = PO(DO);
+       return (0, LO.jsx)("div", {
+         className: SO()("AchievementShowcaseBanner", {
+           Compact: MO
+         }),
+         children: Array.from({
+           length: TO ? uO.d : kO.length
+         }, ((OO, DO) => {
+           const TO = DO < kO.length ? kO[DO] : null,
+             uO = null === TO ? null : IO.d.getDefinition(TO),
+             aO = (0, LO.jsxs)(LO.Fragment, {
+               children: [null !== TO && (0, LO.jsx)(gO, {
+                 achievementKey: TO,
+                 unlockedAt: null
+               }), !MO && uO && (0, LO.jsx)("span", {
+                 className: "AchievementShowcaseSlotTitle",
+ ... (18 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L664` → after: `L130-L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L130-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/303.js#L130-L144) · [Before (L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/303.js#L664)

```diff
-     var nP = Uw(4594);
+   },
+   41630: (OO, DO, MO) => {
+     MO.r(DO), MO.d(DO, {
+       ProfileCardAchievements: () => gO,
+       default: () => LO
+     });
+     MO(41639);
+     var TO = MO(41257),
+       SO = MO(1489),
+       HO = MO(1844),
+       IO = MO(41646),
+       uO = MO(41655),
+       kO = MO(41666),
+       aO = MO(41669),
+       QO = MO(1386);
```

#### 16. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L668-L669` → after: `L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/303.js#L148) · [Before (L668-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/303.js#L668-L669)

```diff
-         locked: Pw,
-         children: Uw
+         player: DO
```

#### 17. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L671-L673` → after: `L150-L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L150-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/303.js#L150-L153) · [Before (L671-L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/303.js#L671-L673)

```diff
-       return Pw ? (0, Rw.jsx)(aP, {
-         children: Uw
-       }) : Uw
+       const MO = (0, kO.j)((0, kO.d)(DO));
+       return "loaded" === MO.status && null !== MO.response.achView && (0, aO.r)(MO.response.achView, !1) ? (0, QO.jsx)(gO, {
+         view: MO.response.achView
+       }) : null
```

#### 18. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L679` → after: `L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/303.js#L159) · [Before (L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/303.js#L679)

```diff
-         children: Uw
+         view: MO
```

#### 19. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L682-L690` → after: `L162-L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L162-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/303.js#L162-L183) · [Before (L682-L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/303.js#L682-L690)

```diff
-         t: Fw
-       } = (0, Ew.F)(), {
-         userContext: Dw
-       } = (0, pw.b)(), uw = null !== (Pw = Dw.dailyDrop) && void 0 !== Pw && Pw.hidden ? Fw("dailyDrop:lockedFromHidden") : Fw("dailyDrop:lockedFrom");
-       return (0, Rw.jsx)(oP.f, {
-         tooltipInner: (0, Rw.jsx)(Rw.Fragment, {
-           children: uw
-         }),
-         children: Uw
+         t: kO,
+         selectedLanguage: aO
+       } = (0, SO.E)();
+       if (!TO.b && 0 === MO.achShowcase.length) return null;
+       const LO = (0, TO.k)(null !== (DO = MO.achXp) && void 0 !== DO ? DO : 0);
+       return (0, QO.jsxs)("div", {
+         className: "ProfileCardAchievements",
+         children: [TO.b && (0, QO.jsxs)("span", {
+           className: "ProfileCardAchievementsLevel SmallTextBold",
+           title: (0, uO.Z)(kO, aO.code, LO),
+           style: {
+             color: (0, TO.i)(LO.level)
+           },
+           children: [(0, QO.jsx)(HO.b, {
+             name: "trophy"
+           }), kO("achievements:accountLevel", {
+ ... (6 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L693-L720` → after: `L186-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L186-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/303.js#L186-L207) · [Before (L693-L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/303.js#L693-L720)

```diff
-     const AP = (0, Fw.memo)((function(ww) {
-       var Pw, Uw;
-       let {
-         sections: Lw,
-         jump: iw,
-         onSectionShown: kw
-       } = ww;
-       const {
-         t: xw
-       } = (0, Ew.F)(), {
-         userContext: Gw,
-         isUserContextUpdating: vw
-       } = (0, pw.b)(), Cw = (0, Dw.e)(), {
-         gameState: Jw
-       } = (0, dw.p)(["gameState"]), [Vw, UP] = (0, Fw.useState)({}), DP = (0, Fw.useRef)(Vw);
-       DP.current = Vw;
- ... (12 more removed lines; see GitHub link above)
+   },
+   41666: (OO, DO, MO) => {
+     MO.d(DO, {
+       d: () => ZO,
+       g: () => PO,
+       j: () => KO
+     });
+     var TO = MO(63),
+       SO = MO(2176),
+       HO = MO.n(SO),
+       IO = MO(662),
+       uO = MO(675),
+       kO = MO(2386),
+       aO = MO(1989),
+       QO = MO(2194),
+       LO = MO(2186),
+ ... (6 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L722-L728` → after: `L209-L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L209-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/303.js#L209-L212) · [Before (L722-L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/303.js#L722-L728)

```diff
-       function zP() {
-         null !== fP.current && (clearTimeout(fP.current), fP.current = null);
-         const ww = BP.current;
-         null !== ww && (BP.current = null, (0, Xw.d)(Gw, [
-           ["emote", ww]
-         ]))
-       }
+     function PO() {
+       zO.clear();
+       for (const OO of EO) OO()
+     }
```

#### 22. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L730` → after: `L214-L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L214-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/303.js#L214-L235) · [Before (L730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/303.js#L730)

```diff
-       function YP(ww, Pw, Uw) {
+     function xO(OO) {
+       var DO, MO, TO;
+       return `${null!==(DO=OO.playerUrlId)&&void 0!==DO?DO:""}|${null!==(MO=OO.playerLowerCaseName)&&void 0!==MO?MO:""}|${null!==(TO=OO.achScope)&&void 0!==TO?TO:""}|${!0===OO.achAll}`
+     }
+     const XO = new Set([420, 435]),
+       pO = new WeakSet;
+     const wO = 1500;
+ 
+     function CO(OO, DO) {
+       const MO = xO(DO),
+         TO = zO.get(MO);
+       if ((null === TO || void 0 === TO ? void 0 : TO.userContext) === OO) return TO.response;
+       const SO = async function(OO, DO) {
+         try {
+           return await OO()
+         } catch (TO) {
+ ... (6 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L732-L740` → after: `L237-L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L237-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/303.js#L237-L240) · [Before (L732-L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/303.js#L732-L740)

```diff
-         ZP.current = {
-           ...ZP.current,
-           [ww]: Pw
-         }, Cw(), Uw && (0, Xw.d)(Gw, [
-           [ww, Pw]
-         ]);
-         const Dw = (0, Zw.j)(Pw),
-           uw = bw(ww, Pw);
-         Dw && null !== uw && pP((ww => ({
+         return (null === (OO = zO.get(MO)) || void 0 === OO ? void 0 : OO.response) === SO
+       })).then((OO => function(OO) {
+         var DO, MO;
+         return null === OO.achView ? OO : {
```

#### 24. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L742-L744` → after: `L242-L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L242-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/303.js#L242-L255) · [Before (L742-L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/303.js#L742-L744)

```diff
-           [uw]: parseInt(Dw[1])
-         }))), null !== (Fw = aP.current) && void 0 !== Fw && Fw.isReady() && aP.current.updateCosmetic(ww, Pw)
-       }
+           achReleasedScopes: null !== (DO = OO.achReleasedScopes) && void 0 !== DO ? DO : [],
+           achOwnAll: null !== (MO = OO.achOwnAll) && void 0 !== MO ? MO : null
+         }
+       }(OO)));
+       return zO.set(MO, {
+         userContext: OO,
+         response: SO
+       }), SO.catch((OO => {
+         var DO;
+         ! function(OO) {
+           OO instanceof IO.b && XO.has(OO.httpCode) || OO instanceof Error && pO.has(OO) || (0, kO.reportClientError)("uncaught", OO, `achievements_${(0,LO.g)(OO)}`)
+         }(OO), (null === (DO = zO.get(MO)) || void 0 === DO ? void 0 : DO.response) === SO && zO.delete(MO)
+       })), SO
+     }
```

#### 25. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L746-L752` → after: `L257-L261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L257-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/303.js#L257-L261) · [Before (L746-L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/303.js#L746-L752)

```diff
-       function SP(ww) {
-         UP((Pw => {
-           const Uw = {
-             ...Pw
-           };
-           return delete Uw[ww], Uw
-         }))
+     function ZO(OO) {
+       return OO.urlId ? {
+         playerUrlId: OO.urlId
+       } : {
+         playerLowerCaseName: OO.name.toLowerCase()
```

#### 26. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L755-L769` → after: `L265-L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L265-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/303.js#L265-L273) · [Before (L755-L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/303.js#L755-L769)

```diff
-       function iP(ww) {
-         Object.keys(Vw).length > 0 && UP({});
-         const Pw = (0, Nw.j)(ww, ZP.current, kP, GP);
-         for (const [Uw, Fw] of Pw) YP(Uw, Fw, !1);
-         Pw.length > 0 && (0, Xw.d)(Gw, Pw)
-       }(0, aw.c)("cosmeticsUpdated", (ww => {
-         let Pw = !1;
-         for (const {
-             local: Uw,
-             jw: Fw,
-             pw: Dw
-           }
-           of ww) {
-           if (!Uw) return;
-           Pw = !0, gP.current || YP(Fw, Dw, !1), Cw()
+     function KO(OO) {
+       const {
+         userContext: DO,
+         isUserContextUpdating: MO
+       } = (0, gO.d)(), SO = null === OO || void 0 === OO ? void 0 : OO.playerUrlId, HO = null === OO || void 0 === OO ? void 0 : OO.playerLowerCaseName, IO = null === OO || void 0 === OO ? void 0 : OO.achScope, uO = null === OO || void 0 === OO ? void 0 : OO.achAll, kO = OO && xO … [truncated]
+         key: null,
+         userContext: null,
+         state: {
+           status: "loading"
```

#### 27. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L771-L775` → after: `L275-L281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L275-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/303.js#L275-L281) · [Before (L771-L775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/303.js#L771-L775)

```diff
-         Pw && (gP.current = !0)
-       })), (0, Fw.useEffect)((() => {
-         if (!vw) {
-           for (const [ww, Pw] of Object.entries(Gw.getPlayerCosmetics())) YP(ww, Pw, !1);
-           Cw()
+       }), [LO, zO] = (0, TO.useState)(0);
+       return (0, TO.useEffect)((() => {
+         const OO = () => {
+           zO((OO => OO + 1))
+         };
+         return EO.add(OO), () => {
+           EO.delete(OO)
```

#### 28. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L777-L845` → after: `L283-L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L283-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/303.js#L283-L303) · [Before (L777-L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/303.js#L777-L845)

```diff
-       }), [vw]), (0, Fw.useEffect)((() => () => {
-         zP()
-       }), []);
-       const kP = Gw.getOwnedCosmeticPacks(),
-         xP = (0, nP.d)(Gw.dailyDrop, kP),
-         GP = (ww, Pw) => (0, nP.h)(xP, ww, Pw),
-         vP = (0, zw.usePurchasesAllowed)(),
-         CP = (0, Fw.useMemo)((() => {
-           const ww = new Map;
-           for (const Pw of Lw) "characters" !== Pw && ww.set(Pw, FP(Pw, kP, vP, jP));
-           return ww
-         }), [Lw, kP, vP, jP]),
-         yP = Gw.getPlayerRanks(),
-         RP = Gw === ow.NULL_USER_CONTEXT ? "" : Gw.getPlayerName(),
-         OP = null !== (Pw = null !== (Uw = Vw.nameColour) && void 0 !== Uw ? Uw : Gw.getPlayerCosmetics().nameColour) && void 0 !== Pw ? Pw : ew.d,
-         cP = (0, Fw.useMemo)((() => ({
- ... (53 more removed lines; see GitHub link above)
+       }), []), (0, TO.useEffect)((() => {
+         if (null === kO || MO) return;
+         let OO = !0;
+         return QO((OO => OO.key === kO && OO.userContext === DO && "loaded" === OO.state.status ? OO : {
+           key: kO,
+           userContext: DO,
+           state: {
+             status: "loading"
+           }
+         })), CO(DO, {
+           playerUrlId: SO,
+           playerLowerCaseName: HO,
+           achScope: IO,
+           achAll: uO
+         }).then((MO => {
+           OO && QO({
+ ... (5 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L912-L920` → after: `L306-L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L306-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/303.js#L306-L311) · [Before (L912-L920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/303.js#L912-L920)

```diff
-         }, Pw)
-       }
- 
-       function PU() {
-         return (0, Rw.jsxs)(Rw.Fragment, {
-           children: [!1, (0, Rw.jsx)(Ow, {
-             wornOutfit: (0, nw.i)(ZP.current),
-             onApply: ww => {
-               iP(ww)
+         })).catch((MO => {
+           console.error("Failed to load player achievements", MO), OO && QO({
+             key: kO,
+             userContext: DO,
+             state: {
+               status: "failed"
```
