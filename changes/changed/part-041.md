# Changed — Bundle Modifications Report (Part 041 / 118)

- **Updated at**: `2026-12-12T01:22 JST`
- **Part**: `41 / 118` (**283** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 040](part-040.md) · [Part 042 →](part-042.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/173.js` (u5xdw.1043d2f9 → bvbs3a.145410a6 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/173.js` (43 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd)

#### 31. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L489-L491` → after: `L829-L838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L829-L838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/173.js#L829-L838) · [Before (L489-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/173.js#L489-L491)

```diff
-     function gr(rr, Wr) {
-       return rr.filter((rr => rr !== Wr))
-     }
+     function sx() {
+       var xx;
+       const {
+         t: Ex
+       } = (0, ux.J)(), Hx = (0, Tx.useNavigatePreserveSearch)(), {
+         packId: vx
+       } = (0, rx.w)(), {
+         userContext: Bx,
+         isUserContextUpdating: ox
+       } = (0, Sx.c)(), [hx, Zx] = (0, Kx.useState)(null), [jx, Gx] = (0, Kx.useState)(null), [ax, Rx] = (0, Kx.useState)(0), tx = (0, Kx.useRef)(0);
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L493-L495` → after: `L840-L902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L840-L902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/173.js#L840-L902) · [Before (L493-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/173.js#L493-L495)

```diff
-     function Xr(rr, Wr, or) {
-       const mr = dr(rr);
-       null !== mr && Rr(rr, [...gr(mr, Wr), Wr], or)
+       function Ax() {
+         var xx;
+         null !== (xx = (0, Tx.getPreviousLocation)()) && void 0 !== xx && xx.startsWith(Qx.db) ? Hx(-1) : Hx(Qx.db)
+       }(0, Yx.e)(Ax), (0, Ix.e)(), (0, Kx.useEffect)((() => {
+         if (ox || void 0 === vx) return;
+         const xx = ++tx.current;
+         Gx(null), dx.d.getShaderPack(Bx, vx).then((Ex => {
+           tx.current === xx && Zx(Ex)
+         })).catch((Ex => {
+           tx.current === xx && (console.error("Failed to get the shader pack", Ex), Zx(null), Gx({
+             error: Ex
+           }))
+         }))
+       }), [vx, Bx, ox, ax]);
+       const bx = () => {
+           Rx((xx => xx + 1))
+ ... (47 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L499-L501` → after: `L906-L924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L906-L924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/173.js#L906-L924) · [Before (L499-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/173.js#L499-L501)

```diff
-       return function(rr, Wr) {
-         return dr(rr)?.includes(Zr(Wr)) ?? !1
-       }(mr, rr)
+       let {
+         item: Ex,
+         favourites: Hx,
+         packUse: Kx
+       } = xx;
+       const rx = Hx.isFavourite(Ex.packId);
+       return (0, nx.jsxs)("div", {
+         className: "ShaderPackInformationActions",
+         children: [Gx.featureFlags.settings.canUseShaderPacks && (0, nx.jsx)(Cx, {
+           packUse: Kx
+         }), (0, nx.jsx)(px.C, {
+           className: "ShaderPackInformationLike",
+           onClick: () => {
+             Hx.toggle(Ex.packId)
+           },
+           isLiked: !0 === rx,
+ ... (3 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L505` → after: `L928-L1016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L928-L1016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/173.js#L928-L1016) · [Before (L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/173.js#L505)

```diff
-       Xr(mr, Zr(rr), `${Zr(rr)} could not be recorded as downloaded: a later join asks the HTTP cache nothing for it`)
+       let {
+         item: Ex,
+         ownerPreview: Hx,
+         bloxdhubSlug: Kx,
+         actions: rx
+       } = xx;
+       const {
+         t: ox
+       } = (0, ux.J)(), fx = (0, jx.x)(), cx = null === Kx ? null : (0, vx.i)(Kx);
+       return (0, nx.jsxs)("div", {
+         className: "ShaderPackFacts",
+         children: [Ex.description && (0, nx.jsx)("p", {
+           className: "ShaderPackDescription",
+           children: Ex.description
+         }), (0, nx.jsxs)("div", {
+           className: "ShaderPackFeatureList",
+ ... (73 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L509-L519` → after: `L1020-L1045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR1020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L1020-L1045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/173.js#L1020-L1045) · [Before (L509-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/173.js#L509-L519)

```diff
-       const Wr = dr(mr),
-         or = Zr(rr);
-       !0 === Wr?.includes(or) && Rr(mr, gr(Wr, or), `${or} could not be dropped from the record of downloads: a later join asks the HTTP cache for it`)
-     }
- 
-     function Br(rr, Wr) {
-       return Wr ? `${Zr(rr)}#replace` : Zr(rr)
-     }
- 
-     function Nr(rr, Wr) {
-       return dr(xr)?.includes(Br(rr, Wr)) ?? !1
+       let {
+         label: Ex,
+         time: Hx,
+         now: Kx
+       } = xx;
+       const {
+         t: rx,
+         selectedLanguage: vx
+       } = (0, ux.J)(), Bx = new Date(Hx);
+       let fx = Bx.toLocaleDateString();
+       if (Kx - Hx <= 30 * ox.j) {
+         const xx = (0, ux.r)(vx.code, "shaderPackListing:timeAgo");
+         fx = rx("shaderPackListing:timeAgo", {
+           time: (0, ox.cb)(xx, Hx, Kx)
+         })
+       }
+ ... (10 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L522-L523` → after: `L1057-L1070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR1057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L1057-L1070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/173.js#L1057-L1070) · [Before (L522-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/173.js#L522-L523)

```diff
-     function Ur(rr, Wr) {
-       Xr(xr, Br(rr, Wr), `${Zr(rr)} could not be recorded as downloaded for the HTTP cache: a later session may download it again`), Sr(rr)
+     function ox(xx) {
+       let {
+         item: Ex,
+         className: Hx
+       } = xx;
+       const {
+         t: Kx
+       } = (0, vx.J)();
+       return null === Ex.renderId || Ex.previewsOutdated ? (0, Bx.jsx)("div", {
+         className: rx()("ShaderPackPreviewsNotice", Hx),
+         children: (0, Bx.jsx)("span", {
+           children: Kx(null === Ex.renderId ? "shaderPackListing:screenshotsNotGenerated" : "shaderPackListing:screenshotsNotRegenerated")
+         })
+       }) : null
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L526` → after: `L1073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR1073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L1073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/173.js#L1073) · [Before (L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/173.js#L526)

```diff
-   42030: (rr, Wr, or) => {
+   9e3: (xx, Ex, Hx) => {
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L528-L531` → after: `L1075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR1075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L1075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/173.js#L1075) · [Before (L528-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/173.js#L528-L531)

```diff
-       c: () => tr,
-       b: () => Mr,
-       e: () => er,
-       f: () => cr
+       e: () => cx
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L533-L553` → after: `L1077-L1082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR1077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L1077-L1082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/173.js#L1077-L1082) · [Before (L533-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/173.js#L533-L553)

```diff
-     var mr = or(3054),
-       xr = or(3050),
-       Vr = or(3063),
-       Zr = or(42037),
-       dr = or(42040),
-       Rr = or(6820);
-     const gr = Reflect.apply,
-       Xr = "undefined" === typeof Worker ? void 0 : Worker,
-       nr = Xr?.prototype.postMessage,
-       Sr = Xr?.prototype.terminate,
-       Er = "undefined" === typeof EventTarget ? void 0 : EventTarget.prototype.addEventListener,
-       Br = "undefined" === typeof MessageEvent ? void 0 : Object.getOwnPropertyDescriptor(MessageEvent.prototype, "data")?.get,
-       Nr = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(Uint8Array.prototype), "buffer").get,
-       Ur = function() {
-         try {
-           return (0, Rr.h)(Xr, "Worker", !0) && (0, Rr.h)(nr, "postMessage") && (0, Rr.h)(Sr, "terminate") && (0, Rr.h)(Nr, "buffer") && void 0 !== Er && void 0 !== Br
- ... (5 more removed lines; see GitHub link above)
+     var Kx = Hx(1311),
+       rx = Hx.n(Kx),
+       vx = Hx(8978),
+       Bx = Hx(1391),
+       ox = Hx(8972),
+       fx = Hx(1482);
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L555-L605` → after: `L1084-L1103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR1084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L1084-L1103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/173.js#L1084-L1103) · [Before (L555-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/173.js#L555-L605)

```diff
-     function Dr() {
-       return Ur && !zr
-     }
-     class pr {
-       worker = null;
-       failed = !1;
-       constructor() {
-         if (Dr()) try {
-           this.worker = Lr(), gr(Er, this.worker, ["error", () => {
-             this.failed = !0
-           }])
-         } catch {
-           this.stop()
-         }
-       }
-       take() {
- ... (35 more removed lines; see GitHub link above)
+     function cx(xx) {
+       let {
+         selected: Ex,
+         onSelect: Hx,
+         imageUrl: Kx
+       } = xx;
+       const {
+         t: cx
+       } = (0, Bx.J)();
+       return (0, fx.jsx)("div", {
+         className: "ShaderPackViewPicker",
+         children: vx.K.map((xx => {
+           const vx = Kx(xx);
+           return (0, fx.jsxs)("button", {
+             type: "button",
+             "aria-pressed": xx === Ex,
+ ... (4 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L607-L638` → after: `L1105-L1116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR1105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L1105-L1116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/173.js#L1105-L1116) · [Before (L607-L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/173.js#L607-L638)

```diff
-             }
-           })), dr("error", (() => {
-             zr = !0, Vr(new Error("The zstd decoder's worker did not run"))
-           })), dr("messageerror", (() => {
-             Vr(new Error(`${rr}'s decoder sent a piece that could not be read`))
-           }))
-         })), (0, xr.V)(this.decoded), gr(nr, Rr, [
-           [rr, Wr]
-         ])
-       }
-       push(rr) {
-         gr(nr, this.worker, [rr, [gr(Nr, rr, [])]])
-       }
-       end() {
-         gr(nr, this.worker, [null])
-       }
- ... (16 more removed lines; see GitHub link above)
+             },
+             children: [null !== vx && (0, fx.jsx)("img", {
+               src: vx,
+               alt: "",
+               loading: "lazy",
+               draggable: !1
+             }), (0, fx.jsx)("span", {
+               className: "SmallTextBold",
+               children: cx(ox.tb[xx])
+             })]
+           }, xx)
+         }))
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L641-L698` → after: `L1119-L1145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR1119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L1119-L1145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/173.js#L1119-L1145) · [Before (L641-L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/173.js#L641-L698)

```diff
-     const lr = Reflect.apply,
-       Qr = ArrayBuffer,
-       Fr = "undefined" === typeof Response ? void 0 : Response,
-       ar = "undefined" === typeof ReadableStream ? void 0 : ReadableStream,
-       Cr = function() {
-         let rr;
-         void 0 !== ar && new ar({
-           __proto__: null,
-           start(Wr) {
-             const {
-               enqueue: or,
-               close: mr,
-               error: xr
-             } = Object.getPrototypeOf(Wr);
-             rr = {
-               enqueue: or,
- ... (42 more removed lines; see GitHub link above)
+   },
+   9095: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       e: () => vx,
+       f: () => Bx
+     });
+     var Kx = Hx(76);
+     const rx = new WeakMap,
+       vx = xx => {
+         var Ex;
+         const Hx = xx.closest("[data-pad-slider]");
+         return Hx && null !== (Ex = rx.get(Hx)) && void 0 !== Ex ? Ex : null
+       },
+       Bx = (xx, Ex) => {
+         const Hx = (0, Kx.useRef)(Ex);
+         Hx.current = Ex, (0, Kx.useEffect)((() => {
+ ... (11 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L744-L785` → after: `L1148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR1148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L1148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/173.js#L1148) · [Before (L744-L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/173.js#L744-L785)

```diff
-         } catch (kr) {
-           throw new Error(`Fetching ${rr} failed: ${(0,mr.f)(kr)}`)
-         }
-         const {
-           ok: gr,
-           status: Xr,
-           body: nr
-         } = function(rr, Wr) {
-           try {
-             const {
-               ok: rr,
-               status: or
-             } = Wr;
-             return {
-               ok: rr,
-               status: or,
- ... (26 more removed lines; see GitHub link above)
+         }), [xx])
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/174.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/174.js` (42 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390)

#### 1. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/174.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/174.js#L2)

```diff
- export const ids = [174];
+ export const ids = [174, 182];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L4-L31` → after: `L4-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L4-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/174.js#L4-L12) · [Before (L4-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/174.js#L4-L31)

```diff
-   37165: (rr, Wr, or) => {
-     or.d(Wr, {
-       e: () => dr,
-       g: () => Zr
-     });
-     var mr = or(899),
-       xr = or(765),
-       Vr = or(37174);
- 
-     function Zr() {
-       var rr, Wr, or;
-       return null !== (rr = (0, mr.l)(null !== (Wr = null === (or = (0, xr.n)()) || void 0 === or ? void 0 : or.renderer) && void 0 !== Wr ? Wr : null, (0, xr.j)())) && void 0 !== rr ? rr : "unknown"
-     }
- 
-     function dr(rr, Wr, or, mr, xr) {
-       const Zr = null === Wr ? "untimed" : `${Math.round(Wr)} ms`;
- ... (12 more removed lines; see GitHub link above)
+   9069: (xx, Ex, Hx) => {
+     Hx.r(Ex), Hx.d(Ex, {
+       SHADER_PACK_PRESETS: () => fx,
+       isShaderPackPreset: () => cx,
+       loadShaderPackPreset: () => px,
+       shippedPresetOf: () => Tx,
+       toStoredPreset: () => hx,
+       turnOffFailedPreset: () => Zx,
+       withCurrentPreset: () => Px
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L33-L34` → after: `L14-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L14-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/174.js#L14-L19) · [Before (L33-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/174.js#L33-L34)

```diff
-     var mr = or(860),
-       xr = or(6364);
+     var Kx = Hx(9029),
+       rx = Hx(9076),
+       vx = Hx(5330),
+       Bx = Hx(1185),
+       ox = Hx(5283);
+     const fx = ["low", "high", "ultra"];
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L37` → after: `L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/174.js#L22) · [Before (L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/174.js#L37)

```diff
-       return Zr(rr) === mr.b.gameOrPluginOnPlayerAuthRejected.code
+       return fx.includes(xx)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L41-L51` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/174.js#L26) · [Before (L41-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/174.js#L41-L51)

