# Changed — Bundle Modifications Report (Part 051 / 119)

- **Updated at**: `2026-12-14T23:24 JST`
- **Part**: `51 / 119` (**301** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 050](part-050.md) · [Part 052 →](part-052.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/291.js` (bvbs3a.145410a6 → li2brt.08939313 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/291.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade)

#### 3. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L8-L19` → after: `L10-L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L10-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/291.js#L10-L204) · [Before (L8-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/291.js#L8-L19)

```diff
-     var Kx = Hx(76),
-       rx = Hx(6599),
-       vx = Hx(37555),
-       Bx = Hx(40395),
-       ox = Hx(40418),
-       fx = Hx(6587),
-       cx = Hx(39773),
-       Tx = Hx(39781),
-       px = Hx(6597);
- 
-     function hx(xx) {
-       return (0, cx.d)(xx)
+     var dT = NT(41129),
+       yT = NT(41395),
+       rT = NT(42400),
+       xT = NT(41695),
+       YT = NT(41699),
+       GT = NT(41576),
+       oT = NT(42414),
+       VT = NT(43252),
+       hT = NT(43257),
+       mT = NT(40173),
+       WT = NT(42423),
+       BT = NT(42440),
+       FT = NT(42459),
+       RT = NT(42464),
+       ST = NT(42599),
+       AT = NT(42476),
+ ... (179 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L22-L113` → after: `L207-L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L207-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/291.js#L207-L279) · [Before (L22-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/291.js#L22-L113)

```diff
-       constructor(xx, Ex, Hx) {
-         this.container = xx, this.onDone = Hx, this.keys = void 0, this.shownSince = new Map, this.frame = 0, this.cancelFrame = void 0, this.timeoutIds = [], this.drawnSeen = !1, this.stopped = !1, this.zp = () => {
-           this.frame++;
-           let xx = !1,
-             Ex = 0;
-           if (this.keys.forEach(((Hx, Kx) => {
-               var rx;
-               if (void 0 !== px.e.current().still(Hx)) return;
-               Ex++;
-               const vx = function(xx, Ex, Hx) {
-                 const Kx = xx.getBoundingClientRect(),
-                   rx = Kx.left + Ex * Kx.width / Hx,
-                   vx = Kx.left + (Ex + 1) * Kx.width / Hx,
-                   Bx = (rx + vx) / 2;
-                 let ox = null;
-                 for (const jx of xx.querySelectorAll("canvas")) {
- ... (76 more removed lines; see GitHub link above)
+       constructor(TT, wT) {
+         let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .8;
+         this.place = wT, this.remove = null;
+         const {
+           engine: dT,
+           AN: yT,
+           canvas: rT,
+           camera: xT
+         } = jT();
+         TT.appendChild(rT), xT.fov = NT, xT.radius = XT.e / (2 * Math.tan(NT / 2)), dT.resize(), dT.runRenderLoop((() => {
+           yT.render()
+         }))
+       }
+       show(TT) {
+         var wT;
+         null === (wT = this.remove) || void 0 === wT || wT.call(this), this.remove = this.place(TT)
+ ... (57 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L115-L121` → after: `L281-L298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L281-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/291.js#L281-L298) · [Before (L115-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/291.js#L115-L121)

```diff
-         for (const Ex of xx) Bx(Ex);
-         return () => {
-           for (const xx of Hx) clearTimeout(xx);
-           rx(new Map)
-         }
-       }), [Ex, Bx]), (0, Kx.useMemo)((() => {
-         if (0 !== Hx.size) return xx.map((xx => {
+           return oT.remove = function(TT, wT, NT) {
+             return zT({
+               mobType: "NPC",
+               variation: null,
+               animation: TT.animation
+             }, TT, wT, NT)
+           }(NT, xT, (() => {
+             oT.placed = !0, this.checkDrawn()
+           })), oT
+         }));
+         for (const dT of this.placed.slice(TT.length)) null === dT || void 0 === dT || dT.remove();
+         this.placed = NT, this.checkDrawn()
+       }
+       checkDrawn() {
+         const {
+           view: TT
+ ... (2 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L123-L177` → after: `L300-L315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L300-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/291.js#L300-L315) · [Before (L123-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/291.js#L123-L177)

```diff
-           return null !== (Ex = Hx.get(xx.name)) && void 0 !== Ex ? Ex : null
-         }))
-       }), [xx, Hx])
-     }
-     var Gx = Hx(1482);
-     const ux = (0, Kx.memo)((function(xx) {
-       let {
-         people: Ex,
-         onShown: Hx,
-         onStills: cx
-       } = xx;
-       const Tx = (0, Kx.useRef)(null),
-         px = (0, Kx.useRef)(Hx);
-       px.current = Hx;
-       const hx = (0, Kx.useRef)(!1),
-         Zx = (0, Kx.useRef)(null),
- ... (39 more removed lines; see GitHub link above)
+           this.view === TT && this.drawnView === TT && (null === (wT = TT.onDrawn) || void 0 === wT || wT.call(TT))
+         })))
+       }
+     }
+ 
+     function nT(TT) {
+       return new aT(TT, zT)
+     }
+ 
+     function vT(TT) {
+       return new pT(TT)
+     }
+ 
+     function JT(TT) {
+       return new aT(TT, sT)
+     }
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L179-L263` → after: `L317-L327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L317-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/291.js#L317-L327) · [Before (L179-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/291.js#L179-L263)

```diff
-   40418: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       c: () => vx
-     });
-     var Kx = Hx(76),
-       rx = Hx(5231);
- 
-     function vx(xx, Ex, Hx) {
-       const vx = (0, Kx.useRef)(null),
-         {
-           width: Bx,
-           height: ox
-         } = (0, rx.d)(xx);
-       (0, Kx.useEffect)((() => {
-         const Hx = Ex(xx.current);
-         return vx.current = Hx, () => {
- ... (69 more removed lines; see GitHub link above)
+   39735: (TT, wT, NT) => {
+     function dT(TT) {
+       let wT = rT[TT];
+       const NT = TT.split(" ");
+       if (NT.splice(NT.length - 2, 2), NT.length > 0) {
+         const TT = NT.join(" "),
+           dT = yT[TT];
+         dT && (wT = dT)
+       }
+       return wT
+     }
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L268-L277` → after: `L332-L356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L332-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/291.js#L332-L356) · [Before (L268-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/291.js#L268-L277)

```diff
-     const Kx = new WeakMap;
- 
-     function rx(xx, Ex) {
-       return Kx.set(xx, Ex), xx
-     }
- 
-     function vx(xx) {
-       var Ex;
-       return null !== (Ex = Kx.get(xx)) && void 0 !== Ex ? Ex : null
-     }
+     const yT = {
+         Black: [29, 29, 33],
+         Red: [176, 46, 38],
+         Green: [94, 124, 22],
+         Brown: [131, 84, 50],
+         Blue: [60, 68, 170],
+         Purple: [137, 50, 184],
+         Cyan: [22, 156, 156],
+         "Light Gray": [157, 157, 151],
+         Gray: [71, 79, 82],
+         Pink: [243, 139, 170],
+         Lime: [128, 199, 31],
+         Yellow: [254, 216, 61],
+         "Light Blue": [58, 179, 218],
+         Magenta: [199, 78, 189],
+         Orange: [249, 128, 29],
+ ... (9 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/292.js` (bvbs3a.145410a6 → li2brt.08939313)

- **File**: `bundles/preprod.bloxd.io/chunks/js/292.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93)

#### 1. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L4-L6` → after: `L4-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L4-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/292.js#L4-L12) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/292.js#L4-L6)

```diff
-   53407: (xx, Ex, Hx) => {
-     Hx.r(Ex), Hx.d(Ex, {
-       PostMatchWinners: () => Px
+   39792: (TT, wT, NT) => {
+     NT.d(wT, {
+       e: () => eT,
+       i: () => CT,
+       l: () => OT,
+       o: () => JT,
+       q: () => qT,
+       s: () => vT,
+       w: () => pT
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L8-L19` → after: `L14-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L14-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/292.js#L14-L109) · [Before (L8-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/292.js#L8-L19)

```diff
-     var Kx = Hx(76),
-       rx = Hx(1311),
-       vx = Hx.n(rx),
-       Bx = Hx(37555),
-       ox = Hx(40395),
-       fx = Hx(40418),
-       cx = Hx(2487),
-       Tx = Hx(40704),
-       px = Hx(40707),
-       hx = Hx(1482);
-     const Px = (0, Kx.memo)((function(xx) {
-       var Ex, Hx;
+     var dT = NT(884),
+       yT = NT(120),
+       rT = NT(792),
+       xT = NT(949),
+       YT = NT(5564),
+       GT = NT(6365),
+       oT = NT(1198),
+       VT = NT(1574),
+       hT = NT(6368),
+       mT = NT(2961),
+       WT = NT(6377),
+       BT = NT(39801),
+       FT = NT(39807),
+       RT = NT(39811);
+     const ST = 1048576,
+       AT = 1024 * ST,
+ ... (80 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L21` → after: `L111-L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L111-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/292.js#L111-L175) · [Before (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/292.js#L21)

```diff
-         view: rx
+         footprintBytes: FT,
+         basis: RT,
+         namesLimit: ST
+       } = lT(TT, mT);
+       NT && (FT = LT(FT, mT), RT += "+killed", ST = !0), null !== wT && gT(wT, mT) < FT && (FT = gT(wT, mT), RT += "+learned", ST = !0), RT += (0, WT.z)(null !== (yT = TT.x32) && void 0 !== yT ? yT : null) + (0, hT.h)(null !== (rT = TT.lowRam) && void 0 !== rT ? rT : null) + (0,  … [truncated]
+       const AT = function(TT) {
+           let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : DT;
+           const NT = Math.floor((TT - wT) / MT);
+           return Math.min(BT.e, Math.max(BT.i, NT))
+         }(FT, mT),
+         uT = ST && AT < BT.e ? Math.min(AT, BT.g) : AT,
+         kT = (0, BT.p)(uT);
+       return {
+         footprintBytes: FT,
+         shedFootprintBytes: ST ? Math.max(FT, gT(uT, mT)) : null,
+         chunkCap: uT,
+ ... (49 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L23-L67` → after: `L177-L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L177-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/292.js#L177-L222) · [Before (L23-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/292.js#L23-L67)

```diff
-       const Px = (0, cx.m)("players"),
-         Zx = (0, Kx.useRef)(null),
-         jx = rx.winners.slice(0, (0, Tx.o)(rx)),
-         Yx = rx.winners.length - jx.length,
-         Sx = (0, Kx.useMemo)((() => jx.map((xx => ({
-           cosmetics: (0, Tx.c)(xx, Px.byId),
-           size: 1.15,
-           dD: null,
-           animation: ox.g
-         })))), [rx.Dp]),
-         dx = (0, Kx.useMemo)((() => ({
-           figures: Sx,
-           shown: Sx.map((() => !0))
-         })), [Sx]);
-       return (0, fx.c)(Zx, Bx.g, dx), (0, hx.jsxs)("div", {
-         className: "PostMatchWinners",
- ... (29 more removed lines; see GitHub link above)
+       return {
+         halvedAt: "number" === typeof NT && Number.isFinite(NT) ? NT : null,
+         reloadSpent: !0 === dT
+       }
+     }
+ 
+     function pT() {
+       return null !== aT().halvedAt
+     }
+ 
+     function nT(TT) {
+       const wT = (0, VT.t)(),
+         NT = JSON.stringify(TT);
+       try {
+         null === wT || void 0 === wT || wT.setItem(zT, NT)
+       } catch {
+ ... (30 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L69-L153` → after: `L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/292.js#L224) · [Before (L69-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/292.js#L69-L153)

```diff
-   40418: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       c: () => vx
-     });
-     var Kx = Hx(76),
-       rx = Hx(5231);
- 
-     function vx(xx, Ex, Hx) {
-       const vx = (0, Kx.useRef)(null),
-         {
-           width: Bx,
-           height: ox
-         } = (0, rx.d)(xx);
-       (0, Kx.useEffect)((() => {
-         const Hx = Ex(xx.current);
-         return vx.current = Hx, () => {
- ... (69 more removed lines; see GitHub link above)
+   39807: (TT, wT, NT) => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L156` → after: `L227-L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L227-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/292.js#L227-L229) · [Before (L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/292.js#L156)

```diff
-       f: () => vx
+       e: () => xT,
+       i: () => VT,
+       m: () => oT
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L158-L161` → after: `L231-L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L231-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/292.js#L231-L240) · [Before (L158-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/292.js#L158-L161)

```diff
-     const Kx = new WeakMap;
- 
-     function rx(xx, Ex) {
-       return Kx.set(xx, Ex), xx
+     var dT = NT(39539);
+     const yT = 216 * dT.h,
+       rT = 92 * dT.d,
+       xT = 64 * dT.h,
+       YT = 136 * dT.h,
+       GT = 16 * dT.h;
+ 
+     function oT() {
+       var TT, wT;
+       return null !== (TT = null === (wT = performance.memory) || void 0 === wT ? void 0 : wT.eD) && void 0 !== TT ? TT : null
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L165-L166` → after: `L244-L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L244-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/292.js#L244-L296) · [Before (L165-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/292.js#L165-L166)

```diff
-       var Ex;
-       return null !== (Ex = Kx.get(xx)) && void 0 !== Ex ? Ex : null
+       return "floor" === TT ? YT : xT
+     }
+     class hT {
+       constructor(TT, wT) {
+         this.budgetBytes = TT, this.reads = wT, this.estimate = null, this.shedAt = null
+       }
+       read(TT) {
+         var wT;
+         const NT = this.reads.storedChunks(),
+           dT = this.reads.gpuBytes(),
+           xT = Math.max(null !== (wT = this.reads.jsHeapBytes()) && void 0 !== wT ? wT : 0, this.reads.jsHeapFloorBytes),
+           YT = yT + TT + xT + dT + NT * rT;
+         this.estimate = {
+           wasmBytes: TT,
+           jsHeapBytes: xT,
+           gpuBytes: dT,
+ ... (37 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/293.js` (bvbs3a.145410a6 → li2brt.08939313)

- **File**: `bundles/preprod.bloxd.io/chunks/js/293.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22)

#### 1. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/293.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/293.js#L4)

```diff
-   40409: (xx, Ex, Hx) => {
+   41906: (TT, wT, NT) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L6-L8` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/293.js#L6-L7) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/293.js#L6-L8)

```diff
-       c: () => ox,
-       f: () => Bx,
-       j: () => rx
+       e: () => dT,
+       g: () => yT
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L10-L70` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/293.js#L9-L10) · [Before (L10-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/293.js#L10-L70)

```diff
-     const Kx = 1024,
-       rx = 16,
-       vx = 36e4;
-     class Bx {
-       constructor(xx) {
-         this.boneCount = xx, this.rotation = void 0, this.position = void 0, this.scale = void 0, this.touched = void 0, this.rotation = new Float64Array(3 * xx), this.position = new Float64Array(3 * xx), this.scale = new Float64Array(3 * xx).fill(1), this.touched = new Uint8Arra … [truncated]
-       }
-       clampToLimits() {
-         for (let xx = 0; xx < this.boneCount; xx++)
-           if (0 !== this.touched[xx])
-             for (let Ex = 3 * xx; Ex < 3 * xx + 3; Ex++) {
-               const xx = this.rotation[Ex],
-                 Hx = this.position[Ex],
-                 Bx = this.scale[Ex];
-               xx >= -36e4 && xx <= vx || (this.rotation[Ex] = fx(xx, vx)), Hx >= -1024 && Hx <= Kx || (this.position[Ex] = fx(Hx, Kx)), Bx >= -rx && Bx <= rx || (this.scale[Ex] = fx(Bx, rx, 1))
-             }
- ... (45 more removed lines; see GitHub link above)
+     const dT = "The world isn't loaded, so no blocks can be seen.",
+       yT = "The world isn't loaded, so nothing in it can be seen."
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L72` → after: `L12-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L12-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/293.js#L12-L15) · [Before (L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/293.js#L72)

```diff
-   40402: (xx, Ex, Hx) => {
+   41921: (TT, wT, NT) => {
+     function dT(TT) {
+       return !(!TT.lobbyLeaderboardInfo && !TT.lobbyManage)
+     }
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L74-L370` → after: `L17-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L17-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/293.js#L17-L18) · [Before (L74-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/293.js#L74-L370)

```diff
-       b: () => fx,
-       f: () => ox
-     });
-     var Kx = Hx(40411),
-       rx = Hx(468),
-       vx = Hx(2391),
-       Bx = Hx(40409);
- 
-     function ox(xx) {
-       if ("Vr" in xx) return bx.createAnimationScript(xx);
-       return new Tx(xx).createAnimationScript()
-     }
- 
-     function fx(xx, Ex, Hx, rx) {
-       const vx = xx.Vr <= 0 ? 1 : Ex + Hx * Math.max(0, rx) / xx.Vr;
-       return xx.Ir === Kx.j.LoopOnLastFrame ? vx % 1 : xx.Ir === Kx.j.NoLoop && vx >= 1 ? null : Math.min(1, vx)
- ... (281 more removed lines; see GitHub link above)
+       e: () => dT
+     })
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L372` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/293.js#L20) · [Before (L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/293.js#L372)

```diff
-   40411: (xx, Ex, Hx) => {
+   41847: (TT, wT, NT) => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L377` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/293.js#L24-L25) · [Before (L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/293.js#L377)

```diff
-       j: () => rx
+       j: () => AT,
+       n: () => RT
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L379-L390` → after: `L27-L875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L27-L875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/293.js#L27-L875) · [Before (L379-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/293.js#L379-L390)

```diff
-     let Kx = function(xx) {
-         return xx[xx.Linear = 0] = "Linear", xx[xx.CatmullRomSpline = 1] = "CatmullRomSpline", xx
-       }({}),
-       rx = function(xx) {
-         return xx[xx.NoLoop = 0] = "NoLoop", xx[xx.LoopOnLastFrame = 1] = "LoopOnLastFrame", xx[xx.HoldOnLastFrame = 2] = "HoldOnLastFrame", xx
-       }({}),
-       vx = function(xx) {
-         return xx[xx.Movement = 0] = "Movement", xx[xx.Action = 1] = "Action", xx[xx.Emote = 2] = "Emote", xx[xx.Custom = 3] = "Custom", xx
-       }({}),
-       Bx = function(xx) {
-         return xx[xx.Start = 0] = "Start", xx[xx.Stop = 1] = "Stop", xx
-       }({})
+     var dT = NT(32),
+       yT = NT(41852),
+       rT = NT(39907),
+       xT = NT(41860),
+       YT = NT(41843),
+       GT = NT(41867),
+       oT = NT(41879);
+ 
+     function VT(TT) {
+       var wT, NT;
+       const dT = (0, rT.k)();
+       return dT ? null === (wT = (0, yT.b)(dT.api, TT[0], TT[1], TT[2])) || void 0 === wT || null === (NT = wT.persisted) || void 0 === NT ? void 0 : NT.shared : void 0
+     }
+ 
+     function hT(TT) {
+       return `${TT[0]},${TT[1]},${TT[2]}`
+ ... (833 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/294.js` (bvbs3a.145410a6 → li2brt.08939313)

- **File**: `bundles/preprod.bloxd.io/chunks/js/294.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79)

#### 1. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L4` → after: `L4-L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L4-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/294.js#L4-L233) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/294.js#L4)

```diff
-   40424: (xx, Ex, Hx) => {
+   40022: (TT, wT, NT) => {
+     NT.r(wT), NT.d(wT, {
+       default: () => bT
+     });
+     var dT = NT(1318),
+       yT = NT.n(dT),
+       rT = NT(78),
+       xT = NT(1901),
+       YT = NT(1307),
+       GT = NT(143),
+       oT = NT(1414),
+       VT = NT(2514),
+       hT = NT(1828),
+       mT = NT(1891),
+       WT = NT(6092),
+       BT = NT(1763),
+ ... (214 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L6` → after: `L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/294.js#L235) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/294.js#L6)

```diff
-       settleGuestBackupConflict: () => Px
+       e: () => MT
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L8-L34` → after: `L237-L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L237-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/294.js#L237-L304) · [Before (L8-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/294.js#L8-L34)

```diff
-     var Kx = Hx(1382),
-       rx = Hx(2367),
-       vx = Hx(1524),
-       Bx = Hx(2300),
-       ox = Hx(25),
-       fx = Hx(2736),
-       cx = Hx(1404),
-       Tx = Hx(1102),
-       px = Hx(1331),
-       hx = Hx(2747);
-     async function Px() {
-       try {
-         await Bx.c;
-         const Ex = await px.userContextManager.getCurrentUserContext(),
-           Hx = Tx.c.heldConflict();
-         if (null === Hx) return;
- ... (11 more removed lines; see GitHub link above)
+     var dT = NT(1501),
+       yT = NT(1311),
+       rT = NT(1318),
+       xT = NT.n(rT),
+       YT = NT(78),
+       GT = NT(1876),
+       oT = NT(4709),
+       VT = NT(1414),
+       hT = NT(3873),
+       mT = NT(1842),
+       WT = NT(4643),
+       BT = NT(4381),
+       FT = NT(4767),
+       RT = NT(1337),
+       ST = NT(1513);
+     const AT = 15e3,
+ ... (52 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L36-L39` → after: `L306-L323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L306-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/294.js#L306-L323) · [Before (L36-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/294.js#L36-L39)

```diff
-         await async function(xx, Ex) {
-           if ("reason" in Ex) {
-             var Hx;
-             return "hasProgress" === Ex.reason && (null === (Hx = Tx.c.heldConflict()) || void 0 === Hx ? void 0 : Hx.pageAccountId) !== xx.pageAccountId ? void jx("held", xx) : (await Tx.c.settle(), void jx("hasProgress" === Ex.reason ? "Ap" : Ex.reason, xx))
+       }(NT, lT), eT = function(TT) {
+         const wT = (0, YT.useRef)(null),
+           NT = (0, YT.useRef)(0),
+           dT = (0, YT.useRef)(),
+           [yT, rT] = (0, YT.useState)({});
+         return (0, YT.useEffect)((() => {
+           const yT = null === TT || void 0 === TT ? void 0 : TT.entries;
+           if (!yT) return;
+           const xT = new Map(yT.map((TT => [TT.player.name, TT.value]))),
+             YT = wT.current;
+           if (wT.current = xT, null === YT) return;
+           const GT = {};
+           for (const [TT, wT] of xT) {
+             const dT = YT.get(TT);
+             void 0 !== dT && wT > dT && (GT[TT] = {
+               amount: wT - dT,
+ ... (2 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L41-L60` → after: `L325-L474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L325-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/294.js#L325-L474) · [Before (L41-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/294.js#L41-L60)

```diff
-           if (!Zx(await px.userContextManager.getCurrentUserContext(), xx)) return void jx("held", xx);
-           const {
-             backup: Kx
-           } = xx;
-           jx("yielded", xx);
-           const {
-             gameAccountReleased: rx
-           } = Ex, vx = await (0, hx.g)(Kx, {
-             leftKeepsGameAccount: !rx,
-             gameAccountReleased: rx
-           });
-           if (vx !== Kx.accountId) return void console.error(`The app's guest backup gave the device ${Kx.accountId}, but it signed in as ${vx}`);
-           (0, fx.e)(await px.userContextManager.getCurrentUserContext(), "welcomeBack")
-         }(Hx, Kx)
-       } catch (xx) {
-         console.error("Failed to settle the app's guest backup's conflict:", xx)
- ... (4 more removed lines; see GitHub link above)
+           0 !== Object.keys(GT).length && (rT(GT), clearTimeout(dT.current), dT.current = setTimeout((() => {
+             rT({})
+           }), DT))
+         }), [TT]), (0, YT.useEffect)((() => () => {
+           clearTimeout(dT.current)
+         }), []), yT
+       }("loaded" === gT.status ? gT.leaderboard : null), LT = function(TT) {
+         const [wT, NT] = (0, YT.useState)(null), dT = "loaded" === TT.status ? TT.leaderboard.goalProgress : void 0;
+         return (0, YT.useEffect)((() => {
+           dT && NT(dT)
+         }), [dT]), wT
+       }(gT), ET = hT.e[`profileEffect_${kT.prizePack}`], iT = ET ? null : (0, oT.d)(kT.prizePack);
+       if (XT) return null;
+       const cT = "loaded" === gT.status ? gT.leaderboard : null,
+         KT = null !== (wT = null === cT || void 0 === cT ? void 0 : cT.entries) && void 0 !== wT ? wT : null,
+         jT = null !== cT && void 0 !== cT && cT.own && null !== KT && !KT.some((TT => TT.isOwn)) ? cT.own : null;
+ ... (134 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L62-L63` → after: `L476-L477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L476-L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/294.js#L476-L477) · [Before (L62-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/294.js#L62-L63)

```diff
-         whamm: Hx,
-         type: vx
+         event: wT,
+         progress: NT
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L65-L78` → after: `L479-L518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L479-L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/294.js#L479-L518) · [Before (L65-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/294.js#L65-L78)

```diff
-       return Hx === Ex.pageAccountId && null !== vx && (vx === Kx.d.ANONYMOUS || (0, rx.d)(vx)) && !(0, ox.g)(ox.d.get("gameState"))
-     }
- 
-     function jx(xx, Ex) {
-       let {
-         unread: Hx,
-         pageAccountId: Kx,
-         backup: rx
-       } = Ex;
-       (0, vx.logClientLineFromEveryPage)("guest_backup_conflict", {
-         outcome: xx,
-         unread: Hx ? "1" : "0",
-         page: Kx,
-         backup: rx.accountId
+       const {
+         t: dT
+       } = (0, VT.G)(), yT = null !== NT && wT.prizeGoals.some(((TT, wT) => NT[wT] >= TT.target));
+       let rT = 1 === wT.prizeGoals.length ? "gameEvents:goalHeading" : "gameEvents:goalsHeading";
+       return yT && (rT = "gameEvents:prizeEarned"), (0, ST.jsxs)("div", {
+         className: "GameEventPanelGoals",
+         children: [(0, ST.jsx)("div", {
+           className: "GameEventPanelGoalsHeading",
+           children: dT(rT)
+         }), (0, ST.jsx)("div", {
+           className: "GameEventPanelGoalRow",
+           children: wT.prizeGoals.map(((TT, wT) => {
+             const yT = null === NT ? null : Math.min(NT[wT], TT.target);
+             return (0, ST.jsxs)(YT.Fragment, {
+               children: [wT > 0 && (0, ST.jsx)("div", {
+                 className: "GameEventPanelGoalsOr",
+ ... (24 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/295.js` (bvbs3a.145410a6 → li2brt.08939313)

- **File**: `bundles/preprod.bloxd.io/chunks/js/295.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad)

#### 1. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L4-L8` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/295.js#L4-L6) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/295.js#L4-L8)

```diff
-   42223: (xx, Ex, Hx) => {
-     Hx.r(Ex), Hx.d(Ex, {
-       reportShaderPackCouldntRun: () => px,
-       reportShaderPackFailedInGame: () => hx,
-       reportShaderPackSession: () => Px
+   40041: (TT, wT, NT) => {
+     NT.d(wT, {
+       d: () => ST
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L10-L17` → after: `L8-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L8-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/295.js#L8-L19) · [Before (L10-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/295.js#L10-L17)

```diff
-     var Kx = Hx(727),
-       rx = Hx(864),
-       vx = Hx(1828),
-       Bx = Hx(2225),
-       ox = Hx(1834),
-       fx = Hx(40441),
-       cx = Hx(1171),
-       Tx = Hx(5269);
+     var dT = NT(78),
+       yT = NT(1318),
+       rT = NT.n(yT),
+       xT = NT(40043),
+       YT = NT(4253),
+       GT = NT(4260);
+     const oT = new Map([
+       [GT.cb, () => NT.e(334).then((() => NT(53022))).then((TT => TT.default))]
+     ]);
+     var VT = NT(1763),
+       hT = NT(1513);
+     const mT = new Map;
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L37-L46` → after: `L23-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L23-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/295.js#L23-L139) · [Before (L37-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/295.js#L37-L46)

```diff
-       const Kx = null === (Hx = await Tx.shaderPackPage.preload()) || void 0 === Hx ? void 0 : Hx.listing,
-         Bx = (0, fx.d)();
-       Kx && null !== Bx && await ox.d.reportShaderPackSession(xx, {
-         packId: Kx.packId,
-         sourceHash: Kx.sourceHash,
-         game: (0, vx.i)(Ex, rx.y, "other"),
-         playSessionId: Bx,
-         visitSessionId: (0, cx.getVisitSessionId)()
-       })
-     }
+       const [NT, yT] = (0, dT.useState)(null);
+       return (0, dT.useEffect)((() => {
+         if (null === TT || mT.has(TT) || ! function(TT) {
+             return oT.has(TT)
+           }(TT)) return;
+         let wT = !0;
+         return async function(TT) {
+           const wT = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : oT).get(TT);
+           return wT ? wT().catch((wT => (console.error(`Failed to load achievement art for ${TT}`, wT), null))) : null
+         }(TT).then((NT => {
+           null !== NT && (mT.set(TT, NT), wT && yT({
+             scope: TT,
+             art: NT
+           }))
+         })), () => {
+           wT = !1
+ ... (101 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L48` → after: `L141-L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L141-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/295.js#L141-L321) · [Before (L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/295.js#L48)

```diff
-   40441: (xx, Ex, Hx) => {
+   40056: (TT, wT, NT) => {
+     NT.d(wT, {
+       B: () => FT,
+       F: () => oT,
+       H: () => mT,
+       K: () => WT,
+       N: () => hT,
+       P: () => XT,
+       c: () => MT,
+       d: () => uT,
+       e: () => GT,
+       i: () => ST,
+       l: () => BT,
+       o: () => kT,
+       q: () => AT,
+       r: () => DT,
+ ... (165 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L51-L53` → after: `L324-L325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L324-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/295.js#L324-L325) · [Before (L51-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/295.js#L51-L53)

```diff
-       g: () => Tx,
-       j: () => Px,
-       n: () => px
+       e: () => FT,
+       f: () => fT
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L55-L65` → after: `L327-L341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L327-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/295.js#L327-L341) · [Before (L55-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/295.js#L55-L65)

```diff
-     var Kx = Hx(468),
-       rx = Hx(1105),
-       vx = Hx(1176),
-       Bx = Hx(42);
-     const ox = {
-         idStorageKey: "playSessionId",
-         lastActivityStorageKey: "playSessionLastActivityMs",
-         expiryMs: 3e5
-       },
-       fx = "playSessionGameNameWithVariation",
-       cx = "wasMatchmakePlayer";
+     var dT = NT(78),
+       yT = NT(2075),
+       rT = NT.n(yT),
+       xT = NT(714),
+       YT = NT(727),
+       GT = NT(2279),
+       oT = NT(1876),
+       VT = NT(2093),
+       hT = NT(2086),
+       mT = NT(1337);
+     const WT = new(rT())({
+         ttl: 6e4,
+         max: 100
+       }),
+       BT = new Set;
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L68-L78` → after: `L344-L345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L344-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/295.js#L344-L345) · [Before (L68-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/295.js#L68-L78)

```diff
-       let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Bx.m;
-       (0, vx.h)(xx, ox)
-     }
- 
-     function px() {
-       (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Bx.m).setItem(cx, !0)
-     }
- 
-     function hx() {
-       let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Bx.m;
-       return (0, vx.e)(xx, ox)
+       WT.clear();
+       for (const TT of BT) TT()
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L82-L101` → after: `L349-L453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L349-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/295.js#L349-L453) · [Before (L82-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/295.js#L82-L101)

```diff
-       let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Bx.m;
-       const Hx = (0, vx.e)(Ex, ox),
-         Tx = function(xx) {
-           const Ex = xx.getItem(fx);
-           return "string" !== typeof Ex ? null : Ex
-         }(Ex),
-         px = function() {
-           return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Bx.m).getItem(cx)
-         }(Ex);
-       let hx;
-       return hx = null !== Hx && null !== Tx && (0, vx.g)(Ex, ox) && function(xx, Ex, Hx) {
-           const rx = (0, Kx.Vb)(xx),
-             vx = (0, Kx.Vb)(Ex),
-             Bx = (0, Kx.Qb)(xx),
-             ox = (0, Kx.Qb)(Ex);
-           return !(rx !== vx || !Hx) || rx === vx && Bx === ox
- ... (4 more removed lines; see GitHub link above)
+       var wT, NT, dT;
+       return `${null!==(wT=TT.playerUrlId)&&void 0!==wT?wT:""}|${null!==(NT=TT.playerLowerCaseName)&&void 0!==NT?NT:""}|${null!==(dT=TT.achScope)&&void 0!==dT?dT:""}|${!0===TT.achAll}`
+     }
+     const ST = new Set([420, 435]),
+       AT = new WeakSet;
+     const DT = 1500;
+ 
+     function MT(TT, wT) {
+       const NT = RT(wT),
+         dT = WT.get(NT);
+       if ((null === dT || void 0 === dT ? void 0 : dT.userContext) === TT) return dT.response;
+       const yT = async function(TT, wT) {
+         try {
+           return await TT()
+         } catch (dT) {
+           var NT;
+ ... (89 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/296.js` (bvbs3a.145410a6 → li2brt.08939313)

- **File**: `bundles/preprod.bloxd.io/chunks/js/296.js` (35 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/296.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/296.js#L4)

```diff
-   42445: (xx, Ex, Hx) => {
+   40051: (TT, wT, NT) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L55-L63` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/296.js#L8) · [Before (L55-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/296.js#L55-L63)

```diff
-       h: () => nx,
-       i: () => Ox,
-       m: () => wx,
-       o: () => Qx,
-       p: () => yx,
-       r: () => Xx,
-       u: () => Vx,
-       v: () => gx,
-       z: () => zx
+       f: () => hT
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L65-L125` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/296.js#L10) · [Before (L65-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/296.js#L65-L125)

```diff
-     var Kx = Hx(1722),
-       rx = Hx(30),
-       vx = Hx(1513),
-       Bx = Hx(3998),
-       ox = Hx(7166),
-       fx = Hx(7143),
-       cx = Hx(5906);
-     let Tx, px = !1,
-       hx = !1,
-       Px = !1,
-       Zx = !1;
-     const jx = 1300,
-       Yx = 3e3;
-     let Sx = 0,
-       dx = !1,
-       Gx = !1,
- ... (45 more removed lines; see GitHub link above)
+     var dT = NT(4260);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L128-L130` → after: `L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/296.js#L13) · [Before (L128-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/296.js#L128-L130)

```diff
-       return Ax.add(xx), () => {
-         Ax.delete(xx)
-       }
+       return Number.isInteger(TT) && TT > 0 && TT <= dT.s
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L133-L134` → after: `L16-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L16-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/296.js#L16-L18) · [Before (L133-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/296.js#L133-L134)

```diff
-     function Ix(xx) {
-       hx = !1, xx !== px && (px = xx, Zx = !1, clearTimeout(Tx), Px = !px && Rx, px ? (dx = !1, Gx = !1, ux = 0) : Dx() && !Rx && (Gx = !0), Rx = !1, px && !Dx() && ix(), Nx(), Px && ex())
+     function rT(TT, wT, NT, rT) {
+       const GT = (0, dT.ob)(wT);
+       return void 0 === wT.reward || rT && yT(wT.reward) || GT.push(`reward must be an integer 1-${dT.s}, in a set with a reward`), (0, dT.ib)(TT) || GT.push(`id must match ${dT.h} and not be a prototype key`), wT.progress && (Object.hasOwn(NT, wT.progress.counter) || GT.push(`pr … [truncated]
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L138-L182` → after: `L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/296.js#L23) · [Before (L138-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/296.js#L138-L182)

```diff
-       xx !== dx && (dx = xx, xx || ex())
-     }
- 
-     function yx() {
-       hx = !1, Zx || !0 !== (0, cx.k)() || (Zx = !0, clearTimeout(Tx), Tx = setTimeout(kx, jx))
-     }
- 
-     function Ux() {
-       return (!hx || performance.now() - Sx > Yx) && (hx = (0, fx.P)().lockPointer(), Sx = performance.now()), hx
-     }
- 
-     function kx() {
-       Mx() && Jx() && Ux()
-     }
- 
-     function Mx() {
- ... (29 more removed lines; see GitHub link above)
+       return void 0 === TT || /(Z|[+-]\d\d:\d\d)$/.test(TT) && !Number.isNaN(Date.parse(TT))
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L185-L188` → after: `L26-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L26-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/296.js#L26-L30) · [Before (L185-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/296.js#L185-L188)

```diff
-     function zx() {
-       hx = !1, Px = !1, Zx = !1, clearTimeout(Tx), dx = !1, Gx = !1, ux = 0, Rx = !1;
-       const xx = px;
-       px = !1, xx && Nx()
+     function GT(TT, wT) {
+       return void 0 === wT || void 0 !== TT.retiresAt && Date.parse(TT.retiresAt) <= Date.parse(wT) ? TT : {
+         ...TT,
+         retiresAt: wT
+       }
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L191-L193` → after: `L696-L700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L696-L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/296.js#L696-L700) · [Before (L191-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/296.js#L191-L193)

```diff
-     function Nx() {
-       for (const xx of [...Ax]) xx(px);
-       rx.l.ap("pointerLockUpdate", px)
+     function mT(TT, wT) {
+       var NT;
+       let dT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "achievement";
+       const yT = null === (NT = VT.find((wT => wT.set.scope === TT))) || void 0 === NT ? void 0 : NT.set;
+       return void 0 !== yT && Object.hasOwn("achievement" === dT ? yT.achievements : yT.counters, wT)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L196` → after: `L703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/296.js#L703) · [Before (L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/296.js#L196)

```diff
-   41121: (xx, Ex, Hx) => {
+   40076: (TT, wT, NT) => {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L198-L204` → after: `L705-L707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L705-L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/296.js#L705-L707) · [Before (L198-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/296.js#L198-L204)

```diff
-       c: () => hx,
-       f: () => ox,
-       j: () => px,
-       n: () => cx,
-       p: () => Bx,
-       t: () => Tx,
-       u: () => fx
+       b: () => yT,
+       d: () => BT,
+       h: () => hT
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L206-L208` → after: `L709-L720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L709-L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/296.js#L709-L720) · [Before (L206-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/296.js#L206-L208)

```diff
-     let Kx = null,
-       rx = null,
-       vx = null;
+     var dT = NT(37467);
+     const yT = !1,
+       rT = 12e3,
+       xT = 101,
+       YT = dT.d,
+       GT = (() => {
+         const TT = (rT / 1e3) ** (1 / (xT - 2)),
+           wT = 1e3 / YT,
+           NT = [0, 0];
+         for (let dT = 2; dT <= xT; dT++) NT.push(NT[dT - 1] + Math.round(wT * TT ** (dT - 2)) * YT);
+         return NT
+       })();
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L211-L215` → after: `L723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/296.js#L723) · [Before (L211-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/296.js#L211-L215)

```diff
-       Kx = xx
-     }
- 
-     function ox() {
-       return Kx
+       return TT < xT ? GT[TT + 1] - GT[TT] : rT
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L219-L223` → after: `L727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/296.js#L727) · [Before (L219-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/296.js#L219-L223)

```diff
-       rx = xx
-     }
- 
-     function cx() {
-       return rx
+       return TT <= xT ? GT[Math.max(TT, 1)] : GT[xT] + (TT - xT) * rT
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L227-L231` → after: `L731-L739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L731-L739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/296.js#L731-L739) · [Before (L227-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/296.js#L227-L231)

```diff
-       vx = xx
-     }
- 
-     function px() {
-       return vx
+       let wT;
+       if (TT >= GT[xT]) wT = xT + Math.floor((TT - GT[xT]) / rT);
+       else
+         for (wT = 1; GT[wT + 1] <= TT;) wT++;
+       return {
+         level: wT,
+         xpIntoLevel: TT - VT(wT),
+         xpForNextLevel: oT(wT)
+       }
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L233-L236` → after: `L741-L769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L741-L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/296.js#L741-L769) · [Before (L233-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/296.js#L233-L236)

```diff
- 
-     function hx() {
-       var xx, Ex;
-       return !0 === (null === (xx = rx) || void 0 === xx || null === (Ex = xx.currentViewer) || void 0 === Ex ? void 0 : Ex.inPlayback)
+     const mT = [
+         ["plain", 1],
+         ["bronze", 10],
+         ["silver", 20],
+         ["gold", 30],
+         ["diamond", 40],
+         ["emerald", 60],
+         ["amethyst", 80],
+         ["ruby", 100]
+       ],
+       WT = {
+         plain: "#959eab",
+         bronze: "#e3965a",
+         silver: "#aac6ea",
+         gold: "#f5d142",
+         diamond: "#66e6f5",
+ ... (13 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L239` → after: `L772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/296.js#L772) · [Before (L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/296.js#L239)

```diff
-   42435: (xx, Ex, Hx) => {
+   40062: (TT, wT, NT) => {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L243` → after: `L776-L778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L776-L778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/296.js#L776-L778) · [Before (L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/296.js#L243)

```diff
-       i: () => ox
+       h: () => mT,
+       k: () => oT,
+       n: () => WT
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L245-L308` → after: `L780-L789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L780-L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/296.js#L780-L789) · [Before (L245-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/296.js#L245-L308)

```diff
-     var Kx = Hx(42067),
-       rx = Hx(40091);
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
- ... (48 more removed lines; see GitHub link above)
+     var dT = NT(147),
+       yT = NT(4253),
+       rT = NT(4260),
+       xT = NT(4244);
+     const YT = 3,
+       GT = 64,
+       oT = 20,
+       VT = 64,
+       hT = 1;
+     new Set(["unlocks", "claims", "counters", "modesPlayed", "showcase", "showcaseChosenAt", "creatorGames", "seeds", "companions", "announcedOutOfGame", "schema"]), new Set(["equippedTitle", "levelRewardsClaimed", "playXpRate", "pinned"]);
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L311-L343` → after: `L792-L805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L792-L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/296.js#L792-L805) · [Before (L311-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/296.js#L311-L343)

```diff
-       const xx = (0, rx.i)();
-       return !0 === (null === xx || void 0 === xx ? void 0 : xx.isCoreRunning) ? function(xx) {
-         const Ex = vx(xx);
-         if (null === Ex) return [];
-         const {
-           terrainOpaque: Hx,
-           terrainTransparent: Kx,
-           terrainPack: rx,
-           earthSky: ox,
-           skyMeshes: fx,
-           regular: cx,
-           thin: Tx,
-           line: px,
-           text: hx,
-           particles: Px
-         } = Ex;
- ... (17 more removed lines; see GitHub link above)
+       return {
+         unlocks: (0, dT.g)(),
+         claims: (0, dT.g)(),
+         counters: (0, dT.g)(),
+         modesPlayed: [],
+         showcase: [],
+         showcaseChosenAt: 0,
+         creatorGames: [],
+         seeds: (0, dT.g)(),
+         companions: (0, dT.g)(),
+         announcedOutOfGame: [],
+         schema: hT,
+         unknownFields: (0, dT.g)()
+       }
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L363-L399` → after: `L809-L814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L809-L814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/296.js#L809-L814) · [Before (L363-L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/296.js#L363-L399)

```diff
-       const Ex = (0, Bx.i)();
-       return null !== Ex && +xx === Ex.api.localId
-     }
- 
-     function Px() {
-       px || (px = !0, (0, cx.g)(ox.m, (xx => {
-         var Ex, Hx;
-         const Kx = (0, fx.f)(ox.m, xx);
-         if (!(0, fx.b)(Kx)) return;
-         const vx = Kx;
-         (0, rx.c)(vx.XE, hx) && Zx(vx.qE, {
-           icon: vx.VE,
-           level: vx.lE,
-           displayName: null !== (Ex = vx.gE) && void 0 !== Ex ? Ex : null,
-           durationMs: null !== (Hx = vx.IE) && void 0 !== Hx ? Hx : null
-         })
- ... (21 more removed lines; see GitHub link above)
+       const wT = new Set(TT.filter((TT => {
+           var wT;
+           return "string" === typeof TT && (null === (wT = (0, yT.l)(TT)) || void 0 === wT ? void 0 : wT.scope) === rT.cb
+         }))),
+         NT = xT.c.filter((TT => wT.has(TT)));
+       return [...new Set([...NT, ...wT])].slice(0, VT)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L402-L442` → after: `L817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/296.js#L817) · [Before (L402-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/296.js#L402-L442)

```diff
-   42423: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       d: () => Tx
-     });
-     var Kx = Hx(7158),
-       rx = Hx(7155),
-       vx = Hx(42108),
-       Bx = Hx(42115);
-     const ox = new Set(Kx.N),
-       fx = Kx.N.map((xx => (new TextEncoder).encode(xx))),
-       cx = new Map;
- 
-     function Tx(xx, Ex) {
-       var Hx;
-       return null === (Hx = cx.get(xx)) || void 0 === Hx ? void 0 : Hx[Ex]
-     }(0, Bx.g)(Kx.ic.NewOtherEntitySettings, (xx => {
- ... (25 more removed lines; see GitHub link above)
+   40043: (TT, wT, NT) => {
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L445-L446` → after: `L820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/296.js#L820) · [Before (L445-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/296.js#L445-L446)

```diff
-       f: () => fx,
-       g: () => Tx
+       f: () => YT
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L448-L455` → after: `L822-L832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L822-L832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/296.js#L822-L832) · [Before (L448-L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/296.js#L448-L455)

```diff
-     var Kx = Hx(2440),
-       rx = Hx(1518),
-       vx = Hx(42100),
-       Bx = Hx(42103),
-       ox = Hx(42115);
-     const fx = new class {
-       constructor() {
-         this.members = new Map
+     var dT = NT(4253),
+       yT = NT(4260),
+       rT = NT(40051);
+     class xT {
+       constructor(TT) {
+         this.sets = TT, this.globalSet = void 0, this.setByScope = new Map, this.setsByGame = new Map;
+         const wT = TT.filter((TT => TT.games === yT.x));
+         if (1 !== wT.length) throw new Error(`Expected one global achievement set, got ${wT.length}`);
+         this.globalSet = wT[0];
+         for (const NT of TT) this.add(NT);
+         for (const NT of this.setsByGame.values()) NT.sort(((TT, wT) => TT.games.length - wT.games.length))
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L457-L475` → after: `L834-L840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L834-L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/296.js#L834-L840) · [Before (L457-L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/296.js#L457-L475)

```diff
-       apply(xx) {
-         const Ex = {
-           added: [],
-           removed: [],
-           settingChanges: []
-         };
-         for (const Kx of xx.HH) {
-           let xx = this.members.get(Kx.KH);
-           if (xx || (xx = {
-               name: null,
-               settings: {}
-             }, this.members.set(Kx.KH, xx), Ex.added.push(Kx.KH)), null !== Kx.rH && (xx.name = Kx.rH), null !== Kx.vH || Kx.BH.length > 0) {
-             const Hx = null === Kx.vH ? {} : JSON.parse(Kx.vH);
-             Object.assign(xx.settings, Hx);
-             for (const Ex of Kx.BH) delete xx.settings[Ex], Hx[Ex] = void 0;
-             Ex.settingChanges.push({
- ... (3 more removed lines; see GitHub link above)
+       add(TT) {
+         if (this.setByScope.has(TT.scope) || (0, dT.h)(TT.scope)) throw new Error(`Achievement set scope ${TT.scope} is taken by another set or reads as a custom game's`);
+         if (this.setByScope.set(TT.scope, TT), TT.games !== yT.x)
+           for (const NT of TT.games) {
+             var wT;
+             const dT = null !== (wT = this.setsByGame.get(NT)) && void 0 !== wT ? wT : [];
+             dT.push(TT), this.setsByGame.set(NT, dT)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L488-L498` → after: `L843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/296.js#L843) · [Before (L488-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/296.js#L488-L498)

```diff
-       has(xx) {
-         return this.members.has(xx)
-       }
-       ids() {
-         return [...this.members.keys()]
-       }
-       getName(xx) {
-         var Ex, Hx;
-         return null !== (Ex = null === (Hx = this.members.get(xx)) || void 0 === Hx ? void 0 : Hx.name) && void 0 !== Ex ? Ex : void 0
-       }
-       getSettings(xx) {
+       getAchievementSet(TT) {
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L500` → after: `L845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/296.js#L845) · [Before (L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/296.js#L500)

```diff
-         return null === (Ex = this.members.get(xx)) || void 0 === Ex ? void 0 : Ex.settings
+         return null !== (wT = this.setByScope.get(TT)) && void 0 !== wT ? wT : null
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L502` → after: `L847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/296.js#L847) · [Before (L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/296.js#L502)

```diff
-       getSetting(xx, Ex) {
+       getAchievementSetsForGame(TT) {
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L504` → after: `L849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/296.js#L849) · [Before (L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/296.js#L504)

```diff
-         return null === (Hx = this.members.get(xx)) || void 0 === Hx ? void 0 : Hx.settings[Ex]
+         return null !== (wT = this.setsByGame.get(TT)) && void 0 !== wT ? wT : []
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L506-L507` → after: `L851-L853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L851-L853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/296.js#L851-L853) · [Before (L506-L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/296.js#L506-L507)

```diff
-       clear() {
-         this.members.clear()
+       getModeKey(TT) {
+         var wT, NT;
+         return null !== (wT = null === (NT = this.getAchievementSetsForGame(TT)[0]) || void 0 === NT ? void 0 : NT.scope) && void 0 !== wT ? wT : TT
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L509-L570` → after: `L855-L858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L855-L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/296.js#L855-L858) · [Before (L509-L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/296.js#L509-L570)

```diff
-     };
-     let cx = {};
- 
-     function Tx(xx) {
-       return cx[xx]
-     }
-     const px = new rx.e;
- 
-     function hx(xx) {
-       return px.add(xx)
-     }
- 
-     function Px(xx) {
-       px.callEach(xx, "a roster listener")
-     }(0, ox.g)(vx._, (xx => {
-       const Ex = (0, Bx.f)(vx._, xx);
- ... (46 more removed lines; see GitHub link above)
+       getDefinition(TT) {
+         const wT = (0, dT.l)(TT),
+           NT = wT && this.getAchievementSet(wT.scope);
+         return NT && Object.hasOwn(NT.achievements, wT.name) ? NT.achievements[wT.name] : null
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L572-L620` → after: `L860-L863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L860-L863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/296.js#L860-L863) · [Before (L572-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/296.js#L572-L620)

```diff
-     })), (0, ox.d)((() => {
-       fx.clear(), cx = {}, Kx.c.clear(), Px({
-         kind: "reset",
-         resume: !1
-       })
-     })), (0, ox.f)((() => {
-       fx.clear(), Px({
-         kind: "reset",
-         resume: !0
-       })
-     }))
-   },
-   42426: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       e: () => nx,
-       h: () => Yx,
- ... (33 more removed lines; see GitHub link above)
+       getReward(TT) {
+         const wT = (0, dT.l)(TT),
+           NT = wT && this.getAchievementSet(wT.scope);
+         return NT ? (0, yT.S)(NT, wT.name) : null
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L622-L634` → after: `L865-L872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L865-L872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/296.js#L865-L872) · [Before (L622-L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/296.js#L622-L634)

```diff
-     }
- 
-     function jx(xx) {
-       let {
-         killer: Ex,
-         victim: Hx,
-         withItem: Kx
-       } = xx;
-       return {
-         killer: ux(Ex),
-         victim: ux(Hx),
-         withItem: Kx,
-         killstreak: 0
+       isClaimableIn(TT, wT) {
+         var NT;
+         if (null === this.getReward(TT)) return !0;
+         const yT = null === (NT = (0, dT.l)(TT)) || void 0 === NT ? void 0 : NT.scope;
+         return void 0 !== yT && wT.includes(yT)
+       }
+       getKnownKeys(TT) {
+         return TT.filter((TT => null !== this.getDefinition(TT)))
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L637-L650` → after: `L875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/296.js#L875) · [Before (L637-L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/296.js#L637-L650)

```diff
- 
-     function Yx(xx) {
-       Ax && Qx((() => "killed" === xx.kind ? Zx(xx.body) : jx(xx.body)))
-     }
-     const Sx = "#2727f1",
-       dx = "#912c2c";
- 
-     function Gx(xx, Ex) {
-       var Hx;
-       return px.f.has(xx) ? null === (Hx = px.f.getSettings(xx)) || void 0 === Hx ? void 0 : Hx[Ex] : (0, Tx.d)(xx, Ex)
-     }
- 
-     function ux(xx) {
-       var Ex, Hx, Bx, ox, Tx;
+     const YT = new xT(rT.b.map((TT => {
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L652-L655` → after: `L877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/296.js#L877) · [Before (L652-L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/296.js#L652-L655)

```diff
-         eId: hx,
-         name: Px,
-         colour: Zx,
-         lifeformType: jx
+         set: wT
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L854-L995` → after: `L880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/296.js#L880) · [Before (L854-L995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/296.js#L854-L995)

```diff
-     }
-     const ox = new TextEncoder,
-       fx = new TextDecoder;
- 
-     function cx(xx) {
-       return xx
-     }
-     let Tx;
- 
-     function px(xx) {
-       return null === xx || "object" !== typeof xx ? xx : [Bx(xx.policy), Bx(xx.DB)]
-     }
- 
-     function hx(xx) {
-       return null === xx || "object" !== typeof xx ? xx : [vx(xx.pH, cx), vx(xx.hT, cx)]
-     }
- ... (126 more removed lines; see GitHub link above)
+     })).sort(((TT, wT) => Number(wT.games === yT.x) - Number(TT.games === yT.x) || (TT.scope < wT.scope ? -1 : TT.scope > wT.scope ? 1 : 0))))
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/297.js` (bvbs3a.145410a6 → li2brt.08939313)

- **File**: `bundles/preprod.bloxd.io/chunks/js/297.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e)

#### 1. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L4-L96` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/297.js#L4) · [Before (L4-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/297.js#L4-L96)

```diff
-   40522: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       d: () => Tx,
-       h: () => fx
-     });
-     var Kx = Hx(1811),
-       rx = Hx(2460),
-       vx = Hx(2437);
-     const Bx = 1e4;
-     let ox = 0;
- 
-     function fx(xx) {
-       const Ex = ++ox;
-       return new Promise((Hx => {
-         const ox = Ex => {
-             fx(), clearTimeout(cx), !1 === (null === Ex || void 0 === Ex ? void 0 : Ex.ok) && (0, Kx.reportAnalyticsClick)({
- ... (77 more removed lines; see GitHub link above)
+   40103: (TT, wT, NT) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L101-L104` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/297.js#L10) · [Before (L101-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/297.js#L101-L104)

```diff
-       m: () => cx,
-       n: () => Bx,
-       q: () => Kx,
-       u: () => vx
+       l: () => DT
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L108-L174` → after: `L209-L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L209-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/297.js#L209-L379) · [Before (L108-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/297.js#L108-L174)

```diff
-     function rx(xx, Ex, Hx) {
-       const Kx = xx.filter((xx => xx.name !== Ex)),
-         rx = Kx.filter((xx => "none" === xx.role)).sort(((xx, Ex) => Ex.at - xx.at)),
-         vx = Kx.filter((xx => "none" !== xx.role)).sort(((xx, Ex) => Hx.indexOf(xx.role) - Hx.indexOf(Ex.role) || Ex.at - xx.at));
-       return [...xx.some((xx => xx.name === Ex)) && null !== Ex ? [Ex] : [], ...[...rx, ...vx].map((xx => xx.name))]
-     }
- 
-     function vx(xx, Ex) {
-       const Hx = xx.banned.map((xx => xx.name)),
-         Kx = new Set(Hx);
-       return {
-         here: rx(xx.here, Ex, xx.roles.map((xx => xx.role))),
-         away: xx.away.filter((xx => !Kx.has(xx.name))).map((xx => xx.name)),
-         banned: Hx
-       }
-     }
- ... (51 more removed lines; see GitHub link above)
+     function hT(TT) {
+       return Number.isFinite(TT) ? String(Math.round(10 * TT) / 10) : String(TT)
+     }
+ 
+     function mT(TT) {
+       return Number.isFinite(TT) ? TT.toFixed(1) : String(TT)
+     }
+     class WT {
+       constructor() {
+         this.frames = 0, this.looked = 0, this.idle = 0, this.uNT = 0, this.pastLimit = 0, this.lockSkips = 0, this.mW = 0, this.lost = 0, this.dropped = 0, this.longFrames = 0, this.dtMin = 1 / 0, this.dtMax = 0, this.dtSum = 0, this.raw = [0, 0], this.rawFrames = 0, this.turned … [truncated]
+       }
+       moved() {
+         return this.events > 0 || 0 !== this.raw[0] || 0 !== this.raw[1] || this.lockSkips > 0 || this.uNT > 0 || this.dropped > 0 || this.cameraSets > 0
+       }
+       unlooked() {
+         return this.locklessFrames > 0 && this.pointerMoves >= 2 && 0 === this.rawFrames
+ ... (155 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L176-L266` → after: `L381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/297.js#L381) · [Before (L176-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/297.js#L176-L266)

```diff
-         unban: !0
-       };
-       if ("gone" === xx.section) return fx;
-       const {
-         player: Hx
-       } = xx, Kx = "here" === xx.section, rx = cx(Hx), vx = Kx && Ex && null !== Hx.gamemode && Hx.can.gamemode;
-       return {
-         gamemode: vx,
-         roles: rx,
-         fixedRole: 0 !== rx.length || "none" === Hx.role && !vx ? null : Hx.role,
-         kick: Kx && Hx.can.kick,
-         ban: Hx.can.ban,
-         unban: !1
-       }
-     }
- 
- ... (75 more removed lines; see GitHub link above)
+         device: yT()
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/298.js` (bvbs3a.145410a6 → li2brt.08939313)

- **File**: `bundles/preprod.bloxd.io/chunks/js/298.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/298.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/298.js#L4-L6)

```diff
-   41338: (xx, Ex, Hx) => {
-     Hx.r(Ex), Hx.d(Ex, {
-       default: () => cE
+   40113: (TT, wT, NT) => {
+     NT.d(wT, {
+       showInterestPopup: () => GT
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L8-L21` → after: `L8-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L8-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/298.js#L8-L13) · [Before (L8-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/298.js#L8-L21)

```diff
-     Hx(8823);
-     var Kx = Hx(76),
-       rx = Hx(41346),
-       vx = Hx(41626),
-       Bx = Hx(41770),
-       ox = Hx(41821),
-       fx = Hx(41837),
-       cx = Hx(41937),
-       Tx = Hx(41945),
-       px = Hx(41527),
-       hx = Hx(41593),
-       Px = Hx(41949),
-       Zx = Hx(41955),
-       jx = Hx(41962);
+     NT(6601);
+     var dT = NT(78),
+       yT = NT(1720),
+       rT = NT(6609),
+       xT = NT(6235),
+       YT = NT(1513);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L23-L120` → after: `L15-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L15-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/298.js#L15-L30) · [Before (L23-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/298.js#L23-L120)

```diff
-     function Yx(xx) {
-       let Ex = [0, 1, 2, 0, 2, 3, 4, 5, 6, 4, 6, 7, 8, 9, 10, 8, 10, 11, 12, 13, 14, 12, 14, 15, 16, 17, 18, 16, 18, 19, 20, 21, 22, 20, 22, 23];
-       const Hx = [0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0],
-         Kx = [],
-         rx = xx.width || xx.size || 1,
-         vx = xx.height || xx.size || 1,
-         Bx = xx.depth || xx.size || 1,
-         ox = xx.wrap || !1;
-       let fx = void 0 === xx.topBaseAt ? 1 : xx.topBaseAt,
-         cx = void 0 === xx.bottomBaseAt ? 0 : xx.bottomBaseAt;
-       fx = (fx + 4) % 4, cx = (cx + 4) % 4;
-       let Tx = [2, 0, 3, 1][fx],
-         Px = [2, 0, 1, 3][cx],
-         Yx = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1];
-       if (ox) {
-         Ex = [2, 3, 0, 2, 0, 1, 4, 5, 6, 4, 6, 7, 9, 10, 11, 9, 11, 8, 12, 14, 15, 12, 13, 14], Yx = [-1, 1, 1, 1, 1, 1, 1, -1, 1, -1, -1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, 1, 1, 1, -1, 1, -1, -1, 1, -1, 1, -1, 1, -1, -1, 1, 1, -1, -1, 1, -1, -1, -1];
- ... (82 more removed lines; see GitHub link above)
+     function GT() {
+       const TT = {
+         saved: !1
+       };
+       return yT.NotificationProvider.showCustomPopup({
+         body: wT => (0, YT.jsx)(oT, {
+           onSave: NT => {
+             TT.saved = !0, (0, xT.m)(NT), wT()
+           },
+           onSkip: wT
+         }),
+         middleScreenPopupClassName: "InterestPopup",
+         disableExitButton: !0,
+         ignoreBackgroundPress: !0,
+         onClose: () => {
+           TT.saved || (0, xT.q)("popup")
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L659-L663` → after: `L37-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L37-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/298.js#L37-L38) · [Before (L659-L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/298.js#L659-L663)

```diff
-         heading: Ex,
-         pitch: Hx,
-         onViewFrom: rx,
-         onTurn: vx,
-         onFlip: Bx
+         onSave: wT,
+         onSkip: NT
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L665-L762` → after: `L40-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L40-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/298.js#L40-L45) · [Before (L665-L762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/298.js#L665-L762)

```diff
-       const {
-         t: ox
-       } = (0, Fx.J)(), fx = (0, Kx.useRef)(null), cx = jE({
-         heading: Ex,
-         pitch: Hx
-       }), Tx = YE(Ex), px = AE(cx, Tx), hx = rE + vE + 2, Px = KE.flatMap((xx => [1, -1].map((Ex => {
-         const Hx = RE(xx.direction, Ex);
-         return {
-           ...xx,
-           sign: Ex,
-           direction: Hx,
-           endX: hx + tE(Hx, Tx) * rE,
-           endY: hx - tE(Hx, px) * rE,
-           depth: tE(Hx, cx)
-         }
-       })))).sort(((xx, Ex) => Ex.depth - xx.depth));
- ... (82 more removed lines; see GitHub link above)
+       return (0, dT.useEffect)((() => {
+         (0, xT.l)()
+       }), []), (0, YT.jsx)(rT.b, {
+         onSave: wT,
+         onSkip: NT,
+         padDefaultFocus: !0
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/299.js` (bvbs3a.145410a6 → li2brt.08939313)

- **File**: `bundles/preprod.bloxd.io/chunks/js/299.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L4` → after: `L4-L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L4-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/299.js#L4-L263) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/299.js#L4)

```diff
-   42529: (xx, Ex, Hx) => {
+   40150: (TT, wT, NT) => {
+     NT.r(wT), NT.d(wT, {
+       PartyStripFigures: () => MT
+     });
+     var dT = NT(78),
+       yT = NT(6690),
+       rT = NT(37413),
+       xT = NT(40153),
+       YT = NT(40182),
+       GT = NT(6679),
+       oT = NT(39583),
+       VT = NT(39597),
+       hT = NT(6685);
+ 
+     function mT(TT) {
+       return (0, oT.e)(TT)
+ ... (244 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L7-L12` → after: `L266-L272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L266-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/299.js#L266-L272) · [Before (L7-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/299.js#L7-L12)

```diff
-       f: () => ox
-     });
-     var Kx = Hx(4202),
-       rx = Hx(1391),
-       vx = Hx(40225),
-       Bx = Hx(1482);
+       e: () => rT
+     });
+     const dT = new WeakMap;
+ 
+     function yT(TT, wT) {
+       return dT.set(TT, wT), TT
+     }
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L212-L699` → after: `L276-L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L276-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/299.js#L276-L278) · [Before (L212-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/299.js#L212-L699)

```diff
-       return null !== (Hx = xx.tiers.find((xx => xx.key === Ex))) && void 0 !== Hx ? Hx : xx.face
-     }
- 
-     function jx(xx, Ex) {
-       return xx.tiers.filter((xx => xx !== Ex))
-     }
- 
-     function Yx(xx, Ex) {
-       var Hx;
-       return null !== (Hx = xx.find((xx => Px(xx, Ex)))) && void 0 !== Hx ? Hx : null
-     }
- 
-     function Sx(xx) {
-       var Ex, Hx;
-       let Kx = null;
-       for (const Bx of xx) {
- ... (472 more removed lines; see GitHub link above)
+       return null !== (wT = dT.get(TT)) && void 0 !== wT ? wT : null
+     }
+   }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/300.js` (bvbs3a.145410a6 → li2brt.08939313)

- **File**: `bundles/preprod.bloxd.io/chunks/js/300.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03)

#### 1. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L4` → after: `L4-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L4-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/300.js#L4-L69) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/300.js#L4)

```diff
-   41123: (xx, Ex, Hx) => {
+   53349: (TT, wT, NT) => {
+     NT.r(wT), NT.d(wT, {
+       PostMatchWinners: () => WT
+     });
+     var dT = NT(78),
+       yT = NT(1318),
+       rT = NT.n(yT),
+       xT = NT(37413),
+       YT = NT(40153),
+       GT = NT(40182),
+       oT = NT(2541),
+       VT = NT(40486),
+       hT = NT(40489),
+       mT = NT(1513);
+     const WT = (0, dT.memo)((function(TT) {
+       var wT, NT;
+ ... (50 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L8-L9` → after: `L73-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L73-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/300.js#L73-L74) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/300.js#L8-L9)

```diff
-     var Kx = Hx(6683);
-     const rx = ["recordings", "videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail", "timeline"];
+     var dT = NT(78),
+       yT = NT(5331);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L11-L16` → after: `L76-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L76-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/300.js#L76-L85) · [Before (L11-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/300.js#L11-L16)

```diff
-     function vx(xx) {
-       return new Promise(((Ex, Hx) => {
-         xx.onsuccess = () => {
-           Ex(xx.result)
-         }, xx.onerror = () => {
-           Hx(xx.error)
+     function rT(TT, wT, NT) {
+       const rT = (0, dT.useRef)(null),
+         {
+           width: xT,
+           height: YT
+         } = (0, yT.d)(TT);
+       (0, dT.useEffect)((() => {
+         const NT = wT(TT.current);
+         return rT.current = NT, () => {
+           NT.close(), rT.current = null
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L18` → after: `L87-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L87-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/300.js#L87-L161) · [Before (L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/300.js#L18)

```diff
-       }))
+       }), [TT, wT]), (0, dT.useEffect)((() => {
+         xT <= 0 || YT <= 0 || rT.current.resize(xT, YT)
+       }), [xT, YT]), (0, dT.useEffect)((() => {
+         rT.current.show(NT)
+       }), [NT])
+     }
+   },
+   40153: (TT, wT, NT) => {
+     NT.d(wT, {
+       c: () => mT,
+       e: () => hT,
+       h: () => GT
+     });
+     var dT = NT(40161),
+       yT = NT(40156);
+ 
+ ... (59 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L22-L31` → after: `L165-L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L165-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/300.js#L165-L166) · [Before (L22-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/300.js#L22-L31)

```diff
-       return new Promise(((Ex, Hx) => {
-         xx.oncomplete = () => {
-           Ex()
-         }, xx.onerror = () => {
-           Hx(xx.error)
-         }, xx.onabort = () => {
-           var Ex;
-           Hx(null !== (Ex = xx.error) && void 0 !== Ex ? Ex : new Error("IndexedDB transaction aborted"))
-         }
-       }))
+       var wT;
+       return null !== (wT = dT.get(TT)) && void 0 !== wT ? wT : null
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/301.js` (bvbs3a.145410a6 → li2brt.08939313)

- **File**: `bundles/preprod.bloxd.io/chunks/js/301.js` (51 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9)

#### 1. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/301.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/301.js#L4)

```diff
-   41142: (xx, Ex, Hx) => {
+   40169: (TT, wT, NT) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L7` → after: `L7-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L7-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/301.js#L7-L8) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/301.js#L7)

```diff
-       h: () => OP
+       f: () => xT,
+       i: () => yT
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L9-L219` → after: `L10-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L10-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/301.js#L10-L15) · [Before (L9-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/301.js#L9-L219)

```diff
-     const Kx = "0.9.4",
-       rx = {
-         DEBUG: !1,
-         LIB_VERSION: "1.438.7",
-         LIB_NAME: "web",
-         JS_SDK_VERSION: Kx
-       };
-     var vx = rx;
-     const Bx = "$early_access_features",
-       ox = "$active_feature_flags",
-       fx = "$feature_flag_details",
-       cx = "$feature_flag_errors",
-       Tx = "$feature_flag_evaluated_at",
-       px = "$feature_flag_request_id",
-       hx = "$minimal_flag_called_events",
-       Px = "$enabled_feature_flags",
- ... (195 more removed lines; see GitHub link above)
+     const dT = 1024,
+       yT = 16,
+       rT = 36e4;
+     class xT {
+       constructor(TT) {
+         this.boneCount = TT, this.rotation = void 0, this.position = void 0, this.scale = void 0, this.touched = void 0, this.rotation = new Float64Array(3 * TT), this.position = new Float64Array(3 * TT), this.scale = new Float64Array(3 * TT).fill(1), this.touched = new Uint8Arra … [truncated]
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L221-L231` → after: `L17-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L17-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/301.js#L17-L25) · [Before (L221-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/301.js#L221-L231)

```diff
-     }
-     const UH = [!0, "true", 1, "1", "yes"],
-       kH = xx => hH(UH, xx),
-       MH = [!1, "false", 0, "0", "no"];
- 
-     function JH(xx, Ex, Hx, Kx, rx, vx, Bx) {
-       try {
-         var ox = xx[vx](Bx),
-           fx = ox.value
-       } catch (xx) {
-         return void Hx(xx)
+       clampToLimits() {
+         for (let TT = 0; TT < this.boneCount; TT++)
+           if (0 !== this.touched[TT])
+             for (let wT = 3 * TT; wT < 3 * TT + 3; wT++) {
+               const TT = this.rotation[wT],
+                 NT = this.position[wT],
+                 xT = this.scale[wT];
+               TT >= -36e4 && TT <= rT || (this.rotation[wT] = GT(TT, rT)), NT >= -1024 && NT <= dT || (this.position[wT] = GT(NT, dT)), xT >= -yT && xT <= yT || (this.scale[wT] = GT(xT, yT, 1))
+             }
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L233-L248` → after: `L27-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L27-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/301.js#L27-L31) · [Before (L233-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/301.js#L233-L248)

```diff
-       ox.done ? Ex(fx) : Promise.resolve(fx).then(Kx, rx)
-     }
- 
-     function eH(xx) {
-       return function() {
-         var Ex = this,
-           Hx = arguments;
-         return new Promise((function(Kx, rx) {
-           var vx = xx.apply(Ex, Hx);
- 
-           function Bx(xx) {
-             JH(vx, Kx, rx, Bx, ox, "next", xx)
-           }
- 
-           function ox(xx) {
-             JH(vx, Kx, rx, Bx, ox, "throw", xx)
+       reset() {
+         for (let TT = 0; TT < this.boneCount; TT++)
+           if (0 !== this.touched[TT]) {
+             this.touched[TT] = 0;
+             for (let wT = 3 * TT; wT < 3 * TT + 3; wT++) this.rotation[wT] = 0, this.position[wT] = 0, this.scale[wT] = 1
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L254-L277` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/301.js#L35) · [Before (L254-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/301.js#L254-L277)

```diff
-     const mH = ["amazonbot", "amazonproductbot", "app.hypefactors.com", "applebot", "archive.org_bot", "awariobot", "backlinksextendedbot", "baiduspider", "bingbot", "bingpreview", "chrome-lighthouse", "dataforseobot", "deepscan", "duckduckbot", "facebookexternal", "facebookcatal … [truncated]
-       LH = new Map,
-       OH = function(xx) {
-         let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
-         if (!xx) return !1;
-         const Hx = function(xx, Ex) {
-             let Hx = "";
-             for (let Kx = 0; Ex.length > Kx; Kx++) {
-               const xx = Ex[Kx];
-               Hx += xx.length + ":" + xx
-             }
-             return xx.length + ":" + xx + "|" + Ex.length + ":" + Hx
-           }(xx, Ex),
-           Kx = LH.get(Hx);
-         if (void 0 !== Kx) return Kx;
-         const rx = xx.toLowerCase(),
- ... (8 more removed lines; see GitHub link above)
+     class YT {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L279-L293` → after: `L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/301.js#L37) · [Before (L279-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/301.js#L279-L293)

```diff
-         this._buckets = {}, this._onBucketRateLimited = xx._onBucketRateLimited, this._bucketSize = WH(xx.bucketSize, 0, 100, xx._logger), this._refillRate = WH(xx.refillRate, 0, this._bucketSize, xx._logger), this._refillInterval = WH(xx.refillInterval, 0, 864e5, xx._logger)
-       }
-       _applyRefill(xx, Ex) {
-         const Hx = Math.floor((Ex - xx.lastAccess) / this._refillInterval);
-         Hx > 0 && (xx.tokens = Math.min(xx.tokens + Hx * this._refillRate, this._bucketSize), xx.lastAccess = xx.lastAccess + Hx * this._refillInterval)
-       }
-       consumeRateLimit(xx) {
-         var Ex;
-         const Hx = Date.now(),
-           Kx = String(xx);
-         let rx = this._buckets[Kx];
-         return rx ? this._applyRefill(rx, Hx) : (rx = {
-           tokens: this._bucketSize,
-           lastAccess: Hx
-         }, this._buckets[Kx] = rx), 0 === rx.tokens || (rx.tokens--, 0 === rx.tokens && (null === (Ex = this._onBucketRateLimited) || void 0 === Ex || Ex.call(this, xx)), 0 === rx.tokens)
+         this.rotation = void 0, this.position = void 0, this.scaleDelta = void 0, this.boneWeight = void 0, this.touched = void 0, this.overrides = void 0, this.touchedBones = void 0, this.touchedCount = 0, this.rotation = new Float64Array(3 * TT), this.position = new Float64Arra … [truncated]
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L295-L296` → after: `L39-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L39-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/301.js#L39-L40) · [Before (L295-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/301.js#L295-L296)

```diff
-       stop() {
-         this._buckets = {}
+       touch(TT, wT, NT) {
+         0 === this.touched[TT] && (this.touched[TT] = 1, this.touchedBones[this.touchedCount++] = TT), this.boneWeight[TT] += wT, NT && (this.overrides[TT] = 1)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L298-L419` → after: `L42-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L42-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/301.js#L42-L52) · [Before (L298-L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/301.js#L298-L419)

```diff
-     };
-     const zH = "Mobile",
-       NH = "Android",
-       CH = "Tablet",
-       sH = "Android Tablet",
-       xK = "iPad",
-       EK = "Apple Watch",
-       HK = "Safari",
-       KK = "BlackBerry",
-       rK = "Samsung Internet",
-       vK = "Chrome",
-       BK = "Chrome iOS",
-       oK = "Internet Explorer",
-       fK = "Internet Explorer Mobile",
-       cK = "Opera",
-       TK = "Microsoft Edge",
- ... (106 more removed lines; see GitHub link above)
+       applyTo(TT, wT, NT) {
+         let dT = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+         for (let yT = 0; yT < this.touchedCount; yT++) {
+           const rT = this.touchedBones[yT],
+             xT = this.boneWeight[rT];
+           if (NT || 1 === this.overrides[rT]) {
+             const NT = wT * Math.min(1, xT);
+             for (let wT = 3 * rT; wT < 3 * rT + 3; wT++) TT.rotation[wT] += (this.rotation[wT] / xT - TT.rotation[wT]) * NT, TT.position[wT] += (this.position[wT] / xT - TT.position[wT]) * NT, TT.scale[wT] += (1 + this.scaleDelta[wT] / xT - TT.scale[wT]) * NT
+           } else {
+             const NT = dT && xT > 1 ? wT / xT : wT;
+             for (let wT = 3 * rT; wT < 3 * rT + 3; wT++) TT.rotation[wT] += this.rotation[wT] * NT, TT.position[wT] += this.position[wT] * NT, TT.scale[wT] *= 1 + this.scaleDelta[wT] * NT
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L421-L483` → after: `L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/301.js#L54) · [Before (L421-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/301.js#L421-L483)

```diff
-           return [dK, ""]
-         }],
-         [/((iPhone|iPad|iPod).*?OS (\d+)_(\d+)_?(\d+)?|iPhone)/, xx => xx && xx[3] ? ["iOS", [xx[3], xx[4], xx[5] || "0"].join(".")] : ["iOS", ""]],
-         [/(watch.*\/(\d+\.\d+\.\d+)|watch os,(\d+\.\d+),)/i, xx => {
-           let Ex = "";
-           return xx && xx.length >= 3 && (Ex = tH(xx[2]) ? xx[3] : xx[2]), ["watchOS", Ex]
-         }],
-         [new RegExp("(Android (\\d+)\\.(\\d+)\\.?(\\d+)?|Android)", "i"), xx => xx && xx[2] ? [NH, [xx[2], xx[3], xx[4] || "0"].join(".")] : [NH, ""]],
-         [/Mac OS X (\d+)[_.](\d+)[_.]?(\d+)?/i, xx => {
-           const Ex = ["Mac OS X", ""];
-           return xx && xx[1] && (Ex[1] = [xx[1], xx[2], xx[3] || "0"].join(".")), Ex
-         }],
-         [/Mac/i, ["Mac OS X", ""]],
-         [/CrOS/, ["Chrome OS", ""]],
-         [/Linux|debian/i, ["Linux", ""]]
-       ],
- ... (47 more removed lines; see GitHub link above)
+           TT.touched[rT] = 1
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L486-L502` → after: `L57-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L57-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/301.js#L57-L61) · [Before (L486-L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/301.js#L486-L502)

```diff
-       return Ex
-     }
- 
-     function rr(xx, Ex) {
-       if (!Ex) return xx;
-       let Hx = [];
-       try {
-         Hx = Object.keys(Ex)
-       } catch (xx) {
-         Hx = []
-       }
-       for (const Kx of Hx) {
-         let Hx;
-         try {
-           Hx = Ex[Kx]
-         } catch (xx) {
- ... (1 more removed lines; see GitHub link above)
+       clear() {
+         for (let TT = 0; TT < this.touchedCount; TT++) {
+           const wT = this.touchedBones[TT];
+           this.touched[wT] = 0, this.overrides[wT] = 0, this.boneWeight[wT] = 0;
+           for (let TT = 3 * wT; TT < 3 * wT + 3; TT++) this.rotation[TT] = 0, this.position[TT] = 0, this.scaleDelta[TT] = 0
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L504-L524` → after: `L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/301.js#L63) · [Before (L504-L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/301.js#L504-L524)

```diff
-         Object.defineProperty(xx, Kx, {
-           value: Hx,
-           enumerable: !0,
-           writable: !0,
-           configurable: !0
-         })
-       }
-       return xx
-     }
-     Date, Date;
-     const vr = 3e5;
-     var Br = class {
-       record(xx) {
-         if ("too-large" === xx.kind) return;
-         if ("retry-later" !== xx.kind) return void this.reset();
-         if (!xx.retryAfterMs) return;
- ... (5 more removed lines; see GitHub link above)
+         this.touchedCount = 0
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L550-L563` → after: `L68-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L68-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/301.js#L68-L69) · [Before (L550-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/301.js#L550-L563)

```diff
-       const Hx = new Error(Ex);
-       try {
-         Object.defineProperty(Hx, "name", {
-           value: xx,
-           writable: !0,
-           enumerable: !0,
-           configurable: !0
-         })
-       } catch (xx) {}
-       return Hx
-     }
- 
-     function Tr(xx) {
-       return xx ? xx.split("#")[0] : xx
+       let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+       return Number.isNaN(TT) ? NT : Math.min(wT, Math.max(-wT, TT))
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L567-L576` → after: `L83-L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L83-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/301.js#L83-L84) · [Before (L567-L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/301.js#L567-L576)

```diff
-       try {
-         return xx()
-       } catch (xx) {
-         return
-       }
-     }
- 
-     function hr(xx, Ex) {
-       const Hx = setTimeout(xx, Ex);
-       return null != Hx && Hx.unref && (null == Hx || Hx.unref()), Hx
+       if ("iy" in TT) return UT.createAnimationScript(TT);
+       return new VT(TT).createAnimationScript()
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L579-L580` → after: `L87-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L87-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/301.js#L87-L89) · [Before (L579-L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/301.js#L579-L580)

```diff
-     function Pr(xx, Ex, Hx) {
-       return Zr.apply(this, arguments)
+     function GT(TT, wT, NT, yT) {
+       const rT = TT.iy <= 0 ? 1 : wT + NT * Math.max(0, yT) / TT.iy;
+       return TT.Ky === dT.o.LoopOnLastFrame ? rT % 1 : TT.Ky === dT.o.NoLoop && rT >= 1 ? null : Math.min(1, rT)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L582-L597` → after: `L91-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L91-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/301.js#L91-L101) · [Before (L582-L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/301.js#L582-L597)

```diff
- 
-     function Zr() {
-       return (Zr = eH((function*(xx, Ex, Hx) {
-         let Kx;
-         try {
-           return yield Promise.race([xx, new Promise(((xx, rx) => {
-             Kx = hr((() => {
-               try {
-                 null == Hx || Hx(), xx()
-               } catch (xx) {
-                 rx(xx)
-               }
-             }), Ex)
-           }))])
-         } finally {
-           clearTimeout(Kx)
+     class oT {
+       createAnimationScript(TT) {
+         const {
+           iy: wT,
+           loop: NT,
+           jy: dT
+         } = TT;
+         return {
+           iy: Math.round(wT),
+           Ky: this.createLoopMode(null !== NT && void 0 !== NT && NT),
+           jy: this.createNodeSkeletonAnimationScript(null !== dT && void 0 !== dT ? dT : null)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L639-L649` → after: `L104-L113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L104-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/301.js#L104-L113) · [Before (L639-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/301.js#L639-L649)

```diff
-       return Hx
-     }
- 
-     function dr(xx) {
-       for (var Ex = 1; arguments.length > Ex; Ex++) {
-         var Hx = null != arguments[Ex] ? arguments[Ex] : {};
-         Ex % 2 ? Sr(Object(Hx), !0).forEach((function(Ex) {
-           Yr(xx, Ex, Hx[Ex])
-         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(xx, Object.getOwnPropertyDescriptors(Hx)) : Sr(Object(Hx)).forEach((function(Ex) {
-           Object.defineProperty(xx, Ex, Object.getOwnPropertyDescriptor(Hx, Ex))
-         }))
+       createLoopMode(TT) {
+         switch (TT) {
+           case !1:
+             return dT.o.NoLoop;
+           case !0:
+             return dT.o.LoopOnLastFrame;
+           case "hold-on-last-frame":
+             return dT.o.HoldOnLastFrame
+         }
+         throw new Error(`Invalid loop mode schema: ${TT}`)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L651-L664` → after: `L115-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L115-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/301.js#L115-L136) · [Before (L651-L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/301.js#L651-L664)

```diff
-       return xx
-     }
-     let Gr, ur, ar, Rr;
- 
-     function tr(xx) {
-       var Ex;
-       const Hx = globalThis._posthogChunkIds,
-         Kx = globalThis._debugIds;
-       if (!Hx && !Kx) return;
-       const rx = Hx ? Object.keys(Hx) : [],
-         vx = Kx ? Object.keys(Kx) : [];
-       if (Rr && Ar(Hx, rx, ur) && Ar(Kx, vx, ar)) return Rr;
-       ur = Hx ? dr({}, Hx) : void 0, ar = Kx ? dr({}, Kx) : void 0, Rr = {}, null !== (Ex = Gr) && void 0 !== Ex || (Gr = {});
-       const Bx = (Ex, Hx) => {
+       createNodeSkeletonAnimationScript(TT) {
+         if (null === TT) return null;
+         const wT = {};
+         for (const NT in TT) {
+           const dT = TT[NT];
+           wT[NT] = this.createNodeAnimationScript(dT)
+         }
+         return wT
+       }
+       createNodeAnimationScript(TT) {
+         const {
+           timeline: wT
+         } = TT, NT = wT.filter((TT => Number.isFinite(TT.timeFraction)));
+         return NT.sort(((TT, wT) => TT.timeFraction - wT.timeFraction)), {
+           rotation: this.createTimelineFromKeyframes(NT, "rotation", WT),
+           position: this.createTimelineFromKeyframes(NT, "position", FT),
+ ... (6 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L670-L680` → after: `L140-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L140-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/301.js#L140-L141) · [Before (L670-L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/301.js#L670-L680)

```diff
-             Rr[vx] = Ex;
-             continue
-           }
-           const Bx = xx(rx);
-           for (let xx = Bx.length - 1; xx >= 0; xx--) {
-             var Kx;
-             const Hx = null === (Kx = Bx[xx]) || void 0 === Kx ? void 0 : Kx.filename;
-             if (Hx) {
-               Rr[Hx] = Ex, Gr[rx] = Hx;
-               break
-             }
+             const wT = this.createAnimationFrameWithoutPrecomputes(oT.timeFraction, TT, dT);
+             hT(wT) && yT.push(wT)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L683-L706` → after: `L144-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L144-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/301.js#L144-L154) · [Before (L683-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/301.js#L683-L706)

```diff
-       };
-       return Kx && Bx(vx, Kx), Hx && Bx(rx, Hx), Rr
-     }
- 
-     function Ar(xx, Ex, Hx) {
-       return xx && Hx ? Ex.length === Object.keys(Hx).length && Ex.every((Ex => xx[Ex] === Hx[Ex])) : xx === Hx
-     }
-     var br = class {
-       constructor(xx, Ex) {
-         let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
-         this.coercers = xx, this.stackParser = Ex, this.modifiers = Hx
-       }
-       buildFromUnknown(xx) {
-         let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-         const Hx = Ex && Ex.mechanism || {
-             handled: !0,
- ... (8 more removed lines; see GitHub link above)
+         const rT = [];
+         for (let oT = 0; oT < yT.length; oT++) {
+           var xT, YT, GT;
+           const TT = yT[oT],
+             wT = null !== (xT = yT[oT - 1]) && void 0 !== xT ? xT : TT,
+             dT = null !== (YT = yT[oT + 1]) && void 0 !== YT ? YT : TT,
+             VT = null !== (GT = yT[oT + 2]) && void 0 !== GT ? GT : dT;
+           rT.push({
+             ...TT,
+             ...NT(wT.post, wT.timeFraction, TT.post, TT.timeFraction, dT.pre, dT.timeFraction, VT.pre, VT.timeFraction)
+           })
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L709-L716` → after: `L158-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L158-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/301.js#L158-L159) · [Before (L709-L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/301.js#L709-L716)

```diff
-       modifyFrames(xx) {
-         var Ex = this;
-         return eH((function*() {
-           for (const Hx of xx) Hx.stacktrace && Hx.stacktrace.frames && GH(Hx.stacktrace.frames) && (Hx.stacktrace.frames = yield Ex.applyModifiers(Hx.stacktrace.frames));
-           return xx
-         }))()
-       }
-       coerceFallback(xx) {
+       createAnimationFrameWithoutPrecomputes(TT, wT, NT) {
+         let dT, yT, rT = null;
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L719-L722` → after: `L167-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L167-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/301.js#L167-L170) · [Before (L719-L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/301.js#L719-L722)

```diff
-           type: "Error",
-           value: "Unknown error",
-           stack: null === (Ex = xx.syntheticException) || void 0 === Ex ? void 0 : Ex.stack,
-           synthetic: !0
+           timeFraction: TT,
+           zy: this.createLerpMode(rT),
+           pre: NT(dT),
+           post: NT(yT)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L725-L735` → after: `L173-L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L173-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/301.js#L173-L174) · [Before (L725-L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/301.js#L725-L735)

```diff
-       parseStacktrace(xx, Ex) {
-         var Hx;
-         let Kx, rx;
-         if (null != xx.cause && (Kx = this.parseStacktrace(xx.cause, Ex)), "" != xx.stack && null != xx.stack) try {
-           rx = this.applyChunkIds(this.stackParser(xx.stack, xx.synthetic ? Ex.skipFirstLines : 0), Ex.chunkIdMap)
-         } catch (xx) {}
-         return dr(dr({}, xx), {}, {
-           cause: Kx,
-           stack: rx,
-           errors: null === (Hx = xx.errors) || void 0 === Hx ? void 0 : Hx.map((xx => this.parseStacktrace(xx, Ex)))
-         })
+       createLerpMode(TT) {
+         return null === TT ? dT.k.Linear : oT.LERP_MODE_SCHEMA_MAPPING[TT]
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L737-L738` → after: `L176-L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L176-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/301.js#L176-L183) · [Before (L737-L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/301.js#L737-L738)

```diff
-       applyChunkIds(xx, Ex) {
-         return xx.map((xx => (xx.filename && Ex && (xx.chunk_id = Ex[xx.filename]), xx)))
+     }
+     oT.LERP_MODE_SCHEMA_MAPPING = {
+       linear: dT.k.Linear,
+       "catmull-rom-spline": dT.k.CatmullRomSpline
+     };
+     class VT {
+       constructor(TT) {
+         this.animationSchema = TT
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L740-L743` → after: `L185-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L185-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/301.js#L185-L195) · [Before (L740-L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/301.js#L740-L743)

```diff
-       applyCoercers(xx, Ex) {
-         for (const Hx of this.coercers)
-           if (Hx.match(xx)) return Hx.coerce(xx, Ex);
-         return this.coerceFallback(Ex)
+       createAnimationScript() {
+         const {
+           animation_length: TT,
+           loop: wT,
+           bones: NT
+         } = this.animationSchema;
+         return {
+           iy: Math.round(1e3 * TT),
+           Ky: this.createLoopMode(null !== wT && void 0 !== wT && wT),
+           jy: this.createNodeSkeletonAnimationScript(null !== NT && void 0 !== NT ? NT : null)
+         }
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L745-L751` → after: `L197-L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L197-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/301.js#L197-L206) · [Before (L745-L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/301.js#L745-L751)

```diff
-       applyModifiers(xx) {
-         var Ex = this;
-         return eH((function*() {
-           let Hx = xx;
-           for (const xx of Ex.modifiers) Hx = yield xx(Hx);
-           return Hx
-         }))()
+       createLoopMode(TT) {
+         switch (TT) {
+           case !1:
+             return dT.o.NoLoop;
+           case !0:
+             return dT.o.LoopOnLastFrame;
+           case "hold_on_last_frame":
+             return dT.o.HoldOnLastFrame
+         }
+         throw new Error(`Invalid Blockbench loop mode schema: ${TT}`)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L753-L785` → after: `L208-L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L208-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/301.js#L208-L215) · [Before (L753-L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/301.js#L753-L785)

```diff
-       convertToExceptionList(xx, Ex) {
-         const Hx = [],
-           Kx = (xx, rx, vx) => {
-             var Bx;
-             const ox = Hx.length,
-               fx = void 0 === rx ? dr(dr({
-                 type: "string" == typeof Ex.type && Ex.type.length > 0 ? Ex.type : "generic"
-               }, "boolean" == typeof Ex.handled ? {
-                 handled: Ex.handled
-               } : void 0 === Ex.handled ? {
-                 handled: !0
-               } : {}), {}, {
-                 synthetic: "boolean" == typeof Ex.synthetic ? Ex.synthetic : xx.synthetic,
-                 exception_id: ox
-               }) : {
-                 type: "chained",
- ... (17 more removed lines; see GitHub link above)
+       createNodeSkeletonAnimationScript(TT) {
+         if (null === TT) return null;
+         const wT = {};
+         for (const NT in TT) {
+           const dT = TT[NT];
+           wT[NT] = this.createNodeAnimationScript(dT)
+         }
+         return wT
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L787-L788` → after: `L217-L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L217-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/301.js#L217-L222) · [Before (L787-L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/301.js#L787-L788)

```diff
-       buildParsingContext(xx) {
-         var Ex;
+       createNodeAnimationScript(TT) {
+         const {
+           rotation: wT,
+           position: NT,
+           scale: dT
+         } = TT;
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L790-L791` → after: `L224-L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L224-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/301.js#L224-L226) · [Before (L790-L791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/301.js#L790-L791)

```diff
-           chunkIdMap: tr(this.stackParser),
-           skipFirstLines: null !== (Ex = xx.skipFirstLines) && void 0 !== Ex ? Ex : 1
+           rotation: this.createAnimationTimeline(null !== wT && void 0 !== wT ? wT : null, DT, WT, !0),
+           position: this.createAnimationTimeline(null !== NT && void 0 !== NT ? NT : null, uT, FT, !1),
+           scale: this.createAnimationTimeline(null !== dT && void 0 !== dT ? dT : null, RT, FT, !1)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L794-L876` → after: `L229-L249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L229-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/301.js#L229-L249) · [Before (L794-L876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/301.js#L794-L876)

```diff
-       getAggregateErrors(xx) {
-         try {
-           if (IH(xx)) {
-             let Hx = Object.getPrototypeOf(xx);
-             for (let Kx = 0; Hx && 100 > Kx; Kx++) {
-               var Ex;
-               const Kx = null === (Ex = Object.getOwnPropertyDescriptor(Hx, "constructor")) || void 0 === Ex ? void 0 : Ex.value;
-               if ("function" == typeof Kx && "AggregateError" === Kx.name) {
-                 const Ex = xx.errors;
-                 return GH(Ex) ? Ex : void 0
-               }
-               Hx = Object.getPrototypeOf(Hx)
-             }
-           }
-         } catch (xx) {}
-       }
- ... (67 more removed lines; see GitHub link above)
+       createAnimationTimeline(TT, wT, NT, dT) {
+         if (null === TT) return [];
+         (Array.isArray(TT) || "number" === typeof TT) && (TT = {
+           "0.0": TT
+         });
+         const yT = Object.entries(TT).map((TT => {
+           let [NT, dT] = TT;
+           const yT = Number(NT) / this.animationSchema.animation_length;
+           return this.createAnimationFrameWithoutPrecomputes(yT, dT, wT)
+         })).filter(hT);
+         yT.sort(((TT, wT) => TT.timeFraction - wT.timeFraction)), dT && function(TT) {
+           for (let wT = 1; wT < TT.length; wT++) {
+             const NT = TT[wT - 1].post,
+               dT = TT[wT],
+               yT = fT(dT.pre),
+               rT = fT(dT.post),
+ ... (5 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L885` → after: `L252-L265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L252-L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/301.js#L252-L265) · [Before (L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/301.js#L885)

```diff
-         })
+         }(yT);
+         const rT = [];
+         for (let oT = 0; oT < yT.length; oT++) {
+           var xT, YT, GT;
+           const TT = yT[oT],
+             wT = null !== (xT = yT[oT - 1]) && void 0 !== xT ? xT : TT,
+             dT = null !== (YT = yT[oT + 1]) && void 0 !== YT ? YT : TT,
+             VT = null !== (GT = yT[oT + 2]) && void 0 !== GT ? GT : dT;
+           rT.push({
+             ...TT,
+             ...NT(wT.post, wT.timeFraction, TT.post, TT.timeFraction, dT.pre, dT.timeFraction, VT.pre, VT.timeFraction)
+           })
+         }
+         return rT
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L887-L889` → after: `L267-L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L267-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/301.js#L267-L286) · [Before (L887-L889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/301.js#L887-L889)

```diff
-     };
-     const Qr = /^([a-z][a-z0-9.+-]+):/i,
-       nr = ["http", "https", "file", "blob", "app", "capacitor", "ionic", "webpack", "webpack-internal", "ng"];
+       createAnimationFrameWithoutPrecomputes(TT, wT, NT) {
+         let dT, yT, rT = null;
+         if ("object" === typeof wT && "post" in wT) {
+           var xT;
+           rT = null !== (xT = wT.lerp_mode) && void 0 !== xT ? xT : null, yT = NT(wT.post), dT = void 0 !== wT.pre ? NT(wT.pre) : yT
+         } else {
+           const TT = NT(wT);
+           yT = TT, dT = TT
+         }
+         return {
+           timeFraction: TT,
+           zy: this.createLerpMode(rT),
+           pre: dT,
+           post: yT
+         }
+       }
+ ... (4 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L892-L894` → after: `L289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/301.js#L289) · [Before (L892-L894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/301.js#L892-L894)

```diff
-       if (!xx || "<anonymous>" === xx) return !1;
-       const Ex = Qr.exec(xx);
-       return !Ex || nr.includes(Ex[1].toLowerCase())
+       return Number.isFinite(TT.timeFraction) && mT(TT.pre) && mT(TT.post)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L897-L904` → after: `L292-L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L292-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/301.js#L292-L293) · [Before (L897-L904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/301.js#L897-L904)

```diff
-     function Dr(xx, Ex, Hx, Kx, rx) {
-       const vx = {
-         platform: xx,
-         filename: Ex,
-         function: "<anonymous>" === Hx ? "?" : Hx,
-         in_app: wr(Ex)
-       };
-       return tH(Kx) || (vx.lineno = Kx), tH(rx) || (vx.colno = rx), vx
+     function mT(TT) {
+       return Number.isFinite(TT[0]) && Number.isFinite(TT[1]) && Number.isFinite(TT[2])
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L946-L947` → after: `L296-L305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L296-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/301.js#L296-L305) · [Before (L946-L947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/301.js#L946-L947)

```diff
-     function kr(xx, Ex) {
-       return xx.filename === Ex.filename && xx.function === Ex.function && xx.module === Ex.module && xx.lineno === Ex.lineno && xx.colno === Ex.colno
+     function WT(TT, wT, NT, dT, yT, rT, xT, YT) {
+       const GT = rT - wT,
+         oT = rT - dT,
+         VT = YT - dT,
+         hT = [null, null, null];
+       for (let mT = 0; mT < hT.length; mT++) hT[mT] = BT(TT[mT], NT[mT], yT[mT], xT[mT], GT, VT);
+       return {
+         py: oT,
+         ny: hT
+       }
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L950-L965` → after: `L308-L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L308-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/301.js#L308-L312) · [Before (L950-L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/301.js#L950-L965)

```diff
-     function Mr(xx) {
-       for (let Ex = 1; 10 >= Ex; Ex++) {
-         const Hx = xx.length - 2 * Ex;
-         if (0 > Hx) break;
-         let Kx = !0;
-         for (let rx = 0; Ex > rx; rx++)
-           if (!kr(xx[Hx + rx], xx[Hx + Ex + rx])) {
-             Kx = !1;
-             break
-           } if (Kx) {
-           for (let Kx = 0; Ex > Kx; Kx++) xx[Hx + Kx] = xx[Hx + Ex + Kx];
-           return xx.length = Hx + Ex, {
-             start: Hx,
-             length: Ex
-           }
-         }
+     function BT(TT, wT, NT, dT, rT, xT) {
+       return {
+         Jy: yT.d.computeShortestRotation(TT, NT) / rT,
+         Oy: yT.d.computeShortestRotation(wT, dT) / xT,
+         delta: yT.d.computeShortestRotation(wT, NT)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L969-L972` → after: `L316-L329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L316-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/301.js#L316-L329) · [Before (L969-L972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/301.js#L969-L972)

```diff
-     function Jr(xx, Ex) {
-       const Hx = Ex.start + Ex.length,
-         Kx = mr(xx, Ex);
-       Kx && xx.splice(Hx + Kx === xx.length ? Hx : Ex.start, Kx)
+     function FT(TT, wT, NT, dT, yT, rT, xT, YT) {
+       const GT = rT - wT,
+         oT = rT - dT,
+         VT = YT - dT,
+         hT = [null, null, null];
+       for (let mT = 0; mT < hT.length; mT++) hT[mT] = {
+         Jy: (yT[mT] - TT[mT]) / GT,
+         Oy: (xT[mT] - NT[mT]) / VT,
+         delta: yT[mT] - NT[mT]
+       };
+       return {
+         py: oT,
+         ny: hT
+       }
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L975-L978` → after: `L332-L333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L332-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/301.js#L332-L333) · [Before (L975-L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/301.js#L975-L978)

```diff
-     function er(xx, Ex) {
-       let Hx = Ex.start;
-       for (; Hx > 0 && kr(xx[Hx - 1], xx[Hx - 1 + Ex.length]);) Hx--;
-       return Ex.start - Hx
+     function RT(TT) {
+       return ST("number" === typeof TT ? [TT, TT, TT] : TT)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L981-L985` → after: `L336-L337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L336-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/301.js#L336-L337) · [Before (L981-L985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/301.js#L981-L985)

```diff
-     function mr(xx, Ex) {
-       const Hx = Ex.start + Ex.length;
-       let Kx = Hx;
-       for (; xx.length > Kx && kr(xx[Kx], xx[Kx - Ex.length]);) Kx++;
-       return Kx - Hx
+     function ST(TT) {
+       return [AT(TT[0]), AT(TT[1]), AT(TT[2])]
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L988-L992` → after: `L340-L341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L340-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/301.js#L340-L341) · [Before (L988-L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/301.js#L988-L992)

```diff
-     function Lr(xx, Ex) {
-       const Hx = Ex[0];
-       let Kx = xx.length - (Hx ? er(xx, Hx) : 0);
-       for (const rx of Ex) Kx -= mr(xx, rx);
-       return Kx
+     function AT(TT) {
+       return Number.isFinite(TT) ? Math.min(xT.i, Math.max(-xT.i, TT)) : TT
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L995-L1001` → after: `L344-L346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L344-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/301.js#L344-L346) · [Before (L995-L1001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/301.js#L995-L1001)

```diff
-     function Or(xx, Ex, Hx) {
-       for (let Kx = 0; xx.length > Kx; Kx++) {
-         const rx = xx[(Ex + Kx) % xx.length],
-           vx = xx[(Hx + Kx) % xx.length];
-         if (rx !== vx) return vx > rx
-       }
-       return !1
+     function DT(TT) {
+       const [wT, NT, dT] = TT, xT = -(0, rT.n)(wT), YT = -(0, rT.n)(NT), GT = (0, rT.n)(dT), oT = yT.d.quaternionFromEulerZYX(xT, YT, GT);
+       return yT.d.eulerYXZFromQuaternion(oT)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1003-L1110` → after: `L348-L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L348-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/301.js#L348-L350) · [Before (L1003-L1110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/301.js#L1003-L1110)

```diff
-     var Wr = class {
-         match(xx) {
-           return this.isDOMException(xx) || this.isDOMError(xx)
-         }
-         coerce(xx, Ex) {
-           const Hx = AH(xx.stack);
-           return {
-             type: this.getType(xx),
-             value: this.getValue(xx),
-             stack: Hx ? xx.stack : void 0,
-             cause: xx.cause ? Ex.next(xx.cause) : void 0,
-             synthetic: !1
-           }
-         }
-         getType(xx) {
-           return this.isDOMError(xx) ? "DOMError" : "DOMException"
- ... (92 more removed lines; see GitHub link above)
+     VT.LERP_MODE_SCHEMA_MAPPING = {
+       linear: dT.k.Linear,
+       catmullrom: dT.k.CatmullRomSpline
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1112` → after: `L352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/301.js#L352) · [Before (L1112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/301.js#L1112)

```diff
-     const sr = ["fatal", "error", "warning", "log", "info", "debug"];
+     const MT = 1 / 16;
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1115-L1122` → after: `L355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/301.js#L355) · [Before (L1115-L1122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/301.js#L1115-L1122)

```diff
-       let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 40;
-       const Hx = Object.keys(xx);
-       if (Hx.sort(), !Hx.length) return "[object has no keys]";
-       for (let Kx = Hx.length; Kx > 0; Kx--) {
-         const xx = Hx.slice(0, Kx).join(", ");
-         if (Ex >= xx.length) return Kx === Hx.length ? xx : xx.length > Ex ? `${xx.slice(0,Ex)}...` : xx
-       }
-       return ""
+       return [-TT[0] * MT, TT[1] * MT, TT[2] * MT]
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1830-L1933` → after: `L359-L360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L359-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/301.js#L359-L360) · [Before (L1830-L1933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/301.js#L1830-L1933)

```diff
-       try {
-         return Kr(String(xx))
-       } catch (xx) {
-         return Hr
-       }
-     }
- 
-     function tB(xx, Ex, Hx, Kx) {
-       const rx = xx.level || "info",
-         {
-           text: vx,
-           number: Bx
-         } = uB[rx] || aB,
-         ox = function() {
-           let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now();
-           return String(xx) + "000000"
- ... (88 more removed lines; see GitHub link above)
+       const [wT, NT, dT] = TT;
+       return [wT >= 0 ? Math.PI - wT : -Math.PI - wT, kT(NT + Math.PI), kT(dT + Math.PI)]
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L2077-L2378` → after: `L364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/301.js#L364) · [Before (L2077-L2378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/301.js#L2077-L2378)

```diff
-       return String(xx) + "000000"
-     }
- 
-     function qB(xx, Ex, Hx, Kx) {
-       let rx = "";
-       return Kx && (rx = Object.keys(Kx).sort().map((xx => `${JSON.stringify(xx)}:${JSON.stringify(Kx[xx])}`)).join(",")), `${xx}\0${Ex}\0${null!=Hx?Hx:""}\0${rx}`
-     }
-     var gB = class {
-       constructor(xx, Ex, Hx) {
-         this._instance = xx, this._config = Ex, this._logger = Hx, this._series = new Map, this._flushTimer = new QB((() => this.flush().catch((xx => {
-           this._logger.error("Metrics flush failed:", xx)
-         })))), this._flushPromise = null, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set, this._retryAfter = new Br, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._generation = 0
-       }
-       count(xx) {
-         let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
-           Hx = arguments.length > 2 ? arguments[2] : void 0;
- ... (286 more removed lines; see GitHub link above)
+       return yT.d.mod(TT + Math.PI, 2 * Math.PI) - Math.PI
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L2382-L2400` → after: `L368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/301.js#L368) · [Before (L2382-L2400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/301.js#L2382-L2400)

```diff
-       if (!nH(xx))
-         if (GH(xx)) xx.forEach(Ex);
-         else if ((xx => xx instanceof FormData)(xx)) xx.forEach(((xx, Hx) => Ex(xx, Hx)));
-       else
-         for (const Hx in xx) SH.call(xx, Hx) && Ex(xx[Hx], Hx)
-     }
-     const kB = function(xx) {
-       for (var Ex = arguments.length, Hx = new Array(Ex > 1 ? Ex - 1 : 0), Kx = 1; Kx < Ex; Kx++) Hx[Kx - 1] = arguments[Kx];
-       for (const rx of Hx)
-         for (const Ex in rx) void 0 !== rx[Ex] && (xx[Ex] = rx[Ex]);
-       return xx
-     };
- 
-     function MB(xx) {
-       const Ex = Object.keys(xx);
-       let Hx = Ex.length;
- ... (3 more removed lines; see GitHub link above)
+       return Math.abs(yT.d.computeShortestRotation(TT[0], wT[0])) + Math.abs(yT.d.computeShortestRotation(TT[1], wT[1])) + Math.abs(yT.d.computeShortestRotation(TT[2], wT[2]))
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L2402-L2411` → after: `L370-L381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L370-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/301.js#L370-L381) · [Before (L2402-L2411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/301.js#L2402-L2411)

```diff
-     const JB = function(xx) {
-         return function() {
-           try {
-             for (var Ex = arguments.length, Hx = new Array(Ex), Kx = 0; Kx < Ex; Kx++) Hx[Kx] = arguments[Kx];
-             return xx.apply(this, Hx)
-           } catch (xx) {
-             IB.critical("Implementation error. Please turn on debug mode and open a ticket on https://app.posthog.com/home#panel=support%3Asupport%3A."), IB.critical(xx)
-           }
-         }
-       },
+     const UT = new oT
+   },
+   40173: (TT, wT, NT) => {
+     NT.d(wT, {
+       e: () => xT,
+       i: () => rT,
+       k: () => dT,
+       o: () => yT
+     });
+     let dT = function(TT) {
+         return TT[TT.Linear = 0] = "Linear", TT[TT.CatmullRomSpline = 1] = "CatmullRomSpline", TT
+       }({}),
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L2413-L2681` → after: `L383-L384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L383-L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/301.js#L383-L384) · [Before (L2413-L2681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/301.js#L2413-L2681)

```diff
-         const Ex = {};
-         return UB(xx, (function(xx, Hx) {
-           (AH(xx) && xx.length > 0 || wH(xx)) && (Ex[Hx] = xx)
-         })), Ex
-       };
- 
-     function mB(xx) {
-       const Ex = dr({}, xx);
-       for (const Hx of ["name", "message", "stack", "cause", "errors"]) try {
-         Hx in xx && (Ex[Hx] = xx[Hx])
-       } catch (xx) {}
-       return Ex
-     }
-     const LB = ["herokuapp.com", "vercel.app", "netlify.app"];
- 
-     function OB(xx) {
- ... (253 more removed lines; see GitHub link above)
+         return TT[TT.NoLoop = 0] = "NoLoop", TT[TT.LoopOnLastFrame = 1] = "LoopOnLastFrame", TT[TT.HoldOnLastFrame = 2] = "HoldOnLastFrame", TT
+       }({}),
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L2683-L4854` → after: `L386-L387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L386-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/301.js#L386-L387) · [Before (L2683-L4854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/301.js#L2683-L4854)

```diff
-         let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
-         const Hx = {};
-         return [...po, ...Ex].forEach((Ex => {
-           const Kx = xx[Ex];
-           tH(Kx) || QH(Kx) || "" === Kx || (Hx[Ex] = Kx)
-         })), Hx
-       },
-       Yo = xx => {
-         let Ex = 5381,
-           Hx = 2166136261;
-         for (let Kx = 0; xx.length > Kx; Kx++) {
-           const rx = xx.charCodeAt(Kx);
-           Ex = 33 * Ex ^ rx, Hx = Math.imul(Hx ^ rx, 16777619)
-         }
-         return xx.length.toString(36) + "." + (Ex >>> 0).toString(36) + "." + (Hx >>> 0).toString(36)
-       },
- ... (2156 more removed lines; see GitHub link above)
+         return TT[TT.Movement = 0] = "Movement", TT[TT.Action = 1] = "Action", TT[TT.Emote = 2] = "Emote", TT[TT.Custom = 3] = "Custom", TT
+       }({}),
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L4856-L12778` → after: `L389-L390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L389-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/301.js#L389-L390) · [Before (L4856-L12778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/301.js#L4856-L12778)

```diff
-         for (var Ex = xx.length; Ex && !xx[--Ex];);
-         for (var Hx = new ec(++Ex), Kx = 0, rx = xx[0], vx = 1, Bx = function(xx) {
-             Hx[Kx++] = xx
-           }, ox = 1; Ex >= ox; ++ox)
-           if (xx[ox] == rx && ox != Ex) ++vx;
-           else {
-             if (!rx && vx > 2) {
-               for (; vx > 138; vx -= 138) Bx(32754);
-               vx > 2 && (Bx(vx > 10 ? vx - 11 << 5 | 28690 : vx - 3 << 5 | 12305), vx = 0)
-             } else if (vx > 3) {
-               for (Bx(rx), --vx; vx > 6; vx -= 6) Bx(8304);
-               vx > 2 && (Bx(vx - 3 << 5 | 8208), vx = 0)
-             }
-             for (; vx--;) Bx(rx);
-             vx = 1, rx = xx[ox]
-           } return [Hx.subarray(0, Kx), Ex]
- ... (7907 more removed lines; see GitHub link above)
+         return TT[TT.Start = 0] = "Start", TT[TT.Stop = 1] = "Stop", TT
+       }({})
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/302.js` (bvbs3a.145410a6 → li2brt.08939313)

- **File**: `bundles/preprod.bloxd.io/chunks/js/302.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L4-L10` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/302.js#L4-L6) · [Before (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/302.js#L4-L10)

```diff
-   41254: (xx, Ex, Hx) => {
-     Hx.r(Ex), Hx.d(Ex, {
-       getBlockFaces: () => hx,
-       getIngameIconUrl: () => jx,
-       getItemIconUrl: () => Zx,
-       getItemTextureUrl: () => Px,
-       getParticleTextureUrl: () => Yx
+   40192: (TT, wT, NT) => {
+     NT.d(wT, {
+       settleGuestBackupConflict: () => WT
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L12-L23` → after: `L8-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L8-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/302.js#L8-L57) · [Before (L12-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/302.js#L12-L23)

```diff
-     var Kx = Hx(12135),
-       rx = Hx(41257),
-       vx = Hx(12044),
-       Bx = Hx(5616);
-     const ox = new Set,
-       fx = new Set;
-     let cx = null;
- 
-     function Tx(xx) {
-       ox.has(xx) || (ox.add(xx), fx.add(xx), cx ??= setTimeout((() => {
-         console.warn(`Docs gallery: no default texture for ${fx.size} names`, [...fx]), fx.clear(), cx = null
-       }), 1e3))
+     var dT = NT(1180),
+       yT = NT(2422),
+       rT = NT(1561),
+       xT = NT(2372),
+       YT = NT(26),
+       GT = NT(2793),
+       oT = NT(1424),
+       VT = NT(1103),
+       hT = NT(1345),
+       mT = NT(2809);
+     async function WT() {
+       try {
+         await xT.c;
+         const wT = await hT.userContextManager.getCurrentUserContext(),
+           NT = VT.b.heldConflict();
+         if (null === NT) return;
+ ... (34 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L27-L31` → after: `L61-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L61-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/302.js#L61-L65) · [Before (L27-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/302.js#L27-L31)

```diff
-       try {
-         return (0, vx.getDefaultTexture)(xx, Ex).url
-       } catch {
-         return Tx(xx), null
-       }
+       let {
+         whamm: NT,
+         type: rT
+       } = TT;
+       return NT === wT.pageAccountId && null !== rT && (rT === dT.d.ANONYMOUS || (0, yT.b)(rT)) && !(0, YT.d)(YT.b.get("gameState"))
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L34-L236` → after: `L68-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L68-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/302.js#L68-L79) · [Before (L34-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/302.js#L34-L236)

```diff
-     function hx(xx) {
-       var Ex, Hx;
-       const vx = rx.o[xx];
-       if (!vx || vx.itemTexture || !vx.textureInfo) return null;
-       const {
-         textureInfo: ox,
-         texturePerSide: fx
-       } = vx, cx = xx => {
-         return "string" === typeof(Ex = fx && Array.isArray(ox) ? ox[fx[xx]] : ox) ? px(Ex, Bx.i.BLOCK) : Ex && "object" === typeof Ex && "animTextures" in Ex ? px((0, Kx.o)(Ex), Bx.i.BLOCK) : null;
-         var Ex
-       }, Tx = cx(2);
-       return Tx ? {
-         top: Tx,
-         left: null !== (Ex = cx(4)) && void 0 !== Ex ? Ex : Tx,
-         right: null !== (Hx = cx(0)) && void 0 !== Hx ? Hx : Tx
-       } : null
- ... (187 more removed lines; see GitHub link above)
+     function FT(TT, wT) {
+       let {
+         unread: NT,
+         pageAccountId: dT,
+         backup: yT
+       } = wT;
+       (0, rT.logClientLineFromEveryPage)("guest_backup_conflict", {
+         outcome: TT,
+         unread: NT ? "1" : "0",
+         page: dT,
+         backup: yT.accountId
+       })
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/303.js` (bvbs3a.145410a6 → li2brt.08939313)

- **File**: `bundles/preprod.bloxd.io/chunks/js/303.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405)

#### 1. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/303.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/303.js#L4)

```diff
-   41309: (xx, Ex, Hx) => {
+   41998: (TT, wT, NT) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L6` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/303.js#L6-L8) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/303.js#L6)

```diff
-       playDocsSound: () => fx
+       reportShaderPackCouldntRun: () => hT,
+       reportShaderPackFailedInGame: () => mT,
+       reportShaderPackSession: () => WT
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L8-L12` → after: `L10-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L10-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/303.js#L10-L17) · [Before (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/303.js#L8-L12)

```diff
-     var Kx = Hx(7234),
-       rx = Hx(12032),
-       vx = Hx(1404),
-       Bx = Hx(12026);
-     const ox = new Map;
+     var dT = NT(714),
+       yT = NT(869),
+       rT = NT(1865),
+       xT = NT(2279),
+       YT = NT(1876),
+       GT = NT(40218),
+       oT = NT(1205),
+       VT = NT(5364);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L14-L71` → after: `L19-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L19-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/303.js#L19-L29) · [Before (L14-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/303.js#L14-L71)

```diff
-     function fx(xx, Ex, Hx, fx, cx) {
-       let Tx, px = 0;
-       if (Ex) Tx = new Kx.Howl({
-         src: [`${vx.clientSideServerUrls.staticUrl}/sounds/music/${xx}.mp3`],
-         html5: !0,
-         volume: Hx
-       });
-       else {
-         const Ex = (0, rx.s)(xx);
-         px = Ex.ms / 1e3, Tx = ox.get(xx), Tx || (Tx = new Kx.Howl({
-           src: [...Ex.src],
-           volume: 1
-         }), ox.set(xx, Tx))
-       }
-       const hx = Ex ? Tx.play() : Tx.play(Bx.d);
-       Tx.volume(Hx, hx), fx > 0 && Tx.seek(fx, hx);
- ... (42 more removed lines; see GitHub link above)
+     function hT(TT) {
+       (0, xT.reportClientError)("matchmake_failed", TT, dT.r[dT.r.SHADER_PACK])
+     }
+ 
+     function mT() {
+       hT("shaderPack:failedToCompile"), VT.shaderPackPage.loadActivePreset().then((async TT => {
+         if (null !== TT && void 0 !== TT && TT.presetCopy) {
+           const {
+             turnOffFailedPreset: wT
+           } = await NT.e(174).then((() => NT(9064)));
+           await wT(TT.presetCopy)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L73` → after: `L31-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L31-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/303.js#L31-L101) · [Before (L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/303.js#L73)

```diff
-       }
+       })).catch((TT => {
+         console.error("Failed to turn off the shader pack preset", TT)
+       }))
+     }
+     async function WT(TT, wT) {
+       var NT;
+       const dT = null === (NT = await VT.shaderPackPage.preload()) || void 0 === NT ? void 0 : NT.listing,
+         xT = (0, GT.d)();
+       dT && null !== xT && await YT.e.reportShaderPackSession(TT, {
+         packId: dT.packId,
+         sourceHash: dT.sourceHash,
+         game: (0, rT.e)(wT, yT.D, "other"),
+         playSessionId: xT,
+         visitSessionId: (0, oT.getVisitSessionId)()
+       })
+     }
+ ... (55 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/304.js` (bvbs3a.145410a6 → li2brt.08939313)

- **File**: `bundles/preprod.bloxd.io/chunks/js/304.js` (97 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L5-L7` → after: `L4-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L4-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/304.js#L4-L17) · [Before (L5-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/304.js#L5-L7)

```diff
-   43385: xx => {
-     xx.exports = function(xx) {
-       return null != xx && null != xx.constructor && "function" === typeof xx.constructor.isBuffer && xx.constructor.isBuffer(xx)
+   42223: (TT, wT, NT) => {
+     NT.d(wT, {
+       e: () => rT,
+       f: () => xT
+     });
+     var dT = NT(2502);
+     let yT = !1;
+ 
+     function rT() {
+       yT = !0
+     }
+ 
+     function xT() {
+       yT && (yT = !1, (0, dT.e)())
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L10-L25` → after: `L20-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L20-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/304.js#L20-L24) · [Before (L10-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/304.js#L10-L25)

```diff
-   43367: (xx, Ex, Hx) => {
-     var Kx = Hx(43369),
-       rx = Hx(43376),
-       vx = Hx(43385);
-     Hx.g.__TYPEDARRAY_POOL || (Hx.g.__TYPEDARRAY_POOL = {
-       UINT8: rx([32, 0]),
-       UINT16: rx([32, 0]),
-       UINT32: rx([32, 0]),
-       INT8: rx([32, 0]),
-       INT16: rx([32, 0]),
-       INT32: rx([32, 0]),
-       FLOAT: rx([32, 0]),
-       DOUBLE: rx([32, 0]),
-       DATA: rx([32, 0]),
-       UINT8C: rx([32, 0]),
-       BUFFER: rx([32, 0])
+   40239: (TT, wT, NT) => {
+     NT.d(wT, {
+       b: () => rT,
+       e: () => xT,
+       h: () => YT
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L27-L31` → after: `L26-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/304.js#L26-L27) · [Before (L27-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/304.js#L27-L31)

```diff
-     var Bx = "undefined" !== typeof Uint8ClampedArray,
-       ox = Hx.g.__TYPEDARRAY_POOL;
-     ox.UINT8C || (ox.UINT8C = rx([32, 0])), ox.BUFFER || (ox.BUFFER = rx([32, 0]));
-     var fx = ox.DATA,
-       cx = ox.BUFFER;
+     let dT = !1;
+     const yT = [];
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L33-L38` → after: `L29-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L29-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/304.js#L29-L30) · [Before (L33-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/304.js#L33-L38)

```diff
-     function Tx(xx) {
-       if (xx) {
-         var Ex = xx.length || xx.byteLength,
-           Hx = Kx.log2(Ex);
-         fx[Hx].push(xx)
-       }
+     function rT() {
+       return dT
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L42-L45` → after: `L34-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/304.js#L34-L37) · [Before (L42-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/304.js#L42-L45)

```diff
-       xx = Kx.nextPow2(xx);
-       var Ex = Kx.log2(xx),
-         Hx = fx[Ex];
-       return Hx.length > 0 ? Hx.pop() : new ArrayBuffer(xx)
+       if (dT === TT) return !1;
+       dT = TT;
+       for (const wT of yT) wT();
+       return !0
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L49` → after: `L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/304.js#L41) · [Before (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/304.js#L49)

```diff
-       return new Uint8Array(px(xx), 0, xx)
+       yT.push(TT)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L52-L53` → after: `L88-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L88-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/304.js#L88-L89) · [Before (L52-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/304.js#L52-L53)

```diff
-     function Px(xx) {
-       return new Uint16Array(px(2 * xx), 0, xx)
+     function lT() {
+       return hT
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L56-L57` → after: `L92-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L92-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/304.js#L92-L93) · [Before (L56-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/304.js#L56-L57)

```diff
-     function Zx(xx) {
-       return new Uint32Array(px(4 * xx), 0, xx)
+     function bT() {
+       return DT
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L60-L61` → after: `L96-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L96-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/304.js#L96-L97) · [Before (L60-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/304.js#L60-L61)

```diff
-     function jx(xx) {
-       return new Int8Array(px(xx), 0, xx)
+     function gT() {
+       return kT
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L64-L65` → after: `L100-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L100-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/304.js#L100-L101) · [Before (L64-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/304.js#L64-L65)

```diff
-     function Yx(xx) {
-       return new Int16Array(px(2 * xx), 0, xx)
+     function eT() {
+       return (0, rT.r)() && !kT
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L69` → after: `L105-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L105-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/304.js#L105-L110) · [Before (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/304.js#L69)

```diff
-       return new Int32Array(px(4 * xx), 0, xx)
+       let wT = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+       if (TT !== kT) {
+         kT = TT;
+         for (const TT of [...UT]) TT(kT);
+         wT && nT()
+       }
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L73` → after: `L114-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L114-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/304.js#L114-L116) · [Before (L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/304.js#L73)

```diff
-       return new Float32Array(px(4 * xx), 0, xx)
+       return UT.add(TT), () => {
+         UT.delete(TT)
+       }
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L76-L77` → after: `L119-L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L119-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/304.js#L119-L120) · [Before (L76-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/304.js#L76-L77)

```diff
-     function Gx(xx) {
-       return new Float64Array(px(8 * xx), 0, xx)
+     function iT() {
+       (0, YT.i)(xT.t.Menu, (0, rT.r)() ? 0 : xT.t.Menu)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L80-L81` → after: `L123-L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L123-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/304.js#L123-L124) · [Before (L80-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/304.js#L80-L81)

```diff
-     function ux(xx) {
-       return Bx ? new Uint8ClampedArray(px(xx), 0, xx) : hx(xx)
+     function cT() {
+       DT = !1, MT = 0, iT(), nT()
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L85-L128` → after: `L128-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L128-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/304.js#L128-L129) · [Before (L85-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/304.js#L85-L128)

```diff
-       return new DataView(px(xx), 0, xx)
-     }
-     Ex.free = function(xx) {
-       if (vx(xx)) cx[Kx.log2(xx.length)].push(xx);
-       else {
-         if ("[object ArrayBuffer]" !== Object.prototype.toString.call(xx) && (xx = xx.buffer), !xx) return;
-         var Ex = xx.length || xx.byteLength,
-           Hx = 0 | Kx.log2(Ex);
-         fx[Hx].push(xx)
-       }
-     }, Ex.freeUint8 = Ex.freeUint16 = Ex.freeUint32 = Ex.freeInt8 = Ex.freeInt16 = Ex.freeInt32 = Ex.freeFloat32 = Ex.freeFloat = Ex.freeFloat64 = Ex.freeDouble = Ex.freeUint8Clamped = Ex.freeDataView = function(xx) {
-       Tx(xx.buffer)
-     }, Ex.freeArrayBuffer = Tx, Ex.freeBuffer = function(xx) {
-       cx[Kx.log2(xx.length)].push(xx)
-     }, Ex.malloc = function(xx, Ex) {
-       if (void 0 === Ex || "arraybuffer" === Ex) return px(xx);
- ... (28 more removed lines; see GitHub link above)
+       return XT.add(TT), () => {
+         XT.delete(TT)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L134-L135` → after: `L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/304.js#L132) · [Before (L134-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/304.js#L134-L135)

```diff
-   },
-   43369: (xx, Ex) => {
+ 
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L137-L138` → after: `L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/304.js#L134) · [Before (L137-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/304.js#L137-L138)

```diff
-       var Ex = 32;
-       return (xx &= -xx) && Ex--, 65535 & xx && (Ex -= 16), 16711935 & xx && (Ex -= 8), 252645135 & xx && (Ex -= 4), 858993459 & xx && (Ex -= 2), 1431655765 & xx && (Ex -= 1), Ex
+       mT = !1, TT !== hT && (hT = TT, BT = !1, clearTimeout(VT), WT = !hT && fT, hT ? (AT = !1, DT = !1, MT = 0) : eT() && !fT && (DT = !0), fT = !1, hT && !eT() && ZT(), tT(), WT && nT())
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L140-L186` → after: `L136-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L136-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/304.js#L136-L138) · [Before (L140-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/304.js#L140-L186)

```diff
-     Ex.INT_BITS = 32, Ex.INT_MAX = 2147483647, Ex.INT_MIN = -1 << 31, Ex.sign = function(xx) {
-       return (xx > 0) - (xx < 0)
-     }, Ex.abs = function(xx) {
-       var Ex = xx >> 31;
-       return (xx ^ Ex) - Ex
-     }, Ex.min = function(xx, Ex) {
-       return Ex ^ (xx ^ Ex) & -(xx < Ex)
-     }, Ex.max = function(xx, Ex) {
-       return xx ^ (xx ^ Ex) & -(xx < Ex)
-     }, Ex.isPow2 = function(xx) {
-       return !(xx & xx - 1) && !!xx
-     }, Ex.log2 = function(xx) {
-       var Ex, Hx;
-       return Ex = (xx > 65535) << 4, Ex |= Hx = ((xx >>>= Ex) > 255) << 3, Ex |= Hx = ((xx >>>= Hx) > 15) << 2, (Ex |= Hx = ((xx >>>= Hx) > 3) << 1) | (xx >>>= Hx) >> 1
-     }, Ex.log10 = function(xx) {
-       return xx >= 1e9 ? 9 : xx >= 1e8 ? 8 : xx >= 1e7 ? 7 : xx >= 1e6 ? 6 : xx >= 1e5 ? 5 : xx >= 1e4 ? 4 : xx >= 1e3 ? 3 : xx >= 100 ? 2 : xx >= 10 ? 1 : 0
- ... (31 more removed lines; see GitHub link above)
+ 
+     function PT(TT) {
+       TT !== AT && (AT = TT, TT || nT())
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L209-L212` → after: `L141-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L141-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/304.js#L141-L142) · [Before (L209-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/304.js#L209-L212)

```diff
-     function ox(xx, Ex) {
-       for (var Hx = 0; Hx < xx; ++Hx)
-         if (!(Ex[Hx] <= Ex[Hx + xx])) return !0;
-       return !1
+     function qT() {
+       mT = !1, BT || !0 !== (0, oT.g)() || (BT = !0, clearTimeout(VT), VT = setTimeout(sT, FT))
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L215-L223` → after: `L145-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L145-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/304.js#L145-L146) · [Before (L215-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/304.js#L215-L223)

```diff
-     function fx(xx, Ex, Hx, Kx) {
-       for (var rx = 0, vx = 0, Bx = 0, fx = xx.length; Bx < fx; ++Bx) {
-         var cx = xx[Bx];
-         if (!ox(Ex, cx)) {
-           for (var Tx = 0; Tx < 2 * Ex; ++Tx) Hx[rx++] = cx[Tx];
-           Kx[vx++] = Bx
-         }
-       }
-       return vx
+     function zT() {
+       return (!mT || performance.now() - ST > RT) && (mT = (0, GT.K)().lockPointer(), ST = performance.now()), mT
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L226-L245` → after: `L149-L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L149-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/304.js#L149-L150) · [Before (L226-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/304.js#L226-L245)

```diff
-     function cx(xx, Ex, Hx, Kx) {
-       var ox = xx.length,
-         cx = Ex.length;
-       if (!(ox <= 0 || cx <= 0)) {
-         var Tx = xx[0].length >>> 1;
-         if (!(Tx <= 0)) {
-           var px, hx = rx.mallocDouble(2 * Tx * ox),
-             Px = rx.mallocInt32(ox);
-           if ((ox = fx(xx, Tx, hx, Px)) > 0) {
-             if (1 === Tx && Kx) vx.init(ox), px = vx.sweepComplete(Tx, Hx, 0, ox, hx, Px, 0, ox, hx, Px);
-             else {
-               var Zx = rx.mallocDouble(2 * Tx * cx),
-                 jx = rx.mallocInt32(cx);
-               (cx = fx(Ex, Tx, Zx, jx)) > 0 && (vx.init(ox + cx), px = 1 === Tx ? vx.sweepBipartite(Tx, Hx, 0, ox, hx, Px, 0, cx, Zx, jx) : Bx(Tx, Hx, Kx, ox, hx, Px, cx, Zx, jx), rx.free(Zx), rx.free(jx))
-             }
-             rx.free(hx), rx.free(Px)
- ... (4 more removed lines; see GitHub link above)
+     function sT() {
+       aT() && pT() && zT()
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L248-L249` → after: `L153-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L153-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/304.js#L153-L154) · [Before (L248-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/304.js#L248-L249)

```diff
-     function Tx(xx, Ex) {
-       Kx.push([xx, Ex])
+     function aT() {
+       return eT() && !hT && !AT && !(0, dT.j)()
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L265-L270` → after: `L157-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L157-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/304.js#L157-L159) · [Before (L265-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/304.js#L265-L270)

```diff
-     function Px(xx) {
-       var Ex = "bruteForce" + (xx ? "Full" : "Partial"),
-         Kx = [],
-         Bx = hx.slice();
-       xx || Bx.splice(3, 0, rx);
-       var ox = ["function " + Ex + "(" + Bx.join() + "){"];
+     function pT() {
+       return WT && (!navigator.userAgent.includes("Firefox/") || Boolean(document.fullscreenElement)) || (0, oT.b)()
+     }
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L272-L287` → after: `L161-L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L161-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/304.js#L161-L162) · [Before (L272-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/304.js#L272-L287)

```diff
-       function fx(Ex, rx) {
-         var Bx = function(xx, Ex, Kx) {
-           var rx = "bruteForce" + (xx ? "Red" : "Blue") + (Ex ? "Flip" : "") + (Kx ? "Full" : ""),
-             Bx = ["function ", rx, "(", hx.join(), "){", "var ", vx, "=2*", Hx, ";"],
-             ox = "for(var i=rs,rp=es*rs;i<re;++i,rp+=es){var x0=rb[ax+rp],x1=rb[ax+rp+d],xi=ri[i];",
-             fx = "for(var j=bs,bp=es*bs;j<be;++j,bp+=es){var y0=bb[ax+bp]," + (Kx ? "y1=bb[ax+bp+d]," : "") + "yi=bi[j];";
-           return xx ? Bx.push(ox, "Q", ":", fx) : Bx.push(fx, "Q", ":", ox), Kx ? Bx.push("if(y1<x0||x1<y0)continue;") : Ex ? Bx.push("if(y0<=x0||x1<y0)continue;") : Bx.push("if(y0<x0||x1<y0)continue;"), Bx.push("for(var k=ax+1;k<d;++k){var r0=rb[k+rp],r1=rb[k+d+rp],b0=bb[k+bp],b … [truncated]
-             name: rx,
-             code: Bx.join("")
-           }
-         }(Ex, rx, xx);
-         Kx.push(Bx.code), ox.push("return " + Bx.name + "(" + hx.join() + ");")
-       }
-       ox.push("if(re-rs>be-bs){"), xx ? (fx(!0, !1), ox.push("}else{"), fx(!1, !1)) : (ox.push("if(fp){"), fx(!0, !0), ox.push("}else{"), fx(!0, !1), ox.push("}}else{if(fp){"), fx(!1, !0), ox.push("}else{"), fx(!1, !1), ox.push("}")), ox.push("}}return " + Ex);
-       var cx = Kx.join("") + ox.join("");
-       return new Function(cx)()
+     function nT() {
+       eT() ? aT() && !DT && pT() && zT() : hT && !fT && ZT()
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L389-L393` → after: `L165-L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L165-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/304.js#L165-L166) · [Before (L389-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/304.js#L389-L393)

```diff
-     function Ax(xx, Ex, Hx, Kx, rx, vx, Bx, ox, fx) {
-       var cx = ux * xx;
-       Rx[cx] = Ex, Rx[cx + 1] = Hx, Rx[cx + 2] = Kx, Rx[cx + 3] = rx, Rx[cx + 4] = vx, Rx[cx + 5] = Bx;
-       var Tx = ax * xx;
-       tx[Tx] = ox, tx[Tx + 1] = fx
+     function vT() {
+       DT ? (0, oT.e)() ? CT() : MT = uT : nT()
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L396-L412` → after: `L169-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L169-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/304.js#L169-L170) · [Before (L396-L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/304.js#L396-L412)

```diff
-     function bx(xx, Ex, Hx, Kx, rx, vx, Bx, ox, fx, cx, Tx) {
-       var px = 2 * xx,
-         hx = fx * px,
-         Px = cx[hx + Ex];
-       xx: for (var Zx = rx, jx = rx * px; Zx < vx; ++Zx, jx += px) {
-         var Yx = Bx[jx + Ex],
-           Sx = Bx[jx + Ex + xx];
-         if (!(Px < Yx || Sx < Px) && (!Kx || Px !== Yx)) {
-           for (var dx, Gx = ox[Zx], ux = Ex + 1; ux < xx; ++ux) {
-             Yx = Bx[jx + ux], Sx = Bx[jx + ux + xx];
-             var ax = cx[hx + ux],
-               Rx = cx[hx + ux + xx];
-             if (Sx < ax || Rx < Yx) continue xx
-           }
-           if (void 0 !== (dx = Kx ? Hx(Tx, Gx) : Hx(Gx, Tx))) return dx
-         }
- ... (1 more removed lines; see GitHub link above)
+     function JT() {
+       MT > 0 && 0 === --MT && CT()
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L415-L435` → after: `L173-L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L173-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/304.js#L173-L174) · [Before (L415-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/304.js#L415-L435)

```diff
-     function Qx(xx, Ex, Hx, Kx, rx, vx, Bx, ox, fx, cx) {
-       var Tx = 2 * xx,
-         px = ox * Tx,
-         hx = fx[px + Ex];
-       xx: for (var Px = Kx, Zx = Kx * Tx; Px < rx; ++Px, Zx += Tx) {
-         var jx = Bx[Px];
-         if (jx !== cx) {
-           var Yx = vx[Zx + Ex],
-             Sx = vx[Zx + Ex + xx];
-           if (!(hx < Yx || Sx < hx)) {
-             for (var dx = Ex + 1; dx < xx; ++dx) {
-               Yx = vx[Zx + dx], Sx = vx[Zx + dx + xx];
-               var Gx = fx[px + dx],
-                 ux = fx[px + dx + xx];
-               if (Sx < Gx || ux < Yx) continue xx
-             }
- ... (5 more removed lines; see GitHub link above)
+     function OT() {
+       MT = 0
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L484-L493` → after: `L177-L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L177-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/304.js#L177-L178) · [Before (L484-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/304.js#L484-L493)

```diff
-     function vx(xx, Ex, Hx, Kx, rx, vx) {
-       for (var Bx = 2 * xx, ox = Bx * (Hx + 1) + Ex, fx = Hx + 1; fx < Kx; ++fx, ox += Bx)
-         for (var cx = rx[ox], Tx = fx, px = Bx * (fx - 1); Tx > Hx && rx[px + Ex] > cx; --Tx, px -= Bx) {
-           for (var hx = px, Px = px + Bx, Zx = 0; Zx < Bx; ++Zx, ++hx, ++Px) {
-             var jx = rx[hx];
-             rx[hx] = rx[Px], rx[Px] = jx
-           }
-           var Yx = vx[Tx];
-           vx[Tx] = vx[Tx - 1], vx[Tx - 1] = Yx
-         }
+     function CT() {
+       aT() && !0 === (0, oT.g)() && zT()
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L512-L522` → after: `L181-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L181-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/304.js#L181-L182) · [Before (L512-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/304.js#L512-L522)

```diff
-     function Hx(xx, Ex, Hx) {
-       for (var Kx = 2 * (xx + 1), rx = xx + 1; rx <= Ex; ++rx) {
-         for (var vx = Hx[Kx++], Bx = Hx[Kx++], ox = rx, fx = Kx - 2; ox-- > xx;) {
-           var cx = Hx[fx - 2],
-             Tx = Hx[fx - 1];
-           if (cx < vx) break;
-           if (cx === vx && Tx < Bx) break;
-           Hx[fx] = cx, Hx[fx + 1] = Tx, fx -= 2
-         }
-         Hx[fx] = vx, Hx[fx + 1] = Bx
-       }
+     function ZT() {
+       fT = !0, (0, GT.K)().unlockPointer()
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L525-L529` → after: `L185-L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L185-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/304.js#L185-L188) · [Before (L525-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/304.js#L525-L529)

```diff
-     function Kx(xx, Ex, Hx) {
-       Ex *= 2;
-       var Kx = Hx[xx *= 2],
-         rx = Hx[xx + 1];
-       Hx[xx] = Hx[Ex], Hx[xx + 1] = Hx[Ex + 1], Hx[Ex] = Kx, Hx[Ex + 1] = rx
+     function IT() {
+       mT = !1, WT = !1, BT = !1, clearTimeout(VT), AT = !1, DT = !1, MT = 0, fT = !1;
+       const TT = hT;
+       hT = !1, TT && tT()
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L532-L533` → after: `L191-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L191-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/304.js#L191-L193) · [Before (L532-L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/304.js#L532-L533)

```diff
-     function rx(xx, Ex, Hx) {
-       Ex *= 2, Hx[xx *= 2] = Hx[Ex], Hx[xx + 1] = Hx[Ex + 1]
+     function tT() {
+       for (const TT of [...XT]) TT(hT);
+       yT.h.Xh("pointerLockUpdate", hT)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L536-L540` → after: `L210-L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L210-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/304.js#L210-L211) · [Before (L536-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/304.js#L536-L540)

```diff
-     function vx(xx, Ex, Hx, Kx) {
-       Ex *= 2, Hx *= 2;
-       var rx = Kx[xx *= 2],
-         vx = Kx[xx + 1];
-       Kx[xx] = Kx[Ex], Kx[xx + 1] = Kx[Ex + 1], Kx[Ex] = Kx[Hx], Kx[Ex + 1] = Kx[Hx + 1], Kx[Hx] = rx, Kx[Hx + 1] = vx
+     function xT(TT) {
+       dT = TT
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L543-L544` → after: `L214-L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L214-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/304.js#L214-L215) · [Before (L543-L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/304.js#L543-L544)

```diff
-     function Bx(xx, Ex, Hx, Kx, rx) {
-       Ex *= 2, rx[xx *= 2] = rx[Ex], rx[Ex] = Hx, rx[xx + 1] = rx[Ex + 1], rx[Ex + 1] = Kx
+     function YT() {
+       return dT
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L547-L551` → after: `L218-L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L218-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/304.js#L218-L219) · [Before (L547-L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/304.js#L547-L551)

```diff
-     function ox(xx, Ex, Hx) {
-       Ex *= 2;
-       var Kx = Hx[xx *= 2],
-         rx = Hx[Ex];
-       return !(Kx < rx) && (Kx !== rx || Hx[xx + 1] > Hx[Ex + 1])
+     function GT(TT) {
+       yT = TT
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L554-L556` → after: `L222-L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L222-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/304.js#L222-L223) · [Before (L554-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/304.js#L554-L556)

```diff
-     function fx(xx, Ex, Hx, Kx) {
-       var rx = Kx[xx *= 2];
-       return rx < Ex || rx === Ex && Kx[xx + 1] < Hx
+     function oT() {
+       return yT
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L559-L592` → after: `L226-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L226-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/304.js#L226-L227) · [Before (L559-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/304.js#L559-L592)

```diff
-     function cx(xx, Tx, px) {
-       var hx = (Tx - xx + 1) / 6 | 0,
-         Px = xx + hx,
-         Zx = Tx - hx,
-         jx = xx + Tx >> 1,
-         Yx = jx - hx,
-         Sx = jx + hx,
-         dx = Px,
-         Gx = Yx,
-         ux = jx,
-         ax = Sx,
-         Rx = Zx,
-         tx = xx + 1,
-         Ax = Tx - 1,
-         bx = 0;
-       ox(dx, Gx, px) && (bx = dx, dx = Gx, Gx = bx), ox(ax, Rx, px) && (bx = ax, ax = Rx, Rx = bx), ox(dx, ux, px) && (bx = dx, dx = ux, ux = bx), ox(Gx, ux, px) && (bx = Gx, Gx = ux, ux = bx), ox(dx, ax, px) && (bx = dx, dx = ax, ax = bx), ox(ux, ax, px) && (bx = ux, ux = ax, ax … [truncated]
- ... (18 more removed lines; see GitHub link above)
+     function VT(TT) {
+       rT = TT
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L786-L789` → after: `L230-L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L230-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/304.js#L230-L231) · [Before (L786-L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/304.js#L786-L789)

```diff
-     function jx(xx, Ex, Hx, Kx) {
-       var rx = Ex[Kx],
-         vx = xx[Hx - 1];
-       xx[rx] = vx, Ex[vx] = rx
+     function hT() {
+       return rT
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L792-L793` → after: `L234-L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L234-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/304.js#L234-L236) · [Before (L792-L793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/304.js#L792-L793)

```diff
-     function Yx(xx, Ex, Hx, Kx) {
-       xx[Hx] = Kx, Ex[Kx] = Hx
+     function mT() {
+       var TT, wT;
+       return !0 === (null === (TT = yT) || void 0 === TT || null === (wT = TT.currentViewer) || void 0 === wT ? void 0 : wT.inPlayback)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L796-L805` → after: `L239-L307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L239-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/304.js#L239-L307) · [Before (L796-L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/304.js#L796-L805)

```diff
-   43376: xx => {
-     function Ex(xx, Hx, Kx) {
-       var rx = 0 | xx[Kx];
-       if (rx <= 0) return [];
-       var vx, Bx = new Array(rx);
-       if (Kx === xx.length - 1)
-         for (vx = 0; vx < rx; ++vx) Bx[vx] = Hx;
-       else
-         for (vx = 0; vx < rx; ++vx) Bx[vx] = Ex(xx, Hx, Kx + 1);
-       return Bx
+   42208: (TT, wT, NT) => {
+     NT.d(wT, {
+       e: () => xT,
+       g: () => rT,
+       j: () => YT
+     });
+     var dT = NT(41830),
+       yT = NT(39907);
+     new Set(Object.keys({
+       glCalls: !0,
+       glDraws: !0,
+       glBufferBinds: !0,
+       glRangeBinds: !0,
+       glAttributes: !0,
+       glUniforms: !0,
+       glBufferWrites: !0,
+ ... (53 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L807-L819` → after: `L309-L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L309-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/304.js#L309-L343) · [Before (L807-L819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/304.js#L807-L819)

```diff
-     xx.exports = function(xx, Hx) {
-       switch ("undefined" === typeof Hx && (Hx = 0), typeof xx) {
-         case "number":
-           if (xx > 0) return function(xx, Ex) {
-             var Hx, Kx;
-             for (Hx = new Array(xx), Kx = 0; Kx < xx; ++Kx) Hx[Kx] = Ex;
-             return Hx
-           }(0 | xx, Hx);
-           break;
-         case "object":
-           if ("number" === typeof xx.length) return Ex(xx, Hx, 0)
-       }
-       return []
+ 
+     function YT() {
+       const TT = (0, yT.k)();
+       return !0 === (null === TT || void 0 === TT ? void 0 : TT.isCoreRunning) ? function(TT) {
+         const wT = rT(TT);
+         if (null === wT) return [];
+         const {
+           terrainOpaque: NT,
+           terrainTransparent: dT,
+           terrainPack: yT,
+           earthSky: YT,
+           skyMeshes: GT,
+           regular: oT,
+           thin: VT,
+           line: hT,
+           text: mT,
+ ... (19 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L822-L835` → after: `L346-L360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L346-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/304.js#L346-L360) · [Before (L822-L835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/304.js#L822-L835)

```diff
-   43321: (xx, Ex, Hx) => {
-     xx.exports = function() {
-       var xx = this;
-       this.components = {}, this.comps = this.components;
-       var Ex = this.components,
-         Hx = 1,
-         rx = {},
-         vx = [],
-         Bx = [],
-         ox = {
-           timeout: !1,
-           removals: [],
-           multiComps: []
-         };
+   42181: (TT, wT, NT) => {
+     NT.d(wT, {
+       e: () => FT,
+       i: () => WT,
+       j: () => BT
+     });
+     var dT = NT(2508),
+       yT = NT(11405),
+       rT = NT(1544),
+       xT = NT(39907),
+       YT = NT(41860),
+       GT = NT(41867),
+       oT = NT(41879);
+     const VT = new rT.b;
+     let hT = !1;
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L837-L844` → after: `L362-L365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L362-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/304.js#L362-L365) · [Before (L837-L844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/304.js#L837-L844)

```diff
-       function fx(xx, Hx) {
-         var Kx = Ex[Hx],
-           vx = rx[Hx],
-           Bx = vx.hash[xx];
-         Bx && (vx.remove(xx), Kx.pI && (Kx.multi ? (Bx.forEach((Ex => {
-           Ex && Kx.pI(xx, Ex)
-         })), Bx.length = 0) : Kx.pI(xx, Bx)), ox.removals.push(vx), cx())
-       }
+     function mT(TT) {
+       const wT = (0, xT.k)();
+       return null !== wT && +TT === wT.api.localId
+     }
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L846-L848` → after: `L367-L389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L367-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/304.js#L367-L389) · [Before (L846-L848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/304.js#L846-L848)

```diff
-       function cx() {
-         ox.timeout || (ox.timeout = !0, setTimeout(Tx, 1))
-       }
+     function WT() {
+       hT || (hT = !0, (0, oT.l)(YT.o, (TT => {
+         var wT, NT;
+         const dT = (0, GT.d)(YT.o, TT);
+         if (!(0, GT.c)(dT)) return;
+         const rT = dT;
+         (0, yT.b)(rT.uw, mT) && BT(rT.fw, {
+           icon: rT.Xw,
+           level: rT.lw,
+           displayName: null !== (wT = rT.kw) && void 0 !== wT ? wT : null,
+           durationMs: null !== (NT = rT.Uw) && void 0 !== NT ? NT : null
+         })
+       })), (0, oT.l)(YT.M, (TT => {
+         const wT = (0, GT.d)(YT.M, TT);
+         if (!(0, GT.c)(wT)) return;
+         const NT = wT;
+ ... (7 more added lines; see GitHub link above)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L850-L851` → after: `L391-L398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L391-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/304.js#L391-L398) · [Before (L850-L851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/304.js#L850-L851)

```diff
-       function Tx() {
-         ox.timeout = !1, px()
+     function BT(TT, wT) {
+       dT.b.update(TT, wT), VT.forEach((wT => {
+         wT(TT)
+       }))
+     }
+     const FT = {
+       localEffectUpdated: {
+         watch: TT => VT.add(TT)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L854-L872` → after: `L414-L455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L414-L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/304.js#L414-L455) · [Before (L854-L872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/304.js#L854-L872)

```diff
-       function px() {
-         ox.multiComps.length && function(xx) {
-           for (var Ex = 0; Ex < xx.length; Ex++) {
-             var {
-               entID: Hx,
-               data: Kx
-             } = xx[Ex], rx = Kx.hash[Hx];
-             if (rx) {
-               for (var vx = 0; vx < rx.length; vx++) rx[vx] || (rx.splice(vx, 1), vx--);
-               0 === rx.length && (Kx.remove(Hx), ox.removals.push(Kx))
-             }
-           }
-           xx.length = 0
-         }(ox.multiComps), ox.removals.length && function(xx) {
-           for (var Ex = 0; Ex < xx.length; Ex++) {
-             xx[Ex].flush()
- ... (3 more removed lines; see GitHub link above)
+     function VT(TT, wT) {
+       var NT;
+       return null === (NT = oT.get(TT)) || void 0 === NT ? void 0 : NT[wT]
+     }(0, xT.l)(dT.rc.NewOtherEntitySettings, (TT => {
+       TT.payloadKind === yT.tc.Msgpack && GT.some((wT => function(TT, wT) {
+         const NT = wT[0];
+         for (let dT = TT.indexOf(NT); - 1 !== dT && dT + wT.length <= TT.length; dT = TT.indexOf(NT, dT + 1)) {
+           let NT = 1;
+           for (; NT < wT.length && TT[dT + NT] === wT[NT];) NT++;
+           if (NT === wT.length) return !0
+         }
+         return !1
+       }(TT.payload, wT))) && function(TT) {
+         if (null === TT || "object" !== typeof TT || null === TT.settings || "object" !== typeof TT.settings) return;
+         const wT = String(TT.eId),
+           NT = TT.settings;
+ ... (26 more added lines; see GitHub link above)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L874-L926` → after: `L457-L461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L457-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/304.js#L457-L461) · [Before (L874-L926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/304.js#L874-L926)

```diff
-       this.sKx = rx, this._systems = vx, this._renderSystems = Bx, this.Erx = function(Ex) {
-         var Kx = Hx++;
-         return Array.isArray(Ex) && Ex.forEach((Ex => xx.T_(Kx, Ex))), Kx
-       }, this.deleteEntity = function(Ex) {
-         return Object.keys(rx).forEach((xx => {
-           rx[xx].hash[Ex] && fx(Ex, xx)
-         })), xx
-       }, this.xrx = function(xx) {
-         if (!xx) throw new Error("Missing component definition");
-         var Hx = xx.name;
-         if (!Hx) throw new Error("Component definition must have a name property.");
-         if ("string" !== typeof Hx) throw new Error("Component name must be a string.");
-         if ("" === Hx) throw new Error("Component name must be a non-empty string.");
-         if (rx[Hx]) throw new Error(`Component ${Hx} already exists.`);
-         var ox = {};
-         return ox.name = Hx, ox.multi = !!xx.multi, ox.order = isNaN(xx.order) ? 99 : xx.order, ox.stateConstructor = xx.stateConstructor || null, ox.state = xx.state || {}, ox.qD = xx.qD || null, ox.pI = xx.pI || null, ox.system = xx.system || null, ox.lF = xx.lF || null, Ex[Hx] … [truncated]
- ... (37 more removed lines; see GitHub link above)
+       apply(TT) {
+         const wT = {
+           added: [],
+           removed: [],
+           settingChanges: []
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L928-L962` → after: `L463-L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L463-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/304.js#L463-L476) · [Before (L928-L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/304.js#L928-L962)

```diff
-         if (vx.rrx = xx, Bx.multi) {
-           var fx = ox.hash[xx];
-           fx || (fx = [], ox.add(xx, fx)), fx.push(vx)
-         } else ox.add(xx, vx);
-         return Bx.qD && Bx.qD(xx, vx), this
-       }, this.vrx = function(xx, Ex) {
-         var Hx = rx[Ex];
-         if (!Hx) throw new Error(`Unknown component: ${Ex}.`);
-         return !!Hx.hash[xx]
-       }, this.Hrx = function(Ex, Hx) {
-         if (!rx[Hx]) throw new Error(`Unknown component: ${Hx}.`);
-         return fx(Ex, Hx), xx
-       }, this.getState = function(xx, Ex) {
-         var Hx = rx[Ex];
-         if (!Hx) throw new Error(`Unknown component: ${Ex}.`);
-         return Hx.hash[xx]
- ... (19 more removed lines; see GitHub link above)
+         for (const dT of TT.Zw) {
+           let TT = this.members.get(dT.Iw);
+           if (TT || (TT = {
+               name: null,
+               settings: {}
+             }, this.members.set(dT.Iw, TT), wT.added.push(dT.Iw)), null !== dT.tw && (TT.name = dT.tw), null !== dT.Qw || dT.Hw.length > 0) {
+             const NT = null === dT.Qw ? {} : JSON.parse(dT.Qw);
+             Object.assign(TT.settings, NT);
+             for (const wT of dT.Hw) delete TT.settings[wT], NT[wT] = void 0;
+             wT.settingChanges.push({
+               playerId: dT.Iw,
+               settings: NT
+             })
+           }
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L964-L971` → after: `L478-L484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L478-L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/304.js#L478-L484) · [Before (L964-L971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/304.js#L964-L971)

```diff
-         return xx
-       }, this.render = function(Hx) {
-         px();
-         for (var Kx = 0; Kx < Bx.length; Kx++) {
-           var vx = Bx[Kx],
-             ox = Ex[vx],
-             fx = rx[vx];
-           ox.lF(Hx, fx.list), px()
+         for (const dT of TT.TN) {
+           const TT = this.members.get(dT);
+           var NT;
+           if (TT) this.members.delete(dT), wT.removed.push({
+             playerId: dT,
+             name: null !== (NT = TT.name) && void 0 !== NT ? NT : void 0
+           })
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L990-L1001` → after: `L488-L489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L488-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/304.js#L488-L489) · [Before (L990-L1001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/304.js#L990-L1001)

```diff
-     };
-     var Kx = Hx(43330)
-   },
-   43330: xx => {
-     function Ex(xx, Ex) {
-       var Hx = xx._map[Ex];
-       if (delete xx.hash[Ex], delete xx._map[Ex], Hx === xx.list.length - 1) xx.list.pop(), xx._idList.pop();
-       else {
-         var Kx = xx.list.pop();
-         xx.list[Hx] = Kx;
-         var rx = xx._idList.pop();
-         xx._idList[Hx] = rx, xx._map[rx] = Hx
+       has(TT) {
+         return this.members.has(TT)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L1003-L1006` → after: `L491-L492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L491-L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/304.js#L491-L492) · [Before (L1003-L1006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/304.js#L1003-L1006)

```diff
-     }
-     xx.exports = class {
-       constructor() {
-         this.list = [], this.hash = {}, this._map = {}, this._idList = [], this._pendingRemovals = []
+       ids() {
+         return [...this.members.keys()]
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L1008-L1012` → after: `L494-L496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L494-L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/304.js#L494-L496) · [Before (L1008-L1012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/304.js#L1008-L1012)

```diff
-       add(xx, Ex) {
-         if ("number" === typeof this._map[xx]) {
-           var Hx = this._map[xx];
-           this.hash[xx] = Ex, this.list[Hx] = Ex, this._idList[Hx] = xx
-         } else this._map[xx] = this.list.length, this.hash[xx] = Ex, this.list.push(Ex), this._idList.push(xx)
+       getName(TT) {
+         var wT, NT;
+         return null !== (wT = null === (NT = this.members.get(TT)) || void 0 === NT ? void 0 : NT.name) && void 0 !== wT ? wT : void 0
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L1014-L1016` → after: `L498-L500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L498-L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/304.js#L498-L500) · [Before (L1014-L1016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/304.js#L1014-L1016)

```diff
-       remove(xx) {
-         var Ex = this._map[xx];
-         this.hash[xx] = null, this.list[Ex] = null, this._pendingRemovals.push(xx)
+       getSettings(TT) {
+         var wT;
+         return null === (wT = this.members.get(TT)) || void 0 === wT ? void 0 : wT.settings
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L1018-L1019` → after: `L502-L504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L502-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/304.js#L502-L504) · [Before (L1018-L1019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/304.js#L1018-L1019)

```diff
-       dispose() {
-         this.list = null, this.hash = null, this._map = null, this._idList = null, this._pendingRemovals.length = 0
+       getSetting(TT, wT) {
+         var NT;
+         return null === (NT = this.members.get(TT)) || void 0 === NT ? void 0 : NT.settings[wT]
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L1021-L1026` → after: `L506-L507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L506-L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/304.js#L506-L507) · [Before (L1021-L1026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/304.js#L1021-L1026)

```diff
-       flush() {
-         for (var xx = 0; xx < this._pendingRemovals.length; xx++) {
-           var Hx = this._pendingRemovals[xx];
-           null === this.hash[Hx] && Ex(this, Hx)
-         }
-         this._pendingRemovals.length = 0
+       clear() {
+         this.members.clear()
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L1028-L1093` → after: `L509-L510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L509-L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/304.js#L509-L510) · [Before (L1028-L1093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/304.js#L1028-L1093)

```diff
-     }
-   },
-   43265: xx => {
-     xx.exports = function(xx) {
-       for (var Ex = new Array(xx), Hx = 0; Hx < xx; ++Hx) Ex[Hx] = Hx;
-       return Ex
-     }
-   },
-   43269: xx => {
-     function Ex(xx) {
-       return !!xx.constructor && "function" === typeof xx.constructor.isBuffer && xx.constructor.isBuffer(xx)
-     }
-     xx.exports = function(xx) {
-       return null != xx && (Ex(xx) || function(xx) {
-         return "function" === typeof xx.readFloatLE && "function" === typeof xx.slice && Ex(xx.slice(0, 0))
-       }(xx) || !!xx._isBuffer)
- ... (50 more removed lines; see GitHub link above)
+     };
+     let oT = {};
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L1095-L1099` → after: `L512-L513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L512-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/304.js#L512-L513) · [Before (L1095-L1099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/304.js#L1095-L1099)

```diff
-     function ex(xx, Ex, Hx, Kx) {
-       var rx = -1,
-         vx = xx ? xx.length : 0;
-       for (Kx && vx && (Hx = xx[++rx]); ++rx < vx;) Hx = Ex(Hx, xx[rx], rx, xx);
-       return Hx
+     function VT(TT) {
+       return oT[TT]
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L1103-L1107` → after: `L518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/304.js#L518) · [Before (L1103-L1107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/304.js#L1103-L1107)

```diff
-       var Ex = !1;
-       if (null != xx && "function" != typeof xx.toString) try {
-         Ex = !!(xx + "")
-       } catch (Hx) {}
-       return Ex
+       return hT.add(TT)
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L1111-L1116` → after: `L522-L642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L522-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/304.js#L522-L642) · [Before (L1111-L1116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/304.js#L1111-L1116)

```diff
-       var Ex = -1,
-         Hx = Array(xx.size);
-       return xx.forEach((function(xx, Kx) {
-         Hx[++Ex] = [Kx, xx]
-       })), Hx
-     }
+       hT.callEach(TT, "a roster listener")
+     }(0, YT.l)(rT.X, (TT => {
+       const wT = (0, xT.d)(rT.X, TT);
+       if (void 0 === wT) return;
+       const NT = wT.Zw.some((TT => {
+           let {
+             Iw: wT,
+             tw: NT
+           } = TT;
+           return null !== NT && GT.has(wT) && GT.getName(wT) !== NT
+         })),
+         {
+           added: yT,
+           removed: YT,
+           settingChanges: oT
+         } = GT.apply(wT),
+ ... (105 more added lines; see GitHub link above)
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L1119-L1122` → after: `L645-L692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L645-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/304.js#L645-L692) · [Before (L1119-L1122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/304.js#L1119-L1122)

```diff
-       return function(Hx) {
-         return xx(Ex(Hx))
-       }
-     }
+       var NT;
+       return hT.g.has(TT) ? null === (NT = hT.g.getSettings(TT)) || void 0 === NT ? void 0 : NT[wT] : (0, VT.e)(TT, wT)
+     }
+ 
+     function MT(TT) {
+       var wT, NT, xT, YT, VT;
+       let {
+         eId: mT,
+         name: WT,
+         colour: BT,
+         lifeformType: FT
+       } = TT;
+       if (void 0 === mT || null === mT || "" === mT) {
+         const TT = WT || null;
+         return {
+           id: null,
+ ... (32 more added lines; see GitHub link above)
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L1125-L1129` → after: `L695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/304.js#L695) · [Before (L1125-L1129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/304.js#L1125-L1129)

```diff
-       var Ex = -1,
-         Hx = Array(xx.size);
-       return xx.forEach((function(xx) {
-         Hx[++Ex] = xx
-       })), Hx
+       null === kT ? (fT.length === uT && fT.shift(), fT.push(TT)) : kT(TT())
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L1167-L1172` → after: `L698-L746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L698-L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/304.js#L698-L746) · [Before (L1167-L1172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/304.js#L1167-L1172)

```diff
-     function nE(xx) {
-       var Ex = -1,
-         Hx = xx ? xx.length : 0;
-       for (this.clear(); ++Ex < Hx;) {
-         var Kx = xx[Ex];
-         this.set(Kx[0], Kx[1])
+     function bT() {
+       UT || (UT = !0, (0, WT.l)(xT.rc.PlayerKilled, (TT => {
+         const wT = (0, mT.g)(TT);
+         (0, mT.c)(wT) && lT((() => BT(wT)))
+       })), (0, WT.l)(xT.rc.CustomKillfeed, (TT => {
+         const wT = (0, mT.g)(TT);
+         (0, mT.c)(wT) && (0, mT.c)(wT.killer) && (0, mT.c)(wT.victim) && lT((() => FT(wT)))
+       })), (0, WT.g)((() => {
+         fT = []
+       })))
+     }
+     const gT = Object.freeze([0, 0, 0]),
+       eT = [0, 0, 0],
+       LT = [0, 0, 0],
+       ET = {
+         kill: {
+ ... (33 more added lines; see GitHub link above)
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L1174` → after: `L748-L758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L748-L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/304.js#L748-L758) · [Before (L1174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/304.js#L1174)

```diff
-     }
+   },
+   41852: (TT, wT, NT) => {
+     NT.d(wT, {
+       b: () => oT,
+       f: () => GT,
+       j: () => YT
+     });
+     var dT = NT(1492),
+       yT = NT(41830);
+     const rT = new TextDecoder,
+       xT = new TextEncoder;
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L1176-L1182` → after: `L760-L767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L760-L767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/304.js#L760-L767) · [Before (L1176-L1182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/304.js#L1176-L1182)

```diff
-     function wE(xx) {
-       var Ex = -1,
-         Hx = xx ? xx.length : 0;
-       for (this.clear(); ++Ex < Hx;) {
-         var Kx = xx[Ex];
-         this.set(Kx[0], Kx[1])
-       }
+     function YT(TT, wT) {
+       const NT = TT.queries.entityName(wT);
+       if (NT === yT.xc) return;
+       const xT = TT.memoryData(TT.scratch(), 4 + NT, 4, "entity_name's answer");
+       if (!xT) return;
+       const YT = xT.getUint32(0, !0),
+         GT = rT.decode(new Uint8Array(xT.buffer, xT.byteOffset + 4, NT));
+       return (0, dT.e)(GT, !1, YT === yT.Wd ? null : YT)
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L1185-L1191` → after: `L770-L774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L770-L774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/304.js#L770-L774) · [Before (L1185-L1191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/304.js#L1185-L1191)

```diff
-     function DE(xx) {
-       var Ex = -1,
-         Hx = xx ? xx.length : 0;
-       for (this.clear(); ++Ex < Hx;) {
-         var Kx = xx[Ex];
-         this.set(Kx[0], Kx[1])
-       }
+     function GT(TT, wT, NT) {
+       const dT = xT.encode(NT);
+       if (dT.length > yT.Ab) return !1;
+       const rT = TT.memoryView(Uint8Array, TT.scratch(), dT.length, "has_effect's name");
+       return !!rT && (rT.set(dT), 1 === TT.queries.hasEffect(wT, dT.length))
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L1194-L1195` → after: `L777-L781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L777-L781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/304.js#L777-L781) · [Before (L1194-L1195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/304.js#L1194-L1195)

```diff
-     function FE(xx) {
-       this.__data__ = new wE(xx)
+     function oT(TT, wT, NT, dT) {
+       const xT = TT.queries.blockData(wT, NT, dT);
+       if (xT === yT.xc) return;
+       const YT = TT.memoryView(Uint8Array, TT.scratch(), xT, "block_data's answer");
+       return YT ? JSON.parse(rT.decode(YT)) : void 0
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L1199-L1211` → after: `L844-L852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L844-L852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/304.js#L844-L852) · [Before (L1199-L1211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/304.js#L1199-L1211)

```diff
-       var Hx = WE(xx) || function(xx) {
-           return function(xx) {
-             return function(xx) {
-               return !!xx && "object" == typeof xx
-             }(xx) && iE(xx)
-           }(xx) && EE.call(xx, "callee") && (!cE.call(xx, "callee") || HE.call(xx) == vx)
-         }(xx) ? function(xx, Ex) {
-           for (var Hx = -1, Kx = Array(xx); ++Hx < xx;) Kx[Hx] = Ex(Hx);
-           return Kx
-         }(xx.length, String) : [],
-         Kx = Hx.length,
-         rx = !!Kx;
-       for (var Bx in xx) !Ex && !EE.call(xx, Bx) || rx && ("length" == Bx || eE(Bx, Kx)) || Hx.push(Bx);
+       return !ArrayBuffer.isView(TT) || TT instanceof DataView ? Array.isArray(TT) ? TT.map((TT => wT(TT))) : TT : Array.from(TT, (TT => wT(TT)))
+     }
+ 
+     function xT(TT) {
+       if ("string" !== typeof TT) return TT;
+       for (let wT = 0; wT < TT.length; wT++) {
+         const NT = TT.charCodeAt(wT);
+         if (NT >= 55296 && NT <= 57343) return GT.decode(YT.encode(TT))
+       }
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L1215-L1217` → after: `L858-L859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L858-L859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/304.js#L858-L859) · [Before (L1215-L1217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/304.js#L1215-L1217)

```diff
-     function qE(xx, Ex, Hx) {
-       var Kx = xx[Ex];
-       EE.call(xx, Ex) && OE(Kx, Hx) && (void 0 !== Hx || Ex in xx) || (xx[Ex] = Hx)
+     function oT(TT) {
+       return TT
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L1220-L1223` → after: `L863-L864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L863-L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/304.js#L863-L864) · [Before (L1220-L1223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/304.js#L1220-L1223)

```diff
-     function gE(xx, Ex) {
-       for (var Hx = xx.length; Hx--;)
-         if (OE(xx[Hx][0], Ex)) return Hx;
-       return -1
+     function hT(TT) {
+       return null === TT || "object" !== typeof TT ? TT : [xT(TT.policy), xT(TT.zx)]
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L1226-L1331` → after: `L867-L868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L867-L868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/304.js#L867-L868) · [Before (L1226-L1331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/304.js#L1226-L1331)

```diff
-     function VE(xx, Ex, Hx, Kx, rx, Px, dx) {
-       var Xx;
-       if (Kx && (Xx = Px ? Kx(xx, rx, Px, dx) : Kx(xx)), void 0 !== Xx) return Xx;
-       if (!CE(xx)) return xx;
-       var qx = WE(xx);
-       if (qx) {
-         if (Xx = function(xx) {
-             var Ex = xx.length,
-               Hx = xx.constructor(Ex);
-             Ex && "string" == typeof xx[0] && EE.call(xx, "index") && (Hx.index = xx.index, Hx.input = xx.input);
-             return Hx
-           }(xx), !Ex) return function(xx, Ex) {
-           var Hx = -1,
-             Kx = xx.length;
-           Ex || (Ex = Array(Kx));
-           for (; ++Hx < Kx;) Ex[Hx] = xx[Hx];
- ... (90 more removed lines; see GitHub link above)
+     function mT(TT) {
+       return null === TT || "object" !== typeof TT ? TT : [rT(TT.yN, oT), rT(TT.RV, oT)]
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L1335` → after: `L872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/304.js#L872) · [Before (L1335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/304.js#L1335)

```diff
-       return !(!CE(xx) || (Ex = xx, sx && sx in Ex)) && (NE(xx) || mx(xx) ? KE : Xx).test(LE(xx));
+       return null === (wT = TT) || "object" !== typeof wT ? wT : [xT(wT.BV), xT(wT.FV)];
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L1340-L1341` → after: `L877-L878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L877-L878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/304.js#L877-L878) · [Before (L1340-L1341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/304.js#L1340-L1341)

```diff
-       var Ex = new xx.constructor(xx.byteLength);
-       return new BE(Ex).set(new BE(xx)), Ex
+       return null === (wT = TT) || "object" !== typeof wT ? wT : [wT.id, wT.WY];
+       var wT
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L1344-L1351` → after: `L881-L883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L881-L883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/304.js#L881-L883) · [Before (L1344-L1351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/304.js#L1344-L1351)

```diff
-     function yE(xx, Ex, Hx, Kx) {
-       Hx || (Hx = {});
-       for (var rx = -1, vx = Ex.length; ++rx < vx;) {
-         var Bx = Ex[rx],
-           ox = Kx ? Kx(Hx[Bx], xx[Bx], Bx, Hx, xx) : void 0;
-         qE(Hx, Bx, void 0 === ox ? xx[Bx] : ox)
-       }
-       return Hx
+     function FT(TT) {
+       return null === (wT = TT) || "object" !== typeof wT ? wT : [wT.CT, xT(wT.ZT), wT.IT, xT(wT.HT), wT.dw, wT.yw, wT.OY, xT(wT.CY), xT(wT.ZY)];
+       var wT
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L1354-L1359` → after: `L886-L888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L886-L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/304.js#L886-L888) · [Before (L1354-L1359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/304.js#L1354-L1359)

```diff
-     function UE(xx, Ex) {
-       var Hx = xx.__data__;
-       return function(xx) {
-         var Ex = typeof xx;
-         return "string" == Ex || "number" == Ex || "symbol" == Ex || "boolean" == Ex ? "__proto__" !== xx : null === xx
-       }(Ex) ? Hx["string" == typeof Ex ? "string" : "hash"] : Hx.map
+     function RT(TT) {
+       return null === (wT = TT) || "object" !== typeof wT ? wT : [rT(wT.hV, oT), wT.mV];
+       var wT
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L1362-L1366` → after: `L891-L893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L891-L893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/304.js#L891-L893) · [Before (L1362-L1366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/304.js#L1362-L1366)

```diff
-     function kE(xx, Ex) {
-       var Hx = function(xx, Ex) {
-         return null == xx ? void 0 : xx[Ex]
-       }(xx, Ex);
-       return IE(Hx) ? Hx : void 0
+     function ST(TT) {
+       return null === (wT = TT) || "object" !== typeof wT ? wT : [rT(wT.xY, (TT => xT(TT))), xT(wT.YY), wT.GY];
+       var wT
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L1438-L1439` → after: `L896-L898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L896-L898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/304.js#L896-L898) · [Before (L1438-L1439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/304.js#L1438-L1439)

```diff
-     function eE(xx, Ex) {
-       return !!(Ex = null == Ex ? rx : Ex) && ("number" == typeof xx || qx.test(xx)) && xx > -1 && xx % 1 == 0 && xx < Ex
+     function AT(TT) {
+       return null === (wT = TT) || "object" !== typeof wT ? wT : [rT(wT.Th, oT), xT(wT.wh), xT(wT.Nh), wT.dh];
+       var wT
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L1443-L1444` → after: `L902-L903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L902-L903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/304.js#L902-L903) · [Before (L1443-L1444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/304.js#L1443-L1444)

```diff
-       var Ex = xx && xx.constructor;
-       return xx === ("function" == typeof Ex && Ex.prototype || Nx)
+       return null === (wT = TT) || "object" !== typeof wT ? wT : [xT(wT.uN), xT(wT.fN)];
+       var wT
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L1448-L1456` → after: `L907-L908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L907-L908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/304.js#L907-L908) · [Before (L1448-L1456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/304.js#L1448-L1456)

```diff
-       if (null != xx) {
-         try {
-           return xE.call(xx)
-         } catch (Ex) {}
-         try {
-           return xx + ""
-         } catch (Ex) {}
-       }
-       return ""
+       return null === (wT = TT) || "object" !== typeof wT ? wT : [xT(wT.wY)];
+       var wT
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L1482-L1484` → after: `L912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/304.js#L912) · [Before (L1482-L1484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/304.js#L1482-L1484)

```diff
-       return null != xx && function(xx) {
-         return "number" == typeof xx && xx > -1 && xx % 1 == 0 && xx <= rx
-       }(xx.length) && !NE(xx)
+       return xT(TT)
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L1491-L1492` → after: `L916-L917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L916-L917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/304.js#L916-L917) · [Before (L1491-L1492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/304.js#L1491-L1492)

```diff
-       var Ex = CE(xx) ? HE.call(xx) : "";
-       return Ex == fx || Ex == cx
+       return null === (wT = TT) || "object" !== typeof wT ? wT : [xT(wT.Px), xT(wT.qx), xT(wT.policy), xT(wT.zx), rT(wT.nx, (TT => xT(TT)))];
+       var wT
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L1496-L1497` → after: `L921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/304.js#L921) · [Before (L1496-L1497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/304.js#L1496-L1497)

```diff
-       var Ex = typeof xx;
-       return !!xx && ("object" == Ex || "function" == Ex)
+       return hT(TT)
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L1501-L1506` → after: `L925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/304.js#L925) · [Before (L1501-L1506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/304.js#L1501-L1506)

```diff
-       return iE(xx) ? XE(xx) : function(xx) {
-         if (!mE(xx)) return PE(xx);
-         var Ex = [];
-         for (var Hx in Object(xx)) EE.call(xx, Hx) && "constructor" != Hx && Ex.push(Hx);
-         return Ex
-       }(xx)
+       return hT(TT)
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L1517-L1518` → after: `L928-L930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L928-L930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/304.js#L928-L930) · [Before (L1517-L1518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/304.js#L1517-L1518)

```diff
-     function Bx(xx, Ex) {
-       return xx[0] - Ex[0]
+     function UT(TT) {
+       return null === (wT = TT) || "object" !== typeof wT ? wT : [xT(wT.LY)];
+       var wT
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L1521-L1527` → after: `L933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/304.js#L933) · [Before (L1521-L1527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/304.js#L1521-L1527)

```diff
-     function ox() {
-       var xx, Ex = this.stride,
-         Hx = new Array(Ex.length);
-       for (xx = 0; xx < Hx.length; ++xx) Hx[xx] = [Math.abs(Ex[xx]), xx];
-       Hx.sort(Bx);
-       var Kx = new Array(Hx.length);
-       for (xx = 0; xx < Kx.length; ++xx) Kx[xx] = Hx[xx][1];
+     function lT(TT) {
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L1531-L1598` → after: `L937-L939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L937-L939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/304.js#L937-L939) · [Before (L1531-L1598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/304.js#L1531-L1598)

```diff
-     function fx(xx, Ex) {
-       var Hx = ["View", Ex, "d", xx].join("");
-       Ex < 0 && (Hx = "View_Nil" + xx);
-       var rx = "generic" === xx;
-       if (-1 === Ex) {
-         var vx = "function " + Hx + "(a){this.data=a;};var proto=" + Hx + ".prototype;proto.dtype='" + xx + "';proto.index=function(){return -1};proto.size=0;proto.dimension=-1;proto.shape=proto.stride=proto.order=[];proto.lo=proto.hi=proto.transpose=proto.step=function(){return  … [truncated]
-         return new Function(vx)()
-       }
-       if (0 === Ex) {
-         vx = "function " + Hx + "(a,d) {this.data = a;this.offset = d};var proto=" + Hx + ".prototype;proto.dtype='" + xx + "';proto.index=function(){return this.offset};proto.dimension=0;proto.size=1;proto.shape=proto.stride=proto.order=[];proto.lo=proto.hi=proto.transpose=proto … [truncated]
-         return new Function("TrivialArray", vx)(cx[xx][0])
-       }
-       vx = ["'use strict'"];
-       var Bx = Kx(Ex),
-         fx = Bx.map((function(xx) {
-           return "i" + xx
- ... (52 more removed lines; see GitHub link above)
+     function bT(TT) {
+       return null === (wT = TT) || "object" !== typeof wT ? wT : [xT(wT.vY), xT(wT.JY)];
+       var wT
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L1600-L1656` → after: `L941-L943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L941-L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/304.js#L941-L943) · [Before (L1600-L1656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/304.js#L1600-L1656)

```diff
-     var cx = {
-       float32: [],
-       float64: [],
-       int8: [],
-       int16: [],
-       int32: [],
-       uint8: [],
-       uint16: [],
-       uint32: [],
-       array: [],
-       uint8_clamped: [],
-       bigint64: [],
-       biguint64: [],
-       buffer: [],
-       generic: []
-     };
- ... (41 more removed lines; see GitHub link above)
+ 
+     function gT(TT) {
+       return xT(TT)
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L1658-L1671` → after: `L945-L947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L945-L947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/304.js#L945-L947) · [Before (L1658-L1671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/304.js#L1658-L1671)

```diff
-   },
-   43512: xx => {
-     function Ex(xx, Ex, Hx) {
-       for (var Kx = xx.length, rx = -1 / 0, vx = 1 / 0, Bx = 0; Bx < Kx; Bx++) {
-         var ox = (Hx[0][Bx] - xx[Bx]) / Ex[Bx],
-           fx = (Hx[1][Bx] - xx[Bx]) / Ex[Bx];
-         if (ox > fx) {
-           var cx = ox;
-           ox = fx, fx = cx
-         }
-         if (fx < rx || ox > vx) return 1 / 0;
-         ox > rx && (rx = ox), fx < vx && (vx = fx)
-       }
-       return rx > vx ? 1 / 0 : rx
+ 
+     function eT(TT) {
+       return mT(TT)
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L1687-L1691` → after: `L951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/304.js#L951) · [Before (L1687-L1691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/304.js#L1687-L1691)

```diff
-       for (var Ex, Hx, rx = 0, vx = xx.length, Bx = 0; Bx < xx.length;) {
-         for (Ex = xx[Bx], Hx = 0; Bx < vx && xx[Bx] === Ex;) ++Bx, ++Hx;
-         rx += Kx.log2(Hx) / 7 | 0, rx += Kx.log2(Ex >>> 0) / 7 | 0, rx += 2
-       }
-       return rx
+       return mT(TT)
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L1693-L1713` → after: `L953-L956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L953-L956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/304.js#L953-L956) · [Before (L1693-L1713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/304.js#L1693-L1713)

```diff
-     Ex.size = rx, Ex.encode = function(xx, Ex) {
-       Ex || (Ex = new Uint8Array(rx(xx)));
-       for (var Hx, Kx, vx = 0, Bx = Ex.length, ox = 0; ox < xx.length;) {
-         for (Hx = xx[ox], Kx = 0; ox < xx.length && xx[ox] === Hx;) ++ox, ++Kx;
-         for (; vx < Bx && Kx >= 128;) Ex[vx++] = 128 + (127 & Kx), Kx >>>= 7;
-         if (vx >= Bx) throw new Error("RLE buffer overflow");
-         for (Ex[vx++] = Kx, Hx >>>= 0; vx < Bx && Hx >= 128;) Ex[vx++] = 128 + (127 & Hx), Hx >>>= 7;
-         if (vx >= Bx) throw new Error("RLE buffer overflow");
-         Ex[vx++] = Hx
-       }
-       return Ex
-     }, Ex.decode = function(xx, Ex) {
-       for (var Hx, Kx, rx, vx, Bx = Ex.length, ox = xx.length, fx = 0, cx = 0; cx < ox;) {
-         for (Hx = 0, Kx = 0; cx < ox && xx[cx] >= 128;) Hx += (127 & xx[cx++]) << Kx, Kx += 7;
-         if (Hx += xx[cx++] << Kx, cx >= ox) throw new Error("RLE buffer underrun");
-         if (fx + Hx > Bx) throw new Error("Chunk buffer overflow");
- ... (5 more removed lines; see GitHub link above)
+ 
+     function ET(TT) {
+       return null === (wT = TT) || "object" !== typeof wT ? wT : [xT(wT.PY)];
+       var wT
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L1715-L1716` → after: `L958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/304.js#L958) · [Before (L1715-L1716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/304.js#L1715-L1716)

```diff
-   },
-   41323: (xx, Ex) => {
+ 
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L1718-L1719` → after: `L960-L963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L960-L963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/304.js#L960-L963) · [Before (L1718-L1719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/304.js#L1718-L1719)

```diff
-       var Ex = 32;
-       return (xx &= -xx) && Ex--, 65535 & xx && (Ex -= 16), 16711935 & xx && (Ex -= 8), 252645135 & xx && (Ex -= 4), 858993459 & xx && (Ex -= 2), 1431655765 & xx && (Ex -= 1), Ex
+       return (VT ??= (0, dT.f)().map((TT => TT.name)), VT).map((wT => {
+         return "string" === typeof(NT = TT[wT]) ? xT(NT) : rT(NT, oT);
+         var NT
+       }))
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L1721-L1767` → after: `L965-L967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L965-L967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/304.js#L965-L967) · [Before (L1721-L1767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/304.js#L1721-L1767)

```diff
-     Ex.INT_BITS = 32, Ex.INT_MAX = 2147483647, Ex.INT_MIN = -1 << 31, Ex.sign = function(xx) {
-       return (xx > 0) - (xx < 0)
-     }, Ex.abs = function(xx) {
-       var Ex = xx >> 31;
-       return (xx ^ Ex) - Ex
-     }, Ex.min = function(xx, Ex) {
-       return Ex ^ (xx ^ Ex) & -(xx < Ex)
-     }, Ex.max = function(xx, Ex) {
-       return xx ^ (xx ^ Ex) & -(xx < Ex)
-     }, Ex.isPow2 = function(xx) {
-       return !(xx & xx - 1) && !!xx
-     }, Ex.log2 = function(xx) {
-       var Ex, Hx;
-       return Ex = (xx > 65535) << 4, Ex |= Hx = ((xx >>>= Ex) > 255) << 3, Ex |= Hx = ((xx >>>= Hx) > 15) << 2, (Ex |= Hx = ((xx >>>= Hx) > 3) << 1) | (xx >>>= Hx) >> 1
-     }, Ex.log10 = function(xx) {
-       return xx >= 1e9 ? 9 : xx >= 1e8 ? 8 : xx >= 1e7 ? 7 : xx >= 1e6 ? 6 : xx >= 1e5 ? 5 : xx >= 1e4 ? 4 : xx >= 1e3 ? 3 : xx >= 100 ? 2 : xx >= 10 ? 1 : 0
- ... (31 more removed lines; see GitHub link above)
+ 
+     function cT(TT) {
+       return xT(TT)
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L1769-L1789` → after: `L969-L972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L969-L972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/304.js#L969-L972) · [Before (L1769-L1789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/304.js#L1769-L1789)

```diff
-   },
-   42642: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       c: () => jx,
-       e: () => hx,
-       h: () => Px,
-       k: () => fx,
-       o: () => px,
-       p: () => Tx,
-       r: () => cx
-     });
-     var Kx = Hx(41527),
-       rx = Hx(41593),
-       vx = Hx(41544);
-     class Bx {
-       constructor(xx, Ex, Hx) {
- ... (5 more removed lines; see GitHub link above)
+ 
+     function KT(TT) {
+       return null === (wT = TT) || "object" !== typeof wT ? wT : [xT(wT.yY), xT(wT.rY)];
+       var wT
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L1791-L2127` → after: `L974-L977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L974-L977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/304.js#L974-L977) · [Before (L1791-L2127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/304.js#L1791-L2127)

```diff
-     var ox = Hx(41579);
-     const fx = Object.freeze(new Kx.d(0, 0, 0, 0)),
-       cx = Object.freeze(Kx.m.Zero()),
-       Tx = Object.freeze(Kx.j.Zero()),
-       px = Object.freeze(ox.d.Zero()),
-       hx = Object.freeze(rx.e.Black()),
-       Px = Object.freeze(new rx.h(0, 0, 0, 0)),
-       Zx = {
-         key: 0,
-         repeatCount: 0,
-         Ir: 2
-       };
-     class jx {
-       static _PrepareAnimation(xx, Ex, Hx, vx, Bx, fx, cx, Tx) {
-         let px;
-         if (!isNaN(parseFloat(Bx)) && isFinite(Bx) ? px = jx.ANIMATIONTYPE_FLOAT : Bx instanceof Kx.d ? px = jx.ANIMATIONTYPE_QUATERNION : Bx instanceof Kx.m ? px = jx.ANIMATIONTYPE_VECTOR3 : Bx instanceof Kx.j ? px = jx.ANIMATIONTYPE_VECTOR2 : Bx instanceof rx.e ? px = jx.ANIMAT … [truncated]
- ... (321 more removed lines; see GitHub link above)
+ 
+     function jT(TT) {
+       return null === (wT = TT) || "object" !== typeof wT ? wT : [wT.SV, wT.AV, wT.DV];
+       var wT
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L2131` → after: `L980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/304.js#L980) · [Before (L2131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/304.js#L2131)

```diff
-   43594: (xx, Ex, Hx) => {
+   41909: (TT, wT, NT) => {
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L2133-L2141` → after: `L982-L983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L982-L983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/304.js#L982-L983) · [Before (L2133-L2141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/304.js#L2133-L2141)

```diff
-       d: () => Kx.d,
-       e: () => Kx.m
-     });
-     var Kx = Hx(41691);
-     (0, Kx.g)()
-   },
-   42637: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       e: () => Mx
+       d: () => rT,
+       f: () => YT
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L2143-L4619` → after: `L985-L988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L985-L988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/304.js#L985-L988) · [Before (L2143-L4619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/304.js#L2143-L4619)

```diff
-     var Kx, rx = Hx(41556),
-       vx = Hx(41563),
-       Bx = Hx(41363),
-       ox = Hx(41527),
-       fx = Hx(41544),
-       cx = Hx(41790),
-       Tx = Hx(41949),
-       px = Hx(41728),
-       hx = Hx(41456),
-       Px = Hx(41529);
-     class Zx {
-       constructor() {
-         this._zoomStopsAnimation = !1, this._idleRotationSpeed = .05, this._idleRotationWaitTime = 2e3, this._idleRotationSpinupTime = 2e3, this.targetAlpha = null, this._attachedCamera = null, this._isPointerDown = !1, this._lastFrameTime = null, this._lastInteractionTime = -1 / … [truncated]
-       }
-       get name() {
-         return "AutoRotation"
- ... (2461 more removed lines; see GitHub link above)
+     var dT = NT(433),
+       yT = NT(12145);
+     const rT = new Set(yT.i),
+       xT = new Map;
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L4622-L4627` → after: `L991-L994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L991-L994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/304.js#L991-L994) · [Before (L4622-L4627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/304.js#L4622-L4627)

```diff
-       let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
-         Kx = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
-       const rx = Ex.useDelayedTextureLoading;
-       Ex.useDelayedTextureLoading = !1;
-       const vx = new Gx(xx, Ex, null, !1, null, null, null, void 0, !0, Hx, Kx);
-       return Ex.useDelayedTextureLoading = rx, vx
+       let NT = xT.get(wT);
+       void 0 === NT && (NT = new Map, xT.set(wT, NT));
+       let yT = NT.get(TT);
+       return void 0 === yT && (yT = `${TT}${(0,dT.t)(wT)}`, NT.set(TT, yT)), yT
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/305.js` (bvbs3a.145410a6 → li2brt.08939313)

- **File**: `bundles/preprod.bloxd.io/chunks/js/305.js` (37 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/305.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/305.js#L4)

```diff
-   41691: (xx, Ex, Hx) => {
+   40305: (TT, wT, NT) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L6-L9` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/305.js#L6-L7) · [Before (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/305.js#L6-L9)

```diff
-       d: () => ox,
-       g: () => jx,
-       i: () => cx,
-       m: () => fx
+       e: () => VT,
+       f: () => GT
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L11-L71` → after: `L9-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L9-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/305.js#L9-L38) · [Before (L11-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/305.js#L11-L71)

```diff
-     var Kx = Hx(41466),
-       rx = Hx(41392),
-       vx = Hx(41614),
-       Bx = Hx(41509);
-     class ox {
-       get JC() {
-         return this._isDisposed
-       }
-       constructor(xx, Ex, Hx) {
-         let rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
-           vx = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
-           ox = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
-           fx = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
-           cx = arguments.length > 7 ? arguments[7] : void 0,
-           Tx = arguments.length > 8 ? arguments[8] : void 0;
-         this._isAlreadyOwned = !1, this._isDisposed = !1, (0, Bx.c)(), xx && xx.r_ ? this._engine = xx.r_().bS() : this._engine = xx, this._updatable = Hx, this._instanced = ox, this._divisor = cx || 1, this._label = Tx, Ex instanceof Kx.d ? (this._data = null, this._buffer = Ex) … [truncated]
- ... (45 more removed lines; see GitHub link above)
+     var dT = NT(1860),
+       yT = NT(2517),
+       rT = NT(2496);
+     const xT = 1e4;
+     let YT = 0;
+ 
+     function GT(TT) {
+       const wT = ++YT;
+       return new Promise((NT => {
+         const YT = wT => {
+             GT(), clearTimeout(oT), !1 === (null === wT || void 0 === wT ? void 0 : wT.ok) && (0, dT.reportAnalyticsClick)({
+               id: "lobby_manage.refused",
+               value: TT.type
+             }), NT(wT)
+           },
+           GT = yT.b.subscribe("lobbyManage", (TT => {
+ ... (14 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L74-L78` → after: `L44-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L44-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/305.js#L44-L46) · [Before (L74-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/305.js#L74-L78)

```diff
-       get JC() {
-         return this._isDisposed
-       }
-       get instanceDivisor() {
-         return this._instanceDivisor
+       constructor(TT) {
+         let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : GT;
+         this.onChange = TT, this.sendAction = wT, this.pending = new Map, this.statuses = new Map
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L80-L82` → after: `L48-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L48-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/305.js#L48-L65) · [Before (L80-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/305.js#L80-L82)

```diff
-       set instanceDivisor(xx) {
-         const Ex = 0 != xx;
-         this._instanceDivisor = xx, Ex !== this._instanced && (this._instanced = Ex, this._computeHashCode())
+       send(TT, wT, NT) {
+         var dT;
+         return this.statuses.delete(wT), this.pending.set(wT, (null !== (dT = this.pending.get(wT)) && void 0 !== dT ? dT : 0) + 1), this.sendAction(TT).then((TT => {
+           var dT;
+           const yT = null !== TT && void 0 !== TT ? TT : {
+               requestId: -1,
+               ok: !1,
+               message: oT
+             },
+             rT = (null !== (dT = this.pending.get(wT)) && void 0 !== dT ? dT : 1) - 1;
+           rT > 0 ? this.pending.set(wT, rT) : this.pending.delete(wT);
+           const xT = !yT.ok || yT.message.length > 0 ? yT.message : null === NT ? null : [NT];
+           return null !== xT && this.statuses.set(wT, {
+             ok: yT.ok,
+             text: xT,
+             until: Date.now() + 4e3
+ ... (2 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L84-L86` → after: `L67-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L67-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/305.js#L67-L71) · [Before (L84-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/305.js#L84-L86)

```diff
-       get _maxVerticesCount() {
-         const xx = this.getData();
-         return xx ? Array.isArray(xx) ? xx.length / (this.byteStride / 4) - this.byteOffset / 4 : (xx.byteLength - this.byteOffset) / this.byteStride : 0
+       show(TT, wT) {
+         this.statuses.set(TT, {
+           ...wT,
+           until: Date.now() + 4e3
+         }), this.onChange()
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L88-L98` → after: `L73-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L73-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/305.js#L73-L74) · [Before (L88-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/305.js#L88-L98)

```diff
-       constructor(xx, Ex, Hx, Kx, rx, Bx, px, hx, Px, Zx) {
-         let jx, Yx = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
-           Sx = arguments.length > 11 && void 0 !== arguments[11] && arguments[11],
-           dx = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : 1,
-           Gx = arguments.length > 13 && void 0 !== arguments[13] && arguments[13];
-         if (this._isDisposed = !1, this.engine = xx, "object" === typeof Kx && null !== Kx ? (jx = Kx.updatable ?? !1, rx = Kx.postponeInternalCreation, Bx = Kx.stride, px = Kx.instanced, hx = Kx.offset, Px = Kx.size, Zx = Kx.type, Yx = Kx.normalized ?? !1, Sx = Kx.useBytes ?? !1 … [truncated]
-           const xx = this.getData();
-           this.type = xx ? Tx(xx) : fx.FLOAT
-         } else this.type = Zx;
-         const ux = (0, vx.l)(this.type);
-         Sx ? (this._size = Px || (Bx ? Bx / ux : cx(Hx)), this.byteStride = Bx || this._buffer.byteStride || this._size * ux, this.byteOffset = hx || 0) : (this._size = Px || Bx || cx(Hx), this.byteStride = Bx ? Bx * ux : this._buffer.byteStride || this._size * ux, this.byteOffse … [truncated]
+       expire(TT) {
+         for (const [wT, NT] of this.statuses) NT.until <= TT && this.statuses.delete(wT)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L100-L119` → after: `L76-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L76-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/305.js#L76-L80) · [Before (L100-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/305.js#L100-L119)

```diff
-       static _GetTypeHashIndex(xx) {
-         switch (xx) {
-           case fx.BYTE:
-             return 0;
-           case fx.UNSIGNED_BYTE:
-             return 1;
-           case fx.SHORT:
-             return 2;
-           case fx.UNSIGNED_SHORT:
-             return 3;
-           case fx.INT:
-             return 4;
-           case fx.UNSIGNED_INT:
-             return 5;
-           case fx.FLOAT:
-             return 6;
- ... (4 more removed lines; see GitHub link above)
+       nextDeadline() {
+         let TT = null;
+         for (const NT of this.statuses.values()) {
+           var wT;
+           TT = Math.min(null !== (wT = TT) && void 0 !== wT ? wT : 1 / 0, NT.until)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L122-L170` → after: `L84-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L84-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/305.js#L84-L89) · [Before (L122-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/305.js#L122-L170)

```diff
-       _computeHashCode() {
-         this.hashCode = (fx._GetTypeHashIndex(this.type) | 0) + ((this.normalized ? 1 : 0) << 3) + (this._size - 1 << 4) + ((this._instanced ? 1 : 0) << 6) + (this.byteStride << 12)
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
-       getFloatData(xx, Ex) {
- ... (33 more removed lines; see GitHub link above)
+       statusOf(TT, wT) {
+         const NT = this.statuses.get(TT);
+         return !NT || NT.until <= wT ? null : {
+           ok: NT.ok,
+           text: NT.text
+         }
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L172-L173` → after: `L91-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L91-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/305.js#L91-L92) · [Before (L172-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/305.js#L172-L173)

```diff
-       dispose() {
-         this._ownsBuffer && this._buffer.dispose(), this._isDisposed = !0
+       isPending(TT) {
+         return this.pending.has(TT)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L175-L178` → after: `L94-L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L94-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/305.js#L94-L121) · [Before (L175-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/305.js#L175-L178)

```diff
-       forEach(xx, Ex) {
-         (0, vx.f)(this._buffer.getData(), this.byteOffset, this.byteStride, this._size, this.type, xx, this.normalized, ((xx, Hx) => {
-           for (let Kx = 0; Kx < this._size; Kx++) Ex(xx[Kx], Hx + Kx)
-         }))
+     }
+   },
+   40312: (TT, wT, NT) => {
+     NT.d(wT, {
+       e: () => YT,
+       i: () => hT,
+       j: () => VT,
+       l: () => oT,
+       m: () => xT,
+       p: () => dT,
+       t: () => rT
+     });
+     const dT = 2;
+ 
+     function yT(TT, wT, NT) {
+       const dT = TT.filter((TT => TT.name !== wT)),
+ ... (12 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L183-L204` → after: `L125-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L125-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/305.js#L125-L136) · [Before (L183-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/305.js#L183-L204)

```diff
-     function cx(xx) {
-       switch (xx) {
-         case fx.UVKind:
-         case fx.UV2Kind:
-         case fx.UV3Kind:
-         case fx.UV4Kind:
-         case fx.UV5Kind:
-         case fx.UV6Kind:
-           return 2;
-         case fx.NormalKind:
-         case fx.PositionKind:
-           return 3;
-         case fx.ColorKind:
-         case fx.ColorInstanceKind:
-         case fx.MatricesIndicesKind:
-         case fx.MatricesIndicesExtraKind:
- ... (6 more removed lines; see GitHub link above)
+     function xT(TT, wT, NT) {
+       const dT = new Set([...TT.here, ...TT.away, ...TT.banned]),
+         yT = rT(wT, NT),
+         xT = wT => {
+           const NT = yT[wT].filter((TT => !dT.has(TT)));
+           for (const TT of NT) dT.add(TT);
+           return [...TT[wT], ...NT]
+         };
+       return {
+         here: xT("here"),
+         away: xT("away"),
+         banned: xT("banned")
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L208-L209` → after: `L140-L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L140-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/305.js#L140-L157) · [Before (L208-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/305.js#L208-L209)

```diff
-     function Tx(xx) {
-       return xx instanceof Int8Array ? fx.BYTE : xx instanceof Uint8Array ? fx.UNSIGNED_BYTE : xx instanceof Int16Array ? fx.SHORT : xx instanceof Uint16Array ? fx.UNSIGNED_SHORT : xx instanceof Int32Array ? fx.INT : xx instanceof Uint32Array ? fx.UNSIGNED_INT : fx.FLOAT
+     function YT(TT, wT) {
+       const NT = TT.here.find((TT => TT.name === wT));
+       if (NT) return {
+         section: "here",
+         player: NT
+       };
+       const dT = TT.banned.find((TT => TT.name === wT));
+       if (dT) return {
+         section: "banned",
+         bannedAt: dT.at
+       };
+       const yT = TT.away.find((TT => TT.name === wT));
+       return yT ? {
+         section: "away",
+         player: yT
+       } : {
+ ... (2 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L213` → after: `L169-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L169-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/305.js#L169-L170) · [Before (L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/305.js#L213)

```diff
-       return (0, vx.l)(xx)
+       const wT = TT.can.roles.filter((wT => "none" !== wT || "none" !== TT.role));
+       return wT.some((wT => wT !== TT.role)) ? wT : []
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L216-L219` → after: `L173-L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L173-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/305.js#L173-L189) · [Before (L216-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/305.js#L216-L219)

```diff
-     function hx(xx, Ex, Hx, Kx, rx, Bx, ox, fx) {
-       (0, vx.f)(xx, Ex, Hx, Kx, rx, Bx, ox, ((xx, Ex) => {
-         for (let Hx = 0; Hx < Kx; Hx++) fx(xx[Hx], Ex + Hx)
-       }))
+     function VT(TT, wT) {
+       if ("banned" === TT.section) return {
+         ...GT,
+         unban: !0
+       };
+       if ("gone" === TT.section) return GT;
+       const {
+         player: NT
+       } = TT, dT = "here" === TT.section, yT = oT(NT), rT = dT && wT && null !== NT.gamemode && NT.can.gamemode;
+       return {
+         gamemode: rT,
+         roles: yT,
+         fixedRole: 0 !== yT.length || "none" === NT.role && !rT ? null : NT.role,
+         kick: dT && NT.can.kick,
+         ban: NT.can.ban,
+         unban: !1
+ ... (1 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L222-L223` → after: `L192-L267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L192-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/305.js#L192-L267) · [Before (L222-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/305.js#L222-L223)

```diff
-     function Px(xx, Ex, Hx, Kx, rx, Bx, ox, fx) {
-       return (0, vx.i)(xx, Ex, Hx, Kx, rx, Bx, ox, fx)
+     function hT(TT, wT) {
+       return TT.here.filter((TT => TT.name !== wT && "none" === TT.role && TT.can.kick)).length
+     }
+   },
+   40578: (TT, wT, NT) => {
+     NT.d(wT, {
+       b: () => hT
+     });
+     var dT = NT(78),
+       yT = NT(1318),
+       rT = NT.n(yT),
+       xT = NT(2139),
+       YT = NT(1828),
+       GT = NT(1842),
+       oT = NT(1763),
+       VT = NT(1513);
+ ... (60 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L225-L226` → after: `L269-L349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L269-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/305.js#L269-L349) · [Before (L225-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/305.js#L225-L226)

```diff
-     fx._Counter = 0, fx.BYTE = 5120, fx.UNSIGNED_BYTE = 5121, fx.SHORT = 5122, fx.UNSIGNED_SHORT = 5123, fx.INT = 5124, fx.UNSIGNED_INT = 5125, fx.FLOAT = 5126, fx.HALF_FLOAT = 5131, fx.PositionKind = "position", fx.NormalKind = "normal", fx.TangentKind = "tangent", fx.UVKind = " … [truncated]
-     let Zx = !1;
+   },
+   40558: (TT, wT, NT) => {
+     NT.d(wT, {
+       e: () => hT
+     });
+     var dT = NT(78),
+       yT = NT(1318),
+       rT = NT.n(yT),
+       xT = NT(1414),
+       YT = NT(1763),
+       GT = NT(1513);
+     const oT = {
+         unlisted: "link",
+         public: "globe",
+         whitelist: "user-check",
+         private: "lock"
+ ... (65 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L228-L229` → after: `L351-L388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L351-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/305.js#L351-L388) · [Before (L228-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/305.js#L228-L229)

```diff
-     function jx() {
-       Zx || (Zx = !0, fx.DeduceStride = cx, fx.GetDataType = Tx, fx.GetTypeByteLength = px, fx.ForEach = hx, fx.GetFloatData = Px)
+     function YT(TT) {
+       let {
+         wm: wT,
+         children: NT,
+         ...YT
+       } = TT;
+       const {
+         t: GT
+       } = (0, dT.G)();
+       return (0, xT.jsx)("div", {
+         className: "WhitelistTickRow",
+         onClick: () => {
+           wT.onChange(!wT.on)
+         },
+         children: (0, xT.jsx)(yT.g, {
+           ...YT,
+ ... (22 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L232` → after: `L391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/305.js#L391) · [Before (L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/305.js#L232)

```diff
-   41614: (xx, Ex, Hx) => {
+   40549: (TT, wT, NT) => {
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L234-L239` → after: `L393-L484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L393-L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/305.js#L393-L484) · [Before (L234-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/305.js#L234-L239)

```diff
-       b: () => px,
-       f: () => fx,
-       g: () => hx,
-       i: () => cx,
-       l: () => ox,
-       m: () => Tx
+       e: () => RT
+     });
+     var dT = NT(78),
+       yT = NT(1414),
+       rT = NT(2051),
+       xT = NT(120),
+       YT = NT(26),
+       GT = NT(1860),
+       oT = NT(5072),
+       VT = NT(6219),
+       hT = NT(37216),
+       mT = NT(1828),
+       WT = NT(1763),
+       BT = NT(1501),
+       FT = NT(1513);
+ 
+ ... (76 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L241-L242` → after: `L486-L493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L486-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/305.js#L486-L493) · [Before (L241-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/305.js#L241-L242)

```diff
-     var Kx = Hx(41392),
-       rx = Hx(41617);
+     var dT = NT(706),
+       yT = NT(1414),
+       rT = NT(2035),
+       xT = NT(5032),
+       YT = NT(4643),
+       GT = NT(1828),
+       oT = NT(40570),
+       VT = NT(1513);
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L244-L272` → after: `L495-L552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L495-L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/305.js#L495-L552) · [Before (L244-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/305.js#L244-L272)

```diff
-     function vx(xx, Ex, Hx, Kx) {
-       switch (Ex) {
-         case 5120: {
-           let Ex = xx.getInt8(Hx);
-           return Kx && (Ex = Math.max(Ex / 127, -1)), Ex
-         }
-         case 5121: {
-           let Ex = xx.getUint8(Hx);
-           return Kx && (Ex /= 255), Ex
-         }
-         case 5122: {
-           let Ex = xx.getInt16(Hx, !0);
-           return Kx && (Ex = Math.max(Ex / 32767, -1)), Ex
-         }
-         case 5123: {
-           let Ex = xx.getUint16(Hx, !0);
- ... (13 more removed lines; see GitHub link above)
+     function hT(TT, wT) {
+       var NT;
+       return {
+         isError: !1,
+         name: TT,
+         ranks: [...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : []],
+         cosmetics: null !== wT && void 0 !== wT ? wT : {},
+         nameColour: null !== (NT = null === wT || void 0 === wT ? void 0 : wT.nameColour) && void 0 !== NT ? NT : dT.c,
+         location: {
+           status: "offline"
+         }
+       }
+     }
+ 
+     function mT(TT) {
+       let {
+ ... (42 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L275-L303` → after: `L555-L581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L555-L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/305.js#L555-L581) · [Before (L275-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/305.js#L275-L303)

```diff
-     function Bx(xx, Ex, Hx, Kx, vx) {
-       switch (Ex) {
-         case 5120:
-           Kx && (vx = Math.round(127 * vx)), xx.setInt8(Hx, vx);
-           break;
-         case 5121:
-           Kx && (vx = Math.round(255 * vx)), xx.setUint8(Hx, vx);
-           break;
-         case 5122:
-           Kx && (vx = Math.round(32767 * vx)), xx.setInt16(Hx, vx, !0);
-           break;
-         case 5123:
-           Kx && (vx = Math.round(65535 * vx)), xx.setUint16(Hx, vx, !0);
-           break;
-         case 5131:
-           xx.setUint16(Hx, (0, rx.i)(vx), !0);
- ... (13 more removed lines; see GitHub link above)
+     function WT(TT) {
+       let {
+         row: wT,
+         wm: NT,
+         canInvite: dT,
+         invited: rT,
+         onInvite: xT,
+         zIndex: YT
+       } = TT;
+       const {
+         t: oT
+       } = (0, yT.G)(), hT = "online" === wT.place ? GT.f : GT.j;
+       return (0, VT.jsx)(mT, {
+         player: wT.friend,
+         isFriend: !0,
+         status: "here" === wT.place ? oT("worldSocial:inThisWorld") : void 0,
+ ... (11 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L307-L321` → after: `L595-L602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L595-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/305.js#L595-L602) · [Before (L307-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/305.js#L307-L321)

```diff
-       switch (xx) {
-         case 5120:
-         case 5121:
-           return 1;
-         case 5122:
-         case 5123:
-         case 5131:
-           return 2;
-         case 5124:
-         case 5125:
-         case 5126:
-           return 4;
-         default:
-           throw new Error(`Invalid type '${xx}'`)
-       }
+       const wT = {
+         lobbyName: TT,
+         answer: null,
+         response: yT.d.getSocialSettings(TT)
+       };
+       return wT.response.then((TT => {
+         wT.answer = TT
+       })), wT
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L324-L345` → after: `L606-L607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L606-L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/305.js#L606-L607) · [Before (L324-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/305.js#L324-L345)

```diff
-     function fx(xx, Ex, Hx, Kx, rx, fx, cx, Tx) {
-       const px = new Array(Kx),
-         hx = new Array(Kx);
-       if (xx instanceof Array) {
-         let rx = Ex / 4;
-         const vx = Hx / 4;
-         for (let Ex = 0; Ex < fx; Ex += Kx) {
-           for (let Ex = 0; Ex < Kx; Ex++) px[Ex] = hx[Ex] = xx[rx + Ex];
-           Tx(hx, Ex);
-           for (let Ex = 0; Ex < Kx; Ex++) px[Ex] !== hx[Ex] && (xx[rx + Ex] = hx[Ex]);
-           rx += vx
-         }
-       } else {
-         const Px = ArrayBuffer.isView(xx) ? new DataView(xx.buffer, xx.byteOffset, xx.byteLength) : new DataView(xx),
-           Zx = ox(rx);
-         for (let xx = 0; xx < fx; xx += Kx) {
- ... (6 more removed lines; see GitHub link above)
+     function GT(TT) {
+       YT.set(TT.lobbyName, TT)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L348-L364` → after: `L610-L669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L610-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/305.js#L610-L669) · [Before (L348-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/305.js#L348-L364)

```diff
-     function cx(xx, Ex, Hx, rx, vx, Bx, cx, Tx) {
-       const px = Ex * ox(Hx),
-         hx = cx * Ex;
-       if (5126 !== Hx || vx !== px) {
-         const Kx = new Float32Array(hx);
-         return fx(xx, rx, vx, Ex, Hx, hx, Bx, ((xx, Hx) => {
-           for (let rx = 0; rx < Ex; rx++) Kx[Hx + rx] = xx[rx]
-         })), Kx
-       }
-       if (!(xx instanceof Array || xx instanceof Float32Array) || 0 !== rx || xx.length !== hx) {
-         if (xx instanceof Array) {
-           const Ex = rx / 4;
-           return xx.slice(Ex, Ex + hx)
-         }
-         if (ArrayBuffer.isView(xx)) {
-           const Ex = xx.byteOffset + rx;
- ... (1 more removed lines; see GitHub link above)
+     function oT(TT) {
+       const [wT] = (0, dT.useState)((() => function(TT) {
+         var wT;
+         const NT = null !== (wT = YT.get(TT)) && void 0 !== wT ? wT : null;
+         return null !== NT && void 0 !== NT && NT.answer && "error" in NT.answer ? null : NT
+       }(TT))), [NT, xT] = (0, dT.useState)((() => null !== wT && void 0 !== wT && wT.answer && "settings" in wT.answer ? wT.answer.settings : null)), [GT, oT] = (0, dT.useState)(!0), [VT, hT] = (0, dT.useState)(null !== NT), mT = (0, dT.useRef)(NT);
+       mT.current = NT;
+       const WT = (0, dT.useRef)(0),
+         BT = (0, dT.useRef)(0),
+         FT = (0, dT.useRef)(!1),
+         RT = (0, dT.useRef)(!0),
+         ST = (0, dT.useCallback)((async wT => {
+           const NT = ++WT.current,
+             dT = await (null !== wT && void 0 !== wT ? wT : yT.d.getSocialSettings(TT));
+           RT.current && NT === WT.current && (hT(!0), oT(!1), "error" in dT || xT(dT.settings))
+         }), [TT]),
+ ... (44 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L368` → after: `L672-L679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L672-L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/305.js#L672-L679) · [Before (L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/305.js#L368)

```diff
-       return Tx ? xx.slice() : xx
+     }
+   },
+   40547: (TT, wT, NT) => {
+     function dT(TT, wT) {
+       const NT = wT.toLowerCase();
+       for (const dT of TT)
+         if (dT.toLowerCase() === NT) return !0;
+       return !1
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L371-L422` → after: `L682-L703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L682-L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/305.js#L682-L703) · [Before (L371-L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/305.js#L371-L422)

```diff
-     function Tx(xx, Ex, Hx, rx, vx, Bx, cx) {
-       const Tx = ox(Hx),
-         px = function(xx) {
-           switch (xx) {
-             case 5120:
-               return Int8Array;
-             case 5121:
-               return Uint8Array;
-             case 5122:
-               return Int16Array;
-             case 5123:
-             case 5131:
-               return Uint16Array;
-             case 5124:
-               return Int32Array;
-             case 5125:
- ... (36 more removed lines; see GitHub link above)
+     function yT(TT, wT, NT) {
+       const yT = [],
+         rT = [],
+         xT = [];
+       for (const YT of TT) !YT.isError && YT.name && ("inGame" === YT.location.status && YT.location.inLobbyName === wT || dT(NT, YT.name) ? rT.push({
+         friend: YT,
+         place: "here"
+       }) : "offline" === YT.location.status ? xT.push({
+         friend: YT,
+         place: "offline"
+       }) : yT.push({
+         friend: YT,
+         place: "online"
+       }));
+       return [...yT, ...rT, ...xT]
+     }
+ ... (6 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L425-L443` → after: `L706-L707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L706-L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/305.js#L706-L707) · [Before (L425-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/305.js#L425-L443)

```diff
-     function px(xx, Ex, Hx, rx, vx, Bx, cx, Tx) {
-       const px = Ex * ox(Hx),
-         hx = cx * Ex;
-       if (Tx.length !== hx) throw new Error("Output length is not valid");
-       if (5126 === Hx && vx === px)
-         if (xx instanceof Array) {
-           const Ex = rx / 4;
-           Tx.set(xx, Ex)
-         } else if (ArrayBuffer.isView(xx)) {
-         const Ex = xx.byteOffset + rx;
-         if (0 !== (3 & Ex)) return Kx.d.Warn("Float array must be aligned to 4-bytes border"), void Tx.set(new Float32Array(xx.buffer.slice(Ex, Ex + hx * Float32Array.BYTES_PER_ELEMENT)));
-         const Hx = new Float32Array(xx.buffer, Ex, hx);
-         Tx.set(Hx)
-       } else {
-         const Ex = new Float32Array(xx, rx, hx);
-         Tx.set(Ex)
- ... (3 more removed lines; see GitHub link above)
+     function xT(TT, wT) {
+       return null === TT || void 0 === TT || !TT.canManage || dT(TT.whitelist, wT) ? "none" : "whitelist" === TT.visibility ? "required" : "quiet"
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L447-L450` → after: `L711-L715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L711-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/305.js#L711-L715) · [Before (L447-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/305.js#L447-L450)

```diff
-       const Ex = xx.buffer;
-       if (Ex instanceof ArrayBuffer) return xx;
-       const Hx = new ArrayBuffer(xx.byteLength);
-       return new Uint8Array(Hx).set(new Uint8Array(Ex, xx.byteOffset, xx.byteLength)), Hx
+       if (null === TT) return !0;
+       const {
+         visibility: wT
+       } = TT;
+       return "public" === wT || "unlisted" === wT || "whitelist" === wT && TT.canManage
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L452-L459` → after: `L717-L724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L717-L724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/305.js#L717-L724) · [Before (L452-L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/305.js#L452-L459)

```diff
-   },
-   41466: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       d: () => Kx
-     });
-     class Kx {
-       get underlyingResource() {
-         return null
+ 
+     function GT(TT, wT, NT) {
+       if (NT) {
+         const NT = wT.filter((wT => !dT(TT.whitelist, wT)));
+         return {
+           ...TT,
+           whitelist: [...TT.whitelist, ...NT]
+         }
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L461-L462` → after: `L726-L728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L726-L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/305.js#L726-L728) · [Before (L461-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/305.js#L461-L462)

```diff
-       constructor() {
-         this.references = 0, this.capacity = 0, this.is32Bits = !1, this.uniqueId = Kx._Counter++
+       return {
+         ...TT,
+         whitelist: TT.whitelist.filter((TT => !dT(wT, TT)))
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L465` → after: `L731-L745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L731-L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/305.js#L731-L745) · [Before (L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/305.js#L465)

```diff
-     Kx._Counter = 0
+ 
+     function oT(TT, wT) {
+       const NT = [];
+       for (let dT = 0; dT < TT.length; dT += wT) NT.push(TT.slice(dT, dT + wT));
+       return NT
+     }
+     NT.d(wT, {
+       b: () => YT,
+       d: () => rT,
+       f: () => yT,
+       j: () => dT,
+       k: () => oT,
+       n: () => xT,
+       q: () => GT
+     })
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L467` → after: `L747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/305.js#L747) · [Before (L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/305.js#L467)

```diff
-   41782: (xx, Ex, Hx) => {
+   40763: (TT, wT, NT) => {
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L469` → after: `L749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/305.js#L749) · [Before (L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/305.js#L469)

```diff
-       e: () => jx
+       d: () => rT
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L471-L30321` → after: `L751-L752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L751-L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/305.js#L751-L752) · [Before (L471-L30321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/305.js#L471-L30321)

```diff
-     var Kx = Hx(41556),
-       rx = Hx(41563),
-       vx = Hx(41657),
-       Bx = Hx(41363),
-       ox = Hx(41527),
-       fx = Hx(41790),
-       cx = Hx(41392),
-       Tx = Hx(41432),
-       px = Hx(41792),
-       hx = Hx(41753),
-       Px = Hx(41494),
-       Zx = Hx(41586);
-     let jx = (() => {
-       var xx;
-       let Ex, Hx, jx, Yx, Sx, dx, Gx, ux, ax, Rx, tx, Ax, bx, Qx, nx, wx, Dx, Fx, Xx = fx.b,
-         qx = [],
- ... (29835 more removed lines; see GitHub link above)
+     var dT = NT(78),
+       yT = NT(4081);
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L30324-L30408` → after: `L755-L767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L755-L767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/305.js#L755-L767) · [Before (L30324-L30408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/305.js#L30324-L30408)

```diff
-       BH || (BH = !0, (0, EH.f)("BABYLON.Scene", vH))
-     }(sx = vH.prototype).sortActiveAnimatables ?? (sx.sortActiveAnimatables = (0, ax.h)("Scene", "sortActiveAnimatables")), (xE = vH.prototype).beginWeightedAnimation ?? (xE.beginWeightedAnimation = (0, ax.h)("Scene", "beginWeightedAnimation")), (EE = vH.prototype).beginAnimation … [truncated]
-   },
-   41719: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       d: () => Kx,
-       g: () => rx
-     });
-     class Kx {}
-     Kx.NAME_EFFECTLAYER = "EffectLayer", Kx.NAME_LAYER = "Layer", Kx.NAME_LENSFLARESYSTEM = "LensFlareSystem", Kx.NAME_BOUNDINGBOXRENDERER = "BoundingBoxRenderer", Kx.NAME_PARTICLESYSTEM = "ParticleSystem", Kx.NAME_GAMEPAD = "Gamepad", Kx.NAME_SIMPLIFICATIONQUEUE = "Simplificatio … [truncated]
-     class rx extends Array {
-       constructor(xx) {
-         super(...xx)
-       }
-       static Create() {
-         return Object.create(rx.prototype)
- ... (69 more removed lines; see GitHub link above)
+       const TT = (0, yT.l)("lobbyLeaderboardInfo");
+       return (0, dT.useMemo)((() => function(TT) {
+         if (null === TT) return null;
+         const wT = Object.entries(TT),
+           NT = wT.filter((TT => {
+             let [, wT] = TT;
+             return void 0 !== wT
+           }));
+         if (NT.length === wT.length) return TT;
+         const dT = Object.fromEntries(NT),
+           yT = Object.keys(TT).filter((TT => !Object.hasOwn(dT, TT)));
+         return console.warn(`lobbyLeaderboardInfo left out its undefined columns: ${yT.join(", ")}`), dT
+       }(TT)), [TT])
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/306.js` (bvbs3a.145410a6 → li2brt.08939313)

- **File**: `bundles/preprod.bloxd.io/chunks/js/306.js` (24 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/306.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/306.js#L4-L6)

```diff
-   41770: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       b: () => Qx
+   41127: (TT, wT, NT) => {
+     NT.r(wT), NT.d(wT, {
+       default: () => ow
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L8-L36` → after: `L8-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L8-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/306.js#L8-L25) · [Before (L8-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/306.js#L8-L36)

```diff
-     var Kx = Hx(41556),
-       rx = Hx(41563),
-       vx = Hx(41527),
-       Bx = Hx(41774),
-       ox = Hx(41814),
-       fx = Hx(41736),
-       cx = Hx(41636);
-     let Tx = (() => {
-       var xx;
-       let Ex, Hx, Bx, ox, Tx, px, hx, Px, Zx, jx, Yx, Sx = [],
-         dx = [],
-         Gx = [],
-         ux = [],
-         ax = [],
-         Rx = [],
-         tx = [],
- ... (13 more removed lines; see GitHub link above)
+     NT(8803);
+     var dT = NT(78),
+       yT = NT(41129),
+       rT = NT(41395),
+       xT = NT(41528),
+       YT = NT(41576),
+       GT = NT(41588),
+       oT = NT(41695),
+       VT = NT(41699),
+       hT = NT(41278),
+       mT = NT(41349),
+       WT = NT(41708),
+       BT = NT(41720),
+       FT = NT(41736);
+ 
+     function RT(TT) {
+ ... (2 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L39-L251` → after: `L63-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L63-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/306.js#L63-L96) · [Before (L39-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/306.js#L39-L251)

```diff
-       return xx = class {
-         constructor() {
-           this.keysUp = (0, Kx.j)(this, Sx, [38]), this.keysUpward = ((0, Kx.j)(this, dx), (0, Kx.j)(this, Gx, [33])), this.keysDown = ((0, Kx.j)(this, ux), (0, Kx.j)(this, ax, [40])), this.keysDownward = ((0, Kx.j)(this, Rx), (0, Kx.j)(this, tx, [34])), this.keysLeft = ((0, Kx.j … [truncated]
-         }
-         attachControl(xx) {
-           xx = cx.e.BackCompatCameraNoPreventDefault(arguments), this._onCanvasBlurObserver || (this._scene = this.camera.r_(), this._engine = this._scene.bS(), this._onCanvasBlurObserver = this._engine.onCanvasBlurObservable.add((() => {
-             this._keys.length = 0
-           })), this._onKeyboardObserver = this._scene.onKeyboardObservable.add((Ex => {
-             const Hx = Ex.event;
-             if (!Hx.metaKey)
-               if (Ex.type === fx.b.KEYDOWN) {
-                 if (-1 !== this.keysUp.indexOf(Hx.keyCode) || -1 !== this.keysDown.indexOf(Hx.keyCode) || -1 !== this.keysLeft.indexOf(Hx.keyCode) || -1 !== this.keysRight.indexOf(Hx.keyCode) || -1 !== this.keysUpward.indexOf(Hx.keyCode) || -1 !== this.keysDownward.indexOf(Hx.key … [truncated]
-                   -1 === this._keys.indexOf(Hx.keyCode) && this._keys.push(Hx.keyCode), xx || Hx.preventDefault()
-                 }
-               } else if (-1 !== this.keysUp.indexOf(Hx.keyCode) || -1 !== this.keysDown.indexOf(Hx.keyCode) || -1 !== this.keysLeft.indexOf(Hx.keyCode) || -1 !== this.keysRight.indexOf(Hx.keyCode) || -1 !== this.keysUpward.indexOf(Hx.keyCode) || -1 !== this.keysDownward.indexOf(H … [truncated]
-               const Ex = this._keys.indexOf(Hx.keyCode);
- ... (197 more removed lines; see GitHub link above)
+       for (let BT = 0; BT < 6; BT++) void 0 === MT[BT] && (MT[BT] = new hT.r(0, 0, 1, 1)), uT && void 0 === uT[BT] && (uT[BT] = new mT.f(1, 1, 1, 1));
+       for (let hT = 0; hT < 6; hT++)
+         if (dT.push(MT[hT].z, FT.c ? 1 - MT[hT].w : MT[hT].w), dT.push(MT[hT].x, FT.c ? 1 - MT[hT].w : MT[hT].w), dT.push(MT[hT].x, FT.c ? 1 - MT[hT].y : MT[hT].y), dT.push(MT[hT].z, FT.c ? 1 - MT[hT].y : MT[hT].y), uT)
+           for (let TT = 0; TT < 4; TT++) fT.push(uT[hT].r, uT[hT].g, uT[hT].b, uT[hT].a);
+       BT.c._ComputeSides(DT, AT, wT, NT, dT, TT.frontUVs, TT.backUVs);
+       const kT = new BT.c;
+       if (kT.indices = wT, kT.positions = AT, kT.normals = NT, kT.uvs = dT, uT) {
+         const TT = DT === BT.c.DOUBLESIDE ? fT.concat(fT) : fT;
+         kT.colors = TT
+       }
+       return kT
+     }
+ 
+     function ST(TT) {
+       let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
+         NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+ ... (18 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L254-L373` → after: `L101-L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L101-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/306.js#L101-L131) · [Before (L254-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/306.js#L254-L373)

```diff
-       return xx = class {
-         _applyPointerRotation(xx, Ex) {
-           this._pointerConditions.button = this._currentActiveButton;
-           const Hx = this.camera.movement.input.resolveInteraction("pointer", this._pointerConditions);
-           if (!Hx || "rotate" !== Hx.interaction) return;
-           const Kx = Hx.iL ?? Hx.sensitivity ?? 1 / this.angularSensibility,
-             rx = Hx.sL ?? Hx.sensitivity ?? 1 / this.angularSensibility;
-           this.camera.cameraRotation.y += xx * Kx, this.camera.cameraRotation.x += Ex * rx
-         }
-         constructor() {
-           let xx = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
-           this.touchEnabled = xx, this.buttons = (0, Kx.j)(this, vx, [0, 1, 2]), this.angularSensibility = ((0, Kx.j)(this, Bx), (0, Kx.j)(this, ox, 2e3)), this._pointerInput = (0, Kx.j)(this, fx), this._previousPosition = null, this.onPointerMovedObservable = new px.b, this._all … [truncated]
-         }
-         attachControl(xx) {
-           xx = cx.e.BackCompatCameraNoPreventDefault(arguments);
-           const Ex = this.camera.bS(),
- ... (104 more removed lines; see GitHub link above)
+       let xT = 0;
+       for (let GT = 0; GT < dT.length; GT++) {
+         const TT = dT[GT];
+         for (let dT = 0; dT < TT.length; dT++) {
+           const {
+             x: YT,
+             y: oT,
+             z: VT
+           } = TT[dT];
+           if (NT.push(YT, oT, VT), yT) {
+             const TT = yT[GT],
+               {
+                 r: wT,
+                 g: NT,
+                 b: xT,
+                 a: YT
+ ... (15 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L376-L557` → after: `L134-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L134-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/306.js#L134-L161) · [Before (L376-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/306.js#L376-L557)

```diff
-         jx = [];
-       return xx = class {
-         constructor() {
-           this.wheelPrecisionX = (0, Kx.j)(this, Bx, 3), this.wheelPrecisionY = ((0, Kx.j)(this, ox), (0, Kx.j)(this, fx, 3)), this.wheelPrecisionZ = ((0, Kx.j)(this, Tx), (0, Kx.j)(this, Px, 3)), this.onChangedObservable = ((0, Kx.j)(this, jx), new px.b), this._wheelDeltaX = 0,  … [truncated]
-         }
-         attachControl(xx) {
-           xx = cx.e.BackCompatCameraNoPreventDefault(arguments), this._wheel = Ex => {
-             if (Ex.type !== hx.c.POINTERWHEEL) return;
-             const Hx = Ex.event,
-               Kx = Hx.deltaMode === Zx.c.DOM_DELTA_LINE ? this._ffMultiplier : 1;
-             this._wheelDeltaX += this.wheelPrecisionX * Kx * Hx.deltaX / this._normalize, this._wheelDeltaY -= this.wheelPrecisionY * Kx * Hx.deltaY / this._normalize, this._wheelDeltaZ += this.wheelPrecisionZ * Kx * Hx.deltaZ / this._normalize, Hx.preventDefault && (xx || Hx.pre … [truncated]
-           }, this._observer = this.camera.r_()._inputManager._addCameraPointerObserver(this._wheel, hx.c.POINTERWHEEL)
-         }
-         detachControl() {
-           this._observer && (this.camera.r_()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null, this._wheel = null), this.onChangedObservable && this.onChangedObservable.clear()
-         }
- ... (166 more removed lines; see GitHub link above)
+         YT = hT.p.Zero();
+       let GT, oT, VT, mT = 0,
+         WT = 0;
+       for (VT = 0; VT < yT.length - 1; VT++) yT[VT + 1].subtractToRef(yT[VT], YT), mT += YT.length();
+       const FT = mT / dT,
+         RT = wT * FT / (wT + NT);
+       for (VT = 0; VT < yT.length - 1; VT++) {
+         yT[VT + 1].subtractToRef(yT[VT], YT), GT = Math.floor(YT.length() / FT), YT.normalize();
+         for (let TT = 0; TT < GT; TT++) oT = FT * TT, rT.push(yT[VT].x + oT * YT.x, yT[VT].y + oT * YT.y, yT[VT].z + oT * YT.z), rT.push(yT[VT].x + (oT + RT) * YT.x, yT[VT].y + (oT + RT) * YT.y, yT[VT].z + (oT + RT) * YT.z), xT.push(WT, WT + 1), WT += 2
+       }
+       const ST = new BT.c;
+       return ST.positions = rT, ST.indices = xT, ST
+     }
+ 
+     function XT(TT, wT) {
+       let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+ ... (12 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L559-L594` → after: `L163-L395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L163-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/306.js#L163-L395) · [Before (L559-L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/306.js#L559-L594)

```diff
-       }, (() => {
-         const vx = "function" === typeof Symbol && Symbol.metadata ? Object.create(Px[Symbol.metadata] ?? null) : void 0;
-         Ex = [(0, rx.H)()], Hx = [(0, rx.H)()], Bx = [(0, rx.H)()], ox = [(0, rx.H)()], fx = [(0, rx.H)()], cx = [(0, rx.H)()], Tx = [(0, rx.H)()], px = [(0, rx.H)()], hx = [(0, rx.H)()], (0, Kx.g)(xx, null, Ex, {
-           kind: "setter",
-           name: "wheelXMoveRelative",
-           static: !1,
-           private: !1,
-           access: {
-             has: xx => "wheelXMoveRelative" in xx,
-             set: (xx, Ex) => {
-               xx.wheelXMoveRelative = Ex
-             }
-           },
-           metadata: vx
-         }, null, Zx), (0, Kx.g)(xx, null, Hx, {
-           kind: "setter",
- ... (20 more removed lines; see GitHub link above)
+         return dT.updateVerticesData(MT.j.PositionKind, TT, !1, !1), rT && wT && dT.updateVerticesData(MT.j.ColorKind, wT, !1, !1), dT.refreshBoundingInfo(), dT
+       }
+       const xT = !!rT,
+         YT = new DT.e(TT, NT, null, void 0, void 0, xT, wT.useVertexAlpha, wT.material);
+       return fT(wT).applyToMesh(YT, wT.updatable), YT
+     }
+ 
+     function UT(TT, wT) {
+       let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+       const dT = wT.colors ? [wT.colors] : null;
+       return XT(TT, {
+         lines: [wT.points],
+         updatable: wT.updatable,
+         instance: wT.instance,
+         colors: dT,
+         useVertexAlpha: wT.useVertexAlpha,
+ ... (217 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L596-L606` → after: `L397-L468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L397-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/306.js#L397-L468) · [Before (L596-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/306.js#L596-L606)

```diff
-           metadata: vx
-         }, null, Zx), (0, Kx.g)(xx, null, ox, {
-           kind: "setter",
-           name: "wheelXRotateRelative",
-           static: !1,
-           private: !1,
-           access: {
-             has: xx => "wheelXRotateRelative" in xx,
-             set: (xx, Ex) => {
-               xx.wheelXRotateRelative = Ex
-             }
+           onZoomChange: kw
+         });
+       (0, dT.useEffect)((() => {
+         const TT = UT.current;
+         if (!TT) return;
+         let wT;
+         try {
+           wT = function(TT, wT) {
+             const NT = new yT.d(TT, !0, {
+                 stencil: !1
+               }, !0),
+               dT = new rT.b(NT),
+               [hT, mT, WT] = jT.S;
+             dT.clearColor = new oT.h(hT / 255, mT / 255, WT / 255, 1);
+             const BT = new xT.e("Heatmap3DCamera", VT.m.Zero(), dT);
+             BT.fov = wT, BT.minZ = .05;
+ ... (56 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L608-L618` → after: `L470-L471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L470-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/306.js#L470-L471) · [Before (L608-L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/306.js#L608-L618)

```diff
-           metadata: vx
-         }, null, Zx), (0, Kx.g)(xx, null, fx, {
-           kind: "setter",
-           name: "wheelYRotateRelative",
-           static: !1,
-           private: !1,
-           access: {
-             has: xx => "wheelYRotateRelative" in xx,
-             set: (xx, Ex) => {
-               xx.wheelYRotateRelative = Ex
-             }
+           NT = () => {
+             rw.current && (rw.current = !1, yw(!1))
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L620-L630` → after: `L473-L566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L473-L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/306.js#L473-L566) · [Before (L620-L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/306.js#L620-L630)

```diff
-           metadata: vx
-         }, null, Zx), (0, Kx.g)(xx, null, cx, {
-           kind: "setter",
-           name: "wheelZRotateRelative",
-           static: !1,
-           private: !1,
-           access: {
-             has: xx => "wheelZRotateRelative" in xx,
-             set: (xx, Ex) => {
-               xx.wheelZRotateRelative = Ex
-             }
+           dT = wT => {
+             const NT = !sw.current.canLock && document.activeElement === TT && 0 !== (1 & wT.buttons);
+             if (document.pointerLockElement !== TT && !NT) return;
+             const dT = sw.current.mouseSensitivity * zT.g;
+             bw((TT => function(TT, wT, NT) {
+               const dT = 2 * Math.PI;
+               return {
+                 ...TT,
+                 heading: ((TT.heading + wT) % dT + dT) % dT,
+                 pitch: Math.max(-HT, Math.min(HT, TT.pitch + NT))
+               }
+             }(null !== TT && void 0 !== TT ? TT : sw.current.fittedView, wT.movementX * dT, wT.movementY * dT)))
+           };
+         return document.addEventListener("pointerlockchange", wT), document.addEventListener("pointerlockerror", NT), document.addEventListener("pointermove", dT), () => {
+           document.removeEventListener("pointerlockchange", wT), document.removeEventListener("pointerlockerror", NT), document.removeEventListener("pointermove", dT), document.pointerLockElement === TT && (0, qT.e)()
+         }
+ ... (78 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L632-L642` → after: `L568-L579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L568-L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/306.js#L568-L579) · [Before (L632-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/306.js#L632-L642)

```diff
-           metadata: vx
-         }, null, Zx), (0, Kx.g)(xx, null, Tx, {
-           kind: "setter",
-           name: "wheelXMoveScene",
-           static: !1,
-           private: !1,
-           access: {
-             has: xx => "wheelXMoveScene" in xx,
-             set: (xx, Ex) => {
-               xx.wheelXMoveScene = Ex
-             }
+           tabIndex: 0,
+           "aria-label": uT("3D heatmap"),
+           onClick: () => {
+             const TT = UT.current;
+             if (null === TT) return;
+             if (TT.focus({
+                 preventScroll: !0
+               }), ww || !dw) return;
+             const wT = TT.requestPointerLock();
+             wT instanceof Promise ? wT.catch((TT => {
+               TT instanceof DOMException && ("WrongDocumentError" === TT.name || "NotSupportedError" === TT.name) && yw(!1)
+             })) : rw.current = !0
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L644-L654` → after: `L581-L588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L581-L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/306.js#L581-L588) · [Before (L644-L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/306.js#L644-L654)

```diff
-           metadata: vx
-         }, null, Zx), (0, Kx.g)(xx, null, px, {
-           kind: "setter",
-           name: "wheelYMoveScene",
-           static: !1,
-           private: !1,
-           access: {
-             has: xx => "wheelYMoveScene" in xx,
-             set: (xx, Ex) => {
-               xx.wheelYMoveScene = Ex
-             }
+           ...pw,
+           onKeyDown: TT => {
+             if (ow && nT.has(TT.code)) return TT.preventDefault(), void(() => {
+               const TT = UT.current;
+               null !== TT && document.pointerLockElement === TT ? (0, qT.e)() : null === TT || void 0 === TT || TT.blur()
+             })();
+             const wT = vT[TT.code];
+             return ow && void 0 !== wT ? (TT.preventDefault(), void RT(wT)) : ow && (0, PT.e)("replayPlayPause", TT.code) && !(0, PT.e)("Zoom", TT.code) ? (TT.preventDefault(), void(TT.repeat || DT())) : ow && TT.code === JT ? (TT.preventDefault(), void AT()) : ow && TT.code ===  … [truncated]
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L656-L666` → after: `L590-L591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L590-L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/306.js#L590-L591) · [Before (L656-L666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/306.js#L656-L666)

```diff
-           metadata: vx
-         }, null, Zx), (0, Kx.g)(xx, null, hx, {
-           kind: "setter",
-           name: "wheelZMoveScene",
-           static: !1,
-           private: !1,
-           access: {
-             has: xx => "wheelZMoveScene" in xx,
-             set: (xx, Ex) => {
-               xx.wheelZMoveScene = Ex
-             }
+           onFocus: () => {
+             Gw(!0)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L668-L767` → after: `L593-L616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L593-L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/306.js#L593-L616) · [Before (L668-L767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/306.js#L668-L767)

```diff
-           metadata: vx
-         }, null, Zx), vx && Object.defineProperty(xx, Symbol.metadata, {
-           enumerable: !0,
-           configurable: !0,
-           writable: !0,
-           value: vx
-         })
-       })(), xx
-     })();
-     ox.c.FreeCameraMouseWheelInput = Sx;
-     let dx = (() => {
-       var xx;
-       let Ex, Hx, Bx = [],
-         ox = [],
-         fx = [],
-         Tx = [];
- ... (84 more removed lines; see GitHub link above)
+           onBlur: () => {
+             Gw(!1), pw.onBlur()
+           }
+         }), ZT && (0, sT.jsx)("div", {
+           className: "StudioHeatmap3DUnavailable SmallTextLight",
+           children: uT("3D view isn't available in this browser.")
+         }), ow && (0, sT.jsx)("div", {
+           className: "StudioHeatmap3DCrosshair"
+         }), (0, sT.jsx)("div", {
+           className: "StudioHeatmap3DCoordinates SmallTextLight",
+           children: zw.position.map(((TT, wT) => (TT + gw[wT]).toFixed(2))).join(" ")
+         }), Xw && (0, sT.jsx)(Vw, {
+           heading: zw.heading,
+           pitch: zw.pitch,
+           onViewFrom: TT => {
+             const wT = fw(TT, -1),
+ ... (8 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L769-L780` → after: `L618-L624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L618-L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/306.js#L618-L624) · [Before (L769-L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/306.js#L769-L780)

```diff
-           metadata: vx
-         }, Bx, ox), (0, Kx.g)(null, null, Hx, {
-           kind: "field",
-           name: "touchMoveSensibility",
-           static: !1,
-           private: !1,
-           access: {
-             has: xx => "touchMoveSensibility" in xx,
-             get: xx => xx.touchMoveSensibility,
-             set: (xx, Ex) => {
-               xx.touchMoveSensibility = Ex
-             }
+           onTurn: (TT, wT) => {
+             bw((NT => function(TT, wT, NT, dT) {
+               return Aw(TT, wT, {
+                 heading: TT.heading + NT * Yw,
+                 pitch: Math.max(-HT, Math.min(HT, TT.pitch + dT * Yw))
+               })
+             }(null !== NT && void 0 !== NT ? NT : sw.current.fittedView, Dw(Pw), TT, wT)))
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L782-L982` → after: `L626-L647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L626-L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/306.js#L626-L647) · [Before (L782-L982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/306.js#L782-L982)

```diff
-           metadata: vx
-         }, fx, Tx), vx && Object.defineProperty(xx, Symbol.metadata, {
-           enumerable: !0,
-           configurable: !0,
-           writable: !0,
-           value: vx
-         })
-       })(), xx
-     })();
-     ox.c.FreeCameraTouchInput = dx;
-     var Gx, ux, ax, Rx = Hx(41432);
-     class tx extends ox.d {
-       constructor(xx) {
-         super(xx), this._mouseInput = null, this._mouseWheelInput = null
-       }
-       addKeyboard() {
- ... (185 more removed lines; see GitHub link above)
+           onFlip: () => {
+             bw((TT => function(TT, wT) {
+               return Aw(TT, wT, {
+                 heading: TT.heading + Math.PI,
+                 pitch: -TT.pitch
+               })
+             }(null !== TT && void 0 !== TT ? TT : sw.current.fittedView, Dw(Pw))))
+           }
+         }), null !== aw && (0, sT.jsx)("div", {
+           className: "StudioHeatmapMapReadout SmallTextLight",
+           children: null === MT ? uT("studio:heatmapBlockReadout", {
+             x: aw.x,
+             y: aw.y,
+             z: aw.z,
+             count: (0, gT.G)(aw.value)
+           }) : MT(aw.x, aw.y, aw.z, aw.value)
+ ... (6 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L984-L1028` → after: `L649-L760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L649-L760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/306.js#L649-L760) · [Before (L984-L1028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/306.js#L984-L1028)

```diff
-             metadata: vx
-           }, px, hx), (0, Kx.g)(null, null, Hx, {
-             kind: "field",
-             name: "ellipsoidOffset",
-             static: !1,
-             private: !1,
-             access: {
-               has: xx => "ellipsoidOffset" in xx,
-               get: xx => xx.ellipsoidOffset,
-               set: (xx, Ex) => {
-                 xx.ellipsoidOffset = Ex
-               }
-             },
-             metadata: vx
-           }, Px, Zx), (0, Kx.g)(null, null, ox, {
-             kind: "field",
- ... (29 more removed lines; see GitHub link above)
+             children: (0, sT.jsx)(KT.d, {
+               name: "eye"
+             })
+           })]
+         })]
+       })
+     }
+ 
+     function Vw(TT) {
+       let {
+         heading: wT,
+         pitch: NT,
+         onViewFrom: yT,
+         onTurn: rT,
+         onFlip: xT
+       } = TT;
+ ... (96 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L1030-L1473` → after: `L762-L781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L762-L781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/306.js#L762-L781) · [Before (L1030-L1473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/306.js#L1030-L1473)

```diff
-         })(), xx
-       })(),
-       nx = !1;
-     nx || (nx = !0, (0, bx.f)("BABYLON.FreeCamera", Qx))
-   },
-   41978: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       d: () => ax,
-       g: () => Ax
-     });
-     var Kx = Hx(41593),
-       rx = Hx(41691),
-       vx = Hx(41949),
-       Bx = Hx(41984),
-       ox = Hx(41850),
-       fx = Hx(41586),
- ... (428 more removed lines; see GitHub link above)
+         })]
+       })
+     }
+ 
+     function hw(TT) {
+       var wT, NT, dT;
+       const {
+         chunkGridOrigin: yT,
+         camera: rT
+       } = TT;
+       if (null === yT) return;
+       const xT = [rT.position.x, rT.position.y, rT.position.z],
+         YT = [0, 2].map((TT => Math.floor((xT[TT] + yT[TT]) / eT.e.ph))),
+         GT = TT.chunkGridCentre;
+       if (null !== GT && GT.every(((TT, wT) => TT === YT[wT]))) return;
+       const hT = null === (wT = null === (NT = TT.chunkGrid) || void 0 === NT ? void 0 : NT.isVisible) || void 0 === wT || wT;
+ ... (4 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L1475` → after: `L783-L789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L783-L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/306.js#L783-L789) · [Before (L1475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/306.js#L1475)

```diff
-       }
+       })), BT = -yT[1], FT = [];
+       for (const oT of WT) FT.push([new VT.m(mT[0], BT, oT), new VT.m(mT[mT.length - 1], BT, oT)]);
+       for (const oT of mT) FT.push([new VT.m(oT, BT, WT[0]), new VT.m(oT, BT, WT[WT.length - 1])]);
+       const RT = XT("Heatmap3DChunkGrid", {
+         lines: FT
+       }, TT.AN);
+       RT.color = new oT.e(.45, .6, .78), RT.WH = !1, RT.isVisible = hT, TT.chunkGrid = RT, TT.chunkGridCentre = YT, TT.needsRender = !0
```
