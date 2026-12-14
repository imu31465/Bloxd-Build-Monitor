# Changed — Bundle Modifications Report (Part 034 / 106)

- **Updated at**: `2026-12-15T01:35 JST`
- **Part**: `34 / 106` (**302** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 033](part-033.md) · [Part 035 →](part-035.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/271.js` (li2brt.08939313 → wzxp2c.0107583b · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/271.js` (33 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136)

#### 11. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L188` → after: `L208-L436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L208-L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/271.js#L208-L436) · [Before (L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/271.js#L188)

```diff
-       return (null === (NT = tT) || void 0 === NT ? void 0 : NT.accountId) === wT && tT.shownCount === TT.shownCount
+       return {
+         gpu: null !== (pp = navigator.gpu) && void 0 !== pp ? pp : null,
+         webgl2: Wp.f,
+         webgl1: () => function(pp) {
+           let op, gp = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Jp.c;
+           try {
+             op = pp.getContext("webgl")
+           } catch {
+             op = null
+           }
+           if (null === op) return [wp];
+           const Zp = [];
+           try {
+             for (const Tp of gp.extensions) null === op.getExtension(Tp) && Zp.push(Tp);
+             for (const [Tp, zp] of Object.entries(gp.limits)) {
+               const pp = op[Tp],
+ ... (213 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L192` → after: `L440-L445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L440-L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/271.js#L440-L445) · [Before (L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/271.js#L192)

```diff
-       return !!QT(wT, NT) && (tT = null, (0, eT.y)(NT), pT(TT), !0)
+       let {
+         intelGen9: Zp,
+         webGlArm: Tp,
+         webGlDefaultFamily: zp
+       } = op;
+       return "default" !== pp ? null : Zp && gp.intelGen9OnWebGl() ? "intel_gen9" : null !== Tp && gp.gpuClassOnWebGl(Tp) ? "gpu_class_webgl" : zp ? "gpu_wasm_arm" : null
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L194-L197` → after: `L447-L514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L447-L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/271.js#L447-L514) · [Before (L194-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/271.js#L194-L197)

```diff
-     async function Tw(TT, wT, NT, dT) {
-       if (IT) return !1;
-       let yT;
-       IT = !0;
+ 
+     function So(pp, op) {
+       let {
+         source: gp
+       } = op;
+       return "pack" === gp || "claim" === gp ? void 0 : (0, mp.e)(gp, pp.defaultCompatibility)
+     }
+ 
+     function Ro(pp) {
+       const op = pp.override(),
+         gp = pp.webGpuSetting(),
+         Zp = null === op && !0 !== gp && pp.jb(),
+         Tp = null !== op || null !== gp || Zp ? null : pp.claimed(),
+         zp = null !== op ? "override" : !0 === gp ? "setting" : Zp ? "pack" : !1 === gp ? "setting" : null !== Tp ? "claim" : "default",
+         Op = function(pp) {
+           return "override" === pp || "setting" === pp
+ ... (52 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L199-L212` → after: `L516-L520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L516-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/271.js#L516-L520) · [Before (L199-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/271.js#L199-L212)

```diff
-         yT = await async function(TT) {
-           const {
-             newPlayerDeal: wT,
-             counted: NT
-           } = await (0, DT.postJsonWithMetricsCookiesAndJsonResponse)(`${AT.clientSideServerUrls.indexUrl}/index/new-player-deal/shown`, {
-             shownCount: TT
-           }, {
-             retries: 1
-           });
-           return {
-             newPlayerDeal: wT,
-             counted: !0 === NT
-           }
-         }(wT.shownCount)
+         var zp;
+         const pp = await (0, Lp.m)(gp.requestAdapter({
+           powerPreference: "low-power"
+         }).then((async pp => (null !== pp && await (0, yp.d)(pp), pp))), Ko, `the low-power requestAdapter didn't settle in ${Ko/1e3} s`);
+         return (0, dp.w)(null !== (zp = null === pp || void 0 === pp ? void 0 : pp.info) && void 0 !== zp ? zp : {}, Zp)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L214-L216` → after: `L522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/271.js#L522) · [Before (L214-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/271.js#L214-L216)

```diff
-         return console.error("New player deal: counting a showing of its popup failed", rT), !1
-       } finally {
-         IT = !1
+         return Op instanceof Lp.f
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L223` → after: `L525-L590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L525-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/271.js#L525-L590) · [Before (L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/271.js#L223)

```diff
-     let ww = null;
+ 
+     function so(pp, op, gp) {
+       let Zp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, jp.pageOperatingSystem)();
+       if ("webgpu" !== pp.backend) return !1;
+       const Tp = wo(pp, op, "terrainFetch", "texture", "storage");
+       return null !== Tp ? Tp : null !== pp.adapter && ((0, dp.m)(pp.adapter, gp) || (0, dp.l)(pp.adapter, Zp))
+     }
+ 
+     function Jo(pp, op) {
+       if ("webgpu" !== pp.backend) return !1;
+       const gp = wo(pp, op, "skyOrder", "early", "last");
+       return null !== gp ? gp : null !== pp.adapter && (0, Op.l)(pp.adapter.vendor, pp.adapter.architecture) === Ep
+     }
+     const Lo = new Set(["android", "chrome_os", "linux"]);
+ 
+     function ko(pp, op) {
+ ... (50 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L226-L299` → after: `L593-L620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L593-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/271.js#L593-L620) · [Before (L226-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/271.js#L226-L299)

```diff
-       var xT;
-       const {
-         gameState: YT
-       } = (0, WT.i)(["gameState"]), mT = "landingPage" === YT, {
-         pointing: BT
-       } = (0, kT.e)(), FT = (0, dT.useRef)(BT);
-       FT.current = BT;
-       const RT = (0, dT.useRef)(TT);
-       RT.current = TT;
-       const AT = (0, dT.useRef)(wT);
-       AT.current = wT;
-       const DT = (0, dT.useRef)(NT);
-       DT.current = NT;
-       const [MT, XT] = (0, dT.useState)(null), UT = (0, dT.useRef)(0), lT = (0, dT.useRef)(0), bT = (0, dT.useRef)(!1), gT = (0, dT.useCallback)((TT => {
-         "open" === function(TT) {
-           const wT = TT ? (0, fT.getVisitSessionId)() : (0, fT.peekVisitSessionId)(),
- ... (58 more removed lines; see GitHub link above)
+       const zp = Go(pp, op, gp, (pp => pp === Zp || pp === Tp));
+       return null === zp ? null : zp === Zp
+     }
+ 
+     function Po(pp) {
+       return null !== pp && "missing" in pp
+     }
+ 
+     function Ho(pp) {
+       return 1 === pp.missing.length && pp.missing[0] === wp
+     }
+ 
+     function uo(pp) {
+       let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : !Qo(),
+         gp = arguments.length > 2 ? arguments[2] : void 0;
+       return op ? function(pp) {
+ ... (12 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L301` → after: `L622-L628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L622-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/271.js#L622-L628) · [Before (L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/271.js#L301)

```diff
-       }), [MT, LT, yT])
+       }(pp, Dp.b, gp) ? null : "storage won't keep WebGPU off" : "the URL asks for WebGPU"
+     }
+     const Yo = "framePacing";
+ 
+     function xo(pp, op) {
+       const gp = Go("webgpu" === (null === op || void 0 === op ? void 0 : op.backend) ? op : null, pp, Yo, (pp => /^\d{1,9}$/.test(pp)));
+       return null !== gp ? Number(gp) : "webgpu" === (null === op || void 0 === op ? void 0 : op.backend) && "vega_webgpu_pacing" === op.vegaArm ? go : void 0
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L306-L319` → after: `L646-L667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L646-L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/271.js#L646-L667) · [Before (L306-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/271.js#L306-L319)

```diff
-         userContext: TT
-       } = (0, bT.b)(), wT = (0, BT.usePurchasesAllowed)(), [NT, rT] = (0, dT.useState)(LT.o);
-       (0, dT.useEffect)((() => (rT((0, LT.o)()), (0, LT.p)(rT))), []);
-       const xT = (0, eT.b)(TT);
-       ! function(TT, wT, NT) {
-         const [rT, xT] = (0, dT.useState)(0);
-         (0, dT.useEffect)((() => {
-           if (!wT || null === TT) return;
-           if (null !== NT) return void(0, eT.G)(TT, (0, LT.h)());
-           if (null !== (0, eT.i)(TT)) return;
-           let dT, rT = !1;
-           return (0, RT.getBillingClient)().getOfferings(yT).then((wT => {
-             let {
-               offering: NT
+         name: op,
+         message: gp
+       } = null !== pp && void 0 !== pp ? pp : {};
+       return "InvalidStateError" === op && "string" === typeof gp && gp.startsWith("GPUDevice.")
+     }
+ 
+     function to(pp) {
+       const op = pp;
+       return "function" === typeof op.K4 && "function" === typeof op.p_ ? op : null
+     }
+ 
+     function eo(pp) {
+       return "function" === typeof pp.Gb ? pp : null
+     }
+     const fo = "openRenderer";
+     const Ko = 5e3,
+ ... (6 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L321-L393` → after: `L669-L713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L669-L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/271.js#L669-L713) · [Before (L321-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/271.js#L321-L393)

```diff
-             (0, eT.G)(TT, null === NT ? [] : NT.packages.filter(FT.isPricedPackage))
-           }), (TT => {
-             console.error("New player deal: loading its prices failed", TT), rT || (dT = setTimeout((() => {
-               xT((TT => TT + 1))
-             }), vT))
-           })), () => {
-             rT = !0, clearTimeout(dT)
-           }
-         }), [TT, wT, NT, rT])
-       }(xT, null !== (0, eT.k)(TT) && (wT || null !== NT), NT);
-       const YT = (0, eT.R)();
-       return Nw(YT, (0, eT.k)(TT), TT, xT, NT),
-         function() {
-           const {
-             userContext: TT
-           } = (0, bT.b)(), {
- ... (57 more removed lines; see GitHub link above)
+           return void 0 === Dp ? Op : Op.then((pp => ((0, np.c)(gp, Dp), pp)))
+         }(pp, op, gp, Zp, Tp, zp), No, `${sp.l.RenderSurfaceUnusable}: the renderer didn't open in ${No/1e3} s`, gg),
+         Dp = new Mp.i(gp);
+       try {
+         return await Op()
+       } catch (ap) {
+         if (!(0, Mp.m)(ap)) throw ap;
+         const pp = await Dp.waitForRestore();
+         if ("restored" !== pp) throw ap.message += "not_restored" === pp ? `; not restored in ${Mp.e/1e3} s` : "; no loss event", ap;
+         return console.info("[bloxd-wasm-client] the WebGL context was handed over lost and the browser restored it: opening again"), await Op()
+       } finally {
+         Dp.stop()
+       }
+     }
+     async function og(pp, op, gp, Zp, Tp, zp) {
+       if ("function" !== typeof pp.spp) throw new Error("this core has no set_renderer");
+ ... (29 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L396` → after: `L716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/271.js#L716) · [Before (L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/271.js#L396)

```diff
-   37444: (TT, wT, NT) => {
+   40802: (pp, op, gp) => {
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L399` → after: `L719-L721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L719-L721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/271.js#L719-L721) · [Before (L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/271.js#L399)

```diff
-       f: () => ST
+       i: () => Op,
+       m: () => Tp,
+       n: () => zp
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L401-L413` → after: `L723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/271.js#L723) · [Before (L401-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/271.js#L401-L413)

```diff
-     NT(37451);
-     var dT = NT(78),
-       yT = NT(1318),
-       rT = NT.n(yT),
-       xT = NT(1414),
-       YT = NT(1501),
-       GT = NT(1828),
-       oT = NT(4381),
-       VT = NT(1763),
-       hT = NT(4044),
-       mT = NT(4729),
-       WT = NT(3049),
-       BT = NT(1513);
+     const Zp = 1e4;
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L416-L430` → after: `L726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/271.js#L726) · [Before (L416-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/271.js#L416-L430)

```diff
-       let {
-         endsAt: wT,
-         className: NT,
-         children: dT
-       } = TT;
-       return (0, BT.jsxs)(YT.d, {
-         level: 2,
-         as: "span",
-         className: rT()("NewPlayerDealClock", NT),
-         children: [(0, BT.jsx)(VT.d, {
-           name: "hourglass"
-         }), (0, BT.jsx)(oT.d, {
-           toTime: wT
-         }), dT]
-       })
+       return pp instanceof Error && /GPU device creation failed: the WebGL[12]? context is lost/.test(pp.message)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L434-L505` → after: `L730-L793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L730-L793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/271.js#L730-L793) · [Before (L434-L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/271.js#L434-L505)

```diff
-       let {
-         offered: wT,
-         needsLogin: NT,
-         busy: dT,
-         highlight: yT,
-         lit: oT,
-         onBuy: VT
-       } = TT;
-       const {
-         t: FT
-       } = (0, xT.G)(), {
-         pack: RT
-       } = wT, ST = (0, mT.h)(wT.package), AT = FT("newPlayerDeal:split", {
-         usual: RT.usualGems.toLocaleString(),
-         bonus: (RT.gems - RT.usualGems).toLocaleString()
-       });
- ... (56 more removed lines; see GitHub link above)
+       return pp instanceof Error && /^\d+: (GPU device creation failed: the WebGL[12]? context is lost|no GPU adapter: the browser has no WebGL[12]? \(a new canvas has one\))/.test(pp.message)
+     }
+     class Op {
+       constructor(pp) {
+         var op, gp;
+         this.lossSeen = !1, this.restoredSeen = !1, this.wake = null, this.target = void 0, this.onLost = pp => {
+           var op;
+           pp.preventDefault(), this.lossSeen = !0, this.restoredSeen = !1, null === (op = this.wake) || void 0 === op || op.call(this)
+         }, this.onRestored = () => {
+           var pp;
+           this.restoredSeen = !0, null === (pp = this.wake) || void 0 === pp || pp.call(this)
+         };
+         const Zp = pp;
+         this.target = "function" === typeof(null === Zp || void 0 === Zp ? void 0 : Zp.addEventListener) && "function" === typeof Zp.removeEventListener ? Zp : null, null === (op = this.target) || void 0 === op || op.addEventListener("webglcontextlost", this.onLost), null === (gp … [truncated]
+       }
+       waitForRestore() {
+ ... (48 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L509-L547` → after: `L797-L803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L797-L803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/271.js#L797-L803) · [Before (L509-L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/271.js#L509-L547)

```diff
-       let {
-         view: wT,
-         needsLogin: NT,
-         busy: yT,
-         highlight: GT,
-         lit: oT = !1,
-         limitBelow: VT = !0,
-         onBuy: hT
-       } = TT;
-       const {
-         t: mT
-       } = (0, xT.G)();
-       return (0, BT.jsxs)("div", {
-         className: rT()("NewPlayerDealPacks", wT.packs.length > 1 ? "NewPlayerDealPacksTwo" : "NewPlayerDealPacksOne"),
-         children: [wT.packs.map(((TT, wT) => (0, BT.jsxs)(dT.Fragment, {
-           children: [wT > 0 && (0, BT.jsx)("div", {
- ... (23 more removed lines; see GitHub link above)
+       var op;
+       const gp = (0, Tp.pageOperatingSystem)();
+       return null !== (op = function(pp, op, gp, Zp) {
+         if ("android" === op && !gp) return "flush" === Zp ? "webgl" === pp ? zp : void 0 : "pause_compiles" !== Zp || "webgl" !== pp && "webgpu" !== pp ? void 0 : Op
+       }(pp, gp, (0, Tp.isMobileApp)(), Zp.c.android_held_frames_v1)) && void 0 !== op ? op : function(pp, op, gp) {
+         return "windows" !== op || "webgl" !== pp && "webgpu" !== pp || "capped" !== gp ? void 0 : Dp
+       }(pp, gp, Zp.c.cpu_warm_links_v1)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L550` → after: `L806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/271.js#L806) · [Before (L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/271.js#L550)

```diff
-   37459: (TT, wT, NT) => {
+   40776: (pp, op, gp) => {
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L552-L553` → after: `L808-L829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L808-L829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/271.js#L808-L829) · [Before (L552-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/271.js#L552-L553)

```diff
-       b: () => kT,
-       d: () => UT
+       e: () => zo,
+       g: () => Kp,
+       j: () => bo,
+       n: () => tp,
+       r: () => qo,
+       t: () => Bo,
+       x: () => hp,
+       y: () => fp,
+       B: () => Qp,
+       E: () => oo,
+       I: () => Zo,
+       L: () => vo,
+       P: () => Vo,
+       R: () => ao,
+       U: () => Np,
+       W: () => Oo,
+ ... (6 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L555-L574` → after: `L831-L922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L831-L922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/271.js#L831-L922) · [Before (L555-L574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/271.js#L555-L574)

```diff
-     NT(37451);
-     var dT = NT(4466),
-       yT = NT(1860),
-       rT = NT(4452),
-       xT = NT(4498),
-       YT = NT(4541),
-       GT = NT(4482),
-       oT = NT(1414),
-       VT = NT(1720),
-       hT = NT(1337),
-       mT = NT(1828),
-       WT = NT(1763),
-       BT = NT(4044),
-       FT = NT(4393),
-       RT = NT(4516),
-       ST = NT(4356),
- ... (4 more removed lines; see GitHub link above)
+     var Zp = gp(133),
+       Tp = gp(18),
+       zp = gp(6319),
+       Op = gp(106),
+       Dp = gp(843),
+       ap = gp(2462),
+       Bp = gp(1068),
+       Ip = gp(33),
+       lp = gp(2456),
+       bp = gp(1050),
+       jp = gp(40781),
+       qp = gp(40811),
+       Cp = gp(40831),
+       ip = gp(40816),
+       Up = gp(988),
+       rp = gp(40850);
+ ... (76 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L577-L580` → after: `L925-L1014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L925-L1014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/271.js#L925-L1014) · [Before (L577-L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/271.js#L577-L580)

```diff
-       return (null === TT || !(0, ST.n)(TT)) && ((0, yT.reportAnalyticsClick)({
-         id: "store.purchase_done",
-         value: `self:${wT.pack.packageId}`
-       }), null !== TT && (0, ST.u)(TT), (0, RT.u)() || kT(wT.pack.gems), !0)
+       let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
+       switch (pp) {
+         case "override":
+           return `override:${null!==op&&void 0!==op?op:"unknown"}`;
+         case "setting":
+           return `setting:${(0,cp.h)(!1,gp)}`;
+         case "claim":
+           return "claim:diag";
+         case "pack":
+         case "default":
+           return pp;
+         default:
+           return pp
+       }
+     }
+     var wp = gp(40823);
+ ... (74 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L584-L591` → after: `L1018-L1021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R1018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L1018-L1021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/271.js#L1018-L1021) · [Before (L584-L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/271.js#L584-L591)

```diff
-       VT.NotificationProvider.showCustomPopup({
-         body: wT => (0, MT.jsx)(XT, {
-           gems: TT,
-           close: wT
-         }),
-         middleScreenPopupClassName: "NewPlayerDealAddedPopup",
-         disableExitButton: !0
-       })
+       return pp ? pp.load() : Promise.resolve().then((function() {
+         var pp = new Error("Cannot find module '@bloxd/wasm/client'");
+         throw pp.code = "MODULE_NOT_FOUND", pp
+       })).then((pp => pp.bloxdWasmClient))
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L595-L676` → after: `L1025-L1247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R1025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L1025-L1247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/271.js#L1025-L1247) · [Before (L595-L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/271.js#L595-L676)

```diff
-       let {
-         gems: wT,
-         close: NT
-       } = TT;
-       const {
-         t: dT
-       } = (0, oT.G)();
-       return (0, MT.jsxs)("div", {
-         className: "NewPlayerDealAdded",
-         children: [(0, MT.jsxs)("div", {
-           className: "NewPlayerDealAddedHead",
-           children: [(0, MT.jsx)(WT.d, {
-             name: "circle-check"
-           }), (0, MT.jsx)(BT.d, {
-             amount: wT
-           }), (0, MT.jsx)("span", {
- ... (66 more removed lines; see GitHub link above)
+       Ip.j.setItem(Pp, pp)
+     }
+ 
+     function bo() {
+       return null !== Ip.j.getItem(Pp)
+     }
+ 
+     function jo(pp, op) {
+       const gp = Ip.j.getItem(Pp);
+       return null === gp ? function(pp) {
+         if (!1 === (0, Dp.s)()) return "webgl1";
+         if (void 0 !== (0, Zp.b)(pp, "webgpu") && Xp()) return "webgpu";
+         return function() {
+           try {
+             return (0, jp.Ab)((0, Op.getOperatingSystem)(), Dp.n)
+           } catch (pp) {
+ ... (207 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L681` → after: `L1304-L1337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R1304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L1304-L1337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/271.js#L1304-L1337) · [Before (L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/271.js#L681)

```diff
-   37451: () => {}
+   40823: (pp, op, gp) => {
+     gp.d(op, {
+       e: () => Dp,
+       f: () => ap
+     });
+     var Zp = gp(843);
+     let Tp = !1;
+ 
+     function zp() {
+       let pp = null;
+       try {
+         return pp = document.createElement("canvas").getContext("webgl2"), null !== pp
+       } catch {
+         return !1
+       } finally {
+         try {
+ ... (18 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/272.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/272.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb)

#### 1. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/272.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/272.js#L4)

```diff
-   37467: (TT, wT, NT) => {
+   38201: (pp, op, gp) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/272.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/272.js#L6)

```diff
-       d: () => dT
+       e: () => zp
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L8` → after: `L8-L455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L8-L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/272.js#L8-L455) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/272.js#L8)

```diff
-     const dT = 10
+     var Zp = gp(6657),
+       Tp = gp(6651);
+ 
+     function zp(pp) {
+       let {
+         children: op,
+         showing: gp,
+         globallyUniqueKey: zp,
+         alwaysMountChildren: Op = !1,
+         doGameplayStartStopOnShow: Dp = !0,
+         keepsMovement: ap = !1
+       } = pp;
+       return (0, Tp.d)(!0, gp, zp, ap), (0, Zp.e)(Dp, gp), gp || Op ? op : null
+     }
+   },
+   38592: (pp, op, gp) => {
+ ... (432 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/273.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/273.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/273.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/273.js#L2)

```diff
- export const ids = [272, 273];
+ export const ids = [273];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L4-L8` → after: `L4-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L4-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/273.js#L4-L30) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/273.js#L4-L8)

```diff
-   40039: (TT, wT, NT) => {
-     NT.d(wT, {
-       b: () => RT,
-       e: () => WT,
-       h: () => FT
+   38252: (pp, op, gp) => {
+     gp.r(op), gp.d(op, {
+       MAX_BLOCK_ID: () => Zp,
+       armourReductionOf: () => Yp,
+       clipSizeOf: () => Hp,
+       creativeAltNames: () => Bo,
+       creativeCategoryOf: () => oo,
+       creativeItemCategories: () => Dp,
+       creativeItemCategoryIcons: () => ap,
+       creativeItemIds: () => po,
+       dashImpulseOf: () => xp,
+       descriptionOf: () => Gp,
+       displayNameOf: () => cp,
+       dropsNothing: () => hp,
+       enchantmentPerksOf: () => Kp,
+       gunTypeOf: () => Ep,
+ ... (11 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L10-L39` → after: `L32-L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L32-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/273.js#L32-L165) · [Before (L10-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/273.js#L10-L39)

```diff
-     var dT = NT(1318),
-       yT = NT.n(dT),
-       rT = NT(4253),
-       xT = NT(40043),
-       YT = NT(40062),
-       GT = NT(1414),
-       oT = NT(40041),
-       VT = NT(40056),
-       hT = NT(1513);
- 
-     function mT(TT) {
-       let {
-         achievementKey: wT,
-         unlockedAt: NT
-       } = TT;
-       const {
- ... (14 more removed lines; see GitHub link above)
+     const Zp = 8826,
+       Tp = "''WL&M3GT%cM)MK$YE1aM2'I+F+O_*c^*=%'%%%%%%%K>F>%%)K=H=%%[*W5_5['[R$ZW$S%[X&NH&L5C$W$5,KS&%]]&I%^Z&NM&b7TK$Y6G,Y>%M%M7P6$WD%Vc$LZ$OY$%+Q[&;S$/G$N&W%F$W%F$S$N&G'.F$c%`'1+%)41(1(+49$(2=b$/`N,RN,K/CO-%%%HK1Q0EC$O(''P`&O$%-%%^R2-*)&%;NV/ZT%IT%3XM$%%%%%_U$%b73.%%`-T-%%%%%%L … [truncated]
+       zp = "S-$SW$$R&$KX2$)$'$)$4$)$X*$I6$-$%$%$ZT1$OU1$%%%$]5$b7$JY4$%$%$%$%$%$%$%$%$%$)$N+$EG&$ZT%$IT%$3$XM$$%$%$%$%$%$Z1$Y[$$GP1$'$'$'$-&+&%&)&4&1&(&1*(*+&4&9&$&(&2&=&E$&'&%&%&%&1%_%$LG4$%$D.$$$Uc&$S$$S$$S$$S$$S$$S$$S$&S$&S$$S$$S$$S$$S$$S$$S$$S$$^1$S$$]I($%$M/$+$N-$%$Z$$%$I6$3 … [truncated]
+       Op = "Crafting Table|Cauldron|Sign|Iron Nugget|Gold Nugget|Diamond Nugget|Moonstone Nugget|Iron Ingot|Gold Ingot|Draugr Knight Sword|Cooked Potato|Cooked Beef|Raw Lamb|Cooked Lamb|Gold Watermelon Stag Antlers|Bear Fur|Cave Golem Eye|Frost Golem Eye|Draugr Knight Heart|Fur B … [truncated]
+       Dp = ["building", "colours", "nature", "decoration", "utility", "tools", "combat", "food", "mobs", "materials", "worldTools"],
+       ap = {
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
+ ... (118 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L44-L201` → after: `L170-L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L170-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/273.js#L170-L186) · [Before (L44-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/273.js#L44-L201)

```diff
-       let {
-         unlock: NT,
-         onPick: dT
-       } = TT;
-       const {
-         t: yT
-       } = (0, GT.G)(), rT = null === NT.achKey ? null : xT.f.getDefinition(NT.achKey);
-       if (null !== NT.achKey && !rT) return null;
-       const YT = null !== NT.achKey ? (0, hT.jsx)(mT, {
-         achievementKey: NT.achKey,
-         unlockedAt: NT.achUnlockedAt
-       }) : (0, hT.jsx)("span", {
-         className: "UnlockedAchievementIcon",
-         title: yT("achievements:secretTitle"),
-         children: (0, hT.jsx)(BT, {
-           scope: NT.achScope
- ... (142 more removed lines; see GitHub link above)
+       return null !== (op = Xp(pp)) && void 0 !== op ? op : lp
+     }
+     let Np = null;
+ 
+     function po() {
+       if (null === Np) {
+         const pp = [],
+           op = new Ip.q(Tp);
+         let gp = 0;
+         for (; !op.done;) gp += (0, Ip.F)(op.next()), pp.push(gp);
+         Np = Object.freeze(pp)
+       }
+       return Np
+     }
+ 
+     function oo(pp) {
+ ... (1 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L206-L245` → after: `L191-L232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L191-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/273.js#L191-L232) · [Before (L206-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/273.js#L206-L245)

```diff
-       return wT || (null !== (NT = TT.achXp) && void 0 !== NT ? NT : 0) > 0 || xT(TT)
-     }
- 
-     function GT(TT) {
-       let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : dT.f;
-       const NT = [],
-         xT = [];
-       let YT = 0;
-       for (const dT of TT) {
-         const TT = wT.getDefinition(dT);
-         TT && (wT.isClaimableIn(dT, []) ? (NT.push(dT), YT += (0, yT.Y)(TT)) : xT.push((0, rT.l)(dT).scope))
-       }
-       if (0 === NT.length && 0 === xT.length) return null;
-       const GT = new Set(xT);
-       return {
-         keys: NT,
- ... (24 more removed lines; see GitHub link above)
+       return 0 !== ((null !== (gp = Wp(pp)) && void 0 !== gp ? gp : 0) & op)
+     }
+ 
+     function Zo(pp) {
+       return go(pp, Ip.b.OnlyInSearch)
+     }
+ 
+     function To(pp) {
+       return go(pp, Ip.b.OnlyInCategory)
+     }
+ 
+     function zo(pp) {
+       return go(pp, Ip.b.DevOnly)
+     }
+ 
+     function Oo(pp) {
+ ... (26 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/274.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/274.js` (71 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0)

#### 1. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/274.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/274.js#L2)

```diff
- export const ids = [272, 274];
+ export const ids = [274];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/274.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/274.js#L4)

```diff
-   42348: (TT, wT, NT) => {
+   40615: (pp, op, gp) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L6-L7` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/274.js#L6-L8) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/274.js#L6-L7)

```diff
-       e: () => FT,
-       i: () => WT
+       b: () => Rp,
+       c: () => Fp,
+       g: () => yp
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L9-L19` → after: `L10-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L10-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/274.js#L10-L26) · [Before (L9-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/274.js#L9-L19)

```diff
-     NT(42354);
-     var dT = NT(78),
-       yT = NT(1318),
-       rT = NT.n(yT),
-       xT = NT(1414),
-       YT = NT(1501),
-       GT = NT(40041),
-       oT = NT(42333),
-       VT = NT(40056),
-       hT = NT(42356),
-       mT = NT(1513);
+     var Zp = gp(40600),
+       Tp = gp(6216),
+       zp = gp(40619),
+       Op = gp(6225);
+     const Dp = new(gp(40621).d)(new URL(gp.p + gp.u(44), gp.b), {
+       name: "figurePictureWorker",
+       type: "module"
+     });
+     var ap = gp(1190),
+       Bp = gp(106);
+     const Ip = 3e4,
+       lp = 1e4;
+     let bp = null,
+       jp = !1,
+       qp = 0;
+     const Cp = new Map;
+ ... (1 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L22-L29` → after: `L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/274.js#L29) · [Before (L22-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/274.js#L22-L29)

```diff
-       const {
-         t: TT
-       } = (0, xT.G)();
-       return (0, mT.jsx)("span", {
-         className: "AchievementUnverifiedBadge",
-         title: TT("achievements:unverifiedHint"),
-         children: TT("achievements:unverified")
-       })
+       return !jp && "undefined" !== typeof Worker && "undefined" !== typeof OffscreenCanvas && "function" === typeof OffscreenCanvas.prototype.convertToBlob && "function" === typeof createImageBitmap && "undefined" !== typeof FileReader && !(0, Bp.isWebKit)()
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L33-L67` → after: `L33-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L33-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/274.js#L33-L38) · [Before (L33-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/274.js#L33-L67)

```diff
-       let {
-         snapshot: wT
-       } = TT;
-       const {
-         t: NT,
-         selectedLanguage: dT
-       } = (0, xT.G)(), yT = dT.code, YT = (0, hT.h)(wT);
-       return (0, mT.jsxs)("div", {
-         className: "AchievementCreatorGames",
-         children: [(0, mT.jsx)("p", {
-           className: "AchievementCreatorGamesNotice",
-           children: 0 === YT.length ? NT("achievements:creatorGamesEmpty") : NT("achievements:creatorGamesNotice")
-         }), YT.map((TT => (0, mT.jsxs)("section", {
-           className: rT()("AchievementCreatorGame", {
-             Current: TT.current
-           }),
- ... (19 more removed lines; see GitHub link above)
+       var op;
+       jp || console.warn(`[loading-character] pictures are taken on the page, as their worker ${pp}`), jp = !0, null === (op = bp) || void 0 === op || op.then((pp => {
+         pp.terminate()
+       }), (() => {})), bp = null;
+       for (const gp of Cp.values()) gp("failed");
+       Cp.clear()
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L87-L126` → after: `L41-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L41-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/274.js#L41-L61) · [Before (L87-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/274.js#L87-L126)

```diff
-     function RT(TT) {
-       let {
-         view: wT
-       } = TT;
-       const {
-         t: NT,
-         selectedLanguage: dT
-       } = (0, xT.G)(), yT = null === wT.unlockedAt;
-       return (0, mT.jsxs)(YT.d, {
-         level: 2,
-         surface: yT ? "panel" : "card",
-         className: rT()("AchievementRow", {
-           Locked: yT
-         }),
-         children: [(0, mT.jsx)(GT.d, {
-           className: "AchievementRowIcon",
- ... (24 more removed lines; see GitHub link above)
+     function dp() {
+       return bp ??= (async () => {
+         const pp = await async function() {
+           return await Dp.ready(), Dp.start()
+         }(), op = new Promise(((op, gp) => {
+           pp.onmessage = gp => {
+             var Zp;
+             let {
+               data: Tp
+             } = gp;
+             "started" !== Tp.type ? "failed" !== Tp.type ? (null === (Zp = Cp.get(Tp.id)) || void 0 === Zp || Zp(Tp.url), Cp.delete(Tp.id)) : rp(`failed a picture (${Tp.message})`) : op(pp)
+           }, pp.onerror = pp => {
+             pp.preventDefault();
+             const op = pp.message || "its script did not load or run";
+             rp(`stopped (${op})`), gp(new Error(op))
+           }
+ ... (5 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L128-L137` → after: `L63-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L63-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/274.js#L63-L69) · [Before (L128-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/274.js#L128-L137)

```diff
-   },
-   42315: (TT, wT, NT) => {
-     NT.d(wT, {
-       e: () => GT,
-       h: () => YT
-     });
-     var dT = NT(4260),
-       yT = NT(1414),
-       rT = NT(40056),
-       xT = NT(1513);
+     const Vp = 480,
+       vp = {
+         page: "bloxd-figure-picture-page",
+         snapshot: "bloxd-figure-picture-snapshot",
+         worker: "bloxd-figure-picture-worker",
+         keep: "bloxd-figure-picture-keep"
+       };
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L139-L140` → after: `L71-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L71-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/274.js#L71-L77) · [Before (L139-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/274.js#L139-L140)

```diff
-     function YT(TT) {
-       return `AchievementDifficulty-${TT}`
+     function Sp(pp, op) {
+       try {
+         performance.measure(pp, {
+           start: op,
+           end: performance.now()
+         })
+       } catch {}
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L144-L163` → after: `L81-L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L81-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/274.js#L81-L88) · [Before (L144-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/274.js#L144-L163)

```diff
-       let {
-         difficulty: wT,
-         labelShown: NT = !0
-       } = TT;
-       const {
-         t: GT
-       } = (0, yT.G)(), oT = dT.f.indexOf(wT) + 1;
-       return (0, xT.jsxs)("span", {
-         className: `AchievementDifficultyPips ${YT(wT)}`,
-         children: [(0, xT.jsx)("span", {
-           className: "AchievementDifficultyPipRow",
-           "aria-hidden": !0,
-           children: dT.f.map(((TT, wT) => (0, xT.jsx)("span", {
-             className: wT < oT ? "AchievementDifficultyPip Filled" : "AchievementDifficultyPip"
-           }, TT)))
-         }), (0, xT.jsx)("span", {
- ... (4 more removed lines; see GitHub link above)
+       const op = Math.min(pp.width, Math.round(pp.height * Tp.g));
+       return {
+         canvas: pp,
+         x: Math.round((pp.width - op) / 2),
+         width: op,
+         y: 0,
+         height: pp.height
+       }
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L183-L197` → after: `L91-L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L91-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/274.js#L91-L183) · [Before (L183-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/274.js#L183-L197)

```diff
-     function WT(TT) {
-       var wT;
-       const [NT, yT] = (0, dT.useState)(null);
-       return (0, dT.useEffect)((() => {
-         if (null === TT || mT.has(TT) || ! function(TT) {
-             return oT.has(TT)
-           }(TT)) return;
-         let wT = !0;
-         return async function(TT) {
-           const wT = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : oT).get(TT);
-           return wT ? wT().catch((wT => (console.error(`Failed to load achievement art for ${TT}`, wT), null))) : null
-         }(TT).then((NT => {
-           null !== NT && (mT.set(TT, NT), wT && yT({
-             scope: TT,
-             art: NT
+     function Fp(pp, op, gp, Tp) {
+       return new Promise((zp => {
+         let Dp = !1;
+         const Ip = Tp => {
+           (0, Zp.c)((() => {
+             if (!op() || !pp.isConnected) return void zp();
+             const Zp = Rp(pp),
+               bp = Ap(Zp);
+             if (null === bp) return void zp();
+             if ("Ol" === gp.wanted(bp.height)) return gp.Ol(), void zp();
+             const Vp = (0, Op.o)(),
+               Fp = () => {
+                 Tp > 1 && op() ? Ip(Tp - 1) : zp()
+               },
+               sp = pp => {
+                 const op = performance.now();
+ ... (77 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L199-L202` → after: `L185-L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L185-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/274.js#L185-L187) · [Before (L199-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/274.js#L199-L202)

```diff
-         })), () => {
-           wT = !1
-         }
-       }), [TT]), null === TT ? null : (null === NT || void 0 === NT ? void 0 : NT.scope) === TT ? NT.art : null !== (wT = mT.get(TT)) && void 0 !== wT ? wT : null
+         };
+         Ip(Tp)
+       }))
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L209-L210` → after: `L192-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L192-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/274.js#L192-L193) · [Before (L209-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/274.js#L209-L210)

```diff
-         src: wT,
-         silhouette: NT
+         width: op,
+         height: gp
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L212-L263` → after: `L195-L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L195-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/274.js#L195-L200) · [Before (L212-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/274.js#L212-L263)

```diff
-       const [yT] = (0, dT.useState)((() => FT++)), [rT, xT] = (0, dT.useState)(!1);
-       if (rT) return null;
-       const YT = `AchievementArtOutline${yT}${NT?"Silhouette":""}`;
-       return (0, hT.jsxs)("svg", {
-         className: "AchievementIconArt",
-         viewBox: "-8 -8 144 144",
-         children: [(0, hT.jsxs)("filter", {
-           id: YT,
-           colorInterpolationFilters: "sRGB",
-           children: [(0, hT.jsx)("feComponentTransfer", {
-             in: NT ? "SourceAlpha" : "SourceGraphic",
-             result: "art",
-             children: (0, hT.jsx)("feFuncA", {
-               type: "table",
-               tableValues: "0 1 1 1"
-             })
- ... (36 more removed lines; see GitHub link above)
+       if (op <= 0 || gp <= 0) return null;
+       const Zp = Math.min(1, Vp / gp);
+       return {
+         width: Math.max(1, Math.round(op * Zp)),
+         height: Math.max(1, Math.round(gp * Zp))
+       }
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L313-L317` → after: `L204-L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L204-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/274.js#L204-L205) · [Before (L313-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/274.js#L313-L317)

```diff
-       let {
-         value: wT,
-         target: NT,
-         compact: dT = !1
-       } = TT;
+       const op = Ap(pp);
+       if (null === op) return null;
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L319-L323` → after: `L207-L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L207-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/274.js#L207-L215) · [Before (L319-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/274.js#L319-L323)

```diff
-         t: YT,
-         selectedLanguage: GT
-       } = (0, rT.G)(), oT = YT("achievements:progress", {
-         value: wT.toLocaleString(GT.code),
-         target: NT.toLocaleString(GT.code)
+         canvas: gp,
+         x: Zp,
+         width: Tp,
+         y: Op,
+         height: Dp
+       } = pp, ap = document.createElement("canvas");
+       ap.width = op.width, ap.height = op.height;
+       const Bp = ap.getContext("2d", {
+         willReadFrequently: !0
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L325-L346` → after: `L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/274.js#L217) · [Before (L325-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/274.js#L325-L346)

```diff
-       return (0, xT.jsxs)("div", {
-         className: yT()("AchievementProgress", {
-           Compact: dT
-         }),
-         children: [(0, xT.jsx)("div", {
-           className: "AchievementProgressBar",
-           role: "progressbar",
-           "aria-valuemin": 0,
-           "aria-valuemax": NT,
-           "aria-valuenow": wT,
-           "aria-valuetext": oT,
-           children: (0, xT.jsx)("div", {
-             className: "AchievementProgressBarFill",
-             style: {
-               width: `${Math.min(100,100*wT/NT)}%`
-             }
- ... (6 more removed lines; see GitHub link above)
+       return Bp ? (Bp.drawImage(gp, Zp, Op, Tp, Dp, 0, 0, ap.width, ap.height), (0, zp.b)(Bp.getImageData(0, 0, ap.width, ap.height).data) ? ap.toDataURL("image/webp", .85) : null) : null
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L349-L359` → after: `L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/274.js#L220) · [Before (L349-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/274.js#L349-L359)

```diff
-   53342: (TT, wT, NT) => {
-     NT.r(wT), NT.d(wT, {
-       default: () => zT
-     });
-     var dT = NT(78),
-       yT = NT(425),
-       rT = NT(26),
-       xT = NT(42247),
-       YT = NT(2051),
-       GT = NT(42255);
- 
+   40619: (pp, op, gp) => {
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L361-L370` → after: `L222-L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L222-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/274.js#L222-L224) · [Before (L361-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/274.js#L361-L370)

```diff
-       switch (TT.kind) {
-         case "unlock":
-           return [TT.event.key];
-         case "moreUnlocks":
-           return TT.events.map((TT => TT.key));
-         case "backfill":
-           return TT.backfill.keys;
-         case "claimed":
-           return TT.claimed.keys
-       }
+       for (let op = 3; op < pp.length; op += 4)
+         if (0 !== pp[op]) return !0;
+       return !1
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L372-L424` → after: `L226-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L226-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/274.js#L226-L250) · [Before (L372-L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/274.js#L372-L424)

```diff
- 
-     function VT(TT, wT) {
-       return "moreUnlocks" === TT.kind && "moreUnlocks" === wT.kind ? {
-         kind: "moreUnlocks",
-         events: [...TT.events, ...wT.events]
-       } : "claimed" === TT.kind && "claimed" === wT.kind ? {
-         kind: "claimed",
-         claimed: (0, GT.e)(TT.claimed, wT.claimed)
-       } : null
-     }
-     var hT = NT(2066),
-       mT = (NT(40036), NT(1318)),
-       WT = NT.n(mT),
-       BT = NT(147),
-       FT = NT(4253),
-       RT = NT(40043),
- ... (37 more removed lines; see GitHub link above)
+     gp.d(op, {
+       b: () => Zp
+     })
+   },
+   38399: (pp, op, gp) => {
+     gp.d(op, {
+       c: () => zp
+     });
+     const Zp = {
+         yaw: .61 * Math.PI,
+         pitch: Math.PI / 2.05,
+         radius: 30,
+         target: [0, 0, 0]
+       },
+       Tp = {
+         ...Zp,
+ ... (9 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L427-L445` → after: `L253-L260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L253-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/274.js#L253-L260) · [Before (L427-L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/274.js#L427-L445)

```diff
-       const rT = (0, FT.l)(TT),
-         xT = RT.f.getDefinition(TT);
-       return rT && xT ? {
-         key: TT,
-         scope: rT.scope,
-         id: rT.name,
-         title: xT.title,
-         description: xT.description,
-         difficulty: (0, ST.I)(xT),
-         claimXp: (0, ST.Y)(xT),
-         reward: RT.f.getReward(TT),
-         creatorGameName: null,
-         companion: dT
-       } : (console.warn(`No achievement ${TT} to announce`), null)
-     }
- 
- ... (3 more removed lines; see GitHub link above)
+   },
+   38390: (pp, op, gp) => {
+     gp.d(op, {
+       d: () => zp,
+       f: () => Bp
+     });
+     var Zp = gp(2073),
+       Tp = gp(38399);
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L448-L513` → after: `L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/274.js#L263) · [Before (L448-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/274.js#L448-L513)

```diff
-       return TT.filter((TT => null !== TT && "" !== TT)).join(" \xb7 ")
-     }
- 
-     function cT(TT, wT, NT, dT, yT, rT) {
-       const xT = dT.length.toLocaleString(wT);
-       if ("claimed" === NT.kind) {
-         const yT = iT((0, lT.H)(TT, wT, NT.claimed.xp, NT.claimed.rewards)),
-           rT = "" === yT ? null : yT;
-         return 1 === dT.length ? {
-           name: dT[0].title,
-           happened: TT("achievements:toastClaimedOne"),
-           gains: rT,
-           description: null
-         } : {
-           name: TT("achievements:toastClaimedMany", {
-             count: xT
- ... (50 more removed lines; see GitHub link above)
+       var op;
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L515-L520` → after: `L265-L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L265-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/274.js#L265-L266) · [Before (L515-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/274.js#L515-L520)

```diff
-         name: TT("achievements:toastMoreUnlocked", {
-           count: xT
-         }),
-         happened: null,
-         gains: oT,
-         description: null
+         ...Tp.c.store,
+         yaw: Tp.c.store.yaw + (null !== (op = Zp.d[pp].previewYaw) && void 0 !== op ? op : 0)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L525` → after: `L271-L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L271-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/274.js#L271-L273) · [Before (L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/274.js#L525)

```diff
-       return "claimed" !== TT.kind && oT(TT).some((TT => wT.claimable.includes(TT)))
+       pp instanceof Promise ? pp.then(op).catch((pp => {
+         console.error("Couldn't open the preview", pp)
+       })) : op(pp)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L527-L538` → after: `L275-L295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L275-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/274.js#L275-L295) · [Before (L527-L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/274.js#L527-L538)

```diff
- 
-     function jT(TT) {
-       const wT = function(TT, wT) {
-         const NT = oT(TT).flatMap((TT => {
-           var NT;
-           return wT.claimable.includes(TT) && null !== (NT = LT(TT, wT)) && void 0 !== NT ? NT : []
-         }));
-         return NT.length > 0 ? ET(NT).key : null
-       }(TT, xT.achievementClientState.getSnapshot());
-       null !== wT && (0, fT.i)(wT), rT.b.set({
-         openEverythingMenuName: yT.q
-       })
+     class Dp {
+       constructor(pp) {
+         this.opened = null, this.view = null, this.size = null, this.closed = !1, Op(pp, (pp => {
+           this.closed ? pp.close() : (this.opened = pp, null !== this.size && pp.resize(this.size.width, this.size.height), null !== this.view && pp.show(this.view))
+         }))
+       }
+       show(pp) {
+         var op;
+         this.view = pp, null === (op = this.opened) || void 0 === op || op.show(pp)
+       }
+       resize(pp, op) {
+         var gp;
+         this.size = {
+           width: pp,
+           height: op
+         }, null === (gp = this.opened) || void 0 === gp || gp.resize(pp, op)
+ ... (5 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L540-L610` → after: `L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/274.js#L297) · [Before (L540-L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/274.js#L540-L610)

```diff
-     var PT = NT(4242);
-     (0, hT.i)({
-       View: function(TT) {
-         let {
-           toastKey: wT,
-           card: NT,
-           showKeys: yT,
-           hide: rT
-         } = TT;
-         const {
-           t: xT,
-           selectedLanguage: GT
-         } = (0, AT.G)(), VT = (0, uT.f)(), hT = KT(NT, VT);
-         (0, dT.useEffect)((() => {
-           yT && hT && YT.f.noteActionShown(wT, MT.K)
-         }), [wT, NT, yT, hT]);
- ... (55 more removed lines; see GitHub link above)
+     class ap {
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L612` → after: `L299-L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L299-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/274.js#L299-L306) · [Before (L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/274.js#L612)

```diff
-         this.options = TT, this.pending = [], this.flushTimeout = null, this.waiting = [], this.isHeld = !1, this.isFeedScheduled = !1
+         this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.closed = !1, this.ready = Promise.resolve(pp).then((pp => pp.ready)), Op(pp, (pp => {
+           if (this.closed) pp.close();
+           else {
+             this.opened = pp, null !== this.size && pp.resize(...this.size);
+             for (const [op, gp] of this.cosmetics) pp.setCosmetic(op, gp);
+             null !== this.armour && pp.setArmour(this.armour), this.still && pp.setStill(!0), this.parked && pp.setParked(!0)
+           }
+         }))
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L614-L629` → after: `L308-L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L308-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/274.js#L308-L309) · [Before (L614-L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/274.js#L614-L629)

```diff
-       attach(TT) {
-         const wT = [TT.onUnlock((TT => {
-           this.push(TT)
-         })), TT.onBackfill((TT => {
-           this.pushBackfill(TT)
-         })), TT.onClaimed((TT => {
-           this.pushClaimed(TT)
-         })), TT.subscribe((() => {
-           !0 === TT.getSnapshot().hidden && this.clear()
-         })), YT.f.addListener((() => {
-           this.scheduleFeed()
-         }))];
-         return () => {
-           for (const TT of wT) TT();
-           this.clear()
-         }
+       get dev() {
+         return this.opened.dev
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L631-L632` → after: `L311-L313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L311-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/274.js#L311-L313) · [Before (L631-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/274.js#L631-L632)

```diff
-       setHeld(TT) {
-         this.isHeld = TT, this.feed()
+       isReady() {
+         var pp, op;
+         return null !== (pp = null === (op = this.opened) || void 0 === op ? void 0 : op.isReady()) && void 0 !== pp && pp
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L634-L635` → after: `L315-L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L315-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/274.js#L315-L317) · [Before (L634-L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/274.js#L634-L635)

```diff
-       achievementsMenuOpened() {
-         this.pending = [], this.waiting = this.waiting.filter((TT => "claimed" === TT.kind)), YT.f.hideAchievements((TT => "claimed" !== TT.kind))
+       setCosmetic(pp, op) {
+         var gp;
+         this.cosmetics.set(pp, op), null === (gp = this.opened) || void 0 === gp || gp.setCosmetic(pp, op)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L637-L640` → after: `L319-L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L319-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/274.js#L319-L321) · [Before (L637-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/274.js#L637-L640)

```diff
-       push(TT) {
-         this.pending.push(TT), this.flushTimeout ??= setTimeout((() => {
-           this.flushTimeout = null, this.flush()
-         }), 250)
+       setNametag(pp) {
+         var op;
+         null === (op = this.opened) || void 0 === op || op.setNametag(pp)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L642-L646` → after: `L323-L325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L323-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/274.js#L323-L325) · [Before (L642-L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/274.js#L642-L646)

```diff
-       pushBackfill(TT) {
-         !this.options.isAchievementsMenuOpen() && TT.keys.some(this.options.isAnnounceable) && this.enqueue({
-           kind: "backfill",
-           backfill: TT
-         })
+       playEmote(pp) {
+         var op;
+         null === (op = this.opened) || void 0 === op || op.playEmote(pp)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L648-L652` → after: `L327-L333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L327-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/274.js#L327-L333) · [Before (L648-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/274.js#L648-L652)

```diff
-       pushClaimed(TT) {
-         TT.keys.some(this.options.isAnnounceable) && this.enqueue({
-           kind: "claimed",
-           claimed: TT
-         })
+       setArmour(pp) {
+         var op;
+         this.armour = pp, null === (op = this.opened) || void 0 === op || op.setArmour(pp)
+       }
+       setParked(pp) {
+         var op;
+         this.parked = pp, null === (op = this.opened) || void 0 === op || op.setParked(pp)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L654-L655` → after: `L335-L337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L335-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/274.js#L335-L337) · [Before (L654-L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/274.js#L654-L655)

```diff
-       clear() {
-         null !== this.flushTimeout && (clearTimeout(this.flushTimeout), this.flushTimeout = null), this.pending = [], this.waiting = [], YT.f.hideAchievements((() => !0))
+       setStill(pp) {
+         var op;
+         this.still = pp, null === (op = this.opened) || void 0 === op || op.setStill(pp)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L657-L673` → after: `L339-L341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L339-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/274.js#L339-L341) · [Before (L657-L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/274.js#L657-L673)

```diff
-       flush() {
-         const TT = this.pending.filter((TT => {
-           var wT, NT, dT;
-           return this.options.isAnnounceable(TT.key) && (null === (wT = null === (NT = (dT = this.options).announcesUnlock) || void 0 === NT ? void 0 : NT.call(dT, TT.key)) || void 0 === wT || wT)
-         }));
-         if (this.pending = [], !this.options.isAchievementsMenuOpen())
-           for (const wT of TT) {
-             const TT = this.getCards(),
-               NT = TT.filter((TT => "unlock" === TT.kind)).length < 3 && !TT.some((TT => "moreUnlocks" === TT.kind));
-             this.enqueue(NT ? {
-               kind: "unlock",
-               event: wT
-             } : {
-               kind: "moreUnlocks",
-               events: [wT]
-             })
- ... (1 more removed lines; see GitHub link above)
+       setOrbit(pp) {
+         var op;
+         null === (op = this.opened) || void 0 === op || op.setOrbit(pp)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L675-L676` → after: `L343-L345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L343-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/274.js#L343-L345) · [Before (L675-L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/274.js#L675-L676)

```diff
-       getCards() {
-         return [...this.getShownCards(), ...this.waiting]
+       resetCamera() {
+         var pp;
+         null === (pp = this.opened) || void 0 === pp || pp.resetCamera()
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L678-L679` → after: `L347-L349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L347-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/274.js#L347-L349) · [Before (L678-L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/274.js#L678-L679)

```diff
-       getShownCards() {
-         return YT.f.getToasts().flatMap((TT => "achievement" === TT.kind ? [TT.card] : []))
+       setZoom(pp) {
+         var op;
+         null === (op = this.opened) || void 0 === op || op.setZoom(pp)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L681-L684` → after: `L351-L377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L351-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/274.js#L351-L377) · [Before (L681-L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/274.js#L681-L684)

```diff
-       enqueue(TT) {
-         for (const [wT, NT] of this.waiting.entries()) {
-           const dT = VT(NT, TT);
-           if (dT) return void(this.waiting[wT] = dT)
+       async untilDrawn(pp) {
+         var op;
+         await this.ready, await (null === (op = this.opened) || void 0 === op ? void 0 : op.untilDrawn(pp))
+       }
+       resize() {
+         for (var pp, op = arguments.length, gp = new Array(op), Zp = 0; Zp < op; Zp++) gp[Zp] = arguments[Zp];
+         this.size = gp, null === (pp = this.opened) || void 0 === pp || pp.resize(...gp)
+       }
+       close() {
+         var pp;
+         this.closed = !0, null === (pp = this.opened) || void 0 === pp || pp.close(), this.opened = null
+       }
+     }
+     const Bp = new class {
+       constructor() {
+         this.host = null, this.makeDefault = null
+ ... (11 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L686` → after: `L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/274.js#L379) · [Before (L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/274.js#L686)

```diff
-         this.waiting.push(TT), this.feed()
+         return this.host
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L688-L691` → after: `L381-L382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L381-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/274.js#L381-L382) · [Before (L688-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/274.js#L688-L691)

```diff
-       scheduleFeed() {
-         this.isFeedScheduled || (this.isFeedScheduled = !0, queueMicrotask((() => {
-           this.isFeedScheduled = !1, this.feed()
-         })))
+       openMob(pp) {
+         return new Dp(this.current().openMob(pp))
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L693-L701` → after: `L384-L397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L384-L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/274.js#L384-L397) · [Before (L693-L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/274.js#L693-L701)

```diff
-       feed() {
-         if (!this.isHeld && (this.waiting = this.waiting.filter((TT => !YT.f.joinAchievement((wT => VT(wT, TT))))), !this.options.isAchievementsMenuOpen()))
-           for (; this.waiting.length > 0 && YT.f.hasRoomForAchievement() && this.getShownCards().length < this.options.getShownLimit();) {
-             const [TT, ...wT] = this.waiting;
-             this.waiting = wT, YT.f.showAchievement("moreUnlocks" === TT.kind && 1 === TT.events.length ? {
-               kind: "unlock",
-               event: TT.events[0]
-             } : TT)
-           }
+       openPet(pp) {
+         return new Dp(this.current().openPet(pp))
+       }
+       openMobLineup(pp) {
+         return new Dp(this.current().openMobLineup(pp))
+       }
+       client() {
+         return this.current().client
+       }
+       sharesCharacter() {
+         return !0 === this.current().sharesCharacter
+       }
+       openCharacter(pp, op) {
+         return new ap(this.current().openCharacter(pp, op))
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L722` → after: `L401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/274.js#L401) · [Before (L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/274.js#L722)

```diff
-   42285: (TT, wT, NT) => {
+   38382: (pp, op, gp) => {
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L724` → after: `L403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/274.js#L403) · [Before (L724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/274.js#L724)

```diff
-       b: () => hT,
+       c: () => Zp.d,
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L726` → after: `L405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/274.js#L405) · [Before (L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/274.js#L726)

```diff
-       h: () => WT
+       j: () => Zp.f
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L728-L756` → after: `L407-L408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L407-L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/274.js#L407-L408) · [Before (L728-L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/274.js#L728-L756)

```diff
-     var dT = NT(78),
-       yT = NT(42247);
- 
-     function rT(TT) {
-       let {
-         achRarities: wT
-       } = TT;
-       return new Map(Object.entries(wT).map((TT => {
-         let [wT, {
-           achPercent: NT,
-           achTier: dT
-         }] = TT;
-         return [wT, {
-           percent: NT,
-           tier: dT
-         }]
- ... (13 more removed lines; see GitHub link above)
+     var Zp = gp(38390);
+     class Tp {
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L758-L759` → after: `L410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/274.js#L410) · [Before (L758-L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/274.js#L758-L759)

```diff
-         let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
-         this.fetchRarities = TT, this.now = wT, this.rarities = new Map, this.listeners = new Set, this.fetchedAtMs = null, this.fetching = !1, this.mocked = !1
+         this.load = pp, this.loaded = null, this.loading = null
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L761-L762` → after: `L412-L415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L412-L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/274.js#L412-L415) · [Before (L761-L762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/274.js#L761-L762)

```diff
-       get() {
-         return this.rarities
+       run(pp) {
+         return null !== this.loaded ? pp(this.loaded) : (this.loading ??= this.load().then((pp => (this.loaded = pp, pp)), (pp => {
+           throw this.loading = null, pp
+         })), this.loading.then(pp))
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L764-L767` → after: `L417-L420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L417-L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/274.js#L417-L420) · [Before (L764-L767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/274.js#L764-L767)

```diff
-       subscribe(TT) {
-         return this.listeners.add(TT), () => {
-           this.listeners.delete(TT)
-         }
+     }
+     class zp {
+       constructor() {
+         this.client = "js", this.sharesCharacter = !0, this.mobScene = new Tp((() => Promise.all([gp.e(132), gp.e(97), gp.e(98), gp.e(101), gp.e(100), gp.e(102), gp.e(99), gp.e(344), gp.e(320), gp.e(319), gp.e(104), gp.e(241), gp.e(130), gp.e(308), gp.e(247), gp.e(155), gp.e(208) … [truncated]
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L769-L777` → after: `L422-L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L422-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/274.js#L422-L423) · [Before (L769-L777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/274.js#L769-L777)

```diff
-       load() {
-         const TT = this.now();
-         this.mocked || this.fetching || null !== this.fetchedAtMs && TT - this.fetchedAtMs < 6e5 || (this.fetching = !0, this.fetchedAtMs = TT, this.fetchRarities().then((TT => {
-           this.mocked || this.set(rT(TT))
-         }), (TT => {
-           console.error("Failed to load achievement rarities", TT)
-         })).finally((() => {
-           this.fetching = !1
-         })))
+       openMob(pp) {
+         return this.mobScene.run((op => op.openMobPreview(pp)))
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L779-L780` → after: `L425-L426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L425-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/274.js#L425-L426) · [Before (L779-L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/274.js#L779-L780)

```diff
-       setMock(TT) {
-         this.mocked = !0, this.set(rT(TT))
+       openPet(pp) {
+         return this.mobScene.run((op => op.openPetPreview(pp)))
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L782-L784` → after: `L428-L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L428-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/274.js#L428-L432) · [Before (L782-L784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/274.js#L782-L784)

```diff
-       set(TT) {
-         this.rarities = TT;
-         for (const wT of this.listeners) wT()
+       openMobLineup(pp) {
+         return this.mobScene.run((op => op.openMobLineupPreview(pp)))
+       }
+       openCharacter(pp, op) {
+         return this.characterScene.run((gp => gp.openCharacterPreview(pp, op)))
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L796-L804` → after: `L436-L437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L436-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/274.js#L436-L437) · [Before (L796-L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/274.js#L796-L804)

```diff
-     function WT() {
-       const TT = (0, dT.useContext)(mT),
-         {
-           gameState: wT
-         } = (0, GT.i)(["gameState"]),
-         {
-           hasRecord: NT
-         } = oT();
-       return null !== TT && void 0 !== TT ? TT : "inGame" === wT && NT
+     function Op(pp) {
+       return Zp.f.openMobLineup(pp)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L807` → after: `L441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/274.js#L441) · [Before (L807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/274.js#L807)

```diff
-   40056: (TT, wT, NT) => {
+   40600: (pp, op, gp) => {
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L820` → after: `L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/274.js#L447) · [Before (L820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/274.js#L820)

```diff
-       o: () => kT,
+       n: () => jp,
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L823-L825` → after: `L450-L451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L450-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/274.js#L450-L451) · [Before (L823-L825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/274.js#L823-L825)

```diff
-       u: () => xT,
-       y: () => RT,
-       z: () => fT
+       t: () => rp,
+       v: () => Cp
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L827-L829` → after: `L453-L461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L453-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/274.js#L453-L461) · [Before (L827-L829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/274.js#L827-L829)

```diff
-     var dT = NT(4260),
-       yT = NT(4253),
-       rT = NT(4835);
+     var Zp = gp(6827);
+     const Tp = 30,
+       zp = 4;
+     let Op = 0,
+       Dp = [],
+       ap = !1,
+       Bp = !1,
+       Ip = Number.NEGATIVE_INFINITY,
+       lp = [];
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L831-L870` → after: `L463-L468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L463-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/274.js#L463-L468) · [Before (L831-L870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/274.js#L831-L870)

```diff
-     function xT(TT, wT) {
-       return TT(`achievements:set_${wT}`)
-     }
-     const YT = {
-       anyLobby: "achievements:countsInAnyLobby",
-       publicLobbies: "achievements:countsInPublicLobbies",
-       publicGames: "achievements:countsInPublicGames",
-       publicNonCreativeGames: "achievements:countsInPublicNonCreativeGames",
-       publicGameVisits: "achievements:countsInPublicGameVisits",
-       publicGamesPlayed: "achievements:countsInPublicGamesPlayed",
-       everywhere: "achievements:countsEverywhere"
-     };
- 
-     function GT(TT, wT, NT) {
-       let yT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
-       const rT = TT(YT[wT], {
- ... (24 more removed lines; see GitHub link above)
+     function bp() {
+       0 === Op && (ap = !1, Bp = !1), Op++;
+       let pp = !1;
+       return () => {
+         pp || (pp = !0, Op--)
+       }
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L873-L879` → after: `L471-L480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L471-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/274.js#L471-L480) · [Before (L873-L879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/274.js#L873-L879)

```diff
-     function VT(TT, wT, NT) {
-       const dT = NT.amount.toLocaleString(wT);
-       return 1 === NT.amount ? TT(`achievements:reward_${NT.currency}_one`, {
-         count: dT
-       }) : TT(`achievements:reward_${NT.currency}_many`, {
-         count: dT
-       })
+     function jp() {
+       let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Tp;
+       Op + Dp.length === 0 && (ap = !1);
+       const op = {
+         fps: pp
+       };
+       return Dp.push(op), () => {
+         const pp = Dp.indexOf(op);
+         pp >= 0 && Dp.splice(pp, 1)
+       }
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L882-L886` → after: `L483-L484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L483-L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/274.js#L483-L484) · [Before (L882-L886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/274.js#L882-L886)

```diff
-     function hT(TT, wT, NT) {
-       let dT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Date.now();
-       return NT <= 0 || null === (0, rT.e)(dT) ? null : TT("achievements:seasonPassXp", {
-         xp: NT.toLocaleString(wT)
-       })
+     function qp(pp) {
+       pp && (Bp = !0)
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L889-L892` → after: `L487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/274.js#L487) · [Before (L889-L892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/274.js#L889-L892)

```diff
-     function mT(TT, wT, NT, dT) {
-       const yT = hT(TT, wT, NT),
-         rT = null === yT ? [] : [yT];
-       for (const xT of dT) rT.push(VT(TT, wT, xT));
+     function Cp() {
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L896-L966` → after: `L491-L492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L491-L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/274.js#L491-L492) · [Before (L896-L966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/274.js#L896-L966)

```diff
-     function WT(TT, wT, NT, dT, yT) {
-       const rT = mT(TT, wT, NT, dT);
-       if (0 === rT.length) return null;
-       const YT = 1 === rT.length ? rT[0] : TT("achievements:claimAnd", {
-         first: rT.slice(0, -1).join(", "),
-         last: rT.at(-1)
-       });
-       return null === yT ? YT : TT("achievements:toastClaimIn", {
-         what: YT,
-         game: xT(TT, yT)
-       })
-     }
- 
-     function BT(TT, wT) {
-       return TT(`achievements:difficulty_${wT}`)
-     }
- ... (55 more removed lines; see GitHub link above)
+     function ip(pp) {
+       ap = pp
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L969-L972` → after: `L495-L496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L495-L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/274.js#L495-L496) · [Before (L969-L972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/274.js#L969-L972)

```diff
-     function kT(TT, wT, NT) {
-       return TT("achievements:endsIn", {
-         time: fT(TT, wT, NT)
-       })
+     function Up() {
+       return Op > 0
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L975-L980` → after: `L499-L500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L499-L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/274.js#L499-L500) · [Before (L975-L980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/274.js#L975-L980)

```diff
-     function XT(TT, wT, NT) {
-       return TT("achievements:levelProgress", {
-         value: NT.xpIntoLevel.toLocaleString(wT),
-         target: NT.xpForNextLevel.toLocaleString(wT),
-         next: (NT.level + 1).toLocaleString(wT)
-       })
+     function rp(pp) {
+       return (0, Zp.e)(pp), !(Op + Dp.length > 0 && (ap || pp - Ip < 1e3 / Math.min(Op > 0 ? Tp : 1 / 0, ...Dp.map((pp => pp.fps))) - zp)) && (Ip = pp, !0)
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L997-L999` → after: `L504-L505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L504-L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/274.js#L504-L505) · [Before (L997-L999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/274.js#L997-L999)

```diff
-       yT = {
-         key: TT,
-         atMs: performance.now()
+       return lp.push(pp), () => {
+         lp = lp.filter((op => op !== pp))
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L1004-L1008` → after: `L510-L517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L510-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/274.js#L510-L517) · [Before (L1004-L1008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/274.js#L1004-L1008)

```diff
-       return yT && performance.now() - yT.atMs < dT ? yT.key : null
-     }
- 
-     function YT() {
-       yT = null
+       if (0 === lp.length) return;
+       const pp = lp;
+       lp = [];
+       for (const gp of pp) try {
+         gp()
+       } catch (op) {
+         console.warn("[bloxd-previews] an after-draw callback threw", op)
+       }
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L1011` → after: `L520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/274.js#L520) · [Before (L1011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/274.js#L1011)

```diff
-   42356: (TT, wT, NT) => {
+   40621: (pp, op, gp) => {
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L1013-L1014` → after: `L522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/274.js#L522) · [Before (L1013-L1014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/274.js#L1013-L1014)

```diff
-       d: () => xT,
-       h: () => rT
+       d: () => Tp
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L1016-L1022` → after: `L524-L536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L524-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/274.js#L524-L536) · [Before (L1016-L1022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/274.js#L1016-L1022)

```diff
-     var dT = NT(4253);
- 
-     function yT(TT, wT) {
-       let NT = 0;
-       for (const rT in TT.unlocks) {
-         var yT;
-         (null === (yT = (0, dT.l)(rT)) || void 0 === yT ? void 0 : yT.scope) === wT && NT++
+     const Zp = {
+       wait: function(pp) {
+         return new Promise((op => {
+           setTimeout(op, pp)
+         }))
+       },
+       stallMs: 2e4
+     };
+     class Tp {
+       constructor(pp) {
+         let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
+           gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Zp;
+         this.url = pp, this.options = op, this.timing = gp, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = pp
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L1024-L1049` → after: `L538-L592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L538-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/274.js#L538-L592) · [Before (L1024-L1049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/274.js#L1024-L1049)

```diff
-       return NT
-     }
- 
-     function rT(TT) {
-       const {
-         creatorSet: wT
-       } = TT, NT = [];
-       if (wT) {
-         const {
-           scope: rT,
-           name: xT
-         } = wT.game, YT = wT.achievements.map((wT => {
-           const NT = (0, dT.f)(rT, wT.id),
-             yT = Object.hasOwn(TT.unlocks, NT) ? TT.unlocks[NT] : null,
-             xT = Object.hasOwn(TT.counters, NT) ? TT.counters[NT] : 0;
-           return {
- ... (10 more removed lines; see GitHub link above)
+       ready() {
+         if (null === this.fetched) {
+           const pp = new AbortController;
+           this.fetchAbort = pp, this.fetched = this.fetchWithRetries(pp.signal).then((op => (this.fetchAbort === pp && (this.fetchAbort = null), op)))
+         }
+         return this.fetched
+       }
+       cancel() {
+         null !== this.fetchAbort && (this.fetchAbort.abort(), this.fetchAbort = null, this.fetched = null)
+       }
+       forgetFailedFetch() {
+         this.fetched = null
+       }
+       get href() {
+         return this.url.href
+       }
+ ... (39 more added lines; see GitHub link above)
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L1051-L1059` → after: `L594-L598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L594-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/274.js#L594-L598) · [Before (L1051-L1059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/274.js#L1051-L1059)

```diff
-         }));
-         NT.push({
-           scope: rT,
-           name: xT,
-           current: !0,
-           unlocked: yT(TT, rT),
-           total: YT.length,
-           achievements: [...YT.filter((TT => null !== TT.unlockedAt)), ...YT.filter((TT => null === TT.unlockedAt))]
-         })
+         } catch {
+           return !1
+         } finally {
+           clearTimeout(Zp), op.removeEventListener("abort", zp)
+         }
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L1081-L1088` → after: `L601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/274.js#L601) · [Before (L1081-L1088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/274.js#L1081-L1088)

```diff
-   },
-   37467: (TT, wT, NT) => {
-     NT.d(wT, {
-       d: () => dT
-     });
-     const dT = 10
-   },
-   42354: () => {}
+   }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/275.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/275.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896)

#### 1. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/275.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/275.js#L2)

```diff
- export const ids = [272, 275];
+ export const ids = [275];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L4` → after: `L4-L315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L4-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/275.js#L4-L315) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/275.js#L4)

```diff
-   53017: (TT, wT, NT) => {
+   41209: (pp, op, gp) => {
+     gp.d(op, {
+       e: () => zp
+     });
+     var Zp = gp(64),
+       Tp = gp(5545);
+ 
+     function zp(pp, op, gp) {
+       const zp = (0, Zp.useRef)(null),
+         {
+           width: Op,
+           height: Dp
+         } = (0, Tp.c)(pp);
+       (0, Zp.useEffect)((() => {
+         const gp = op(pp.current);
+         return zp.current = gp, () => {
+ ... (296 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L6-L11` → after: `L317-L320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L317-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/275.js#L317-L320) · [Before (L6-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/275.js#L6-L11)

```diff
-       GameAchievementsPanel: () => LT,
-       default: () => eT
-     });
-     NT(40036);
-     var dT = NT(78),
-       yT = NT(1318),
+       FrontlineMvpLineup: () => Ip
+     });
+     var Zp = gp(64),
+       Tp = gp(1396),
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L13-L31` → after: `L322-L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L322-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/275.js#L322-L326) · [Before (L13-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/275.js#L13-L31)

```diff
-       xT = NT(1290),
-       YT = NT(40043),
-       GT = NT(42268),
-       oT = NT(1414),
-       VT = NT(42263),
-       hT = NT(1501),
-       mT = NT(1828),
-       WT = NT(1763),
-       BT = NT(42285),
-       FT = NT(42333),
-       RT = (NT(42354), NT(4260)),
-       ST = NT(40041),
-       AT = NT(42315),
-       DT = NT(42323),
-       MT = NT(42341),
-       uT = NT(40056),
- ... (3 more removed lines; see GitHub link above)
+       Op = gp(38382),
+       Dp = gp(41184),
+       ap = gp(41209),
+       Bp = gp(1620);
+     const Ip = (0, Zp.memo)((function(pp) {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L33` → after: `L328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/275.js#L328) · [Before (L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/275.js#L33)

```diff
-         view: wT,
+         players: op,
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L36-L42` → after: `L331-L368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L331-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/275.js#L331-L368) · [Before (L36-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/275.js#L36-L42)

```diff
-       const {
-         t: dT
-       } = (0, oT.G)(), yT = (0, uT.q)(dT, wT);
-       return null !== yT && (0, fT.jsx)("span", {
-         className: rT()("AchievementProgressNote", NT),
-         title: dT("achievements:progressLimitDetail"),
-         children: yT
+       const Tp = (0, Zp.useRef)(null),
+         Ip = (0, Zp.useMemo)((() => op.map((pp => {
+           let {
+             cosmetics: op,
+             size: gp,
+             heldGun: Zp
+           } = pp;
+           return {
+             cosmetics: op,
+             size: gp,
+             Fy: Zp.name,
+             animation: Zp.aimed ? Dp.c : Dp.e
+           }
+         }))), [op]),
+         lp = function(pp) {
+           const [op, gp] = (0, Zp.useState)([]);
+ ... (22 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L44-L266` → after: `L370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/275.js#L370) · [Before (L44-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/275.js#L44-L266)

```diff
-     }
-     var XT = NT(42303);
- 
-     function UT(TT) {
-       let {
-         view: wT,
-         context: NT
-       } = TT;
-       const {
-         t: dT,
-         selectedLanguage: yT
-       } = (0, oT.G)(), xT = null === wT.unlockedAt, YT = (0, uT.i)(dT, wT), GT = xT || wT.toClaim ? (0, uT.N)(dT, yT.code, wT.xp) : null, VT = NT.rarities.get(wT.key), mT = (0, DT.l)(dT, yT.code, wT, Date.now()), BT = null === NT.claims && wT.scope !== RT.cb ? dT("achievements:cl … [truncated]
-         game: (0, uT.u)(dT, wT.scope)
-       }) : dT("achievements:toClaimTag");
-       return (0, fT.jsxs)(hT.d, {
-         level: 2,
- ... (207 more removed lines; see GitHub link above)
+     }))
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/276.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/276.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651)

#### 1. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L4` → after: `L4-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L4-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/276.js#L4-L146) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/276.js#L4)

```diff
-   37487: (TT, wT, NT) => {
+   67839: (pp, op, gp) => {
+     gp.r(op), gp.d(op, {
+       MobPreview: () => lp
+     });
+     var Zp = gp(64),
+       Tp = gp(1396),
+       zp = gp.n(Tp),
+       Op = gp(41209),
+       Dp = gp(38382),
+       ap = gp(41184),
+       Bp = gp(1620);
+ 
+     function Ip(pp) {
+       return Dp.j.openMob(pp)
+     }
+     const lp = (0, Zp.memo)((function(pp) {
+ ... (127 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L10-L323` → after: `L151-L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L151-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/276.js#L151-L152) · [Before (L10-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/276.js#L10-L323)

```diff
-     var dT = NT(1318),
-       yT = NT.n(dT),
-       rT = NT(1947),
-       xT = NT(695),
-       YT = NT(3995),
-       GT = NT(1414),
-       oT = NT(2581),
-       VT = NT(1828),
-       hT = NT(2646),
-       mT = NT(3040),
-       WT = NT(3146),
-       BT = NT(4428),
-       FT = NT(3799),
-       RT = NT(4603),
-       ST = NT(4961),
-       AT = NT(1513);
- ... (298 more removed lines; see GitHub link above)
+     var Zp = gp(2073),
+       Tp = gp(38399);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L327-L528` → after: `L156-L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L156-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/276.js#L156-L255) · [Before (L327-L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/276.js#L327-L528)

```diff
-       let {
-         reward: NT,
-         rewardKey: yT,
-         confirmedSkipPrice: YT
-       } = TT;
-       const {
-         t: GT,
-         selectedLanguage: VT
-       } = (0, oT.G)(), {
-         userContext: ST
-       } = (0, MT.b)(), AT = (0, WT.d)("listen"), uT = "loaded" === AT.status ? AT.view : null, XT = (0, hT.C)(NT), UT = (0, dT.useMemo)((() => null === XT ? (0, hT.u)(NT) : null), [NT, XT]), {
-         tier: lT,
-         track: bT
-       } = yT, gT = null !== uT && lT === uT.config.tierCount, eT = null !== (wT = null === uT || void 0 === uT ? void 0 : uT.tileState(yT)) && void 0 !== wT ? wT : null, LT = (0, BT.f)((0, hT.o)(NT)), ET = (0, sT.v)(), iT = "superGemBonus" === NT.kind && "claimed" === eT ? NT.bun … [truncated]
-         bonuses: cT,
-         loading: jT
- ... (186 more removed lines; see GitHub link above)
+       return {
+         ...Tp.c.store,
+         yaw: Tp.c.store.yaw + (null !== (op = Zp.d[pp].previewYaw) && void 0 !== op ? op : 0)
+       }
+     }
+ 
+     function Op(pp, op) {
+       pp instanceof Promise ? pp.then(op).catch((pp => {
+         console.error("Couldn't open the preview", pp)
+       })) : op(pp)
+     }
+     class Dp {
+       constructor(pp) {
+         this.opened = null, this.view = null, this.size = null, this.closed = !1, Op(pp, (pp => {
+           this.closed ? pp.close() : (this.opened = pp, null !== this.size && pp.resize(this.size.width, this.size.height), null !== this.view && pp.show(this.view))
+         }))
+ ... (84 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L531-L572` → after: `L258-L332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L258-L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/276.js#L258-L332) · [Before (L531-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/276.js#L531-L572)

```diff
-         this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1
-       }
-       save(TT, wT) {
-         TT !== this.userContext && this.sendHeld(), this.userContext = TT;
-         for (const [dT, yT] of wT) this.pending.set(dT, yT);
-         if (null !== this.timer) return;
-         const NT = this.lastSentAt + 1100 - Date.now();
-         NT <= 0 ? this.send(TT) : (this.timer = setTimeout((() => {
-           this.sendHeld()
-         }), NT), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
-           "hidden" === document.visibilityState && this.sendHeld()
-         }))))
-       }
-       sendHeld() {
-         null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
-       }
- ... (26 more removed lines; see GitHub link above)
+         this.host = null, this.makeDefault = null
+       }
+       setHost(pp) {
+         this.host = pp
+       }
+       setDefaultHost(pp) {
+         this.makeDefault = pp
+       }
+       current() {
+         if (null === this.host) {
+           if (null === this.makeDefault) throw new Error("no preview host");
+           this.host = this.makeDefault()
+         }
+         return this.host
+       }
+       openMob(pp) {
+ ... (59 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/277.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/277.js` (41 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592)

#### 1. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/277.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/277.js#L4)

```diff
-   53312: (TT, wT, NT) => {
+   54572: (pp, op, gp) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/277.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/277.js#L6)

```diff
-       CharacterCustomisationUI: () => Aw
+       CharacterPreview: () => Up
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L8-L131` → after: `L8-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L8-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/277.js#L8-L17) · [Before (L8-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/277.js#L8-L131)

```diff
-     var dT = NT(78),
-       yT = NT(3792),
-       rT = NT(6019),
-       xT = NT(5995),
-       YT = NT(1337),
-       GT = NT(1345),
-       oT = NT(1318),
-       VT = NT.n(oT),
-       hT = NT(757),
-       mT = NT(706),
-       WT = NT(695),
-       BT = NT(425),
-       FT = NT(1414),
-       RT = NT(3126),
-       ST = NT(1944),
-       AT = NT(4334),
- ... (108 more removed lines; see GitHub link above)
+     var Zp = gp(64),
+       Tp = gp(5545),
+       zp = gp(812),
+       Op = gp(4494),
+       Dp = gp(38399),
+       ap = gp(38382),
+       Bp = gp(5504),
+       Ip = gp(4674),
+       lp = gp(1682),
+       bp = gp(1620);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L133` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/277.js#L19) · [Before (L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/277.js#L133)

```diff
-     function nT(TT) {
+     function jp(pp, op, gp) {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L135-L136` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/277.js#L21-L22) · [Before (L135-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/277.js#L135-L136)

```diff
-         wornOutfit: wT,
-         onApply: NT
+         framing: Zp,
+         owner: Tp
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L138-L151` → after: `L24-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L24-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/277.js#L24-L33) · [Before (L138-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/277.js#L138-L151)

```diff
-       const {
-         t: yT
-       } = (0, FT.G)(), {
-         accountId: rT,
-         data: xT
-       } = (0, KT.g)(sT, !1), {
-         userContext: GT
-       } = (0, YT.b)();
- 
-       function oT(TT) {
-         var NT;
-         (0, DT.b)(null !== (NT = sT.getState().data) && void 0 !== NT ? NT : [], wT, TT) ? PT.f.showMessage({
-           translationKey: "homePage:outfitAlreadySaved"
-         }): sT.save(TT, wT)
+       try {
+         (0, lp.logClientErrorFromEveryPage)(op, {
+           site: "characterPreview",
+           step: pp,
+           framing: Zp,
+           owner: Tp,
+           client: ap.j.client()
+         })
+       } catch (zp) {
+         console.warn("Failed to log the character preview's failure", zp)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L228-L260` → after: `L36-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L36-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/277.js#L36-L65) · [Before (L228-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/277.js#L228-L260)

```diff
-     var vT = NT(433),
-       JT = NT(1725),
-       OT = NT(3040);
- 
-     function CT() {
-       (0, OT.j)({
-         mode: "self",
-         source: "characterCustomisation",
-         openItem: "superRank"
-       })
-     }
- 
-     function ZT(TT) {
-       let {
-         uN: wT,
-         fN: NT,
- ... (17 more removed lines; see GitHub link above)
+     let qp = null;
+     const Cp = [],
+       ip = .6 * Math.PI,
+       Up = (0, Zp.memo)((0, Zp.forwardRef)((function(pp, op) {
+         let {
+           onReady: gp,
+           onDrawn: lp,
+           onSetupFailed: Up,
+           owner: rp = "other",
+           framing: dp = "player",
+           forcedCosmetics: Vp,
+           vD: vp,
+           emotePlaySeq: Sp,
+           turntableFromYaw: Rp = null,
+           nametag: Fp,
+           zoom: Ap,
+ ... (14 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L262-L267` → after: `L67-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L67-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/277.js#L67-L154) · [Before (L262-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/277.js#L262-L267)

```diff
-         if ("youtuber" === yT) return {
-           title: "homePage:youtuberCape",
-           subtitle: "homePage:youtuberCapeHow",
-           textOpts: {
-             subtitle: {
-               tierRank: dT
+         const Mp = (0, Zp.useRef)(null),
+           np = (0, Zp.useRef)({}),
+           Xp = (0, Zp.useRef)({}),
+           [mp, Wp] = (0, Zp.useState)(!1),
+           cp = (0, Zp.useRef)(gp);
+         cp.current = gp;
+         const Gp = (0, Zp.useRef)(lp);
+         Gp.current = lp;
+         const wp = (0, Zp.useRef)(Up);
+         wp.current = Up;
+         const Pp = (0, Zp.useRef)(null),
+           Hp = (0, Zp.useRef)(!1),
+           Yp = (0, Zp.useRef)(Fp);
+         Yp.current = Fp;
+         const xp = (0, Zp.useRef)(Ap);
+         xp.current = Ap;
+ ... (72 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L269-L282` → after: `L156-L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L156-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/277.js#L156-L169) · [Before (L269-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/277.js#L269-L282)

```diff
-           },
-           soldRankUnlocks: !1
-         };
-         const rT = {
-           rank: mT.n[yT].chatTag[0].str
-         };
-         return {
-           title: "homePage:creatorCape",
-           subtitle: wT.some(mT.u) ? "homePage:creatorCapeOtherTier" : "homePage:creatorCapeHow",
-           textOpts: {
-             title: rT,
-             subtitle: {
-               ...rT,
-               tierRank: dT
+           }
+         }), [Vp, dp, ep]), (0, Zp.useEffect)((() => {
+           const pp = Bp.e.register(rp);
+           let op = !0;
+           const gp = pp => {
+             const gp = Mp.current,
+               Zp = ap.j.openCharacter(sp.current, dp);
+             if (Mp.current = Zp, qp = Zp, gp) {
+               gp.close();
+               const {
+                 width: pp,
+                 height: op
+               } = kp.current;
+               pp > 0 && op > 0 && Zp.resize(pp, op)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L284-L296` → after: `L171-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L171-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/277.js#L171-L250) · [Before (L284-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/277.js#L284-L296)

```diff
-           },
-           soldRankUnlocks: !1
-         }
-       }(dT, yT, GT, VT), AT = rT && ST;
-       return (0, pT.jsx)(JT.g, {
-         className: "RankLockedCosmeticPopup",
-         title: hT,
-         subtitle: BT,
-         textOpts: RT,
-         confirm: AT ? {
-           text: "general:getItNow",
-           onClick: () => {
-             xT(), CT()
+             Xp.current = {}, Wp(!1), Zp.ready.then((() => {
+               if (op && Mp.current === Zp)
+                 if (Wp(!0), Qp.current = xp.current, pp && Zp.resetCamera(), void 0 !== xp.current && Zp.setZoom(xp.current), pp)
+                   for (const pp of zp.n) {
+                     var gp;
+                     Zp.setCosmetic(pp, null !== (gp = np.current[pp]) && void 0 !== gp ? gp : (0, Op.c)(pp))
+                   } else cp.current()
+             })).catch((pp => {
+               var gp;
+               (console.error("Failed to set up the character preview", pp), op && Mp.current === Zp) && (jp("setup", pp, tp.current), null === (gp = wp.current) || void 0 === gp || gp.call(wp))
+             }))
+           };
+           gp(!1);
+           const Zp = {
+             reopen: () => {
+               gp(!0)
+ ... (64 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L298-L311` → after: `L252-L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L252-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/277.js#L252-L254) · [Before (L298-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/277.js#L298-L311)

```diff
-         } : {
-           text: "general:ok",
-           onClick: xT
-         },
-         cancel: AT ? {
-           text: "general:cancel",
-           onClick: xT
-         } : void 0,
-         children: (0, pT.jsx)("div", {
-           className: "RankLockedCosmeticPicture",
-           children: (0, pT.jsx)(iT.e, {
-             uN: wT,
-             fN: NT
-           })
+         }), [mp, Rp]), (0, bp.jsx)("div", {
+           className: "CharCustomisationPreview",
+           ref: sp
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L313-L328` → after: `L256-L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L256-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/277.js#L256-L279) · [Before (L313-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/277.js#L313-L328)

```diff
-       })
-     }
-     var IT = NT(37475),
-       tT = NT(4314);
- 
-     function QT(TT, wT) {
-       const NT = (0, RT.h)(TT, wT);
-       return void 0 === (null === NT || void 0 === NT ? void 0 : NT.colourGroup) ? null : `${NT.cosmeticPack}_${TT}_${NT.colourGroup}`
-     }
- 
-     function HT(TT, wT) {
-       const NT = new Set,
-         dT = new Set;
-       for (const yT of Object.keys(RT.e[TT])) {
-         const rT = QT(TT, yT);
-         null !== rT && ((0, tT.t)(TT, yT, wT) ? dT : NT).add(rT)
+       })))
+   },
+   38399: (pp, op, gp) => {
+     gp.d(op, {
+       c: () => zp
+     });
+     const Zp = {
+         yaw: .61 * Math.PI,
+         pitch: Math.PI / 2.05,
+         radius: 30,
+         target: [0, 0, 0]
+       },
+       Tp = {
+         ...Zp,
+         radius: 33,
+         target: [0, 3.9, 0]
+ ... (8 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L330-L331` → after: `L281-L288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L281-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/277.js#L281-L288) · [Before (L330-L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/277.js#L330-L331)

```diff
-       return new Set([...NT].filter((TT => dT.has(TT))))
-     }
+   },
+   38390: (pp, op, gp) => {
+     gp.d(op, {
+       d: () => zp,
+       f: () => Bp
+     });
+     var Zp = gp(2073),
+       Tp = gp(38399);
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L333` → after: `L290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/277.js#L290) · [Before (L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/277.js#L333)

```diff
-     function Tw(TT, wT, NT) {
+     function zp(pp) {
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L335-L338` → after: `L292-L295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L292-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/277.js#L292-L295) · [Before (L335-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/277.js#L335-L338)

```diff
-       const yT = (0, RT.h)(TT, wT);
-       if (void 0 === (null === yT || void 0 === yT ? void 0 : yT.colourGroup)) return null;
-       const rT = null === (dT = lT.b[yT.cosmeticPack].colourGroups) || void 0 === dT ? void 0 : dT[yT.colourGroup];
-       return !0 !== (null === rT || void 0 === rT ? void 0 : rT.showSwatchSelector) || NT.has(QT(TT, wT)) ? null : rT
+       return {
+         ...Tp.c.store,
+         yaw: Tp.c.store.yaw + (null !== (op = Zp.d[pp].previewYaw) && void 0 !== op ? op : 0)
+       }
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L341-L344` → after: `L298-L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L298-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/277.js#L298-L301) · [Before (L341-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/277.js#L341-L344)

```diff
-     function ww(TT, wT, NT, dT) {
-       const yT = (0, RT.l)(TT, wT),
-         rT = (0, bT.H)(TT, wT, NT);
-       return !(yT.purchasable && !rT && !dT) && (yT.clientSelectable || rT)
+     function Op(pp, op) {
+       pp instanceof Promise ? pp.then(op).catch((pp => {
+         console.error("Couldn't open the preview", pp)
+       })) : op(pp)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L346-L354` → after: `L303-L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L303-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/277.js#L303-L309) · [Before (L346-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/277.js#L346-L354)

```diff
- 
-     function Nw(TT, wT, NT, dT) {
-       const yT = HT(TT, wT),
-         rT = [],
-         xT = Object.keys(RT.e[TT]).sort(((wT, NT) => {
-           var dT, yT, rT, xT;
-           return (null !== (dT = null === (yT = (0, RT.h)(TT, wT)) || void 0 === yT ? void 0 : yT.clientIdx) && void 0 !== dT ? dT : 0) - (null !== (rT = null === (xT = (0, RT.h)(TT, NT)) || void 0 === xT ? void 0 : xT.clientIdx) && void 0 !== rT ? rT : 0)
-         }));
-       for (const GT of xT) {
+     class Dp {
+       constructor(pp) {
+         this.opened = null, this.view = null, this.size = null, this.closed = !1, Op(pp, (pp => {
+           this.closed ? pp.close() : (this.opened = pp, null !== this.size && pp.resize(this.size.width, this.size.height), null !== this.view && pp.show(this.view))
+         }))
+       }
+       show(pp) {
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L356-L371` → after: `L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/277.js#L311) · [Before (L356-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/277.js#L356-L371)

```diff
-         if (!ww(TT, GT, wT, NT)) continue;
-         const xT = Tw(TT, GT, yT),
-           oT = (0, RT.f)(GT);
-         if (null === xT || !oT) {
-           rT.push({
-             fN: GT,
-             hasColours: !1
-           });
-           continue
-         }
-         const VT = (0, lT.g)(xT.colours),
-           hT = null !== (YT = dT[QT(TT, GT)]) && void 0 !== YT ? YT : VT;
-         (null === (0, RT.h)(TT, `${TT}_${oT[0]}_${hT}`) ? VT : hT).toString() === oT[1].toString() && rT.push({
-           fN: GT,
-           hasColours: !0
-         })
+         this.view = pp, null === (op = this.opened) || void 0 === op || op.show(pp)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L373-L385` → after: `L313-L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L313-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/277.js#L313-L318) · [Before (L373-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/277.js#L373-L385)

```diff
-       return rT
-     }
-     const dw = CSS.supports("content-visibility", "auto");
- 
-     function yw(TT, wT, NT) {
-       const yT = (0, dT.useRef)(null),
-         rT = (0, dT.useRef)(new Map),
-         xT = (0, dT.useRef)(null),
-         YT = (0, dT.useRef)(null),
-         [GT, oT] = (0, dT.useState)(new Set);
- 
-       function VT() {
-         null !== YT.current && (cancelAnimationFrame(YT.current), YT.current = null)
+       resize(pp, op) {
+         var gp;
+         this.size = {
+           width: pp,
+           height: op
+         }, null === (gp = this.opened) || void 0 === gp || gp.resize(pp, op)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L387-L395` → after: `L320-L333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L320-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/277.js#L320-L333) · [Before (L387-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/277.js#L387-L395)

```diff
- 
-       function hT(TT, wT, NT) {
-         if (0 === NT) return void(YT.current = null);
-         const dT = yT.current,
-           rT = dT.scrollTop;
-         dT.scrollTop += TT.getBoundingClientRect().top - dT.getBoundingClientRect().top;
-         const xT = dT.scrollTop === rT ? wT + 1 : 0;
-         YT.current = xT > 2 ? null : requestAnimationFrame((() => {
-           hT(TT, xT, NT - 1)
+       close() {
+         var pp;
+         this.closed = !0, null === (pp = this.opened) || void 0 === pp || pp.close(), this.opened = null
+       }
+     }
+     class ap {
+       constructor(pp) {
+         this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.closed = !1, this.ready = Promise.resolve(pp).then((pp => pp.ready)), Op(pp, (pp => {
+           if (this.closed) pp.close();
+           else {
+             this.opened = pp, null !== this.size && pp.resize(...this.size);
+             for (const [op, gp] of this.cosmetics) pp.setCosmetic(op, gp);
+             null !== this.armour && pp.setArmour(this.armour), this.still && pp.setStill(!0), this.parked && pp.setParked(!0)
+           }
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L398-L417` → after: `L336-L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L336-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/277.js#L336-L343) · [Before (L398-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/277.js#L398-L417)

```diff
-       return (0, dT.useEffect)((() => {
-         if (dw) return;
-         const TT = new Map;
-         for (const [NT, dT] of rT.current) TT.set(dT, NT);
-         const wT = new IntersectionObserver((wT => {
-           const NT = wT.filter((TT => TT.isIntersecting));
-           NT.length > 0 && oT((wT => {
-             const dT = new Set(wT);
-             for (const yT of NT) dT.add(TT.get(yT.target));
-             return dT
-           }))
-         }), {
-           root: yT.current,
-           rootMargin: "100% 0px"
-         });
-         for (const NT of TT.keys()) wT.observe(NT);
- ... (4 more removed lines; see GitHub link above)
+       get dev() {
+         return this.opened.dev
+       }
+       isReady() {
+         var pp, op;
+         return null !== (pp = null === (op = this.opened) || void 0 === op ? void 0 : op.isReady()) && void 0 !== pp && pp
+       }
+       setCosmetic(pp, op) {
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L419-L446` → after: `L345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/277.js#L345) · [Before (L419-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/277.js#L419-L446)

```diff
-         const yT = 0 === wT.seq ? TT[0] : TT.includes(wT.tab) ? wT.tab : null !== (dT = xT.current) && void 0 !== dT ? dT : TT[0];
-         xT.current = yT, NT(yT);
-         const YT = rT.current.get(wT.tab);
-         return 0 !== wT.seq && YT && hT(YT, 0, 30), VT
-       }), [wT]), {
-         listRef: yT,
-         listProps: {
-           onScroll: function() {
-             if (null !== YT.current) return;
-             const wT = yT.current,
-               dT = wT.getBoundingClientRect().top,
-               GT = wT.scrollTop + wT.clientHeight >= wT.scrollHeight - 2;
-             let oT = TT[0];
-             for (const NT of TT) {
-               const TT = rT.current.get(NT);
-               TT && (GT || TT.getBoundingClientRect().top <= dT + 48) && (oT = NT)
- ... (12 more removed lines; see GitHub link above)
+         this.cosmetics.set(pp, op), null === (gp = this.opened) || void 0 === gp || gp.setCosmetic(pp, op)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L448-L700` → after: `L347-L349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L347-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/277.js#L347-L349) · [Before (L448-L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/277.js#L448-L700)

```diff
-     }
-     var rw = NT(3131),
-       xw = NT(4709),
-       Yw = NT(1734);
- 
-     function Gw(TT) {
-       let {
-         emotes: wT,
-         equippedEmoteIds: NT,
-         ownedPacks: dT,
-         onUpdateLoadout: yT,
-         onEmoteSelected: rT,
-         onEquipPreviewSkin: xT
-       } = TT;
-       const {
-         t: YT
- ... (237 more removed lines; see GitHub link above)
+       setNametag(pp) {
+         var op;
+         null === (op = this.opened) || void 0 === op || op.setNametag(pp)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L702-L703` → after: `L351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/277.js#L351) · [Before (L702-L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/277.js#L702-L703)

```diff
- 
-       function ew(TT, wT, NT) {
+       playEmote(pp) {
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L705-L716` → after: `L353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/277.js#L353) · [Before (L705-L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/277.js#L705-L716)

```diff
-         Ww.current = {
-           ...Ww.current,
-           [TT]: wT
-         }, sT(), NT && (0, IT.b)(qT, [
-           [TT, wT]
-         ]);
-         const yT = (0, RT.f)(wT),
-           rT = QT(TT, wT);
-         yT && null !== rT && xw((TT => ({
-           ...TT,
-           [rT]: parseInt(yT[1])
-         }))), null !== (dT = Aw.current) && void 0 !== dT && dT.isReady() && Aw.current.updateCosmetic(TT, wT)
+         null === (op = this.opened) || void 0 === op || op.playEmote(pp)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L718-L725` → after: `L355-L357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L355-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/277.js#L355-L357) · [Before (L718-L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/277.js#L718-L725)

```diff
- 
-       function Lw(TT) {
-         ww((wT => {
-           const NT = {
-             ...wT
-           };
-           return delete NT[TT], NT
-         }))
+       setArmour(pp) {
+         var op;
+         this.armour = pp, null === (op = this.opened) || void 0 === op || op.setArmour(pp)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L727-L748` → after: `L359-L405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L359-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/277.js#L359-L405) · [Before (L727-L748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/277.js#L727-L748)

```diff
- 
-       function Ew(TT) {
-         Object.keys(OT).length > 0 && ww({});
-         const wT = (0, tT.q)(TT, Ww.current, iw, jw);
-         for (const [NT, dT] of wT) ew(NT, dT, !1);
-         wT.length > 0 && (0, IT.b)(qT, wT)
-       }(0, uT.e)("cosmeticsUpdated", (TT => {
-         let wT = !1;
-         for (const {
-             local: NT,
-             uN: dT,
-             fN: yT
-           }
-           of TT) {
-           if (!NT) return;
-           wT = !0, Sw.current || ew(dT, yT, !1), sT()
- ... (6 more removed lines; see GitHub link above)
+       setParked(pp) {
+         var op;
+         this.parked = pp, null === (op = this.opened) || void 0 === op || op.setParked(pp)
+       }
+       setStill(pp) {
+         var op;
+         this.still = pp, null === (op = this.opened) || void 0 === op || op.setStill(pp)
+       }
+       setOrbit(pp) {
+         var op;
+         null === (op = this.opened) || void 0 === op || op.setOrbit(pp)
+       }
+       resetCamera() {
+         var pp;
+         null === (pp = this.opened) || void 0 === pp || pp.resetCamera()
+       }
+ ... (31 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L750-L802` → after: `L407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/277.js#L407) · [Before (L750-L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/277.js#L750-L802)

```diff
-       }), [zT]), (0, dT.useEffect)((() => () => {
-         gw()
-       }), []);
-       const iw = qT.getOwnedCosmeticPacks(),
-         Kw = (0, Fw.c)(qT.dailyDrop, iw),
-         jw = (TT, wT) => (0, Fw.g)(Kw, TT, wT),
-         Pw = (0, ET.usePurchasesAllowed)(),
-         qw = (0, dT.useMemo)((() => {
-           const TT = new Map;
-           for (const wT of oT) "characters" !== wT && TT.set(wT, Nw(wT, iw, Pw, rw));
-           return TT
-         }), [oT, iw, Pw, rw]),
-         zw = qT.getPlayerRanks(),
-         sw = qT === GT.NULL_USER_CONTEXT ? "" : qT.getPlayerName(),
-         aw = null !== (wT = null !== (NT = OT.nameColour) && void 0 !== NT ? NT : qT.getPlayerCosmetics().nameColour) && void 0 !== wT ? wT : mT.c,
-         pw = (0, dT.useMemo)((() => ({
- ... (37 more removed lines; see GitHub link above)
+         return this.host
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L804-L885` → after: `L409-L410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L409-L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/277.js#L409-L410) · [Before (L804-L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/277.js#L804-L885)

```diff
- 
-       function Qw(TT, wT) {
-         let NT = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         const dT = wT === Ww.current[TT],
-           yT = OT[TT] === wT,
-           rT = (0, tT.t)(TT, wT, iw),
-           xT = !rT && (0, Fw.g)(Kw, TT, wT),
-           YT = rT || xT,
-           GT = YT || dT ? [] : function(TT, wT, NT) {
-             if ("cape" === TT) {
-               const {
-                 needsSuperRankPerks: TT,
-                 rank: dT
-               } = mT.j[wT];
-               return [...TT && !(0, WT.b)(NT) ? [WT.r.rank] : [], ...void 0 === dT || NT.includes(dT) ? [] : [dT]]
-             }
- ... (66 more removed lines; see GitHub link above)
+       openMob(pp) {
+         return new Dp(this.current().openMob(pp))
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L887-L949` → after: `L412-L413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L412-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/277.js#L412-L413) · [Before (L887-L949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/277.js#L887-L949)

```diff
- 
-       function Hw() {
-         return (0, pT.jsxs)(pT.Fragment, {
-           children: [!1, (0, pT.jsx)(nT, {
-             wornOutfit: (0, DT.h)(Ww.current),
-             onApply: TT => {
-               Ew(TT)
-             }
-           }), (0, pT.jsx)("div", {
-             className: "CharacterPresetsGrid",
-             children: nw.map((TT => {
-               let [wT, NT] = TT;
-               const {
-                 cosmetics: dT
-               } = NT, yT = (0, ST.e)(NT), rT = (0, tT.u)(dT, iw), xT = !rT && function(TT, wT) {
-                 return Object.entries(wT).some((wT => {
- ... (47 more removed lines; see GitHub link above)
+       openPet(pp) {
+         return new Dp(this.current().openPet(pp))
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L951-L1002` → after: `L415-L416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L415-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/277.js#L415-L416) · [Before (L951-L1002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/277.js#L951-L1002)

```diff
- 
-       function TN(TT) {
-         return (0, pT.jsxs)(pT.Fragment, {
-           children: [("cape" === TT || "nameColour" === TT) && !(0, WT.b)(zw) && (0, pT.jsxs)("div", {
-             className: "CharCustomisationBodyHeader",
-             children: [(0, pT.jsx)(kT.m, {}), PT((0, kT.w)(Date.now()).unlockWithKey), Pw && (0, pT.jsx)(fT.m, {
-               onClick: () => {
-                 CT()
-               },
-               children: PT("general:getItNow")
-             })]
-           }), "characters" === TT && Hw(), "emote" === TT && (0, pT.jsx)(Gw, {
-             emotes: qw.get("emote"),
-             equippedEmoteIds: (0, tT.r)(Ww.current.emote, iw, jw),
-             ownedPacks: iw,
-             onUpdateLoadout: TT => {
- ... (36 more removed lines; see GitHub link above)
+       openMobLineup(pp) {
+         return new Dp(this.current().openMobLineup(pp))
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L1004-L1075` → after: `L418-L427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L418-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/277.js#L418-L427) · [Before (L1004-L1075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/277.js#L1004-L1075)

```diff
-       return (0, pT.jsx)("div", {
-         className: "CharCustomisationBody",
-         children: (0, pT.jsxs)("div", {
-           className: "CharCustomisationBodyInner",
-           children: [(0, pT.jsx)("div", {
-             ref: Dw,
-             className: "CharCustomisPartSelectorWrapper",
-             ...Mw,
-             children: oT.map((TT => (0, pT.jsxs)("section", {
-               ref: fw(TT),
-               className: VT()("CharCustomisationSection", {
-                 CharCustomisationSectionPending: !uw(TT)
-               }),
-               children: [(0, pT.jsxs)("h3", {
-                 className: "CharCustomisationSectionHeading SmallTextBold",
-                 children: [(0, pT.jsx)(LT.d, {
- ... (56 more removed lines; see GitHub link above)
+       client() {
+         return this.current().client
+       }
+       sharesCharacter() {
+         return !0 === this.current().sharesCharacter
+       }
+       openCharacter(pp, op) {
+         return new ap(this.current().openCharacter(pp, op))
+       }
+     }
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L1077` → after: `L429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/277.js#L429) · [Before (L1077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/277.js#L1077)

```diff
-   37475: (TT, wT, NT) => {
+   38382: (pp, op, gp) => {
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L1079` → after: `L431-L433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L431-L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/277.js#L431-L433) · [Before (L1079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/277.js#L1079)

```diff
-       b: () => xT
+       c: () => Zp.d,
+       f: () => Op,
+       j: () => Zp.f
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L1081-L1083` → after: `L435-L446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L435-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/277.js#L435-L446) · [Before (L1081-L1083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/277.js#L1081-L1083)

```diff
-     var dT = NT(2496),
-       yT = NT(1876);
-     const rT = new class {
+     var Zp = gp(38390);
+     class Tp {
+       constructor(pp) {
+         this.load = pp, this.loaded = null, this.loading = null
+       }
+       run(pp) {
+         return null !== this.loaded ? pp(this.loaded) : (this.loading ??= this.load().then((pp => (this.loaded = pp, pp)), (pp => {
+           throw this.loading = null, pp
+         })), this.loading.then(pp))
+       }
+     }
+     class zp {
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L1085` → after: `L448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/277.js#L448) · [Before (L1085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/277.js#L1085)

```diff
-         this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1
+         this.client = "js", this.sharesCharacter = !0, this.mobScene = new Tp((() => Promise.all([gp.e(132), gp.e(97), gp.e(98), gp.e(101), gp.e(100), gp.e(102), gp.e(99), gp.e(344), gp.e(320), gp.e(319), gp.e(104), gp.e(241), gp.e(130), gp.e(308), gp.e(247), gp.e(155), gp.e(208) … [truncated]
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L1087-L1096` → after: `L450-L451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L450-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/277.js#L450-L451) · [Before (L1087-L1096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/277.js#L1087-L1096)

```diff
-       save(TT, wT) {
-         TT !== this.userContext && this.sendHeld(), this.userContext = TT;
-         for (const [dT, yT] of wT) this.pending.set(dT, yT);
-         if (null !== this.timer) return;
-         const NT = this.lastSentAt + 1100 - Date.now();
-         NT <= 0 ? this.send(TT) : (this.timer = setTimeout((() => {
-           this.sendHeld()
-         }), NT), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
-           "hidden" === document.visibilityState && this.sendHeld()
-         }))))
+       openMob(pp) {
+         return this.mobScene.run((op => op.openMobPreview(pp)))
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L1098-L1099` → after: `L453-L454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L453-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/277.js#L453-L454) · [Before (L1098-L1099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/277.js#L1098-L1099)

```diff
-       sendHeld() {
-         null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
+       openPet(pp) {
+         return this.mobScene.run((op => op.openPetPreview(pp)))
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L1101-L1111` → after: `L456-L457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L456-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/277.js#L456-L457) · [Before (L1101-L1111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/277.js#L1101-L1111)

```diff
-       send(TT) {
-         const wT = Array.from(this.pending, (TT => {
-           let [wT, NT] = TT;
-           return {
-             uN: wT,
-             fN: NT
-           }
-         }));
-         this.pending.clear(), this.lastSentAt = Date.now(), yT.e.updateCosmetics(TT, wT).catch((TT => {
-           console.error("Failed to update cosmetics", TT)
-         }))
+       openMobLineup(pp) {
+         return this.mobScene.run((op => op.openMobLineupPreview(pp)))
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L1113` → after: `L459-L462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L459-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/277.js#L459-L462) · [Before (L1113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/277.js#L1113)

```diff
-     };
+       openCharacter(pp, op) {
+         return this.characterScene.run((gp => gp.openCharacterPreview(pp, op)))
+       }
+     }
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L1115-L1122` → after: `L464-L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L464-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/277.js#L464-L465) · [Before (L1115-L1122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/277.js#L1115-L1122)

```diff
-     function xT(TT, wT) {
-       for (const [NT, dT] of wT) TT.setPlayerCosmetics(NT, dT);
-       if (null === dT.gameBridge.latest("connectedGame").websocketUrl) rT.save(TT, wT);
-       else
-         for (const [NT, yT] of wT) dT.gameBridge.send("updateMyCosmetic", {
-           uN: NT,
-           fN: yT
-         })
+     function Op(pp) {
+       return Zp.f.openMobLineup(pp)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/278.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/278.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L4` → after: `L4-L397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L4-L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/278.js#L4-L397) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/278.js#L4)

```diff
-   37614: (TT, wT, NT) => {
+   41138: (pp, op, gp) => {
+     gp.r(op), gp.d(op, {
+       default: () => zo
+     });
+     var Zp = gp(64);
+     const Tp = "newPlayerDeal",
+       zp = 36e5,
+       Op = [4, 12, 20, 20, 30];
+     const Dp = 12 * zp;
+ 
+     function ap(pp) {
+       return pp - Dp
+     }
+ 
+     function Bp(pp, op, gp) {
+       const Zp = ap(gp);
+ ... (378 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L6-L7` → after: `L399-L400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L399-L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/278.js#L399-L400) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/278.js#L6-L7)

```diff
-       b: () => yT,
-       d: () => rT
+       c: () => Cp,
+       e: () => Up
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L9-L27` → after: `L402-L548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L402-L548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/278.js#L402-L548) · [Before (L9-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/278.js#L9-L27)

```diff
-     var dT = NT(5802);
- 
-     function yT() {
-       if ("undefined" === typeof BroadcastChannel) return null;
-       const TT = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
-       try {
-         const wT = new BroadcastChannel(dT.k);
-         wT.postMessage({
-           stored: TT
-         }), wT.close()
-       } catch {
-         return null
-       }
-       return TT
-     }
- 
- ... (3 more removed lines; see GitHub link above)
+     gp(38435);
+     var Zp = gp(64),
+       Tp = gp(1396),
+       zp = gp.n(Tp),
+       Op = gp(1521),
+       Dp = gp(1607),
+       ap = gp(1954),
+       Bp = gp(4537),
+       Ip = gp(1875),
+       lp = gp(4208),
+       bp = gp(4876),
+       jp = gp(3176),
+       qp = gp(1620);
+ 
+     function Cp(pp) {
+       let {
+ ... (131 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L30` → after: `L551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/278.js#L551) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/278.js#L30)

```diff
-   37605: (TT, wT, NT) => {
+   38439: (pp, op, gp) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L32-L34` → after: `L553-L554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L553-L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/278.js#L553-L554) · [Before (L32-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/278.js#L32-L34)

```diff
-       d: () => xT,
-       f: () => yT,
-       i: () => rT
+       c: () => Rp,
+       e: () => Ap
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L36-L46` → after: `L556-L591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L556-L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/278.js#L556-L591) · [Before (L36-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/278.js#L36-L46)

```diff
-     var dT = NT(5802);
-     async function yT(TT, wT, NT) {
-       let yT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
-       const rT = xT(await TT.getItem(dT.e, wT));
-       if (null === rT || yT()) return null;
-       const YT = await TT.getItem(dT.i, wT);
-       return yT() ? null : (await async function(TT) {
-         await Promise.all([TT.removeItem(dT.e), TT.removeItem(dT.i)])
-       }(TT).catch(NT), {
-         pack: rT,
-         source: "string" === typeof YT ? YT : null
+     gp(38435);
+     var Zp = gp(4596),
+       Tp = gp(1981),
+       zp = gp(4585),
+       Op = gp(4636),
+       Dp = gp(4681),
+       ap = gp(4615),
+       Bp = gp(1521),
+       Ip = gp(1840),
+       lp = gp(1437),
+       bp = gp(1954),
+       jp = gp(1875),
+       qp = gp(4208),
+       Cp = gp(4544),
+       ip = gp(4652),
+       Up = gp(4515),
+ ... (20 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L51-L198` → after: `L596-L677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L596-L677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/278.js#L596-L677) · [Before (L51-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/278.js#L51-L198)

```diff
-       return (0, dT.q)() ? Promise.resolve(null) : yT(TT, !1, (TT => {
-         console.error("Error removing temporary texture pack: ", TT)
-       }), dT.q)
-     }
- 
-     function xT(TT) {
-       if ("object" !== typeof TT || null === TT) return null;
-       const wT = TT.metaData;
-       return "object" !== typeof wT || null === wT || "string" !== typeof wT.id ? null : TT
-     }
-   },
-   54399: (TT, wT, NT) => {
-     function dT(TT) {
-       return null === TT.gameSource ? "player" : "customGame"
-     }
-     NT.d(wT, {
- ... (132 more removed lines; see GitHub link above)
+       let {
+         gems: op,
+         close: gp
+       } = pp;
+       const {
+         t: Zp
+       } = (0, Bp.D)();
+       return (0, Vp.jsxs)("div", {
+         className: "NewPlayerDealAdded",
+         children: [(0, Vp.jsxs)("div", {
+           className: "NewPlayerDealAddedHead",
+           children: [(0, Vp.jsx)(jp.e, {
+             name: "circle-check"
+           }), (0, Vp.jsx)(qp.b, {
+             amount: op
+           }), (0, Vp.jsx)("span", {
+ ... (66 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L201-L459` → after: `L680-L682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L680-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/278.js#L680-L682) · [Before (L201-L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/278.js#L201-L459)

```diff
-       onPlayerPackChange(TT) {
-         return this.ownListeners.add(TT), () => {
-           this.ownListeners.delete(TT)
-         }
-       }
-       isUsingCustomGameTexturePack(TT) {
-         return (0, hT.h)(this.state, TT)
-       }
-       setGamePackConfirm(TT) {
-         this.confirmGamePack = TT
-       }
-       subscribe(TT) {
-         return this.listeners.set(TT, null), this.ready.then((() => {
-           this.deliver(TT)
-         })), () => {
-           this.listeners.delete(TT)
- ... (243 more removed lines; see GitHub link above)
+     }
+   },
+   38435: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/279.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/279.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef)

#### 1. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/279.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/279.js#L4)

```diff
-   37634: (TT, wT, NT) => {
+   38460: (pp, op, gp) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L6-L16` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/279.js#L6) · [Before (L6-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/279.js#L6-L16)

```diff
-       b: () => FT,
-       e: () => BT,
-       i: () => ST,
-       k: () => xT,
-       m: () => YT,
-       o: () => rT,
-       q: () => RT,
-       t: () => mT,
-       u: () => WT,
-       v: () => GT,
-       y: () => hT
+       c: () => Zp
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L18-L308` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/279.js#L8) · [Before (L18-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/279.js#L18-L308)

```diff
-     const dT = 1179937895,
-       yT = 1313821514;
-     class rT extends Error {
-       constructor(TT) {
-         super(`GLB refused: it ${TT}`), this.reason = TT, this.name = "GlbRefused"
-       }
-     }
-     class xT extends Error {
-       constructor(TT) {
-         super(TT), this.name = "GlbError"
-       }
-     }
-     class YT extends xT {
-       constructor(TT, wT, NT) {
-         super(`fetching ${TT} failed: ${0===wT?NT:`${wT} ${NT}`}`), this.status = wT
-       }
- ... (275 more removed lines; see GitHub link above)
+     const Zp = 10
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/280.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/280.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9)

#### 1. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/280.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/280.js#L2)

```diff
- export const ids = [280];
+ export const ids = [279, 280];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/280.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/280.js#L4)

```diff
-   37625: (TT, wT, NT) => {
+   41048: (pp, op, gp) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L6-L74` → after: `L6-L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L6-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/280.js#L6-L201) · [Before (L6-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/280.js#L6-L74)

```diff
-       b: () => ET,
-       e: () => LT,
-       g: () => eT
-     });
-     var dT = NT(37634);
-     const yT = {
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
- ... (53 more removed lines; see GitHub link above)
+       d: () => ip,
+       f: () => jp,
+       j: () => Cp
+     });
+     var Zp = gp(1396),
+       Tp = gp.n(Zp),
+       zp = gp(4400),
+       Op = gp(41060),
+       Dp = gp(41080),
+       ap = gp(1521),
+       Bp = gp(41056),
+       Ip = gp(41077),
+       lp = gp(1620);
+ 
+     function bp(pp) {
+       let {
+ ... (180 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L95-L379` → after: `L206-L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L206-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/280.js#L206-L216) · [Before (L95-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/280.js#L95-L379)

```diff
-       return `${TT.normalized?"normalized ":""}${null!==(wT=dT.e[TT.componentType])&&void 0!==wT?wT:TT.componentType} ${TT.type}`
-     }
- 
-     function kT(TT) {
-       const wT = wT => {
-         var NT;
-         return null !== (NT = TT[wT]) && void 0 !== NT ? NT : -1
-       };
-       return 255 === wT(0) && 216 === wT(1) ? "JPEG" : 82 === wT(0) && 73 === wT(1) && 87 === wT(8) && 69 === wT(9) ? "WebP" : 171 === wT(0) && 75 === wT(1) && 84 === wT(2) && 88 === wT(3) ? "KTX2" : "non-PNG"
-     }
- 
-     function XT(TT) {
-       return TT.length >= 24 && [137, 80, 78, 71, 13, 10, 26, 10].every(((wT, NT) => TT[NT] === wT)) && 73 === TT[12] && 72 === TT[13] && 68 === TT[14] && 82 === TT[15]
-     }
- 
-     function UT(TT) {
- ... (269 more removed lines; see GitHub link above)
+       return op || (null !== (gp = pp.achXp) && void 0 !== gp ? gp : 0) > 0 || Op(pp)
+     }
+ 
+     function ap(pp) {
+       let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Zp.f;
+       const gp = [],
+         Op = [];
+       let Dp = 0;
+       for (const Zp of pp) {
+         const pp = op.getDefinition(Zp);
+         pp && (op.isClaimableIn(Zp, []) ? (gp.push(Zp), Dp += (0, Tp.fb)(pp)) : Op.push((0, zp.o)(Zp).scope))
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L381-L394` → after: `L218-L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L218-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/280.js#L218-L224) · [Before (L381-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/280.js#L381-L394)

```diff
-     }
- 
-     function ET(TT) {
-       const wT = eT(TT.byteLength);
-       if (wT) return wT;
-       try {
-         const {
-           json: wT,
-           bin: NT
-         } = (0, dT.y)(TT);
-         return LT(wT, NT)
-       } catch (NT) {
-         if (NT instanceof dT.o) return NT.reason;
-         throw NT
+       if (0 === gp.length && 0 === Op.length) return null;
+       const ap = new Set(Op);
+       return {
+         keys: gp,
+         xp: Dp,
+         inGames: Op.length,
+         inGameScope: 1 === ap.size ? [...ap][0] : null
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/281.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/281.js` (58 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0)

#### 1. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L3` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/281.js#L2) · [Before (L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/281.js#L3)

```diff
- export const ids = [281];
+ export const ids = [279, 281];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L5` → after: `L4-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L4-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/281.js#L4-L20) · [Before (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/281.js#L5)

```diff
-   40792: (TT, wT, NT) => {
+   43401: (pp, op, gp) => {
+     gp.d(op, {
+       b: () => Cp,
+       d: () => jp
+     });
+     gp(43406);
+     var Zp = gp(64),
+       Tp = gp(1396),
+       zp = gp.n(Tp),
+       Op = gp(1521),
+       Dp = gp(1607),
+       ap = gp(41056),
+       Bp = gp(43388),
+       Ip = gp(41077),
+       lp = gp(43411),
+       bp = gp(1620);
+ ... (1 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L7` → after: `L22-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L22-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/281.js#L22-L29) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/281.js#L7)

```diff
-       return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
+       const {
+         t: pp
+       } = (0, Op.D)();
+       return (0, bp.jsx)("span", {
+         className: "AchievementUnverifiedBadge",
+         title: pp("achievements:unverifiedHint"),
+         children: pp("achievements:unverified")
+       })
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L11-L12` → after: `L33-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L33-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/281.js#L33-L85) · [Before (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/281.js#L11-L12)

```diff
-       return TT instanceof Uint8Array && (!dT() || !Buffer.isBuffer(TT))
-     }
+       let {
+         snapshot: op
+       } = pp;
+       const {
+         t: gp,
+         selectedLanguage: Zp
+       } = (0, Op.D)(), Tp = Zp.code, Dp = (0, lp.d)(op);
+       return (0, bp.jsxs)("div", {
+         className: "AchievementCreatorGames",
+         children: [(0, bp.jsx)("p", {
+           className: "AchievementCreatorGamesNotice",
+           children: 0 === Dp.length ? gp("achievements:creatorGamesEmpty") : gp("achievements:creatorGamesNotice")
+         }), Dp.map((pp => (0, bp.jsxs)("section", {
+           className: zp()("AchievementCreatorGame", {
+             Current: pp.current
+           }),
+ ... (37 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L15` → after: `L88-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L88-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/281.js#L88-L126) · [Before (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/281.js#L15)

```diff
-       return TT instanceof ArrayBuffer
+       let {
+         view: op
+       } = pp;
+       const {
+         t: gp,
+         selectedLanguage: Zp
+       } = (0, Op.D)(), Tp = null === op.unlockedAt;
+       return (0, bp.jsxs)(Dp.b, {
+         level: 2,
+         surface: Tp ? "panel" : "card",
+         className: zp()("AchievementRow", {
+           Locked: Tp
+         }),
+         children: [(0, bp.jsx)(ap.b, {
+           className: "AchievementRowIcon",
+           scope: op.scope,
+ ... (23 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L19` → after: `L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/281.js#L140) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/281.js#L19)

```diff
-       return !!dT() && Buffer.isBuffer(TT)
+       return `AchievementDifficulty-${pp}`
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L21-L37` → after: `L142-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L142-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/281.js#L142-L163) · [Before (L21-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/281.js#L21-L37)

```diff
-     var YT = NT(40799).b,
-       GT = NT(40802).c,
-       oT = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
-     wT.b = function(TT) {
-       if (!yT(TT) && !rT(TT) && !xT(TT)) throw new TypeError(oT);
-       var wT = !1,
-         NT = !1;
-       yT(TT) ? wT = !0 : rT(TT) && (NT = !0, TT = new Uint8Array(TT));
-       var dT, YT, VT, hT = new GT(TT),
-         mT = hT.maxCompressedLength();
-       if (wT ? (dT = new Uint8Array(mT), VT = hT.compressToBuffer(dT)) : NT ? (dT = new ArrayBuffer(mT), YT = new Uint8Array(dT), VT = hT.compressToBuffer(YT)) : (dT = Buffer.alloc(mT), VT = hT.compressToBuffer(dT)), !dT.slice) {
-         var WT = new Uint8Array(Array.prototype.slice.call(dT, 0, VT));
-         if (wT) return WT;
-         if (NT) return WT.buffer;
-         throw new Error("Not implemented")
-       }
- ... (1 more removed lines; see GitHub link above)
+ 
+     function ap(pp) {
+       let {
+         difficulty: op,
+         labelShown: gp = !0
+       } = pp;
+       const {
+         t: ap
+       } = (0, Tp.D)(), Bp = Zp.c.indexOf(op) + 1;
+       return (0, Op.jsxs)("span", {
+         className: `AchievementDifficultyPips ${Dp(op)}`,
+         children: [(0, Op.jsx)("span", {
+           className: "AchievementDifficultyPipRow",
+           "aria-hidden": !0,
+           children: Zp.c.map(((pp, op) => (0, Op.jsx)("span", {
+             className: op < Bp ? "AchievementDifficultyPip Filled" : "AchievementDifficultyPip"
+ ... (6 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L40-L41` → after: `L166-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L166-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/281.js#L166-L181) · [Before (L40-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/281.js#L40-L41)

```diff
-   40802: (TT, wT) => {
-     var NT = new Array(15);
+   41056: (pp, op, gp) => {
+     gp.d(op, {
+       b: () => Up
+     });
+     var Zp = gp(64),
+       Tp = gp(1396),
+       zp = gp.n(Tp),
+       Op = gp(41060),
+       Dp = gp(4400),
+       ap = gp(4406);
+     const Bp = new Map([
+       [ap.kb, () => gp.e(348).then((() => gp(54241))).then((pp => pp.default))]
+     ]);
+     var Ip = gp(1875),
+       lp = gp(1620);
+     const bp = new Map;
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L43-L44` → after: `L183-L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L183-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/281.js#L183-L202) · [Before (L43-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/281.js#L43-L44)

```diff
-     function dT(TT, wT) {
-       return 506832829 * TT >>> wT
+     function jp(pp) {
+       var op;
+       const [gp, Tp] = (0, Zp.useState)(null);
+       return (0, Zp.useEffect)((() => {
+         if (null === pp || bp.has(pp) || ! function(pp) {
+             return Bp.has(pp)
+           }(pp)) return;
+         let op = !0;
+         return async function(pp) {
+           const op = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Bp).get(pp);
+           return op ? op().catch((op => (console.error(`Failed to load achievement art for ${pp}`, op), null))) : null
+         }(pp).then((gp => {
+           null !== gp && (bp.set(pp, gp), op && Tp({
+             scope: pp,
+             art: gp
+           }))
+ ... (4 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L47-L49` → after: `L207-L310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L207-L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/281.js#L207-L310) · [Before (L47-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/281.js#L47-L49)

```diff
-     function yT(TT, wT) {
-       return TT[wT] + (TT[wT + 1] << 8) + (TT[wT + 2] << 16) + (TT[wT + 3] << 24)
-     }
+     function ip(pp) {
+       let {
+         src: op,
+         silhouette: gp
+       } = pp;
+       const [Tp] = (0, Zp.useState)((() => Cp++)), [zp, Op] = (0, Zp.useState)(!1);
+       if (zp) return null;
+       const Dp = `AchievementArtOutline${Tp}${gp?"Silhouette":""}`;
+       return (0, lp.jsxs)("svg", {
+         className: "AchievementIconArt",
+         viewBox: "-8 -8 144 144",
+         children: [(0, lp.jsxs)("filter", {
+           id: Dp,
+           colorInterpolationFilters: "sRGB",
+           children: [(0, lp.jsx)("feComponentTransfer", {
+             in: gp ? "SourceAlpha" : "SourceGraphic",
+ ... (88 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L51-L52` → after: `L312-L346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L312-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/281.js#L312-L346) · [Before (L51-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/281.js#L51-L52)

```diff
-     function rT(TT, wT, NT) {
-       return TT[wT] === TT[NT] && TT[wT + 1] === TT[NT + 1] && TT[wT + 2] === TT[NT + 2] && TT[wT + 3] === TT[NT + 3]
+     function Dp(pp) {
+       let {
+         value: op,
+         target: gp,
+         compact: Zp = !1
+       } = pp;
+       const {
+         t: Dp,
+         selectedLanguage: ap
+       } = (0, zp.D)(), Bp = Dp("achievements:progress", {
+         value: op.toLocaleString(ap.code),
+         target: gp.toLocaleString(ap.code)
+       });
+       return (0, Op.jsxs)("div", {
+         className: Tp()("AchievementProgress", {
+           Compact: Zp
+ ... (19 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L55-L60` → after: `L362-L372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L362-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/281.js#L362-L372) · [Before (L55-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/281.js#L55-L60)

```diff
-     function xT(TT, wT, NT, dT, yT) {
-       return NT <= 60 ? (dT[yT] = NT - 1 << 2, yT += 1) : NT < 256 ? (dT[yT] = 240, dT[yT + 1] = NT - 1, yT += 2) : (dT[yT] = 244, dT[yT + 1] = NT - 1 & 255, dT[yT + 2] = NT - 1 >>> 8, yT += 3),
-         function(TT, wT, NT, dT, yT) {
-           var rT;
-           for (rT = 0; rT < yT; rT++) NT[dT + rT] = TT[wT + rT]
-         }(TT, wT, dT, yT, NT), yT + NT
+     function lp(pp) {
+       switch (pp.kind) {
+         case "unlock":
+           return [pp.event.key];
+         case "moreUnlocks":
+           return pp.events.map((pp => pp.key));
+         case "backfill":
+           return pp.backfill.keys;
+         case "claimed":
+           return pp.claimed.keys
+       }
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L63-L65` → after: `L375-L402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L375-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/281.js#L375-L402) · [Before (L63-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/281.js#L63-L65)

```diff
-     function YT(TT, wT, NT, dT) {
-       return dT < 12 && NT < 2048 ? (TT[wT] = 1 + (dT - 4 << 2) + (NT >>> 8 << 5), TT[wT + 1] = 255 & NT, wT + 2) : (TT[wT] = 2 + (dT - 1 << 2), TT[wT + 1] = 255 & NT, TT[wT + 2] = NT >>> 8, wT + 3)
-     }
+     function bp(pp, op) {
+       return "moreUnlocks" === pp.kind && "moreUnlocks" === op.kind ? {
+         kind: "moreUnlocks",
+         events: [...pp.events, ...op.events]
+       } : "claimed" === pp.kind && "claimed" === op.kind ? {
+         kind: "claimed",
+         claimed: (0, Ip.e)(pp.claimed, op.claimed)
+       } : null
+     }
+     var jp = gp(2186),
+       qp = (gp(41039), gp(1396)),
+       Cp = gp.n(qp),
+       ip = gp(133),
+       Up = gp(4400),
+       rp = gp(41060),
+       dp = gp(4406),
+ ... (12 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L67-L69` → after: `L404-L442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L404-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/281.js#L404-L442) · [Before (L67-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/281.js#L67-L69)

```diff
-     function GT(TT, wT, NT, dT) {
-       for (; dT >= 68;) wT = YT(TT, wT, NT, 64), dT -= 64;
-       return dT > 64 && (wT = YT(TT, wT, NT, 60), dT -= 60), YT(TT, wT, NT, dT)
+     function np(pp, op) {
+       var gp;
+       const Zp = null !== (gp = (0, ip.b)(op.companions, pp)) && void 0 !== gp ? gp : null,
+         Tp = (0, Lp.c)(op, pp);
+       if (Tp) {
+         const {
+           scope: op,
+           id: gp,
+           title: zp,
+           description: Op,
+           gameName: Dp
+         } = Tp;
+         return {
+           key: pp,
+           scope: op,
+           id: gp,
+ ... (23 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L72-L105` → after: `L445-L446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L445-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/281.js#L445-L446) · [Before (L72-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/281.js#L72-L105)

```diff
-     function oT(TT, wT, YT, oT, VT) {
-       for (var hT = 1; 1 << hT <= YT && hT <= 14;) hT += 1;
-       var mT = 32 - (hT -= 1);
-       "undefined" === typeof NT[hT] && (NT[hT] = new Uint16Array(1 << hT));
-       var WT, BT = NT[hT];
-       for (WT = 0; WT < BT.length; WT++) BT[WT] = 0;
-       var FT, RT, ST, AT, DT, MT, uT, fT, kT, XT, UT = wT + YT,
-         lT = wT,
-         bT = wT,
-         gT = !0;
-       if (YT >= 15)
-         for (FT = UT - 15, ST = dT(yT(TT, wT += 1), mT); gT;) {
-           MT = 32, AT = wT;
-           do {
-             if (RT = ST, uT = MT >>> 5, MT += 1, AT = (wT = AT) + uT, wT > FT) {
-               gT = !1;
- ... (18 more removed lines; see GitHub link above)
+     function Xp(pp) {
+       return pp.reduce(((pp, op) => dp.c.indexOf(op.difficulty) > dp.c.indexOf(pp.difficulty) ? op : pp))
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L109` → after: `L450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/281.js#L450) · [Before (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/281.js#L109)

```diff
-       this.array = TT
+       return pp.filter((pp => null !== pp && "" !== pp)).join(" \xb7 ")
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L131-L133` → after: `L453-L523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L453-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/281.js#L453-L523) · [Before (L131-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/281.js#L131-L133)

```diff
-     function dT(TT, wT, NT, dT, yT) {
-       var rT;
-       for (rT = 0; rT < yT; rT++) NT[dT + rT] = TT[wT + rT]
+     function Wp(pp, op, gp, Zp, Tp, zp) {
+       const Op = Zp.length.toLocaleString(op);
+       if ("claimed" === gp.kind) {
+         const Tp = mp((0, Jp.F)(pp, op, gp.claimed.xp, gp.claimed.rewards)),
+           zp = "" === Tp ? null : Tp;
+         return 1 === Zp.length ? {
+           name: Zp[0].title,
+           happened: pp("achievements:toastClaimedOne"),
+           gains: zp,
+           description: null
+         } : {
+           name: pp("achievements:toastClaimedMany", {
+             count: Op
+           }),
+           happened: null,
+           gains: zp,
+ ... (55 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L136-L138` → after: `L526-L527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L526-L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/281.js#L526-L527) · [Before (L136-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/281.js#L136-L138)

```diff
-     function yT(TT, wT, NT, dT) {
-       var yT;
-       for (yT = 0; yT < dT; yT++) TT[wT + yT] = TT[wT - NT + yT]
+     function cp(pp, op) {
+       return "claimed" !== pp.kind && lp(pp).some((pp => op.claimable.includes(pp)))
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L142` → after: `L531-L538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L531-L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/281.js#L531-L538) · [Before (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/281.js#L142)

```diff
-       this.array = TT, this.pos = 0
+       const op = function(pp, op) {
+         const gp = lp(pp).flatMap((pp => {
+           var gp;
+           return op.claimable.includes(pp) && null !== (gp = np(pp, op)) && void 0 !== gp ? gp : []
+         }));
+         return gp.length > 0 ? Xp(gp).key : null
+       }(pp, ap.achievementClientState.getSnapshot());
+       null !== op && (0, Fp.h)(op), Op.b.openPage(Tp.D)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L144-L182` → after: `L540-L556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L540-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/281.js#L540-L556) · [Before (L144-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/281.js#L144-L182)

```diff
-     rT.prototype.readUncompressedLength = function() {
-       for (var TT, wT, NT = 0, dT = 0; dT < 32 && this.pos < this.array.length;) {
-         if (TT = this.array[this.pos], this.pos += 1, (wT = 127 & TT) << dT >>> dT !== wT) return -1;
-         if (NT |= wT << dT, TT < 128) return NT;
-         dT += 7
-       }
-       return -1
-     }, rT.prototype.uncompressToBuffer = function(TT) {
-       for (var wT, rT, xT, YT, GT = this.array, oT = GT.length, VT = this.pos, hT = 0; VT < GT.length;)
-         if (wT = GT[VT], VT += 1, 0 === (3 & wT)) {
-           if ((rT = 1 + (wT >>> 2)) > 60) {
-             if (VT + 3 >= oT) return !1;
-             xT = rT - 60, rT = 1 + ((rT = GT[VT] + (GT[VT + 1] << 8) + (GT[VT + 2] << 16) + (GT[VT + 3] << 24)) & NT[xT]), VT += xT
-           }
-           if (VT + rT > oT) return !1;
-           dT(GT, VT, TT, hT, rT), VT += rT, hT += rT
- ... (23 more removed lines; see GitHub link above)
+     var wp = gp(4390);
+     (0, jp.h)({
+       View: function(pp) {
+         let {
+           toastKey: op,
+           card: gp,
+           showKeys: Tp,
+           hide: zp
+         } = pp;
+         const {
+           t: Op,
+           selectedLanguage: Dp
+         } = (0, Vp.D)(), ap = (0, Rp.f)(), Ip = cp(gp, ap);
+         (0, Zp.useEffect)((() => {
+           Tp && Ip && Bp.i.noteActionShown(op, Sp.J)
+         }), [op, gp, Tp, Ip]);
+ ... (1 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L184-L187` → after: `L558-L672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L558-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/281.js#L558-L672) · [Before (L184-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/281.js#L184-L187)

```diff
-           try {
-             rT = new yT.Blob([TT])
-           } catch (oT) {
-             (rT = new(yT.BlobBuilder || yT.WebKitBlobBuilder || yT.MozBlobBuilder || yT.MSBlobBuilder)).append(TT), rT = rT.getBlob()
+           return null !== (op = np(pp, ap)) && void 0 !== op ? op : []
+         }));
+         if (0 === bp.length) return null;
+         const jp = Xp(bp),
+           {
+             name: qp,
+             happened: ip,
+             gains: Up,
+             description: rp
+           } = Wp(Op, Dp.code, gp, bp, ap, Ip);
+         return (0, Mp.jsxs)(kp.e, {
+           className: Cp()("NotificationToastNamed AchievementNotificationToast", (0, sp.h)(jp.difficulty)),
+           children: [(0, Mp.jsx)("div", {
+             className: "NotificationToastIcon",
+             children: (0, Mp.jsx)(yp.b, {
+               className: "AchievementNotificationToastIcon",
+ ... (99 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L189-L194` → after: `L674-L684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L674-L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/281.js#L674-L684) · [Before (L189-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/281.js#L189-L194)

```diff
-           var xT = yT.URL || yT.webkitURL,
-             YT = xT.createObjectURL(rT),
-             GT = new yT[wT](YT, NT);
-           return xT.revokeObjectURL(YT), GT
-         } catch (oT) {
-           return new yT[wT]("data:application/javascript,".concat(encodeURIComponent(TT)), NT)
+       }
+       getCards() {
+         return [...this.getShownCards(), ...this.waiting]
+       }
+       getShownCards() {
+         return Bp.i.getToasts().flatMap((pp => "achievement" === pp.kind ? [pp.card] : []))
+       }
+       enqueue(pp) {
+         for (const [op, gp] of this.waiting.entries()) {
+           const Zp = bp(gp, pp);
+           if (Zp) return void(this.waiting[op] = Zp)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L196-L198` → after: `L686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/281.js#L686) · [Before (L196-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/281.js#L196-L198)

```diff
-       } catch (oT) {
-         if (!dT) throw Error("Inline worker is not supported");
-         return new yT[wT](dT, NT)
+         this.waiting.push(pp), this.feed()
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L200-L236` → after: `L688-L700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L688-L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/281.js#L688-L700) · [Before (L200-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/281.js#L200-L236)

```diff
-     }
-   },
-   40963: (TT, wT, NT) => {
-     NT.d(wT, {
-       d: () => rT,
-       f: () => yT,
-       g: () => oT,
-       i: () => WT,
-       j: () => xT,
-       m: () => BT
-     });
-     var dT = NT(40970);
-     const yT = [96e3, 88200, 64e3, 48e3, 44100, 32e3, 24e3, 22050, 16e3, 12e3, 11025, 8e3, 7350],
-       rT = [-1, 1, 2, 3, 4, 5, 6, 8],
-       xT = TT => {
-         if (!TT || TT.byteLength < 2) throw new TypeError("AAC description must be at least 2 bytes long.");
- ... (21 more removed lines; see GitHub link above)
+       scheduleFeed() {
+         this.isFeedScheduled || (this.isFeedScheduled = !0, queueMicrotask((() => {
+           this.isFeedScheduled = !1, this.feed()
+         })))
+       }
+       feed() {
+         if (!this.isHeld && (this.waiting = this.waiting.filter((pp => !Bp.i.joinAchievement((op => bp(op, pp))))), !this.options.isAchievementsMenuOpen()))
+           for (; this.waiting.length > 0 && Bp.i.hasRoomForAchievement() && this.getShownCards().length < this.options.getShownLimit();) {
+             const [pp, ...op] = this.waiting;
+             this.waiting = op, Bp.i.showAchievement("moreUnlocks" === pp.kind && 1 === pp.events.length ? {
+               kind: "unlock",
+               event: pp.events[0]
+             } : pp)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L304` → after: `L722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/281.js#L722) · [Before (L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/281.js#L304)

```diff
-   40970: (TT, wT, NT) => {
+   43322: (pp, op, gp) => {
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L306` → after: `L724-L726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L724-L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/281.js#L724-L726) · [Before (L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/281.js#L306)

```diff
-       e: () => dT
+       e: () => lp,
+       f: () => Bp,
+       j: () => jp
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L308` → after: `L728-L756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L728-L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/281.js#L728-L756) · [Before (L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/281.js#L308)

```diff
-     class dT {
+     var Zp = gp(64),
+       Tp = gp(43290);
+ 
+     function zp(pp) {
+       let {
+         achRarities: op
+       } = pp;
+       return new Map(Object.entries(op).map((pp => {
+         let [op, {
+           achPercent: gp,
+           achTier: Zp
+         }] = pp;
+         return [op, {
+           percent: gp,
+           tier: Zp
+         }]
+ ... (13 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L310-L320` → after: `L758-L759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L758-L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/281.js#L758-L759) · [Before (L310-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/281.js#L310-L320)

```diff
-         this.bytes = TT, this.pos = 0
-       }
-       seekToByte(TT) {
-         this.pos = 8 * TT
-       }
-       readBit() {
-         const TT = Math.floor(this.pos / 8),
-           wT = this.bytes[TT] ?? 0,
-           NT = 7 - (7 & this.pos),
-           dT = (wT & 1 << NT) >> NT;
-         return this.pos++, dT
+         let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
+         this.fetchRarities = pp, this.now = op, this.rarities = new Map, this.listeners = new Set, this.fetchedAtMs = null, this.fetching = !1, this.mocked = !1
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L322-L326` → after: `L761-L762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L761-L762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/281.js#L761-L762) · [Before (L322-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/281.js#L322-L326)

```diff
-       readBits(TT) {
-         if (1 === TT) return this.readBit();
-         let wT = 0;
-         for (let NT = 0; NT < TT; NT++) wT <<= 1, wT |= this.readBit();
-         return wT
+       get() {
+         return this.rarities
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L328-L334` → after: `L764-L766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L764-L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/281.js#L764-L766) · [Before (L328-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/281.js#L328-L334)

```diff
-       writeBits(TT, wT) {
-         const NT = this.pos + TT;
-         for (let dT = this.pos; dT < NT; dT++) {
-           const TT = Math.floor(dT / 8);
-           let yT = this.bytes[TT];
-           const rT = 7 - (7 & dT);
-           yT &= ~(1 << rT), yT |= (wT & 1 << NT - dT - 1) >> NT - dT - 1 << rT, this.bytes[TT] = yT
+       subscribe(pp) {
+         return this.listeners.add(pp), () => {
+           this.listeners.delete(pp)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L338-L342` → after: `L769-L777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L769-L777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/281.js#L769-L777) · [Before (L338-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/281.js#L338-L342)

```diff
-       copyBits(TT, wT) {
-         let NT = 0;
-         for (; NT < TT - 7; NT += 8) this.writeBits(8, wT.readBits(8));
-         const dT = TT - NT;
-         dT > 0 && this.writeBits(dT, wT.readBits(dT))
+       load() {
+         const pp = this.now();
+         this.mocked || this.fetching || null !== this.fetchedAtMs && pp - this.fetchedAtMs < 6e5 || (this.fetching = !0, this.fetchedAtMs = pp, this.fetchRarities().then((pp => {
+           this.mocked || this.set(zp(pp))
+         }), (pp => {
+           console.error("Failed to load achievement rarities", pp)
+         })).finally((() => {
+           this.fetching = !1
+         })))
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L344-L348` → after: `L779-L780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L779-L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/281.js#L779-L780) · [Before (L344-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/281.js#L344-L348)

```diff
-       readAlignedByte() {
-         if (this.pos % 8 !== 0) throw new Error("Bitstream is not byte-aligned.");
-         const TT = this.pos / 8,
-           wT = this.bytes[TT] ?? 0;
-         return this.pos += 8, wT
+       setMock(pp) {
+         this.mocked = !0, this.set(zp(pp))
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L350-L358` → after: `L782-L784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L782-L784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/281.js#L782-L784) · [Before (L350-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/281.js#L350-L358)

```diff
-       skipBits(TT) {
-         this.pos += TT
-       }
-       getBitsLeft() {
-         return 8 * this.bytes.length - this.pos
-       }
-       clone() {
-         const TT = new dT(this.bytes);
-         return TT.pos = this.pos, TT
+       set(pp) {
+         this.rarities = pp;
+         for (const op of this.listeners) op()
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L362` → after: `L807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/281.js#L807) · [Before (L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/281.js#L362)

```diff
-   40986: (TT, wT, NT) => {
+   41077: (pp, op, gp) => {
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L364` → after: `L809-L815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L809-L815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/281.js#L809-L815) · [Before (L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/281.js#L364)

```diff
-       b: () => HT,
+       A: () => Sp,
+       C: () => Cp,
+       D: () => Bp,
+       F: () => bp,
+       H: () => jp,
+       L: () => lp,
+       P: () => Fp,
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L367` → after: `L818-L819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L818-L819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/281.js#L818-L819) · [Before (L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/281.js#L367)

```diff
-       k: () => IT,
+       j: () => ap,
+       l: () => Up,
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L369-L392` → after: `L821-L825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L821-L825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/281.js#L821-L825) · [Before (L369-L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/281.js#L369-L392)

```diff
-       s: () => nT,
-       w: () => Bw,
-       y: () => ST,
-       z: () => AT,
-       A: () => tT,
-       E: () => uT,
-       I: () => PT,
-       K: () => ZT,
-       Q: () => pT,
-       M: () => DT,
-       R: () => bT,
-       S: () => BT,
-       V: () => lT,
-       Z: () => sT,
-       $: () => mT,
-       bb: () => WT,
- ... (8 more removed lines; see GitHub link above)
+       p: () => Rp,
+       q: () => rp,
+       t: () => dp,
+       v: () => Op,
+       z: () => ip
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L394-L421` → after: `L827-L942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L827-L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/281.js#L827-L942) · [Before (L394-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/281.js#L394-L421)

```diff
-     var dT = NT(40979),
-       yT = NT(40946),
-       rT = NT(40989);
-     const xT = [48e3, 44100, 32e3],
-       YT = [24e3, 22050, 16e3];
-     var GT, oT, VT = NT(40970),
-       hT = NT(40993);
-     ! function(TT) {
-       TT[TT.NON_IDR_SLICE = 1] = "NON_IDR_SLICE", TT[TT.SLICE_DPA = 2] = "SLICE_DPA", TT[TT.SLICE_DPB = 3] = "SLICE_DPB", TT[TT.SLICE_DPC = 4] = "SLICE_DPC", TT[TT.IDR = 5] = "IDR", TT[TT.SEI = 6] = "SEI", TT[TT.SPS = 7] = "SPS", TT[TT.PPS = 8] = "PPS", TT[TT.AUD = 9] = "AUD", TT … [truncated]
-     }(GT || (GT = {})),
-     function(TT) {
-       TT[TT.RASL_N = 8] = "RASL_N", TT[TT.RASL_R = 9] = "RASL_R", TT[TT.BLA_W_LP = 16] = "BLA_W_LP", TT[TT.RSV_IRAP_VCL23 = 23] = "RSV_IRAP_VCL23", TT[TT.VPS_NUT = 32] = "VPS_NUT", TT[TT.SPS_NUT = 33] = "SPS_NUT", TT[TT.PPS_NUT = 34] = "PPS_NUT", TT[TT.AUD_NUT = 35] = "AUD_NUT",  … [truncated]
-     }(oT || (oT = {}));
-     const mT = function*(TT) {
-         let wT = 0,
-           NT = -1;
- ... (12 more removed lines; see GitHub link above)
+     var Zp = gp(4406),
+       Tp = gp(4400),
+       zp = gp(5001);
+ 
+     function Op(pp, op) {
+       return pp(`achievements:set_${op}`)
+     }
+     const Dp = {
+       anyLobby: "achievements:countsInAnyLobby",
+       publicLobbies: "achievements:countsInPublicLobbies",
+       publicGames: "achievements:countsInPublicGames",
+       publicNonCreativeGames: "achievements:countsInPublicNonCreativeGames",
+       publicGameVisits: "achievements:countsInPublicGameVisits",
+       publicGamesPlayed: "achievements:countsInPublicGamesPlayed",
+       everywhere: "achievements:countsEverywhere"
+     };
+ ... (100 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L423-L6772` → after: `L944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/281.js#L944) · [Before (L423-L6772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/281.js#L423-L6772)

```diff
-       },
-       WT = function*(TT, wT) {
-         let NT = 0;
-         const dT = new DataView(TT.buffer, TT.byteOffset, TT.byteLength);
-         for (; NT + wT <= TT.length;) {
-           let TT;
-           1 === wT ? TT = dT.getUint8(NT) : 2 === wT ? TT = dT.getUint16(NT, !1) : 3 === wT ? TT = (0, yT.tb)(dT, NT, !1) : ((0, yT.P)(4 === wT), TT = dT.getUint32(NT, !1)), NT += wT, yield {
-             offset: NT,
-             length: TT
-           }, NT += TT
-         }
-       },
-       BT = TT => 31 & TT,
-       FT = TT => {
-         const wT = [],
-           NT = TT.length;
- ... (6334 more removed lines; see GitHub link above)
+       })
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L6774-L7308` → after: `L946-L952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L946-L952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/281.js#L946-L952) · [Before (L6774-L7308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/281.js#L6774-L7308)

```diff
-     const hT = ["I420", "I420P10", "I420P12", "I420A", "I420AP10", "I420AP12", "I422", "I422P10", "I422P12", "I422A", "I422AP10", "I422AP12", "I444", "I444P10", "I444P12", "I444A", "I444AP10", "I444AP12", "NV12", "RGBA", "RGBX", "BGRA", "BGRX"],
-       mT = new Set(hT);
-     class WT {
-       get codedWidth() {
-         return this.visibleRect.width
-       }
-       get codedHeight() {
-         return this.visibleRect.height
-       }
-       get displayWidth() {
-         return this.rotation % 180 === 0 ? this.squarePixelWidth : this.squarePixelHeight
-       }
-       get displayHeight() {
-         return this.rotation % 180 === 0 ? this.squarePixelHeight : this.squarePixelWidth
-       }
-       get microsecondTimestamp() {
- ... (519 more removed lines; see GitHub link above)
+ 
+     function Vp(pp, op) {
+       return new Date(1e3 * op).toLocaleDateString(pp, {
+         day: "numeric",
+         month: "short",
+         year: "numeric"
+       })
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L7310-L7362` → after: `L954-L960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L954-L960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/281.js#L954-L960) · [Before (L7310-L7362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/281.js#L7310-L7362)

```diff
-     const BT = [],
-       FT = [];
-     let RT = 0;
-     const ST = (TT, wT) => {
-       for (const dT of FT)
-         if (dT.canvas.width === TT && dT.canvas.height === wT) return dT.age = RT++, {
-           canvas: dT.canvas,
-           context: dT.context,
-           isNew: !1
-         };
-       let NT;
-       if ("undefined" !== typeof OffscreenCanvas) NT = new OffscreenCanvas(TT, wT);
-       else {
-         if ("undefined" === typeof window || "undefined" === typeof document) throw new Error("Cannot transform VideoSamples in this environment. Either run in an environment with OffscreenCanvas or HTMLCanvasElement, or supply a custom VideoSample transformer using registerVideo … [truncated]
-         NT = document.createElement("canvas"), NT.width = TT, NT.height = wT
-       }
- ... (37 more removed lines; see GitHub link above)
+ 
+     function vp(pp, op) {
+       return new Date(op).toLocaleDateString(pp, {
+         month: "short",
+         year: "numeric",
+         timeZone: "UTC"
+       })
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L7364-L7580` → after: `L962-L966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L962-L966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/281.js#L962-L966) · [Before (L7364-L7580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/281.js#L7364-L7580)

```diff
-     const DT = TT => "undefined" !== typeof VideoFrame && TT instanceof VideoFrame,
-       MT = (TT, wT, NT) => {
-         const yT = Math.min(TT.left, wT),
-           rT = Math.min(TT.top, NT),
-           xT = Math.min(TT.width, wT - yT),
-           YT = Math.min(TT.height, NT - rT);
-         return (0, dT.P)(xT >= 0), (0, dT.P)(YT >= 0), {
-           left: yT,
-           top: rT,
-           width: xT,
-           height: YT
-         }
-       },
-       uT = (TT, wT) => {
-         if (!TT || "object" !== typeof TT) throw new TypeError(wT + "crop, when provided, must be an object.");
-         if (!Number.isInteger(TT.left) || TT.left < 0) throw new TypeError(wT + "crop.left must be a non-negative integer.");
- ... (201 more removed lines; see GitHub link above)
+ 
+     function Sp(pp, op, gp) {
+       return pp(`achievements:timeLeft_${gp.unit}`, {
+         count: gp.count.toLocaleString(op)
+       })
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L7582-L7913` → after: `L968-L972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L968-L972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/281.js#L968-L972) · [Before (L7582-L7913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/281.js#L7582-L7913)

```diff
-     class ET {
-       get microsecondTimestamp() {
-         return Math.trunc(dT.w * this.timestamp)
-       }
-       get microsecondDuration() {
-         return Math.trunc(dT.w * this.duration)
-       }
-       constructor(TT) {
-         if (this._closed = !1, PT(TT)) {
-           if (null === TT.format) throw new TypeError("AudioData with null format is not supported.");
-           this._data = TT, this.format = TT.format, this.sampleRate = TT.sampleRate, this.numberOfFrames = TT.numberOfFrames, this.numberOfChannels = TT.numberOfChannels, this.timestamp = TT.timestamp / 1e6, this.duration = TT.numberOfFrames / TT.sampleRate
-         } else if (TT instanceof LT) {
-           if (this._data = TT, TT._referenceCount++, this.format = TT.getFormat(), !eT.has(this.format)) throw new TypeError("getFormat() must return an AudioSampleFormat.");
-           if (this.sampleRate = TT.getSampleRate(), !Number.isInteger(this.sampleRate) || this.sampleRate <= 0) throw new TypeError("getSampleRate() must return a positive integer.");
-           if (this.numberOfFrames = TT.getNumberOfFrames(), !Number.isInteger(this.numberOfFrames) || this.numberOfFrames < 0) throw new TypeError("getNumberOfFrames() must return a non-negative integer.");
-           if (this.numberOfChannels = TT.getNumberOfChannels(), !Number.isInteger(this.numberOfChannels) || this.numberOfChannels <= 0) throw new TypeError("getNumberOfChannels() must return a positive integer.");
- ... (316 more removed lines; see GitHub link above)
+ 
+     function Rp(pp, op, gp) {
+       return pp("achievements:endsIn", {
+         time: Sp(pp, op, gp)
+       })
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L7915-L8069` → after: `L974-L985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L974-L985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/281.js#L974-L985) · [Before (L7915-L8069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/281.js#L7915-L8069)

```diff
-     const iT = TT => {
-         switch (TT) {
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
- ... (139 more removed lines; see GitHub link above)
+ 
+     function Fp(pp, op, gp) {
+       return pp("achievements:levelProgress", {
+         value: gp.xpIntoLevel.toLocaleString(op),
+         target: gp.xpForNextLevel.toLocaleString(op),
+         next: (gp.level + 1).toLocaleString(op)
+       })
+     }
+   },
+   41039: (pp, op, gp) => {
+     const Zp = JSON.parse('{"achievements":{"tab":"Achievements","accountLevel":"Account Level {{level}}","levelProgress":"{{value}}/{{target}} XP to Account Level {{next}}","xp":"{{xp}} XP","seasonPassXp":"+{{xp}} Block Pass XP","reward_coins_one":"{{count}} coin","reward_coins_ … [truncated]
+     (0, gp(1521).c)(Zp)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L8071` → after: `L987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/281.js#L987) · [Before (L8071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/281.js#L8071)

```diff
-   41002: (TT, wT, NT) => {
+   43438: (pp, op, gp) => {
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L8073-L8076` → after: `L989-L991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L989-L991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/281.js#L989-L991) · [Before (L8073-L8076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/281.js#L8073-L8076)

```diff
-       b: () => xT,
-       d: () => oT,
-       e: () => rT,
-       i: () => GT
+       c: () => Dp,
+       g: () => Op,
+       h: () => zp
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L8078-L8117` → after: `L993-L999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L993-L999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/281.js#L993-L999) · [Before (L8078-L8117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/281.js#L8078-L8117)

```diff
-     const dT = /(?:(.+?)\n)?((?:\d{2}:)?\d{2}:\d{2}.\d{3})\s+-->\s+((?:\d{2}:)?\d{2}:\d{2}.\d{3})/g,
-       yT = /^WEBVTT(.|\n)*?\n{2}/,
-       rT = /<(?:(\d{2}):)?(\d{2}):(\d{2}).(\d{3})>/g;
-     class xT {
-       constructor(TT) {
-         this.preambleText = null, this.preambleEmitted = !1, this.options = TT
-       }
-       parse(TT) {
-         let wT;
-         if (TT = TT.replaceAll("\r\n", "\n").replaceAll("\r", "\n"), dT.lastIndex = 0, !this.preambleText) {
-           if (!yT.test(TT)) throw new Error("WebVTT preamble incorrect.");
-           wT = dT.exec(TT);
-           const NT = TT.slice(0, wT?.index ?? TT.length).trimEnd();
-           if (!NT) throw new Error("No WebVTT preamble provided.");
-           this.preambleText = NT, wT && (TT = TT.slice(wT.index), dT.lastIndex = 0)
-         }
- ... (24 more removed lines; see GitHub link above)
+     const Zp = 5e3;
+     let Tp = null;
+ 
+     function zp(pp) {
+       Tp = {
+         key: pp,
+         atMs: performance.now()
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L8120-L8132` → after: `L1002-L1009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R1002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L1002-L1009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/281.js#L1002-L1009) · [Before (L8120-L8132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/281.js#L8120-L8132)

```diff
-     const YT = /(?:(\d{2}):)?(\d{2}):(\d{2}).(\d{3})/,
-       GT = TT => {
-         const wT = YT.exec(TT);
-         if (!wT) throw new Error("Expected match.");
-         return 36e5 * Number(wT[1] || "0") + 6e4 * Number(wT[2]) + 1e3 * Number(wT[3]) + Number(wT[4])
-       },
-       oT = TT => {
-         const wT = Math.floor(TT / 36e5),
-           NT = Math.floor(TT % 36e5 / 6e4),
-           dT = Math.floor(TT % 6e4 / 1e3),
-           yT = TT % 1e3;
-         return wT.toString().padStart(2, "0") + ":" + NT.toString().padStart(2, "0") + ":" + dT.toString().padStart(2, "0") + "." + yT.toString().padStart(3, "0")
-       }
+ 
+     function Op() {
+       return Tp && performance.now() - Tp.atMs < Zp ? Tp.key : null
+     }
+ 
+     function Dp() {
+       Tp = null
+     }
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L8134-L8135` → after: `L1011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R1011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L1011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/281.js#L1011) · [Before (L8134-L8135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/281.js#L8134-L8135)

```diff
-   41014: (TT, wT, NT) => {
-     var dT;
+   43411: (pp, op, gp) => {
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L8137-L8140` → after: `L1013-L1014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R1013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L1013-L1014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/281.js#L1013-L1014) · [Before (L8137-L8140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/281.js#L8137-L8140)

```diff
-       e: () => oT,
-       h: () => VT,
-       l: () => mT,
-       n: () => xT
+       c: () => Op,
+       d: () => zp
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L8142-L8160` → after: `L1016-L1022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R1016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L1016-L1022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/281.js#L1016-L1022) · [Before (L8142-L8160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/281.js#L8142-L8160)

```diff
-     var yT = NT(41016),
-       rT = NT(40946);
-     "undefined" !== typeof(dT || (dT = NT.t(yT, 2))) && (dT || (dT = NT.t(yT, 2)));
-     class xT extends rT.j {
-       constructor() {
-         super(...arguments), this._writerAcquired = !1, this._monotonicity = null, this.onwrite = null
-       }
-       _setMonotonicity(TT) {
-         !1 !== this._monotonicity && (this._monotonicity = TT)
-       }
-       _dispatchWrite(TT, wT) {
-         this.onwrite?.(TT, wT), this._emit("write", {
-           start: TT,
-           end: wT
-         })
-       }
- ... (3 more removed lines; see GitHub link above)
+     var Zp = gp(4400);
+ 
+     function Tp(pp, op) {
+       let gp = 0;
+       for (const zp in pp.unlocks) {
+         var Tp;
+         (null === (Tp = (0, Zp.o)(zp)) || void 0 === Tp ? void 0 : Tp.scope) === op && gp++
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L8163-L8188` → after: `L1026-L1049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R1026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L1026-L1049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/281.js#L1026-L1049) · [Before (L8163-L8188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/281.js#L8163-L8188)

```diff
-     const YT = 65536,
-       GT = 2 ** 32;
-     class oT extends xT {
-       constructor() {
-         let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
-         if (super(), this.buffer = null, this._maxPos = 0, !TT || "object" !== typeof TT) throw new TypeError("BufferTarget options, when provided, must be an object.");
-         if (void 0 !== TT.onFinalize && "function" !== typeof TT.onFinalize) throw new TypeError("options.onFinalize, when provided, must be a function.");
-         if (this._options = TT, this._supportsResize = "resize" in new ArrayBuffer(0), this._supportsResize) try {
-           this._buffer = new ArrayBuffer(YT, {
-             maxByteLength: GT
-           })
-         } catch {
-           this._buffer = new ArrayBuffer(YT), this._supportsResize = !1
-         } else this._buffer = new ArrayBuffer(YT);
-         this._bytes = new Uint8Array(this._buffer)
-       }
- ... (10 more removed lines; see GitHub link above)
+ 
+     function zp(pp) {
+       const {
+         creatorSet: op
+       } = pp, gp = [];
+       if (op) {
+         const {
+           scope: zp,
+           name: Op
+         } = op.game, Dp = op.achievements.map((op => {
+           const gp = (0, Zp.h)(zp, op.id),
+             Tp = Object.hasOwn(pp.unlocks, gp) ? pp.unlocks[gp] : null,
+             Op = Object.hasOwn(pp.counters, gp) ? pp.counters[gp] : 0;
+           return {
+             key: gp,
+             scope: zp,
+ ... (8 more added lines; see GitHub link above)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L8190-L8232` → after: `L1051-L1059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R1051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L1051-L1059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/281.js#L1051-L1059) · [Before (L8190-L8232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/281.js#L8190-L8232)

```diff
-         }
-       }
-       _start() {}
-       _write(TT, wT) {
-         this._ensureSize(wT + TT.byteLength), this._bytes.set(TT, wT), this._maxPos = Math.max(this._maxPos, wT + TT.byteLength), this._dispatchWrite(wT, wT + TT.byteLength)
-       }
-       async _flush() {}
-       async _finalize() {
-         this.buffer = this._buffer.slice(0, this._maxPos), this._options.onFinalize && await this._options.onFinalize(this.buffer), this._emit("finalized")
-       }
-       async _close() {}
-       _getSlice(TT, wT) {
-         return this._bytes.slice(TT, wT)
-       }
-     }
-     class VT extends xT {
- ... (27 more removed lines; see GitHub link above)
+         }));
+         gp.push({
+           scope: zp,
+           name: Op,
+           current: !0,
+           unlocked: Tp(pp, zp),
+           total: Dp.length,
+           achievements: [...Dp.filter((pp => null !== pp.unlockedAt)), ...Dp.filter((pp => null === pp.unlockedAt))]
+         })
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L8235-L8239` → after: `L1071-L1079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R1071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L1071-L1079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/281.js#L1071-L1079) · [Before (L8235-L8239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/281.js#L8235-L8239)

```diff
-     class mT {
-       constructor(TT, wT) {
-         if (this.rootPath = TT, this.getTarget = wT, "string" !== typeof TT) throw new TypeError("rootPath must be a string.");
-         if ("function" !== typeof wT) throw new TypeError("getTarget must be a function.")
-       }
+ 
+     function Op(pp, op) {
+       const gp = (0, Zp.o)(op);
+       if (!gp || !(0, Zp.k)(gp.scope)) return null;
+       const [Tp] = zp(pp), Op = null !== Tp && void 0 !== Tp && Tp.current && Tp.scope === gp.scope ? Tp.achievements.find((pp => pp.key === op)) : void 0;
+       return Op ? {
+         ...Op,
+         gameName: Tp.name
+       } : null
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L8242` → after: `L1082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R1082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L1082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/281.js#L1082) · [Before (L8242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/281.js#L8242)

```diff
-   40993: (TT, wT, NT) => {
+   38460: (pp, op, gp) => {
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L8244` → after: `L1084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R1084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L1084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/281.js#L1084) · [Before (L8244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/281.js#L8244)

```diff
-       b: () => dT
+       c: () => Zp
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L8246` → after: `L1086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R1086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L1086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/281.js#L1086) · [Before (L8246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/281.js#L8246)

```diff
-     const dT = "Mediabunny v1.61.3"
+     const Zp = 10
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L8248-L8305` → after: `L1088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R1088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L1088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/281.js#L1088) · [Before (L8248-L8305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/281.js#L8248-L8305)

```diff
-   41005: (TT, wT, NT) => {
-     NT.d(wT, {
-       d: () => yT
-     });
-     var dT = NT(40946);
-     class yT {
-       constructor(TT, wT) {
-         if (this.finalized = !1, this.started = !1, this.pos = 0, this.trackedWrites = null, this.trackedStart = -1, this.trackedEnd = -1, TT._writerAcquired) throw new Error("Can't have multiple Writers for the same Target.");
-         this.target = TT, TT._setMonotonicity(wT), TT._writerAcquired = !0
-       }
-       start() {
-         (0, dT.P)(!this.started), this.target._start(), this.started = !0
-       }
-       write(TT) {
-         (0, dT.P)(this.started && !this.finalized), this.maybeTrackWrites(TT), this.target._write(TT, this.pos), this.pos += TT.byteLength
-       }
- ... (42 more removed lines; see GitHub link above)
+   43406: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/282.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/282.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70)

#### 1. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/282.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/282.js#L2)

```diff
- export const ids = [282];
+ export const ids = [279, 282];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/282.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/282.js#L4)

```diff
-   43354: (TT, wT, NT) => {
+   54237: (pp, op, gp) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L8-L9` → after: `L9-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L9-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/282.js#L9-L29) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/282.js#L8-L9)

```diff
-     var dT = NT(39531),
-       yT = NT.n(dT);
+     gp(41039);
+     var Zp = gp(64),
+       Tp = gp(1396),
+       zp = gp.n(Tp),
+       Op = gp(1362),
+       Dp = gp(41060),
+       ap = gp(43315),
+       Bp = gp(1521),
+       Ip = gp(43301),
+       lp = gp(1607),
+       bp = gp(1954),
+       jp = gp(1875),
+       qp = gp(43322),
+       Cp = gp(43388),
+       ip = (gp(43406), gp(4406)),
+       Up = gp(41056),
+ ... (5 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L11-L12` → after: `L31-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L31-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/282.js#L31-L43) · [Before (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/282.js#L11-L12)

```diff
-     function rT() {
-       return yT()('/*! For license information please see replayMoments.worker.d169d22d.worker.js.LICENSE.txt */\n(()=>{var TT={14:(TT,wT,NT)=>{var dT=NT(18),yT=NT(28);TT.exports={Protocol:dT.Service,assemble:dT.assembleProtocol},yT.copyOwnProperties(dT,TT.exports)},18:(TT,wT,NT) … [truncated]
+     function Rp(pp) {
+       let {
+         view: op,
+         className: gp
+       } = pp;
+       const {
+         t: Zp
+       } = (0, Bp.D)(), Tp = (0, vp.q)(Zp, op);
+       return null !== Tp && (0, Sp.jsx)("span", {
+         className: zp()("AchievementProgressNote", gp),
+         title: Zp("achievements:progressLimitDetail"),
+         children: Tp
+       })
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L14-L19` → after: `L45-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L45-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/282.js#L45-L170) · [Before (L14-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/282.js#L14-L19)

```diff
-   },
-   39531: TT => {
-     TT.exports = function(TT, wT, NT, dT) {
-       var yT = self || window;
-       try {
-         try {
+     var Fp = gp(43343);
+ 
+     function Ap(pp) {
+       let {
+         view: op,
+         context: gp
+       } = pp;
+       const {
+         t: Zp,
+         selectedLanguage: Tp
+       } = (0, Bp.D)(), Op = null === op.unlockedAt, Dp = (0, vp.l)(Zp, op), ap = Op || op.toClaim ? (0, vp.L)(Zp, Tp.code, op.xp) : null, Ip = gp.rarities.get(op.key), bp = (0, dp.h)(Zp, Tp.code, op, Date.now()), qp = null === gp.claims && op.scope !== ip.kb ? Zp("achievements:cl … [truncated]
+         game: (0, vp.v)(Zp, op.scope)
+       }) : Zp("achievements:toClaimTag");
+       return (0, Sp.jsxs)(lp.b, {
+         level: 2,
+         surface: Op ? "panel" : "card",
+ ... (110 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L21-L36` → after: `L172-L259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L172-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/282.js#L172-L259) · [Before (L21-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/282.js#L21-L36)

```diff
-           try {
-             rT = new yT.Blob([TT])
-           } catch (oT) {
-             (rT = new(yT.BlobBuilder || yT.WebKitBlobBuilder || yT.MozBlobBuilder || yT.MSBlobBuilder)).append(TT), rT = rT.getBlob()
-           }
-           var xT = yT.URL || yT.webkitURL,
-             YT = xT.createObjectURL(rT),
-             GT = new yT[wT](YT, NT);
-           return xT.revokeObjectURL(YT), GT
-         } catch (oT) {
-           return new yT[wT]("data:application/javascript,".concat(encodeURIComponent(TT)), NT)
-         }
-       } catch (oT) {
-         if (!dT) throw Error("Inline worker is not supported");
-         return new yT[wT](dT, NT)
-       }
+           return null !== (op = Dp.f.getAchievementSetsForGame((0, Op.e)(pp, !0))[0]) && void 0 !== op ? op : null
+         }(gp),
+         zp = (0, sp.i)(Tp && {
+           achScope: Tp.scope
+         }),
+         Bp = "loaded" === zp.status ? zp.response : null;
+       return Tp && null !== (null === Bp || void 0 === Bp ? void 0 : Bp.achView) && (0, ap.h)(null !== (op = null === Bp || void 0 === Bp ? void 0 : Bp.achReleasedScopes) && void 0 !== op ? op : ap.e.releasedSets, Tp.scope) ? (0, Sp.jsx)(kp, {
+         set: Tp,
+         response: Bp,
+         inEventPanel: Zp
+       }) : null
+     }
+ 
+     function kp(pp) {
+       let {
+         set: op,
+ ... (72 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/283.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/283.js` (28 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L4-L7` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/283.js#L4-L8) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/283.js#L4-L7)

```diff
-   63974: (TT, wT, NT) => {
-     NT.r(wT), NT.d(wT, {
-       loadGlbAsset: () => lw,
-       loadGlbTree: () => Uw
+   38476: (pp, op, gp) => {
+     gp.d(op, {
+       e: () => Vp,
+       f: () => vp,
+       h: () => dp
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L9-L11` → after: `L10-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L10-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/283.js#L10-L25) · [Before (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/283.js#L9-L11)

```diff
-     var dT = NT(41328),
-       yT = NT(792),
-       rT = NT(1432);
+     var Zp = gp(1396),
+       Tp = gp.n(Zp),
+       zp = gp(2082),
+       Op = gp(738),
+       Dp = gp(4157),
+       ap = gp(1521),
+       Bp = gp(2707),
+       Ip = gp(1954),
+       lp = gp(2784),
+       bp = gp(3170),
+       jp = gp(3279),
+       qp = gp(4570),
+       Cp = gp(3978),
+       ip = gp(4739),
+       Up = gp(5153),
+       rp = gp(1620);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L13-L25` → after: `L27-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L27-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/283.js#L27-L30) · [Before (L13-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/283.js#L13-L25)

```diff
-     function xT(TT) {
-       return (0, yT.isThroughDiscordProxy)() ? `https://${rT.e.discordDomain}/${TT.href}` : TT.href
-     }
-     const YT = {
-       scriptUrl: xT(new NT.U(NT(63980))),
-       wasmBinaryUrl: xT(new NT.U(NT(63986)))
-     };
-     var GT = NT(3213),
-       oT = NT(39531),
-       VT = NT.n(oT);
- 
-     function hT() {
-       return VT()('(()=>{class TT extends Error{}function wT(wT,NT){const dT=wT._malloc(NT);if(0===dT)throw new TT(`Draco: the decoder\'s heap refused ${NT} bytes`);return dT}function NT(NT,dT,yT,rT){let xT=null,YT=null,GT=null;try{xT=new NT.Decoder,YT=new NT.DecoderBuffer,YT.Ini … [truncated]
+     function dp(pp, op) {
+       (0, Bp.usePurchasesAllowed)(), (0, ip.f)();
+       const gp = op && (0, zp.f)(Op.g.id, Date.now());
+       return (0, Cp.l)() && (!pp || gp)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L44-L48` → after: `L33-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L33-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/283.js#L33-L37) · [Before (L44-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/283.js#L44-L48)

```diff
-     function XT() {
-       if (!ST) return Promise.reject(new Error("Draco: configureDracoPool was not called"));
-       const {
-         scriptUrl: TT,
-         wasmBinaryUrl: wT
+     function Vp(pp) {
+       let {
+         waitingCount: op,
+         hasHyperRank: gp,
+         accruing: Zp
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L50-L72` → after: `L39-L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L39-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/283.js#L39-L105) · [Before (L50-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/283.js#L50-L72)

```diff
-       return AT ??= (0, GT.L)(wT), AT.catch((() => {
-         AT = null
-       })), fT.workersStarted++, Promise.all([AT, (0, BT.f)()]).then((wT => {
-         let [NT] = wT;
-         return new Promise(((wT, dT) => {
-           const yT = new hT;
-           yT.onerror = TT => {
-             yT.onmessage = null, yT.onerror = null, yT.terminate(), dT(new Error("Draco: the decode worker failed to start" + (TT.message ? `: ${TT.message}` : " (its script did not load)")))
-           }, yT.onmessage = TT => {
-             let {
-               data: NT
-             } = TT;
-             yT.onmessage = null, yT.onerror = null, "initDone" === NT.id ? wT(yT) : (yT.terminate(), dT(new Error(`Draco: ${"initError"===NT.id?NT.message:"the worker did not start"}`)))
-           };
-           const rT = NT.slice().buffer,
-             xT = {
- ... (7 more removed lines; see GitHub link above)
+       const {
+         t: Bp
+       } = (0, ap.D)(), bp = dp(gp, Zp), Cp = Zp && (0, zp.f)(Op.g.id, Date.now()), ip = (0, Up.g)(bp && Cp);
+       if (!bp) return null;
+       const Vp = () => {
+           (0, qp.c)({
+             productId: Dp.n.id,
+             start: "ask",
+             source: "seasonPassGift"
+           })
+         },
+         Sp = Tp()("SeasonPassHyperUpsell", {
+           SeasonPassHyperUpsellWithTierGift: ip
+         });
+       return gp ? (0, rp.jsxs)("div", {
+         className: Sp,
+ ... (51 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L76-L117` → after: `L109-L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L109-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/283.js#L109-L117) · [Before (L76-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/283.js#L76-L117)

```diff
-       const wT = DT.indexOf(TT); - 1 !== wT && DT.splice(wT, 1);
-       const NT = MT.shift();
-       NT && bT(NT)
-     }
- 
-     function lT(TT, wT) {
-       TT.busy = !0, TT.releaseTimer && (clearTimeout(TT.releaseTimer), TT.releaseTimer = null);
-       TT.worker.then((NT => {
-         const dT = uT++;
-         NT.onmessage = yT => {
-           let {
-             data: rT
-           } = yT;
-           if (("decoded" === rT.id || "decodeError" === rT.id) && rT.seq === dT) {
-             if (NT.onmessage = null, NT.onerror = null, "decoded" === rT.id) return fT.decodes++, wT.resolve({
-               indices: rT.indices,
- ... (26 more removed lines; see GitHub link above)
+       (0, zp.f)(Op.g.id, Date.now()) ? (0, qp.c)({
+         productId: Dp.n.id,
+         start: "me",
+         source: pp
+       }) : (0, bp.l)({
+         mode: "self",
+         source: pp,
+         openItem: "superRank"
+       })
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L121-L160` → after: `L161-L192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L161-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/283.js#L161-L192) · [Before (L121-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/283.js#L121-L160)

```diff
-       const wT = DT.find((TT => !TT.busy));
-       if (wT) lT(wT, TT);
-       else {
-         if (kT ??= (0, WT.e)() ? 1 : function(TT, wT) {
-             const NT = TT ? Math.max(1, Math.min(Math.floor(.5 * TT), 4)) : 1;
-             return wT ? Math.min(NT, FT) : NT
-           }("object" === typeof navigator ? navigator.hardwareConcurrency : void 0, (0, mT.isMobile)()), DT.length < kT) {
-           const wT = {
-             worker: XT(),
-             busy: !0,
-             releaseTimer: null
-           };
-           return DT.push(wT), fT.mostWorkers = Math.max(fT.mostWorkers, DT.length), void lT(wT, TT)
-         }
-         MT.push(TT)
-       }
- ... (24 more removed lines; see GitHub link above)
+       let {
+         reward: op
+       } = pp;
+       const {
+         t: gp
+       } = (0, Bp.D)(), {
+         userContext: Zp
+       } = (0, Vp.d)(), Tp = (0, Xp.d)(), zp = Zp.getOwnedCosmeticPacks(), Op = (0, lp.q)(op);
+       if ("cosmetic" !== op.kind || null === op.pack || !zp.includes(op.pack) || null === Op) return null;
+       const Dp = function(pp, op, gp) {
+         if (0 === Object.keys(gp.cosmetics).length) return null === gp.emote ? null : (0, Mp.u)(pp).includes(gp.emote) ? [] : [
+           ["emote", (0, Mp.k)(pp, gp.emote)]
+         ];
+         const Zp = (0, np.e)(pp.dailyDrop, op);
+         return (0, Mp.l)(gp.cosmetics, pp.getPlayerCosmetics(), op, ((pp, op) => (0, np.g)(Zp, pp, op)))
+       }(Zp, zp, Op);
+ ... (16 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L163-L164` → after: `L195-L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L195-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/283.js#L195-L212) · [Before (L163-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/283.js#L163-L164)

```diff
-       const wT = (0, iT.g)(TT.byteLength);
-       if (wT) throw new ET.o(wT);
+       let {
+         reward: op,
+         rewardKey: gp,
+         tileState: Tp,
+         claiming: zp,
+         hasHyperRank: Op,
+         skipPrice: Dp,
+         confirmedSkipPrice: ap,
+         boostChoice: Ip,
+         onClaim: lp,
+         closePreview: bp,
+         reopenPreview: jp
+       } = pp;
+       const {
+         t: qp,
+         selectedLanguage: ip
+ ... (2 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L166-L186` → after: `L214-L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L214-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/283.js#L214-L234) · [Before (L166-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/283.js#L166-L186)

```diff
-         json: NT,
-         bin: dT
-       } = (0, ET.y)(TT), yT = (0, iT.e)(NT, dT);
-       if (yT) throw new ET.o(yT);
-       try {
-         return function(TT, wT) {
-           var NT, dT, yT, rT, xT, YT, GT, oT, VT, hT, mT, WT, BT, FT, RT;
-           const ST = new Map,
-             AT = NT => {
-               let dT = ST.get(NT);
-               if (!dT) {
-                 var yT;
-                 const rT = TT.bufferViews[NT],
-                   xT = null !== (yT = rT.byteOffset) && void 0 !== yT ? yT : 0;
-                 dT = {
-                   index: NT,
- ... (5 more removed lines; see GitHub link above)
+         tier: np
+       } = gp, Xp = (0, wp.d)(op);
+       (0, Zp.useEffect)((() => (kp.current = !0, () => {
+         kp.current = !1
+       })), []), (0, Zp.useEffect)((() => {
+         null === ap || Rp.current || (Rp.current = !0, dp(!0), (0, cp.e)(np, ap).then((pp => {
+           kp.current ? (dp(!1), vp(pp)) : null !== pp && Ap.i.showMessage({
+             translationKey: pp
+           })
+         })))
+       }), [ap, np]);
+       return (0, mp.jsxs)(mp.Fragment, {
+         children: [(0, mp.jsxs)("div", {
+           className: "SeasonPassRewardPreviewActions",
+           children: ["claimed" === Tp && (0, mp.jsx)(Wp, {
+             reward: op
+ ... (5 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L188-L207` → after: `L236-L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L236-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/283.js#L236-L246) · [Before (L188-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/283.js#L188-L207)

```diff
-             DT = new Map,
-             MT = wT => {
-               let NT = DT.get(wT);
-               if (!NT) {
-                 var dT;
-                 const yT = TT.accessors[wT];
-                 NT = {
-                   index: wT,
-                   count: yT.count,
-                   type: yT.type,
-                   numComponents: ET.q[yT.type],
-                   componentType: yT.componentType,
-                   normalized: null !== (dT = yT.normalized) && void 0 !== dT && dT,
-                   byteOffset: yT.byteOffset,
-                   bufferView: void 0 === yT.bufferView ? null : AT(yT.bufferView),
-                   min: yT.min,
- ... (4 more removed lines; see GitHub link above)
+             children: qp(Ip ? "seasonPass:useNow" : "seasonPass:claimShort")
+           }), (null !== Dp || rp) && (0, mp.jsx)(sp.m, {
+             className: "SeasonPassRewardPreviewSkip",
+             loading: rp,
+             padDefaultFocus: !0,
+             onClick: () => {
+               null !== Dp && (async pp => {
+                 bp();
+                 const gp = await (0, cp.d)(qp, ip.code, op, np, pp);
+                 jp(gp ? pp : null)
+               })(Dp)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L209-L429` → after: `L248-L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L248-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/283.js#L248-L294) · [Before (L209-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/283.js#L209-L429)

```diff
-             uT = null !== (NT = null === (dT = TT.extensionsUsed) || void 0 === dT ? void 0 : dT.includes("KHR_draco_mesh_compression")) && void 0 !== NT && NT,
-             fT = (null !== (yT = TT.meshes) && void 0 !== yT ? yT : []).map(((wT, NT) => {
-               const dT = wT.primitives.map(((wT, NT) => {
-                 var dT, yT, rT;
-                 const xT = uT ? null === (dT = wT.extensions) || void 0 === dT ? void 0 : dT.KHR_draco_mesh_compression : void 0;
-                 let YT = null;
-                 const GT = [];
-                 if (xT) {
-                   const NT = {
-                     vertices: TT.accessors[wT.attributes.POSITION].count,
-                     indices: void 0 === wT.indices ? 0 : TT.accessors[wT.indices].count,
-                     components: {}
-                   };
-                   YT = {
-                     bufferView: AT(xT.bufferView),
-                     attributeIds: {},
- ... (205 more removed lines; see GitHub link above)
+             analyticsClick: {
+               id: "season_pass.skip",
+               value: `${np}:${Dp}`
+             },
+             children: (0, mp.jsxs)("span", {
+               className: "SeasonPassRewardPreviewSkipLabel",
+               children: [qp("seasonPass:skipToTier", {
+                 tier: np
+               }), (0, mp.jsx)("span", {
+                 children: "\xb7"
+               }), (0, mp.jsx)(yp.b, {
+                 amount: null !== Dp && void 0 !== Dp ? Dp : ap
+               })]
+             })
+           }), !Op && Up && (0, mp.jsxs)(sp.w, {
+             className: "SeasonPassRewardPreviewHyper",
+ ... (31 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L432-L461` → after: `L297-L302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L297-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/283.js#L297-L302) · [Before (L432-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/283.js#L432-L461)

```diff
-       const NT = wT.attributes.map((TT => {
-         let {
-           kind: wT,
-           data: NT,
-           size: dT,
-           byteOffset: yT,
-           byteStride: rT,
-           normalized: xT
-         } = TT;
-         return {
-           kind: wT,
-           data: NT,
-           offset: yT,
-           stride: rT,
-           components: dT,
-           glType: 5120 + pT.indexOf(NT.constructor),
- ... (14 more removed lines; see GitHub link above)
+       let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+       Ep((0, mp.jsx)(ep, {
+         reward: pp,
+         rewardKey: op,
+         confirmedSkipPrice: gp
+       }))
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L465` → after: `L306-L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L306-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/283.js#L306-L311) · [Before (L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/283.js#L465)

```diff
-       return TT.name || `node${TT.index}`
+       const op = Ip.NotificationProvider.showCustomPopup({
+         body: pp
+       });
+       xp = op, op.getResult().finally((() => {
+         xp === op && (xp = null)
+       }))
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L487-L490` → after: `L314-L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L314-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/283.js#L314-L316) · [Before (L487-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/283.js#L487-L490)

```diff
-     function tT(TT) {
-       var wT, NT, dT, yT;
-       const rT = null !== (wT = TT.minFilter) && void 0 !== wT ? wT : 9987;
-       return 9729 === (null !== (NT = TT.magFilter) && void 0 !== NT ? NT : 9729) ? null !== (dT = ZT[rT]) && void 0 !== dT ? dT : 3 : null !== (yT = IT[rT]) && void 0 !== yT ? yT : 4
+     function hp() {
+       var pp;
+       null === (pp = xp) || void 0 === pp || pp.tearDownNotification()
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L493-L494` → after: `L319-L323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L319-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/283.js#L319-L323) · [Before (L493-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/283.js#L493-L494)

```diff
-       33071: 0,
-       33648: 2
+       held: "gift",
+       claimed: "check",
+       claimable: "gift",
+       needsHyper: "lock",
+       locked: "lock"
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L499-L513` → after: `L328-L411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L328-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/283.js#L328-L411) · [Before (L499-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/283.js#L499-L513)

```diff
-       return null !== (wT = QT[null !== TT && void 0 !== TT ? TT : 10497]) && void 0 !== wT ? wT : 1
-     }
- 
-     function Tw(TT) {
-       return 9728 === TT.minFilter || 9729 === TT.minFilter
-     }
- 
-     function ww(TT) {
-       var wT, NT, dT;
-       const yT = Float64Array.from(null !== (wT = TT.scale) && void 0 !== wT ? wT : [1, 1, 1]);
-       return TT.hasCamera && (yT[0] = -1), {
-         translation: Float64Array.from(null !== (NT = TT.translation) && void 0 !== NT ? NT : [0, 0, 0]),
-         rotation: Float64Array.from(null !== (dT = TT.rotation) && void 0 !== dT ? dT : [0, 0, 0, 1]),
-         scale: yT
-       }
+       let {
+         reward: gp,
+         rewardKey: Tp,
+         confirmedSkipPrice: Dp
+       } = pp;
+       const {
+         t: ap,
+         selectedLanguage: Ip
+       } = (0, Bp.D)(), {
+         userContext: Up
+       } = (0, Vp.d)(), rp = (0, jp.d)("listen"), vp = "loaded" === rp.status ? rp.view : null, Fp = (0, lp.w)(gp), Ap = (0, Zp.useMemo)((() => null === Fp ? (0, lp.q)(gp) : null), [gp, Fp]), {
+         tier: yp,
+         track: sp
+       } = Tp, Jp = null !== vp && yp === vp.config.tierCount, Lp = null !== (op = null === vp || void 0 === vp ? void 0 : vp.tileState(Tp)) && void 0 !== op ? op : null, kp = (0, qp.c)((0, lp.m)(gp)), Mp = (0, Hp.D)(), np = "superGemBonus" === gp.kind && "claimed" === Lp ? gp.bun … [truncated]
+         bonuses: Xp,
+         loading: Wp
+ ... (68 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L516` → after: `L414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/283.js#L414) · [Before (L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/283.js#L516)

```diff
-     function Nw(TT, wT) {
+     function fp(pp, op, gp, Zp, Tp) {
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L518-L520` → after: `L416-L417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L416-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/283.js#L416-L417) · [Before (L518-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/283.js#L518-L520)

```diff
-         translation: NT,
-         rotation: dT,
-         scale: yT
+         tier: zp,
+         track: Op
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L522-L651` → after: `L419-L434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L419-L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/283.js#L419-L434) · [Before (L522-L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/283.js#L522-L651)

```diff
-       const rT = new Float32Array(16);
-       return (0, eT.b)(yT, 0, dT, 0, NT, 0, rT), wT && (0, eT.i)(rT, wT, 0, rT), rT
-     }
-     class dw {
-       constructor(TT, wT, NT, dT) {
-         this.model = TT, this.decode = wT, this.fileInfo = NT, this.uniqueRootUrl = dT, this.primitives = void 0, this.parents = new Map, this.uses = new Map, this.own = new Map;
-         const yT = new Set,
-           rT = (wT, NT) => {
-             const dT = TT.nodes[wT];
-             if (this.parents.has(dT)) throw new ET.k(`/nodes/${wT}: Invalid recursive node hierarchy`);
-             this.parents.set(dT, NT);
-             const xT = null === dT.mesh ? [] : TT.meshes[dT.mesh].primitives,
-               YT = xT.map((TT => {
-                 const wT = xT.length > 1;
-                 return {
-                   name: wT ? `${OT(dT)}_primitive${TT.index}` : OT(dT),
- ... (114 more removed lines; see GitHub link above)
+       const Dp = "hyper" === Op && !op.state.hasHyperRank;
+       switch (Zp) {
+         case "held":
+           return "superGemBonus" === Tp.kind ? pp("superGemBonuses:previewHeld", {
+             bonus: Tp.bonusGems.toLocaleString()
+           }) : pp("seasonPass:claimed");
+         case "claimed":
+           return pp("seasonPass:claimed");
+         case "claimable":
+           return "superGemBonus" === Tp.kind ? pp("superGemBonuses:previewClaimable") : pp("seasonPass:previewClaimable");
+         case "needsHyper":
+           return pp("seasonPass:previewNeedsHyper");
+         default:
+           return (0, bp.o)(op) ? pp(Dp ? "seasonPass:previewLockedHyper" : "seasonPass:previewLocked", {
+             tier: zp
+           }) : pp("seasonPass:seasonOver")
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L702-L707` → after: `L439-L440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L439-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/283.js#L439-L440) · [Before (L702-L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/283.js#L702-L707)

```diff
-       if (null === TT || void 0 === TT || !TT.min || !TT.max) return null;
-       const [wT, NT, dT] = TT.min, [yT, rT, xT] = TT.max, {
-         BoundingInfo: YT,
-         sE: GT
-       } = (0, rw.c)();
-       return new YT(new GT(wT, NT, dT), new GT(yT, rT, xT))
+       return void 0 !== pp && !((op = pp).endsWith("_none") || op === ap.f);
+       var op
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L711-L973` → after: `L444-L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L444-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/283.js#L444-L465) · [Before (L711-L973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/283.js#L711-L973)

```diff
-       (0, xw.f)(TT) || (TT.geometry && TT.geometry.useBoundingInfoFromGeometry ? TT._updateBoundingInfo() : TT.refreshBoundingInfo(!0, !0))
-     }
-     class Vw {
-       constructor(TT, wT) {
-         this.AN = TT, this.decode = wT, this.bufferData = Promise.resolve(), this.viewData = new Map, this.viewBuffers = new Map, this.vertexBuffers = new Map, this.dracoGeometry = new Map
-       }
-       viewBytes(TT) {
-         let wT = this.viewData.get(TT.index);
-         return wT || (wT = this.bufferData.then((() => TT.bytes)), this.viewData.set(TT.index, wT)), wT
-       }
-       viewBuffer(TT) {
-         let wT = this.viewBuffers.get(TT.index);
-         return wT || (wT = this.viewBytes(TT).then((TT => new((0, rw.c)().Uh)(this.AN.bS(), TT, !1))), this.viewBuffers.set(TT.index, wT)), wT
-       }
-       vertexBuffer(TT, wT) {
-         const {
- ... (247 more removed lines; see GitHub link above)
+       let {
+         outfit: op,
+         fallback: gp
+       } = pp;
+       const {
+         userContext: Tp
+       } = (0, Vp.d)(), zp = (0, Zp.useRef)(null), {
+         previewEmote: Op,
+         playEmote: ap
+       } = (0, vp.g)(), [Bp, Ip] = (0, Zp.useState)(!1), lp = op.emote;
+       return Bp && void 0 !== gp ? gp : (0, mp.jsx)("div", {
+         className: "SeasonPassRewardPreviewCharacter",
+         children: (0, mp.jsx)(Zp.Suspense, {
+           fallback: null !== gp && void 0 !== gp ? gp : (0, mp.jsx)(rp.d, {}),
+           children: (0, mp.jsx)(Up.b, {
+             ref: zp,
+ ... (6 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L975-L1006` → after: `L467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/283.js#L467) · [Before (L975-L1006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/283.js#L975-L1006)

```diff
-               const dT = TT;
-               rT.replaceModel(dT, Int32Array.of(0, null !== (wT = null === (NT = dT.indexData) || void 0 === NT ? void 0 : NT.length) && void 0 !== wT ? wT : dT.vertexCount, 0, dT.vertexCount))
-             } else this.create((() => (TT.applyToMesh(rT), TT)))
-           }))), this.materials) {
-           const TT = 0 === NT.mode ? Fw.b.PointListDrawMode : Fw.b.TriangleFillMode,
-             wT = null === NT.material ? null : this.asset.model.materials[NT.material];
-           yT.push(this.loadMaterial(wT, TT, (TT => {
-             rT.material = TT
-           })))
-         }
-         return Dw(rT, TT), dT(rT), Promise.all(yT).then((() => rT))
-       }
-       loadMaterial(TT, wT, NT) {
-         var dT;
-         const yT = `${null!==(dT=null===TT||void 0===TT?void 0:TT.index)&&void 0!==dT?dT:"default"}:${wT}`;
-         let rT = this.materialData.get(yT);
- ... (16 more removed lines; see GitHub link above)
+               null === (pp = zp.current) || void 0 === pp || pp.resetCamera(), null === (op = zp.current) || void 0 === op || op.setAllCosmetics(Tp.getPlayerCosmetics())
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L1008-L1027` → after: `L469-L477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L469-L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/283.js#L469-L477) · [Before (L1008-L1027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/283.js#L1008-L1027)

```diff
-             unrendered: !0
-           });
-           return rT = xT.model, xT.mirror
-         }));
-         let YT = Promise.resolve();
-         if (TT) {
-           const wT = `/materials/${TT.index}`,
-             dT = rT.diffuseTexture;
-           if (dT && !dT.mirror) YT = new Promise((TT => setTimeout(TT)));
-           else if (dT) {
-             const yT = dT.mirror;
-             yT._parentContainer = this.container, yT.name = `${NT} (Base Color)`, Dw(yT, `${wT}${TT.unlit?"":"/pbrMetallicRoughness"}/baseColorTexture`), this.tree.textures.push(yT), YT = (0, Rw.m)(dT)
-           }
-           Mw(xT, TT.extras), Dw(xT, wT)
-         }
-         return this.tree.materials.push(xT), {
- ... (4 more removed lines; see GitHub link above)
+             onDrawn: () => {
+               null !== lp && ap(lp)
+             },
+             onSetupFailed: () => {
+               Ip(!0)
+             }
+           })
+         })
+       })
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L1030-L1045` → after: `L494-L514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L494-L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/283.js#L494-L514) · [Before (L1030-L1045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/283.js#L1030-L1045)

```diff
-     function Xw() {
-       mw.d.dracoDecodes = fT.decodes, mw.d.dracoWorkersStarted = fT.workersStarted, mw.d.dracoMostWorkers = fT.mostWorkers
-     }
-     async function Uw(TT, wT, NT, yT, rT) {
-       try {
-         return await async function(TT, wT, NT, yT, rT, xT) {
-           var YT;
-           let GT;
-           const oT = null === (YT = (0, Sw.e)()) || void 0 === YT ? void 0 : YT.Hh,
-             VT = null !== oT && void 0 !== oT && oT.oq && wT === oT.dTT() ? oT : null,
-             hT = rT && !VT;
-           return await yw(TT, wT, NT, yT, dT.c, (TT => (GT = new fw(wT, hT), new kw(TT, wT, GT, hT, new Vw(wT, yT), xT, VT).load())), !rT), GT
-         }(TT, wT, NT, gT, yT, rT)
-       } finally {
-         Xw()
-       }
+     function Ip(pp, op, gp, Zp, Tp) {
+       const Op = (0, Bp.jsxs)(Bp.Fragment, {
+         children: [(0, Bp.jsx)("div", {
+           className: "PremiumCurrencyPurchaseIcon SeasonPassSkipCardIcon",
+           children: (0, Bp.jsx)(ap.c, {
+             reward: gp
+           })
+         }), (0, Bp.jsxs)("div", {
+           className: "PremiumCurrencyPurchaseCardText",
+           children: [(0, Bp.jsx)("b", {
+             children: pp("seasonPass:skipCardTitle", {
+               tier: Zp
+             })
+           }), (0, Bp.jsx)("span", {
+             children: pp("seasonPass:skipCardDetail", {
+               reward: (0, zp.i)(gp, pp, op)
+ ... (5 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L1047-L1052` → after: `L516-L521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L516-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/283.js#L516-L521) · [Before (L1047-L1052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/283.js#L1047-L1052)

```diff
-     async function lw(TT, wT, NT, yT) {
-       try {
-         return await yw(TT, wT, NT, gT, dT.c, (TT => yT(TT, new Vw(wT, gT))))
-       } finally {
-         Xw()
-       }
+     async function lp(pp, op) {
+       const gp = await Op.b.skipToTier(pp, op);
+       return Tp.premiumCurrencyWalletStore.refresh(), null === gp && (0, Zp.reportAnalyticsClick)({
+         id: "season_pass.skip_done",
+         value: `${pp}:${op}`
+       }), gp
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L1059-L1068` → after: `L524-L553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L524-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/283.js#L524-L553) · [Before (L1059-L1068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/283.js#L1059-L1068)

```diff
-   39531: TT => {
-     TT.exports = function(TT, wT, NT, dT) {
-       var yT = self || window;
-       try {
-         try {
-           var rT;
-           try {
-             rT = new yT.Blob([TT])
-           } catch (oT) {
-             (rT = new(yT.BlobBuilder || yT.WebKitBlobBuilder || yT.MozBlobBuilder || yT.MSBlobBuilder)).append(TT), rT = rT.getBlob()
+   38470: (pp, op, gp) => {
+     gp.d(op, {
+       c: () => Op
+     });
+     var Zp = gp(2611),
+       Tp = gp(2011);
+     const zp = new class {
+       constructor() {
+         this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1
+       }
+       save(pp, op) {
+         pp !== this.userContext && this.sendHeld(), this.userContext = pp;
+         for (const [Zp, Tp] of op) this.pending.set(Zp, Tp);
+         if (null !== this.timer) return;
+         const gp = this.lastSentAt + 1100 - Date.now();
+         gp <= 0 ? this.send(pp) : (this.timer = setTimeout((() => {
+ ... (14 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L1070-L1079` → after: `L555-L558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L555-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/283.js#L555-L558) · [Before (L1070-L1079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/283.js#L1070-L1079)

```diff
-           var xT = yT.URL || yT.webkitURL,
-             YT = xT.createObjectURL(rT),
-             GT = new yT[wT](YT, NT);
-           return xT.revokeObjectURL(YT), GT
-         } catch (oT) {
-           return new yT[wT]("data:application/javascript,".concat(encodeURIComponent(TT)), NT)
-         }
-       } catch (oT) {
-         if (!dT) throw Error("Inline worker is not supported");
-         return new yT[wT](dT, NT)
+         }));
+         this.pending.clear(), this.lastSentAt = Date.now(), Tp.d.updateCosmetics(pp, op).catch((pp => {
+           console.error("Failed to update cosmetics", pp)
+         }))
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L1083-L1088` → after: `L572-L573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L572-L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/283.js#L572-L573) · [Before (L1083-L1088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/283.js#L1083-L1088)

```diff
-   63986: (TT, wT, NT) => {
-     TT.exports = NT.p + "static/media/draco_decoder_gltf_v2_1.1207caa8c6e38dc2aa04.wasm"
-   },
-   63980: (TT, wT, NT) => {
-     TT.exports = NT.p + "static/media/draco_wasm_wrapper_gltf_v2_1.8b33994b6159ad3fc976.js"
-   }
+   38502: () => {},
+   38507: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/284.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/284.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5)

#### 1. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/284.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/284.js#L4)

```diff
-   63992: (TT, wT, NT) => {
+   54565: (pp, op, gp) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/284.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/284.js#L6)

```diff
-       default: () => rT
+       CharacterCustomisationUI: () => vo
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L8-L12` → after: `L8-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L8-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/284.js#L8-L61) · [Before (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/284.js#L8-L12)

```diff
-     var dT = NT(39531),
-       yT = NT.n(dT);
- 
-     function rT() {
-       return yT()('/*! For license information please see li2brt.procGen.worker.77cf93ed.worker.js.LICENSE.txt */\n(()=>{var TT={60:TT=>{const wT="object"===typeof performance&&performance&&"function"===typeof performance.now?performance:Date,NT=()=>wT.now(),dT=TT=>TT===1/0||(TT= … [truncated]
+     var Zp = gp(64),
+       Tp = gp(3970),
+       zp = gp(6247),
+       Op = gp(6223),
+       Dp = gp(1437),
+       ap = gp(1446),
+       Bp = gp(1396),
+       Ip = gp.n(Bp),
+       lp = gp(812),
+       bp = gp(756),
+       jp = gp(738),
+       qp = gp(432),
+       Cp = gp(1521),
+       ip = gp(3257),
+       Up = gp(2073),
+       rp = gp(4494),
+ ... (38 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L14-L20` → after: `L63-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L63-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/284.js#L63-L92) · [Before (L14-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/284.js#L14-L20)

```diff
-   },
-   39531: TT => {
-     TT.exports = function(TT, wT, NT, dT) {
-       var yT = self || window;
-       try {
-         try {
-           var rT;
+     class wp extends mp.e {
+       constructor() {
+         let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new Gp;
+         super("saved outfits", (async op => {
+           const gp = pp.isFor(op.whamm),
+             Zp = new Map(pp.slots),
+             Tp = await Wp.d.getSavedOutfits(op);
+           return gp ? pp.overlay(Tp, Zp) : Tp
+         })), this.unsaved = pp, this.started = !1, this.sending = !1
+       }
+       ensureLoaded() {
+         if (this.started) {
+           if (!this.getState().failed) return
+         } else this.started = !0, this.watchAccount();
+         this.refresh()
+       }
+ ... (14 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L22` → after: `L94-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L94-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/284.js#L94-L107) · [Before (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/284.js#L22)

```diff
-             rT = new yT.Blob([TT])
+             const pp = await ap.userContextManager.getCurrentUserContext();
+             if (Zp = pp.whamm, this.unsaved.moveTo(pp.whamm), 0 === this.unsaved.slots.size) {
+               this.refresh();
+               break
+             }
+             const {
+               accountId: op,
+               data: Tp
+             } = this.getState();
+             let zp = Tp;
+             op === pp.whamm && null !== zp || (zp = this.unsaved.overlay(await Wp.d.getSavedOutfits(pp)), this.refresh()), await Wp.d.setSavedOutfits(pp, zp), this.unsaved.isFor(pp.whamm) && zp.forEach(((pp, op) => {
+               const Zp = this.unsaved.slots.get(op);
+               void 0 === Zp || Zp === gp.get(op) ? this.unsaved.before.delete(op) : this.unsaved.before.set(op, pp)
+             }))
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L24` → after: `L109-L738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L109-L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/284.js#L109-L738) · [Before (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/284.js#L24)

```diff
-             (rT = new(yT.BlobBuilder || yT.WebKitBlobBuilder || yT.MozBlobBuilder || yT.MSBlobBuilder)).append(TT), rT = rT.getBlob()
+             if (console.error("Failed to save outfits", op), this.getState().accountId === Zp && [...this.unsaved.slots].every((pp => {
+                 let [op, Zp] = pp;
+                 return gp.get(op) === Zp
+               }))) {
+               const op = [...gp.values()].every(dp.k);
+               cp.i.showMessage({
+                 translationKey: op ? "homePage:deleteOutfitFailed" : "homePage:saveOutfitFailed"
+               });
+               const Zp = new Map(this.unsaved.before);
+               this.unsaved.before.clear(), this.update((pp => pp.map(((pp, op) => {
+                 var gp;
+                 return null !== (gp = Zp.get(op)) && void 0 !== gp ? gp : pp
+               })))), pp = !0
+             }
+           }
+           for (const [pp, op] of gp) this.unsaved.slots.get(pp) === op && this.unsaved.slots.delete(pp)
+ ... (614 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L26-L31` → after: `L740-L748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L740-L748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/284.js#L740-L748) · [Before (L26-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/284.js#L26-L31)

```diff
-           var xT = yT.URL || yT.webkitURL,
-             YT = xT.createObjectURL(rT),
-             GT = new yT[wT](YT, NT);
-           return xT.revokeObjectURL(YT), GT
-         } catch (oT) {
-           return new yT[wT]("data:application/javascript,".concat(encodeURIComponent(TT)), NT)
+           of pp) {
+           if (!gp) return;
+           op = !0, Vo.current || no(Zp, Tp, !1), Pp()
+         }
+         op && (Vo.current = !0)
+       })), (0, Zp.useEffect)((() => {
+         if (!wp) {
+           for (const [pp, op] of Object.entries(Gp.getPlayerCosmetics())) no(pp, op, !1);
+           Pp()
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L33-L35` → after: `L750-L949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L750-L949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/284.js#L750-L949) · [Before (L33-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/284.js#L33-L35)

```diff
-       } catch (oT) {
-         if (!dT) throw Error("Inline worker is not supported");
-         return new yT[wT](dT, NT)
+       }), [wp]), (0, Zp.useEffect)((() => () => {
+         Mo()
+       }), []);
+       const Wo = Gp.getOwnedCosmeticPacks(),
+         co = (0, Uo.e)(Gp.dailyDrop, Wo),
+         Go = (pp, op) => (0, Uo.g)(co, pp, op),
+         wo = (0, Mp.usePurchasesAllowed)(),
+         Po = (0, Zp.useMemo)((() => {
+           const pp = new Map;
+           for (const op of Bp) "characters" !== op && pp.set(op, Zo(op, Wo, wo, Oo));
+           return pp
+         }), [Bp, Wo, wo, Oo]),
+         Ho = Gp.getPlayerRanks(),
+         uo = Gp === ap.NULL_USER_CONTEXT ? "" : Gp.getPlayerName(),
+         Yo = null !== (op = null !== (gp = hp.nameColour) && void 0 !== gp ? gp : Gp.getPlayerCosmetics().nameColour) && void 0 !== op ? op : bp.c,
+         xo = (0, Zp.useMemo)((() => ({
+ ... (184 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/285.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/285.js` (56 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L4-L19` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/285.js#L4) · [Before (L4-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/285.js#L4-L19)

```diff
-   39625: (TT, wT, NT) => {
-     function dT(TT, wT, NT) {
-       if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(TT, wT).getContext("2d", NT);
-       const dT = document.createElement("canvas");
-       return dT.width = TT, dT.height = wT, dT.getContext("2d", NT)
-     }
- 
-     function yT(TT, wT) {
-       return TT.getContext("2d", wT)
-     }
-     NT.d(wT, {
-       b: () => yT,
-       c: () => dT
-     })
-   },
-   39877: (TT, wT, NT) => {
+   38619: (pp, op, gp) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L21` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/285.js#L6-L7) · [Before (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/285.js#L21)

```diff
-       b: () => YT
+       c: () => Tp,
+       f: () => zp
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L23-L26` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/285.js#L9) · [Before (L23-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/285.js#L23-L26)

```diff
-     const dT = 1 << 20,
-       yT = 1 << 21,
-       rT = 1024,
-       xT = 2048;
+     var Zp = gp(6018);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L28-L32` → after: `L11-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L11-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/285.js#L11-L27) · [Before (L28-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/285.js#L28-L32)

```diff
-     function YT(TT, wT, NT) {
-       const YT = TT + dT,
-         GT = wT + rT,
-         oT = NT + dT;
-       return YT < 0 || YT >= yT || oT < 0 || oT >= yT || GT < 0 || GT >= xT ? -1 : (YT * yT + oT) * xT + GT
+     function Tp() {
+       if ("undefined" === typeof BroadcastChannel) return null;
+       const pp = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
+       try {
+         const op = new BroadcastChannel(Zp.l);
+         op.postMessage({
+           stored: pp
+         }), op.close()
+       } catch {
+         return null
+       }
+       return pp
+     }
+ 
+     function zp(pp) {
+       const op = "object" === typeof pp && null !== pp ? pp.stored : null;
+ ... (1 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L35` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/285.js#L30) · [Before (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/285.js#L35)

```diff
-   39871: (TT, wT, NT) => {
+   38616: (pp, op, gp) => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L37-L44` → after: `L32-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L32-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/285.js#L32-L34) · [Before (L37-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/285.js#L37-L44)

```diff
-       e: () => dT,
-       i: () => xT,
-       m: () => yT,
-       n: () => rT,
-       r: () => VT,
-       t: () => oT,
-       x: () => GT,
-       A: () => YT
+       b: () => Op,
+       d: () => Tp,
+       e: () => zp
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L46-L59` → after: `L36-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L36-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/285.js#L36-L48) · [Before (L46-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/285.js#L46-L59)

```diff
-     NT(5370);
-     NT(39877);
- 
-     function dT(TT) {}
- 
-     function yT(TT) {}
- 
-     function rT(TT) {}
- 
-     function xT(TT) {}
- 
-     function YT(TT) {}
- 
-     function GT(TT, wT, NT) {}
+     var Zp = gp(6018);
+     async function Tp(pp, op, gp) {
+       let Tp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
+       const zp = Op(await pp.getItem(Zp.d, op));
+       if (null === zp || Tp()) return null;
+       const Dp = await pp.getItem(Zp.h, op);
+       return Tp() ? null : (await async function(pp) {
+         await Promise.all([pp.removeItem(Zp.d), pp.removeItem(Zp.h)])
+       }(pp).catch(gp), {
+         pack: zp,
+         source: "string" === typeof Dp ? Dp : null
+       })
+     }
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L61` → after: `L50-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L50-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/285.js#L50-L54) · [Before (L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/285.js#L61)

```diff
-     function oT(TT) {}
+     function zp(pp) {
+       return (0, Zp.r)() ? Promise.resolve(null) : Tp(pp, !1, (pp => {
+         console.error("Error removing temporary texture pack: ", pp)
+       }), Zp.r)
+     }
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L63` → after: `L56-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L56-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/285.js#L56-L60) · [Before (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/285.js#L63)

```diff
-     function VT(TT) {}
+     function Op(pp) {
+       if ("object" !== typeof pp || null === pp) return null;
+       const op = pp.metaData;
+       return "object" !== typeof op || null === op || "string" !== typeof op.id ? null : pp
+     }
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L65` → after: `L62-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L62-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/285.js#L62-L65) · [Before (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/285.js#L65)

```diff
-   39858: (TT, wT, NT) => {
+   55597: (pp, op, gp) => {
+     function Zp(pp) {
+       return null === pp.gameSource ? "player" : "customGame"
+     }
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L67-L68` → after: `L67-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L67-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/285.js#L67-L68) · [Before (L67-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/285.js#L67-L68)

```diff
-       e: () => uT,
-       f: () => RT,
+       d: () => zp,
+       g: () => Cp,
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L70-L83` → after: `L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/285.js#L70) · [Before (L70-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/285.js#L70-L83)

```diff
-       l: () => eT,
-       n: () => CT,
-       p: () => iT,
-       s: () => cT,
-       t: () => MT,
-       v: () => AT,
-       w: () => DT,
-       z: () => gT,
-       D: () => nT,
-       H: () => XT,
-       I: () => zT,
-       M: () => IT,
-       N: () => KT,
-       Q: () => PT
+       k: () => Zp
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L85-L183` → after: `L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/285.js#L72) · [Before (L85-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/285.js#L85-L183)

```diff
-     var dT = NT(7249),
-       yT = NT(39863),
-       rT = (NT(39871), NT(13));
-     class xT {
-       constructor(TT, wT) {
-         this.memory = TT, this.access = wT, this.cursor = 0, this.dropped = 0, this.buffer = null, this.ptr = 0, this.capacity = 0, this.u32 = new rT.m(0), this.f32 = new rT.e(0), this.u8 = new rT.c(0), this.dataView = new rT.i(new ArrayBuffer(0)), this.refresh()
-       }
-       refresh() {
-         this.ptr = this.access.ptr(), this.capacity = this.access.capacity(), this.buffer = (0, rT.E)(this.memory()), this.u32 = new rT.m(this.buffer, this.ptr, this.capacity >>> 2), this.f32 = new rT.e(this.buffer, this.ptr, this.capacity >>> 2), this.u8 = new rT.c(this.buffer,  … [truncated]
-       }
-       ensureViews() {
-         (0, rT.E)(this.memory()) !== this.buffer && this.refresh()
-       }
-       get view() {
-         return this.ensureViews(), this.dataView
-       }
- ... (83 more removed lines; see GitHub link above)
+     const Tp = /^data:[\w.+/-]*;base64,[A-Za-z0-9+/]*={0,2}$/;
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L186-L189` → after: `L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/285.js#L75) · [Before (L186-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/285.js#L186-L189)

```diff
-       if (0 === TT) return YT;
-       const wT = new rT.c(dT.$b);
-       for (let NT = 0; NT < dT.$b; NT++) wT[NT] = TT >>> 8 * NT & 255;
-       return wT
+       return "" === pp || "string" === typeof pp && Tp.test(pp)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L191-L213` → after: `L77-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L77-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/285.js#L77-L82) · [Before (L191-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/285.js#L191-L213)

```diff
-     class oT {
-       constructor(TT, wT) {
-         this.input = void 0, this.net = void 0, this.worker = void 0, this.cmd = void 0, this.input = new xT(wT, {
-           ptr: () => TT.Zm(),
-           capacity: () => TT.tTT(),
-           reserve: wT => TT.uwT(wT)
-         }), this.net = new xT(wT, {
-           ptr: () => TT.GwT(),
-           capacity: () => TT.YwT(),
-           reserve: wT => TT.fwT(wT)
-         }), this.worker = new xT(wT, {
-           ptr: () => TT.IwT(),
-           capacity: () => TT.ZwT(),
-           reserve: wT => TT.kwT(wT)
-         }), this.cmd = new xT(wT, {
-           ptr: () => TT.cTT(),
- ... (7 more removed lines; see GitHub link above)
+ 
+     function Op(pp) {
+       return "object" === typeof pp && null !== pp && ("earth" === pp.type || Object.entries(pp).every((pp => {
+         let [op, gp] = pp;
+         return "type" === op || zp(gp)
+       })))
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L215-L238` → after: `L84-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L84-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/285.js#L84-L89) · [Before (L215-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/285.js#L215-L238)

```diff
-     var VT = NT(5553),
-       hT = NT(39548),
-       mT = NT(4050),
-       WT = NT(7241),
-       BT = NT(39884);
-     const FT = 1 << 24,
-       RT = "coreFrame",
-       ST = "fatalStatus",
-       AT = "otherCall",
-       DT = "coreRings",
-       MT = "netIn",
-       uT = "abi",
-       fT = "netOut",
-       kT = "workerOut",
-       XT = "worldgenHost",
-       UT = "eventWalker",
- ... (8 more removed lines; see GitHub link above)
+     const Dp = /(?:src|image|image-set|cross-fade)\(/i,
+       ap = /url\(\s*(?:"(?<doubleQuoted>[^"]*)"|'(?<singleQuoted>[^']*)'|(?<unquoted>[^"'()\s]*))\s*\)/gi,
+       Bp = /url\(/gi,
+       Ip = ["https://bloxd.invalid/", "http://bloxd.invalid/"],
+       lp = new Set([...Ip.map((pp => new URL(pp).origin)), "https://fonts.gstatic.com"]),
+       bp = new Set(["https://i.imgur.com/MEcjBFQ.png"]);
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L240-L252` → after: `L91-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L91-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/285.js#L91-L109) · [Before (L240-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/285.js#L240-L252)

```diff
-     function KT(TT, wT) {
-       TT.forEachWorkerOut(((NT, yT, rT) => {
-         if ((0, dT.ve)(NT)) try {
-           var xT;
-           null === (xT = wT.worldgen) || void 0 === xT || xT.take(NT, rT)
-         } catch (GT) {
-           TT.crash(XT, GT)
-         } else try {
-           var YT;
-           null === (YT = wT.mesh) || void 0 === YT || YT.take(NT, yT, rT)
-         } catch (GT) {
-           TT.crash(cT, GT)
-         }
+     function jp(pp) {
+       var op, gp;
+       if (pp.includes("\\") || Dp.test(pp)) return !0;
+       const Zp = [...pp.matchAll(ap)];
+       return Zp.length !== (null !== (op = null === (gp = pp.match(Bp)) || void 0 === gp ? void 0 : gp.length) && void 0 !== op ? op : 0) || !Zp.every((pp => {
+         var op, gp, Zp;
+         let {
+           groups: Tp
+         } = pp;
+         return function(pp) {
+           try {
+             return Ip.every((op => {
+               const gp = new URL(pp, op);
+               return "data:" === gp.protocol || lp.has(gp.origin) || bp.has(gp.href)
+             }))
+           } catch {
+ ... (3 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L255` → after: `L112-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L112-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/285.js#L112-L118) · [Before (L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/285.js#L255)

```diff
-     const jT = 1048576;
+ 
+     function qp(pp) {
+       var op, gp, Zp, Tp, Dp, ap, Bp;
+       const Ip = [...Object.values(null !== (op = pp.textureOverrides) && void 0 !== op ? op : {}), ...Object.values(null !== (gp = pp.modelOverrides) && void 0 !== gp ? gp : {})],
+         lp = [...Object.values(null !== (Zp = null === (Tp = pp.customCss) || void 0 === Tp ? void 0 : Tp.fontFaces) && void 0 !== Zp ? Zp : {}), ...Object.values(null !== (Dp = null === (ap = pp.customCss) || void 0 === ap ? void 0 : ap.classStyles) && void 0 !== Dp ? Dp : {})]. … [truncated]
+       return !Ip.every(zp) || !Object.values(null !== (Bp = pp.skyBoxes) && void 0 !== Bp ? Bp : {}).every(Op) || lp.some((pp => "string" === typeof pp && jp(pp)))
+     }
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L258-L260` → after: `L121-L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L121-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/285.js#L121-L123) · [Before (L258-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/285.js#L258-L260)

```diff
-       let NT = !1;
-       const dT = () => {
-         NT = !1, wT()
+       if (null === pp || "player" === op || !qp(pp)) return pp;
+       const gp = {
+         ...pp
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L262-L264` → after: `L125-L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L125-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/285.js#L125-L137) · [Before (L262-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/285.js#L262-L264)

```diff
-       return () => {
-         !NT && TT.cursor >= jT && (NT = !0, queueMicrotask(dT))
-       }
+       return pp.textureOverrides && (gp.textureOverrides = Up(pp.textureOverrides, zp, "texture")), pp.modelOverrides && (gp.modelOverrides = Up(pp.modelOverrides, zp, "model")), pp.skyBoxes && (gp.skyBoxes = Up(pp.skyBoxes, Op, "sky")), pp.customCss && (gp.customCss = function(p … [truncated]
+         const op = pp => Up(pp, (pp => "string" === typeof pp && !jp(pp)), "CSS"),
+           {
+             fontFaces: gp,
+             classStyles: Zp
+           } = ip(pp) ? pp : {},
+           Tp = {};
+         for (const [zp, Op] of Object.entries(ip(Zp) ? Zp : {})) Tp[zp] = op(Op);
+         return {
+           fontFaces: (Array.isArray(gp) ? gp : []).map(op),
+           classStyles: Tp
+         }
+       }(pp.customCss)), gp
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L269` → after: `L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/285.js#L141) · [Before (L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/285.js#L269)

```diff
-       return ET.has(TT.site) ? TT.error instanceof WebAssembly.RuntimeError || (0, yT.l)(TT.error) : !qT.has(TT.site) && TT.error instanceof Error
+       return "object" === typeof pp && null !== pp && !Array.isArray(pp)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L285-L299` → after: `L144-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L144-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/285.js#L144-L160) · [Before (L285-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/285.js#L285-L299)

```diff
-     function IT(TT, wT) {
-       const {
-         site: NT,
-         error: yT,
-         header: rT
-       } = TT, xT = rT ? (0, dT.pe)(rT.lastError) : "noFrame", YT = `CORE-${NT===ST?xT:NT}`, GT = null === yT || void 0 === yT ? "" : ` ${(0,hT.f)(yT)}`, oT = {
-         site: NT,
-         wasmBuild: wT.wasm,
-         clientVersion: wT.client
-       };
-       return rT && (oT.status = String(rT.status), oT.lastError = xT, oT.lastErrorCode = String(rT.lastError), oT.lastErrorDetail = String(rT.lastErrorDetail), oT.errorCount = String(rT.errorCount), oT.frameIndex = String(rT.frameIndex), oT.tickIndex = String(rT.tickIndex)), {
-         code: YT,
-         message: `core ${NT}, last error ${xT};${GT}`,
-         details: oT
-       }
+     function Up(pp, op, gp) {
+       const Zp = Object.entries(ip(pp) ? pp : {}),
+         Tp = Zp.filter((pp => {
+           let [, gp] = pp;
+           return !op(gp)
+         }));
+       if (Tp.length > 0) {
+         const pp = Tp.map((pp => {
+           let [op] = pp;
+           return op
+         }));
+         console.warn(`Ignoring a custom game texture pack's ${gp} files that name another site: ${pp.join(", ")}`)
+       }
+       return Object.fromEntries(Zp.filter((pp => {
+         let [, gp] = pp;
+         return op(gp)
+ ... (1 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L302-L310` → after: `L184-L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L184-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/285.js#L184-L185) · [Before (L302-L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/285.js#L302-L310)

```diff
-       constructor(TT, wT, NT) {
-         let dT = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-         this.core = TT, this.memory = wT, this.handlers = NT, this.webGpu = dT, this.rings = void 0, this.lastHeader = null, this.lastFrameKind = "none", this.coreReturnedMs = 0, this.stopped = !1, this.netKept = 0, this.keptFrames = 0, this.headerBuffer = null, this.header = new … [truncated]
-           ptr: 0,
-           len: 0,
-           net: aT,
-           netOffsets: this.netOffsets,
-           kind: "none"
-         }, this.unsentEnvPrefs = null, this.unsentLookPrefs = null, this.envEvents = [], this.graceEvents = [], this.unsentOptions = [], this.optionsDropped = 0, this.drawsHeld = !1, this.gameHost = null, this.atSendsStop = !1, this.rings = new oT(TT, wT)
+       constructor(pp) {
+         this.host = pp, this.ready = void 0, this.state = jp, this.playerPack = null, this.onGamePack = !1, this.confirmGamePack = null, this.skippedKey = null, this.ownAnnouncements = new Set, this.listeners = new Map, this.ownListeners = new Set, this.changes = 0, this.picks =  … [truncated]
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L312-L313` → after: `L187-L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L187-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/285.js#L187-L190) · [Before (L312-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/285.js#L312-L313)

```diff
-       get netKeptFrames() {
-         return this.keptFrames
+       readyWithin(pp) {
+         return Promise.race([this.ready, new Promise((op => {
+           setTimeout(op, pp)
+         }))])
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L315-L316` → after: `L192-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L192-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/285.js#L192-L193) · [Before (L315-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/285.js#L315-L316)

```diff
-       get netWrittenSinceFrame() {
-         return this.rings.net.cursor - this.netKept
+       current() {
+         return this.state
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L318-L326` → after: `L195-L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L195-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/285.js#L195-L198) · [Before (L318-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/285.js#L318-L326)

```diff
-       hasPendingCommands() {
-         return this.rings.cmd.cursor > 0
-       }
-       framePaces(TT) {
-         if (this.stopped || this.drawsHeld) return !1;
-         try {
-           return this.core.ZTT(TT)
-         } catch (wT) {
-           return this.crash(RT, wT), !1
+       playerState() {
+         return {
+           pack: this.playerPack,
+           gameSource: null
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L329-L334` → after: `L201-L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L201-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/285.js#L201-L203) · [Before (L329-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/285.js#L329-L334)

```diff
-       renderMid(TT) {
-         if (this.stopped || this.drawsHeld || !this.writePendingInput()) return dT.Pb.Refused;
-         try {
-           return this.core.wW(TT, this.rings.input.cursor)
-         } catch (wT) {
-           return this.crash(RT, wT), dT.Pb.Refused
+       onPlayerPackChange(pp) {
+         return this.ownListeners.add(pp), () => {
+           this.ownListeners.delete(pp)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L337-L343` → after: `L206-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L206-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/285.js#L206-L207) · [Before (L337-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/285.js#L337-L343)

```diff
-       midRefusal(TT) {
-         if (this.stopped || this.drawsHeld || void 0 === this.core.xwT) return FT;
-         try {
-           return this.core.xwT(TT)
-         } catch (wT) {
-           return this.crash(RT, wT), FT
-         }
+       isUsingCustomGameTexturePack(pp) {
+         return (0, lp.f)(this.state, pp)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L345-L346` → after: `L209-L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L209-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/285.js#L209-L210) · [Before (L345-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/285.js#L345-L346)

```diff
-       get isStopped() {
-         return this.stopped
+       setGamePackConfirm(pp) {
+         this.confirmGamePack = pp
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L348-L417` → after: `L212-L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L212-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/285.js#L212-L216) · [Before (L348-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/285.js#L348-L417)

```diff
-       frame(TT, wT) {
-         var NT;
-         let rT = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         if (this.stopped) return !1;
-         if (!this.writePendingInput()) return !1;
-         const {
-           input: xT,
-           net: YT,
-           worker: GT,
-           cmd: oT
-         } = this.rings, VT = YT.cursor, hT = wT && !this.drawsHeld;
-         let mT = dT.H.Fatal;
-         const FT = xT.cursor,
-           AT = GT.cursor,
-           DT = oT.cursor;
-         let uT, fT = null;
- ... (54 more removed lines; see GitHub link above)
+       subscribe(pp) {
+         return this.listeners.set(pp, null), this.ready.then((() => {
+           this.deliver(pp)
+         })), () => {
+           this.listeners.delete(pp)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L430-L437` → after: `L219-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L219-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/285.js#L219-L251) · [Before (L430-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/285.js#L430-L437)

```diff
-       handEnvEvents() {
-         for (const rT of this.graceEvents) {
-           if (this.stopped) return !1;
-           try {
-             var TT, wT;
-             null === (TT = (wT = this.handlers).onReconnectGrace) || void 0 === TT || TT.call(wT, rT)
-           } catch (yT) {
-             return this.crashOn(lT, yT), !1
+       async setPlayerPack(pp) {
+         const op = ip(pp) ? null : pp;
+         this.picks++, this.playerPicked = !0, this.ownChanges++, this.setOwn(op), this.change({
+           pack: op,
+           gameSource: null
+         }, !1);
+         const gp = await this.storePlayerPack(op);
+         return gp && this.announce(), gp
+       }
+       async packForGame(pp, op, gp) {
+         let Tp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !0;
+         await this.readyWithin(Math.max(0, (null !== gp && void 0 !== gp ? gp : performance.now() + Ip.b) - performance.now()));
+         const zp = ++this.picks,
+           Op = () => this.Eb || this.picks !== zp || !Tp(),
+           Dp = () => {
+             this.Eb || this.picks !== zp || Tp() || this.usePlayerPack()
+ ... (17 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L439-L446` → after: `L253-L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L253-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/285.js#L253-L262) · [Before (L439-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/285.js#L439-L446)

```diff
-         }
-         for (const rT of this.envEvents) {
-           if (this.stopped) return !1;
-           try {
-             var NT, dT;
-             null === (NT = (dT = this.handlers).onEnvEvent) || void 0 === NT || NT.call(dT, rT)
-           } catch (yT) {
-             return this.crashOn(bT, yT), !1
+         }(2e4);
+         try {
+           const pp = await Promise.race([op.packKey(ap), qp.passed]);
+           if (null !== pp && this.onGamePack && this.state.gameSource === pp) return void Dp();
+           if (null !== pp && pp === this.skippedKey) return void(this.Eb || this.picks !== zp || this.usePlayerPack());
+           lp = null === pp ? null : await Promise.race([Cp(ap, pp, op), qp.passed])
+         } catch (rp) {
+           const pp = !this.Eb && this.picks === zp && this.holdsOtherGamePack(ap);
+           this.host.warn(`the texture pack of ${ap} didn't load: ${pp?"the player's own shows":"the pack in play stays"}`, rp), pp && this.usePlayerPack(), Dp(), jp = {
+             error: rp
```