```diff
-       return "object" === typeof rr && null !== rr ? rr.code : void 0
-     }
-     const dr = new Set([mr.b.failedConnectionArgs.code, mr.b.failedConnectionArgs2.code, mr.b.failedConnectionArgs4.code, mr.b.failedConnectionArgs5.code]);
- 
-     function Rr(rr) {
-       return "refused" === (null === rr || void 0 === rr ? void 0 : rr.at) && dr.has(rr.code)
-     }
-     let gr = 0;
- 
-     function Xr() {
-       return gr++, 1 === gr ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
+       return cx(xx.preset) ? xx.preset : void 0
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L53-L56` → after: `L28-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L28-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/174.js#L28-L32) · [Before (L53-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/174.js#L53-L56)

```diff
- 
-     function nr(rr) {
-       var Wr;
-       return null !== (Wr = Object.keys(xr.d).find((Wr => xr.d[Wr] === rr))) && void 0 !== Wr ? Wr : null
+     async function px(xx) {
+       const {
+         PRESET_SOURCES: Ex
+       } = await Hx.e(250).then((() => Hx(37223)));
+       return (0, Kx.g)(Ex[xx])
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L59-L66` → after: `L35-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L35-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/174.js#L35-L39) · [Before (L59-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/174.js#L59-L66)

```diff
-     function Sr(rr) {
-       return "notWhitelisted" === rr ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
-     }
-     const Er = {
-       private: "customLobby:cantJoinPrivate",
-       notWhitelisted: "customLobby:cantJoinNotWhitelisted",
-       banned: "customLobby:cantJoinBanned",
-       adminLocked: "customLobby:cantJoinAdminLocked"
+     function hx(xx, Ex, Hx) {
+       return {
+         ...(0, rx.toStoredShaderPack)(xx, Ex),
+         preset: Hx
+       }
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L68-L79` → after: `L41-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L41-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/174.js#L41-L44) · [Before (L68-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/174.js#L68-L79)

```diff
-   },
-   39735: (rr, Wr, or) => {
-     or.d(Wr, {
-       c: () => mr,
-       e: () => xr
-     });
-     const mr = "renderer",
-       xr = "bloxdRenderer"
-   },
-   37174: (rr, Wr, or) => {
-     function mr(rr) {
-       return String(rr).replace(/\d/g, (rr => String.fromCharCode(97 + Number(rr))))
+     async function Px(xx, Ex) {
+       if (!cx(xx.preset)) return xx;
+       const Hx = await jx(xx.preset);
+       return null === Hx || Yx(xx, Hx) && !(0, ox.l)(xx.validation) ? xx : await (0, rx.replaceShaderPack)(xx, Hx, Ex) ? Hx : (console.warn("Didn't update the shader pack preset: the stored pack changed or couldn't be written"), xx)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L81-L96` → after: `L46-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L46-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/174.js#L46-L63) · [Before (L81-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/174.js#L81-L96)

```diff
-     or.d(Wr, {
-       b: () => mr
-     })
-   },
-   39870: (rr, Wr, or) => {
-     or.d(Wr, {
-       e: () => Vr,
-       f: () => Zr
-     });
-     var mr = or(39860);
-     const xr = ["boot", "core_ready", "joined"];
-     class Vr {
-       constructor(rr, Wr) {
-         let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
-         this.gap = rr, this.frames = Wr, this.onOver = or, this.startMs = null, this.step = "boot", this.stepAtMs = 0, this.visibleFromMs = null, this.visibleMs = 0, this.stepVisibleMs = 0, this.hides = 0, this.frameId = null, this.over = !1, this.onFrame = () => {
-           this.frameId = null, this.open && null !== this.visibleFromMs && (this.gap.animationFrame(), this.frameId = this.frames.request(this.onFrame))
+     async function Zx(xx) {
+       var Ex, Hx;
+       if (!cx(xx.preset)) return;
+       const Kx = null !== (0, ox.f)(xx),
+         fx = Kx ? await jx(xx.preset) : null,
+         Tx = await (0, vx.g)(!0);
+       if ((null === Tx || void 0 === Tx ? void 0 : Tx.preset) !== xx.preset) return;
+       if (!Kx && (!0 !== (null === (Ex = Tx.validation) || void 0 === Ex ? void 0 : Ex.ok) || !Yx(Tx, xx))) return;
+       const px = null !== fx && void 0 !== fx ? fx : Tx,
+         hx = {
+           clientBuild: (0, Bx.e)()
+         };
+       await (0, rx.replaceShaderPack)(Tx, {
+         ...px,
+         validation: {
+           ...null !== (Hx = Tx.validation) && void 0 !== Hx ? Hx : ox.b,
+ ... (2 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L98-L147` → after: `L65-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L65-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/174.js#L65-L71) · [Before (L98-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/174.js#L98-L147)

```diff
-       }
-       get open() {
-         return null !== this.startMs && !this.over
-       }
-       start(rr, Wr) {
-         let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "boot";
-         return null === this.startMs && !this.over && (this.startMs = rr, this.step = or, this.stepAtMs = rr, Wr || this.show(rr), !0)
-       }
-       reach(rr, Wr) {
-         !this.open || xr.indexOf(rr) <= xr.indexOf(this.step) || (this.step = rr, this.stepAtMs = Wr, this.stepVisibleMs = 0, null !== this.visibleFromMs && (this.visibleMs += Math.max(Wr - this.visibleFromMs, 0), this.visibleFromMs = Wr, this.gap.restart(Wr)))
-       }
-       pageShown(rr) {
-         this.open && null === this.visibleFromMs && this.show(rr)
-       }
-       done() {
-         this.over || (this.over = !0, this.stopFrames(), this.gap.stop(), this.onOver())
- ... (34 more removed lines; see GitHub link above)
+       }, null)
+     }
+     async function jx(xx) {
+       try {
+         return hx(await px(xx), null, xx)
+       } catch (Ex) {
+         return console.error(`Failed to load shader pack preset ${xx}`, Ex), null
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L152-L165` → after: `L76-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L76-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/174.js#L76-L77) · [Before (L152-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/174.js#L152-L165)

```diff
-       const or = [
-         ["", `boot unshown, ${rr.step}, ended ${rr.end}`], ...Wr.matchmaking ? [
-           [", ", "matchmaking"]
-         ] : [], ...Wr.pack ? [
-           [", ", "pack"]
-         ] : [], ..."none" === Wr.videoAd ? [] : [
-           [", ", `ad:${Wr.videoAd}`]
-         ],
-         [", ", `step visible ${(0,mr.i)(rr.stepVisibleMs)}`],
-         [", ", `visible ${(0,mr.i)(rr.visibleMs)}`], ...rr.page.split(" ").filter((rr => "" !== rr)).map(((rr, Wr) => [0 === Wr ? ", " : " ", rr])), [", ", `waited ${(0,mr.i)(rr.waitedMs)}`], ...rr.hides > 0 ? [
-           [", ", "hid"]
-         ] : []
-       ];
-       return (0, mr.e)(or)
+       const Hx = Object.keys(xx.files);
+       return JSON.stringify(xx.manifest) === JSON.stringify(Ex.manifest) && Hx.length === Object.keys(Ex.files).length && Hx.every((Hx => Object.hasOwn(Ex.files, Hx) && xx.files[Hx] === Ex.files[Hx]))
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L168` → after: `L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/174.js#L80) · [Before (L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/174.js#L168)

```diff
-   39903: (rr, Wr, or) => {
+   9029: (xx, Ex, Hx) => {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L170-L173` → after: `L82-L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L82-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/174.js#L82-L83) · [Before (L170-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/174.js#L170-L173)

```diff
-       e: () => Zr,
-       g: () => gr,
-       i: () => dr,
-       j: () => Vr
+       d: () => cx,
+       g: () => Tx
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L175-L182` → after: `L85-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L85-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/174.js#L85-L102) · [Before (L175-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/174.js#L175-L182)

```diff
-     var mr = or(860),
-       xr = or(3107);
- 
-     function Vr(rr) {
-       const Wr = rr.endsWith(mr.j);
-       return {
-         text: (Wr ? rr.slice(0, -mr.j.length) : rr) || null,
-         dropsCache: Wr
+     var Kx = Hx(5315),
+       rx = Hx(5312),
+       vx = Hx(5625);
+     const Bx = 33554432,
+       ox = 1024,
+       fx = 65536;
+     async function cx(xx) {
+       const Ex = (0, vx.j)(xx);
+       if (Ex) {
+         if (Ex.size > Bx) throw new vx.c("shaderPack:loadZipTooBig", {
+           megabytes: String(Bx / 1048576)
+         });
+         return async function(xx) {
+           return px((0, vx.e)(xx, ox).map((Ex => ({
+             path: Ex.path,
+             read: Hx => (0, vx.h)(xx, Ex, Hx)
+ ... (2 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L185-L189` → after: `L111-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L111-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/174.js#L111-L118) · [Before (L185-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/174.js#L185-L189)

```diff
-     const Zr = "Either your internet isn't working or this is a bug.";
- 
-     function dr(rr, Wr) {
-       const or = gr(rr);
-       return null !== or.name && "" === mr.b[or.name].text && null !== Wr ? Wr : or.reason
+     async function Tx(xx) {
+       return px(Object.keys(xx).map((Ex => {
+         const Hx = (new TextEncoder).encode(xx[Ex]);
+         return {
+           path: Ex,
+           read: async xx => Hx.byteLength > xx ? null : Hx
+         }
+       })))
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L191-L215` → after: `L120-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L120-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/174.js#L120-L196) · [Before (L191-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/174.js#L191-L215)

```diff
-     const Rr = "You were removed from the game.";
- 
-     function gr(rr) {
-       var Wr;
-       let or = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-       const Vr = null !== (Wr = Object.keys(mr.b).find((Wr => mr.b[Wr].code === rr))) && void 0 !== Wr ? Wr : null;
-       if (null === Vr) return {
-         code: rr,
-         name: Vr,
-         reason: null !== or && void 0 !== or ? or : `${Zr}\nCode: ${rr}`,
-         canReconnect: !1,
-         automaticallyReconnect: !1,
-         requiresRefresh: !1
-       };
-       const {
-         text: dr,
- ... (9 more removed lines; see GitHub link above)
+     async function px(xx) {
+       const Ex = function(xx) {
+           const Ex = xx.length > 0 ? xx[0].path.indexOf("/") : -1;
+           if (-1 === Ex) return xx;
+           const Hx = xx[0].path.slice(0, Ex + 1);
+           if (!xx.every((xx => xx.path.startsWith(Hx)))) return xx;
+           return xx.map((xx => ({
+             ...xx,
+             path: xx.path.slice(Hx.length)
+           })))
+         }(xx.filter((xx => !(0, vx.d)(xx.path)))),
+         Hx = Ex.filter((xx => "pack.json" === xx.path.toLowerCase()));
+       if (0 === Hx.length) throw new vx.c("shaderPack:loadNoManifest");
+       if (Hx.length > 1) throw new vx.c("shaderPack:loadDuplicateManifest");
+       const Bx = Hx[0],
+         ox = await Bx.read(fx);
+ ... (61 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L217-L230` → after: `L198-L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L198-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/174.js#L198-L200) · [Before (L217-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/174.js#L217-L230)

```diff
-     }
-   },
-   39841: (rr, Wr, or) => {
-     or.d(Wr, {
-       e: () => mr,
-       g: () => Xr,
-       h: () => Zr,
-       k: () => xr,
-       n: () => dr,
-       o: () => gr
-     });
-     class mr extends Error {
-       constructor() {
-         super(...arguments), this.name = "CoreCorruption"
+       return {
+         manifest: cx,
+         files: Px
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L346-L347` → after: `L206-L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L206-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/174.js#L206-L208) · [Before (L346-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/174.js#L346-L347)

```diff
-         var or, mr;
-         null === (or = rr.getContext("webgl")) || void 0 === or || null === (mr = or.getExtension("WEBGL_lose_context")) || void 0 === mr || mr.loseContext()
+         return new TextDecoder("utf-8", {
+           fatal: !0
+         }).decode(xx)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L349-L358` → after: `L210-L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L210-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/174.js#L210-L213) · [Before (L349-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/174.js#L349-L358)

```diff
-         return String(xr)
-       }
-       return Wr
-     }
- 
-     function vr(rr) {
-       let Wr;
-       try {
-         Wr = rr.getContext("webgl", {
-           powerPreference: lr.d
+         throw new vx.c("shaderPack:loadNotUtf8", {
+           path: Ex
+         }, {
+           cause: Hx
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L437-L542` → after: `L252-L257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L252-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/174.js#L252-L257) · [Before (L437-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/174.js#L437-L542)

```diff
-         gpu: null !== (rr = navigator.gpu) && void 0 !== rr ? rr : null,
-         webgl2: hr.g,
-         webgl1: () => function(rr) {
-           let Wr, or = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ar.c;
-           try {
-             Wr = rr.getContext("webgl")
-           } catch {
-             Wr = null
-           }
-           if (null === Wr) return [Gr];
-           const mr = [];
-           try {
-             for (const xr of or.extensions) null === Wr.getExtension(xr) && mr.push(xr);
-             for (const [xr, Vr] of Object.entries(or.limits)) {
-               const rr = Wr[xr],
-                 or = "number" === typeof rr ? Wr.getParameter(rr) : null;
- ... (90 more removed lines; see GitHub link above)
+         manifest: xx.manifest,
+         files: (0, Kx.C)(xx.files),
+         validation: Ex,
+         ...Hx && {
+           listing: Hx
+         }
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L547` → after: `L262-L265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L262-L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/174.js#L262-L265) · [Before (L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/174.js#L547)

```diff
-       return "lite" === rr ? "webgpu" : "webgl2" === rr || "babylon" === rr ? "webgl" : null
+       return Object.keys(xx.files).map((Ex => ({
+         path: Ex,
+         source: xx.files[Ex]
+       })))
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L551-L624` → after: `L270-L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L270-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/174.js#L270-L271) · [Before (L551-L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/174.js#L551-L624)

```diff
-       return "none" === rr || "compatibility_mode" === rr
-     }
-     async function RW() {
-       let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : mW();
-       const Wr = await async function(rr) {
-         var Wr;
-         const or = nW(rr),
-           {
-             source: mr
-           } = or,
-           xr = !or.asked,
-           Zr = "gpu" in or && or.heldBack,
-           dr = function(rr) {
-             let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-             return Zr && !dW(rr) ? {
-               reason: "webgl_holdback",
- ... (58 more removed lines; see GitHub link above)
+       const Ex = jx.then(xx);
+       return jx = Ex.catch((() => {})), Ex
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L627-L633` → after: `L274-L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L274-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/174.js#L274-L278) · [Before (L627-L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/174.js#L627-L633)

```diff
-     function gW(rr, Wr, or) {
-       let {
-         intelGen9: mr,
-         webGlArm: xr,
-         webGlDefaultFamily: Vr
-       } = Wr;
-       return "default" !== rr ? null : mr && or.intelGen9OnWebGl() ? "intel_gen9" : null !== xr && or.gpuClassOnWebGl(xr) ? "gpu_class_webgl" : Vr ? "gpu_wasm_arm" : null
+     function Sx(xx, Ex) {
+       return Yx((async () => {
+         const Hx = await Ax(xx, Ex);
+         return Hx && void 0 === xx.preset && await vx.h.removeItem(px), Hx
+       }))
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L637-L640` → after: `L282-L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L282-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/174.js#L282-L285) · [Before (L637-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/174.js#L637-L640)

```diff
-       let {
-         source: or
-       } = Wr;
-       return "pack" === or || "claim" === or ? void 0 : (0, kr.h)(or, rr.defaultCompatibility)
+       return Yx((async () => {
+         const Hx = await (0, cx.g)(!0);
+         return !(null !== Hx && void 0 === Hx.preset && !await vx.h.setItem(px, Hx)) && (null === xx ? (await bx(), !0) : Ax(xx, Ex))
+       }))
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L644-L702` → after: `L289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/174.js#L289) · [Before (L644-L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/174.js#L644-L702)

```diff
-       const Wr = rr.override(),
-         or = rr.webGpuSetting(),
-         mr = null === Wr && !0 !== or && rr.vS(),
-         xr = null !== Wr || null !== or || mr ? null : rr.claimed(),
-         Vr = null !== Wr ? "override" : !0 === or ? "setting" : mr ? "pack" : !1 === or ? "setting" : null !== xr ? "claim" : "default",
-         Zr = function(rr) {
-           return "override" === rr || "setting" === rr
-         }(Vr);
-       if ("webgl" === Wr || "webgl1" === Wr || "webgl" === xr || "setting" === Vr && !1 === or) return {
-         source: Vr,
-         asked: Zr,
-         refused: "not_requested"
-       };
-       if (!rr.gpu) return {
-         source: Vr,
-         asked: Zr,
- ... (43 more removed lines; see GitHub link above)
+       return Yx((async () => {
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L704-L710` → after: `L291-L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L291-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/174.js#L291-L293) · [Before (L704-L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/174.js#L704-L710)

```diff
-         const rr = await (0, Cr.k)(or.requestAdapter({
-           powerPreference: "low-power"
-         }).then((async rr => (null !== rr && await (0, Qr.f)(rr), rr))), eW, `the low-power requestAdapter didn't settle in ${eW/1e3} s`);
-         return (0, zr.w)(null !== (Vr = null === rr || void 0 === rr ? void 0 : rr.info) && void 0 !== Vr ? Vr : {}, mr)
-       } catch (Zr) {
-         return Zr instanceof Cr.f
-       }
+         const Hx = null !== (Ex = await vx.h.getItem(px)) && void 0 !== Ex ? Ex : null;
+         return null !== Hx && await Ax(Hx, xx) ? (await vx.h.removeItem(px), Hx) : null
+       }))
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L712-L717` → after: `L295-L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L295-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/174.js#L295-L297) · [Before (L712-L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/174.js#L712-L717)

```diff
- 
-     function NW(rr, Wr, or) {
-       let mr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, Sr.pageOperatingSystem)();
-       if ("webgpu" !== rr.backend) return !1;
-       const xr = aW(rr, Wr, "terrainFetch", "texture", "storage");
-       return null !== xr ? xr : null !== rr.adapter && ((0, zr.n)(rr.adapter, or) || (0, zr.j)(rr.adapter, mr))
+     async function ux() {
+       var xx;
+       return null !== (xx = await vx.h.getItem(px)) && void 0 !== xx ? xx : null
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L720-L723` → after: `L300-L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L300-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/174.js#L300-L303) · [Before (L720-L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/174.js#L720-L723)

```diff
-     function UW(rr, Wr) {
-       if ("webgpu" !== rr.backend) return !1;
-       const or = aW(rr, Wr, "skyOrder", "early", "last");
-       return null !== or ? or : null !== rr.adapter && (0, Vr.h)(rr.adapter.vendor, rr.adapter.architecture) === Jr
+     function ax() {
+       return Yx((async () => {
+         await vx.h.removeItem(px)
+       }))
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L727-L729` → after: `L307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/174.js#L307) · [Before (L727-L729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/174.js#L727-L729)

```diff
-       if ("webgpu" !== rr.backend) return !1;
-       const or = aW(rr, Wr, "uploadCopies", "off", "on");
-       return null !== or ? or : null !== rr.adapter && "powervr_rogue" === (0, Vr.h)(rr.adapter.vendor, rr.adapter.architecture)
+       return Yx((async () => null === await (0, cx.g)(!0) && Ax(xx, Ex)))
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L733-L735` → after: `L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/174.js#L311) · [Before (L733-L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/174.js#L733-L735)

```diff
-       if ("webgpu" !== rr.backend) return !1;
-       const mr = aW(rr, Wr, "sceneDepth", "off", "on");
-       return null !== mr ? mr : null !== rr.adapter && (0, zr.r)(rr.adapter, or)
+       return Yx((async () => JSON.stringify(await (0, cx.g)()) === JSON.stringify(xx) && (null === Ex ? (await bx(), !0) : Ax(Ex, Hx))))
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L737-L739` → after: `L313-L315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L313-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/174.js#L313-L315) · [Before (L737-L739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/174.js#L737-L739)

```diff
- 
-     function pW(rr, Wr) {
-       return "webgl" === rr.backend ? aW(rr, Wr, "instancedTerrain", "1", "0") : null
+     async function Ax(xx, Ex) {
+       const Hx = await vx.h.setItem(cx.e, xx);
+       return Hx && Ix(xx, Ex), Hx
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L741-L743` → after: `L317-L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L317-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/174.js#L317-L318) · [Before (L741-L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/174.js#L741-L743)

```diff
- 
-     function KW(rr, Wr) {
-       return "webgl" === rr.backend ? aW(rr, Wr, "lifeformFold", "1", "0") : null
+     async function bx() {
+       await vx.h.removeItem(cx.e), (0, ox.g)(null)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L746-L752` → after: `L321-L322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L321-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/174.js#L321-L322) · [Before (L746-L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/174.js#L746-L752)

```diff
-     function LW(rr, Wr) {
-       if ("webgl" === rr.backend) {
-         const or = !0 === aW(rr, Wr, "glFenceTrim", "on", "off"),
-           mr = !0 === aW(rr, Wr, "constantArrays", "on", "off");
-         return (or ? Or.g : 0) | (mr ? Or.d : 0)
-       }
-       return "webgpu" === rr.backend && !0 === aW(rr, Wr, "gpuWorkDoneTrim", "on", "off") ? Or.h : 0
+     function Qx() {
+       return Yx(bx)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L755-L761` → after: `L325-L329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L325-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/174.js#L325-L329) · [Before (L755-L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/174.js#L755-L761)

```diff
-     function lW(rr, Wr) {
-       let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, Sr.pageOperatingSystem)();
-       if ("webgl" !== rr.backend) return 0;
-       const mr = aW(rr, Wr, "vaoPool", "1", "0");
-       if (!(null !== mr && void 0 !== mr ? mr : "ios" === or)) return 0;
-       const xr = !0 === aW(rr, Wr, "vaoPoolSize", "256", "64");
-       return Or.l | (xr ? Or.j : 0)
+     function nx(xx) {
+       return Yx((async () => {
+         const Ex = await (0, cx.g)(!0);
+         return !(null === Ex || !xx(Ex)) && (await bx(), !0)
+       }))
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L765-L776` → after: `L333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/174.js#L333) · [Before (L765-L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/174.js#L765-L776)

```diff
-       return "webgpu" !== rr.backend || Wr && (null === rr.adapter || !(0, Ur.K)(rr.adapter))
-     }
- 
-     function FW(rr, Wr, or, mr) {
-       const xr = new URLSearchParams(Wr).get(or),
-         Vr = null !== xr && void 0 !== xr ? xr : null === rr ? null : (0, Rr.g)(or);
-       return null !== Vr && mr(Vr) ? (SW ||= null === xr && "webgpu" === (null === rr || void 0 === rr ? void 0 : rr.backend), Vr) : null
-     }
- 
-     function aW(rr, Wr, or, mr, xr) {
-       const Vr = FW(rr, Wr, or, (rr => rr === mr || rr === xr));
-       return null === Vr ? null : Vr === mr
+       return "active" === Dx(xx, Ex).kind
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L779-L780` → after: `L336-L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L336-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/174.js#L336-L366) · [Before (L779-L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/174.js#L779-L780)

```diff
-     function CW(rr) {
-       return null !== rr && "missing" in rr
+     function Dx(xx, Ex) {
+       var Hx;
+       if (null === xx) return {
+         kind: "none",
+         reason: "nothingStored"
+       };
+       if ((0, Bx.e)(xx)) return {
+         kind: "active"
+       };
+       if (Fx(xx)) return {
+         kind: "none",
+         reason: "otherApiVersion"
+       };
+       if (!1 === (null === (Hx = xx.validation) || void 0 === Hx ? void 0 : Hx.ok) && (xx.validation.failedInGame || !xx.validation.fromRecheck)) return {
+         kind: "none",
+         reason: "failedWhenLoaded"
+ ... (15 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L784` → after: `L370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/174.js#L370) · [Before (L784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/174.js#L784)

```diff
-       return 1 === rr.missing.length && rr.missing[0] === Gr
+       return !(0, rx.f)(xx.manifest.apiVersion)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L788-L804` → after: `L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/174.js#L374) · [Before (L788-L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/174.js#L788-L804)

```diff
-       let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : !kW(),
-         or = arguments.length > 2 ? arguments[2] : void 0;
-       return Wr ? function(rr) {
-         let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Zr.d,
-           or = arguments.length > 2 ? arguments[2] : void 0;
-         try {
-           const mr = "start_failed" === rr || "pipeline_failed" === rr,
-             xr = (0, cr.j)(rr, or),
-             Vr = Wr.turnOffWebGpuAfterDeviceLoss(mr ? "visible" : (0, Ur.m)((0, Br.i)()), mr, xr);
-           return SW && (0, Rr.o)("webgpuLoss"), Wr.isWebGpuOffAfterLoss() && "webgpu" === ZW(Nr.g.getItem(Xr.e)) && Nr.g.removeItem(Xr.e), (0, dr.q)("webgpuloss") && (0, gr.e)((Wr => {
-             var or;
-             Wr.noteWebGpuLoss("wasm", Vr ? rr : `${rr}, which storage didn't keep`, null !== (or = xr.message) && void 0 !== or ? or : null)
-           })), Vr
-         } catch {
-           return !1
-         }
- ... (1 more removed lines; see GitHub link above)
+       return hx ??= xx.Rk((0, Tx.shaderPackTextures)()), hx
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L809-L823` → after: `L378-L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L378-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/174.js#L378-L379) · [Before (L809-L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/174.js#L809-L823)

```diff
-       const or = FW("webgpu" === (null === Wr || void 0 === Wr ? void 0 : Wr.backend) ? Wr : null, rr, wW, (rr => /^\d{1,9}$/.test(rr)));
-       return null === or ? void 0 : Number(or)
-     }
- 
-     function kW() {
-       let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window.location.search;
-       try {
-         return "webgpu" === ZW(new URLSearchParams(rr).get(Xr.c))
-       } catch {
-         return !1
-       }
-     }
- 
-     function hW(rr) {
-       return !!cW(rr) || rr instanceof Error && !(rr instanceof WebAssembly.RuntimeError) && rr.message.startsWith(`${Fr.m.RenderSurfaceUnusable}:`)
+       var Hx;
+       return (null === (Hx = xx.validation) || void 0 === Hx ? void 0 : Hx.headerVersion) !== Xx(Ex)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L827-L831` → after: `L383-L386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L383-L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/174.js#L383-L386) · [Before (L827-L831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/174.js#L827-L831)

```diff
-       const {
-         name: Wr,
-         message: or
-       } = null !== rr && void 0 !== rr ? rr : {};
-       return "InvalidStateError" === Wr && "string" === typeof or && or.startsWith("GPUDevice.")
+       return Yx((async () => {
+         const Ex = await (0, cx.g)(!0);
+         (null !== xx || null !== Ex && null !== (0, Bx.f)(Ex)) && Ix(Ex, xx)
+       }))
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L834-L5089` → after: `L389-L392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L389-L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/174.js#L389-L392) · [Before (L834-L5089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/174.js#L834-L5089)

```diff
-     function bW(rr) {
-       const Wr = rr;
-       return "function" === typeof Wr.v_ && "function" === typeof Wr.q_ ? Wr : null
-     }
- 
-     function GW(rr) {
-       return "function" === typeof rr.pE ? rr : null
-     }
-     const tW = "openRenderer";
-     const eW = 5e3,
-       IW = 15e3;
-     async function vW(rr, Wr, or, mr, xr, Vr) {
-       const Zr = () => (0, Cr.k)(function(rr, Wr, or, mr, xr, Vr) {
-           const Zr = (0, Ar.i)(rr, Wr, (() => rr.pE(or, mr, xr, Vr.indirectHangs, Vr.storagePullBreaks, Vr.splitPassBreaks, Vr.earlySky, Vr.instancedTerrain, Vr.cellLight, Vr.framesAhead, Vr.webGpuRestores, Vr.bufferCopiesCrash, Vr.khrWarmLinks, Vr.heldFrames, Vr.lifeformFold, Vr … [truncated]
-             {
-               firstVertex: dr
- ... (4240 more removed lines; see GitHub link above)
+     function Vx() {
+       return Yx((async () => {
+         (0, ox.g)(null)
+       }))
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L5093-L5116` → after: `L396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/174.js#L396) · [Before (L5093-L5116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/174.js#L5093-L5116)

```diff
-       return "unreachable" === rr && Wr > 0
-     }
- 
-     function Zr(rr, Wr, or) {
-       const mr = function(rr) {
-         return rr instanceof WebAssembly.RuntimeError ? /unreachable/i.test(rr.message) ? "unreachable" : /out of bounds/i.test(rr.message) ? "out_of_bounds" : "runtime_error" : (rr instanceof RangeError || rr instanceof Error && "InternalError" === rr.name) && /call stack|recurs … [truncated]
-       }(rr);
-       if ("unreachable" !== mr) return {
-         kind: mr,
-         panic: null,
-         refusedBytes: 0
-       };
-       const xr = Wr(),
-         Vr = or();
-       return {
-         kind: mr,
- ... (8 more removed lines; see GitHub link above)
+       null !== xx && wx(xx, Ex) && !(0, fx.shaderPackPresetTestStopsForcing)(xx) ? (0, ox.g)(null !== (0, Bx.f)(xx) ? "builtIn" : "active") : (0, ox.g)(null)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/175.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/175.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff)

#### 1. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L4` → after: `L4-L612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L4-L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/175.js#L4-L612) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/175.js#L4)

```diff
-   8845: (rr, Wr, or) => {
+   9037: (xx, Ex, Hx) => {
+     Hx.r(Ex), Hx.d(Ex, {
+       loadPageShaderPackCompiler: () => ZE
+     });
+     var Kx = {};
+     Hx.r(Kx), Hx.d(Kx, {
+       pN: () => rx,
+       Zk: () => vx,
+       default: () => Lx,
+       hN: () => Bx,
+       lN: () => ox,
+       initSync: () => mx,
+       HE: () => fx,
+       Yk: () => cx,
+       yN: () => Tx,
+       JN: () => px,
+ ... (593 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L6` → after: `L614-L648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L614-L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/175.js#L614-L648) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/175.js#L6)

```diff
-       b: () => Ar,
+       b: () => Bx
+     });
+     var Kx = Hx(3148);
+     const rx = {
+       bloxd_wasm: () => "d5510041a48281a46df011292188a65a9b590e28e63f87de7b6b6f96e9565500",
+       bloxd_wasm_client: () => "fac9f9890e3419944485994f0821fb87d764c70334d2a936d92ab5afd0ef0210",
+       bloxd_wasm_workers: () => "9671855d883b8b50171732c7639f1cdb51bde92abbc67f920dd79f5f55f0fa4f",
+       bloxd_wasm_models: () => "459a0e622d21277cae11c2eeb0c78b2e6281842adb1f47966ba12b22bba472d9",
+       bloxd_wasm_webgpu: () => "361e8edd310721edeefebcdb6a42de88bd74c53745af66eb38a93e4874b16a9f",
+       bloxd_wasm_webgl: () => "11a6b556e93ae57e204068f47f28edc6fea5efc73bc013698d63610334aade11",
+       bloxd_wasm_webgl1: () => "5b1c71d2395485582ffa8ee9fbbd0194a5b97e09e1ff64623d0f404db1dc9916",
+       bloxd_wasm_replay: () => "83f9905c9f19e878599908fe5dc21545ec1bd26e22957df1f80a21e5d3c0a431",
+       bloxd_wasm_recorder: () => "d64e5a78f9b2c81b57ada475d3e7c9b7ebbafc9e7031265b7ec0504e1f37ebfe",
+       bloxd_wasm_anim: () => "cdc5cd89112831feb345af2ac1036772afda83fef0c2a512a84a7f466bd4942e",
+       bloxd_wasm_textures: () => "ca6b12ba1b3f1edeba9623081bad8bf127e934187b14c1df5092e84ff6d7ae60",
+       bloxd_wasm_shader_pack: () => "5d13031b094f4cbfdb801b28c69db37565d439a5787b23fb871668197095f040"
+ ... (19 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L8` → after: `L650-L651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L650-L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/175.js#L650-L651) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/175.js#L8)

```diff
-       f: () => Fr,
+       d: () => wx,
+       h: () => Ax,
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L11` → after: `L654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/175.js#L654) · [Before (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/175.js#L11)

```diff
-     var mr = or(8851);
+     var Kx = Hx(5298);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L28` → after: `L671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/175.js#L671) · [Before (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/175.js#L28)

```diff
-       Kr = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", mr.l, mr.k];
+       ux = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", Kx.l, Kx.j];
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L33` → after: `L676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/175.js#L676) · [Before (L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/175.js#L33)

```diff
-       if (Wr <= 0) throw new Error(`"${rr}" is not a shader pack hook function`);
+       if (Ex <= 0) throw new Error(`"${xx}" is not a shader pack hook function`);
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L40` → after: `L683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/175.js#L683) · [Before (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/175.js#L40)

```diff
-       if (void 0 === Wr) throw new Error(`${rr} is not a shader pack hook function id`);
+       if (void 0 === Ex) throw new Error(`${xx} is not a shader pack hook function id`);
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L45` → after: `L688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/175.js#L688) · [Before (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/175.js#L45)

```diff
-       const Wr = mr.c.length;
+       const Ex = Kx.e.length;
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L48-L53` → after: `L691-L696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L691-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/175.js#L691-L696) · [Before (L48-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/175.js#L48-L53)

```diff
-         program: mr.c[rr % Wr]
-       }
-     }
- 
-     function Fr(rr) {
-       return Number(rr.strict) * mr.c.length + mr.c.indexOf(rr.program)
+         program: Kx.e[xx % Ex]
+       }
+     }
+ 
+     function Ax(xx) {
+       return Number(xx.strict) * Kx.e.length + Kx.e.indexOf(xx.program)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L63-L64` → after: `L706-L707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L706-L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/175.js#L706-L707) · [Before (L63-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/175.js#L63-L64)

```diff
-       if (rr === mr.k) return Nr;
-       throw new Error(`"${rr}" is not what bloxdSky calls`)
+       if (xx === Kx.j) return jx;
+       throw new Error(`"${xx}" is not what bloxdSky calls`)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L77` → after: `L720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/175.js#L720) · [Before (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/175.js#L77)

```diff
-         Wr.variantFlags[rr] = (or.sceneDepth ? Zr : 0) | (or.movesVertices ? dr : 0) | (or.sunShadow ? Rr : 0) | (or.airShadow ? gr : 0) | (or.discards ? Xr : 0) | mr("localPosition", nr) | mr("enchantSpeed", Sr) | mr("enchantTier", Er) | Cr(or.sky) | (or.noise ? Ur : 0) | (or.st … [truncated]
+         Ex.variantFlags[xx] = (Hx.sceneDepth ? Bx : 0) | (Hx.movesVertices ? ox : 0) | (Hx.sunShadow ? fx : 0) | (Hx.airShadow ? cx : 0) | (Hx.discards ? Tx : 0) | Kx("localPosition", px) | Kx("enchantSpeed", hx) | Kx("enchantTier", Px) | Qx(Hx.sky) | (Hx.noise ? Yx : 0) | (Hx.st … [truncated]
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L109` → after: `L752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/175.js#L752) · [Before (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/175.js#L109)

```diff
-           sky: 0 !== (rr & Br) ? mr.l : 0 !== (rr & Nr) ? mr.k : null,
+           sky: 0 !== (xx & Zx) ? Kx.l : 0 !== (xx & jx) ? Kx.j : null,
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/176.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/176.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/176.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/176.js#L2)

```diff
- export const ids = [176];
+ export const ids = [176, 254];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/176.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/176.js#L4)

```diff
-   8866: (rr, Wr, or) => {
+   37249: (xx, Ex, Hx) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L6-L22` → after: `L6-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/176.js#L6-L10) · [Before (L6-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/176.js#L6-L22)

```diff
-       forgetOwnShaderPack: () => Kr,
-       forgetShaderPackActiveHint: () => hr,
-       isOtherApiVersion: () => fr,
-       isShaderPackActive: () => Cr,
-       loadOwnShaderPack: () => pr,
-       pageShaderPackValidationVersion: () => wr,
-       reconcileStoredShaderPackHint: () => kr,
-       removeShaderPack: () => ar,
-       replaceShaderPack: () => lr,
-       restoreOwnShaderPack: () => Dr,
-       saveShaderPack: () => Ur,
-       saveShaderPackIfNone: () => Lr,
-       shaderPackNeedsCheck: () => Or,
-       storedPackOutcome: () => Ar,
-       storedShaderPackFiles: () => Er,
-       switchShaderPack: () => zr,
- ... (1 more removed lines; see GitHub link above)
+       CAPPED_COUNTS_VISIT_CAP: () => vx,
+       reportCappedWasmFailure: () => fx,
+       reportUncappedWasmFailure: () => ox,
+       reportWasmCrash: () => rx,
+       reportWasmFailure: () => Bx
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L24-L31` → after: `L12-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L12-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/176.js#L12-L51) · [Before (L24-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/176.js#L24-L31)

```diff
-     var mr = or(5211),
-       xr = or(5205),
-       Vr = or(37),
-       Zr = or(1034),
-       dr = or(5227),
-       Rr = or(5223),
-       gr = or(5236);
-     const Xr = "shaderPackOwn";
+     var Kx = Hx(2225);
+ 
+     function rx(xx) {
+       (0, Kx.reportClientError)("wasm_load", xx.message, xx.code)
+     }
+     const vx = Kx.MAX_ERRORS_PER_VISIT - 4;
+ 
+     function Bx(xx, Ex, Hx, rx) {
+       (0, Kx.reportClientError)(xx, Ex, Hx, !1, Kx.MAX_ERRORS_PER_VISIT, {
+         context: rx
+       })
+     }
+ 
+     function ox(xx, Ex, Hx, rx) {
+       (0, Kx.reportClientError)(xx, Ex, Hx, !1, 1 / 0, {
+         context: rx
+ ... (24 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L34` → after: `L54-L378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L54-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/176.js#L54-L378) · [Before (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/176.js#L34)

```diff
-     function Sr(rr, Wr, or) {
+     function hx() {
+       return px ??= (async () => (0, cx.d)((() => (0, fx.E)(new URL(new URL(new Hx.U(Hx(39754)).href, globalThis.location?.href).href), (0, Tx.b)("bloxd_wasm_textures", "optional")))))().catch((xx => {
+         throw function(xx, Ex) {
+           return new Error(`${xx}: ${Ex instanceof Error?`${Ex.name}: ${Ex.message}`:String(Ex)}`, {
+             cause: Ex
+           })
+         }((0, fx.I)(xx), xx)
+       })), px
+     }
+     var Px = Hx(3139),
+       Zx = (Hx(37249), Hx(5680), Hx(5675));
+     Hx(2225), Hx(39739), Hx(39744);
+     Hx(971);
+ 
+     function jx() {
+       return "undefined" === typeof WebAssembly
+ ... (309 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L36-L55` → after: `L380-L454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L380-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/176.js#L380-L454) · [Before (L36-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/176.js#L36-L55)

```diff
-         manifest: rr.manifest,
-         files: (0, mr.r)(rr.files),
-         validation: Wr,
-         ...or && {
-           listing: or
-         }
-       }
-     }
- 
-     function Er(rr) {
-       return Object.keys(rr.files).map((Wr => ({
-         path: Wr,
-         source: rr.files[Wr]
-       })))
-     }
-     let Br = Promise.resolve();
- ... (4 more removed lines; see GitHub link above)
+         arrayBufferDetached: (0, Kx.Y)(null === (Ex = (0, Kx.Q)(Hx, "detached")) || void 0 === Ex ? void 0 : Ex.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
+       }
+     }
+     const fx = 500;
+ 
+     function cx(xx) {
+       let Ex = "[object Object]";
+       try {
+         Ex = String(xx)
+       } catch {}
+       if ("[object Object]" !== Ex) return Ex;
+       try {
+         var Hx, Kx;
+         return null !== (Hx = null === (Kx = JSON.stringify(xx)) || void 0 === Kx ? void 0 : Kx.slice(0, fx)) && void 0 !== Hx ? Hx : Ex
+       } catch {
+         return Ex
+ ... (59 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L59-L61` → after: `L458-L467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L458-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/176.js#L458-L467) · [Before (L59-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/176.js#L59-L61)

```diff
-       return Nr((async () => {
-         const or = await Qr(rr, Wr);
-         return or && void 0 === rr.preset && await Vr.f.removeItem(Xr), or
+       return (0, Kx.g)(((Hx, rx) => {
+         const vx = () => {
+           let xx;
+           try {
+             xx = Ex()
+           } catch (vx) {
+             return void rx(vx)
+           }(0, Kx.p)(xx, Hx, rx)
+         };
+         (0, Kx.p)(xx, vx, vx)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L66-L117` → after: `L528-L536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L528-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/176.js#L528-L536) · [Before (L66-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/176.js#L66-L117)

```diff
-       return Nr((async () => {
-         const or = await (0, Rr.f)(!0);
-         return !(null !== or && void 0 === or.preset && !await Vr.f.setItem(Xr, or)) && (null === rr ? (await Fr(), !0) : Qr(rr, Wr))
-       }))
-     }
- 
-     function Dr(rr) {
-       return Nr((async () => {
-         var Wr;
-         const or = null !== (Wr = await Vr.f.getItem(Xr)) && void 0 !== Wr ? Wr : null;
-         return null !== or && await Qr(or, rr) ? (await Vr.f.removeItem(Xr), or) : null
-       }))
-     }
-     async function pr() {
-       var rr;
-       return null !== (rr = await Vr.f.getItem(Xr)) && void 0 !== rr ? rr : null
- ... (36 more removed lines; see GitHub link above)
+       const Hx = Object.prototype.hasOwnProperty.call(rx, xx) ? rx[xx]() : void 0;
+       if (void 0 !== Hx) return {
+         sha256: Hx,
+         onMismatch: () => {
+           (0, vx.k)(xx, Ex)
+         },
+         onReloaded: () => {
+           (0, vx.k)(xx, "reload")
+         }
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L119-L169` → after: `L538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/176.js#L538) · [Before (L119-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/176.js#L119-L169)

```diff
-       if (fr(rr)) return {
-         kind: "none",
-         reason: "otherApiVersion"
-       };
-       if (!1 === (null === (or = rr.validation) || void 0 === or ? void 0 : or.ok) && (rr.validation.failedInGame || !rr.validation.fromRecheck)) return {
-         kind: "none",
-         reason: "failedWhenLoaded"
-       };
-       if (null === Wr) return {
-         kind: "none",
-         reason: "noCompiler"
-       };
-       const mr = Or(rr, Wr);
-       return !mr && rr.validation.ok ? {
-         kind: "active"
-       } : void 0 !== rr.preset ? {
- ... (35 more removed lines; see GitHub link above)
+       throw new Kx.i(`${xx} has no release digest, so this build refuses it`)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/177.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/177.js` (75 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703)

#### 1. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/177.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/177.js#L4)

```diff
-   11413: (rr, Wr, or) => {
+   42175: (xx, Ex, Hx) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/177.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/177.js#L6)

```diff
-       e: () => dr
+       c: () => ox,
+       g: () => fx
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L8-L11` → after: `L9-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L9-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/177.js#L9-L12) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/177.js#L8-L11)

```diff
-     var mr = or(20),
-       xr = or(1329),
-       Vr = or(8896),
-       Zr = or(1425);
+     var Kx = Hx(39748),
+       rx = Hx(42180),
+       vx = Hx(5467),
+       Bx = Hx(2891);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L13-L32` → after: `L14-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L14-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/177.js#L14-L19) · [Before (L13-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/177.js#L13-L32)

```diff
-     function dr(rr) {
-       let {
-         note: Wr
-       } = rr;
-       const {
-         t: or
-       } = (0, xr.v)(), {
-         clientEscMenuOptions: dr
-       } = (0, mr.s)(["clientEscMenuOptions"]);
-       return (0, Zr.jsx)(Vr.b, {
-         label: or("touchSettings:actionButtons"),
-         checked: dr.touchActionButtons,
-         onClick: rr => {
-           mr.d.setClientEscMenuOptions({
-             touchActionButtons: rr
-           })
- ... (4 more removed lines; see GitHub link above)
+     function ox() {
+       (0, Bx.g)() && (0, Kx.m)()
+     }
+ 
+     function fx() {
+       (0, vx.h)() && (0, rx.o)()
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L35` → after: `L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/177.js#L22) · [Before (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/177.js#L35)

```diff
-   11404: (rr, Wr, or) => {
+   42198: (xx, Ex, Hx) => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L38` → after: `L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/177.js#L25) · [Before (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/177.js#L38)

```diff
-       e: () => uo
+       f: () => Tx
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L40-L73` → after: `L27-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L27-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/177.js#L27-L70) · [Before (L40-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/177.js#L40-L73)

```diff
-     var mr = or(1329),
-       xr = or(68),
-       Vr = or(2298),
-       Zr = or(2304),
-       dr = or(1247),
-       Rr = or.n(dr),
-       gr = or(1733),
-       Xr = or(20),
-       nr = or(103),
-       Sr = or(742),
-       Er = or(8896),
-       Br = or(3951),
-       Nr = or(906),
-       Ur = or(2309),
-       zr = or(2316),
-       Dr = or(11410),
- ... (18 more removed lines; see GitHub link above)
+     var Kx = Hx(42206),
+       rx = Hx(42154),
+       vx = Hx(6315),
+       Bx = Hx(971),
+       ox = Hx(39996),
+       fx = Hx(42175);
+     async function cx(xx, Ex) {
+       return await Promise.all([(0, vx.i)(void 0, !0), (0, Bx.k)()]), (0, fx.c)(), (0, fx.g)(), (0, Kx.p)(xx, rx.e, {
+         ...Ex,
+         memoryMaximumBytes: (0, ox.o)()
+       })
+     }
+     async function Tx() {
+       return await (0, vx.i)(void 0, !0), (0, Kx.u)((0, ox.o)())
+     }
+   },
+ ... (28 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L76-L82` → after: `L73-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L73-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/177.js#L73-L75) · [Before (L76-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/177.js#L76-L82)

```diff
-       let {
-         className: Wr,
-         keepPlace: or
-       } = rr;
-       return or ? (0, Lr.jsx)("div", {
-         className: Rr()(Wr, "Placeholder")
-       }) : null
+       const Ex = Ex => xx.filter((xx => px.get(xx)?.state === Ex)).length,
+         Hx = Ex("compiled");
+       return Hx > 0 && Hx === xx.length ? "compiled" : Hx + Ex("compiling") > 0 ? "compiling" : "none"
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L85-L115` → after: `L78-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L78-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/177.js#L78-L79) · [Before (L85-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/177.js#L85-L115)

```diff
-     function br(rr) {
-       let {
-         id: Wr,
-         elements: or,
-         actionButtons: xr,
-         keyNames: Vr,
-         className: Zr,
-         keepPlace: dr,
-         onHidden: Rr
-       } = rr;
-       const {
-         t: Xr
-       } = (0, mr.v)();
-       if (!hr.h[Wr].hide) return (0, Lr.jsx)(cr, {
-         className: Zr,
-         keepPlace: dr
- ... (15 more removed lines; see GitHub link above)
+     function jx() {
+       return Px ?? Zx([...px.keys()])
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L118-L152` → after: `L82-L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L82-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/177.js#L82-L87) · [Before (L118-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/177.js#L118-L152)

```diff
-     function Gr(rr) {
-       let {
-         id: Wr,
-         elements: or,
-         actionButtons: xr,
-         keyNames: Vr,
-         className: Zr,
-         keepPlace: dr,
-         onlyWhenMoved: Rr,
-         locked: Xr,
-         onReset: nr
-       } = rr;
-       const {
-         t: Sr
-       } = (0, mr.v)(), Er = (0, ar.G)(or[Wr]);
-       return Rr && Er ? (0, Lr.jsx)(cr, {
- ... (19 more removed lines; see GitHub link above)
+     function Yx(xx, Ex, Hx) {
+       if (null === cx) cx = Rx(xx, Ex, Hx?.memoryMaximumBytes);
+       else if (function(xx, Ex, Hx) {
+           Ex !== xx.build ? console.warn(`Bloxd wasm: ${Ex.name} was asked for after ${xx.build.name} started loading, which this thread keeps`) : Hx.name !== xx.workers.name && console.warn(`Bloxd wasm: ${Hx.name} was asked for workers after ${xx.workers.name}, which this thread … [truncated]
+         }(cx, xx, Ex), cx.recycled && null !== cx.Ap.compiled) return cx = Gx(cx.build, cx.workers, cx.Ap.compiled, Hx?.memoryMaximumBytes ?? cx.memoryMaximumBytes), cx.loaded;
+       return Hx?.reloadFailedDownload && !Tx && (0, Kx.gb)() && (Tx = !0, cx = Rx(cx.build, cx.workers, cx.memoryMaximumBytes)), cx.loaded
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L155-L189` → after: `L90-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L90-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/177.js#L90-L91) · [Before (L155-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/177.js#L155-L189)

```diff
-     function tr(rr) {
-       let {
-         id: Wr,
-         actionButtons: or,
-         keyNames: xr,
-         className: Vr,
-         keepPlace: Zr,
-         locked: dr,
-         lockable: Rr,
-         onLocked: Xr
-       } = rr;
-       const {
-         t: nr
-       } = (0, mr.v)();
-       return Rr || dr ? (0, Lr.jsx)(gr.cb, {
-         className: Vr,
- ... (19 more removed lines; see GitHub link above)
+     function Sx() {
+       return null !== cx && !cx.recycled && null !== cx.Ap.compiled && "ready" === (0, Kx.A)() && (0, Kx.m)() === cx.build && "function" === typeof cx.build.bindings.gh
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L192-L218` → after: `L94-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L94-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/177.js#L94-L101) · [Before (L192-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/177.js#L192-L218)

```diff
-     function er(rr) {
-       let {
-         className: Wr,
-         open: or,
-         name: xr,
-         onToggle: Vr
-       } = rr;
-       const {
-         t: Zr
-       } = (0, mr.v)();
-       return (0, Lr.jsx)(gr.cb, {
-         className: Wr,
-         ariaLabel: Zr(or ? "hudLayout:hideChildren" : "hudLayout:showChildren", {
-           name: xr
-         }),
-         pressed: or,
- ... (11 more removed lines; see GitHub link above)
+     function dx() {
+       return !(null === cx || !Sx()) && (cx.build.bindings.gh(), (0, Kx.hb)(), hx.clear(), cx = {
+         ...cx,
+         loaded: (0, rx.g)((xx => {
+           xx(!1)
+         })),
+         recycled: !0
+       }, !0)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L221-L225` → after: `L104-L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L104-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/177.js#L104-L121) · [Before (L221-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/177.js#L221-L225)

```diff
-     function Ir(rr, Wr) {
-       var or;
-       rr.contains(document.activeElement) && Wr.focus({
-         preventScroll: !0
-       }), null === (or = (0, Or.f)()) || void 0 === or || or.handOverPadFocus(rr, Wr)
+     function Gx(xx, Ex, Hx, rx) {
+       const vx = (0, Kx.K)((() => ((0, ox.o)(), hx.clear(), hx.set(xx.name, {
+         path: "Ap",
+         ms: 0
+       }), hx.set(Ex.name, {
+         path: "Ap",
+         ms: 0
+       }), Promise.resolve(Hx))), xx, rx);
+       return {
+         build: xx,
+         workers: Ex,
+         memoryMaximumBytes: rx,
+         loaded: vx,
+         Ap: {
+           compiled: Hx
+         },
+ ... (2 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L229-L231` → after: `L125-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L125-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/177.js#L125-L136) · [Before (L229-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/177.js#L229-L231)

```diff
-       const Wr = rr.closest("[data-hud-row]"),
-         or = null === Wr || void 0 === Wr ? void 0 : Wr.querySelector(".HudElementRowName");
-       return !(!Wr || !or) && (Ir(Wr, or), !0)
+       if (null === cx) return (0, rx.g)((xx => {
+         xx(!1)
+       }));
+       if (!cx.recycled && (0, Kx.db)()) {
+         const {
+           build: Ex,
+           workers: Hx,
+           Ap: Kx
+         } = cx, rx = xx ?? cx.memoryMaximumBytes;
+         cx = null === Kx.compiled ? Rx(Ex, Hx, rx) : Gx(Ex, Hx, Kx.compiled, rx)
+       }
+       return cx.loaded
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L236` → after: `L140-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L140-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/177.js#L140-L170) · [Before (L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/177.js#L236)

```diff
-       return "joystick" === rr && !Wr
+       if (null !== cx) return (0, rx.e)([]);
+       const Hx = xx.filter((xx => !px.has(xx.name))).map((xx => {
+         const Hx = new AbortController,
+           Kx = () => {
+             ox.downloaded = !1, null !== cx && Hx.abort()
+           },
+           ox = {
+             compiled: (0, vx.d)((() => (0, fx.e)(xx, (0, Bx.b)(xx.name, "ahead"), {
+               priority: Ex,
+               SK: Hx.signal,
+               onDownloaded: () => {
+                 ox.downloaded = !0
+               },
+               onRefetch: Kx,
+               retries: {
+                 onRetry: Kx
+ ... (15 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L239-L263` → after: `L173-L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L173-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/177.js#L173-L201) · [Before (L239-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/177.js#L239-L263)

```diff
-     function qr() {
-       const {
-         t: rr
-       } = (0, mr.v)();
-       return (0, Lr.jsx)(gr.cb, {
-         className: "HudFixJoystickButton",
-         analyticsClick: {
-           id: "hud_layout.fix_joystick"
-         },
-         onClick: rr => {
-           const Wr = rr.currentTarget;
-           if (!vr(Wr)) {
-             const rr = function(rr) {
-               var Wr, or;
-               const mr = [rr.previousElementSibling, rr.nextElementSibling].find((rr => rr instanceof HTMLElement && rr.matches(Mr)));
-               return null !== (Wr = null !== mr && void 0 !== mr ? mr : null === (or = rr.closest(".HudLayoutSidePanel, .HudFullScreenToolbar")) || void 0 === or ? void 0 : or.querySelector(`:is(${Mr}):not(.HudFixJoystickButton)`)) && void 0 !== Wr ? Wr : null
- ... (9 more removed lines; see GitHub link above)
+     function Rx(xx, Ex, Hx) {
+       Px ??= Zx(Ex.name === xx.name ? [xx.name] : [xx.name, Ex.name]);
+       const vx = {
+           compiled: null
+         },
+         Bx = (0, Kx.K)((async () => {
+           (0, ox.o)(), hx.clear();
+           const Hx = Ax(xx),
+             Kx = Ex.name === xx.name ? Hx : Ax(Ex);
+           for (const {
+               cancel: xx
+             }
+             of px.values()) xx.abort();
+           px.clear(), await (0, rx.e)([Hx, Kx]);
+           const Bx = await Hx,
+             fx = await Kx;
+ ... (13 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L281-L314` → after: `L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/177.js#L205) · [Before (L281-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/177.js#L281-L314)

```diff
-       let {
-         id: Wr,
-         slot: or,
-         icon: mr,
-         label: Vr,
-         hidden: Zr,
-         className: dr,
-         face: gr
-       } = rr;
-       const Xr = (0, xr.useRef)(null);
-       return (0, xr.useLayoutEffect)((() => {
-         gr && Xr.current && (0, WW.q)(Xr.current, gr)
-       }), [gr]), (0, Lr.jsxs)("div", {
-         className: Rr()("TouchKeyHit", `TouchSlot${or}`, dr, {
-           HudPreviewGhost: Zr.has(Wr)
-         }),
- ... (18 more removed lines; see GitHub link above)
+       return hx.get(xx)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L318-L330` → after: `L209-L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L209-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/177.js#L209-L242) · [Before (L318-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/177.js#L318-L330)

```diff
-       let {
-         item: Wr,
-         selected: or
-       } = rr;
-       const mr = (0, xr.useRef)(null);
-       return (0, xr.useLayoutEffect)((() => {
-         mr.current && (0, WW.q)(mr.current, Wr)
-       }), [Wr]), (0, Lr.jsx)("div", {
-         ref: mr,
-         className: Rr()("InvenItem", {
-           Selected: or
-         })
-       })
+       let Ex = performance.now();
+       const Hx = px.get(xx.name);
+       px.delete(xx.name);
+       const Kx = !0 === Hx?.downloaded ? Hx : void 0;
+       return void 0 !== Hx && void 0 === Kx && Hx.cancel.abort(), (0, rx.g)(((Hx, Bx) => {
+         const ox = (Kx, rx) => {
+             hx.set(xx.name, {
+               path: rx,
+               ms: performance.now() - Ex
+             }), Hx(Kx)
+           },
+           fx = () => {
+             (0, rx.p)(Qx(xx, "load", {}, (() => {
+               (0, vx.k)() && (Ex = performance.now())
+             })), (xx => {
+               let {
+ ... (18 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L333-L343` → after: `L263-L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L263-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/177.js#L263-L286) · [Before (L333-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/177.js#L333-L343)

```diff
-         emotes: "face-smile",
-         perspective: "video",
-         scoreboard: "list",
-         tasks: "bars",
-         cosmetics: "shirt",
-         invite: "user-plus",
-         settings: "gear"
-       },
-       ZW = rr => void 0 === rr ? {} : {
-         style: {
-           "--parked": rr
+       name: "bloxd_wasm_models",
+       url: function() {
+         return new Hx.U(Hx(42170))
+       }
+     }
+   },
+   39748: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       d: () => fx,
+       g: () => cx,
+       k: () => Tx,
+       m: () => vx
+     });
+     var Kx = Hx(3152);
+     let rx = null;
+ 
+ ... (8 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L345` → after: `L288-L289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L288-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/177.js#L288-L289) · [Before (L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/177.js#L345)

```diff
-       };
+       }
+     }
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L348-L371` → after: `L292-L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L292-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/177.js#L292-L297) · [Before (L348-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/177.js#L348-L371)

```diff
-       let {
-         id: Wr,
-         hidden: or,
-         parked: mr,
-         unslotted: xr = !1
-       } = rr;
-       return (0, Lr.jsx)("div", {
-         className: Rr()("TopRightIcon", Pr.l[Wr], {
-           HudPreviewGhost: or.has(Wr),
-           [ir.e]: void 0 !== mr,
-           [ir.i]: xr
-         }),
-         ...ZW(mr),
-         children: (0, Lr.jsx)("div", {
-           className: "UiItemIcon SmallTextBold",
-           ...oW(Wr),
- ... (8 more removed lines; see GitHub link above)
+       return (0, Kx.g)((Ex => {
+         const Hx = () => {
+           Ex()
+         };
+         (0, Kx.p)(xx, Hx, Hx)
+       }))
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L374-L428` → after: `L300-L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L300-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/177.js#L300-L311) · [Before (L374-L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/177.js#L374-L428)

```diff
-     function RW(rr) {
-       let {
-         portraitPhone: Wr,
-         icons: or,
-         pinnedIcons: mr,
-         hidden: Vr,
-         moved: Zr,
-         trayState: dr
-       } = rr;
-       const gr = Wr ? (0, ir.H)(or) : [],
-         Xr = or.filter((rr => "settings" === rr)),
-         nr = or.filter((rr => "settings" !== rr && !gr.includes(rr))).reverse(),
-         Sr = gr.length > 0 && "gone" === dr,
-         Er = [...Xr, ...Sr ? ["tray"] : [], ...nr].filter((rr => "tray" === rr || Vr.has(rr) && !Zr.has(rr))),
-         Br = rr => {
-           const Wr = Er.indexOf(rr);
- ... (39 more removed lines; see GitHub link above)
+     function ox(xx, Ex) {
+       return (0, Kx.g)(((Hx, rx) => {
+         const vx = () => {
+           let xx;
+           try {
+             xx = Ex()
+           } catch (vx) {
+             return void rx(vx)
+           }(0, Kx.p)(xx, Hx, rx)
+         };
+         (0, Kx.p)(xx, vx, vx)
+       }))
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L432-L446` → after: `L315-L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L315-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/177.js#L315-L317) · [Before (L432-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/177.js#L432-L446)

```diff
-       let {
-         icon: Wr
-       } = rr;
-       return (0, Lr.jsx)("div", {
-         className: "TopRightIcon",
-         children: (0, Lr.jsx)("div", {
-           className: "UiItemIcon SmallTextBold",
-           children: (0, Lr.jsx)("div", {
-             className: "ScaleOnHover",
-             children: (0, Lr.jsx)(kr.e, {
-               name: Wr
-             })
-           })
-         })
-       })
+       if (null === rx) return xx();
+       const Ex = ox(rx.core, xx);
+       return rx.core = Bx(Ex), Ex
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L449-L495` → after: `L320-L342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L320-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/177.js#L320-L342) · [Before (L449-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/177.js#L449-L495)

```diff
-     function XW() {
-       return (0, Lr.jsx)("div", {
-         className: "SocialBarContainer",
-         children: (0, Lr.jsx)("div", {
-           className: "SocialBarOuter",
-           children: (0, Lr.jsx)("div", {
-             className: "SocialBar",
-             children: (0, Lr.jsx)("div", {
-               className: "CondensedSocialBarInner",
-               children: (0, Lr.jsx)("div", {
-                 className: "CondensedSectionsContainer",
-                 children: (0, Lr.jsxs)("div", {
-                   className: "CondensedSections",
-                   children: [(0, Lr.jsxs)("div", {
-                     className: "CondensedSection CondensedSectionFriendRequests",
-                     children: [(0, Lr.jsx)("div", {
- ... (31 more removed lines; see GitHub link above)
+     function cx(xx) {
+       if (null === rx) return xx();
+       const Ex = rx.optional,
+         Hx = ox((0, Kx.g)((xx => {
+           const Hx = () => {
+               xx()
+             },
+             vx = () => {
+               (0, Kx.p)((0, Kx.g)((xx => {
+                 const Ex = () => {
+                   const Hx = rx?.core;
+                   if (void 0 === Hx) return void xx();
+                   const vx = () => {
+                     rx?.core === Hx ? xx() : Ex()
+                   };
+                   (0, Kx.p)(Hx, vx, vx)
+ ... (7 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L514-L560` → after: `L345-L346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L345-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/177.js#L345-L346) · [Before (L514-L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/177.js#L514-L560)

```diff
-     function SW(rr) {
-       let {
-         ghost: Wr
-       } = rr;
-       const {
-         t: or
-       } = (0, mr.v)();
-       return (0, Lr.jsx)("div", {
-         className: Rr()("EffectInfosWrapper", {
-           HudPreviewGhost: Wr
-         }),
-         ...oW("effects"),
-         children: nW.map((rr => {
-           let {
-             icon: Wr,
-             labelKey: mr,
- ... (31 more removed lines; see GitHub link above)
+     function Tx() {
+       return null !== rx
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L563-L573` → after: `L355-L378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L355-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/177.js#L355-L378) · [Before (L563-L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/177.js#L563-L573)

```diff
-         J: "JumpKey",
-         C: "CrouchKey"
-       },
-       BW = {
-         P: {
-           icon: "crosshairs",
-           labelKey: "touchKeys:scope"
-         },
-         X: {
-           icon: "feather-pointed",
-           labelKey: "touchKeys:fly"
+       bloxd_wasm: () => "d5510041a48281a46df011292188a65a9b590e28e63f87de7b6b6f96e9565500",
+       bloxd_wasm_client: () => "fac9f9890e3419944485994f0821fb87d764c70334d2a936d92ab5afd0ef0210",
+       bloxd_wasm_workers: () => "9671855d883b8b50171732c7639f1cdb51bde92abbc67f920dd79f5f55f0fa4f",
+       bloxd_wasm_models: () => "459a0e622d21277cae11c2eeb0c78b2e6281842adb1f47966ba12b22bba472d9",
+       bloxd_wasm_webgpu: () => "361e8edd310721edeefebcdb6a42de88bd74c53745af66eb38a93e4874b16a9f",
+       bloxd_wasm_webgl: () => "11a6b556e93ae57e204068f47f28edc6fea5efc73bc013698d63610334aade11",
+       bloxd_wasm_webgl1: () => "5b1c71d2395485582ffa8ee9fbbd0194a5b97e09e1ff64623d0f404db1dc9916",
+       bloxd_wasm_replay: () => "83f9905c9f19e878599908fe5dc21545ec1bd26e22957df1f80a21e5d3c0a431",
+       bloxd_wasm_recorder: () => "d64e5a78f9b2c81b57ada475d3e7c9b7ebbafc9e7031265b7ec0504e1f37ebfe",
+       bloxd_wasm_anim: () => "cdc5cd89112831feb345af2ac1036772afda83fef0c2a512a84a7f466bd4942e",
+       bloxd_wasm_textures: () => "ca6b12ba1b3f1edeba9623081bad8bf127e934187b14c1df5092e84ff6d7ae60",
+       bloxd_wasm_shader_pack: () => "5d13031b094f4cbfdb801b28c69db37565d439a5787b23fb871668197095f040"
+     };
+     var vx = Hx(6999);
+ 
+     function Bx(xx, Ex) {
+ ... (8 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L586-L931` → after: `L398-L401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L398-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/177.js#L398-L401) · [Before (L586-L931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/177.js#L586-L931)

```diff
-       let {
-         presence: Wr,
-         portraitPhone: or,
-         hidden: xr,
-         actionButtons: Vr,
-         joystickFixed: Zr,
-         keysAbove: dr,
-         auraBar: gr,
-         trayState: Xr,
-         moved: Sr
-       } = rr;
-       const {
-         t: Er
-       } = (0, mr.v)(), {
-         faces: Br,
-         items: Nr
- ... (330 more removed lines; see GitHub link above)
+       const Ex = xx.url();
+       Bx.set(Ex.href, {
+         url: Ex,
+         replace: !0 === Bx.get(Ex.href)?.replace
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L944-L1028` → after: `L406-L409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L406-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/177.js#L406-L409) · [Before (L944-L1028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/177.js#L944-L1028)

```diff
-       var Wr;
-       let {
-         selected: or,
-         layout: xr,
-         actionButtons: Vr,
-         keyNames: Zr,
-         overlaps: dr,
-         scaleCaps: Xr,
-         joystickFixed: nr,
-         onScale: Sr,
-         onHidden: Er,
-         onReset: Br,
-         locked: Nr,
-         lockable: Ur,
-         onLocked: zr,
-         extra: Dr
- ... (69 more removed lines; see GitHub link above)
+       const Ex = xx.url();
+       (0, vx.k)(Ex), Bx.set(Ex.href, {
+         url: Ex,
+         replace: !0
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L1046-L1100` → after: `L413-L422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L413-L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/177.js#L413-L422) · [Before (L1046-L1100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/177.js#L1046-L1100)

```diff
-     function OW(rr, Wr, or, mr) {
-       const xr = new Map,
-         Vr = new Set,
-         Zr = new URL(rr.baseURI).origin,
-         dr = Wr => {
-           var or;
-           if ("LINK" !== Wr.nodeName) return !0;
-           const mr = null === (or = Wr.getAttribute("href")) || void 0 === or ? void 0 : or.trim();
-           if (!mr) return !1;
-           try {
-             return new URL(mr, rr.baseURI).origin === Zr
-           } catch {
-             return !1
-           }
-         };
-       let Rr = null;
- ... (39 more removed lines; see GitHub link above)
+     function Tx() {
+       let xx = 0;
+       for (const {
+           url: Ex,
+           replace: Hx
+         }
+         of Bx.values())(0, vx.i)(Ex, Hx) && xx++;
+       return {
+         due: Bx.size - xx,
+         filledBefore: xx
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L1104-L1130` → after: `L426-L452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L426-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/177.js#L426-L452) · [Before (L1104-L1130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/177.js#L1104-L1130)

```diff
-     function kW(rr, Wr, or) {
-       let {
-         keysAbove: mr
-       } = or;
-       const xr = [...rr.documentElement.classList].filter((rr => !CW.has(rr) && !fW.has(rr))),
-         Vr = [...Wr.documentElement.classList].filter((rr => fW.has(rr))),
-         Zr = [FW, aW.hotbar, aW.hasShop, aW.hasBag, ...Object.values(QW.d)];
-       mr && Zr.push(aW.keysAbove), Wr.documentElement.className = [...xr, ...Zr, ...Vr].join(" ")
-     }
-     const hW = ["--notchTop", "--notchRight", "--notchBottom", "--notchLeft"];
- 
-     function cW(rr, Wr, or, mr, xr) {
-       const Vr = (0, ar.B)(or, mr, "joystick"),
-         Zr = (0, Pr.D)((0, Pr.R)(or, mr, xr), mr),
-         dr = Zr.classes.filter((rr => !AW.has(rr))),
-         Rr = Wr.documentElement,
- ... (11 more removed lines; see GitHub link above)
+     function px() {
+       return ox ??= async function() {
+         const xx = {
+           downloaded: 0,
+           failed: 0
+         };
+         for (const [Hx, {
+             url: ox,
+             replace: fx
+           }] of [...Bx])
+           if ((0, vx.i)(ox, fx)) Bx.delete(Hx);
+           else {
+             try {
+               await (0, rx.F)(ox, {
+                 priority: "low",
+                 cache: fx ? "reload" : "default",
+ ... (11 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L1133-L1134` → after: `L467-L468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L467-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/177.js#L467-L468) · [Before (L1133-L1134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/177.js#L1133-L1134)

```diff
-     function bW() {
-       return (0, Pr.N)(Xr.d.get("notchSize"), window.innerWidth, window.innerHeight)
+     function Bx(xx) {
+       return xx.pathname.slice(xx.pathname.lastIndexOf("/") + 1)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L1138` → after: `L472-L478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L472-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/177.js#L472-L478) · [Before (L1138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/177.js#L1138)

```diff
-       return (0, Pr.u)(bW(), (0, Pr.S)(rr))
+       try {
+         if ("undefined" === typeof localStorage) return null;
+         const Ex = JSON.parse(localStorage.getItem(xx) ?? "[]");
+         return Array.isArray(Ex) ? Ex.filter((xx => "string" === typeof xx)) : []
+       } catch (Ex) {
+         return console.warn(`Bloxd wasm: the record ${xx} could not be read: taking it as empty`, Ex), null
+       }
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L1146-L1150` → after: `L483-L485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L483-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/177.js#L483-L485) · [Before (L1146-L1150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/177.js#L1146-L1150)

```diff
-         return or((rr => {
-           mr.setProperty(xr, String(rr))
-         }))
-       } finally {
-         "" === Vr ? mr.removeProperty(xr) : mr.setProperty(xr, Vr)
+         localStorage.setItem(xx, JSON.stringify(Ex.slice(-vx)))
+       } catch (Kx) {
+         console.warn(`Bloxd wasm: ${Hx}`, Kx)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L1155-L1162` → after: `L490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/177.js#L490) · [Before (L1155-L1162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/177.js#L1155-L1162)

```diff
-       const [or, mr] = tW(rr, "hotbar", (Wr => {
-         const or = or => {
-           var mr, xr;
-           return Wr((0, Pr.y)(or, (0, Pr.V)())), null !== (mr = null === (xr = rr.querySelector(".HotBarGameItemsContainer")) || void 0 === xr ? void 0 : xr.getBoundingClientRect().width) && void 0 !== mr ? mr : 0
-         };
-         return [or(1), or(ar.g)]
-       }));
-       return or <= 0 ? ar.g : Math.min(ar.g, Math.max(1, Math.floor(mr / or / Wr + 1e-6) * Wr))
+       return xx.filter((xx => xx !== Ex))
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L1169-L1232` → after: `L493-L495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L493-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/177.js#L493-L495) · [Before (L1169-L1232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/177.js#L1169-L1232)

```diff
-     function qW(rr, Wr, or, mr, xr) {
-       let {
-         canKeep: Vr = () => !0,
-         passes: Zr = IW,
-         before: dr
-       } = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : {};
-       const Rr = Wr.hudLayouts[or].hudLocked.filter(Vr);
-       if (0 === Rr.length) return Wr;
-       const gr = [...hr.d].filter((mr => !Rr.includes(mr) && (0, ar.B)(rr, or, mr).join() === (0, ar.B)(Wr, or, mr).join())),
-         Xr = rr => {
-           const Wr = (0, sr.I)(gr.flatMap((Wr => rr[Wr] ? [rr[Wr]] : [])));
-           return {
-             ...rr,
-             cluster: null !== Wr && void 0 !== Wr ? Wr : void 0
-           }
-         };
- ... (48 more removed lines; see GitHub link above)
+     function Tx(xx, Ex, Hx) {
+       const Kx = ox(xx);
+       null !== Kx && fx(xx, [...cx(Kx, Ex), Ex], Hx)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L1235-L1241` → after: `L498-L501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L498-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/177.js#L498-L501) · [Before (L1235-L1241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/177.js#L1235-L1241)

```diff
-     function HW(rr, Wr, or, mr) {
-       let [xr, Vr, Zr] = rr;
-       const dr = {};
-       MW(or) > 0 && Math.abs(MW(Wr) - MW(or)) > vW && (dr.scale = Math.max(ar.k, Math.min(ar.g, Zr * MW(Wr) / MW(or))));
-       const Rr = (0, sr.c)(Wr).x - (0, sr.c)(or).x,
-         gr = (0, sr.c)(Wr).y - (0, sr.c)(or).y;
-       return (Math.abs(Rr) > vW || Math.abs(gr) > vW) && (dr.dx = xr + Rr / mr.width, dr.dy = Vr + gr / mr.height), void 0 === dr.scale && void 0 === dr.dx ? null : dr
+     function px(xx) {
+       return function(xx, Ex) {
+         return ox(xx)?.includes(Bx(Ex)) ?? !1
+       }(Kx, xx)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L1245-L1246` → after: `L504-L505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L504-L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/177.js#L504-L505) · [Before (L1245-L1246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/177.js#L1245-L1246)

```diff
-     function TW() {
-       return uW > 0
+     function hx(xx) {
+       Tx(Kx, Bx(xx), `${Bx(xx)} could not be recorded as downloaded: a later join asks the HTTP cache nothing for it`)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L1256-L1457` → after: `L509-L511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L509-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/177.js#L509-L511) · [Before (L1256-L1457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/177.js#L1256-L1457)

```diff
-       let {
-         preview: Wr,
-         stageRef: or,
-         ringRef: mr,
-         centreLineRef: Vr,
-         snapCentre: Zr,
-         ready: dr,
-         measure: Rr,
-         k: gr,
-         viewport: Xr,
-         boxes: nr,
-         pieces: Sr,
-         selected: Er,
-         insets: Br,
-         layout: Nr,
-         canMove: Ur,
- ... (186 more removed lines; see GitHub link above)
+       const Ex = ox(Kx),
+         Hx = Bx(xx);
+       !0 === Ex?.includes(Hx) && fx(Kx, cx(Ex, Hx), `${Hx} could not be dropped from the record of downloads: a later join asks the HTTP cache for it`)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L1465` → after: `L515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/177.js#L515) · [Before (L1465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/177.js#L1465)

```diff
-       return Object.keys(rr).filter((rr => rr !== Wr)).map((Wr => rr[Wr]))
+       return Ex ? `${Bx(xx)}#replace` : Bx(xx)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L1468-L1475` → after: `L518-L519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L518-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/177.js#L518-L519) · [Before (L1468-L1475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/177.js#L1468-L1475)

```diff
-     function mo(rr) {
-       return rr.map((rr => {
-         let {
-           id: Wr,
-           box: or
-         } = rr;
-         return `${Wr}:${or.left},${or.top},${or.right},${or.bottom}`
-       })).join(";")
+     function jx(xx, Ex) {
+       return ox(rx)?.includes(Zx(xx, Ex)) ?? !1
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L1478-L1488` → after: `L522-L568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L522-L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/177.js#L522-L568) · [Before (L1478-L1488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/177.js#L1478-L1488)

```diff
-     function xo(rr) {
-       const Wr = [],
-         or = Wr => (0, ar.K)(Wr) && !rr.documentElement.classList.contains((0, Pr.H)(Wr));
-       for (const dr of rr.querySelectorAll(`[${hr.f}]`)) {
-         if (dr.matches(".TouchInventoryKey.Hidden")) continue;
-         const rr = or(dr.getAttribute(hr.f)) ? dr.querySelector(".ScaleOnHover") : null,
-           mr = (null !== rr && void 0 !== rr ? rr : dr).getBoundingClientRect();
-         (mr.width > 0 || mr.height > 0) && Wr.push({
-           id: dr.getAttribute(hr.f),
-           box: (0, sr.g)(mr)
-         })
+     function Yx(xx, Ex) {
+       Tx(rx, Zx(xx, Ex), `${Bx(xx)} could not be recorded as downloaded for the HTTP cache: a later session may download it again`), hx(xx)
+     }
+   },
+   42180: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       i: () => lx,
+       e: () => Mx,
+       k: () => yx,
+       o: () => gx
+     });
+     var Kx = Hx(3150),
+       rx = Hx(3148),
+       vx = Hx(3152),
+       Bx = Hx(42183),
+       ox = Hx(42191),
+ ... (31 more added lines; see GitHub link above)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L1490-L1505` → after: `L570-L573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L570-L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/177.js#L570-L573) · [Before (L1490-L1505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/177.js#L1490-L1505)

```diff
-       const mr = rr => (0, sr.I)(Wr.filter((Wr => {
-           let {
-             id: or
-           } = Wr;
-           return rr(or)
-         })).map((rr => {
-           let {
-             box: Wr
-           } = rr;
-           return Wr
-         }))),
-         xr = {};
-       for (const dr of new Set(Wr.map((rr => rr.id)))) xr[dr] = mr((rr => rr === dr));
-       for (const [dr, Rr] of hr.s) {
-         const rr = mr((rr => Rr.has(rr)));
-         rr && (xr[dr] = rr)
+       take() {
+         const xx = this.worker;
+         if (this.worker = null, null !== xx && this.failed) throw cx(hx, xx, []), new Error("it did not run");
+         return xx
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L1507-L1512` → after: `L575-L577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L575-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/177.js#L575-L577) · [Before (L1507-L1512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/177.js#L1507-L1512)

```diff
-       const Vr = rr.querySelector(".TouchInventoryKeys"),
-         Zr = Vr ? (0, sr.g)(Vr.getBoundingClientRect()) : null;
-       return {
-         boxes: xr,
-         pieces: Wr,
-         pairHome: Zr
+       stop() {
+         const xx = this.worker;
+         this.worker = null, null !== xx && cx(hx, xx, [])
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L1515-L1579` → after: `L580-L584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L580-L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/177.js#L580-L584) · [Before (L1515-L1579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/177.js#L1515-L1579)

```diff
- 
-     function Vo(rr, Wr, or) {
-       const mr = Wr.right - Wr.left,
-         xr = Wr.bottom - Wr.top;
-       return tW(rr, "cluster", (Wr => {
-         const Vr = or => {
-             Wr(or);
-             const mr = [...rr.querySelectorAll(`[${hr.f}]:not(.HudPreviewGhost)`)].filter((rr => hr.d.has(rr.getAttribute(hr.f)))).map((rr => (0, sr.g)(rr.getBoundingClientRect()))),
-               xr = (0, sr.I)(mr);
-             return xr ? {
-               w: xr.right - xr.left,
-               h: xr.bottom - xr.top
-             } : null
-           },
-           Zr = rr => !rr || rr.w <= mr && rr.h <= xr,
-           dr = Vr(1),
- ... (49 more removed lines; see GitHub link above)
+     class ux {
+       decoded;
+       worker;
+       reject;
+       constructor(xx, Ex, Hx, Bx, ox) {
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L1581-L1589` → after: `L586-L588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L586-L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/177.js#L586-L588) · [Before (L1581-L1589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/177.js#L1581-L1589)

```diff
-           or.open(), or.write(Wo), or.close()
-         } catch {
-           const or = () => {
-             const mr = rr.contentDocument;
-             "about:srcdoc" === (null === mr || void 0 === mr ? void 0 : mr.URL) && "complete" === mr.readyState && (rr.removeEventListener("load", or), Wr(mr))
-           };
-           return rr.addEventListener("load", or), rr.srcdoc = Wo, () => {
-             rr.removeEventListener("load", or)
-           }
+           this.worker = ox?.take() ?? ax()
+         } catch (Tx) {
+           throw Sx = !0, new Error(`The zstd decoder's worker did not start: ${(0,Kx.g)(Tx)}`)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L1591-L1601` → after: `L590-L606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L590-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/177.js#L590-L606) · [Before (L1591-L1601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/177.js#L1591-L1601)

```diff
-         return Wr(or), () => {}
-       }(rr.current, Xr)), [rr]);
-       const Qr = (0, xr.useCallback)((() => {
-           gr && ((0, ir.C)(gr), Sr(xo(gr)), Br(function(rr, Wr) {
-             const or = GW(rr),
-               [mr, xr, Vr, Zr] = Wr ? (0, Pr.w)(Wr, window.innerWidth, window.innerHeight, or) : or;
-             return {
-               top: mr,
-               right: xr,
-               bottom: Vr,
-               left: Zr
+         const fx = this.worker;
+         this.decoded = (0, vx.g)(((Ex, vx) => {
+           this.reject = vx;
+           const ox = (xx, Ex) => {
+             cx(Px, fx, [xx, Ex])
+           };
+           ox("message", (xx => {
+             Bx();
+             try {
+               const vx = cx(Zx, xx, []);
+               if (!0 === vx) Ex();
+               else {
+                 if ("string" === typeof vx) throw vx.startsWith(Kx.c) && (Sx = !0), new Error(vx);
+                 Hx(vx, cx(rx.s, vx, []))
+               }
+             } catch (Tx) {
+ ... (1 more added lines; see GitHub link above)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L1603-L1636` → after: `L608-L630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L608-L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/177.js#L608-L630) · [Before (L1603-L1636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/177.js#L1603-L1636)

```diff
-           }(gr, lr)))
-         }), [gr, lr]),
-         Fr = (0, xr.useCallback)((() => {
-           gr && Ur(Zo(gr))
-         }), [gr]),
-         ar = (0, xr.useRef)((() => {}));
-       return ar.current = () => {
-         Fr(), Rr() || Qr()
-       }, (0, xr.useLayoutEffect)((() => {
-         if (gr) return OW(document, gr, (() => {
-           ar.current()
-         }), Lr)
-       }), [gr, Lr]), (0, xr.useLayoutEffect)(Fr, [Fr, Vr]), (0, xr.useLayoutEffect)((() => {
-         gr && (kW(document, gr, {
-           keysAbove: Nr
-         }), cW(document, gr, or, mr, dr), Fr(), Qr())
- ... (18 more removed lines; see GitHub link above)
+           })), ox("error", (() => {
+             Sx = !0, vx(new Error("The zstd decoder's worker did not run"))
+           })), ox("messageerror", (() => {
+             vx(new Error(`${xx}'s decoder sent a piece that could not be read`))
+           }))
+         })), (0, rx.R)(this.decoded), cx(px, fx, [
+           [xx, Ex]
+         ])
+       }
+       push(xx) {
+         cx(px, this.worker, [xx, [cx(jx, xx, [])]])
+       }
+       end() {
+         cx(px, this.worker, [null])
+       }
+       markWorkerFailed() {
+ ... (7 more added lines; see GitHub link above)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L1686-L1690` → after: `L635-L639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L635-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/177.js#L635-L639) · [Before (L1686-L1690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/177.js#L1686-L1690)

```diff
-       const [rr, Wr] = (0, Tr.e)();
-       return (0, xr.useMemo)((() => ({
-         width: rr,
-         height: Wr
-       })), [rr, Wr])
+       if (globalThis.Worker !== Tx) throw new Error("Worker is not the one the page loaded with");
+       return new Worker(new URL(Hx.p + Hx.u(92), Hx.b), {
+         name: "wasmZstdDecoder",
+         type: "module"
+       })
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L1692-L1753` → after: `L641-L658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L641-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/177.js#L641-L658) · [Before (L1692-L1753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/177.js#L1692-L1753)

```diff
- 
-     function Eo(rr) {
-       var Wr;
-       const {
-         layout: or,
-         orientation: Vr,
-         selected: Zr,
-         onSelect: dr,
-         onMove: gr,
-         canMove: Xr,
-         actionButtons: nr,
-         joystickFixed: Sr,
-         presence: Er,
-         keyNames: Nr,
-         maxHeight: Ur,
-         fill: zr = !1,
- ... (46 more removed lines; see GitHub link above)
+     const Rx = Reflect.apply,
+       tx = ArrayBuffer,
+       Ax = "undefined" === typeof Response ? void 0 : Response,
+       bx = "undefined" === typeof ReadableStream ? void 0 : ReadableStream,
+       Qx = function() {
+         let xx;
+         void 0 !== bx && new bx({
+           __proto__: null,
+           start(Ex) {
+             const {
+               enqueue: Hx,
+               close: Kx,
+               error: rx
+             } = Object.getPrototypeOf(Ex);
+             xx = {
+               enqueue: Hx,
+ ... (2 more added lines; see GitHub link above)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L1815-L1823` → after: `L664-L670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L664-L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/177.js#L664-L670) · [Before (L1815-L1823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/177.js#L1815-L1823)

```diff
-       (0, xr.useLayoutEffect)((() => {
-         Gr.current = RW.busy
-       }), [RW.busy]);
-       const gW = (0, xr.useRef)([]),
-         XW = (0, xr.useRef)(Qr.hudElements);
-       (0, xr.useEffect)((() => {
-         for (const xr of Object.keys(Qr.hudElements)) {
-           var rr, Wr, or, mr;
-           (null !== (rr = null === (Wr = Qr.hudElements[xr]) || void 0 === Wr ? void 0 : Wr[2]) && void 0 !== rr ? rr : 1) > (null !== (or = null === (mr = XW.current[xr]) || void 0 === mr ? void 0 : mr[2]) && void 0 !== or ? or : 1) && Xr(xr) && !(0, ir.y)(xr, Qr.hudElements[xr] … [truncated]
+         return xx
+       }(),
+       nx = function() {
+         try {
+           return "undefined" !== typeof WebAssembly && "function" === typeof WebAssembly.compileStreaming && void 0 !== Qx && (0, fx.e)(Ax, "Response", !0) && (0, fx.e)(bx, "ReadableStream", !0) && (0, fx.e)(Qx.enqueue, "enqueue") && (0, fx.e)(Qx.close, "close") && (0, fx.e)(Qx.e … [truncated]
+         } catch {
+           return !1
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L1825-L1836` → after: `L672-L701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L672-L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/177.js#L672-L701) · [Before (L1825-L1836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/177.js#L1825-L1836)

```diff
-         XW.current = Qr.hudElements
-       }), [Qr.hudElements, Xr, qr]), (0, xr.useEffect)((() => {
-         if (!ur) return;
-         const rr = (0, sr.E)(Kr.width, Kr.height, Jr);
-         for (const or of (0, hr.D)(gW.current.splice(0), vr, rr, Xr)) {
-           const mr = vr[or];
-           if (!mr || RW.busy() || !(0, sr.j)(mr, Kr.width, Kr.height)) continue;
-           const xr = (0, sr.F)(mr, rr);
-           if (0 !== xr.x || 0 !== xr.y) {
-             var Wr;
-             const [rr, mr] = null !== (Wr = Qr.hudElements[or]) && void 0 !== Wr ? Wr : [0, 0];
-             gr(or, rr + xr.x / Kr.width, mr + xr.y / Kr.height)
+       }();
+     async function wx(xx, Ex, Hx, Bx, ox, fx, cx) {
+       const Tx = new tx(Ex),
+         {
+           controller: px,
+           compiled: hx
+         } = function(xx) {
+           try {
+             let xx;
+             const Ex = new bx({
+                 __proto__: null,
+                 start(Ex) {
+                   xx = Ex
+                 }
+               }, {
+                 __proto__: null
+ ... (14 more added lines; see GitHub link above)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L1838-L1848` → after: `L703-L742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L703-L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/177.js#L703-L742) · [Before (L1838-L1848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/177.js#L1838-L1848)

```diff
-         }
-       }), [vr, ur]), (0, xr.useImperativeHandle)(Dr, (() => ({
-         setScale: (rr, Wr) => {
-           dW((0, ar.bb)(or, Vr, rr, {
-             scale: Wr
-           }))
-         },
-         setKeyStyle: rr => {
-           jr({
-             ...or,
-             ...rr
+         }(xx),
+         {
+           enqueue: Px,
+           close: Zx,
+           error: jx
+         } = Qx,
+         Yx = xx => {
+           try {
+             Rx(jx, px, [xx])
+           } catch {}
+         };
+       let Sx = 0;
+       const dx = (Hx, Kx) => {
+         if (Sx + Kx > Ex) throw new Error(`${xx} decoded past its module's ${Ex} bytes`);
+         Rx(rx.Z, new rx.k(Tx), [new rx.k(Hx), Sx]);
+         try {
+ ... (24 more added lines; see GitHub link above)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L1850-L1856` → after: `L744-L745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L744-L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/177.js#L744-L745) · [Before (L1850-L1856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/177.js#L1850-L1856)

```diff
-         },
-         keepLocks: (rr, Wr) => (xW(), qW(rr, Wr, Vr, Kr, rW, {
-           canKeep: ZW
-         })),
-         setSafe: rr => {
-           const Wr = (0, Pr.w)(rr, Kr.width, Kr.height, GW(null !== Ir && void 0 !== Ir ? Ir : document));
-           dW((0, ar.db)(or, Vr, rr)), Or.current && (Or.current.style.inset = Wr.map((rr => rr * br + "px")).join(" "))
+         } catch (Xx) {
+           throw new Error(`Fetching ${xx} failed: ${(0,Kx.g)(Xx)}`)
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L1858-L1900` → after: `L747-L760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L747-L760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/177.js#L747-L760) · [Before (L1858-L1900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/177.js#L1858-L1900)

```diff
-       })), [jr, dW, rW, xW, ZW, Ir, or, Vr, Kr, br]);
-       const nW = (0, ar.r)(Qr.hudElements),
-         SW = Zr ? vr[Zr] : void 0,
-         EW = Zr ? (0, hr.x)(Zr, nr, pr, Nr) : "",
-         BW = (0, LW.g)(Kr.width, Kr.height),
-         NW = Zr ? (0, yr.c)(Zr, Mr, Qr, BW) : [],
-         UW = new Set((0, ir.v)(Qr.hudElements)),
-         DW = (0, ir.K)(Qr, (0, ir.H)(Er.rowIcons)).state,
-         KW = NW.join(),
-         lW = (0, xr.useRef)(rr.onReady);
-       lW.current = rr.onReady, (0, xr.useEffect)((() => {
-         var rr;
-         null === (rr = lW.current) || void 0 === rr || rr.call(lW, Tr)
-       }), [Tr]);
-       const QW = (0, xr.useRef)(rr.onMeasured);
-       (0, xr.useLayoutEffect)((() => {
- ... (27 more removed lines; see GitHub link above)
+         const {
+           ok: cx,
+           status: Tx,
+           body: px
+         } = function(xx, Ex) {
+           try {
+             const {
+               ok: xx,
+               status: Hx
+             } = Ex;
+             return {
+               ok: xx,
+               status: Hx,
+               body: Rx(rx.X, Ex, [])
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L1902` → after: `L762-L771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L762-L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/177.js#L762-L771) · [Before (L1902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/177.js#L1902)

```diff
-           }, !0)
+           } catch {
+             throw new Error(`${xx} came in a response a page script made`)
+           }
+         }(xx, fx);
+         if (!cx) throw new Error(`Fetching ${xx} failed: HTTP ${Tx}`);
+         Bx();
+         const hx = Rx(rx.K, px, []);
+         ax = hx;
+         const Px = () => {
+           Dx(hx)
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L1904-L2036` → after: `L773-L778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L773-L778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/177.js#L773-L778) · [Before (L1904-L2036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/177.js#L1904-L2036)

```diff
-         return mr(), Wr(), () => {
-           clearTimeout(or)
-         }
-       }), [vr, KW, Ir, Kr, Jr, aW, tr]);
-       const CW = rr => ({
-         left: rr.left * br,
-         top: rr.top * br,
-         width: (rr.right - rr.left) * br,
-         height: (rr.bottom - rr.top) * br
-       });
-       return (0, Lr.jsx)("div", {
-         ref: Fr,
-         className: Rr()("HudPreviewBox", {
-           Fill: zr
-         }),
-         style: {
- ... (117 more removed lines; see GitHub link above)
+         for ((0, vx.p)(Gx.decoded, Px, Px);;) {
+           let Ex;
+           try {
+             Ex = await Rx(rx.V, hx, [])
+           } catch (Xx) {
+             throw new Error(`Downloading ${xx} failed: ${(0,Kx.g)(Xx)}`)
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L2038-L2210` → after: `L780-L781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L780-L781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/177.js#L780-L781) · [Before (L2038-L2210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/177.js#L2038-L2210)

```diff
-         }), [])
-       }(Xr), (0, xr.useEffect)((() => {
-         function rr(rr) {
-           "Escape" === rr.key && (rr.stopPropagation(), Xr())
-         }
-         return window.addEventListener("keydown", rr, !0), () => {
-           window.removeEventListener("keydown", rr, !0)
-         }
-       }), [Xr]);
-       const {
-         selected: Br
-       } = nr, Nr = (0, xr.useRef)(null), Ur = (0, xr.useRef)(null), [zr, Dr] = (0, xr.useState)(!1);
-       (0, Bo.b)(Ur, !zr);
-       const [pr, Kr] = (0, xr.useState)(null), [lr, Qr] = (0, xr.useState)([]), [Fr, ar] = DW(), Cr = (0, xr.useRef)(nr.selected);
-       Cr.current = nr.selected;
-       const Ar = (0, xr.useRef)({}),
- ... (157 more removed lines; see GitHub link above)
+           if (Ex.done) break;
+           Bx(), Gx.push(Ex.value)
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L2212-L2354` → after: `L783-L795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L783-L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/177.js#L783-L795) · [Before (L2212-L2354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/177.js#L2212-L2354)

```diff
-       })
-     }
- 
-     function Qo(rr) {
-       const {
-         t: Wr
-       } = (0, mr.v)(), {
-         present: or,
-         elements: Vr,
-         selected: Zr,
-         onSelect: dr,
-         onHidden: gr,
-         onReset: Xr,
-         note: nr,
-         actionButtons: Sr,
-         keyNames: Er,
- ... (127 more removed lines; see GitHub link above)
+         if (wx = !0, Gx.end(), await Gx.decoded, ox(), Sx !== Ex) throw new Error(`${xx} ended before its module did`)
+       } catch (Xx) {
+         throw Yx(Xx), nx(Xx), Xx
+       }
+       Gx.terminate();
+       try {
+         Rx(Zx, px, [])
+       } catch {}
+       const Fx = await hx;
+       return void 0 !== fx && await (0, rx.w)(xx, new rx.k(Tx), {
+         sha256: fx.sha256,
+         onMismatch: () => {}
+       }), Fx
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L2358-L2420` → after: `L799-L801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L799-L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/177.js#L799-L801) · [Before (L2358-L2420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/177.js#L2358-L2420)

```diff
-       let {
-         preview: Wr,
-         quick: or,
-         onFullScreen: Vr,
-         resting: Zr,
-         onSidePanel: dr
-       } = rr;
-       const {
-         t: Rr
-       } = (0, mr.v)(), Xr = So(), nr = (0, xr.useRef)(null), {
-         width: Sr
-       } = (0, Yr.d)(nr), Er = Math.floor(Xr.width * Math.min(1, Wr.maxHeight / Xr.height)), Br = Sr - Er - 12, Nr = Br >= 130, Ur = Sr > 0;
-       (0, xr.useEffect)((() => {
-         Ur && dr(Nr)
-       }), [Ur, Nr, dr]);
-       const zr = (0, sr.B)(Nr ? Er : Sr, Xr.width, Xr.height, Wr.maxHeight),
- ... (47 more removed lines; see GitHub link above)
+       try {
+         (0, rx.R)(xx.cancel())
+       } catch {}
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L2422-L2428` → after: `L803-L805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L803-L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/177.js#L803-L805) · [Before (L2422-L2428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/177.js#L2422-L2428)

```diff
-     var ao = or(6205),
-       Co = or(4e3),
-       Ao = or(3928);
-     const fo = rr => {
-       const Wr = Pr.p * ("sides" === rr ? window.innerWidth : window.innerHeight);
-       return Math.min(64, 2 * Math.floor(Wr / 2))
-     };
+     const Fx = ".zst.bin",
+       Xx = 1e3;
+     let qx = !1;
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L2430-L2432` → after: `L807-L808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L807-L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/177.js#L807-L808) · [Before (L2430-L2432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/177.js#L2430-L2432)

```diff
-     function wo(rr, Wr, or) {
-       const [mr, xr, Vr, Zr] = rr;
-       return "sides" === Wr ? [mr, or, Vr, or] : [or, xr, or, Zr]
+     function gx() {
+       qx = !0
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L2434-L2435` → after: `L810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/177.js#L810) · [Before (L2434-L2435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/177.js#L2434-L2435)

```diff
-     const Oo = [null, null, null, null],
-       ko = rr => `${rr}px`;
+     let Vx = null;
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L2438-L2512` → after: `L813-L818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L813-L818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/177.js#L813-L818) · [Before (L2438-L2512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/177.js#L2438-L2512)

```diff
-       let {
-         safe: Wr,
-         onPreview: or,
-         onCommit: Vr
-       } = rr;
-       const {
-         t: Zr
-       } = (0, mr.v)(), dr = (0, Pr.w)(null !== Wr && void 0 !== Wr ? Wr : Oo, window.innerWidth, window.innerHeight, GW(document).map(Math.round)), Rr = (0, xr.useRef)(null !== Wr && void 0 !== Wr ? Wr : Oo);
-       Rr.current = null !== Wr && void 0 !== Wr ? Wr : Oo;
-       const Xr = rr => {
-         const Wr = Math.min(fo(rr), "sides" === rr ? Math.max(dr[1], dr[3]) : Math.max(dr[0], dr[2]));
-         return (0, Lr.jsx)(Er.i, {
-           name: Zr("sides" === rr ? "hudLayout:safeSides" : "hudLayout:safeEnds"),
-           min: 0,
-           max: fo(rr),
-           step: 2,
- ... (59 more removed lines; see GitHub link above)
+       return Vx ??= function() {
+         const xx = new Map,
+           Ex = "bloxd_wasm_webgpu:5978854,bloxd_wasm_webgl:6375528,bloxd_wasm_webgl1:5221617,bloxd_wasm_workers:222024,bloxd_wasm_models:479401,bloxd_wasm_client:3847125";
+         for (const Hx of Ex?.split(",") ?? []) {
+           const [Ex = "", Kx] = Hx.split(":"), rx = Number(Kx);
+           Number.isInteger(rx) && rx > 0 && xx.set(Ex, rx)
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L2514-L2733` → after: `L820-L849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L820-L849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/177.js#L820-L849) · [Before (L2514-L2733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/177.js#L2514-L2733)

```diff
-       }(Zr, Rr), [Nr, Ur] = (0, xr.useState)([]), [zr, Dr] = (0, xr.useState)(null), [pr, Kr] = DW(), lr = (0, xr.useCallback)(((rr, Wr, or) => {
-         Ur(Wr), Kr(or);
-         const mr = Object.keys(rr);
-         Dr((rr => (null === rr || void 0 === rr ? void 0 : rr.size) === mr.length && mr.every((Wr => rr.has(Wr))) ? rr : new Set(mr)))
-       }), [Kr]), {
-         gameState: Fr
-       } = (0, Xr.s)(["gameState"]), Ar = (0, Co.m)(), wr = (0, Ao.n)(), [Or] = (0, xr.useState)((() => {
-         var rr, Wr, or, mr;
-         return "inGame" === Fr ? (0, WW.x)(document, Ar, {
-           rightOfCamera: null !== (rr = null === (Wr = wr.rightOfCamera) || void 0 === Wr ? void 0 : Wr.icon) && void 0 !== rr ? rr : null,
-           leftEnd: null !== (or = null === (mr = wr.leftEnd) || void 0 === mr ? void 0 : mr.icon) && void 0 !== or ? or : null
-         }) : WW.b
-       })), kr = (0, xr.useRef)(null), cr = (0, xr.useRef)(null), br = function(rr) {
-         const [Wr, or] = (0, xr.useState)((() => .4 * window.innerHeight));
-         return (0, xr.useLayoutEffect)((() => {
-           var Wr;
- ... (204 more removed lines; see GitHub link above)
+         return xx
+       }(), Vx.get(xx)
+     }
+     async function lx(xx, Ex) {
+       let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+       const fx = Ix(xx.name);
+       if (void 0 === fx) return kx(await Mx(xx, Ex, Hx), "cold-wasm");
+       const cx = nx && !qx ? new Gx : null;
+       let Tx;
+       try {
+         if ((0, ox.e)(xx.url()) && await async function(xx) {
+             const Ex = new AbortController;
+             let Hx;
+             const Kx = (0, vx.g)((xx => {
+               Hx = setTimeout((() => {
+                 Ex.abort(), xx(null)
+ ... (14 more added lines; see GitHub link above)
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L2735-L2753` → after: `L851-L856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L851-L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/177.js#L851-L856) · [Before (L2735-L2753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/177.js#L2735-L2753)

```diff
-           }), (0, Lr.jsx)(Er.i, {
-             name: rr("hudLayout:opacity"),
-             min: ar.e,
-             max: 1,
-             step: .05,
-             initValue: Wr.hudKeyOpacity,
-             format: rr => `${Math.round(100*rr)}%`,
-             circleInfoText: rr("hudLayout:opacityInfo"),
-             onChange: rr => {
-               var Wr;
-               null === (Wr = kr.current) || void 0 === Wr || Wr.setKeyStyle({
-                 hudKeyOpacity: rr
-               })
-             },
-             onChangeComplete: rr => {
-               (0, ar.V)(rr), (0, Qr.reportAnalyticsClick)({
- ... (3 more removed lines; see GitHub link above)
+           }(xx.url())) return cx?.stop(), await async function(xx, Ex, Hx, rx) {
+           let vx = !1;
+           const ox = Hx && {
+             sha256: Hx.sha256,
+             onMismatch: () => {
+               vx = !0
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L2755-L2771` → after: `L858-L871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L858-L871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/177.js#L858-L871) · [Before (L2755-L2771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/177.js#L2755-L2771)

```diff
-           }), (0, Lr.jsx)(po, {
-             colour: Wr.hudKeyColour,
-             previewApi: kr
-           })]
-         }), (0, Lr.jsx)(gr.T, {
-           className: "HudLayoutResetAll",
-           analyticsClick: {
-             id: "hud_layout.reset_all"
-           },
-           onClick: () => {
-             !async function() {
-               const rr = fr.NotificationProvider.showPromptPopup({
-                 title: "hudLayout:resetAllTitle",
-                 subtitle: "hudLayout:resetAllSubtitle",
-                 confirmText: "hudLayout:resetAllConfirm",
-                 cancelText: "general:cancel",
- ... (1 more removed lines; see GitHub link above)
+           };
+           try {
+             return kx(await Mx(xx, ox, {
+               ...rx,
+               reloadOnMismatch: !1
+             }), "warm")
+           } catch (fx) {
+             const ox = await Jx(xx, Ex, Hx, null);
+             if (null === ox) {
+               if (!vx) throw fx;
+               console.warn(`${(0,Kx.g)(fx)}: downloading it again past the HTTP cache`);
+               const Ex = await Mx(xx, Hx, {
+                 ...rx,
+                 reload: !0
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L2773-L3012` → after: `L873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/177.js#L873) · [Before (L2773-L3012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/177.js#L2773-L3012)

```diff
-               !0 === await rr.getResult() && (0, ar.O)()
-             }()
-           },
-           children: rr("hudLayout:resetAll")
-         })]
-       })
-     }
-     const Go = 350;
-     const to = [function() {
-       const {
-         t: rr
-       } = (0, mr.v)(), [Wr, or] = (0, xr.useState)(!1), Vr = (0, xr.useRef)(null);
-       return (0, xr.useEffect)((() => {
-         var rr;
-         Wr && (null === (rr = Vr.current) || void 0 === rr || rr.scrollIntoView({
-           block: "start",
- ... (224 more removed lines; see GitHub link above)
+               return Hx?.onReloaded?.(), kx(Ex, "warm-reloaded")
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L3014-L3060` → after: `L875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/177.js#L875) · [Before (L3014-L3060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/177.js#L3014-L3060)

```diff
-           })
-         }) : null, Wr && (0, Lr.jsx)(eo, {}), (Wr || lr) && (0, Lr.jsx)(Jo, {}), Ur && (0, Lr.jsx)(Er.b, {
-           label: rr("settingsMenu:ezBridging"),
-           checked: or.ezBridging,
-           onClick: rr => {
-             Xr.d.setClientEscMenuOptions({
-               ezBridging: rr
-             })
-           },
-           circleInfoText: rr("settingsMenu:ezBridgingInfo")
-         }), pr && (0, Lr.jsx)(Er.b, {
-           label: rr("settingsMenu:ezTowering"),
-           checked: or.ezTowering,
-           onClick: rr => {
-             Xr.d.setClientEscMenuOptions({
-               ezTowering: rr
- ... (31 more removed lines; see GitHub link above)
+             return console.warn(`${xx.url().href} from the HTTP cache failed: ${(0,Kx.g)(fx)}: loaded its copy instead`), (0, Bx.i)(xx), kx(ox, vx ? "warm-refused" : "warm-broken")
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L3062-L3152` → after: `L877-L880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L877-L880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/177.js#L877-L880) · [Before (L3062-L3152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/177.js#L3062-L3152)

```diff
-         }), !(0, nr.isMobile)() && (0, Lr.jsx)(Er.i, {
-           name: rr("settingsMenu:mouseSensitivity"),
-           min: 1,
-           max: 200,
-           step: 1,
-           initValue: or.mouseSensitivity,
-           onChange: rr => {
-             Xr.d.setClientEscMenuOptions({
-               mouseSensitivity: rr
-             })
-           }
-         }), !(0, nr.isMobile)() && (0, Lr.jsxs)("div", {
-           className: "ControlsContainer",
-           children: [(0, Lr.jsx)("div", {
-             className: "SliderText",
-             children: rr("settingsMenu:keyBindings")
- ... (75 more removed lines; see GitHub link above)
+         }(xx, fx, Ex, Hx);
+         Tx = await Jx(xx, fx, Ex, cx)
+       } finally {
+         cx?.stop()
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L3154-L3252` → after: `L882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/177.js#L882) · [Before (L3154-L3252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/177.js#L3154-L3252)

```diff
-       Ar.length > 0 && (Cr = nr("controls:sharedBindingsWarning") + " ", Cr += Ar.join(", "));
-       const wr = () => {
-           Br(!1), Kr(null), Dr("controls:clickToEnterNewBinding"), Qr(null)
-         },
-         Or = () => "BindingInput_" + Wr;
-       return (0, Lr.jsxs)("div", {
-         className: Rr()("ControlRow", {
-           WarningBorder: null !== Cr
-         }),
-         children: [(0, Lr.jsxs)("div", {
-           className: "ControlRowInner",
-           children: [(0, Lr.jsxs)("div", {
-             className: "ControlName",
-             children: [nr(Vr.E[Wr].translationKey, Vr.E[Wr].params), Xr && Sr && (0, Lr.jsx)(Ur.b, {
-               glyph: Sr,
-               className: "ControlPadGlyph"
- ... (83 more removed lines; see GitHub link above)
+       return null !== Tx ? ((0, Bx.l)(xx), kx(Tx, "cold-worker")) : kx(await Mx(xx, Ex, Hx), "cold-wasm")
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L3254-L3420` → after: `L884-L889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L884-L889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/177.js#L884-L889) · [Before (L3254-L3420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/177.js#L3254-L3420)

```diff
-   },
-   11430: (rr, Wr, or) => {
-     or.d(Wr, {
-       b: () => Zr
-     });
-     var mr = or(68),
-       xr = or(1644),
-       Vr = or(1425);
-     const Zr = (0, mr.forwardRef)((function(rr, Wr) {
-       let {
-         icon: or,
-         title: mr,
-         sub: Zr,
-         expanded: dr,
-         onClick: Rr
-       } = rr;
- ... (151 more removed lines; see GitHub link above)
+     async function yx(xx) {
+       const Ex = xx.url(),
+         Hx = void 0 !== Ix(xx.name);
+       Hx && (0, ox.e)(Ex) || await (0, rx.F)((Hx ? Ux(xx) : null) ?? Ex, {
+         priority: "low",
+         keep: !1
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L3425-L3496` → after: `L894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/177.js#L894) · [Before (L3425-L3496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/177.js#L3425-L3496)

```diff
-       let {
-         name: Wr,
-         onChange: or,
-         min: xr,
-         max: Vr,
-         step: dr,
-         initValue: Rr,
-         circleInfoText: Xr,
-         format: nr,
-         formatLabel: Sr = nr,
-         className: Br,
-         padStep: Nr,
-         disabled: Ur = !1,
-         selectableMax: zr,
-         cappedNote: pr,
-         cappedNoteOnPush: Kr = !1,
- ... (56 more removed lines; see GitHub link above)
+       return !qx && nx && dx() ? `${xx.url().href}${Fx}` : null
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L3500-L3502` → after: `L897-L902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L897-L902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/177.js#L897-L902) · [Before (L3500-L3502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/177.js#L3500-L3502)

```diff
-     function zr(rr) {
-       var Wr;
-       return (null !== (Wr = String(rr).split(".")[1]) && void 0 !== Wr ? Wr : "").length
+     function kx(xx, Ex) {
+       return {
+         __proto__: null,
+         module: xx,
+         path: Ex
+       }
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L3505-L3591` → after: `L905-L910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L905-L910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/177.js#L905-L910) · [Before (L3505-L3591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/177.js#L3505-L3591)

```diff
-     function Dr(rr) {
-       let {
-         value: Wr,
-         min: or,
-         max: Vr,
-         step: Zr,
-         onChange: dr,
-         orientation: Rr,
-         reverse: gr,
-         setIsChanging: Xr,
-         tooltip: nr,
-         labels: Br,
-         handleLabel: Nr,
-         format: Dr,
-         onChangeStart: pr,
-         onChangeComplete: Kr,
- ... (71 more removed lines; see GitHub link above)
+     function Mx(xx, Ex, Hx) {
+       return void 0 === Ix(xx.name) ? (0, rx.E)(xx.url(), Ex, Hx) : (0, rx.E)(xx.url(), Ex, {
+         ...Hx,
+         hideThen: !0,
+         onDownloaded: () => {
+           (0, ox.l)(xx.url()), Hx.onDownloaded?.()
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L3626-L3761` → after: `L914-L920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L914-L920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/177.js#L914-L920) · [Before (L3626-L3761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/177.js#L3626-L3761)

```diff
-     async function pr() {
-       const rr = Xr.NotificationProvider.showPromptPopup({
-         title: "settingsMenu:reloadPagePopupTitle",
-         subtitle: "settingsMenu:reloadPagePopupSubtitle",
-         confirmText: "settingsMenu:reloadPagePopupConfirm",
-         confirmTooltip: "",
-         cancelText: "general:cancel",
-         cancelTooltip: ""
-       });
-       !0 === await rr.getResult() && (0, nr.reloadBloxd)()
-     }
- 
-     function Kr(rr) {
-       let {
-         label: Wr,
-         options: or,
- ... (120 more removed lines; see GitHub link above)
+     async function Jx(xx, Ex, Hx, vx) {
+       const Bx = Ux(xx);
+       if (null === Bx) return null;
+       try {
+         return await (0, rx.$)(Bx, ((xx, Kx, rx) => wx(Bx, Ex, xx, Kx, rx, Hx, vx)))
+       } catch (ox) {
+         return console.warn(`${(0,Kx.g)(ox)}: loading ${xx.url().href} instead`), null
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/178.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/178.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/178.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/178.js#L4)

```diff
-   8932: (rr, Wr, or) => {
+   37257: (xx, Ex, Hx) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/178.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/178.js#L6)

```diff
-       encodeBinaryMessageWithMetricsCookies: () => xr
+       d: () => ox,
+       e: () => Bx
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L8` → after: `L9-L5364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L9-L5364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/178.js#L9-L5364) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/178.js#L8)

```diff
-     var mr = or(3132);
+     var Kx = Hx(911),
+       rx = Hx(792),
+       vx = Hx(37263);
+ 
+     function Bx() {
+       var xx, Ex, Hx;
+       return null !== (xx = (0, Kx.m)(null !== (Ex = null === (Hx = (0, rx.k)()) || void 0 === Hx ? void 0 : Hx.renderer) && void 0 !== Ex ? Ex : null, (0, rx.i)())) && void 0 !== xx ? xx : "unknown"
+     }
+ 
+     function ox(xx, Ex, Hx, Kx, rx) {
+       const Bx = null === Ex ? "untimed" : `${Math.round(Ex)} ms`;
+       return `frames stalled, ${Hx}, gpu ${(0,vx.d)(rx)}, blocking ${Bx}, drawn ${Math.round(xx)} ms apart, timers ${Kx.timers}, timer gap ${Math.round(Kx.longestGapMs)} ms`
+     }
+   },
+   11689: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+ ... (5340 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L11` → after: `L5367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR5367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L5367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/178.js#L5367) · [Before (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/178.js#L11)

```diff
-       return mr.f.toBuffer(rr)
+       return xx.replace(/\s*\n\s*/g, " / ").slice(0, ox)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/179.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/179.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L4` → after: `L4-L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L4-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/179.js#L4-L245) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/179.js#L4)

```diff
-   8943: (rr, Wr, or) => {
+   9058: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       c: () => nx,
+       d: () => wx,
+       h: () => Ax,
+       j: () => tx
+     });
+     var Kx = Hx(5298);
+     const rx = 8,
+       vx = 3,
+       Bx = 1,
+       ox = 2,
+       fx = 4,
+       cx = 8,
+       Tx = 16,
+       px = 32,
+ ... (226 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L6-L8` → after: `L247-L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L247-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/179.js#L247-L277) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/179.js#L6-L8)

```diff
-       BloxdDiscordSDK: () => Ur,
-       DiscordLoginCancelledError: () => Nr,
-       discordPopupTimeoutMs: () => Br
+       SHADER_PACK_BUILT_IN_PRESETS: () => rx.c,
+       SHADER_PACK_INPUTS_BINDING: () => Bx.b,
+       SHADER_PACK_INPUTS_GROUP: () => Bx.f,
+       SHADER_PACK_INPUTS_SIZE: () => Bx.j,
+       SHADER_PACK_INPUTS_VAR: () => Bx.n,
+       SHADER_PACK_MODES: () => Bx.r,
+       SHADER_PACK_NOISE_BINDINGS: () => Bx.s,
+       SHADER_PACK_NOISE_SIZE: () => Bx.u,
+       SHADER_PACK_PROGRAMS: () => Kx.e,
+       SHADER_PACK_SCENE_DEPTH_BINDING: () => Bx.x,
+       SHADER_PACK_SKY_BINDINGS: () => Bx.B,
+       SHADER_PACK_SUN_SHADOW_BINDINGS: () => Bx.E,
+       SHADER_PACK_SUN_SHADOW_MASK_BINDING: () => Bx.I,
+       SHADER_PACK_TEXTURES_BINDING: () => Bx.J,
+       SKY_ACCESSOR: () => Kx.i,
+       SKY_DEFAULT_ACCESSOR: () => Kx.j,
+ ... (15 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L10-L145` → after: `L279-L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L279-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/179.js#L279-L282) · [Before (L10-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/179.js#L10-L145)

```diff
-     var mr = or(684),
-       xr = or(405),
-       Vr = or(1270),
-       Zr = or(1282),
-       dr = or.n(Zr),
-       Rr = or(1343),
-       gr = or(37),
-       Xr = or(699),
-       nr = or(2217),
-       Sr = or(1604),
-       Er = or(1345);
-     const Br = 6e5;
-     class Nr extends Error {
-       constructor() {
-         super(...arguments), this.name = Vr.discordLoginCancelledErrorName
-       }
- ... (120 more removed lines; see GitHub link above)
+     var Kx = Hx(5298),
+       rx = Hx(5295),
+       vx = Hx(9058),
+       Bx = Hx(40124)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/180.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/180.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca)

#### 1. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L4-L7` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/180.js#L4-L8) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/180.js#L4-L7)

```diff
-   8954: (rr, Wr, or) => {
-     or.d(Wr, {
-       d: () => Zr,
-       f: () => dr
+   37215: (xx, Ex, Hx) => {
+     Hx.r(Ex), Hx.d(Ex, {
+       compilePagePack: () => Tx,
+       prefetchCompiler: () => fx,
+       reconcileHint: () => cx
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L9-L11` → after: `L10-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L10-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/180.js#L10-L14) · [Before (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/180.js#L9-L11)

```diff
-     var mr = or(103);
-     const xr = "AW-16469618203",
-       Vr = !(0, mr.isMobileApp)();
+     var Kx = Hx(9037),
+       rx = Hx(9076),
+       vx = Hx(5339),
+       Bx = Hx(9060),
+       ox = Hx(9069);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L14` → after: `L17-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L17-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/180.js#L17-L90) · [Before (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/180.js#L14)

```diff
-       Vr && window.gtag("config", xr)
+       (0, Kx.loadPageShaderPackCompiler)()
+     }
+     async function cx() {
+       const xx = await (0, Kx.loadPageShaderPackCompiler)();
+       await (xx ? (0, rx.reconcileStoredShaderPackHint)(xx) : (0, rx.forgetShaderPackActiveHint)())
+     }
+     async function Tx(xx) {
+       var Ex;
+       const Hx = await (0, Kx.loadPageShaderPackCompiler)();
+       if (!Hx) return {
+         status: "none"
+       };
+       const fx = await (0, ox.withCurrentPreset)(xx, Hx);
+       let cx = null;
+       const Tx = () => cx ??= Hx.Zk((0, rx.storedShaderPackFiles)(fx), (0, vx.shaderPackTextures)()),
+         px = await (0, Bx.c)(fx, Hx, Tx),
+ ... (58 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L17-L20` → after: `L93-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L93-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/180.js#L93-L95) · [Before (L17-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/180.js#L17-L20)

```diff
-     function dr() {
-       Vr && (window.gtag ? window.gtag("event", "conversion", {
-         send_to: `${xr}/ipUBCJKWoJUZEJvcqa09`
-       }) : console.error("window.gtag not defined"))
+     function px(xx, Ex, Hx) {
+       let Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, ox.z)();
+       return hx(xx, xx.Zk(Ex, (0, Bx.shaderPackTextures)()), Hx, Kx)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L22-L46` → after: `L97-L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L97-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/180.js#L97-L105) · [Before (L22-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/180.js#L22-L46)

```diff
-   },
-   8948: (rr, Wr, or) => {
-     or.r(Wr), or.d(Wr, {
-       BloxdFirebaseSdk: () => Er
-     });
-     var mr = or(1323),
-       xr = or(5303),
-       Vr = or(8954),
-       Zr = or(113),
-       dr = or(103),
-       Rr = or(2031),
-       gr = or(2489);
-     const Xr = {
-       apiKey: "AIzaSyCJ-G6m_NyA3P021v-ugDmMmkcKysUebSE",
-       authDomain: "bloxd-ee1aa.firebaseapp.com",
-       projectId: "bloxd-ee1aa",
- ... (9 more removed lines; see GitHub link above)
+     async function hx(xx, Ex, Hx, rx) {
+       if (Ex.errors.length > 0) return Zx(xx, Ex.errors, Ex);
+       const vx = await
+       function(xx) {
+         return (0, ox.e)(xx, "validate the shader pack")
+       }(rx);
+       if (!vx) return null;
+       if (void 0 !== Hx && (0, Kx.n)(Hx)) return Zx(xx, [], Ex);
+       const Bx = await async function(xx) {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L48` → after: `L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/180.js#L107) · [Before (L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/180.js#L48)

```diff
-           return await Er.setupInternal()
+           return await xx.requestDevice()
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L50` → after: `L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/180.js#L109) · [Before (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/180.js#L50)

```diff
-           return console.error("Failed to setup Firebase SDK:", rr), null
+           return console.error("Couldn't get a WebGPU device to validate the shader pack.", Ex), null
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L53-L57` → after: `L143-L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L143-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/180.js#L143-L153) · [Before (L53-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/180.js#L53-L57)

```diff
-       static async setupInternal() {
-         const rr = await Promise.all([or.e(305), or.e(304)]).then((() => or(41873))),
-           Wr = await Promise.all([or.e(305), or.e(306)]).then((() => or(41896))),
-           Br = await Promise.all([or.e(305), or.e(307)]).then((() => or(41900))),
-           Nr = rr.initializeApp({
+     }
+     async function Px(xx, Ex) {
+       var Hx, Kx;
+       let fx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => Ex.Zk((0, vx.storedShaderPackFiles)(xx), (0, Bx.shaderPackTextures)());
+       if (!(0, vx.shaderPackNeedsCheck)(xx, Ex) || (0, vx.isOtherApiVersion)(xx) || null !== (Hx = xx.validation) && void 0 !== Hx && Hx.failedInGame) return xx;
+       const cx = await hx(Ex, fx(), (0, rx.shippedPresetOf)(xx), (0, ox.z)());
+       if (!cx) return xx;
+       const Tx = !1 === (null === (Kx = xx.validation) || void 0 === Kx ? void 0 : Kx.ok) && !xx.validation.fromRecheck,
+         px = {
+           ...xx,
+           validation: Tx ? cx : {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L59-L86` → after: `L155-L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L155-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/180.js#L155-L156) · [Before (L59-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/180.js#L59-L86)

```diff
-             measurementId: xr.bloxdGa4MeasurementId
-           });
-         (0, xr.setUpGtag)(), window.gtag("config", xr.bloxdGa4MeasurementId), (0, xr.markBloxdGa4Configured)(), (0, Vr.d)();
-         const Ur = Wr.getAnalytics(Nr),
-           zr = {
-             portal: Zr.currentUrl.getSearchParam("portal") || "root",
-             loggedIn: !1
-           };
-         Wr.setUserProperties(Ur, zr);
-         const Dr = Br.initializeAuth(Nr, {
-           persistence: [Br.indexedDBLocalPersistence, Br.browserLocalPersistence, Br.browserSessionPersistence],
-           popupRedirectResolver: (0, dr.isMobileApp)() ? void 0 : Br.browserPopupRedirectResolver
-         });
-         Br.useDeviceLanguage(Dr);
-         const pr = new Br.GoogleAuthProvider;
-         pr.setCustomParameters({
- ... (12 more removed lines; see GitHub link above)
+             fromRecheck: !0
+           }
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L88-L180` → after: `L158-L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L158-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/180.js#L158-L168) · [Before (L88-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/180.js#L88-L180)

```diff
-         window.gtag("set", {
-           cookie_flags: "SameSite=None;Secure"
-         }), await new Promise((rr => {
-           const Wr = Br.onIdTokenChanged(Dr, (or => {
-             Wr(), rr()
-           }))
-         }));
-         class Qr extends Er {
-           setUserProperties(rr) {
-             Wr.setUserProperties(Ur, rr)
-           }
-           onIdTokenChanged(rr) {
-             Br.onIdTokenChanged(Dr, rr)
-           }
-           canSignIn() {
-             return !0
- ... (77 more removed lines; see GitHub link above)
+       return await (0, vx.replaceShaderPack)(xx, px, Ex) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), px
+     }
+ 
+     function Zx(xx, Ex, Hx) {
+       return {
+         headerVersion: (0, vx.pageShaderPackValidationVersion)(xx),
+         ok: 0 === Ex.length,
+         errors: Ex.slice(0, fx),
+         moreErrors: Math.max(0, Ex.length - fx),
+         offInStrict: Hx.offInStrict,
+         warnings: Hx.warnings
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/181.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/181.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8)

#### 1. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/181.js#L4-L7) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/181.js#L4-L6)

```diff
-   8958: (rr, Wr, or) => {
-     or.r(Wr), or.d(Wr, {
-       BloxdDiscordActivitySdk: () => Qr
+   42008: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       d: () => hx,
+       installListedShaderPack: () => px
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L8-L55` → after: `L9-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L9-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/181.js#L9-L21) · [Before (L8-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/181.js#L8-L55)

```diff
-     var mr = or(8960),
-       xr = or(405),
-       Vr = or(699),
-       Zr = or(2083),
-       dr = or(1587),
-       Rr = or(20),
-       gr = or(1345),
-       Xr = or(125),
-       nr = or(1329),
-       Sr = or(1383),
-       Er = or(2735);
-     const Br = {
-         Minigames: "Playing",
-         Puzzle: "Solving",
-         Escape: "Escaping",
-         Parkour: "Parkouring",
- ... (32 more removed lines; see GitHub link above)
+     var Kx = Hx(8978),
+       rx = Hx(5315),
+       vx = Hx(1404),
+       Bx = Hx(9037),
+       ox = Hx(5312),
+       fx = Hx(5307),
+       cx = Hx(9076),
+       Tx = Hx(9060);
+     async function px(xx) {
+       const Ex = await (0, Bx.loadPageShaderPackCompiler)();
+       if (null === Ex) return {
+         kind: "failed",
+         reason: "compiler"
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L57-L89` → after: `L23-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L23-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/181.js#L23-L26) · [Before (L57-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/181.js#L57-L89)

```diff
-     async function Ur() {
-       const rr = (0, dr.c)(),
-         {
-           verb: Wr,
-           title: or
-         } = await async function(rr) {
-           var Wr;
-           const or = "Playing";
-           if ((0, Vr.E)(rr)) return {
-             verb: or,
-             title: "Bloxd"
-           };
-           const mr = (0, Xr.k)(rr);
-           var xr;
-           if (null !== mr) return {
-             verb: null !== (xr = Nr[rr]) && void 0 !== xr ? xr : Br[mr.type],
- ... (17 more removed lines; see GitHub link above)
+       const Hx = await hx(xx, Ex);
+       return "failed" === Hx.kind ? Hx : await (0, cx.saveShaderPack)(Hx.stored, Ex) ? ((0, fx.i)(), Hx) : {
+         kind: "failed",
+         reason: "save"
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L92-L102` → after: `L29-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L29-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/181.js#L29-L34) · [Before (L92-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/181.js#L92-L102)

```diff
-     var zr = or(260);
-     class Dr {
-       constructor(rr, Wr, or) {
-         this.fetchCount = rr, this.subscribeToCount = Wr, this.onChange = or, this.count = null
-       }
-       async start() {
-         this.subscribeToCount((rr => {
-           this.set(rr)
-         })).catch((rr => {
-           console.error("Failed to follow the Discord Activity's participants:", rr)
-         }));
+     async function hx(xx, Ex) {
+       const Hx = await async function(xx) {
+         let {
+           packId: Ex,
+           sourceHash: Hx
+         } = xx;
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L104-L105` → after: `L36-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L36-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/181.js#L36-L43) · [Before (L104-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/181.js#L104-L105)

```diff
-           const rr = await this.fetchCount();
-           null === this.count && (this.count = rr)
+           const xx = await fetch(`${vx.clientSideServerUrls.s3Url}/${(0,Kx.R)(Ex,Hx)}`, {
+             headers: {
+               Accept: "application/json"
+             }
+           });
+           if (!xx.ok) return console.error(`Failed to download shader pack ${Ex} (${xx.status})`), null;
+           const rx = await xx.json();
+           return "object" !== typeof rx || null === rx ? (console.error(`Shader pack ${Ex}'s source isn't an object`), null) : rx
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L107` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/181.js#L45) · [Before (L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/181.js#L107)

```diff
-           console.error("Failed to get the Discord Activity's participants:", rr)
+           return console.error(`Failed to download shader pack ${Ex}`, rx), null
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L109-L114` → after: `L47-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L47-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/181.js#L47-L82) · [Before (L109-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/181.js#L109-L114)

```diff
-       }
-       getCount() {
-         return this.count
-       }
-       set(rr) {
-         rr !== this.count && (this.count = rr, this.onChange())
+       }(xx);
+       if (null === Hx) return {
+         kind: "failed",
+         reason: "download"
+       };
+       const {
+         apiVersion: Bx,
+         keepCircleShadows: fx
+       } = Hx;
+       if (!(0, ox.f)(Bx)) return {
+         kind: "failed",
+         reason: "apiVersion"
+       };
+       const px = (0, rx.y)(Hx.files);
+       if ("string" === typeof px) return console.error(`A listed shader pack breaks the pack rules: ${px}`), {
+         kind: "failed",
+ ... (20 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L117-L156` → after: `L85-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L85-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/181.js#L85-L111) · [Before (L117-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/181.js#L117-L156)

```diff
-     var pr = or(2220);
-     class Kr {
-       constructor(rr) {
-         this.discordSdk = rr
-       }
-       async getSkus() {
-         const {
-           skus: rr
-         } = await (0, pr.g)("getSkus", this.discordSdk.commands.getSkus()), Wr = Sr.h.get().getCurrentLanguageCode();
-         return rr.map((rr => {
-           let {
-             id: or,
-             price: xr
-           } = rr;
-           return {
-             id: or,
- ... (24 more removed lines; see GitHub link above)
+   },
+   9060: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       b: () => Tx,
+       c: () => Px,
+       g: () => px
+     });
+     var Kx = Hx(5283),
+       rx = Hx(9069),
+       vx = Hx(9076),
+       Bx = Hx(5339),
+       ox = Hx(776);
+     const fx = 100,
+       cx = ["Not implemented as constant expression", "invalid `switch` case selector value"];
+ 
+     function Tx(xx) {
+ ... (11 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L159-L179` → after: `L114-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L114-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/181.js#L114-L163) · [Before (L159-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/181.js#L159-L179)

```diff
-     var Lr = function(rr) {
-         return rr.APPLICATION_COMMANDS = "applications.commands", rr.IDENTIFY = "identify", rr.GUILDS = "guilds", rr.READ_DM_CHANNELS = "dm_channels.read", rr.WRITE_ACTIVITIES = "rpc.activities.write", rr
-       }(Lr || {}),
-       lr = function(rr) {
-         return rr[rr.PLAYING = 0] = "PLAYING", rr
-       }(lr || {});
-     class Qr {
-       constructor(rr) {
-         this.discordSdk = rr, this.guildNameCache = {}, this.startTime = Date.now(), this.cachedAccessToken = null, this.activityUpdateId = 0, this.authenticatedAccessToken = null, this.presence = null, this.participants = new Dr((async () => {
-           const {
-             participants: rr
-           } = await (0, pr.g)("getActivityInstanceConnectedParticipants", this.discordSdk.commands.getActivityInstanceConnectedParticipants());
-           return rr.length
-         }), (rr => (0, pr.g)("subscribe", this.discordSdk.subscribe("ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE", (Wr => {
-           let {
-             participants: or
- ... (5 more removed lines; see GitHub link above)
+ 
+     function px(xx, Ex, Hx) {
+       let Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, ox.z)();
+       return hx(xx, xx.Zk(Ex, (0, Bx.shaderPackTextures)()), Hx, Kx)
+     }
+     async function hx(xx, Ex, Hx, rx) {
+       if (Ex.errors.length > 0) return Zx(xx, Ex.errors, Ex);
+       const vx = await
+       function(xx) {
+         return (0, ox.e)(xx, "validate the shader pack")
+       }(rx);
+       if (!vx) return null;
+       if (void 0 !== Hx && (0, Kx.n)(Hx)) return Zx(xx, [], Ex);
+       const Bx = await async function(xx) {
+         try {
+           return await xx.requestDevice()
+ ... (34 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L181-L243` → after: `L165-L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L165-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/181.js#L165-L177) · [Before (L181-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/181.js#L181-L243)

```diff
-       static async setup() {
-         console.log("Setting up Discord SDK with client id", gr.c.discordClientID);
-         const rr = new mr.b(gr.c.discordClientID, {
-           disableConsoleLogOverride: !0
-         });
-         let Wr = !1;
-         setTimeout((() => {
-           Wr || (console.warn("Discord SDK took too long to initialize"), (0, Zr.reloadBloxd)())
-         }), 15e3), await rr.ready(), Wr = !0;
-         const or = new Qr(rr);
-         return or.isMobilePlatform() ? (or.applyDiscordSafeAreaNotch(), window.addEventListener("resize", (() => {
-           or.applyDiscordSafeAreaNotch()
-         }))) : await or.encourageHardwareAcceleration(), or
-       }
-       async encourageHardwareAcceleration() {
-         try {
- ... (47 more removed lines; see GitHub link above)
+     }
+     async function Px(xx, Ex) {
+       var Hx, Kx;
+       let fx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => Ex.Zk((0, vx.storedShaderPackFiles)(xx), (0, Bx.shaderPackTextures)());
+       if (!(0, vx.shaderPackNeedsCheck)(xx, Ex) || (0, vx.isOtherApiVersion)(xx) || null !== (Hx = xx.validation) && void 0 !== Hx && Hx.failedInGame) return xx;
+       const cx = await hx(Ex, fx(), (0, rx.shippedPresetOf)(xx), (0, ox.z)());
+       if (!cx) return xx;
+       const Tx = !1 === (null === (Kx = xx.validation) || void 0 === Kx ? void 0 : Kx.ok) && !xx.validation.fromRecheck,
+         px = {
+           ...xx,
+           validation: Tx ? cx : {
+             ...cx,
+             fromRecheck: !0
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L245-L388` → after: `L179-L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L179-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/181.js#L179-L190) · [Before (L245-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/181.js#L245-L388)

```diff
-         })).catch((Wr => {
-           console.error(`Failed to update Discord activity rich presence with description="${rr}":`, Wr)
-         }))
-       }
-       async invite(rr, Wr) {
-         try {
-           return await (0, pr.g)("openInviteDialog", this.discordSdk.commands.openInviteDialog()), "dialog"
-         } catch (mr) {
-           console.log("Discord's invite dialog didn't open, so sharing a link instead:", mr)
-         }
-         const {
-           success: or
-         } = await (0, pr.g)("shareLink", this.discordSdk.commands.shareLink({
-           message: Wr,
-           custom_id: null !== rr && void 0 !== rr ? rr : void 0
-         }));
- ... (128 more removed lines; see GitHub link above)
+         };
+       return await (0, vx.replaceShaderPack)(xx, px, Ex) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), px
+     }
+ 
+     function Zx(xx, Ex, Hx) {
+       return {
+         headerVersion: (0, vx.pageShaderPackValidationVersion)(xx),
+         ok: 0 === Ex.length,
+         errors: Ex.slice(0, fx),
+         moreErrors: Math.max(0, Ex.length - fx),
+         offInStrict: Hx.offInStrict,
+         warnings: Hx.warnings
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/182.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/182.js` (24 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914)

#### 1. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L4-L3980` → after: `L4-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L4-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/182.js#L4-L34) · [Before (L4-L3980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/182.js#L4-L3980)

```diff
-   8960: (rr, Wr, or) => {
-     or.d(Wr, {
-       b: () => tV,
-       d: () => rm,
-       h: () => DZ,
-       i: () => io
-     });
-     var mr = {};
-     or.r(mr), or.d(mr, {
-       b: () => Im,
-       j: () => qm,
-       f: () => Jm,
-       n: () => fm,
-       q: () => Am,
-       r: () => Sx,
-       z: () => hm,
- ... (3961 more removed lines; see GitHub link above)
+   9076: (xx, Ex, Hx) => {
+     Hx.r(Ex), Hx.d(Ex, {
+       forgetOwnShaderPack: () => ax,
+       forgetShaderPackActiveHint: () => Vx,
+       isOtherApiVersion: () => Fx,
+       isShaderPackActive: () => wx,
+       loadOwnShaderPack: () => ux,
+       pageShaderPackValidationVersion: () => Xx,
+       reconcileStoredShaderPackHint: () => gx,
+       removeShaderPack: () => Qx,
+       removeShaderPackIf: () => nx,
+       replaceShaderPack: () => tx,
+       restoreOwnShaderPack: () => Gx,
+       saveShaderPack: () => Sx,
+       saveShaderPackIfNone: () => Rx,
+       shaderPackNeedsCheck: () => qx,
+ ... (15 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L3983-L4126` → after: `L37-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L37-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/182.js#L37-L43) · [Before (L3983-L4126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/182.js#L3983-L4126)

```diff
-       let mr = 0;
-       for (let xr = 0; xr < or; xr++) {
-         const or = rr[Wr + xr];
-         if (void 0 === or) break;
-         mr += or * 16 ** xr
-       }
-       return mr
-     }
- 
-     function vo(rr) {
-       const Wr = [];
-       for (let or = 0; or < rr.length; or++) {
-         let mr = Number(rr[or]);
-         for (let rr = 0; mr || rr < Wr.length; rr++) mr += 10 * (Wr[rr] || 0), Wr[rr] = mr % 16, mr = (mr - Wr[rr]) / 16
-       }
-       return Wr
- ... (128 more removed lines; see GitHub link above)
+       return {
+         manifest: xx.manifest,
+         files: (0, Kx.C)(xx.files),
+         validation: Ex,
+         ...Hx && {
+           listing: Hx
+         }
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L4205-L4209` → after: `L48-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L48-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/182.js#L48-L51) · [Before (L4205-L4209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/182.js#L4205-L4209)

```diff
-       const Wr = uW().transform((Wr => {
-         const or = rr.safeParse(Wr);
-         return or.success ? or.data : rr._def.defaultValue()
-       }));
-       return Wr.overlayType = rr, Wr
+       return Object.keys(xx.files).map((Ex => ({
+         path: Ex,
+         source: xx.files[Ex]
+       })))
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L4211-L5166` → after: `L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/182.js#L53) · [Before (L4211-L5166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/182.js#L4211-L5166)

```diff
-     const xm = bo.object({
-         image_url: bo.string()
-       }).describe('Response for "INITIATE_IMAGE_UPLOAD" Command'),
-       Vm = bo.object({
-         mediaUrl: bo.string().max(1024)
-       }).describe('Request for "OPEN_SHARE_MOMENT_DIALOG" Command'),
-       Zm = bo.object({
-         access_token: bo.union([bo.string(), bo.null()]).optional()
-       }).describe('Request for "AUTHENTICATE" Command'),
-       dm = bo.object({
-         access_token: bo.string(),
-         user: bo.object({
-           username: bo.string(),
-           discriminator: bo.string(),
-           id: bo.string(),
-           avatar: bo.union([bo.string(), bo.null()]).optional(),
- ... (940 more removed lines; see GitHub link above)
+     let jx = Promise.resolve();
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L5169-L5244` → after: `L56-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L56-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/182.js#L56-L57) · [Before (L5169-L5244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/182.js#L5169-L5244)

```diff
-       let {
-         cmd: Wr,
-         data: or
-       } = rr;
-       switch (Wr) {
-         case fm.AUTHORIZE:
-           return Fx.parse(or);
-         case fm.CAPTURE_SHORTCUT:
-           return hx.parse(or);
-         case fm.ENCOURAGE_HW_ACCELERATION:
-           return vx.parse(or);
-         case fm.GET_CHANNEL:
-           return Ax.parse(or);
-         case fm.GET_CHANNELS:
-           return fx.parse(or);
-         case fm.GET_CHANNEL_PERMISSIONS:
- ... (60 more removed lines; see GitHub link above)
+       const Ex = jx.then(xx);
+       return jx = Ex.catch((() => {})), Ex
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L5266-L5276` → after: `L60-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L60-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/182.js#L60-L64) · [Before (L5266-L5276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/182.js#L5266-L5276)

```diff
-     function sx(rr) {
-       const Wr = Yx.parse(rr);
-       return null != Wr.evt ? Wr.evt === Ux ? px.parse(Wr) : function(rr) {
-         const Wr = rr.evt;
-         if (!(Wr in zx)) throw new Error(`Unrecognized event type ${rr.evt}`);
-         return lx[Wr].payload.parse(rr)
-       }(Lx.parse(Wr)) : function(rr) {
-         return Object.assign(Object.assign({}, rr), {
-           data: ux(rr)
-         })
-       }(Hx.passthrough().parse(Wr))
+     function Sx(xx, Ex) {
+       return Yx((async () => {
+         const Hx = await Ax(xx, Ex);
+         return Hx && void 0 === xx.preset && await vx.h.removeItem(px), Hx
+       }))
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L5279-L5292` → after: `L67-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L67-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/182.js#L67-L71) · [Before (L5279-L5292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/182.js#L5279-L5292)

```diff
-     function yx(rr, Wr, or) {
-       let mr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {};
-       const xr = wm.extend({
-         cmd: Lo(Wr),
-         data: or
-       });
-       return async or => {
-         const Vr = await rr({
-           cmd: Wr,
-           args: or,
-           transfer: mr(or)
-         });
-         return xr.parse(Vr).data
-       }
+     function dx(xx, Ex) {
+       return Yx((async () => {
+         const Hx = await (0, cx.g)(!0);
+         return !(null !== Hx && void 0 === Hx.preset && !await vx.h.setItem(px, Hx)) && (null === xx ? (await bx(), !0) : Ax(xx, Ex))
+       }))
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L5296-L5309` → after: `L75-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L75-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/182.js#L75-L79) · [Before (L5296-L5309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/182.js#L5296-L5309)

```diff
-       let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
-       const or = Cm[rr].response,
-         mr = wm.extend({
-           cmd: Lo(rr),
-           data: or
-         });
-       return or => async xr => {
-         const Vr = await or({
-           cmd: rr,
-           args: xr,
-           transfer: Wr(xr)
-         });
-         return mr.parse(Vr).data
-       }
+       return Yx((async () => {
+         var Ex;
+         const Hx = null !== (Ex = await vx.h.getItem(px)) && void 0 !== Ex ? Ex : null;
+         return null !== Hx && await Ax(Hx, xx) ? (await vx.h.removeItem(px), Hx) : null
+       }))
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L5311-L5400` → after: `L81-L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L81-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/182.js#L81-L83) · [Before (L5311-L5400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/182.js#L5311-L5400)

```diff
-     const Px = rr => yx(rr, fm.AUTHORIZE, Fx),
-       jx = rr => yx(rr, fm.CAPTURE_LOG, Qx),
-       rV = rr => yx(rr, fm.ENCOURAGE_HW_ACCELERATION, vx),
-       WV = rr => yx(rr, fm.GET_CHANNEL, Ax),
-       oV = rr => yx(rr, fm.GET_ENTITLEMENTS_EMBEDDED, Gx),
-       mV = rr => yx(rr, fm.GET_SKUS_EMBEDDED, bx),
-       xV = rr => yx(rr, fm.GET_CHANNEL_PERMISSIONS, Mx),
-       VV = rr => yx(rr, fm.GET_PLATFORM_BEHAVIORS, qx),
-       ZV = rr => yx(rr, fm.OPEN_EXTERNAL_LINK, Jx),
-       dV = rr => yx(rr, fm.OPEN_INVITE_DIALOG, Qx);
-     Im.OE({
-       state: !0,
-       state_url: !0,
-       details: !0,
-       details_url: !0,
-       timestamps: !0,
- ... (74 more removed lines; see GitHub link above)
+     async function ux() {
+       var xx;
+       return null !== (xx = await vx.h.getItem(px)) && void 0 !== xx ? xx : null
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L5411-L5624` → after: `L86-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L86-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/182.js#L86-L89) · [Before (L5411-L5624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/182.js#L5411-L5624)

```diff
-     function cV(rr, Wr, or) {
-       if (wV.randomUUID && !Wr && !rr) return wV.randomUUID();
-       const mr = (rr = rr || {}).random ?? rr.rng?.() ?? function() {
-         if (!OV) {
-           if ("undefined" === typeof crypto || !crypto.getRandomValues) throw new Error("crypto.getRandomValues() not supported. See https://github.com/uuidjs/uuid#getrandomvalues-not-supported");
-           OV = crypto.getRandomValues.bind(crypto)
-         }
-         return OV(kV)
-       }();
-       if (mr.length < 16) throw new Error("Random bytes length must be >= 16");
-       return mr[6] = 15 & mr[6] | 64, mr[8] = 63 & mr[8] | 128,
-         function(rr) {
-           let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-           return (hV[rr[Wr + 0]] + hV[rr[Wr + 1]] + hV[rr[Wr + 2]] + hV[rr[Wr + 3]] + "-" + hV[rr[Wr + 4]] + hV[rr[Wr + 5]] + "-" + hV[rr[Wr + 6]] + hV[rr[Wr + 7]] + "-" + hV[rr[Wr + 8]] + hV[rr[Wr + 9]] + "-" + hV[rr[Wr + 10]] + hV[rr[Wr + 11]] + hV[rr[Wr + 12]] + hV[rr[Wr + 13] … [truncated]
-         }(mr)
-     }
- ... (198 more removed lines; see GitHub link above)
+     function ax() {
+       return Yx((async () => {
+         await vx.h.removeItem(px)
+       }))
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L5640-L5649` → after: `L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/182.js#L93) · [Before (L5640-L5649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/182.js#L5640-L5649)

```diff
-       var or, mr, xr, Vr, Zr, dr, Rr, gr, Xr = rr.constructor,
-         nr = Xr.precision;
-       if (!rr.s || !Wr.s) return Wr.s || (Wr = new Xr(rr)), vV ? RZ(Wr, nr) : Wr;
-       if (Rr = rr.d, gr = Wr.d, Zr = rr.e, xr = Wr.e, Rr = Rr.slice(), Vr = Zr - xr) {
-         for (Vr < 0 ? (mr = Rr, Vr = -Vr, dr = gr.length) : (mr = gr, xr = Zr, dr = Rr.length), Vr > (dr = (Zr = Math.ceil(nr / 7)) > dr ? Zr + 1 : dr + 1) && (Vr = dr, mr.length = 1), mr.reverse(); Vr--;) mr.push(0);
-         mr.reverse()
-       }
-       for ((dr = Rr.length) - (Vr = gr.length) < 0 && (Vr = dr, mr = gr, gr = Rr, Rr = mr), or = 0; Vr;) or = (Rr[--Vr] = Rr[Vr] + gr[Vr] + or) / YV | 0, Rr[Vr] %= YV;
-       for (or && (Rr.unshift(or), ++xr), dr = Rr.length; 0 == Rr[--dr];) Rr.pop();
-       return Wr.d = Rr, Wr.e = xr, vV ? RZ(Wr, nr) : Wr
+       return Yx((async () => null === await (0, cx.g)(!0) && Ax(xx, Ex)))
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L5653` → after: `L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/182.js#L97) · [Before (L5653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/182.js#L5653)

```diff
-       if (rr !== ~~rr || rr < Wr || rr > or) throw Error(JV + rr)
+       return Yx((async () => JSON.stringify(await (0, cx.g)()) === JSON.stringify(xx) && (null === Ex ? (await bx(), !0) : Ax(Ex, Hx))))
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L5655-L5884` → after: `L99-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L99-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/182.js#L99-L101) · [Before (L5655-L5884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/182.js#L5655-L5884)

```diff
- 
-     function rZ(rr) {
-       var Wr, or, mr, xr = rr.length - 1,
-         Vr = "",
-         Zr = rr[0];
-       if (xr > 0) {
-         for (Vr += Zr, Wr = 1; Wr < xr; Wr++)(or = 7 - (mr = rr[Wr] + "").length) && (Vr += VZ(or)), Vr += mr;
-         (or = 7 - (mr = (Zr = rr[Wr]) + "").length) && (Vr += VZ(or))
-       } else if (0 === Zr) return "0";
-       for (; Zr % 10 === 0;) Zr /= 10;
-       return Vr + Zr
-     }
-     iV.absoluteValue = iV.abs = function() {
-       var rr = new this.constructor(this);
-       return rr.s && (rr.s = 1), rr
-     }, iV.comparedTo = iV.cmp = function(rr) {
- ... (214 more removed lines; see GitHub link above)
+     async function Ax(xx, Ex) {
+       const Hx = await vx.h.setItem(cx.e, xx);
+       return Hx && Ix(xx, Ex), Hx
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L5886-L5889` → after: `L103-L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L103-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/182.js#L103-L104) · [Before (L5886-L5889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/182.js#L5886-L5889)

```diff
- 
-     function mZ(rr) {
-       for (var Wr = 7 * rr.e, or = rr.d[0]; or >= 10; or /= 10) Wr++;
-       return Wr
+     async function bx() {
+       await vx.h.removeItem(cx.e), (0, ox.g)(null)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L5892-L5894` → after: `L107-L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L107-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/182.js#L107-L108) · [Before (L5892-L5894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/182.js#L5892-L5894)

```diff
-     function xZ(rr, Wr, or) {
-       if (Wr > rr.LN10.sd()) throw vV = !0, or && (rr.precision = or), Error(MV + "LN10 precision limit exceeded");
-       return RZ(new rr(rr.LN10), Wr)
+     function Qx() {
+       return Yx(bx)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L5898-L5899` → after: `L112-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L112-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/182.js#L112-L115) · [Before (L5898-L5899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/182.js#L5898-L5899)

```diff
-       for (var Wr = ""; rr--;) Wr += "0";
-       return Wr
+       return Yx((async () => {
+         const Ex = await (0, cx.g)(!0);
+         return !(null === Ex || !xx(Ex)) && (await bx(), !0)
+       }))
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L5903-L5916` → after: `L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/182.js#L119) · [Before (L5903-L5916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/182.js#L5903-L5916)

```diff
-       var or, mr, xr, Vr, Zr, dr, Rr, gr, Xr, nr = 1,
-         Sr = rr,
-         Er = Sr.d,
-         Br = Sr.constructor,
-         Nr = Br.precision;
-       if (Sr.s < 1) throw Error(MV + (Sr.s ? "NaN" : "-Infinity"));
-       if (Sr.eq(eV)) return new Br(0);
-       if (null == Wr ? (vV = !1, gr = Nr) : gr = Wr, Sr.eq(10)) return null == Wr && (vV = !0), xZ(Br, gr);
-       if (gr += 10, Br.precision = gr, mr = (or = rZ(Er)).charAt(0), Vr = mZ(Sr), !(Math.abs(Vr) < 15e14)) return Rr = xZ(Br, gr + 2, Nr).times(Vr + ""), Sr = ZZ(new Br(mr + "." + or.slice(1)), gr - 10).plus(Rr), Br.precision = Nr, null == Wr ? (vV = !0, RZ(Sr, Nr)) : Sr;
-       for (; mr < 7 && 1 != mr || 1 == mr && or.charAt(1) > 3;) mr = (or = rZ((Sr = Sr.times(rr)).d)).charAt(0), nr++;
-       for (Vr = mZ(Sr), mr > 1 ? (Sr = new Br("0." + or), Vr++) : Sr = new Br(mr + "." + or.slice(1)), dr = Zr = Sr = WZ(Sr.minus(eV), Sr.plus(eV), gr), Xr = RZ(Sr.times(Sr), gr), xr = 3;;) {
-         if (Zr = RZ(Zr.times(Xr), gr), rZ((Rr = dr.plus(WZ(Zr, new Br(xr), gr))).d).slice(0, gr) === rZ(dr.d).slice(0, gr)) return dr = dr.times(2), 0 !== Vr && (dr = dr.plus(xZ(Br, gr + 2, Nr).times(Vr + ""))), dr = WZ(dr, new Br(nr), gr), Br.precision = Nr, null == Wr ? (vV = ! … [truncated]
-         dr = Rr, xr += 2
-       }
+       return "active" === Dx(xx, Ex).kind
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L5920-L5941` → after: `L123-L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L123-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/182.js#L123-L151) · [Before (L5920-L5941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/182.js#L5920-L5941)

```diff
-       var or, mr, xr;
-       for ((or = Wr.indexOf(".")) > -1 && (Wr = Wr.replace(".", "")), (mr = Wr.search(/e/i)) > 0 ? (or < 0 && (or = mr), or += +Wr.slice(mr + 1), Wr = Wr.substring(0, mr)) : or < 0 && (or = Wr.length), mr = 0; 48 === Wr.charCodeAt(mr);) ++mr;
-       for (xr = Wr.length; 48 === Wr.charCodeAt(xr - 1);) --xr;
-       if (Wr = Wr.slice(mr, xr)) {
-         if (xr -= mr, or = or - mr - 1, rr.e = HV(or / 7), rr.d = [], mr = (or + 1) % 7, or < 0 && (mr += 7), mr < xr) {
-           for (mr && rr.d.push(+Wr.slice(0, mr)), xr -= 7; mr < xr;) rr.d.push(+Wr.slice(mr, mr += 7));
-           mr = 7 - (Wr = Wr.slice(mr)).length
-         } else mr -= xr;
-         for (; mr--;) Wr += "0";
-         if (rr.d.push(+Wr), vV && (rr.e > yV || rr.e < -yV)) throw Error(qV + or)
-       } else rr.s = 0, rr.e = 0, rr.d = [0];
-       return rr
-     }
- 
-     function RZ(rr, Wr, or) {
-       var mr, xr, Vr, Zr, dr, Rr, gr, Xr, nr = rr.d;
- ... (6 more removed lines; see GitHub link above)
+       var Hx;
+       if (null === xx) return {
+         kind: "none",
+         reason: "nothingStored"
+       };
+       if ((0, Bx.e)(xx)) return {
+         kind: "active"
+       };
+       if (Fx(xx)) return {
+         kind: "none",
+         reason: "otherApiVersion"
+       };
+       if (!1 === (null === (Hx = xx.validation) || void 0 === Hx ? void 0 : Hx.ok) && (xx.validation.failedInGame || !xx.validation.fromRecheck)) return {
+         kind: "none",
+         reason: "failedWhenLoaded"
+       };
+ ... (13 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L5958-L5982` → after: `L155-L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L155-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/182.js#L155-L156) · [Before (L5958-L5982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/182.js#L5958-L5982)

```diff
-     function gZ(rr, Wr) {
-       var or, mr, xr, Vr, Zr, dr, Rr, gr, Xr, nr, Sr = rr.constructor,
-         Er = Sr.precision;
-       if (!rr.s || !Wr.s) return Wr.s ? Wr.s = -Wr.s : Wr = new Sr(rr), vV ? RZ(Wr, Er) : Wr;
-       if (Rr = rr.d, nr = Wr.d, mr = Wr.e, gr = rr.e, Rr = Rr.slice(), Zr = gr - mr) {
-         for ((Xr = Zr < 0) ? (or = Rr, Zr = -Zr, dr = nr.length) : (or = nr, mr = gr, dr = Rr.length), Zr > (xr = Math.max(Math.ceil(Er / 7), dr) + 2) && (Zr = xr, or.length = 1), or.reverse(), xr = Zr; xr--;) or.push(0);
-         or.reverse()
-       } else {
-         for ((Xr = (xr = Rr.length) < (dr = nr.length)) && (dr = xr), xr = 0; xr < dr; xr++)
-           if (Rr[xr] != nr[xr]) {
-             Xr = Rr[xr] < nr[xr];
-             break
-           } Zr = 0
-       }
-       for (Xr && (or = Rr, Rr = nr, nr = or, Wr.s = -Wr.s), dr = Rr.length, xr = nr.length - dr; xr > 0; --xr) Rr[dr++] = 0;
-       for (xr = nr.length; xr > Zr;) {
- ... (9 more removed lines; see GitHub link above)
+     function Fx(xx) {
+       return !(0, rx.f)(xx.manifest.apiVersion)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L5985-L5989` → after: `L159-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L159-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/182.js#L159-L160) · [Before (L5985-L5989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/182.js#L5985-L5989)

```diff
-     function XZ(rr, Wr, or) {
-       var mr, xr = mZ(rr),
-         Vr = rZ(rr.d),
-         Zr = Vr.length;
-       return Wr ? (or && (mr = or - Zr) > 0 ? Vr = Vr.charAt(0) + "." + Vr.slice(1) + VZ(mr) : Zr > 1 && (Vr = Vr.charAt(0) + "." + Vr.slice(1)), Vr = Vr + (xr < 0 ? "e" : "e+") + xr) : xr < 0 ? (Vr = "0." + VZ(-xr - 1) + Vr, or && (mr = or - Zr) > 0 && (Vr += VZ(mr))) : xr >= Zr … [truncated]
+     function Xx(xx) {
+       return hx ??= xx.Rk((0, Tx.shaderPackTextures)()), hx
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L5993` → after: `L164-L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L164-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/182.js#L164-L165) · [Before (L5993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/182.js#L5993)

```diff
-       if (rr.length > Wr) return rr.length = Wr, !0
+       var Hx;
+       return (null === (Hx = xx.validation) || void 0 === Hx ? void 0 : Hx.headerVersion) !== Xx(Ex)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L5997-L6007` → after: `L169-L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L169-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/182.js#L169-L172) · [Before (L5997-L6007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/182.js#L5997-L6007)

```diff
-       if (!rr || "object" !== typeof rr) throw Error(MV + "Object expected");
-       var Wr, or, mr, xr = ["precision", 1, IV, "rounding", 0, 8, "toExpNeg", -1 / 0, 0, "toExpPos", 0, 1 / 0];
-       for (Wr = 0; Wr < xr.length; Wr += 3)
-         if (void 0 !== (mr = rr[or = xr[Wr]])) {
-           if (!(HV(mr) === mr && mr >= xr[Wr + 1] && mr <= xr[Wr + 2])) throw Error(JV + or + ": " + mr);
-           this[or] = mr
-         } if (void 0 !== (mr = rr[or = "LN10"])) {
-         if (mr != Math.LN10) throw Error(JV + or + ": " + mr);
-         this[or] = new this(mr)
-       }
-       return this
+       return Yx((async () => {
+         const Ex = await (0, cx.g)(!0);
+         (null !== xx || null !== Ex && null !== (0, Bx.f)(Ex)) && Ix(Ex, xx)
+       }))
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L6823-L6847` → after: `L175-L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L175-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/182.js#L175-L179) · [Before (L6823-L6847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/182.js#L6823-L6847)

```diff
-       function mo(rr) {
-         return "number" == typeof rr && rr > -1 && rr % 1 == 0 && rr <= mr
-       }
- 
-       function xo(rr) {
-         var Wr = typeof rr;
-         return !!rr && ("object" == Wr || "function" == Wr)
-       }
- 
-       function Vo(rr) {
-         return !!rr && "object" == typeof rr
-       }
- 
-       function Zo(rr) {
-         return "symbol" == typeof rr || Vo(rr) && jr.call(rr) == Dr
-       }
- ... (9 more removed lines; see GitHub link above)
+     function Vx() {
+       return Yx((async () => {
+         (0, ox.g)(null)
+       }))
+     }
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L6849-L6867` → after: `L181-L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L181-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/182.js#L181-L183) · [Before (L6849-L6867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/182.js#L6849-L6867)

```diff
-       function no(rr) {
-         return rr
-       }
-       rr.exports = function(rr, Wr, or) {
-         var mr, xr = ro(rr) || go(rr);
-         if (Wr = GW(Wr), null == or)
-           if (xr || xo(rr)) {
-             var Vr = rr.constructor;
-             or = xr ? ro(rr) ? new Vr : [] : oo(Vr) && xo(mr = mW(rr)) ? xW(mr) : {}
-           } else or = {};
-         return (xr ? Ir : OW)(rr, (function(rr, mr, xr) {
-           return Wr(or, rr, mr, xr)
-         })), or
-       }
-     }(pZ, pZ.exports));
-     "function" === typeof SuppressedError && SuppressedError;
- ... (3 more removed lines; see GitHub link above)
+     function Ix(xx, Ex) {
+       null !== xx && wx(xx, Ex) && !(0, fx.shaderPackPresetTestStopsForcing)(xx) ? (0, ox.g)(null !== (0, Bx.f)(xx) ? "builtIn" : "active") : (0, ox.g)(null)
+     }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/183.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/183.js` (21 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95)

#### 1. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/183.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/183.js#L4-L7)

```diff
-   8967: (rr, Wr, or) => {
-     or.r(Wr), or.d(Wr, {
-       BloxdMsnAccountSdk: () => nr,
-       MsnSdkAdaptor: () => Nr
+   11596: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       c: () => ox
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L9-L15` → after: `L8-L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L8-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/183.js#L8-L238) · [Before (L9-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/183.js#L9-L15)

```diff
-     var mr = or(1579),
-       xr = or(1310),
-       Vr = or(5824),
-       Zr = or(699),
-       dr = or(2072);
-     const Rr = "https://assets.msn.com/staticsb/statics/latest/msstart-games-sdk/msstart-v1.0.0-rc.23.min.js";
-     let gr = null;
+     var Kx = Hx(25),
+       rx = Hx(1391),
+       vx = Hx(9104),
+       Bx = Hx(1482);
+ 
+     function ox(xx) {
+       let {
+         note: Ex
+       } = xx;
+       const {
+         t: Hx
+       } = (0, rx.J)(), {
+         clientEscMenuOptions: ox
+       } = (0, Kx.j)(["clientEscMenuOptions"]);
+       return (0, Bx.jsx)(vx.d, {
+         label: Hx("touchSettings:actionButtons"),
+ ... (215 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L18-L44` → after: `L241-L344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L241-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/183.js#L241-L344) · [Before (L18-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/183.js#L18-L44)

```diff
-       return gr ??= async function() {
-         await (0, xr.b)(Rr, {}, !1);
-         for (let rr = 0; rr < 50 && !window.$msstart; rr++) await (0, Zr.L)(100)
-       }(), gr
-     }
-     class nr {
-       constructor() {}
-       static async setup() {
-         if (null !== (0, dr.d)()) return new nr;
-         try {
-           await Promise.race([Xr(), (0, Zr.L)(1e4).then((() => {
-             throw new Error("Not loaded after 10000ms")
-           }))])
-         } catch (rr) {
-           return console.error("MSN Play SDK failed to load, so MSN Play accounts are unavailable:", rr), null
-         }
- ... (11 more removed lines; see GitHub link above)
+       const {
+         t: xx
+       } = (0, Kx.J)();
+       return (0, Rx.jsx)(Tx.ab, {
+         className: "HudFixJoystickButton",
+         analyticsClick: {
+           id: "hud_layout.fix_joystick"
+         },
+         onClick: xx => {
+           const Ex = xx.currentTarget;
+           if (!Mx(Ex)) {
+             const xx = function(xx) {
+               var Ex, Hx;
+               const Kx = [xx.previousElementSibling, xx.nextElementSibling].find((xx => xx instanceof HTMLElement && xx.matches(Jx)));
+               return null !== (Ex = null !== Kx && void 0 !== Kx ? Kx : null === (Hx = xx.closest(".HudLayoutSidePanel, .HudFullScreenToolbar")) || void 0 === Hx ? void 0 : Hx.querySelector(`:is(${Jx}):not(.HudFixJoystickButton)`)) && void 0 !== Ex ? Ex : null
+             }(Ex);
+ ... (88 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L46-L50` → after: `L346-L372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L346-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/183.js#L346-L372) · [Before (L46-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/183.js#L46-L50)

```diff
-       }
-       async signIn() {
-         var rr;
-         return null !== (rr = (0, dr.d)()) && void 0 !== rr ? rr : await window.$msstart.signInAsync()
-       }
+       };
+ 
+     function fE(xx) {
+       let {
+         id: Ex,
+         hidden: Hx,
+         parked: Kx,
+         unslotted: rx = !1
+       } = xx;
+       return (0, Rx.jsx)("div", {
+         className: fx()("TopRightIcon", sx.s[Ex], {
+           HudPreviewGhost: Hx.has(Ex),
+           [Cx.d]: void 0 !== Kx,
+           [Cx.g]: rx
+         }),
+         ...oE(Kx),
+ ... (11 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L52-L89` → after: `L374-L565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L374-L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/183.js#L374-L565) · [Before (L52-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/183.js#L52-L89)

```diff
-     const Sr = 20,
-       Er = {
-         top: [{
-           width: 970,
-           height: 250
-         }, {
-           width: 728,
-           height: 90
-         }, {
-           width: 320,
-           height: 50
-         }],
-         right: [{
-           width: 300,
-           height: 600
-         }, {
- ... (22 more removed lines; see GitHub link above)
+ 
+     function cE(xx) {
+       let {
+         portraitPhone: Ex,
+         icons: Hx,
+         pinnedIcons: Kx,
+         hidden: vx,
+         moved: Bx,
+         trayState: ox
+       } = xx;
+       const cx = Ex ? (0, Cx.L)(Hx) : [],
+         Tx = Hx.filter((xx => "settings" === xx)),
+         px = Hx.filter((xx => "settings" !== xx && !cx.includes(xx))).reverse(),
+         hx = cx.length > 0 && "gone" === ox,
+         Px = [...Tx, ...hx ? ["tray"] : [], ...px].filter((xx => "tray" === xx || vx.has(xx) && !Bx.has(xx))),
+         Zx = xx => {
+ ... (176 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L92-L97` → after: `L568-L570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L568-L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/183.js#L568-L570) · [Before (L92-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/183.js#L92-L97)

```diff
-         leaderboard: {
-           1: ["right", "left"],
-           5: ["top", "left"]
-         },
-         square: {
-           1: []
+         P: {
+           icon: "crosshairs",
+           labelKey: "touchKeys:scope"
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L99-L100` → after: `L572-L574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L572-L574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/183.js#L572-L574) · [Before (L99-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/183.js#L99-L100)

```diff
-         skyscraper: {
-           2: []
+         X: {
+           icon: "feather-pointed",
+           labelKey: "touchKeys:fly"
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L103-L111` → after: `L585-L1103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L585-L1103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/183.js#L585-L1103) · [Before (L103-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/183.js#L103-L111)

```diff
-     class Nr extends mr.c {
-       constructor() {
-         super(), this.name = "msn", this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
-       }
-       static async setup() {
-         return await Xr(), new Nr
-       }
-       playVideoAd(rr, Wr) {
-         this.playVideoOrRewarded("video", rr, rr)
+ 
+     function dE(xx) {
+       let {
+         presence: Ex,
+         portraitPhone: Hx,
+         hidden: rx,
+         actionButtons: vx,
+         joystickFixed: Bx,
+         keysAbove: ox,
+         auraBar: Tx,
+         trayState: px,
+         moved: Px
+       } = xx;
+       const {
+         t: Zx
+       } = (0, Kx.J)(), {
+ ... (503 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L113-L114` → after: `L1105-L1155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R1105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L1105-L1155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/183.js#L1105-L1155) · [Before (L113-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/183.js#L113-L114)

```diff
-       playRewarded(rr, Wr) {
-         this.playVideoOrRewarded("rewarded", rr, Wr)
+     }
+ 
+     function qE(xx, Ex, Hx) {
+       let {
+         keysAbove: Kx
+       } = Hx;
+       const rx = [...xx.documentElement.classList].filter((xx => !nE.has(xx) && !DE.has(xx))),
+         vx = [...Ex.documentElement.classList].filter((xx => DE.has(xx))),
+         Bx = [bE, QE.hotbar, QE.hasShop, QE.hasBag, ...Object.values(AE.d)];
+       Kx && Bx.push(QE.keysAbove), Ex.documentElement.className = [...rx, ...Bx, ...vx].join(" ")
+     }
+     const gE = ["--notchTop", "--notchRight", "--notchBottom", "--notchLeft"],
+       VE = ["--ui-size"];
+ 
+     function IE(xx, Ex, Hx, Kx, rx) {
+       const vx = (0, Qx.E)(Hx, Kx, "joystick"),
+ ... (35 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L116-L119` → after: `L1157-L1235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R1157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L1157-L1235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/183.js#L1157-L1235) · [Before (L116-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/183.js#L116-L119)

```diff
-       canShowBloxdAd(rr) {
-         for (const Wr in Br)
-           if (rr.adId in Br[Wr]) return !1;
-         return !0
+     }
+ 
+     function kE(xx, Ex) {
+       const [Hx, Kx] = UE(xx, "hotbar", (Ex => {
+         const Hx = Hx => {
+           var Kx, rx;
+           return Ex((0, sx.E)(Hx, (0, sx.X)())), null !== (Kx = null === (rx = xx.querySelector(".HotBarGameItemsContainer")) || void 0 === rx ? void 0 : rx.getBoundingClientRect().width) && void 0 !== Kx ? Kx : 0
+         };
+         return [Hx(1), Hx(Qx.h)]
+       }));
+       return Hx <= 0 ? Qx.h : Math.min(Qx.h, Math.max(1, Math.floor(Kx / Hx / Ex + 1e-6) * Ex))
+     }
+     const ME = 3,
+       JE = .5,
+       eE = xx => xx.right - xx.left;
+     const mE = (xx, Ex) => Math.abs((0, zx.b)(xx).x - (0, zx.b)(Ex).x) + Math.abs((0, zx.b)(xx).y - (0, zx.b)(Ex).y) + Math.abs(eE(xx) - eE(Ex));
+ ... (63 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L121-L136` → after: `L1237-L1414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R1237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L1237-L1414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/183.js#L1237-L1414) · [Before (L121-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/183.js#L121-L136)

```diff
-       async renderBanner(rr) {
-         if (null !== this.currentlyShowingBannerPlacement) return void console.log(`AD ${(0,Vr.c)(rr)}: msn placement is already showing so not requesting`);
-         const Wr = Br[rr.adType][rr.adId];
-         if ((0, Zr.E)(Wr)) return void console.warn(`AD ${(0,Vr.c)(rr)}: no msn placement is configured for this bloxd placement so not showing any ad`);
-         const or = [];
-         for (const mr of Wr)
-           for (const rr of Er[mr])
-             if (rr.width <= window.innerWidth - 40 && rr.height <= window.innerHeight - 40) {
-               const Wr = {
-                 placement: mr,
-                 width: rr.width,
-                 height: rr.height
-               };
-               if (!or.some((rr => zr(Wr, rr)))) {
-                 or.push(Wr);
-                 break
+       return px !== ux && rx(ux), ux
+     }
+ 
+     function OE(xx, Ex, Hx, Kx) {
+       let [rx, vx, Bx] = xx;
+       const ox = {};
+       eE(Hx) > 0 && Math.abs(eE(Ex) - eE(Hx)) > JE && (ox.scale = Math.max(Qx.l, Math.min(Qx.h, Bx * eE(Ex) / eE(Hx))));
+       const fx = (0, zx.b)(Ex).x - (0, zx.b)(Hx).x,
+         cx = (0, zx.b)(Ex).y - (0, zx.b)(Hx).y;
+       return (Math.abs(fx) > JE || Math.abs(cx) > JE) && (ox.dx = rx + fx / Kx.width, ox.dy = vx + cx / Kx.height), void 0 === ox.scale && void 0 === ox.dx ? null : ox
+     }
+     let WE = 0;
+ 
+     function iE() {
+       return WE > 0
+     }
+ ... (162 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L138-L147` → after: `L1416-L1459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R1416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L1416-L1459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/183.js#L1416-L1459) · [Before (L138-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/183.js#L138-L147)

```diff
-             } if (or.length > 0) {
-           console.log(`AD ${(0,Vr.c)(rr)}: Attempting to show msn units: `, or);
-           const Wr = or.map((rr => `${rr.placement}:${rr.width}x${rr.height}`));
-           this.currentlyShowingBannerPlacement = {
-             placementId: (0, Vr.c)(rr),
-             renderPromise: window.$msstart.showDisplayAdsAsync(Wr).then((() => {
-               console.log(`AD ${(0,Vr.c)(rr)}: Successfully request msn banner ad`)
-             })).catch((Wr => {
-               console.log(`AD ${(0,Vr.c)(rr)}: Error while requesting msn banner ad`, Wr)
-             }))
+             }
+             const Sx = Hx.home;
+             let dx = !1;
+             const ux = xx => {
+                 dx = !1;
+                 let Kx = (0, zx.i)(xx.box, rx / cx, ox / cx, jx);
+                 const vx = Tx.width / 2;
+                 if (Bx && Math.abs((0, zx.b)(Hx.origin).x + Kx.x - vx) <= 8 / cx) {
+                   const Ex = vx - (0, zx.b)(Hx.origin).x,
+                     rx = (0, zx.i)(xx.box, Ex, Kx.y, jx);
+                   dx = Math.abs(rx.x - Ex) < .01, dx && (Kx = rx)
+                 }
+                 const fx = (0, zx.t)(Hx.from, Kx.x - xx.skew.x, Kx.y - xx.skew.y, Tx.width, Tx.height);
+                 Hx.to = CE(fx), Hx.anchor = xx, Ex(Hx.id, Hx.to)
+               },
+               Rx = (0, zx.i)(Sx.anchor.box, rx / cx, ox / cx, jx),
+ ... (28 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L149` → after: `L1461-L1493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R1461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L1461-L1493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/183.js#L1461-L1493) · [Before (L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/183.js#L149)

```diff
-         } else console.warn(`AD ${(0,Vr.c)(rr)}: couldn't find an msn unit that fit screen size`)
+         }
+       }
+     }
+     var xH = Hx(11640),
+       EH = Hx(11659),
+       HH = Hx(11662);
+     const KH = "<!DOCTYPE html><html><head></head><body></body></html>";
+ 
+     function rH(xx, Ex) {
+       return Object.keys(xx).filter((xx => xx !== Ex)).map((Ex => xx[Ex]))
+     }
+ 
+     function vH(xx) {
+       return xx.map((xx => {
+         let {
+           id: Ex,
+ ... (17 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L151-L152` → after: `L1495-L1510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R1495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L1495-L1510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/183.js#L1495-L1510) · [Before (L151-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/183.js#L151-L152)

```diff
-       async clearBanner(rr) {
-         null !== this.currentlyShowingBannerPlacement && (0, Vr.c)(rr) === this.currentlyShowingBannerPlacement.placementId && (console.log(`AD ${(0,Vr.c)(rr)}: Attempting to clear msn banner ads for banner`, rr), await this.clearAllBannerAds())
+       const Kx = xx => (0, zx.H)(Ex.filter((Ex => {
+           let {
+             id: Hx
+           } = Ex;
+           return xx(Hx)
+         })).map((xx => {
+           let {
+             box: Ex
+           } = xx;
+           return Ex
+         }))),
+         rx = {};
+       for (const ox of new Set(Ex.map((xx => xx.id)))) rx[ox] = Kx((xx => xx === ox));
+       for (const [ox, fx] of gx.q) {
+         const xx = Kx((xx => fx.has(xx)));
+         xx && (rx[ox] = xx)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L154` → after: `L1512-L1584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R1512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L1512-L1584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/183.js#L1512-L1584) · [Before (L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/183.js#L154)

```diff
-       async clearAllBannerAds() {
+       const vx = xx.querySelector(".TouchInventoryKeys"),
+         Bx = vx ? (0, zx.f)(vx.getBoundingClientRect()) : null;
+       return {
+         boxes: rx,
+         pieces: Ex,
+         pairHome: Bx
+       }
+     }
+ 
+     function oH(xx, Ex, Hx) {
+       const Kx = Ex.right - Ex.left,
+         rx = Ex.bottom - Ex.top;
+       return UE(xx, "cluster", (Ex => {
+         const vx = Hx => {
+             Ex(Hx);
+             const Kx = [...xx.querySelectorAll(`[${gx.f}]:not(.HudPreviewGhost)`)].filter((xx => gx.d.has(xx.getAttribute(gx.f)))).map((xx => (0, zx.f)(xx.getBoundingClientRect()))),
+ ... (57 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L156-L161` → after: `L1586-L1594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R1586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L1586-L1594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/183.js#L1586-L1594) · [Before (L156-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/183.js#L156-L161)

```diff
-           if (this.isCurrentlyClearingAllBanners) return;
-           this.isCurrentlyClearingAllBanners = !0, null !== this.currentlyShowingBannerPlacement && await this.currentlyShowingBannerPlacement.renderPromise, await window.$msstart.hideDisplayAdsAsync(), console.log("AD: Successfully cleared all msn banner ads")
-         } catch (rr) {
-           console.log("AD: Error while clearing all msn banner ads", rr)
-         } finally {
-           this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
+           Hx.open(), Hx.write(KH), Hx.close()
+         } catch {
+           const Hx = () => {
+             const Kx = xx.contentDocument;
+             "about:srcdoc" === (null === Kx || void 0 === Kx ? void 0 : Kx.URL) && "complete" === Kx.readyState && (xx.removeEventListener("load", Hx), Ex(Kx))
+           };
+           return xx.addEventListener("load", Hx), xx.srcdoc = KH, () => {
+             xx.removeEventListener("load", Hx)
+           }
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L164-L166` → after: `L1643-L1907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R1643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L1643-L1907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/183.js#L1643-L1907) · [Before (L164-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/183.js#L164-L166)

```diff
-       playVideoOrRewarded(rr, Wr, or) {
-         const mr = Wr => {
-           console.error(`AD: Error while playing MSN ${rr} ad: `, Wr), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), or()
+     }
+     const pH = ["Above", "Below", "Left", "Right"];
+ 
+     function hH(xx, Ex, Hx, Kx, rx) {
+       const vx = Hx[xx],
+         Bx = (vx.left + vx.right) / 2,
+         ox = (vx.top + vx.bottom) / 2,
+         fx = (7.5 * Ex.length + 14) / Kx,
+         cx = 18 / Kx,
+         Tx = {
+           Above: {
+             left: Bx - fx / 2,
+             top: vx.top - cx,
+             right: Bx + fx / 2,
+             bottom: vx.top
+           },
+ ... (249 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L168-L176` → after: `L1909-L1943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R1909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L1909-L1943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/183.js#L1909-L1943) · [Before (L168-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/183.js#L168-L176)

```diff
-         if (window.$msstart) {
-           console.log(`AD: Attempting to play MSN ${rr} ad`), document.getElementById("GenericVideoWrapper").style.display = "flex";
-           const or = async () => {
-             try {
-               const or = await window.$msstart.loadAdsAsync("rewarded" === rr),
-                 mr = await window.$msstart.showAdsAsync(or.instanceId);
-               this.clearAllBannerAds(), await mr.showAdsCompletedAsync, console.log(`AD: Successfully finished MSN ${rr} ad`), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), Wr()
-             } catch (or) {
-               mr(or)
+         return Kx(), Ex(), () => {
+           clearTimeout(Hx)
+         }
+       }), [kx, GE, Ux, ux, Jx, bE, lx]);
+       const QE = xx => ({
+         left: xx.left * Vx,
+         top: xx.top * Vx,
+         width: (xx.right - xx.left) * Vx,
+         height: (xx.bottom - xx.top) * Vx
+       });
+       return (0, Rx.jsx)("div", {
+         ref: Ax,
+         className: fx()("HudPreviewBox", {
+           Fill: Sx
+         }),
+         style: {
+ ... (19 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L179-L183` → after: `L2039-L2132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R2039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L2039-L2132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/183.js#L2039-L2132) · [Before (L179-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/183.js#L179-L183)

```diff
-           window.adStartSoPause(null, {
-             preventMovement: !0
-           }), or()
-         } else mr(`AD: Can't play MSN ${rr} ad because sdk is not loaded`)
-       }
+           return window.addEventListener("popstate", Hx), () => {
+             var Ex;
+             window.removeEventListener("popstate", Hx), !xx && null !== (Ex = window.history.state) && void 0 !== Ex && Ex[YH] && window.history.back()
+           }
+         }), [])
+       }(px), (0, rx.useEffect)((() => {
+         function xx(xx) {
+           "Escape" === xx.key && (xx.stopPropagation(), px())
+         }
+         return window.addEventListener("keydown", xx, !0), () => {
+           window.removeEventListener("keydown", xx, !0)
+         }
+       }), [px]);
+       const {
+         selected: jx
+       } = hx, Yx = (0, rx.useRef)(null), Sx = (0, rx.useRef)(null), [dx, Gx] = (0, rx.useState)(!1);
+ ... (78 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L187-L202` → after: `L2162-L3161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R2162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L2162-L3161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/183.js#L2162-L3161) · [Before (L187-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/183.js#L187-L202)

```diff
-       let Wr, or;
-       switch (rr.placement) {
-         case "top":
-           Wr = (window.innerWidth - rr.width) / 2, or = Sr;
-           break;
-         case "right":
-           Wr = window.innerWidth - rr.width - Sr, or = window.innerHeight / 2 - rr.height / 2 - 10;
-           break;
-         case "left":
-           Wr = Sr, or = window.innerHeight / 2 - rr.height / 2 - 10
-       }
-       return {
-         x1: Wr,
-         y1: or,
-         x2: Wr + rr.width,
-         y2: or + rr.height
+       let {
+         colour: Ex,
+         previewApi: Hx
+       } = xx;
+       const {
+         t: vx
+       } = (0, Kx.J)(), [Bx, ox] = (0, rx.useState)(null), fx = (0, rx.useRef)(null), cx = (0, rx.useRef)(), Tx = (0, rx.useRef)(!1), px = (0, rx.useCallback)((() => {
+         clearTimeout(cx.current), null !== fx.current && ((0, Qx.eb)(fx.current), fx.current = null)
+       }), []);
+       return (0, rx.useEffect)((() => px), [px]), (0, Rx.jsx)(dH.b, {
+         label: vx("hudLayout:keyColour"),
+         value: null !== Bx && void 0 !== Bx ? Bx : Ex,
+         swatches: GH.map((xx => ({
+           colour: xx.colour,
+           label: vx(`hudLayout:keyColour_${xx.name}`)
+         }))),
+ ... (984 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L206-L209` → after: `L3314-L3366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R3314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L3314-L3366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/183.js#L3314-L3366) · [Before (L206-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/183.js#L206-L209)

```diff
-     function zr(rr, Wr) {
-       const or = Ur(rr),
-         mr = Ur(Wr);
-       return !(or.x2 <= mr.x1 || mr.x2 <= or.x1 || or.y2 <= mr.y1 || mr.y2 <= or.y1)
+     function Bx(xx) {
+       let {
+         label: Ex,
+         value: Hx,
+         swatches: Kx,
+         customLabel: Bx,
+         onChange: ox
+       } = xx;
+       const fx = !Kx.some((xx => xx.colour === Hx));
+       return (0, vx.jsxs)("div", {
+         className: "SettingBox SettingsColourRow",
+         children: [(0, vx.jsx)("div", {
+           className: "SliderText",
+           children: Ex
+         }), (0, vx.jsxs)("div", {
+           className: "SettingsSwatches",
+ ... (37 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/184.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/184.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533)

#### 1. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/184.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/184.js#L4-L6)

```diff
-   8974: (rr, Wr, or) => {
-     or.r(Wr), or.d(Wr, {
-       GameDistributionSdkAdaptor: () => Vr
+   9140: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       encodeBinaryMessageWithMetricsCookies: () => rx
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L8-L65` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/184.js#L8-L11) · [Before (L8-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/184.js#L8-L65)

```diff
-     var mr = or(1579),
-       xr = or(1310);
-     class Vr extends mr.c {
-       constructor(rr) {
-         super(), this.setOnEndCb = rr, this.name = "gamedistribution"
-       }
-       static async setup() {
-         let rr;
-         let Wr;
-         return window.GD_OPTIONS = {
-           gameId: "b35b336d21654aa5a378480d13ed7225",
-           onEvent: or => {
-             const mr = () => {
-               Wr && (window.adCompleteSoResume(), Wr = !1), rr && (rr(), rr = null)
-             };
-             switch (or.name) {
- ... (42 more removed lines; see GitHub link above)
+     var Kx = Hx(3216);
+ 
+     function rx(xx) {
+       return Kx.h.toBuffer(xx)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/185.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/185.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/185.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/185.js#L4)

```diff
-   8977: (rr, Wr, or) => {
+   9154: (xx, Ex, Hx) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L6` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/185.js#L6-L8) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/185.js#L6)

```diff
-       CoolMathGamesSdkAdaptor: () => Vr
+       BloxdDiscordSDK: () => Yx,
+       DiscordLoginCancelledError: () => jx,
+       discordPopupTimeoutMs: () => Zx
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L8-L10` → after: `L10-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L10-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/185.js#L10-L22) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/185.js#L8-L10)

```diff
-     var mr = or(1579),
-       xr = or(1310);
-     class Vr extends mr.c {
+     var Kx = Hx(727),
+       rx = Hx(450),
+       vx = Hx(1331),
+       Bx = Hx(1342),
+       ox = Hx.n(Bx),
+       fx = Hx(1404),
+       cx = Hx(42),
+       Tx = Hx(735),
+       px = Hx(2321),
+       hx = Hx(1662),
+       Px = Hx(1407);
+     const Zx = 6e5;
+     class jx extends Error {
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L12-L16` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/185.js#L24) · [Before (L12-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/185.js#L12-L16)

```diff
-         super(), this.name = "coolmathgames", this.adBreakStartCallback = () => {
-           console.error("adBreakStartCallback not set")
-         }, this.adBreakCompleteCallback = () => {
-           console.error("adBreakCompleteCallback not set")
-         }, document.addEventListener("adBreakStart", this.doAdBreakStart.bind(this)), document.addEventListener("adBreakComplete", this.doAdBreakComplete.bind(this))
+         super(...arguments), this.name = vx.discordLoginCancelledErrorName
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L18-L21` → after: `L26-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L26-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/185.js#L26-L37) · [Before (L18-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/185.js#L18-L21)

```diff
-       doAdBreakStart() {
-         this.adBreakStartCallback();
-         const rr = document.getElementsByClassName("ads-popup");
-         for (const Wr of rr) Wr instanceof HTMLElement && (Wr.style.position = "fixed")
+     }
+     class Yx {
+       constructor() {
+         this.popupWindowPromise = null, this.popupWindowPromiseResolve = null, this.popupWindowPromiseReject = null, this.popupWindow = null, this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.bloxdDiscordRefreshTokenKey = "4PSIDTCPM", this.discordRedirect … [truncated]
+         const xx = new URL(this.discordRedirectUrl).origin;
+         window.addEventListener("message", (Ex => {
+           var Hx;
+           if (Ex.origin !== xx || "oauth_authentication_discord" !== (null === (Hx = Ex.data) || void 0 === Hx ? void 0 : Hx.type)) return;
+           if ("string" !== typeof Ex.data.code || !Ex.data.code) return void this.failPopup(new jx("Discord authentication was cancelled on Discord"));
+           const Kx = this.popupWindowPromiseResolve;
+           this.resetPopupState(), null === Kx || void 0 === Kx || Kx(Ex.data.code)
+         }))
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L23-L24` → after: `L39-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L39-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/185.js#L39-L40) · [Before (L23-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/185.js#L23-L24)

```diff
-       doAdBreakComplete() {
-         this.adBreakCompleteCallback()
+       resetPopupState() {
+         null !== this.popupWindowCheckInterval && window.clearInterval(this.popupWindowCheckInterval), null !== this.popupWindowTimeout && window.clearTimeout(this.popupWindowTimeout), this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.popupWindowPromiseRe … [truncated]
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L26-L27` → after: `L42-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L42-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/185.js#L42-L45) · [Before (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/185.js#L26-L27)

```diff
-       static async setup() {
-         return await (0, xr.b)("https://ajax.googleapis.com/ajax/libs/jquery/3.6.3/jquery.min.js"), await (0, xr.b)("https://www.coolmathgames.com/sites/default/files/cmg-ads.js"), new Vr
+       failPopup(xx) {
+         var Ex;
+         const Hx = this.popupWindowPromiseReject;
+         null === (Ex = this.popupWindow) || void 0 === Ex || Ex.close(), this.resetPopupState(), null === Hx || void 0 === Hx || Hx(xx)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L29-L36` → after: `L47-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L47-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/185.js#L47-L49) · [Before (L29-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/185.js#L29-L36)

```diff
-       playVideoAd(rr, Wr) {
-         this.adBreakStartCallback = () => {
-           console.log("CoolMathGames adBreak Started"), window.adStartSoPause(null, {
-             preventMovement: !0
-           })
-         }, this.adBreakCompleteCallback = () => {
-           console.log("CoolMathGames adBreak Complete"), window.adCompleteSoResume(), rr()
-         }, window.hasOwnProperty("cmgAdBreak") && window.cmgAdBreak()
+       openDiscordOAuthWindow() {
+         const xx = Px.b.discordClientID;
+         return window.open(`https://discord.com/oauth2/authorize?response_type=code&client_id=${xx}&scope=identify%20guilds&redirect_uri=${this.discordRedirectUrl}&integration_type=0`, "oauth_authentication", `popup,width=480,height=720,top=${window.screen.height/2-360},left=${wi … [truncated]
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L38` → after: `L51-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L51-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/185.js#L51-L112) · [Before (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/185.js#L38)

```diff
-       onGameplayStart() {
+       async showDiscordAuthPrompt() {
+         return new Promise(((xx, Ex) => {
+           hx.NotificationProvider.showPromptPopup({
+             title: "Discord Login Required",
+             confirmText: "Continue",
+             confirmTooltip: "Open Discord login window",
+             cancelText: "Cancel",
+             cancelTooltip: "Cancel Discord login"
+           }).getResult().then((Hx => {
+             !0 === Hx ? xx() : Ex(new jx("Discord login was cancelled"))
+           })).catch(Ex)
+         }))
+       }
+       signInWithPopup() {
+         if (null !== this.popupWindowPromise) return this.popupWindowPromise;
+         const xx = new Promise(((xx, Ex) => {
+ ... (46 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L40-L42` → after: `L114-L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L114-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/185.js#L114-L135) · [Before (L40-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/185.js#L40-L42)

```diff
-           window.parent.cmgGameEvent("start")
-         } catch {
-           console.log("Couldn't access cmgGameEvent on parent")
+           const Kx = await ox()((async () => {
+             try {
+               return await (0, vx.postJsonWithMetricsCookiesAndJsonResponse)(`${fx.clientSideServerUrls.indexUrl}/index/discord/collect-event`, {
+                 refreshToken: Ex
+               }, {
+                 retries: 0
+               }, xx.getMetricsCookies())
+             } catch (Hx) {
+               if (Sx(Hx)) throw new(ox().AbortError)(Hx);
+               (0, px.g)(Hx)
+             }
+           }), {
+             retries: 3
+           });
+           Hx = Kx.accessToken, cx.d.setItem(this.bloxdDiscordRefreshTokenKey, Kx.refreshToken)
+         } catch (Kx) {
+ ... (6 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L45-L51` → after: `L138-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L138-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/185.js#L138-L139) · [Before (L45-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/185.js#L45-L51)

```diff
-       onGameplayStop() {}
-       onGameEntered() {
-         try {
-           window.parent.cmgGameEvent("start")
-         } catch {
-           console.log("Couldn't access cmgGameEvent on parent")
-         }
+       signOut() {
+         this.failPopup(new jx("Signed out of Discord during login")), cx.d.removeItem(this.bloxdDiscordRefreshTokenKey)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L53` → after: `L141-L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L141-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/185.js#L141-L144) · [Before (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/185.js#L53)

```diff
-       onGameExited() {}
+     }
+ 
+     function Sx(xx) {
+       return xx instanceof Kx.c && 435 === xx.httpCode && !(0, px.c)(xx)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/186.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/186.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa)

#### 1. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/186.js#L4-L7) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/186.js#L4-L6)

```diff
-   8982: (rr, Wr, or) => {
-     or.r(Wr), or.d(Wr, {
-       AdMobSdkAdaptor: () => Fr
+   9160: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       b: () => Bx,
+       f: () => ox
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L8-L16` → after: `L9-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/186.js#L9-L11) · [Before (L8-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/186.js#L8-L16)

```diff
-     var mr = or(1579),
-       xr = or(20),
-       Vr = or(6430),
-       Zr = or(2031),
-       dr = or(2058),
-       Rr = or(852),
-       gr = or(1778),
-       Xr = or(1787),
-       nr = or(1780);
+     var Kx = Hx(113);
+     const rx = "AW-16469618203",
+       vx = !(0, Kx.isMobileApp)();
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L18-L39` → after: `L13-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L13-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/186.js#L13-L14) · [Before (L18-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/186.js#L18-L39)

```diff
-     function Sr(rr, Wr, or) {
-       try {
-         (0, Xr.reportClientAnalyticsEvent)({
-           type: "milestone",
-           milestone: rr,
-           durationMs: (0, nr.b)(Wr, Rr.T),
-           ...void 0 !== or && {
-             elementValue: or
-           },
-           ...(0, gr.b)()
-         })
-       } catch (mr) {
-         console.error("App ad milestones failed:", mr)
-       }
-     }
-     const Er = new Set(["busy", "unsupported", "notInApp"]);
- ... (6 more removed lines; see GitHub link above)
+     function Bx() {
+       vx && window.gtag("config", rx)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L42-L50` → after: `L17-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L17-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/186.js#L17-L65) · [Before (L42-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/186.js#L42-L50)

```diff
-     function zr(rr, Wr, or, mr, xr) {
-       const Vr = performance.now();
-       queueMicrotask((() => {
-         ! function(rr, Wr, or, mr, xr, Vr) {
-           Sr("app_ad_requested", or, rr), Nr || (Nr = !0, (0, Zr.observeAppRequestProgress)(Ur));
-           const Rr = {
-             requestName: Wr,
-             requestedAtMs: or,
-             opened: !1
+     function ox() {
+       vx && (window.gtag ? window.gtag("event", "conversion", {
+         send_to: `${rx}/ipUBCJKWoJUZEJvcqa09`
+       }) : console.error("window.gtag not defined"))
+     }
+   },
+   9157: (xx, Ex, Hx) => {
+     Hx.r(Ex), Hx.d(Ex, {
+       BloxdFirebaseSdk: () => Px
+     });
+     var Kx = Hx(1382),
+       rx = Hx(5417),
+       vx = Hx(9160),
+       Bx = Hx(127),
+       ox = Hx(113),
+       fx = Hx(2125),
+ ... (33 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L52-L66` → after: `L67-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L67-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/186.js#L67-L92) · [Before (L52-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/186.js#L52-L66)

```diff
-           Br.push(Rr);
-           let gr = !1;
-           const Xr = () => {
-             !gr && document.hidden && (gr = !0, Sr("app_ad_hidden_proxy", performance.now() - or))
-           };
-           document.addEventListener("visibilitychange", Xr);
-           let nr = "error";
-           mr.then((rr => {
-             nr = Vr(rr), Dr(Rr, Xr)
-           }), (rr => {
-             nr = function(rr) {
-               return rr instanceof dr.e ? "timeout" === rr.code ? "timeout" : Er.has(rr.code) ? "refused" : "error" : "error"
-             }(rr), Dr(Rr, Xr)
-           })), xr.finally((() => {
-             Sr("app_ad_closed", performance.now() - or, nr)
+         Ex.setUserProperties(Yx, Sx);
+         const dx = Zx.initializeAuth(jx, {
+           persistence: [Zx.indexedDBLocalPersistence, Zx.browserLocalPersistence, Zx.browserSessionPersistence],
+           popupRedirectResolver: (0, ox.isMobileApp)() ? void 0 : Zx.browserPopupRedirectResolver
+         });
+         Zx.useDeviceLanguage(dx);
+         const Gx = new Zx.GoogleAuthProvider;
+         Gx.setCustomParameters({
+           prompt: "select_account"
+         });
+         const ux = new Zx.OAuthProvider(Kx.m[Kx.d.APPLE]),
+           ax = new Zx.OAuthProvider(Kx.m[Kx.d.MICROSOFT]);
+         ax.setCustomParameters({
+           prompt: "select_account",
+           tenant: "consumers"
+         });
+ ... (10 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L68-L133` → after: `L94-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L94-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/186.js#L94-L126) · [Before (L68-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/186.js#L68-L133)

```diff
-         }(rr, Wr, Vr, or, mr, xr)
-       }))
-     }
- 
-     function Dr(rr, Wr) {
-       document.removeEventListener("visibilitychange", Wr), Br.splice(Br.indexOf(rr), 1)
-     }
-     var pr = or(773),
-       Kr = or(5824),
-       Lr = or(423),
-       lr = or(2074);
-     const Qr = {
-       mobileAndroid: {
-         banners: {
-           leaderboard_1: "ca-app-pub-5991928098122027/7081016880",
-           leaderboard_4: "ca-app-pub-5991928098122027/6301601920",
- ... (50 more removed lines; see GitHub link above)
+         }));
+         class tx extends Px {
+           setUserProperties(xx) {
+             Ex.setUserProperties(Yx, xx)
+           }
+           onIdTokenChanged(xx) {
+             Zx.onIdTokenChanged(dx, xx)
+           }
+           canSignIn() {
+             return !0
+           }
+           async signInWithPopup(xx) {
+             var Ex;
+             const Hx = await Zx.signInWithPopup(dx, Rx[xx]);
+             return null !== (Ex = null === Hx || void 0 === Hx ? void 0 : Hx.user) && void 0 !== Ex ? Ex : null
+           }
+ ... (17 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L135-L194` → after: `L128-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L128-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/186.js#L128-L180) · [Before (L135-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/186.js#L135-L194)

```diff
-         zr("rewarded", "ads.showRewarded", mr, this.muteGameDuring(mr).then((or => {
-           let {
-             rewarded: mr
-           } = or;
-           mr ? rr() : Wr()
-         }), (rr => {
-           console.warn(`AD ${or}: AdMob rewarded failed:`, rr), Wr()
-         })), (rr => {
-           let {
-             rewarded: Wr
-           } = rr;
-           return Wr ? "rewarded" : "not_rewarded"
-         }))
-       }
-       playVideoAd(rr, Wr) {
-         const or = this.adUnitIds.interstitial,
- ... (44 more removed lines; see GitHub link above)
+           return (await Zx.signInWithCredential(dx, Kx)).user
+         }
+         class bx extends Px {
+           setUserProperties(xx) {
+             Ex.setUserProperties(Yx, xx)
+           }
+           onIdTokenChanged(xx) {
+             Zx.onIdTokenChanged(dx, xx)
+           }
+           canSignIn(xx) {
+             return null !== (0, cx.d)(xx)
+           }
+           async signInWithPopup(xx) {
+             const Ex = (0, cx.d)(xx);
+             if (null === Ex) return console.warn(`The app can't sign in with ${xx}; check canSignIn first`), null;
+             try {
+ ... (37 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/187.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/187.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623)

#### 1. `bundles/preprod.bloxd.io/chunks/js/187.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/187.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/187.js#L4)

```diff
-   8993: (rr, Wr, or) => {
+   9167: (xx, Ex, Hx) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/187.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/187.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/187.js#L6)

```diff
-       AdsenseForGamesSdkAdaptor: () => Vr
+       BloxdDiscordActivitySdk: () => tx
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/187.js` (Changed code · before: `L8-L12` → after: `L8-L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623) · [After (L8-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/187.js#L8-L179) · [Before (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/187.js#L8-L12)

```diff
-     var mr = or(1579),
-       xr = or(1310);
-     class Vr extends mr.c {
-       constructor() {
-         super(), this.name = "adsense"
+     var Kx = Hx(9170),
+       rx = Hx(450),
+       vx = Hx(735),
+       Bx = Hx(2185),
+       ox = Hx(1646),
+       fx = Hx(25),
+       cx = Hx(1407),
+       Tx = Hx(139),
+       px = Hx(1391),
+       hx = Hx(1435),
+       Px = Hx(2855);
+     const Zx = {
+         Minigames: "Playing",
+         Puzzle: "Solving",
+         Escape: "Escaping",
+         Parkour: "Parkouring",
+ ... (156 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/187.js` (Changed code · before: `L15-L21` → after: `L182-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623R182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623) · [After (L182-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/187.js#L182-L243) · [Before (L15-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/187.js#L15-L21)

```diff
-         return window.adsbygoogle = window.adsbygoogle || [], window.adBreak = window.adConfig = function(rr) {
-           window.adsbygoogle.push(rr)
-         }, window.adConfig({
-           preloadAdBreaks: "on",
-           sound: "on",
-           onReady: () => {
-             console.log("adsense for games ready")
+         console.log("Setting up Discord SDK with client id", cx.b.discordClientID);
+         const xx = new Kx.d(cx.b.discordClientID, {
+           disableConsoleLogOverride: !0
+         });
+         let Ex = !1;
+         setTimeout((() => {
+           Ex || (console.warn("Discord SDK took too long to initialize"), (0, Bx.reloadBloxd)())
+         }), 15e3), await xx.ready(), Ex = !0;
+         const Hx = new tx(xx);
+         return Hx.isMobilePlatform() ? (Hx.applyDiscordSafeAreaNotch(), window.addEventListener("resize", (() => {
+           Hx.applyDiscordSafeAreaNotch()
+         }))) : await Hx.encourageHardwareAcceleration(), Hx
+       }
+       async encourageHardwareAcceleration() {
+         try {
+           const {
+ ... (46 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/187.js` (Changed code · before: `L23-L47` → after: `L245-L386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623R245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623) · [After (L245-L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/187.js#L245-L386) · [Before (L23-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/187.js#L23-L47)

```diff
-         }), await (0, xr.b)("https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js", {
-           "data-ad-client": "ca-pub-5991928098122027",
-           "data-ad-frequency-hint": "120s",
-           type: "text/javascript"
-         }), console.log("Loaded adsense for games"), new Vr
-       }
-       playVideoAd(rr, Wr) {
-         console.log("playPreroll requested");
-         let or = !1;
-         const mr = setTimeout((() => {
-           console.log("Calling onEnd from timeout - window.adBreak did not respond after 3 seconds"), or = !0, rr()
-         }), 3e3);
-         window.adBreak({
-           type: "video_start" === Wr ? "start" : "next",
-           name: Wr,
-           beforeAd: () => {
- ... (9 more removed lines; see GitHub link above)
+         })).catch((Ex => {
+           console.error(`Failed to update Discord activity rich presence with description="${xx}":`, Ex)
+         }))
+       }
+       async invite(xx, Ex) {
+         try {
+           return await (0, Gx.d)("openInviteDialog", this.discordSdk.commands.openInviteDialog()), "dialog"
+         } catch (Kx) {
+           console.log("Discord's invite dialog didn't open, so sharing a link instead:", Kx)
+         }
+         const {
+           success: Hx
+         } = await (0, Gx.d)("shareLink", this.discordSdk.commands.shareLink({
+           message: Ex,
+           custom_id: null !== xx && void 0 !== xx ? xx : void 0
+         }));
+ ... (126 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/188.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/188.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/188.js` (Changed code · before: `L4` → after: `L4-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912d) · [After (L4-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/188.js#L4-L11) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/188.js#L4)

```diff
-   8997: (rr, Wr, or) => {
+   9170: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       d: () => gv,
+       h: () => CH,
+       k: () => jB,
+       m: () => iH
+     });
+     var Kx = {};
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/188.js` (Changed code · before: `L6` → after: `L13-L3024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912dR13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912d) · [After (L13-L3024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/188.js#L13-L3024) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/188.js#L6)

```diff
-       AditudeSdkAdaptor: () => Zr
+       b: () => lK,
+       f: () => kK,
+       c: () => UK,
+       j: () => QK,
+       n: () => bK,
+       p: () => cr,
+       t: () => FK,
+       q: () => XK,
+       x: () => hr,
+       z: () => Kr,
+       C: () => pr,
+       D: () => nK,
+       H: () => wK,
+       J: () => vr,
+       K: () => fr,
+       O: () => Tr,
+ ... (2996 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/188.js` (Changed code · before: `L11-L12` → after: `L3027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912dR3027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912d) · [After (L3027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/188.js#L3027) · [Before (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/188.js#L11-L12)

```diff
-       video: "pb-slot-interstitial-video",
-       rewarded: "pb-slot-rewarded-video"
+       object: SE.lazycreate
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/188.js` (Changed code · before: `L14-L36` → after: `L3029-L4007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912dR3029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912d) · [After (L3029-L4007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/188.js#L3029-L4007) · [Before (L14-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/188.js#L14-L36)

```diff
-     class Zr extends mr.c {
-       constructor() {
-         super(), this.name = "aditude"
-       }
-       static async setup() {
-         return window.tude = window.tude || {
-           cmd: []
-         }, await (0, xr.b)("https://edge.aditude.io/site/bloxd-Jf9xJheMSn/bloxd-longform/bloxd.io/prod/load.js"), new Zr
-       }
-       playVideoAd(rr, Wr) {
-         this.playVideoOrRewarded("video", rr, rr)
-       }
-       playRewarded(rr, Wr) {
-         this.playVideoOrRewarded("rewarded", rr, Wr)
-       }
-       renderBanner(rr) {
- ... (7 more removed lines; see GitHub link above)
+     var WE;
+     ! function(xx) {
+       xx.ZodString = "ZodString", xx.ZodNumber = "ZodNumber", xx.ZodNaN = "ZodNaN", xx.ZodBigInt = "ZodBigInt", xx.ZodBoolean = "ZodBoolean", xx.ZodDate = "ZodDate", xx.ZodSymbol = "ZodSymbol", xx.ZodUndefined = "ZodUndefined", xx.ZodNull = "ZodNull", xx.ZodAny = "ZodAny", xx.Zod … [truncated]
+     }(WE || (WE = {}));
+     const iE = HE.create,
+       zE = rE.create,
+       NE = kE.create,
+       CE = vE.create,
+       sE = BE.create,
+       xH = oE.create,
+       EH = fE.create,
+       HH = cE.create,
+       KH = TE.create,
+       rH = pE.create,
+       vH = hE.create,
+       BH = PE.create,
+ ... (963 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/188.js` (Changed code · before: `L38-L39` → after: `L4009-L4013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912dR4009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912d) · [After (L4009-L4013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/188.js#L4009-L4013) · [Before (L38-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/188.js#L38-L39)

```diff
-       getBaseDivId(rr, Wr, or) {
-         return `pb-slot-bloxdio-${Wr}-${or}${rr>1?`-${rr}`:""}`
+       static fromBit(xx) {
+         const Ex = Array(4),
+           Hx = Math.floor(xx / 16);
+         for (let Kx = 0; Kx < 4; Kx++) Ex[3 - Kx] = Kx === Hx ? 1 << xx - 16 * Hx : 0;
+         return new UH(Ex)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/188.js` (Changed code · before: `L41` → after: `L4015-L4194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912dR4015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912d) · [After (L4015-L4194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/188.js#L4015-L4194) · [Before (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/188.js#L41)

```diff
-       playVideoOrRewarded(rr, Wr, or) {
+       constructor(xx, Ex) {
+         this.parts = xx, this.str = Ex
+       }
+       and(xx) {
+         let {
+           parts: Ex
+         } = xx;
+         return new UH(this.parts.map(((xx, Hx) => xx & Ex[Hx])))
+       }
+       or(xx) {
+         let {
+           parts: Ex
+         } = xx;
+         return new UH(this.parts.map(((xx, Hx) => xx | Ex[Hx])))
+       }
+       xor(xx) {
+ ... (164 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/188.js` (Changed code · before: `L43-L52` → after: `L4196-L5354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912dR4196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912d) · [After (L4196-L5354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/188.js#L4196-L5354) · [Before (L43-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/188.js#L43-L52)

```diff
-         let xr = !1;
-         const Zr = () => {
-             document.getElementById("GenericVideoWrapper").style.display = "none", xr = !0
-           },
-           dr = (rr, Wr) => {
-             console.error(`AD: Error while playing Aditude video ad: ${rr}:`, Wr), Zr(), or()
-           };
-         if (console.log(`AD: Requesting Aditude ${rr} ad`), void 0 === (null === (mr = window.tude) || void 0 === mr ? void 0 : mr.requestInstreamPlayer)) return console.log(`AD: Aditude ad lib not loaded, no ${rr} ad playing`), void dr("Aditude ad lib not loaded", null);
-         document.getElementById("GenericVideoWrapper").style.display = "flex", document.getElementById("GenericVideoInner").classList.add("AditudeVideo"), window.tude.cmd.push((function() {
-           console.log("AD: Inside Aditude window.tude.cmd.push");
+         const [Kx] = null !== (Hx = Object.entries(xx).find((xx => {
+           let [, Hx] = xx;
+           return Hx === Ex
+         }))) && void 0 !== Hx ? Hx : [];
+         return null != Ex && void 0 === Kx ? xx.UNHANDLED : Ex
+       }), iE().or(zE()))
+     }
+ 
+     function EK(xx) {
+       const Ex = LE().transform((Ex => {
+         const Hx = xx.safeParse(Ex);
+         return Hx.success ? Hx.data : xx._def.defaultValue()
+       }));
+       return Ex.overlayType = xx, Ex
+     }
+     const HK = qH.object({
+ ... (1143 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/188.js` (Changed code · before: `L54-L74` → after: `L5356-L5361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912dR5356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912d) · [After (L5356-L5361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/188.js#L5356-L5361) · [Before (L54-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/188.js#L54-L74)

```diff
-             window.tude.requestInstreamPlayer({
-               code: Vr[rr],
-               divId: "GenericVideoInner",
-               mode: "adOnly"
-             }).then((or => {
-               console.log("AD: Inside Aditude window.tude.requestInstreamPlayer.then"), or.on("playerClose", ((or, mr) => {
-                 console.log("AD: Inside Aditude player.on playerClose"), console.log(`AD: Successfully finished Aditude ${rr} ad`), Zr(), Wr()
-               })).on("adPrefetchError", ((rr, Wr) => {
-                 console.log("AD: Inside Aditude player.on adPrefetchError"), dr("Prefetch error", Wr)
-               })).on("adError", ((rr, Wr) => {
-                 console.log("AD: Inside Aditude player.on adError"), dr("Generic error", Wr)
-               }));
-               const mr = rr => {
-                 setTimeout((() => {
-                   xr || or.setVideoVolume(.5)
-                 }), rr)
- ... (5 more removed lines; see GitHub link above)
+             const Kx = await Ex({
+               cmd: Hx,
+               args: xx,
+               transfer: vx(xx)
+             });
+             return Bx.parse(Kx).data
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/188.js` (Changed code · before: `L76` → after: `L5363-L5372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912dR5363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912d) · [After (L5363-L5372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/188.js#L5363-L5372) · [Before (L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/188.js#L76)

```diff
-             dr("Failed to request instream player", or)
+             if (Kx.code === zH.INVALID_PAYLOAD) {
+               const Kx = rx(xx),
+                 ox = await Ex({
+                   cmd: Hx,
+                   args: Kx,
+                   transfer: vx(Kx)
+                 });
+               return Bx.parse(ox).data
+             }
+             throw Kx
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/189.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/189.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3)

#### 1. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L5-L3005` → after: `L4-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L4-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/189.js#L4-L89) · [Before (L5-L3005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/189.js#L5-L3005)

```diff
-   9026: (rr, Wr, or) => {
-     var mr = or(9029);
-     Wr.d = {
-       prefix: mr.prefix,
-       iconName: mr.iconName,
-       icon: [mr.width, mr.height, mr.aliases, mr.unicode, mr.svgPathData]
-     }, Wr.f = Wr.d, mr.prefix, mr.iconName, mr.width, mr.height, mr.aliases, mr.unicode, mr.svgPathData, mr.aliases
-   },
-   9034: (rr, Wr) => {
-     var or = "alarm-clock",
-       mr = [9200],
-       xr = "f34e",
-       Vr = "M504.4 132.5c-4.5 10.5-18.4 9.8-24.9 .4-27.8-40-66.1-72.2-111-92.6-10.4-4.7-13.7-18.3-4.1-24.6 15-9.9 33-15.7 52.3-15.7 52.6 0 95.2 42.6 95.2 95.2 0 13.2-2.7 25.8-7.6 37.3zm-471.9 .4c-6.5 9.4-20.5 10.1-24.9-.4-4.9-11.5-7.6-24.1-7.6-37.3 0-52.6 42.6-95.2 95.2-95.2 19.3 … [truncated]
-     Wr.d = {
-       prefix: "fas",
-       iconName: or,
- ... (2985 more removed lines; see GitHub link above)
+   9173: (xx, Ex, Hx) => {
+     Hx.r(Ex), Hx.d(Ex, {
+       BloxdMsnAccountSdk: () => px,
+       MsnSdkAdaptor: () => jx
+     });
+     var Kx = Hx(1639),
+       rx = Hx(1369),
+       vx = Hx(5969),
+       Bx = Hx(735),
+       ox = Hx(2167);
+     const fx = "https://assets.msn.com/staticsb/statics/latest/msstart-games-sdk/msstart-v1.0.0-rc.23.min.js";
+     let cx = null;
+ 
+     function Tx() {
+       return cx ??= async function() {
+         await (0, rx.d)(fx, {}, !1);
+ ... (70 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L3007-L3008` → after: `L91-L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L91-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/189.js#L91-L210) · [Before (L3007-L3008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/189.js#L3007-L3008)

```diff
-       xr = mr,
-       Vr = mr
+       Zx = {
+         leaderboard: {
+           1: ["right", "left"],
+           5: ["top", "left"]
+         },
+         square: {
+           1: []
+         },
+         skyscraper: {
+           2: []
+         }
+       };
+     class jx extends Kx.d {
+       constructor() {
+         super(), this.name = "msn", this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
+       }
+ ... (104 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/190.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/190.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L4-L28` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/190.js#L4-L6) · [Before (L4-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/190.js#L4-L28)

```diff
-   10618: (rr, Wr) => {
-     var or = "youtube",
-       mr = [61802],
-       xr = "f167",
-       Vr = "M549.7 124.1C543.5 100.4 524.9 81.8 501.4 75.5 458.9 64 288.1 64 288.1 64S117.3 64 74.7 75.5C51.2 81.8 32.7 100.4 26.4 124.1 15 167 15 256.4 15 256.4s0 89.4 11.4 132.3c6.3 23.6 24.8 41.5 48.3 47.8 42.6 11.5 213.4 11.5 213.4 11.5s170.8 0 213.4-11.5c23.5-6.3 42-24.2 48. … [truncated]
-     Wr.b = {
-       prefix: "fab",
-       iconName: or,
-       icon: [576, 512, mr, xr, Vr]
-     }, Wr.d = Wr.b
-   },
-   39632: (rr, Wr) => {
-     var or = "anchor",
-       mr = [9875],
-       xr = "f13d",
-       Vr = "M288 64a32 32 0 1 0 0 64 32 32 0 1 0 0-64zM192 96c0-53 43-96 96-96s96 43 96 96c0 41.8-26.7 77.4-64 90.5l0 257.9c62.9-14.3 110.2-69.7 111.9-136.5l-16.1 14.1c-10 8.7-25.1 7.7-33.9-2.3s-7.7-25.1 2.3-33.9l64-56c9-7.9 22.6-7.9 31.6 0l64 56c10 8.7 11 23.9 2.3 33.9s-23.9 11- … [truncated]
- ... (9 more removed lines; see GitHub link above)
+   9175: (xx, Ex, Hx) => {
+     Hx.r(Ex), Hx.d(Ex, {
+       GameDistributionSdkAdaptor: () => vx
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L30-L281` → after: `L8-L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L8-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/190.js#L8-L66) · [Before (L30-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/190.js#L30-L281)

```diff
-     var or = "bolt",
-       mr = [9889, "zap"],
-       xr = "f0e7",
-       Vr = "M338.8-9.9c11.9 8.6 16.3 24.2 10.9 37.8L271.3 224 416 224c13.5 0 25.5 8.4 30.1 21.1s.7 26.9-9.6 35.5l-288 240c-11.3 9.4-27.4 9.9-39.3 1.3s-16.3-24.2-10.9-37.8L176.7 288 32 288c-13.5 0-25.5-8.4-30.1-21.1s-.7-26.9 9.6-35.5l288-240c11.3-9.4 27.4-9.9 39.3-1.3z";
-     Wr.definition = {
-       prefix: "fas",
-       iconName: or,
-       icon: [448, 512, mr, xr, Vr]
-     }, Wr.faBolt = Wr.definition, Wr.prefix = "fas", Wr.iconName = or, Wr.width = 448, Wr.height = 512, Wr.ligatures = mr, Wr.unicode = xr, Wr.svgPathData = Vr, Wr.aliases = mr
-   },
-   9276: (rr, Wr) => {
-     var or = "circle",
-       mr = [128308, 128309, 128992, 128993, 128994, 128995, 128996, 9679, 9898, 9899, 11044, 61708, 61915],
-       xr = "f111",
-       Vr = "M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0z";
-     Wr.d = {
- ... (236 more removed lines; see GitHub link above)
+     var Kx = Hx(1639),
+       rx = Hx(1369);
+     class vx extends Kx.d {
+       constructor(xx) {
+         super(), this.setOnEndCb = xx, this.name = "gamedistribution"
+       }
+       static async setup() {
+         let xx;
+         let Ex;
+         return window.GD_OPTIONS = {
+           gameId: "b35b336d21654aa5a378480d13ed7225",
+           onEvent: Hx => {
+             const Kx = () => {
+               Ex && (window.adCompleteSoResume(), Ex = !1), xx && (xx(), xx = null)
+             };
+             switch (Hx.name) {
+ ... (43 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/191.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/191.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff)

#### 1. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L4-L8` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/191.js#L4-L6) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/191.js#L4-L8)

```diff
-   11310: (rr, Wr, or) => {
-     or.d(Wr, {
-       c: () => er,
-       f: () => br,
-       h: () => Gr
+   9178: (xx, Ex, Hx) => {
+     Hx.r(Ex), Hx.d(Ex, {
+       CoolMathGamesSdkAdaptor: () => vx
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L10-L177` → after: `L8-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L8-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/191.js#L8-L16) · [Before (L10-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/191.js#L10-L177)

```diff
-     var mr = or(68),
-       xr = or(6278),
-       Vr = or(1267),
-       Zr = or(1725),
-       dr = or(25),
-       Rr = or(5739),
-       gr = or(2957),
-       Xr = or(727),
-       nr = or(2321),
-       Sr = or(2376),
-       Er = or(1329),
-       Br = or(20),
-       Nr = or(1920),
-       Ur = or(1247),
-       zr = or.n(Ur),
-       Dr = or(4561),
- ... (152 more removed lines; see GitHub link above)
+     var Kx = Hx(1639),
+       rx = Hx(1369);
+     class vx extends Kx.d {
+       constructor() {
+         super(), this.name = "coolmathgames", this.adBreakStartCallback = () => {
+           console.error("adBreakStartCallback not set")
+         }, this.adBreakCompleteCallback = () => {
+           console.error("adBreakCompleteCallback not set")
+         }, document.addEventListener("adBreakStart", this.doAdBreakStart.bind(this)), document.addEventListener("adBreakComplete", this.doAdBreakComplete.bind(this))
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L179-L241` → after: `L18-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L18-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/191.js#L18-L32) · [Before (L179-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/191.js#L179-L241)

```diff
-     }
-     or(11355);
-     let cr = null;
- 
-     function br() {
-       return null !== cr
-     }
- 
-     function Gr() {
-       return "pad" === cr
-     }
- 
-     function tr() {
-       return "inGame" === Br.d.get("gameState") && !(0, Nr.p)()
-     }
-     const er = (0, mr.memo)((function() {
- ... (47 more removed lines; see GitHub link above)
+       doAdBreakStart() {
+         this.adBreakStartCallback();
+         const xx = document.getElementsByClassName("ads-popup");
+         for (const Ex of xx) Ex instanceof HTMLElement && (Ex.style.position = "fixed")
+       }
+       doAdBreakComplete() {
+         this.adBreakCompleteCallback()
+       }
+       static async setup() {
+         return await (0, rx.d)("https://ajax.googleapis.com/ajax/libs/jquery/3.6.3/jquery.min.js"), await (0, rx.d)("https://www.coolmathgames.com/sites/default/files/cmg-ads.js"), new vx
+       }
+       playVideoAd(xx, Ex) {
+         this.adBreakStartCallback = () => {
+           console.log("CoolMathGames adBreak Started"), window.adStartSoPause(null, {
+             preventMovement: !0
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L243-L418` → after: `L34-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L34-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/191.js#L34-L36) · [Before (L243-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/191.js#L243-L418)

```diff
-         }), []);
-       (0, Zr.e)("requestToggleEmoteWheel", (() => {
-         null === or ? tr() && Yr("click") : sr()
-       })), (0, Zr.e)("requestEmoteWheelHoldOpen", (() => {
-         null === or && tr() && Yr((0, Qr.e)() ? "hold" : "click")
-       })), (0, Zr.e)("requestEmoteWheelPadOpen", (rr => {
-         null !== or || !tr() || (0, ar.c)() || (0, Cr.r)() || Yr("pad", rr)
-       })), (0, Zr.e)("requestEmoteRepeatLast", (() => {
-         if (null !== or || !tr() || (0, ar.c)() || (0, Cr.r)()) return;
-         const rr = Or.current;
-         null !== rr && vr.includes(rr) ? yr(rr) : Yr("pad", !0)
-       }));
-       const ir = () => {
-         const rr = Lr.current,
-           Wr = null !== rr ? vr[rr] : null;
-         null !== Wr && "pad" === or && Date.now() < wr.current || (sr(), null !== Wr && yr(Wr))
- ... (160 more removed lines; see GitHub link above)
+         }, this.adBreakCompleteCallback = () => {
+           console.log("CoolMathGames adBreak Complete"), window.adCompleteSoResume(), xx()
+         }, window.hasOwnProperty("cmgAdBreak") && window.cmgAdBreak()
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L420-L596` → after: `L38-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L38-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/191.js#L38-L42) · [Before (L420-L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/191.js#L420-L596)

```diff
-     }
- 
-     function Nr(rr, Wr) {
-       let or, mr = !1,
-         xr = () => {};
-       const Vr = () => {
-         if (mr) return;
-         const Zr = rr.pollMsUntilIdle();
-         Zr > 0 ? or = setTimeout(Vr, Zr) : xr = (0, gr.e)((or => {
-           mr || (or.timeRemaining() < Sr || rr.pollMsUntilIdle() > 0 ? Vr() : Wr())
-         }))
-       };
-       return Vr(), () => {
-         mr = !0, clearTimeout(or), xr()
-       }
-     }
- ... (161 more removed lines; see GitHub link above)
+       onGameplayStart() {
+         try {
+           window.parent.cmgGameEvent("start")
+         } catch {
+           console.log("Couldn't access cmgGameEvent on parent")
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L599-L857` → after: `L45-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L45-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/191.js#L45-L50) · [Before (L599-L857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/191.js#L599-L857)

```diff
-   },
-   11253: (rr, Wr, or) => {
-     or.d(Wr, {
-       d: () => Xr,
-       f: () => Er,
-       h: () => nr,
-       j: () => Br
-     });
-     var mr = or(68),
-       xr = or(25),
-       Vr = or(1725),
-       Zr = or(11258),
-       dr = or(11270);
-     let Rr = null;
-     const gr = () => Rr,
-       Xr = rr => {
- ... (243 more removed lines; see GitHub link above)
+       onGameplayStop() {}
+       onGameEntered() {
+         try {
+           window.parent.cmgGameEvent("start")
+         } catch {
+           console.log("Couldn't access cmgGameEvent on parent")
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L860-L950` → after: `L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/191.js#L53) · [Before (L860-L950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/191.js#L860-L950)

```diff
-   },
-   11231: (rr, Wr, or) => {
-     or.d(Wr, {
-       c: () => Vr,
-       f: () => xr
-     });
-     let mr = null;
-     const xr = function(rr) {
-         const Wr = {
-           cycle: rr,
-           canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
-         };
-         return mr = Wr, () => {
-           mr === Wr && (mr = null)
-         }
-       },
- ... (75 more removed lines; see GitHub link above)
+       onGameExited() {}
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L952-L1062` → after: `L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/191.js#L55) · [Before (L952-L1062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/191.js#L952-L1062)

```diff
- 
-     function Xr() {
-       if (Rr = 0, dr) return;
-       dr = !0;
-       const rr = gr();
-       mr.l.subscribe("cameraZoomSet", (Wr => {
-         0 === Rr && Wr > 0 ? rr(`zoom left first person (to ${Wr.toFixed(1)})`) : Rr > 0 && 0 === Wr && rr("zoom back to first person"), Rr = Wr
-       }));
-       const Wr = gr(),
-         or = {
-           requestEmoteWheelHoldOpen: "held key",
-           requestToggleEmoteWheel: "toggle",
-           requestEmoteWheelPadOpen: "pad",
-           requestEmoteRepeatLast: "pad tap, or the last emote"
-         };
-       for (const [xr, Vr] of Object.entries(or)) mr.l.subscribe(xr, (() => {
- ... (95 more removed lines; see GitHub link above)
+   }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/192.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/192.js` (19 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07)

#### 1. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L4-L9` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/192.js#L4-L6) · [Before (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/192.js#L4-L9)

```diff
-   11483: (rr, Wr, or) => {
-     or.d(Wr, {
-       e: () => gr,
-       i: () => Rr,
-       m: () => Er,
-       n: () => Xr
+   9185: (xx, Ex, Hx) => {
+     Hx.r(Ex), Hx.d(Ex, {
+       AdMobSdkAdaptor: () => Ax
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L11-L233` → after: `L8-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L8-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/192.js#L8-L16) · [Before (L11-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/192.js#L11-L233)

```diff
-     var mr = or(11442),
-       xr = or(4074);
-     const Vr = [{
-         id: "shop",
-         key: ".TouchInventoryKey.ShopKey",
-         x: "--touch-shop-onscreen-x",
-         y: "--touch-shop-onscreen-y",
-         on: "--touch-shop-onscreen-on"
-       }, {
-         id: "bag",
-         key: ".TouchInventoryKey.BagKey",
-         x: "--touch-bag-onscreen-x",
-         y: "--touch-bag-onscreen-y",
-         on: null
-       }],
-       Zr = ".HotBarContainer.Touch .TouchInventoryKeys";
- ... (207 more removed lines; see GitHub link above)
+     var Kx = Hx(1639),
+       rx = Hx(25),
+       vx = Hx(6606),
+       Bx = Hx(2125),
+       ox = Hx(2157),
+       fx = Hx(864),
+       cx = Hx(1820),
+       Tx = Hx(1830),
+       px = Hx(1828);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L236-L244` → after: `L19-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L19-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/192.js#L19-L30) · [Before (L236-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/192.js#L236-L244)

```diff
-       const mr = (rr.top + rr.bottom) / 2;
-       let xr = rr.bottom;
-       for (let Zr = 0; Zr <= Wr.length; Zr++) {
-         const or = xr - (rr.bottom - rr.top),
-           Vr = Wr.filter((Wr => Wr.left < rr.right && Wr.right > rr.left && Wr.top < xr + Ur && Wr.bottom > or));
-         if (0 === Vr.length) break;
-         const Zr = Vr.reduce(((rr, Wr) => Wr.top < rr.top ? Wr : rr));
-         if (Zr.top < mr && Zr.bottom < rr.bottom) return 0;
-         xr = Zr.top - Ur
+       try {
+         (0, Tx.reportClientAnalyticsEvent)({
+           type: "milestone",
+           milestone: xx,
+           durationMs: (0, px.e)(Ex, fx.S),
+           ...void 0 !== Hx && {
+             elementValue: Hx
+           },
+           ...(0, cx.b)()
+         })
+       } catch (Kx) {
+         console.error("App ad milestones failed:", Kx)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L251-L265` → after: `L38-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L38-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/192.js#L38-L39) · [Before (L251-L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/192.js#L251-L265)

```diff
-       const Wr = rr.querySelector(".BottomMiddleElements"),
-         or = Wr ? Array.from(Wr.querySelectorAll(Nr)) : [];
-       if (0 === or.length || rr.querySelector(".HotBarContainer.Touch .TouchInventoryKey[data-pressing]")) return;
-       const xr = Array.from(rr.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey")).map(mr.g).filter((rr => null !== rr));
-       for (const mr of or) {
-         const rr = mr.getBoundingClientRect(),
-           Wr = parseFloat(mr.style.getPropertyValue("--over-keys-lift")) || 0,
-           or = rr.width > 0 ? zr({
-             left: rr.left,
-             top: rr.top + Wr,
-             right: rr.right,
-             bottom: rr.bottom + Wr
-           }, xr, 0) : 0;
-         or !== Wr && (0 === or ? mr.style.removeProperty("--over-keys-lift") : mr.style.setProperty("--over-keys-lift", `${or}px`))
-       }
+       const Ex = Zx.find((Ex => Ex.requestName === xx));
+       void 0 === Ex || Ex.opened || (Ex.opened = !0, hx("app_ad_opened", performance.now() - Ex.requestedAtMs))
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L276-L632` → after: `L43-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L43-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/192.js#L43-L50) · [Before (L276-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/192.js#L276-L632)

```diff
-       const Vr = rr => rr.map((rr => rr.getBoundingClientRect())),
-         Zr = Rr({
-           ...or,
-           obstacles: Vr(or.obstacles.filter((rr => !rr.matches(Kr))))
-         }),
-         dr = Wr.ownerDocument.defaultView,
-         gr = `${null===dr||void 0===dr?void 0:dr.innerWidth}x${null===dr||void 0===dr?void 0:dr.innerHeight}:${mr}:${Math.round(or.rowTop)}`,
-         Xr = rr.get(Wr),
-         nr = (null === Xr || void 0 === Xr ? void 0 : Xr.at) === gr ? (Sr = Xr.rise, Er = Zr, null === Sr ? Er : null === Er ? Sr : Math.max(Sr, Er)) : Zr;
-       var Sr, Er;
-       const Br = Rr({
-         ...or,
-         besideBottom: null === nr ? or.besideBottom : or.rowTop - nr,
-         obstacles: Vr(or.obstacles)
-       });
-       return xr && rr.set(Wr, {
- ... (341 more removed lines; see GitHub link above)
+       const vx = performance.now();
+       queueMicrotask((() => {
+         ! function(xx, Ex, Hx, Kx, rx, vx) {
+           hx("app_ad_requested", Hx, xx), jx || (jx = !0, (0, Bx.observeAppRequestProgress)(Yx));
+           const fx = {
+             requestName: Ex,
+             requestedAtMs: Hx,
+             opened: !1
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L634-L752` → after: `L52-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L52-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/192.js#L52-L69) · [Before (L634-L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/192.js#L634-L752)

```diff
-         let Sr = null,
-           Er = !1;
-         const Br = rr => {
-             Er ||= rr, Sr ??= requestAnimationFrame((() => {
-               Sr = null, Er && (Er = !1, nr()), Cr(document)
-             }))
-           },
-           Nr = new MutationObserver((() => {
-             Br(!0)
-           }));
-         Nr.observe(mr, {
-           childList: !0
-         });
-         for (const rr of (0, Xr.B)(mr)) Nr.observe(rr, {
-           childList: !0,
-           subtree: !0
- ... (103 more removed lines; see GitHub link above)
+           Zx.push(fx);
+           let cx = !1;
+           const Tx = () => {
+             !cx && document.hidden && (cx = !0, hx("app_ad_hidden_proxy", performance.now() - Hx))
+           };
+           document.addEventListener("visibilitychange", Tx);
+           let px = "error";
+           Kx.then((xx => {
+             px = vx(xx), dx(fx, Tx)
+           }), (xx => {
+             px = function(xx) {
+               return xx instanceof ox.b ? "timeout" === xx.code ? "timeout" : Px.has(xx.code) ? "refused" : "error" : "error"
+             }(xx), dx(fx, Tx)
+           })), rx.finally((() => {
+             hx("app_ad_closed", performance.now() - Hx, px)
+           }))
+ ... (2 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L758-L767` → after: `L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/192.js#L73) · [Before (L758-L767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/192.js#L758-L767)

```diff
-       var or;
-       const mr = `${Wr.x},${Wr.y}`;
-       if ((null !== (or = nr.get(rr)) && void 0 !== or ? or : "0,0") !== mr) {
-         nr.set(rr, mr);
-         for (const [or, xr] of [
-             [Sr[0], 0 === Wr.x ? "" : `${Wr.x}px`],
-             [Sr[1], 0 === Wr.y ? "" : `${Wr.y}px`],
-             [Sr[2], "0,0" === mr ? "" : "1"]
-           ]) "" === xr ? rr.style.removeProperty(or) : rr.style.setProperty(or, xr)
-       }
+       document.removeEventListener("visibilitychange", Ex), Zx.splice(Zx.indexOf(xx), 1)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L769-L860` → after: `L75-L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L75-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/192.js#L75-L87) · [Before (L769-L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/192.js#L769-L860)

```diff
-     const Br = [".HotBarContainer.Touch .HotBarGameItemsContainer", ".TouchComponentsButtons .TouchKeyHit:not(.HudPreviewGhost):not(.HudPreviewContextSlot)", ".TouchSprintHit:not(.HudPreviewGhost)"].join(", ");
- 
-     function Nr(rr) {
-       const {
-         classList: Wr,
-         style: or
-       } = rr, mr = Wr.contains("Resting") || Wr.contains("AutorunHome");
-       return [Wr.contains("Resting"), mr, or.display, or.width, mr ? or.transform : "" !== or.transform].join("|")
-     }
- 
-     function Ur(rr) {
-       var Wr;
-       const or = rr.documentElement.classList,
-         mr = rr.querySelector(".HotBarContainer.Touch .TouchInventoryKey.ShopKey"),
-         nr = null === mr || void 0 === mr ? void 0 : mr.closest(".BottomMiddleElements"),
-         Sr = null !== nr && void 0 !== nr ? nr : rr.querySelector(".BottomMiddleElements"),
- ... (76 more removed lines; see GitHub link above)
+     var Gx = Hx(799),
+       ux = Hx(5969),
+       ax = Hx(468),
+       Rx = Hx(2173);
+     const tx = {
+       mobileAndroid: {
+         banners: {
+           leaderboard_1: "ca-app-pub-5991928098122027/7081016880",
+           leaderboard_4: "ca-app-pub-5991928098122027/6301601920",
+           leaderboard_5: "ca-app-pub-5991928098122027/7592152779",
+           skyscraper_1: "ca-app-pub-5991928098122027/1026744422",
+           skyscraper_2: "ca-app-pub-5991928098122027/3483866894",
+           square_1: "ca-app-pub-5991928098122027/6381115670"
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L862-L926` → after: `L89-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L89-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/192.js#L89-L102) · [Before (L862-L926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/192.js#L862-L926)

```diff
-         Lr = rr.querySelector(".HotBarContainer.Touch .TouchInventoryKey.BagKey"),
-         lr = Lr && "hidden" !== getComputedStyle(Lr).visibility ? (0, Vr.e)(Lr) : null,
-         Qr = lr && lr.width > 0 && lr.height > 0 ? [{
-           left: lr.left,
-           top: Math.min(lr.top, lr.bottom - Rr),
-           right: Math.max(lr.right, lr.left + Rr),
-           bottom: lr.bottom
-         }] : [],
-         Fr = zr ? (0, xr.z)(nr) : [],
-         ar = Qr.concat(Array.from(rr.querySelectorAll(Br)).concat(Fr).flatMap((rr => {
-           const Wr = rr.getBoundingClientRect();
-           return Wr.width > 0 && Wr.height > 0 ? [{
-             left: Wr.left,
-             top: Wr.top,
-             right: Wr.right,
-             bottom: Wr.bottom
- ... (49 more removed lines; see GitHub link above)
+         rewarded: "ca-app-pub-5991928098122027/5726886857",
+         interstitial: "ca-app-pub-5991928098122027/1979213537"
+       },
+       mobileIos: {
+         banners: {
+           leaderboard_1: "ca-app-pub-5991928098122027/4652945503",
+           leaderboard_4: "ca-app-pub-5991928098122027/2921518285",
+           leaderboard_5: "ca-app-pub-5991928098122027/7518781992",
+           skyscraper_1: "ca-app-pub-5991928098122027/8344778507",
+           skyscraper_2: "ca-app-pub-5991928098122027/3781201590",
+           square_1: "ca-app-pub-5991928098122027/2468119924"
+         },
+         rewarded: "ca-app-pub-5991928098122027/5014392212",
+         interstitial: "ca-app-pub-5991928098122027/4405533493"
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L928-L946` → after: `L104-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L104-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/192.js#L104-L107) · [Before (L928-L946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/192.js#L928-L946)

```diff
-     }
-     const Er = `.TouchInventoryKey, .TouchSprintKey, ${Zr.b}`;
- 
-     function Br(rr, Wr) {
-       const or = Wr.map((Wr => {
-         const or = rr.ownerDocument.createElement("div");
-         return or.className = `TouchSlotProbe TouchSlot${Wr}`, {
-           slot: Wr,
-           probe: or
-         }
-       }));
-       rr.append(...or.map((rr => {
-         let {
-           probe: Wr
-         } = rr;
-         return Wr
- ... (3 more removed lines; see GitHub link above)
+     };
+     class Ax extends Kx.d {
+       constructor(xx) {
+         super(), this.name = "admob", this.bannerAutoRefresh = "alwaysOn", this.adUnitIds = void 0, this.bannerPlacementByBloxdId = new Map, this.bannerFirstResponseSeen = new Set, this.fullScreenAdsInFlight = 0, this.adUnitIds = tx[xx], Bx.appBridge.on("ads.bannerStatus", (xx => … [truncated]
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L948-L949` → after: `L109-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L109-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/192.js#L109-L111) · [Before (L948-L949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/192.js#L948-L949)

```diff
-             slot: Wr,
-             probe: or
+             placementId: Ex,
+             shown: Hx,
+             error: Kx
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L951-L1226` → after: `L113-L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L113-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/192.js#L113-L114) · [Before (L951-L1226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/192.js#L951-L1226)

```diff
-           return {
-             slot: Wr,
-             face: Xr(or)
-           }
-         }));
-         if (mr.every((rr => {
-             let {
-               face: Wr
-             } = rr;
-             return null === Wr
-           }))) return null;
-         const xr = [...rr.querySelectorAll(":scope > .TouchKeyHit")].filter((rr => rr.classList.contains("BoostKey") || !Wr.some((Wr => rr.classList.contains(`TouchSlot${Wr}`))))).map(Sr),
-           Zr = [...rr.ownerDocument.querySelectorAll(Er)].map(nr);
-         return function(rr, Wr) {
-           const or = [...Wr],
-             mr = [],
- ... (260 more removed lines; see GitHub link above)
+           const rx = !this.bannerFirstResponseSeen.has(Ex);
+           this.bannerFirstResponseSeen.add(Ex), rx ? ((0, Rx.h)(Hx), Hx ? console.log(`AD ${Ex}: AdMob banner loaded`) : console.warn(`AD ${Ex}: AdMob banner failed to load: ${Kx}`)) : Hx || console.warn(`AD ${Ex}: AdMob banner refresh failed: ${Kx}`)
```
