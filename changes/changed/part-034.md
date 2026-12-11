# Changed — Bundle Modifications Report (Part 034 / 117)

- **Updated at**: `2026-12-12T01:36 JST`
- **Part**: `34 / 117` (**299** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 033](part-033.md) · [Part 035 →](part-035.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/138.js` (b4ruis.e87503e6 → bvbs3a.145410a6 · continued)

- **File**: `bundles/bloxd.io/chunks/js/138.js` (779 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4)

#### 385. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L8892-L8906` → after: `L7962-L7999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R7962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L7962-L7999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L7962-L7999) · [Before (L8892-L8906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L8892-L8906)

```diff
-       const bf = (0, ft.u)(),
-         Lf = (0, ef.useRef)(null);
-       return (0, ef.useLayoutEffect)((() => {
-         const ff = Lf.current,
-           bf = null === ff || void 0 === ff ? void 0 : ff.parentElement;
-         if (!bf || !ff) return;
-         const ef = bf.querySelector(".CraftableItems"),
-           nf = () => {
-             var Lf, nf;
-             if (If) return void(ff.style.opacity = "0");
-             const Ef = null === ef || void 0 === ef ? void 0 : ef.children[tf],
-               af = null === (Lf = null !== (nf = null === Ef || void 0 === Ef ? void 0 : Ef.querySelector(".InvenItem")) && void 0 !== nf ? nf : Ef) || void 0 === Lf ? void 0 : Lf.getBoundingClientRect();
-             if (!af || 0 === af.width) return void(ff.style.opacity = "0");
-             const df = bf.getBoundingClientRect();
-             ff.style.opacity = "1", ff.style.width = `${af.width}px`, ff.style.height = `${af.height}px`, ff.style.transform = `translate(${af.left-df.left+bf.scrollLeft}px, ${af.top-df.top+bf.scrollTop}px)`
+       const ox = (0, Kx.useRef)(null);
+       (0, Bc.f)(Ex, ox, vx);
+       const fx = (0, Bc.i)(Ex, Hx.amount);
+       return (0, hx.jsxs)("div", {
+         className: Bx()("ShopCurrencyDiv", {
+           SmallText: rx
+         }),
+         children: [(0, hx.jsxs)("div", {
+           className: "ShopCurrencyDetails",
+           children: [(0, hx.jsx)("div", {
+             ref: ox,
+             className: "ShopCurrencyAmtIcon",
+             style: {
+               color: Hx.iconColour
+             },
+             children: (0, hx.jsx)(tf, {
+ ... (22 more added lines; see GitHub link above)
```

#### 386. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L8908-L8915` → after: `L8001-L8007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R8001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L8001-L8007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L8001-L8007) · [Before (L8908-L8915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L8908-L8915)

```diff
-         nf();
-         const Ef = new MutationObserver(nf),
-           af = new ResizeObserver(nf);
-         return af.observe(bf), ef && (Ef.observe(ef, {
-           childList: !0,
-           subtree: !0
-         }), af.observe(ef)), () => {
-           Ef.disconnect(), af.disconnect()
+           for (const rx in xx[Hx].items) {
+             const Kx = xx[Hx].items[rx],
+               vx = !0 === Kx.redDot && !0 !== Kx.forceRemoveRedDot;
+             Ex[Hx].items[rx] = {
+               redDot: vx
+             }
+           }
```

#### 387. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L8917-L8922` → after: `L8009-L8036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R8009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L8009-L8036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L8009-L8036) · [Before (L8917-L8922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L8917-L8922)

```diff
-       }), [tf, If]), (0, sf.jsx)("div", {
-         ref: Lf,
-         className: nf()("SelectionReticle", {
-           Secondary: bf
-         })
-       })
+         return new dc(Ex)
+       }
+       anyCategoryHasRedDots() {
+         for (const xx in this.info)
+           if (this.categoryHasRedDot(xx)) return !0;
+         return !1
+       }
+       doesCategoryExist(xx) {
+         return !(0, KK.F)(this.info[xx])
+       }
+       categoryHasRedDot(xx) {
+         return !0 === this.info[xx].redDot
+       }
+       updateCategoryRedDot(xx, Ex) {
+         this.info[xx].redDot = Ex
+       }
+ ... (12 more added lines; see GitHub link above)
```

#### 388. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L8925-L8926` → after: `L8039-L8040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R8039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L8039-L8040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L8039-L8040) · [Before (L8925-L8926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L8925-L8926)

```diff
-     function Wd(ff, tf, If) {
-       return ff ? (0, Kd.c)(ld.i, ff) ? qd(ff, tf, If) : ff : If("classicGame:handCrafting")
+     function Gc(xx, Ex) {
+       return `${xx}\x1f${Ex}`
```

#### 389. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L8930-L8939` → after: `L8044-L8052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R8044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L8044-L8052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L8044-L8052) · [Before (L8930-L8939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L8930-L8939)

```diff
-       var bf;
-       const ef = null === (bf = tf[ff]) || void 0 === bf ? void 0 : bf.displayName;
-       if ("string" === typeof ef) return If(ef);
-       const Lf = Xf.gameBridge.latest("hiddenPlayerNames");
-       return Array.isArray(ef) ? ef.map((ff => {
-         if ("string" === typeof ff) return ff;
-         if ("translationKey" in ff) return If(ff.translationKey, (0, kf.r)(ff.params, Lf));
-         if ("str" in ff) {
-           if ("string" === typeof ff.str) return ff.str;
-           if ("translationKey" in ff.str) return If(ff.str.translationKey, (0, kf.r)(ff.str.params, Lf))
+       const Kx = dc.fromShopInfo(xx);
+       for (const ox in xx) {
+         var rx;
+         if (Hx.doesCategoryExist(ox)) {
+           (null === (rx = Ex[ox]) || void 0 === rx ? void 0 : rx.redDot) === xx[ox].redDot && Kx.updateCategoryRedDot(ox, Hx.categoryHasRedDot(ox));
+           for (const rx in xx[ox].items) {
+             var vx, Bx;
+             Hx.doesItemExist(ox, rx) && ((null === (vx = Ex[ox]) || void 0 === vx || null === (Bx = vx.items[rx]) || void 0 === Bx ? void 0 : Bx.redDot) === xx[ox].items[rx].redDot && Kx.updateItemRedDot(ox, rx, Hx.itemHasRedDot(ox, rx)))
+           }
```

#### 390. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L8941-L8942` → after: `L8054-L8055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R8054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L8054-L8055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L8054-L8055) · [Before (L8941-L8942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L8941-L8942)

```diff
-         return ""
-       })).join("") : ef && "translationKey" in ef ? If(ef.translationKey, (0, kf.r)(ef.params, Lf)) : ff
+       }
+       return Kx
```

#### 391. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L8945-L8946` → after: `L8058-L8064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R8058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L8058-L8064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L8058-L8064) · [Before (L8945-L8946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L8945-L8946)

```diff
-     function gd(ff, tf) {
-       return ff === tf || null !== ff && null !== tf && ff.name === tf.name && ff.Ed === tf.Ed
+     function ac(xx, Ex, Hx, Kx, rx) {
+       if (null !== Ex && !Kx) return Ex;
+       if (null === Hx || !xx[Hx] || rx && !Kx) {
+         const Ex = (0, Uf.o)(xx);
+         return Ex.length > 0 ? Ex[0] : null
+       }
+       return Hx
```

#### 392. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L8949-L8950` → after: `L8067-L8150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R8067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L8067-L8150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L8067-L8150) · [Before (L8949-L8950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L8949-L8950)

```diff
-     function pd(ff) {
-       var tf, If, bf;
+     function Rc(xx, Ex, Hx) {
+       if ((0, KK.F)(xx) || 0 === Object.keys(xx).length) return {
+         shopInfo: {},
+         redDotInfo: dc.fromShopInfo({}),
+         selectedCategoryKey: null
+       };
+       const {
+         shopInfo: Kx,
+         autoSelectCategory: rx
+       } = function(xx) {
+         const Ex = gx.siteUsedData[gx.siteUsed].adConfig.showRewardedAds,
+           Hx = {};
+         let Kx = null;
+         for (const rx in xx) {
+           const vx = xx[rx],
+             Bx = {};
+ ... (68 more added lines; see GitHub link above)
```

#### 393. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L8952-L8957` → after: `L8152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R8152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L8152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L8152) · [Before (L8952-L8957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L8952-L8957)

```diff
-         show: Lf,
-         onCraft: nf,
-         dispatchSelectedCraftable: Ef,
-         selectedCraftable: af,
-         craftingStation: df,
-         setHovered: Df
+         show: Ex
```

#### 394. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L8959-L8967` → after: `L8154-L8169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R8154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L8154-L8169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L8154-L8169) · [Before (L8959-L8967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L8959-L8967)

```diff
-       const {
-         t: zf
-       } = (0, kf.B)(), [uf, of] = (0, ef.useState)(""), [Cf, wf] = (0, ef.useState)(0);
-       (0, ef.useEffect)((() => {
-         Lf || (of(""), wf((ff => ff + 1)))
-       }), [Lf]);
-       const [Uf, Jf] = (0, ef.useState)(df);
-       Uf !== df && (Jf(df), "" !== uf && (of(""), wf((ff => ff + 1))));
-       const rf = (0, ef.useRef)(null),
+       const Hx = (0, RH.l)("players", wc),
+         rx = (0, RH.l)("players", Dc),
+         vx = (0, mB.d)(),
+         [ox, fx] = (0, Kx.useState)({
+           shopInfo: {},
+           userInputsPerItem: {},
+           redDotInfo: dc.fromShopInfo({}),
+           currencyAmounts: {},
+           selectedCategoryKey: null,
+           onBoughtInfo: null,
+           awaitingPurchase: !1
+         }),
+         px = (0, Kx.useRef)(""),
+         Px = (0, Kx.useRef)(null),
+         jx = (0, Kx.useRef)(0),
+         Yx = (0, Kx.useRef)(void 0),
```

#### 395. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L8969-L8972` → after: `L8171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R8171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L8171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L8171) · [Before (L8969-L8972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L8969-L8972)

```diff
-         Of = (0, et.j)(),
-         Kf = Of.showing && "recipe" === Of.kind,
-         [lf, Bf] = (0, ef.useState)(0),
-         Qf = null !== df && void 0 !== df ? df : null,
+         dx = (0, Kx.useRef)(ox),
```

#### 396. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L8975-L8996` → after: `L8213-L8224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R8213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L8213-L8224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L8213-L8224) · [Before (L8975-L8996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L8975-L8996)

```diff
-           return !((tf = Yf.current) === (If = ff) || null !== tf && null !== If && tf.station === If.station && gd(tf.recipe, If.recipe)) && (Yf.current = ff, Xf.gameBridge.send("focusCrafting", ff), !0);
-           var tf, If
-         };
-       Af(Lf ? {
-         station: Qf,
-         recipe: (null === (tf = Yf.current) || void 0 === tf ? void 0 : tf.station) === Qf ? Yf.current.recipe : null
-       } : null);
-       let Sf = Xf.gameBridge.latest("crafting");
-       const Vf = (0, pf.i)("itemInfo"),
-         jf = "" !== uf.trim(),
-         Rf = (0, Rd.z)(),
-         Pf = (0, Rd.y)(),
-         yf = (0, Rd.A)(),
-         mf = function(ff, tf) {
-           const [If, bf] = (0, ef.useState)(!1);
-           (0, ef.useEffect)((() => {
- ... (6 more removed lines; see GitHub link above)
+           var Ex;
+           clearTimeout(null === (Ex = ox.onBoughtInfo) || void 0 === Ex ? void 0 : Ex.timeout);
+           const Hx = setTimeout((() => {
+             qx({
+               onBoughtInfo: null
+             })
+           }), OB.c);
+           px.current = xx, qx({
+             onBoughtInfo: {
+               text: xx,
+               timeout: Hx,
+               categoryKey: Px.current
```

#### 397. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L8998-L9009` → after: `L8226-L8325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R8226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L8226-L8325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L8226-L8325) · [Before (L8998-L9009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L8998-L9009)

```diff
-           }), [ff]);
-           const Lf = ff && If,
-             nf = (0, ef.useRef)({
-               station: tf,
-               at: new Map
-             });
-           return (nf.current.station !== tf || !Lf && nf.current.at.size > 0) && (nf.current = {
-             station: tf,
-             at: new Map
-           }), Lf ? nf.current.at : null
-         }(Lf, df);
-       let hf = Sf.recipes.filter((ff => {
+           })
+         },
+         Vx = xx => {
+           const Ex = Rc(xx, ox, !0);
+           return (0 === Object.keys(Ex.shopInfo).length || ax.current && !(0, Uf.q)(Ex.shopInfo)) && Dx.d.set({
+             openEverythingMenuName: null
+           }), {
+             ...Ex,
+             userInputsPerItem: tc(Ex.shopInfo, ox.shopInfo, ox.userInputsPerItem, Hx, rx)
+           }
+         },
+         Ix = () => {
+           var xx;
+           return null !== (xx = Gx.current) && void 0 !== xx ? xx : ox
+         },
+         lx = xx => {
+ ... (84 more added lines; see GitHub link above)
```

#### 398. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L9011` → after: `L8327-L8328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R8327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L8327-L8328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L8327-L8328) · [Before (L9011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L9011)

```diff
-           listed: tf
+           toggle: Hx,
+           Ix: Kx
```

#### 399. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L9013-L9035` → after: `L8330-L8353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R8330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L8330-L8353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L8330-L8353) · [Before (L9013-L9035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L9013-L9035)

```diff
-         return tf
-       }));
-       if (jf) {
-         const ff = [];
-         for (const tf of Sf.recipes) {
-           var vf;
-           const If = null !== (vf = Pf.get(tf.name)) && void 0 !== vf && vf.hideIngredients ? [] : tf.requires.flatMap((ff => {
-               let {
-                 items: tf
-               } = ff;
-               return tf.flatMap((ff => [ff, qd(ff, Vf, zf)]))
-             })),
-             bf = Sd(uf, [tf.name, qd(tf.name, Vf, zf)], If);
-           null !== bf && ff.push({
-             item: tf,
-             rank: bf
- ... (7 more removed lines; see GitHub link above)
+         const rx = 0 !== Object.keys(Ix().shopInfo).length;
+         Kx && Mx(Kx), !rx || Hx && Ex ? Dx.d.set({
+           openEverythingMenuName: null
+         }) : Dx.d.set({
+           openEverythingMenuName: rH.l.SHOP
+         })
+       })), (0, XH.g)(OB.j, (xx => {
+         Mx(xx), Dx.d.set({
+           openEverythingMenuName: rH.l.SHOP
+         })
+       })), (0, XH.g)("closeShopOnDamaged", (() => {
+         Ex && Dx.d.set({
+           openEverythingMenuName: null
+         })
+       })), (0, XH.g)("overShopInfo", (xx => {
+         gx(xx)
+ ... (8 more added lines; see GitHub link above)
```

#### 400. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L9037-L9071` → after: `L8355-L8366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R8355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L8355-L8366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L8355-L8366) · [Before (L9037-L9071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L9037-L9071)

```diff
-       } else {
-         if (mf && mf.size > 0) {
-           const ff = Sf.recipes.filter((ff => !ff.listed && mf.has(Nd(ff))));
-           hf = hf.concat(ff)
-         }
-         hf = (0, Rd.k)(hf, Rf, Pf, yf), mf && (hf = (0, Rd.h)(hf, mf, Nd))
-       }
-       const Nf = ff => hf.find((tf => Nd(tf) === ff)),
-         Gf = `${df}|${uf}`,
-         [Zf, xf] = (0, ef.useState)(null),
-         Mf = (null === Zf || void 0 === Zf ? void 0 : Zf.context) === Gf ? Zf.key : null,
-         Wf = af ? Nd(af) : null,
-         qf = null !== (If = null !== (bf = Nf(Wf)) && void 0 !== bf ? bf : Nf(Mf)) && void 0 !== If ? If : hf[0],
-         gf = qf ? Nd(qf) : null,
-         Ff = qf ? {
-           name: qf.name,
- ... (19 more removed lines; see GitHub link above)
+       })), (0, ux.i)("shopInfo", (xx => {
+         Ex ? qx({
+           ...Vx(xx),
+           awaitingPurchase: !1
+         }) : lx(xx)
+       })), (0, Kx.useLayoutEffect)((() => {
+         Ex && (ax.current = (0, Uf.q)(Ix().shopInfo), yx())
+       }), [Ex]);
+       const Jx = (0, Kx.useRef)({
+         playerIds: Hx,
+         localPlayerId: rx
+       });
```

#### 401. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L9073-L9084` → after: `L8368-L8372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R8368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L8368-L8372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L8368-L8372) · [Before (L9073-L9084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L9073-L9084)

```diff
-         const ff = bt.current;
-         if (!ff || nt <= ff.afterRender) return;
-         if (bt.current = null, ff.key !== gf) return;
-         const tf = It();
-         var If;
-         null !== tf && void 0 !== tf && tf.press("primary") && !ff.held && (null === (If = tf.release) || void 0 === If || If.call(tf))
-       }));
-       const Et = ff => {
-           const tf = {
-             name: ff.name,
-             Ed: ff.Ed
-           };
+         Jx.current.playerIds === Hx && Jx.current.localPlayerId === rx || (Jx.current = {
+           playerIds: Hx,
+           localPlayerId: rx
+         }, Ex ? fx((xx => {
+           const Ex = Vx(xx.shopInfo);
```

#### 402. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L9086-L9087` → after: `L8374-L8441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R8374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L8374-L8441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L8374-L8441) · [Before (L9086-L9087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L9086-L9087)

```diff
-             choose: () => {
-               Ef(tf), (0, bd.p)(Tf.current)
+             ...xx,
+             ...Ex
+           }
+         })) : lx(Ix().shopInfo))
+       }), [Hx, rx]);
+       const ex = ox.selectedCategoryKey,
+         mx = (0, No.f)(),
+         Lx = (xx, Ex) => (0, OB.f)(ox.currencyAmounts, xx, Ex),
+         Wx = (xx, Ex) => {
+           var Hx, Kx, rx;
+           const vx = Gc(ex, xx),
+             fx = ox.shopInfo[ex].items[xx],
+             px = mx ? fx : function(xx) {
+               var Ex, Hx, Kx, rx, vx;
+               const Bx = xx.ifHyperRankUnsold;
+               if (!Bx) return xx;
+ ... (52 more added lines; see GitHub link above)
```

#### 403. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L9089-L9095` → after: `L8443-L8444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R8443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L8443-L8444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L8443-L8444) · [Before (L9089-L9095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L9089-L9095)

```diff
-             craft: () => {
-               var ff, If;
-               return Ef(tf), Nd(tf) !== Nd(qf) ? (bt.current = {
-                 key: Nd(tf),
-                 held: !0,
-                 afterRender: Lt.current
-               }, !0) : null !== (ff = null === (If = It()) || void 0 === If ? void 0 : If.press("primary")) && void 0 !== ff && ff
+             onPointerDown: xx => {
+               Yx && (Qx.current = (0, gB.w)(xx))
```

#### 404. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L9097-L9099` → after: `L8446-L8447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R8446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L8446-L8447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L8446-L8447) · [Before (L9097-L9099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L9097-L9099)

```diff
-             stopCraft: () => {
-               var ff, tf;
-               bt.current ? bt.current.held = !1 : null === (ff = It()) || void 0 === ff || null === (tf = ff.release) || void 0 === tf || tf.call(ff)
+             onPointerEnter: xx => {
+               Yx && !(0, gB.w)(xx) && bx(vx)
```

#### 405. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L9101-L9127` → after: `L8449-L8450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R8449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L8449-L8450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L8449-L8450) · [Before (L9101-L9127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L9101-L9127)

```diff
-             refuse: () => {
-               Nd(tf) !== Nd(qf) && Ef(tf), Bf((ff => ff + 1))
-             }
-           }
-         },
-         dt = () => {
-           var ff, tf, If;
-           (0, bd.p)(null !== (ff = null === (tf = rf.current) || void 0 === tf || null === (If = tf.querySelector(".CraftableItems")) || void 0 === If ? void 0 : If.children[tt]) && void 0 !== ff ? ff : null)
-         },
-         ct = hf.map(Nd).join("|"),
-         st = (0, ef.useRef)(ct);
-       return (0, ef.useEffect)((() => {
-         st.current !== ct && (st.current = ct, Kf && tt >= 0 && (0, et.h)() && dt())
-       })), (0, sf.jsxs)("div", {
-         className: "Craftables",
-         children: [(0, sf.jsx)("div", {
- ... (11 more removed lines; see GitHub link above)
+             onPointerLeave: xx => {
+               Yx && !(0, gB.w)(xx) && bx((xx => xx === vx ? null : xx))
```

#### 406. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L9129-L9164` → after: `L8452-L8505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R8452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L8452-L8505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L8452-L8505) · [Before (L9129-L9164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L9129-L9164)

```diff
-             blurOnEnter: !0
-           }, Cf), 0 === hf.length && jf && (0, sf.jsx)("div", {
-             className: "CraftingNoMatches SmallTextBold",
-             children: zf("general:noRecipesMatchSearch")
-           }), hf.length > 0 && (0, sf.jsxs)(sf.Fragment, {
-             children: [(0, sf.jsxs)("div", {
-               ref: rf,
-               className: "CraftablesLeftSide",
-               children: [(0, sf.jsx)(Bd.e, {
-                 lazyLoadedClassName: "CraftableItems",
-                 observerUpdateDeps: [JSON.stringify(hf.map((ff => {
-                   let {
-                     name: tf,
-                     Ed: If,
-                     haveIngredients: bf
-                   } = ff;
- ... (20 more removed lines; see GitHub link above)
+             style: {
+               zIndex: Object.keys(ox.shopInfo[ex].items).length - Ex
+             },
+             children: [ox.redDotInfo.itemHasRedDot(ex, xx) && (0, hx.jsx)(cx.b, {
+               top: "-6px",
+               right: "-6px"
+             }), px.badge && (0, hx.jsx)("div", {
+               className: "ShopBadgeContainer",
+               children: (0, hx.jsx)("div", {
+                 className: Bx()("ShopBadgeMain", px.badge.type),
+                 children: (0, hx.jsx)(UB.c, {
+                   text: px.badge.text
+                 })
+               })
+             }), (0, hx.jsx)("div", {
+               className: "ShopItemLeft",
+ ... (38 more added lines; see GitHub link above)
```

#### 407. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L9166-L9179` → after: `L8507-L8542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R8507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L8507-L8542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L8507-L8542) · [Before (L9166-L9179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L9166-L9179)

```diff
-                     },
-                     isSelected: Nd(qf) === ef,
-                     haveIngredients: bf,
-                     craftable: bf && !Pf.has(tf) && !(Nd(qf) === ef && ft),
-                     setHovered: Df,
-                     padActions: Et(ff),
-                     marked: Rf.has(tf),
-                     lock: Pf.get(tf),
-                     itemInfo: Vf
-                   }, ef)
-                 }))
-               }), (0, sf.jsx)(Md, {
-                 selectedIdx: tt,
-                 hidden: Kf && Of.steppingSlots
+                     })(ex, xx, Ex)
+                   },
+                   onSubmit: xx => {
+                     dx(xx)
+                   }
+                 }), ("dropdown" !== px.userInput.type || !px.userInput.autoSubmit) && (0, hx.jsx)(Tx.f, {
+                   className: "ItemCostButton",
+                   disabled: !jx && null !== Px,
+                   onClick: () => {
+                     dx()
+                   },
+                   children: (0, hx.jsx)(bc, {
+                     item: px,
+                     cost: Zx,
+                     currencyAmounts: ox.currencyAmounts
+                   })
+ ... (20 more added lines; see GitHub link above)
```

#### 408. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L9194-L9264` → after: `L8545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R8545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L8545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L8545) · [Before (L9194-L9264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L9194-L9264)

```diff
-           })]
-         })]
-       })
-     }
-     var Fd = If(2655),
-       Hd = If(11169);
-     class fc {
-       constructor(ff, tf, If) {
-         this.commit = ff, this.delayMs = tf, this.defers = If, this.pending = null, this.timer = void 0, this.held = !1, this.flush = () => {
-           clearTimeout(this.timer);
-           const ff = this.pending;
-           null !== ff && (this.pending = null, this.commit(ff))
-         }
-       }
-       type(ff) {
-         this.pending = ff, clearTimeout(this.timer), this.held || this.defers() ? this.held || (this.timer = setTimeout(this.flush, this.delayMs)) : this.flush()
- ... (55 more removed lines; see GitHub link above)
+           }, vx)
```

#### 409. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L9266-L9267` → after: `L8547-L8561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R8547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L8547-L8561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L8547-L8561) · [Before (L9266-L9267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L9266-L9267)

```diff
-         onPointerLeave: () => {
-           ef(!1)
+         ix = function(xx) {
+           for (const Ex in xx)
+             if (xx[Ex].smp) return !0;
+           return !1
+         }(ox.shopInfo),
+         zx = To(ox.shopInfo, ex),
+         Nx = function(xx, Ex) {
+           var Hx;
+           return !!Ex && !(null === (Hx = xx[Ex]) || void 0 === Hx || !Hx.loadout)
+         }(ox.shopInfo, ex),
+         Cx = () => {
+           (0, LB.f)({
+             page: (0, LB.d)(),
+             source: "shop"
+           })
```

#### 410. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L9269-L9314` → after: `L8563-L8573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R8563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L8563-L8573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L8563-L8573) · [Before (L9269-L9314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L9269-L9314)

```diff
-         children: Lf
-       })
-     }
- 
-     function Lc(ff) {
-       let {
-         categories: tf,
-         selectedCategory: If,
-         onSelect: bf
-       } = ff;
-       const {
-         t: Lf
-       } = (0, kf.B)(), [Ef, af] = (0, ef.useState)(!1), df = (0, ef.useRef)(null), Df = (0, ef.useCallback)((() => {
-         af(!1)
-       }), []);
-       return (0, Fd.d)(df, Df), (0, sf.jsxs)("div", {
- ... (30 more removed lines; see GitHub link above)
+         sx = (0, Uf.q)(ox.shopInfo),
+         xE = sx && Ex,
+         EE = () => {
+           var xx, Hx;
+           return (0, hx.jsxs)(hx.Fragment, {
+             children: [(null === (xx = ox.shopInfo[ex]) || void 0 === xx ? void 0 : xx.description) && (0, hx.jsx)(WE.b, {
+               level: 2,
+               surface: "raised",
+               className: "ShopCategoryDescription",
+               children: (0, hx.jsx)(UB.c, {
+                 text: ox.shopInfo[ex].description
```

#### 411. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L9316-L9317` → after: `L8575-L8578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R8575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L8575-L8578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L8575-L8578) · [Before (L9316-L9317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L9316-L9317)

```diff
-             }), (0, sf.jsx)("span", {
-               children: Lf(Ic(ff))
+             }), Ex && (0, hx.jsx)("div", {
+               className: "ShopItems",
+               "data-pad-initial-area": !0,
+               children: (0, OB.n)(null === (Hx = ox.shopInfo[ex]) || void 0 === Hx ? void 0 : Hx.items).map(((xx, Ex) => Wx(xx, Ex)))
```

#### 412. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L9319-L9415` → after: `L8580-L8592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R8580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L8580-L8592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L8580-L8592) · [Before (L9319-L9415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L9319-L9415)

```diff
-           }, null !== ff && void 0 !== ff ? ff : "all")))
-         })]
-       })
-     }
-     const nc = (0, ef.memo)((function(ff) {
-       let {
-         creativeScrollDiv: tf,
-         playerInvenNumSlots: If,
-         getSetHoveringForIdx: bf,
-         getPointerDownForIdx: Lf,
-         getPointerUpForIdx: Ef,
-         creativeSearchVal: df,
-         setCreativeSearchVal: Df,
-         creativeCategory: zf,
-         setCreativeCategory: uf,
-         show: of
- ... (81 more removed lines; see GitHub link above)
+           })
+         },
+         HE = (0, hx.jsx)("div", {
+           className: Bx()("ShopOnBoughtInfo", {
+             ShopOnBoughtInfoShow: null !== ox.onBoughtInfo
+           }),
+           children: (0, hx.jsx)(UB.c, {
+             text: px.current
+           })
+         });
+       return (0, hx.jsxs)(DB.e, {
+         className: Bx()("Menu ShopBody", {
+           ShopBodyBedwars: xE
```

#### 413. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L9417-L9424` → after: `L8594-L8629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R8594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L8594-L8629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L8594-L8629) · [Before (L9417-L9424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L9417-L9424)

```diff
-         Ff = (0, sf.jsxs)("div", {
-           className: "CreateItemSlotsScrollable",
-           children: [Rf && (0, sf.jsxs)("div", {
-             className: "CreativeScrollButtons",
-             children: [(0, sf.jsx)("div", {
-               className: "CreativeScrollButton Up",
-               onPointerDown: () => {
-                 Zf("up")
+         show: Ex,
+         children: [xE && ox.shopInfo[ex] && (0, hx.jsx)(Yc, {
+           shopInfo: ox.shopInfo,
+           selectedCategoryKey: ex,
+           selectCategory: Mx,
+           buy: Ux,
+           canAfford: Lx,
+           currencyAmounts: ox.currencyAmounts,
+           awaitingPurchase: ox.awaitingPurchase,
+           message: HE,
+           renderCategoryRows: EE,
+           manageLobby: vx ? Cx : null
+         }), 0 !== Object.keys(ox.shopInfo).length && !sx && (0, hx.jsxs)(hx.Fragment, {
+           children: [(0, hx.jsxs)("div", {
+             className: "MenuSideBar",
+             children: [(0, hx.jsx)(Zx, {
+ ... (20 more added lines; see GitHub link above)
```

#### 414. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L9426-L9430` → after: `L8631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R8631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L8631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L8631) · [Before (L9426-L9430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L9426-L9430)

```diff
-               onPointerLeave: xf,
-               onPointerUp: xf,
-               children: (0, sf.jsx)(mf.b, {
-                 name: "arrow-up"
-               })
+               padStartsOnTab: (0, eB.f)(ex)
```

#### 415. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L9432-L9461` → after: `L8633-L8640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R8633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L8633-L8640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L8633-L8640) · [Before (L9432-L9461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L9432-L9461)

```diff
-               className: "CreativeScrollButton Down",
-               onPointerDown: () => {
-                 Zf("down")
-               },
-               onPointerLeave: xf,
-               onPointerUp: xf,
-               children: (0, sf.jsx)(mf.b, {
-                 name: "arrow-up"
-               })
-             })]
-           }), (0, sf.jsxs)("div", {
-             className: "CreativeItemSlots",
-             ref: tf,
-             children: [0 === Af.length && "" !== df && (0, sf.jsx)("div", {
-               className: "CreativeItemSlotsEmpty",
-               children: Cf("general:noResults")
- ... (14 more removed lines; see GitHub link above)
+               className: "MenuSideBarFooter",
+               children: ox.currencyAmounts && Object.keys(ox.currencyAmounts).map((xx => {
+                 const Hx = ox.currencyAmounts[xx];
+                 return Hx.hidden ? null : (0, hx.jsx)(Sc, {
+                   currency: xx,
+                   info: Hx,
+                   smaller: nx,
+                   show: Ex
```

#### 416. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L9465-L9494` → after: `L8644-L8671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R8644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L8644-L8671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L8644-L8671) · [Before (L9465-L9494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L9465-L9494)

```diff
-           })]
-         });
-       return (0, sf.jsxs)("div", {
-         className: nf()("CreativeItemSlotsWrapper", Pf ? "WithRail" : "WithDropdown"),
-         children: [Pf && (0, sf.jsx)("div", {
-           className: "CreativeCategoryRail",
-           ref: yf,
-           style: {
-             "--rail-height": hf > 0 ? `${hf}px` : void 0,
-             "--tab-rows": Math.ceil(jf.length / 2)
-           },
-           children: jf.map((ff => (0, sf.jsx)(ec, {
-             labelKey: Ic(ff),
-             isSelected: Qf === ff,
-             onSelect: () => {
-               Vf(ff)
- ... (14 more removed lines; see GitHub link above)
+           }), (0, hx.jsxs)("div", {
+             className: "MenuBody ShopMenuBody",
+             children: [ix && (0, hx.jsx)(ff, {
+               show: Ex,
+               shopInfo: ox.shopInfo,
+               selectedCategoryKey: ex,
+               buy: (xx, Ex, Hx) => {
+                 Ux(xx, Ex, Hx)
+               },
+               canAfford: Lx,
+               message: ox.onBoughtInfo
+             }), Nx && Ex && (0, hx.jsxs)(hx.Fragment, {
+               children: [HE, (0, hx.jsx)(Df, {
+                 shopInfo: ox.shopInfo,
+                 selectedCategoryKey: ex,
+                 selectCategory: Mx,
+ ... (12 more added lines; see GitHub link above)
```

#### 417. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L9496` → after: `L8673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R8673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L8673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L8673) · [Before (L9496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L9496)

```diff
-           }), Ff]
+           })]
```

#### 418. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L9508-L9509` → after: `L8680-L8682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R8680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L8680-L8682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L8680-L8682) · [Before (L9508-L9509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L9508-L9509)

```diff
-         publicLobby: bf,
-         shownInGame: ef
+         item: Ex,
+         cost: Hx,
+         currencyAmounts: Kx
```

#### 419. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L9511-L9547` → after: `L8684-L8702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R8684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L8684-L8702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L8684-L8702) · [Before (L9511-L9547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L9511-L9547)

```diff
-       const Lf = ff.toLowerCase(),
-         nf = (0, tn.creativeItemIds)(),
-         Ef = ff => {
-           var tf;
-           const Lf = nf[ff];
-           return !(0, tn.itemIsDisabled)(Lf, bf, null === (tf = ef[Ec(Lf)]) || void 0 === tf || tf, If)
-         };
-       if ("" === Lf) return nf.map(((ff, tf) => tf)).filter((ff => !(0, tn.showOnlyInCreativeSearch)(nf[ff]))).filter(Ef);
-       const af = function(ff, tf) {
-         const If = [],
-           bf = [],
-           ef = [];
-         for (const [Lf, nf] of ff.entries()) nf === tf ? If.push(Lf) : tc(nf, tf) ? bf.push(Lf) : nf.includes(tf) && ef.push(Lf);
-         return [...If, ...bf, ...ef]
-       }(nf.map((ff => Ec(ff).toLowerCase())), Lf);
-       for (const [df, sf] of(0, tn.creativeAltNames)())
- ... (21 more removed lines; see GitHub link above)
+       const rx = !isNaN(Hx) && 0 !== Hx && (0, OB.i)(Kx, Ex.currency);
+       let vx = null;
+       return Ex.buyButtonText ? vx = Ex.buyButtonText : rx ? (vx = Hx, Ex.sell && (vx = -1 * Hx), vx = vx.toString()) : 0 === Hx ? vx = "Free" : Ex.isRewardedAd && (vx = "Watch ad"), (0, KK.F)(vx) || " " === vx ? null : (0, hx.jsxs)("div", {
+         className: "BuyItemCostAndIcon",
+         children: [rx && (0, hx.jsx)("div", {
+           style: {
+             color: Kx[Ex.currency].iconColour
+           },
+           className: "BuyItemIcon",
+           children: (0, hx.jsx)(tf, {
+             iconName: Kx[Ex.currency].icon
+           })
+         }), (0, hx.jsx)("div", {
+           className: "BuyItemCost",
+           children: (0, hx.jsx)(UB.c, {
+             text: vx
+ ... (3 more added lines; see GitHub link above)
```

#### 420. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L9552-L9553` → after: `L8707-L8710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R8707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L8707-L8710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L8707-L8710) · [Before (L9552-L9553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L9552-L9553)

```diff
-         numSlots: tf,
-         renderSlot: If
+         item: Ex,
+         currInput: Hx,
+         updateInput: rx,
+         onSubmit: vx
```

#### 421. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L9557-L9583` → after: `L8714-L8773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R8714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L8714-L8773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L8714-L8773) · [Before (L9557-L9583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L9557-L9583)

```diff
-       } = (0, kf.B)(), Lf = (0, ef.useRef)(null);
-       var nf;
-       return nf = Lf, (0, ef.useLayoutEffect)((() => {
-         var ff;
-         const tf = null === (ff = nf.current) || void 0 === ff ? void 0 : ff.closest(".InvenBody");
-         if (!tf) return;
-         const If = () => {
-           tf.style.zoom = "";
-           const ff = parseFloat(getComputedStyle(document.documentElement).fontSize),
-             If = window.innerWidth - 2 * ff,
-             bf = tf.getBoundingClientRect().width;
-           bf > If && (tf.style.zoom = "" + If / bf)
-         };
-         return If(), window.addEventListener("resize", If), () => {
-           window.removeEventListener("resize", If), tf.style.zoom = ""
-         }
- ... (11 more removed lines; see GitHub link above)
+       } = (0, fx.J)(), ox = (0, Kx.useRef)(null);
+       if ((0, Kx.useEffect)((() => {
+           const xx = ox.current;
+           xx && xx.value !== Hx && document.activeElement !== xx && (xx.value = null !== Hx && void 0 !== Hx ? Hx : "")
+         }), [Hx]), !Ex.userInput) return null;
+       let cx = Ex.userInput;
+       if (Rx.featureFlags.sanitizeShopInput && "text" === Ex.userInput.type && (cx = {
+           type: "number",
+           placeholderText: "Numbers Only"
+         }), "text" === cx.type || "number" === cx.type) {
+         var Tx, px;
+         console.assert(void 0 !== Hx, `Rendered ItemUserInput but currInput is undefined. Item: ${JSON.stringify(Ex)}`);
+         const xx = "text" === cx.type && cx.wordCharsOnly;
+         return (0, hx.jsx)("div", {
+           className: "ShopItemUserInput ShopItemUserInputTextWrapper",
+           children: (0, hx.jsx)(Qx.b, {
+ ... (44 more added lines; see GitHub link above)
```

#### 422. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L9588-L9589` → after: `L8778-L8780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R8778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L8778-L8780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L8778-L8780) · [Before (L9588-L9589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L9588-L9589)

```diff
-         jt: tf,
-         initialPasskey: If
+         userInput: Ex,
+         currInput: Hx,
+         updateInput: Kx
```

#### 423. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L9591-L9613` → after: `L8782-L8803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R8782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L8782-L8803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L8782-L8803) · [Before (L9591-L9613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L9591-L9613)

```diff
-       const {
-         t: bf
-       } = (0, kf.B)(), [Lf, nf] = (0, ef.useState)(If), [Ef, af] = (0, ef.useState)(If);
-       (0, ef.useEffect)((() => {
-         nf(If), af(If)
-       }), [...tf]);
-       return (0, sf.jsxs)("div", {
-         className: "IronChestPasskeyEditorWrapper",
-         children: [(0, sf.jsx)("div", {
-           className: "SmallTextBold",
-           children: bf("ironChest:currentPasskey", {
-             currentPasskey: Lf.join("")
-           })
-         }), (0, sf.jsx)(od, {
-           className: "IronChestPasskeyEditor",
-           Aa: Ef,
- ... (7 more removed lines; see GitHub link above)
+       const rx = (0, RH.m)("players"),
+         vx = (0, RH.m)("hiddenPlayerNames"),
+         Bx = (0, XB.j)(rx.ids, rx.localId, Ex);
+       return (0, hx.jsx)("div", {
+         className: "ShopItemUserInput ShopItemUserInputDropdown",
+         children: (0, hx.jsx)(uH.d, {
+           revealOnOpen: !0,
+           options: Bx.map((xx => {
+             const {
+               name: Ex
+             } = rx.byId[xx];
+             return {
+               value: xx,
+               label: null === Ex ? "" : (0, MB.f)(Ex, vx)
+             }
+           })),
+ ... (6 more added lines; see GitHub link above)
```

#### 424. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L9615` → after: `L8805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R8805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L8805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L8805) · [Before (L9615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L9615)

```diff
-         })]
+         })
```

#### 425. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L9619-L9620` → after: `L8809-L8813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R8809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L8809-L8813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L8809-L8813) · [Before (L9619-L9620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L9619-L9620)

```diff
-     function uc(ff, tf) {
-       return "Iron" === ff.type && ff.ironChest.ownerDbId === tf
+     function wc(xx) {
+       let {
+         ids: Ex
+       } = xx;
+       return Ex
```

#### 426. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L9625-L9643` → after: `L8818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R8818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L8818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L8818) · [Before (L9625-L9643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L9625-L9643)

```diff
-         variation: tf,
-         canCraft: If,
-         show: bf,
-         creativeMounted: ef,
-         specialItemRef: Lf,
-         draggedInfo: Ef,
-         getSetHovering: af,
-         getPointerDownForIdx: df,
-         getPointerUpForIdx: Df,
-         enchantingTablePosition: zf,
-         enchantingTableBlockName: uf,
-         selectedCraftable: Xf,
-         dispatchSelectedCraftable: of,
-         creativeScrollDiv: Cf,
-         creativeSearchVal: wf,
-         setCreativeSearchVal: Jf,
- ... (3 more removed lines; see GitHub link above)
+         localId: Ex
```

#### 427. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L9645-L9732` → after: `L8820-L8832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R8820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L8820-L8832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L8820-L8832) · [Before (L9645-L9732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L9645-L9732)

```diff
-       const {
-         userContext: Kf
-       } = (0, Uf.c)(), {
-         t: lf
-       } = (0, kf.B)(), Bf = (0, pf.g)("inventory", (ff => ff.chest)), Qf = (0, pf.g)("inventory", (ff => ff.player.length)), Yf = (0, pf.g)("inventory", (ff => ff.creative));
-       if (0 === Qf) return null;
-       let Af, Sf;
-       const Vf = ff => {
-           const tf = Qf + ff;
-           return (0, sf.jsx)(bt, {
-             idx: tf,
-             draggedInfo: Ef,
-             specialItemInfo: Lf.current,
-             setHovered: af(tf),
-             pointerDown: df(tf),
-             pointerUp: Df(tf)
- ... (72 more removed lines; see GitHub link above)
+       return Ex
+     }
+     var Fc = Hx(1987);
+     const Xc = (0, Hx(1729).h)((xx => xx.PadLobbyShortcuts)),
+       qc = (0, Kx.lazy)((() => Promise.resolve().then((() => Hx(6641))).then((xx => xx.inGameUiLoaded().then((() => ({
+         default: xx.Lobbyleaderboard
+       }))))))),
+       gc = (0, Kx.lazy)((() => Promise.all([Hx.e(297), Hx.e(322)]).then((() => Hx(42628))).then((xx => ({
+         default: xx.LobbyManageView
+       })))));
+ 
+     function Vc(xx) {
+       let {
```

#### 428. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L9734-L9739` → after: `L8834-L8849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R8834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L8834-L8849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L8834-L8849) · [Before (L9734-L9739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L9734-L9739)

```diff
-       }) : null;
-       const Rf = !!Bf || If && !!tf;
-       return (0, sf.jsx)("div", {
-         className: `InvenLeftSide ${Af}`,
-         "data-pad-inventory-start": Rf ? "" : void 0,
-         children: Sf
+       } = xx;
+       return Ex ? (0, hx.jsx)(Ic, {}) : null
+     }
+ 
+     function Ic() {
+       const xx = (0, mB.d)();
+       return (0, hx.jsxs)(hx.Fragment, {
+         children: [(0, hx.jsx)(Xc, {}), (0, hx.jsxs)(Kx.Suspense, {
+           fallback: (0, hx.jsx)("div", {
+             className: "CharacterCustomisationLoading",
+             children: (0, hx.jsx)(nx.d, {})
+           }),
+           children: [xx && (0, hx.jsx)(gc, {
+             leaderboard: (0, hx.jsx)(qc, {})
+           }), !xx && (0, hx.jsx)(qc, {})]
+         })]
```

#### 429. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L9742-L9767` → after: `L8852-L8890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R8852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L8852-L8890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L8852-L8890) · [Before (L9742-L9767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L9742-L9767)

```diff
-     var oc = If(726),
-       Cc = If(22736),
-       wc = If(22740),
-       Uc = If(22742);
-     const Jc = {
-       Helmet: {
-         sprite: "empty_armor_slot_helmet",
-         image: If(22746)
-       },
-       Chestplate: {
-         sprite: "empty_armor_slot_chestplate",
-         image: wc
-       },
-       Gauntlets: {
-         sprite: "empty_armor_slot_gauntlets",
-         image: Uc
- ... (10 more removed lines; see GitHub link above)
+     Hx(4386);
+     var lc = Hx(1884),
+       yc = Hx(3953),
+       Uc = Hx(4414),
+       kc = Hx(1774),
+       Mc = Hx(4508),
+       Jc = Hx(4416),
+       ec = Hx(4670),
+       mc = Hx(3079),
+       Lc = Hx(4813),
+       Oc = Hx(3075),
+       Wc = Hx(6649),
+       ic = Hx(891),
+       zc = Hx(2879);
+     const Nc = ["pointerdown", "pointermove", "keydown", "wheel", "touchstart", "scroll", "blur", "focus"];
+     var Cc = Hx(2982),
+ ... (23 more added lines; see GitHub link above)
```

#### 430. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L9769` → after: `L8892-L8898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R8892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L8892-L8898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L8892-L8898) · [Before (L9769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L9769)

```diff
-     function rc(ff) {
+     function TT() {
+       (0, fT.k)(cT, {
+         lowPriority: !1
+       })
+     }
+ 
+     function pT() {
```

#### 431. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L9771-L9774` → after: `L8900-L8948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R8900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L8900-L8948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L8900-L8948) · [Before (L9771-L9774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L9771-L9774)

```diff
-         sprite: tf,
-         image: If
-       } = Jc[ff];
-       return Ma(tf, Za.j.ITEM, If)
+         t: xx
+       } = (0, fx.J)(), [Ex, Hx] = (0, Kx.useState)("starting"), rx = (0, Kx.useRef)(null), vx = (0, VH.b)(), Bx = (0, Kx.useRef)(null), cx = (0, Kx.useCallback)((() => {
+         const xx = rx.current;
+         null !== xx.error && xx.load();
+         const Ex = xx.play();
+         Bx.current = Ex, Ex.catch((xx => {
+           (0, KT.c)("Failed to play Super Rank video", xx), vx.current && Bx.current === Ex && Hx("failed")
+         }))
+       }), [vx]);
+       return (0, Kx.useEffect)((() => {
+         const xx = rx.current;
+         let Ex;
+ 
+         function Hx() {
+           clearTimeout(Ex), Ex = setTimeout(cx, 3e3)
+         }
+ ... (33 more added lines; see GitHub link above)
```

#### 432. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L9779-L9787` → after: `L8953-L8958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R8953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L8953-L8958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L8953-L8958) · [Before (L9779-L9787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L9779-L9787)

```diff
-         draggedInfo: tf,
-         specialItemInfo: If,
-         craftFlyAnims: bf,
-         getSetHovering: ef,
-         getPointerDownForIdx: Lf,
-         getPointerUpForIdx: nf,
-         variation: Ef,
-         canCraft: af,
-         isNewSlot: df
+         tierId: Ex,
+         wearer: Hx,
+         onBack: Kx,
+         cta: rx,
+         recipient: vx,
+         afterCta: ox
```

#### 433. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L9789-L9824` → after: `L8960-L8996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R8960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L8960-L8996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L8960-L8996) · [Before (L9789-L9824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L9789-L9824)

```diff
-       const Df = (0, pf.g)("inventory", (ff => ff.player.length));
-       return 0 === Df ? null : (0, sf.jsxs)("div", {
-         className: "InvenBodyRight",
-         children: [(0, sf.jsx)("div", {
-           className: "ArmourItemSlots",
-           children: new Array(oc.b.length).fill(0).map(((ff, zf) => {
-             const uf = Df - oc.b.length + zf;
-             return (0, sf.jsx)(bt, {
-               idx: uf,
-               draggedInfo: tf,
-               specialItemInfo: If,
-               craftFlyHoldbackInfo: ct(bf, uf),
-               setHovered: ef(uf),
-               pointerDown: Lf(uf),
-               pointerUp: nf(uf),
-               defaultIconB64: rc(oc.b[zf]),
- ... (20 more removed lines; see GitHub link above)
+       const {
+         t: cx
+       } = (0, fx.J)(), px = "hyper" === (0, ix.l)(Ex).look;
+       return (0, hx.jsxs)("div", {
+         className: Bx()("StoreSuperRankDetail", {
+           StoreHyperRankDetail: px
+         }),
+         children: [(0, hx.jsxs)("div", {
+           className: "StoreDetailHeader",
+           children: [(0, hx.jsx)(Tx.c, {
+             className: "StoreDetailBackButton",
+             onClick: Kx,
+             padBack: !0,
+             showPress: !0,
+             children: cx("general:back")
+           }), (0, hx.jsx)("div", {
+ ... (21 more added lines; see GitHub link above)
```

#### 434. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L9828-L9836` → after: `L9000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R9000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L9000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L9000) · [Before (L9828-L9836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L9828-L9836)

```diff
-     var Oc = If(3082),
-       kc = If(3068),
-       Kc = If(5273);
-     const lc = ["Unable to create vertex buffer"];
-     let Bc = {};
-     (0, kc.onGameReset)((() => {
-       Bc = {}
-     }));
-     var Qc = If(40635);
+     const PT = (0, Kx.createContext)(!1);
```

#### 435. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L9838` → after: `L9002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R9002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L9002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L9002) · [Before (L9838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L9838)

```diff
-     function Yc(ff) {
+     function ZT() {
```

#### 436. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L9840-L10009` → after: `L9004-L9029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R9004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L9004-L9029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L9004-L9029) · [Before (L9840-L10009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L9840-L10009)

```diff
-         e: tf,
-         idx: If
-       } = ff, bf = (0, Hf.l)(ff.readInventory(), If), ef = (0, Hf.o)(tf); - 1 === If ? function(ff, tf) {
-         const {
-           draggedInfoRef: If,
-           removeItem: bf,
-           removeDraggedInfoRef: ef,
-           close: Lf
-         } = ff;
-         if (If.current) {
-           const ff = tf && If.current.amount || 1;
-           bf(If.current.idx, ff, !0) && (If.current.amount -= ff, If.current.amount <= 0 && ef())
-         } else tf && Lf()
-       }(ff, ef) : If === Ff ? function(ff, tf) {
-         const {
-           e: If,
- ... (154 more removed lines; see GitHub link above)
+         t: xx
+       } = (0, fx.J)();
+       return (0, hx.jsxs)("ul", {
+         className: "StorePerks",
+         children: [(0, hx.jsxs)("li", {
+           children: [(0, hx.jsx)(ox.c, {
+             name: "check"
+           }), (0, hx.jsx)(ET.g, {
+             text: xx("store:colourfulNames")
+           })]
+         }), (0, hx.jsxs)("li", {
+           children: [(0, hx.jsx)(ox.c, {
+             name: "check"
+           }), xx("store:perkCapes")]
+         }), (0, hx.jsxs)("li", {
+           children: [(0, hx.jsx)(ox.c, {
+ ... (10 more added lines; see GitHub link above)
```

#### 437. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L10012-L10013` → after: `L9032-L9035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R9032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L9032-L9035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L9032-L9035) · [Before (L10012-L10013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L10012-L10013)

```diff
-     function Ac(ff, tf, If) {
-       return Math.round((tf + ff) * If) / If - tf
+     function jT(xx, Ex) {
+       return 1 === Ex ? xx("store:oneDayLeft") : xx("store:daysLeft", {
+         days: Ex
+       })
```

#### 438. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L10018-L10039` → after: `L9039-L9043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R9039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L9039-L9043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L9039-L9043) · [Before (L10018-L10039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L10018-L10039)

```diff
-       const tf = window.devicePixelRatio || 1,
-         If = Sc.get(ff);
-       if (If && If.pixelRatio === tf && If.width === window.innerWidth && If.height === window.innerHeight) return If;
-       let bf = 0,
-         ef = 0;
-       const Lf = ff.offsetParent;
-       if (Lf) {
-         const ff = Lf.getBoundingClientRect();
-         bf = ff.left + Lf.clientLeft, ef = ff.top + Lf.clientTop
-       }
-       const nf = {
-         left: bf,
-         top: ef,
-         pixelRatio: tf,
-         width: window.innerWidth,
-         height: window.innerHeight,
- ... (6 more removed lines; see GitHub link above)
+       let {
+         daysLeft: Ex,
+         totalDays: Hx,
+         urgent: Kx
+       } = xx;
```

#### 439. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L10041-L10045` → after: `L9045-L9062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R9045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L9045-L9062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L9045-L9062) · [Before (L10041-L10045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L10041-L10045)

```diff
-         left: bf,
-         top: ef,
-         pixelRatio: Lf
-       } = Vc(ff);
-       return `translate(${Ac(tf,bf,Lf)}px, ${Ac(If,ef,Lf)}px)`
+         t: rx
+       } = (0, fx.J)(), vx = Hx > 0 ? Math.min(1, Math.max(.03, Ex / Hx)) : 1;
+       return (0, hx.jsxs)("div", {
+         className: Bx()("StoreSuperRankMeterArea", {
+           StoreSuperRankMeterUrgent: Kx
+         }),
+         children: [(0, hx.jsx)("span", {
+           className: "StoreSuperRankDaysLeft",
+           children: jT(rx, Ex)
+         }), (0, hx.jsx)("div", {
+           className: "StoreSuperRankMeter",
+           children: (0, hx.jsx)("i", {
+             style: {
+               width: 100 * vx + "%"
+             }
+           })
+ ... (2 more added lines; see GitHub link above)
```

#### 440. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L10050-L10056` → after: `L9084-L9173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R9084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L9084-L9173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L9084-L9173) · [Before (L10050-L10056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L10050-L10056)

```diff
-         halfRem: tf
-       } = Vc(ff);
-       return jc(ff, tf, tf)
-     }
- 
-     function Pc(ff, tf) {
-       return !!tf && tf.name === ff.name
+         t: ux
+       } = (0, fx.J)(), ax = Date.now(), Rx = (0, ix.r)(ax), tx = "hyper" === Rx.look, Ax = tx ? void 0 : TT, bx = (0, ET.o)(Hx), Qx = (0, ix.s)(ax), {
+         days: nx
+       } = Qx.product, wx = ux("store:recipientHasSuperRank", {
+         giftDays: nx
+       }), Dx = null === (Ex = eE("subscribed" === Hx)) || void 0 === Ex ? void 0 : Ex.text, Fx = tx && !bx && "subscribed" !== Hx && "pending" !== Hx && (0, ZE.subscriptionsSold)(), [Xx, qx] = (0, Kx.useState)(!0), gx = (0, Kx.useContext)(PT);
+       return (0, hx.jsxs)(WE.b, {
+         level: 3,
+         size: "medium",
+         interactive: !0,
+         surface: "content",
+         className: Bx()("StoreTile StoreSuperRankTile", {
+           StoreTileGift: bx,
+           StoreSuperRankTileUrgent: "recharge" === Hx && rx,
+           StoreSuperRankTileWithChip: cx,
+           StoreSuperRankTileGiftReady: "gift" === Hx,
+ ... (74 more added lines; see GitHub link above)
```

#### 441. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L10060-L10067` → after: `L9180-L9182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R9180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L9180-L9182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L9180-L9182) · [Before (L10060-L10067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L10060-L10067)

```diff
-       return Xf.gameBridge.latest("inventory")
-     }
- 
-     function mc(ff, tf, If) {
-       return Xf.gameBridge.send("removeInventoryItem", {
-         slot: ff,
-         amount: tf,
-         drop: If
+       return (0, hx.jsx)("span", {
+         className: "NewBadge",
+         children: "NEW"
```

#### 442. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L10072` → after: `L9191-L9216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R9191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L9191-L9216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L9191-L9216) · [Before (L10072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L10072)

```diff
-       return (0, Hf.j)(ff, Xf.gameBridge.latest("itemInfo"), Xf.gameBridge.latest("stationItems").enchantable)
+       let {
+         character: Ex,
+         drawn: Hx,
+         onDrawn: rx
+       } = xx;
+       const vx = (0, Kx.useRef)(null);
+       if ((0, Kx.useContext)(PT)) return null;
+       const ox = (0, AT.c)(Ex);
+       return (0, hx.jsx)("div", {
+         className: Bx()("StoreCharacterLive", {
+           StoreCharacterLiveDrawn: Hx
+         }),
+         children: (0, hx.jsx)(Kx.Suspense, {
+           fallback: null,
+           children: (0, hx.jsx)(bT.d, {
+             ref: vx,
+ ... (10 more added lines; see GitHub link above)
```

#### 443. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L10077-L10082` → after: `L9236-L9246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R9236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L9236-L9246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L9236-L9246) · [Before (L10077-L10082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L10077-L10082)

```diff
-         show: tf,
-         close: If,
-         canCraft: bf,
-         variation: Lf,
-         inventoryItemsMoveable: nf,
-         setCraftFlyAnims: Ef
+         tile: Hx,
+         seasonPass: rx,
+         canGoLive: vx,
+         live: cx,
+         busy: Tx,
+         highlight: px,
+         onLiveStart: Px,
+         onLiveEnd: Zx,
+         onOpen: jx,
+         onAct: Yx,
+         onNeedRecipient: Sx
```

#### 444. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L10084-L10201` → after: `L9248-L9270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R9248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L9248-L9270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L9248-L9270) · [Before (L10084-L10201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L10084-L10201)

```diff
-       (0, pf.i)("itemInfo");
-       const [af, df] = (0, ef.useState)(null), [sf, Df] = (0, ef.useState)(null), [zf, uf] = (0, ef.useState)(!1), of = (0, ef.useRef)(null), Cf = (0, ef.useRef)(null), wf = (0, ef.useRef)(null), Uf = (0, ef.useRef)(null), [Jf, rf] = (0, ef.useReducer)((ff => ff + 1), 0), Tf = (0 … [truncated]
-         tf && rf()
-       }), [tf, rf]), Of = (0, ef.useCallback)((() => {
-         Cf.current = null, jf.current = null, Tf()
-       }), [Tf]), kf = (0, ef.useCallback)(((ff, tf) => {
-         Ef((If => If.map((If => "ingredient" === If.kind ? If : If.zc === ff ? {
-           ...If,
-           zc: tf,
-           to: (0, Hf.g)(tf)
-         } : If.zc === tf ? {
-           ...If,
-           zc: ff,
-           to: (0, Hf.g)(ff)
-         } : If))))
-       }), [Ef]), Kf = (0, ef.useCallback)(((ff, tf) => {
- ... (102 more removed lines; see GitHub link above)
+       const {
+         t: dx
+       } = (0, fx.J)(), {
+         pack: Gx,
+         state: ux
+       } = Hx, ax = lc.c[Gx], Rx = (0, lc.d)(Gx), tx = (0, Cc.l)(Gx), Ax = Mc.h[tx], bx = qT.has(tx), {
+         tier: Qx
+       } = ax, nx = (0, DT.i)(Gx), wx = "legendary" === Qx || "mythic" === Qx || "ultra" === Qx, Dx = (0, Kx.useRef)(null);
+       (0, RT.b)(Dx, "epic" === Qx || wx || bx);
+       const [Fx, Xx] = (0, Kx.useState)(!1);
+       return !cx && Fx && Xx(!1), (0, hx.jsxs)(WE.b, {
+         level: 3,
+         size: "medium",
+         interactive: !0,
+         surface: "content",
+         ref: Dx,
+ ... (7 more added lines; see GitHub link above)
```

#### 445. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L10203-L10336` → after: `L9272-L9357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R9272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L9272-L9357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L9272-L9357) · [Before (L10203-L10336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L10203-L10336)

```diff
-         Gf = (0, ef.useCallback)((ff => tf => {
-           const bf = (0, Hf.r)(tf);
-           if (bf || Kf(tf.pageX, tf.pageY), nf)
-             if (vf(tf.pointerId)) void 0 !== tf.pointerId && Pf.current.add(tf.pointerId);
-             else {
-               if (Nf(tf), bf) {
-                 Sf.current = tf.timeStamp, mf.current.itemBeingDragged = !0, Rf.current = tf.pointerId;
-                 const If = (0, Hf.l)(yc(), ff);
-                 if (If && If.amount && If.amount > 0) {
-                   const If = tf.pageX,
-                     bf = tf.pageY,
-                     ef = yf.current.x,
-                     Lf = yf.current.y;
-                   clearTimeout(Vf.current), Vf.current = setTimeout((() => {
-                     if (Cf.current && Cf.current.idx === ff && (Math.abs(If - yf.current.x) < 20 && Math.abs(bf - yf.current.y) < 20 || ef === yf.current.x && Lf === yf.current.y) && mf.current.itemBeingDragged) {
-                       const ff = yc(),
- ... (118 more removed lines; see GitHub link above)
+         onPointerLeave: Zx,
+         children: [(0, hx.jsx)("div", {
+           className: "StoreCharacterBackdrop",
+           children: Ax && (0, hx.jsx)(Ax, {
+             simple: !0
+           })
+         }), wx && (0, hx.jsx)("div", {
+           className: "StoreCharacterRays"
+         }), (0, hx.jsxs)(kx.LinkPreserveSearch, {
+           className: "StoreCharacterLink",
+           to: (0, dT.g)({
+             kind: "pack",
+             pack: Gx
+           }, Date.now()),
+           "data-store-item": Gx,
+           onClick: xx => {
+ ... (70 more added lines; see GitHub link above)
```

#### 446. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L10349-L10354` → after: `L9361-L9382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R9361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L9361-L9382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L9361-L9382) · [Before (L10349-L10354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L10349-L10354)

```diff
-       const [tf, If] = (0, ef.useState)(ff);
-       return ff && !tf && If(!0), (0, ef.useEffect)((() => {
-         if (tf) return;
-         let ff = !0;
-         const bf = () => {
-             ff && (ff = !1, If(!0))
+       let {
+         tiles: Ex,
+         busy: Hx,
+         highlightItem: rx,
+         onOpen: vx,
+         onAct: Bx,
+         onNeedRecipient: ox,
+         livePack: fx,
+         setLivePack: cx
+       } = xx;
+       const [Tx] = (0, Kx.useState)(zc.h), px = (0, FT.c)();
+       return (0, hx.jsx)("div", {
+         className: "StoreCharacterGrid",
+         children: Ex.map((xx => (0, hx.jsx)(gT, {
+           tile: xx,
+           seasonPass: px,
+ ... (6 more added lines; see GitHub link above)
```

#### 447. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L10356-L10364` → after: `L9384-L9395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R9384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L9384-L9395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L9384-L9395) · [Before (L10356-L10364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L10356-L10364)

```diff
-           ef = "function" === typeof window.requestIdleCallback,
-           Lf = ef ? window.requestIdleCallback(bf, {
-             timeout: 2e3
-           }) : void 0,
-           nf = setTimeout(bf, ef ? 2e3 : 1e3);
-         return () => {
-           ff = !1, clearTimeout(nf), void 0 !== Lf && window.cancelIdleCallback(Lf)
-         }
-       }), [tf]), tf
+           onLiveEnd: () => {
+             cx((Ex => Ex === xx.pack ? null : Ex))
+           },
+           onOpen: () => {
+             vx(xx.pack)
+           },
+           onAct: () => {
+             Bx(xx.pack)
+           },
+           onNeedRecipient: ox
+         }, xx.pack)))
+       })
```

#### 448. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L10366-L10373` → after: `L9397-L9410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R9397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L9397-L9410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L9397-L9410) · [Before (L10366-L10373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L10366-L10373)

```diff
-     var xc = If(755),
-       ic = If(4240),
-       Mc = If(37459),
-       Wc = If(39580),
-       qc = If(5785),
-       gc = If(3019),
-       pc = If(40642);
-     const Fc = .146;
+     const IT = ["infernalCharacter", "wildSpiritsShark", "wildSpiritsWolfKnight"],
+       lT = [
+         ["edgarCharacter", "bubblesCharacter", "yetiCharacter", "camillaCharacter"],
+         ["astroVex", "astroNova", "astroRex", "astroZara"],
+         ["wildSpiritsKitsune", "wildSpiritsBear"],
+         ["winter2026Snowman", "winter2026Jolly"],
+         ["y2kRoy", "y2kTilly", "y2kEla", "y2kAlice"],
+         ["springDaisy", "springHarry", "springGnome", "springPoppy"],
+         ["snorklesonCharacter", "robinCharacter", "sableCharacter", "ronCharacter"]
+       ].flat();
+     var yT = Hx(917);
+     const UT = new URLSearchParams(window.location.search).has("storeFeatured"),
+       kT = UT || "featured" === yT.d.store_featured_v1;
+     var MT = Hx(37576);
```

#### 449. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L10375-L10378` → after: `L9412-L9422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R9412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L9412-L9422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L9412-L9422) · [Before (L10375-L10378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L10375-L10378)

```diff
-     function Hc(ff, tf) {
-       const If = (ff - 32) / qc.c,
-         bf = Math.floor(Math.min(tf, 420, If));
-       return bf >= 200 ? bf : 0
+     function JT(xx) {
+       let {
+         title: Ex
+       } = xx;
+       return (0, hx.jsx)("h2", {
+         className: "StoreSectionDivider",
+         children: (0, hx.jsx)("span", {
+           className: "StoreSectionDividerTitle",
+           children: Ex
+         })
+       })
```

#### 450. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L10382` → after: `L9426-L9440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R9426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L9426-L9440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L9426-L9440) · [Before (L10382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L10382)

```diff
-       return ff.some((ff => ff >>> 16 > 0))
+       let {
+         mountAtOnce: Ex,
+         children: Hx
+       } = xx;
+       const rx = (0, Kx.useRef)(null),
+         [vx, Bx] = (0, Kx.useState)(Ex),
+         ox = (0, MT.c)();
+       return (0, Kx.useLayoutEffect)((() => {
+         const xx = rx.current;
+         xx && xx.getBoundingClientRect().top < xx.parentElement.getBoundingClientRect().bottom && Bx(!0)
+       }), []), vx || ox ? (0, hx.jsx)(hx.Fragment, {
+         children: Hx
+       }) : (0, hx.jsx)("div", {
+         ref: rx
+       })
```

#### 451. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L10386-L10389` → after: `L9444-L9452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R9444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L9444-L9452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L9444-L9452) · [Before (L10386-L10389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L10386-L10389)

```diff
-       var tf, If;
-       const bf = null === ff || void 0 === ff || null === (tf = ff.attributes) || void 0 === tf || null === (If = tf.customAttributes) || void 0 === If ? void 0 : If.enchantmentTier,
-         ef = "string" === typeof bf ? /^Tier ([1-5])$/.exec(bf) : null;
-       return null === ef ? 0 : Number(ef[1])
+       const [Ex, Hx] = (0, Kx.useState)(null), [rx, vx] = (0, Kx.useState)(xx.hidden);
+       return rx !== xx.hidden && (vx(xx.hidden), xx.hidden || Hx(null)), (0, hx.jsx)(PT.Provider, {
+         value: xx.hidden,
+         children: (0, hx.jsx)(LT, {
+           ...xx,
+           livePack: Ex,
+           setLivePack: Hx
+         })
+       })
```

#### 452. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L10391-L10399` → after: `L9454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R9454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L9454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L9454) · [Before (L10391-L10399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L10391-L10399)

```diff
-     new URLSearchParams(window.location.search);
-     const Is = {
-       wear: {},
-       armour: null,
-       fps: null
-     };
-     var bs = If(11443);
-     const es = `.LeftCentre *, .Joystick, .TouchKey, .EffectInfo, .EffectInfosWrapper > :not(.EffectInfo), .ChatIconWrapper, .QuickChat, ${Ct.e}`,
-       Ls = ".EffectInfosWrapper, .ChatIcons";
+     const LT = (0, Kx.memo)(OT, ((xx, Ex) => Ex.hidden));
```

#### 453. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L10403` → after: `L9458-L9472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R9458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L9458-L9472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L9458-L9472) · [Before (L10403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L10403)

```diff
-         show: tf
+         layout: Ex,
+         livePack: Hx,
+         setLivePack: rx,
+         mountAtOnce: vx,
+         bundleGift: ox,
+         superRankTotalDays: cx,
+         busy: Tx,
+         highlightItem: px,
+         onOpen: Px,
+         onAct: Zx,
+         onNeedRecipient: jx,
+         dailyDropTile: Yx,
+         dealBanner: Sx,
+         rankWearer: dx,
+         portrait: Gx
```

#### 454. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L10405-L10432` → after: `L9474-L9542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R9474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L9474-L9542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L9474-L9542) · [Before (L10405-L10432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L10405-L10432)

```diff
-       const If = (0, ef.useRef)(null),
-         bf = function(ff, tf) {
-           const [If, bf] = (0, ef.useState)(0), Lf = (0, ef.useCallback)((ff => {
-             (0, CE.flushSync)((() => {
-               bf(ff)
-             }))
-           }), []);
-           return (0, ef.useLayoutEffect)((() => {
-             var tf;
-             const If = null === (tf = ff.current) || void 0 === tf ? void 0 : tf.parentElement,
-               bf = null === If || void 0 === If ? void 0 : If.querySelector(".InvenBody"),
-               ef = null === If || void 0 === If ? void 0 : If.closest(".EntireInventoryWrapper");
-             if (!If || !(bf instanceof HTMLElement) || !(ef instanceof HTMLElement)) return;
-             const nf = matchMedia(bs.e),
-               Ef = () => {
-                 if (nf.matches) return void Lf(0);
- ... (12 more removed lines; see GitHub link above)
+       const {
+         t: ux
+       } = (0, fx.J)(), ax = Ex.packs.filter((xx => void 0 === (0, lc.d)(xx.pack) && !(0, lc.j)(xx.pack))), Rx = Ex.packs.filter((xx => void 0 !== (0, lc.d)(xx.pack))), tx = Ex.packs.filter((xx => (0, lc.j)(xx.pack))), {
+         featured: Ax,
+         rest: bx
+       } = kT ? function(xx, Ex) {
+         const Hx = new Map(xx.map((xx => [xx.pack, xx]))),
+           Kx = xx => xx.flatMap((xx => {
+             const Ex = Hx.get(xx);
+             return Ex ? [Ex] : []
+           })),
+           rx = Kx(IT),
+           vx = Ex ? rx.slice(0, rx.length - rx.length % 2) : rx,
+           Bx = new Set([...IT, ...lT]),
+           ox = xx.filter((xx => !Bx.has(xx.pack)));
+         return {
+ ... (53 more added lines; see GitHub link above)
```

#### 455. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L10434-L10576` → after: `L9544-L9619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R9544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L9544-L9619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L9544-L9619) · [Before (L10434-L10576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L10434-L10576)

```diff
-               af = new ResizeObserver(Ef);
-             af.observe(If), af.observe(bf), af.observe(ef);
-             for (const ff of document.querySelectorAll(Ls)) af.observe(ff);
-             const df = new MutationObserver(Ef),
-               sf = document.querySelector(".InGameUi");
-             return null !== sf && df.observe(sf, {
-               attributes: !0,
-               attributeFilter: ["class"]
-             }), () => {
-               af.disconnect(), df.disconnect()
-             }
-           }), [ff, tf, Lf]), If
-         }(If, tf),
-         Lf = bf > 0,
-         Ef = tf && Lf,
-         [af, df] = (0, ef.useState)((() => fs(Es(Xf.gameBridge.latest("inventory").player)))),
- ... (127 more removed lines; see GitHub link above)
+               children: [nx && Dx, (0, hx.jsx)(VT, {
+                 tiles: Ax,
+                 busy: Tx,
+                 highlightItem: px,
+                 onOpen: Px,
+                 onAct: Zx,
+                 onNeedRecipient: jx,
+                 livePack: Hx,
+                 setLivePack: rx
+               })]
+             })
+           })]
+         }), (0, hx.jsxs)(eT, {
+           mountAtOnce: vx,
+           children: [ax.length > 0 && (0, hx.jsxs)(hx.Fragment, {
+             children: [(0, hx.jsx)(JT, {
+ ... (60 more added lines; see GitHub link above)
```

#### 456. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L10578-L10584` → after: `L9621-L9628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R9621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L9621-L9628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L9621-L9628) · [Before (L10578-L10584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L10578-L10584)

```diff
-         style: {
-           height: bf,
-           width: zf,
-           right: "calc(100% + 16px)",
-           bottom: -Math.round(bf * Fc)
-         },
-         "aria-hidden": !0
+         children: [mc.e, " ", Kx("store:giftFor", {
+           name: Ex
+         })]
+       }) : (0, hx.jsxs)("div", {
+         ...(0, Tx.hb)(),
+         className: "StoreDetailRecipient StoreDetailRecipientChoose",
+         onClick: Hx,
+         children: [mc.e, " ", Kx("store:chooseRecipient")]
```

#### 457. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L10589-L10606` → after: `L9633-L9637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R9633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L9633-L9637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L9633-L9637) · [Before (L10589-L10606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L10589-L10606)

```diff
-       var tf;
-       return null !== (tf = function(ff) {
-         const tf = Is.armour;
-         return null === tf ? null : Uint32Array.from(oc.b, (If => {
-           const bf = ff(`${tf.material} ${If}`);
-           return void 0 === bf ? 0 : bf | tf.tier << 16
-         }))
-       }(fn.e)) && void 0 !== tf ? tf : function(ff, tf) {
-         const If = ff.slice(-oc.b.length),
-           bf = new Uint32Array(oc.b.length);
-         for (let Lf = 0; Lf < oc.b.length; Lf++) {
-           var ef;
-           const ff = null !== (ef = If[Lf]) && void 0 !== ef ? ef : null,
-             nf = null === ff ? void 0 : tf(ff.name);
-           void 0 !== nf && (bf[Lf] = nf | ts(ff) << 16)
-         }
- ... (2 more removed lines; see GitHub link above)
+       return (0, zx.e)(Date.now()) ? (0, hx.jsx)(NT, {
+         ...xx
+       }) : (0, hx.jsx)(zT, {
+         ...xx
+       })
```

#### 458. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L10608-L10611` → after: `L9639-L9640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R9639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L9639-L9640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L9639-L9640) · [Before (L10608-L10611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L10608-L10611)

```diff
-     const as = new URLSearchParams(window.location.search).has("inventoryCharacter"),
-       ds = as || "beside" === Pb.d.inventory_character_v1;
-     const cs = (0, ef.memo)((function(ff) {
-       var tf;
+ 
+     function zT(xx) {
```

#### 459. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L10613-L10616` → after: `L9642-L9651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R9642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L9642-L9651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L9642-L9651) · [Before (L10613-L10616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L10613-L10616)

```diff
-         show: If,
-         onOpen: bf,
-         onClose: Lf,
-         variation: Ef
+         state: Ex,
+         wearer: Hx,
+         mode: Kx,
+         giftName: rx,
+         busy: vx,
+         highlight: Bx,
+         purchaseError: ox,
+         onBack: cx,
+         onChooseRecipient: Tx,
+         onAct: px
```

#### 460. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L10618-L10621` → after: `L9653-L9692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R9653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L9653-L9692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L9653-L9692) · [Before (L10618-L10621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L10618-L10621)

```diff
-       const df = (0, ef.useRef)(null),
-         Df = (0, ef.useRef)(null),
-         zf = function(ff) {
-           const [tf, If] = (0, ef.useState)(!0), [bf, Lf] = (0, ef.useState)(!1), nf = (0, ef.useRef)(null), Ef = (0, ef.useRef)(null), af = (0, Tf.j)("_shield"), df = (0, ef.useRef)(null), sf = (0, Tf.j)("_health"), Df = (0, ef.useRef)(null);
+       const {
+         t: Px
+       } = (0, fx.J)(), Zx = eE("gift" !== Kx);
+       return (0, hx.jsx)(hT, {
+         tierId: Wx.r.id,
+         wearer: Hx,
+         onBack: cx,
+         recipient: "gift" === Kx && (0, hx.jsx)(WT, {
+           giftName: rx,
+           onChooseRecipient: Tx
+         }),
+         cta: (0, hx.jsx)(ET.h, {
+           state: Ex,
+           item: "superRank",
+           price: (0, ix.s)(Date.now()).price,
+           busy: vx,
+ ... (24 more added lines; see GitHub link above)
```

#### 461. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L10623-L11030` → after: `L9694-L9735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R9694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L9694-L9735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L9694-L9735) · [Before (L10623-L11030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L10623-L11030)

```diff
-           function zf(ff) {
-             const tf = Date.now() + ff;
-             tf < Ef.current || (If(!1), clearTimeout(nf.current), Ef.current = tf, nf.current = setTimeout((() => {
-               If(!0)
-             }), ff))
-           }
-           return (0, ef.useEffect)((() => {
-             zf(cd);
-             const ff = Ed.e.subscribe("requestingPlayVideoAd", (() => {
-               zf(cd)
-             }));
-             return () => {
-               clearTimeout(nf.current), Ed.e.unsubscribe(ff)
-             }
-           }), []), (0, ef.useEffect)((() => {
-             (df.current > af || Df.current > sf) && zf(6e4), df.current = af, Df.current = sf
- ... (392 more removed lines; see GitHub link above)
+     function NT(xx) {
+       let {
+         state: Ex,
+         daysLeft: Hx,
+         wearer: rx,
+         mode: vx,
+         giftName: Bx,
+         busy: ox,
+         highlight: cx,
+         purchaseError: Tx,
+         onBack: px,
+         onChooseRecipient: Px,
+         onAct: Zx
+       } = xx;
+       const {
+         t: jx
+ ... (26 more added lines; see GitHub link above)
```

#### 462. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L11032` → after: `L9737-L9741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R9737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L9737-L9741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L9737-L9741) · [Before (L11032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L11032)

```diff
-         })]
+         }),
+         afterCta: Tx && (0, hx.jsx)("span", {
+           className: "StoreTileNote StoreDetailNote StoreTileNoteError",
+           children: jx(Tx)
+         })
```

#### 463. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L11034-L11036` → after: `L9743-L9747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R9743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L9743-L9747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L9743-L9747) · [Before (L11034-L11036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L11034-L11036)

```diff
-     }));
-     var ss = If(1748);
-     const Ds = (0, ef.memo)((function(ff) {
+     }
+     var CT = Hx(4526);
+     var sT = Hx(4300);
+ 
+     function xp(xx) {
```

#### 464. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L11038-L11040` → after: `L9749-L9752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R9749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L9749-L9752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L9749-L9752) · [Before (L11038-L11040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L11038-L11040)

```diff
-         show: tf,
-         onOpen: If,
-         onClose: bf
+         state: Ex,
+         view: Hx,
+         claiming: rx,
+         onOpen: vx
```

#### 465. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L11042-L11070` → after: `L9754-L9772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R9754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L9754-L9772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L9754-L9772) · [Before (L11042-L11070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L11042-L11070)

```diff
-       const Lf = (0, ef.useRef)(0),
-         nf = () => (0, ss.j)() && !(0, ss.n)() && Lf.current <= 2;
-       tf = nf() && tf;
-       const Ef = () => {
-         Lf.current++, bf()
-       };
-       (0, af.e)("ctrlCrouchWithoutFullscreen", (() => {
-         nf() && If()
-       })), (0, af.e)("displaymodeFullscreenChange", (ff => {
-         tf && ff && Ef()
-       }));
-       const df = "crazygames" === He.siteUsed;
-       return (0, sf.jsx)(Ne.e, {
-         close: Ef,
-         escDoesExit: !0,
-         show: tf,
- ... (13 more removed lines; see GitHub link above)
+       const {
+         t: ox
+       } = (0, fx.J)(), px = (0, Kx.useRef)(null), Px = "ready" === Hx.kind;
+       return (0, RT.b)(px, Px), (0, hx.jsxs)(WE.b, {
+         level: 3,
+         ref: px,
+         className: Bx()("DailyDropTile", {
+           DailyDropTileReady: Px
+         }),
+         children: [Px && (0, hx.jsx)(cx.b, {
+           top: "0.25rem",
+           right: "0.25rem"
+         }), (0, hx.jsx)("div", {
+           className: "DailyDropTileTitle",
+           children: ox("dailyDrop:name")
+         }), (0, hx.jsxs)("div", {
+ ... (3 more added lines; see GitHub link above)
```

#### 466. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L11072-L11089` → after: `L9774-L9780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R9774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L9774-L9780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L9774-L9780) · [Before (L11072-L11089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L11072-L11089)

```diff
-             className: "CantCtrlCrouchButtonsContainer",
-             children: [!df && (0, sf.jsx)(xe.q, {
-               className: "CantCtrlCrouchButtonWrapper",
-               onClick: () => {
-                 (0, ss.r)(), Ef()
-               },
-               children: (0, sf.jsx)("div", {
-                 className: "CantCtrlCrouchButton",
-                 children: "Go Fullscreen"
-               })
-             }), (0, sf.jsx)(xe.V, {
-               className: "CantCtrlCrouchButtonWrapper",
-               onClick: () => {
-                 Ef()
-               },
-               children: (0, sf.jsx)("div", {
- ... (2 more removed lines; see GitHub link above)
+             className: "DailyDropTileInfo SmallTextLight",
+             children: [(0, hx.jsx)("span", {
+               children: ox("dailyDrop:basicItems")
+             }), " ", (0, hx.jsx)("span", {
+               children: ox("dailyDrop:collected", {
+                 count: Ex.collected.length,
+                 total: Ex.total
```

#### 467. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L11093` → after: `L9784-L9794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R9784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L9784-L9794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L9784-L9794) · [Before (L11093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L11093)

```diff
-         })
+         }), "ready" === Hx.kind && (0, hx.jsx)(Tx.m, {
+           className: "DailyDropTileOpen",
+           onClick: vx,
+           loading: rx,
+           children: ox("dailyDrop:open")
+         }), "waiting" === Hx.kind && (0, hx.jsx)("div", {
+           className: "DailyDropTileWait SmallTextBold",
+           children: ox("dailyDrop:nextIn", {
+             count: Hx.hours
+           })
+         })]
```

#### 468. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L11095-L11098` → after: `L9796-L9803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R9796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L9796-L9803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L9796-L9803) · [Before (L11095-L11098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L11095-L11098)

```diff
-     }));
-     var zs = If(5031),
-       us = If(5050),
-       Xs = If(5917);
+     }
+     var Ep = Hx(3058),
+       Hp = Hx(2722);
+     const Kp = Math.PI / 180;
+ 
+     function rp(xx) {
+       return xx / (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 24) * 2 * Math.PI
+     }
```

#### 469. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L11101-L11140` → after: `L9806-L9816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R9806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L9806-L9816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L9806-L9816) · [Before (L11101-L11140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L11101-L11140)

```diff
-       return (0, EI.m)(!0, ff, tf) ? () => {
-         !async function(ff) {
-           await bI.c.refresh();
-           const {
-             data: tf,
-             failed: If
-           } = bI.c.getState();
-           if (null === tf || If) return;
-           const bf = bI.c.getExclusion(ff);
-           if ("blocked" === bf) return;
-           const ef = null === bf;
-           te.NotificationProvider.showCustomPopup({
-             body: tf => {
-               const If = If => ({
-                 text: Xs.h[If].text,
-                 onClick: () => {
- ... (24 more removed lines; see GitHub link above)
+       let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24;
+       const Kx = (xx / (2 * Math.PI / Hx) % Hx + Hx) % Hx;
+       let rx = null,
+         vx = 1 / 0;
+       for (let Bx = 0; Bx < Hx; Bx++) {
+         if (!Ex[Bx]) continue;
+         const xx = Math.abs(Bx - Kx),
+           ox = Math.min(xx, Hx - xx);
+         ox < vx && (rx = Bx, vx = ox)
+       }
+       return rx
```

#### 470. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L11142-L11143` → after: `L9818-L9889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R9818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L9818-L9889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L9818-L9889) · [Before (L11142-L11143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L11142-L11143)

```diff
-     If(5043);
-     const Cs = (0, ef.memo)((function(ff) {
+ 
+     function Bp(xx, Ex) {
+       let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24;
+       const Kx = vp(xx, Ex, Hx);
+       if (null === Kx) return xx;
+       const rx = rp(Kx, Hx) - xx;
+       return xx + rx - 2 * Math.PI * Math.round(rx / (2 * Math.PI))
+     }
+     const op = 32;
+ 
+     function fp(xx) {
+       if (0 === xx.width || 0 === xx.height) return !0;
+       const Ex = document.createElement("canvas");
+       Ex.width = op, Ex.height = op;
+       const Hx = Ex.getContext("2d", {
+         willReadFrequently: !0
+ ... (56 more added lines; see GitHub link above)
```

#### 471. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L11145-L11147` → after: `L9891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R9891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L9891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L9891) · [Before (L11145-L11147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L11145-L11147)

```diff
-         show: tf,
-         onOpen: If,
-         onClose: bf
+         cosmetics: Ex
```

#### 472. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L11149-L11195` → after: `L9893-L9896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R9893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L9893-L9896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L9893-L9896) · [Before (L11149-L11195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L11149-L11195)

```diff
-       const [Lf, nf] = (0, ef.useState)(""), [Ef, df] = (0, ef.useState)(""), [Df, zf] = (0, ef.useState)(null), [uf, of] = (0, ef.useState)(null), Cf = (0, pf.i)("hiddenPlayerNames"), wf = {
-         kind: "worldCodeLine",
-         onSubmit: (ff, tf) => {
-           bf(), Xf.gameBridge.send("reportWorldCodeChat", {
-             chatMsgId: uf,
-             policy: ff,
-             details: tf
-           })
-         }
-       }, Uf = {
-         kind: "player",
-         shownPlayerName: (0, La.f)(Lf, Cf),
-         onSubmit: (ff, tf) => {
-           bf(), (0, us.c)({
-             playerId: Ef,
-             playerName: Lf,
- ... (31 more removed lines; see GitHub link above)
+       return (0, hx.jsx)("div", {
+         className: "DailyDropRevealHead",
+         children: (0, hx.jsx)(Pp.b, {
+           cosmetics: Ex
```

#### 473. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L11198-L11206` → after: `L9899-L9945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R9899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L9899-L9945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L9899-L9945) · [Before (L11198-L11206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L11198-L11206)

```diff
-     }));
-     var ws = If(39957),
-       Us = If(5038);
-     const rs = {
-         playerGone: "report:reportKeyPlayerGone",
-         rateLimited: "report:reportKeyRateLimited",
-         timedOut: "report:reportKeyTimedOut"
-       },
-       Ts = (0, ef.memo)((function(ff) {
+     }
+ 
+     function jp(xx) {
+       let {
+         worn: Ex,
+         nH: Hx,
+         wH: rx,
+         prompting: vx,
+         className: cx
+       } = xx;
+       const {
+         t: Tx
+       } = (0, fx.J)(), px = (0, Kx.useRef)(null), [Px, Zx] = (0, Kx.useState)(null), [jx, Yx] = (0, Kx.useState)(!1), Sx = (0, Kx.useRef)([]), dx = (0, Kx.useRef)(null), Gx = (0, Kx.useRef)(0), ux = (0, Kx.useRef)(null), ax = (0, Kx.useRef)(!0), Rx = (0, Kx.useCallback)((() => {
+         const xx = dx.current,
+           Ex = Sx.current,
+           Hx = vp(Gx.current, Ex),
+ ... (31 more added lines; see GitHub link above)
```

#### 474. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L11208-L11225` → after: `L9947-L9960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R9947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L9947-L9960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L9947-L9960) · [Before (L11208-L11225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L11208-L11225)

```diff
-         let {
-           show: bf,
-           onOpen: Lf,
-           onClose: nf
-         } = ff;
-         const {
-           t: Ef
-         } = (0, kf.B)(), [df, Df] = (0, ef.useState)(null), [zf, uf] = (0, ef.useState)(0);
-         (0, af.e)("OpenDiscordReportBox", (ff => {
-           Xf.gameBridge.send("requestDiscordReportKey", ff), Df(null), uf(0), Lf()
-         })), (0, af.e)("setDiscordReportKey", Df);
-         const of = bf && null === df;
-         (0, ef.useEffect)((() => {
-           if (!of) return;
-           const ff = setTimeout((() => {
-             console.warn("No answer to a Discord report key request within 10000 ms"), Df({
- ... (2 more removed lines; see GitHub link above)
+         (null === (Ex = ux.current) || void 0 === Ex ? void 0 : Ex.pointerId) === xx.pointerId && (ux.current = null, ax.current || (Gx.current = Bp(Gx.current, Sx.current), Rx(), null === (Hx = px.current) || void 0 === Hx || Hx.turnCamera(Gx.current)))
+       }(0, Kx.useEffect)((() => {
+         "stills" === Px && Rx()
+       }), [Px, Rx]), (0, Kx.useEffect)((() => () => {
+         for (const xx of Sx.current) xx && cp(xx);
+         Sx.current = []
+       }), []);
+       const bx = vx,
+         Qx = bx ? {
+           onPointerDown: xx => {
+             null === ux.current && (xx.currentTarget.setPointerCapture(xx.pointerId), ux.current = {
+               pointerId: xx.pointerId,
+               startX: xx.clientX,
+               startTurn: Gx.current
```

#### 475. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L11306-L11326` → after: `L9963-L9966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R9963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L9963-L9966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L9963-L9966) · [Before (L11306-L11326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L11306-L11326)

```diff
-           "customLobbyBlock:bedwarsGenerators": {
-             blocks: ["Generator Spawn Block (Red)", "Generator Spawn Block (Blue)", "Generator Spawn Block (Lime)", "Generator Spawn Block (Yellow)", "Generator Spawn Block (Cyan)", "Generator Spawn Block (White)", "Generator Spawn Block (Pink)", "Generator Spawn Block (Gray)", " … [truncated]
-             tooltip: "customLobbyBlock:bedwarsGeneratorsDescription"
-           }
-         },
-         "game:skyWars": {
-           "customLobbyBlock:skywarsBlocks": {
-             blocks: ["Spawn Block (White)", "Chest", "Moonstone Chest"],
-             tooltip: "customLobbyBlock:skywarsBlocksDescription"
-           }
-         },
-         "game:cubeWarfare": {
-           "customLobbyBlock:cubeWarfareSpawns": {
-             blocks: ["Spawn Block (White)"],
-             tooltip: "customLobbyBlock:cubeWarfareSpawnsDescription"
-           }
- ... (5 more removed lines; see GitHub link above)
+           onPointerMove: xx => {
+             const Ex = ux.current;
+             var Hx;
+             null !== Ex && Ex.pointerId === xx.pointerId && (Gx.current = Ex.startTurn - (xx.clientX - Ex.startX) * Kp, Rx(), ax.current || null === (Hx = px.current) || void 0 === Hx || Hx.turnCamera(Gx.current))
```

#### 476. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L11328-L11344` → after: `L9968-L10056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R9968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L9968-L10056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L9968-L10056) · [Before (L11328-L11344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L11328-L11344)

```diff
-           "customLobbyBlock:bridgeGoals": {
-             blocks: ["Goal Block (Red)", "Goal Block (Blue)"],
-             tooltip: "customLobbyBlock:bridgeGoalsDescription"
-           }
-         },
-         "game:rocketSpleef": {
-           "customLobbyBlock:rocketSpleefSpawns": {
-             blocks: ["Spawn Block (White)", "Drop Location Block"],
-             tooltip: "customLobbyBlock:rocketSpleefSpawnsDescription"
-           }
-         },
-         "game:rocketObby": {
-           "customLobbyBlock:rocketObbyBlocks": {
-             blocks: ["Spawn Block (White)", "Checkpoint Block", "Finish Block", "Obby Death Block", "Obby Absorb Block", "Obby Absorb Death Block"],
-             tooltip: "customLobbyBlock:rocketObbyBlocksDescription"
-           }
- ... (1 more removed lines; see GitHub link above)
+           onPointerUp: Ax,
+           onPointerCancel: Ax
+         } : {};
+       return (0, hx.jsxs)("div", {
+         className: Bx()("DailyDropRevealFigures", {
+           DailyDropRevealFiguresTurnable: bx
+         }, cx),
+         children: [(0, hx.jsxs)("div", {
+           className: "DailyDropRevealFigure",
+           children: [(0, hx.jsxs)(WE.b, {
+             level: 2,
+             surface: "card",
+             className: "DailyDropRevealFigureArt",
+             ...Qx,
+             children: ["stills" === Px && (0, hx.jsx)("canvas", {
+               ref: dx,
+ ... (73 more added lines; see GitHub link above)
```

#### 477. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L11346-L11378` → after: `L10058-L10095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R10058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L10058-L10095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L10058-L10095) · [Before (L11346-L11378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L11346-L11378)

```diff
-       ks = (0, ef.memo)((function(ff) {
-         let {
-           show: tf,
-           onOpen: If,
-           onClose: bf
-         } = ff;
-         const [Lf, nf] = (0, ef.useState)(null), Ef = (0, ef.useRef)(0), df = (0, ef.useRef)(null), {
-           t: Df
-         } = (0, kf.B)();
-         (0, af.e)("EditCustomLobbyBlock", (ff => {
-           let {
-             pos: tf
-           } = ff;
-           nf(tf), null !== tf && If(), df.current.scrollTo(0, Ef.current)
-         }));
-         const zf = ff => {
- ... (17 more removed lines; see GitHub link above)
+       Sp = {
+         opening: 900,
+         shrinking: 700
+       };
+ 
+     function dp(xx) {
+       let {
+         drop: Ex,
+         onClose: Hx
+       } = xx;
+       const {
+         t: rx
+       } = (0, fx.J)(), {
+         userContext: vx
+       } = (0, dx.c)(), {
+         state: cx,
+ ... (22 more added lines; see GitHub link above)
```

#### 478. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L11380-L11416` → after: `L10097-L10099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R10097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L10097-L10099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L10097-L10099) · [Before (L11380-L11416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L11380-L11416)

```diff
-             children: (0, sf.jsx)("div", {
-               className: "CustomLobbyBlockGameContainer",
-               children: Object.entries(Os).map((ff => {
-                 let [tf, If] = ff;
-                 return (0, sf.jsxs)("div", {
-                   className: "CustomLobbyBlockGame",
-                   children: [(0, sf.jsx)("h2", {
-                     className: "CustomLobbyBlockGameTitle",
-                     children: Df(tf)
-                   }), (0, sf.jsx)("div", {
-                     className: "CustomLobbyBlockCategoryContainer",
-                     children: Object.entries(If).map((ff => {
-                       let [tf, {
-                         tooltip: If,
-                         blocks: bf
-                       }] = ff;
- ... (21 more removed lines; see GitHub link above)
+             onAllow: () => {
+               MH.j.setItem(Hx, !0), LH(null)
+             }
```

#### 479. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L11418-L11436` → after: `L10101-L10153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R10101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L10101-L10153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L10101-L10153) · [Before (L11418-L11436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L11418-L11436)

```diff
-         })
-       })),
-       Ks = (0, ef.memo)((function(ff) {
-         var tf;
-         let {
-           blockName: If,
-           selectBlock: bf
-         } = ff;
-         const ef = (0, fn.e)(If),
-           Lf = null !== (tf = void 0 === ef ? void 0 : (0, tn.displayNameOf)(ef)) && void 0 !== tf ? tf : If,
-           nf = void 0 === ef ? void 0 : (0, tn.descriptionOf)(ef);
-         return (0, sf.jsx)(yf.c, {
-           tooltipInner: (0, sf.jsxs)("div", {
-             className: "CustomLobbyBlockNameTooltip",
-             children: [(0, sf.jsx)("div", {
-               className: "CustomLobbyBlockName",
- ... (3 more removed lines; see GitHub link above)
+         }(cx)) : ((0, UH.d)(), Ax(xx), Zx("remind")))
+       }
+ 
+       function wx(xx) {
+         null !== tx && function(xx, Ex) {
+           MH.j.setItem(xx.askedKey, !0), (0, gH.g)(), (0, yH.x)("daily_drop.remind", Ex ? "yes" : "no"), Ex && LH(xx.requester)
+         }(tx, xx), Hx()
+       }(0, Kx.useEffect)((() => {
+         (0, yH.x)("daily_drop.reveal_step", Px)
+       }), [Px]), (0, Kx.useEffect)((() => {
+         const xx = Sp[Px];
+         if (void 0 === xx) return;
+         const Ex = setTimeout((() => {
+           Zx(Yp[Px])
+         }), xx);
+         return () => {
+ ... (37 more added lines; see GitHub link above)
```

#### 480. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L11438-L11440` → after: `L10155-L10159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R10155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L10155-L10159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L10155-L10159) · [Before (L11438-L11440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L11438-L11440)

```diff
-               className: "CustomLobbyBlockDescription",
-               children: (0, sf.jsx)(df.d, {
-                 text: nf
+               className: "DailyDropRevealPiece",
+               children: (0, hx.jsx)("img", {
+                 src: `/textures/charSkins/previews/${(0,Ep.m)(Yx.nH,Yx.wH).previewTex}.png`,
+                 alt: Fx,
+                 draggable: !1
```

#### 481. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L11443-L11454` → after: `L10162-L10269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R10162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L10162-L10269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L10162-L10269) · [Before (L11443-L11454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L11443-L11454)

```diff
-           }),
-           children: (0, sf.jsx)("div", {
-             className: "CustomLobbyBlockButton",
-             onClick: () => bf(If),
-             children: (0, sf.jsx)(Rf.c, {
-               itemName: If,
-               amount: 1
-             })
-           })
-         }, If)
-       }));
-     var ls = If(3651);
+           }), gx && (0, hx.jsxs)(hx.Fragment, {
+             children: [(0, hx.jsxs)("div", {
+               className: "DailyDropRevealCaption",
+               children: [(0, hx.jsx)("div", {
+                 className: "DailyDropRevealTitle SmallTextBold",
+                 children: qx ? Fx : rx("dailyDrop:name")
+               }), "closed" === Px && (0, hx.jsx)("div", {
+                 className: "DailyDropRevealHint SmallTextLight",
+                 children: rx("dailyDrop:tapToOpen")
+               }), "revealed" === Px && (0, hx.jsx)("div", {
+                 className: "DailyDropRevealHint SmallTextLight",
+                 children: rx("dailyDrop:tapToContinue")
+               })]
+             }), (0, hx.jsx)("button", {
+               type: "button",
+               className: "DailyDropRevealTap",
+ ... (92 more added lines; see GitHub link above)
```

#### 482. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L11457-L11466` → after: `L10272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R10272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L10272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L10272) · [Before (L11457-L11466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L11457-L11466)

```diff
-       const ff = (0, pf.i)("itemInfo");
-       return (0, ef.useMemo)((() => function(ff) {
-         return {
-           getDefaultItemStat(tf, If) {
-             var bf;
-             const ef = ff[tf];
-             return "description" === If ? null === ef || void 0 === ef ? void 0 : ef.description : null !== (bf = null === ef || void 0 === ef ? void 0 : ef.displayName) && void 0 !== bf ? bf : tf
-           }
-         }
-       }(ff)), [ff])
+       return (0, cE.e)(fE.F, null !== pv.appBridge.appHello && null === (0, ZE.appHelloStore)())
```

#### 483. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L11468-L11475` → after: `L10274-L10288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R10274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L10274-L10288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L10274-L10288) · [Before (L11468-L11475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L11468-L11475)

```diff
-     const Qs = (0, ef.memo)((function(ff) {
-         var tf, If, bf, Lf, Ef, df, Df, zf, uf, Xf, of, Cf, wf, Uf, Jf, rf, Tf, Of, Kf, lf, Bf, Qf, Yf;
-         let {
-           togglePointerLock: Af,
-           show: Sf,
-           onOpen: Vf,
-           onClose: jf
-         } = ff;
+ 
+     function ap() {
+       const {
+         t: xx
+       } = (0, fx.J)();
+       return Gp() ? (0, hx.jsx)("div", {
+         className: "StoreAppUpdateLine SmallTextLight",
+         children: xx("dailyDrop:updateAppToBuy")
+       }) : null
+     }
+ 
+     function Rp(xx, Ex) {
+       const {
+         t: Hx
+       } = (0, fx.J)(), rx = function(xx, Ex) {
```

#### 484. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L11477-L11478` → after: `L10290-L10292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R10290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L10290-L10292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L10290-L10292) · [Before (L11477-L11478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L11477-L11478)

```diff
-           t: Pf
-         } = (0, kf.B)(), hf = Bs(), vf = (0, ef.useRef)(null), Gf = (0, ef.useRef)(ls.b.MobHungerLevel.Hungry), Zf = (0, ef.useRef)(null), xf = (0, Nf.e)(), Mf = (0, ef.useRef)(null), Wf = (0, ef.useRef)(null), qf = vf.current;
+           state: Hx,
+           view: rx
+         } = (0, yH.E)(), [vx, Bx] = (0, Kx.useState)(!1), [ox, fx] = (0, Kx.useState)(!1), [cx, Tx] = (0, Kx.useState)(null), px = (0, Kx.useRef)(null), hx = (0, Kx.useRef)(!1), Px = Ex && "ready" === (null === rx || void 0 === rx ? void 0 : rx.kind);
```

#### 485. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L11480-L11498` → after: `L10294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R10294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L10294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L10294) · [Before (L11480-L11498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L11480-L11498)

```diff
-           if (!Sf) return;
-           const ff = Mc.e.openPet(Mf.current);
-           return Wf.current = ff, () => {
-             ff.close(), Wf.current = null
-           }
-         }), [Sf]), (0, ef.useEffect)((() => {
-           Sf && qf && Wf.current.show(function(ff) {
-             var tf;
-             let {
-               mobType: If,
-               mobSettings: bf
-             } = ff;
-             return {
-               mobType: If,
-               variation: null !== (tf = bf.variation) && void 0 !== tf ? tf : "default",
-               metaInfo: bf.metaInfo,
- ... (3 more removed lines; see GitHub link above)
+           xx ? Px && !hx.current && (hx.current = !0, (0, yH.x)("daily_drop.shown", "tile")) : hx.current = !1
```

#### 486. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L11500-L11510` → after: `L10296-L10333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R10296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L10296-L10333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L10296-L10333) · [Before (L11500-L11510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L11500-L11510)

```diff
-           const ff = () => {
-             var ff;
-             const tf = ls.b.getMobHungerLevel(null === (ff = vf.current) || void 0 === ff ? void 0 : ff.mobSettings.petInfo.lastFedAt);
-             if (tf !== Gf.current && (Gf.current = tf, xf()), Zf.current) {
-               var If;
-               const ff = Date.now(),
-                 tf = ls.b.getNextStateAt(null === (If = vf.current) || void 0 === If ? void 0 : If.mobSettings.petInfo.lastFedAt);
-               let bf = Math.floor((tf - ff) / 1e3),
-                 ef = "";
-               if (bf > 3600) {
-                 ef += Math.floor(bf / 60 / 60).toString().padStart(2, "0"), ef += ":", bf %= 3600
+           xx || (Sx(), fx(!1))
+         }), [xx]);
+         const Zx = xx && null === cx && !(0, yH.v)(rx);
+         (0, Kx.useEffect)((() => {
+           Zx && Dx.d.set({
+             openEverythingMenuName: rH.l.CUSTOMISATION
+           })
+         }), [Zx]);
+         const jx = (0, Kx.useRef)(!1),
+           Yx = (0, Kx.useRef)(xx);
+ 
+         function Sx() {
+           null !== px.current && (px.current = null, Tx(null))
+         }
+         return Yx.current = xx, {
+           state: Hx,
+ ... (22 more added lines; see GitHub link above)
```

#### 487. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L11515-L11907` → after: `L10336-L10354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R10336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L10336-L10354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L10336-L10354) · [Before (L11515-L11907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L11515-L11907)

```diff
-           };
-           ff();
-           const tf = setInterval(ff, 250);
-           return () => {
-             clearInterval(tf)
-           }
-         }), [qf, xf]), (0, af.e)("showPetUi", (ff => {
-           let {
-             mobType: tf,
-             mobSettings: If
-           } = ff;
-           vf.current = {
-             mobType: tf,
-             mobSettings: If
-           }, Sf || Vf()
-         }));
- ... (377 more removed lines; see GitHub link above)
+           },
+           closeReveal: Sx
+         }
+       }(xx, Ex);
+       return {
+         shown: (0, yH.v)(rx.view) || null !== rx.reveal,
+         tile: rx.state && rx.view && (0, hx.jsx)(xp, {
+           state: rx.state,
+           view: rx.view,
+           claiming: rx.claiming,
+           onOpen: rx.open
+         }),
+         claimFailed: rx.claimFailed && (0, hx.jsx)("div", {
+           className: "StoreNotice StoreNoticeError",
+           children: Hx("dailyDrop:claimFailed")
+         }),
+ ... (3 more added lines; see GitHub link above)
```

#### 488. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L11909-L11914` → after: `L10356-L10357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R10356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L10356-L10357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L10356-L10357) · [Before (L11909-L11914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L11909-L11914)

```diff
-       }));
-     var Ss = If(40647),
-       Vs = If(3149),
-       Rs = If(3950),
-       Ps = If(40671),
-       ys = If(743);
+       }
+     }
```

#### 489. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L11918` → after: `L10361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R10361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L10361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L10361) · [Before (L11918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L11918)

```diff
-         peers: tf
+         show: Ex
```

#### 490. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L11920-L11950` → after: `L10363-L10372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R10363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L10363-L10372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L10363-L10372) · [Before (L11920-L11950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L11920-L11950)

```diff
-       const [If, bf] = (0, ef.useState)(null), Lf = (0, pf.i)("players");
-       return (0, sf.jsx)("div", {
-         className: "CodeEditorPresence",
-         children: tf.map((ff => {
-           var tf, ef;
-           const Ef = null !== (tf = null === (ef = Lf.byId[ff.playerId]) || void 0 === ef ? void 0 : ef.cosmetics) && void 0 !== tf ? tf : {};
-           return (0, sf.jsxs)("div", {
-             className: nf()("PresenceIcon", {
-               Viewer: !ff.isEditor
-             }),
-             style: {
-               backgroundColor: ff.colour
-             },
-             onMouseEnter: () => {
-               bf(ff.playerId)
-             },
- ... (15 more removed lines; see GitHub link above)
+       const Hx = Rp(Ex, Ex);
+       return (0, kE.L)(Ex && Hx.shown, (0, kE.P)(), (xx => {
+         (0, yH.x)("daily_drop.store_only_open", xx)
+       })), Ex && Hx.shown ? (0, hx.jsxs)("div", {
+         className: "Store StoreDailyDropOnly",
+         children: [Hx.claimFailed, Hx.tile && (0, hx.jsxs)("div", {
+           className: "StoreDailyDropOnlyTile",
+           children: [Hx.tile, (0, hx.jsx)(ap, {})]
+         }), Hx.reveal]
+       }) : null
```

#### 491. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L11952-L11953` → after: `L10374-L10377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R10374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L10374-L10377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L10374-L10377) · [Before (L11952-L11953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L11952-L11953)

```diff
-     var hs = If(40662),
-       vs = If(40674);
+     var Ap = Hx(4311),
+       bp = Hx(4646),
+       Qp = Hx(37581),
+       np = Hx(37590);
```

#### 492. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L11956-L11959` → after: `L10380-L10427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R10380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L10380-L10427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L10380-L10427) · [Before (L11956-L11959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L11956-L11959)

```diff
-       const tf = ff.split("/"),
-         If = [];
-       for (let bf = 1; bf < tf.length; bf++) If.push(tf.slice(0, bf).join("/"));
-       return If
+       let {
+         view: Ex,
+         highlight: Hx,
+         scrollSignal: rx,
+         onScrolledIntoView: vx
+       } = xx;
+       const {
+         t: Bx
+       } = (0, fx.J)(), {
+         purchaseUnderWay: ox,
+         notice: cx,
+         needsLogin: Tx,
+         buyPack: px
+       } = (0, np.g)("banner");
+       (0, Ap.X)(Ex.arm, "banner");
+       const Px = (0, Kx.useRef)(null);
+ ... (32 more added lines; see GitHub link above)
```

#### 493. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L11969-L11984` → after: `L10435-L10436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R10435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L10435-L10436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L10435-L10436) · [Before (L11969-L11984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L11969-L11984)

```diff
-         files: If,
-         activePath: bf,
-         canEdit: Lf,
-         directoryLinked: nf,
-         pluginNames: Ef,
-         activePluginName: af,
-         activePluginFile: df,
-         onSelect: Df,
-         onSelectPlugin: zf,
-         onCreate: uf,
-         onRename: Xf,
-         onRenameFolder: of,
-         onDelete: Cf,
-         onToggleDirectorySync: wf,
-         schematics: Uf,
-         onManageSchematic: Jf
+         wallet: Ex,
+         close: Hx
```

#### 494. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L11988-L12123` → after: `L10440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R10440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L10440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L10440) · [Before (L11988-L12123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L11988-L12123)

```diff
-       } = (0, kf.B)(), Tf = null !== (tf = (0, Ps.c)(If)) && void 0 !== tf ? tf : xc.f, Of = Object.keys(If), [Kf, lf] = (0, ef.useState)((() => new Set)), Bf = function(ff, tf, If) {
-         const bf = {
-           folders: new Map,
-           files: []
-         };
-         for (const nf of ff) {
-           if (nf === tf) continue;
-           let ff = bf;
-           for (const tf of Ns(nf)) {
-             let If = ff.folders.get(tf);
-             If || (If = {
-               folders: new Map,
-               files: []
-             }, ff.folders.set(tf, If)), ff = If
-           }
-           ff.files.push(nf)
- ... (120 more removed lines; see GitHub link above)
+       } = (0, fx.J)();
```

#### 495. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L12125` → after: `L10442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R10442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L10442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L10442) · [Before (L12125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L12125)

```diff
-         className: "CodeEditorFileTree",
+         className: "NewPlayerDealGiftNotice",
```

#### 496. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L12127` → after: `L10444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R10444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L10444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L10444) · [Before (L12127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L12127)

```diff
-           className: "FileTreeHeader",
+           className: "NewPlayerDealGiftNoticeRows",
```

#### 497. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L12129-L12222` → after: `L10446-L10452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R10446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L10446-L10452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L10446-L10452) · [Before (L12129-L12222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L12129-L12222)

```diff
-             children: "Files"
-           }), Lf && !Qf && (0, sf.jsx)(xe.y, {
-             className: "FileTreeHeaderButton",
-             onClick: () => {
-               Af()
-             },
-             children: (0, sf.jsx)(mf.b, {
-               name: "plus"
-             })
-           })]
-         }), (0, sf.jsxs)("div", {
-           className: "FileTreeList",
-           children: [Bf.map((ff => {
-             const tf = ff.path;
-             if ("folder" === ff.kind) return (0, sf.jsx)(Ws, {
-               path: tf,
- ... (78 more removed lines; see GitHub link above)
+             children: Kx("newPlayerDeal:giftable")
+           }), (0, hx.jsx)(Dp.c, {
+             amount: (0, HE.getGiftableBalance)(Ex)
+           }), (0, hx.jsx)("span", {
+             children: Kx("newPlayerDeal:ungiftable")
+           }), (0, hx.jsx)(Dp.c, {
+             amount: Ex.ungiftable
```

#### 498. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L12225-L12230` → after: `L10455-L10460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R10455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L10455-L10460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L10455-L10460) · [Before (L12225-L12230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L12225-L12230)

```diff
-           className: "FileTreeFooter",
-           children: (0, sf.jsx)(xe.i, {
-             className: "FileTreeFooterButton",
-             onClick: wf,
-             children: rf(nf ? "codeEditor:directorySyncUnlink" : "codeEditor:directorySyncLink")
-           })
+           className: "NewPlayerDealGiftNoticeWhy",
+           children: Kx("newPlayerDeal:ungiftableWhy")
+         }), (0, hx.jsx)(Tx.m, {
+           className: "NewPlayerDealGiftNoticeOk",
+           onClick: Hx,
+           children: Kx("general:ok")
```

#### 499. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L12248-L12259` → after: `L10466-L10472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R10466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L10466-L10472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L10466-L10472) · [Before (L12248-L12259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L12248-L12259)

```diff
-       let {
-         depth: tf
-       } = ff;
-       return (0, sf.jsx)(sf.Fragment, {
-         children: Array.from({
-           length: tf
-         }, ((ff, tf) => (0, sf.jsx)("span", {
-           className: "FileTreeIndentGuide",
-           style: {
-             "--guide-level": tf
-           }
-         }, tf)))
+       EE.NotificationProvider.showCustomPopup({
+         body: Ex => (0, hx.jsx)(Xp, {
+           wallet: xx,
+           close: Ex
+         }),
+         middleScreenPopupClassName: "NewPlayerDealGiftNoticePopup",
+         disableExitButton: !0
```

#### 500. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L12262-L12263` → after: `L10475-L10484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R10475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L10475-L10484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L10475-L10484) · [Before (L12262-L12263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L12262-L12263)

```diff
- 
-     function Ws(ff) {
+     const gp = {
+         kind: "board"
+       },
+       Vp = {
+         display: "none"
+       };
+     let Ip = !1;
+     (0, kE.D)(XE.prefetchBillingOfferings);
+     const lp = (0, Kx.memo)((function(xx) {
+       var Ex;
```

#### 501. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L12265-L12273` → after: `L10486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R10486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L10486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L10486) · [Before (L12265-L12273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L12265-L12273)

```diff
-         path: tf,
-         name: If,
-         depth: bf,
-         collapsed: ef,
-         onToggle: Lf,
-         canCreate: Ef,
-         canRename: af,
-         onCreate: df,
-         onRename: Df
+         show: rx
```

#### 502. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L12275-L12309` → after: `L10488-L10855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R10488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L10488-L10855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L10488-L10855) · [Before (L12275-L12309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L12275-L12309)

```diff
-       const zf = [];
-       Ef && zf.push({
-         icon: "plus",
-         text: "codeEditor:newFile",
-         onPointerDown: () => {
-           df(tf)
-         }
-       }), af && zf.push({
-         icon: "pen",
-         text: "codeEditor:renameFolder",
-         onPointerDown: () => {
-           Df(tf)
-         }
-       });
-       const uf = is(bf);
-       return (0, sf.jsxs)("div", {
- ... (19 more removed lines; see GitHub link above)
+       const {
+         t: vx
+       } = (0, fx.J)(), {
+         userContext: ox
+       } = (0, dx.c)(), cx = (0, ZE.usePurchasesAllowed)(), Tx = ox !== Vx.NULL_USER_CONTEXT, px = (0, Lc.h)(ox, rx), [Px, Zx] = (0, ax.d)(), {
+         page: jx,
+         urlMode: Yx,
+         goTo: Sx
+       } = (0, Oc.f)(), Gx = function(xx) {
+         return "superRank" === xx.kind ? "superRank" : "pack" === xx.kind ? xx.pack : null
+       }(jx), {
+         openEverythingMenuName: ux,
+         gameState: Rx
+       } = (0, Dx.j)(["openEverythingMenuName", "gameState"]), tx = null !== ux, Ax = "landingPage" === Rx;
+       ! function(xx, Ex) {
+         const [rx] = (0, Kx.useState)(zc.h), [vx, Bx] = (0, Kx.useState)(!1);
+ ... (352 more added lines; see GitHub link above)
```

#### 503. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L12311-L12312` → after: `L10857-L10881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R10857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L10857-L10881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L10857-L10881) · [Before (L12311-L12312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L12311-L12312)

```diff
-       })
-     }
+       }) : nE
+     }));
+     var yp = Hx(4346),
+       Up = Hx(11570),
+       kp = Hx(11321),
+       Mp = Hx(5227),
+       Jp = Hx(2858),
+       ep = Hx(1670),
+       mp = Hx(4940),
+       Lp = Hx(5070),
+       Op = Hx(4944),
+       Wp = Hx(5098),
+       ip = Hx(5083),
+       zp = Hx(5129),
+       Np = Hx(4963),
+       Cp = Hx(3966),
+ ... (9 more added lines; see GitHub link above)
```

#### 504. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L12316-L12317` → after: `L10885-L10888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R10885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L10885-L10888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L10885-L10888) · [Before (L12316-L12317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L12316-L12317)

```diff
-         path: tf,
-         actions: If
+         friends: Ex,
+         loading: Hx,
+         followsLeader: Kx,
+         showHiddenLocationWarning: rx
```

#### 505. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L12319-L12329` → after: `L10890-L10907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R10890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L10890-L10907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L10890-L10907) · [Before (L12319-L12329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L12319-L12329)

```diff
-       const bf = (0, ef.useRef)(null);
-       return 0 === If.length ? null : (0, sf.jsxs)("div", {
-         ref: bf,
-         className: "FileTreeItemActions",
-         children: [(0, sf.jsx)("button", {
-           type: "button",
-           className: "FileTreeActionMenuButton",
-           "aria-label": `Actions for ${tf}`,
-           children: (0, sf.jsx)(mf.b, {
-             name: "ellipsis"
-           })
+       const {
+         t: vx
+       } = (0, fx.J)(), {
+         userContext: Bx
+       } = (0, dx.c)();
+       return (0, hx.jsxs)(Bh.e, {
+         className: "SocialMenuBox SocialMenuFriends",
+         children: [rx && (0, hx.jsxs)("div", {
+           className: "SocialMenuHiddenLocationWarning",
+           children: [(0, hx.jsx)("div", {
+             className: "SocialMenuHiddenLocationWarningIcon",
+             children: (0, hx.jsx)(ox.c, {
+               name: "info-circle"
+             })
+           }), (0, hx.jsx)("div", {
+             className: "SocialMenuHiddenLocationWarningText",
+ ... (2 more added lines; see GitHub link above)
```

#### 506. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L12331-L12332` → after: `L10909-L10945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R10909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L10909-L10945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L10909-L10945) · [Before (L12331-L12332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L12331-L12332)

```diff
-           triggerElementRef: bf,
-           options: If
+           label: (0, hx.jsxs)(hx.Fragment, {
+             children: [(0, hx.jsx)(ox.c, {
+               name: Eh.e
+             }), " ", vx("socialBar:friends")]
+           }),
+           meta: (0, hx.jsxs)(hx.Fragment, {
+             children: [Ex.length, Ex.length >= (0, Cx.d)(Bx.getPlayerRanks()) && (0, hx.jsx)("span", {
+               className: "SocialSectionTitleLimit",
+               children: vx("socialBar:limitReached")
+             })]
+           })
+         }), Hx && (0, hx.jsx)("div", {
+           className: "SocialMenuLoading",
+           children: (0, hx.jsx)(nx.d, {})
+         }), !Hx && 0 === Ex.length && (0, hx.jsx)("div", {
+           className: "SocialMenuEmpty",
+ ... (21 more added lines; see GitHub link above)
```

#### 507. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L12339-L12348` → after: `L10952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R10952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L10952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L10952) · [Before (L12339-L12348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L12339-L12348)

```diff
-         path: tf,
-         label: If = tf,
-         depth: bf = 0,
-         isActive: ef,
-         canRename: Lf,
-         onSelect: Ef,
-         onRename: af,
-         onDelete: df,
-         canDelete: Df,
-         nested: zf
+         show: Ex
```

#### 508. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L12350-L12434` → after: `L10954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R10954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L10954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L10954) · [Before (L12350-L12434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L12350-L12434)

```diff
-       const uf = [];
-       Lf && af && uf.push({
-         icon: "pen",
-         text: "codeEditor:rename",
-         onPointerDown: () => {
-           af(tf)
-         }
-       }), Df && df && uf.push({
-         icon: "xmark",
-         text: "general:delete",
-         onPointerDown: () => {
-           df(tf)
-         }
-       });
-       const Xf = is(bf);
-       return (0, sf.jsxs)("div", {
- ... (69 more removed lines; see GitHub link above)
+       return Ex ? (0, hx.jsx)(Th, {}) : null
```

#### 509. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L12437-L13218` → after: `L10957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R10957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L10957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L10957) · [Before (L12437-L13218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L12437-L13218)

```diff
-     function ID(ff, tf) {
-       const If = (0, Ps.c)(tf),
-         bf = xc.f in tf && xc.i in tf;
-       return ff.filter((ff => !(0, Ps.k)(ff) || (!!bf || If !== ff)))
-     }
-     async function bD(ff, tf, bf) {
-       const ef = ff.getLobbyFiles(),
-         Lf = (0, Ga.m)(bf, (0, Ps.t)(ef, tf)),
-         nf = await ff.ensureJoined(tf),
-         Ef = (0, Rs.u)(nf.docKey);
-       if (nf.doc === Lf) return;
-       for (let If = 0; If < 100; If++) {
-         const If = ff.getCollabSnapshot();
-         if (If && (0, Rs.u)(If.docKey) === Ef && ff.getActivePath() === tf) {
-           if (ff.replaceActiveDoc(Ef, Lf)) return;
-           await (0, Dt.J)(40)
- ... (766 more removed lines; see GitHub link above)
+     function Th() {
```

#### 510. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L13221-L21660` → after: `L10960-L11024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R10960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L10960-L11024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L10960-L11024) · [Before (L13221-L21660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L13221-L21660)

```diff
-       } = (0, kf.B)(), {
-         location: ef
-       } = tf;
-       return (0, sf.jsxs)("div", {
-         className: "CodeEditorEngineNotice",
-         children: [bf("codeEditorEngine:notice", {
-           reason: tf.reason
-         }), ef && (0, sf.jsxs)(sf.Fragment, {
-           children: [" ", (0, sf.jsx)("button", {
-             type: "button",
-             className: "CodeEditorEngineNoticeLink",
-             onClick: () => {
-               If(ef.path, ef.line)
-             },
-             children: bf("codeEditorEngine:goToLine", {
-               line: String(ef.line)
- ... (8424 more removed lines; see GitHub link above)
+       } = (0, fx.J)(), {
+         followsLeader: Ex,
+         partyInformation: Hx
+       } = (0, Jp.n)(), {
+         loading: rx,
+         friends: vx,
+         requests: cx,
+         invites: Px,
+         sameNetwork: Zx
+       } = (0, QE.j)(), {
+         hideSocialLocationFrom: jx
+       } = (0, Dx.j)(["hideSocialLocationFrom"]), Yx = vh.l && (0, Cx.l)(jx), [Sx, dx] = (0, Kx.useState)(rh.k);
+       (0, Kx.useEffect)((() => {
+         (0, rh.e)()
+       }), []);
+       const Gx = cx.map((xx => xx.name)),
+ ... (49 more added lines; see GitHub link above)
```

#### 511. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L21662-L21793` → after: `L11026-L11118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R11026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L11026-L11118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L11026-L11118) · [Before (L21662-L21793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L21662-L21793)

```diff
-             className: nf()("ReplayViewerBar", {
-               Collapsed: kf
-             }),
-             children: [(0, sf.jsx)("button", {
-               type: "button",
-               className: "ReplayViewerCollapseTab",
-               onClick: () => {
-                 kf ? Kf(!1) : Yf ? Kf(!0) : (0, Kt.e)()
-               },
-               "aria-expanded": !kf,
-               "aria-label": kf ? "Expand replay viewer" : "Collapse replay viewer",
-               children: (0, sf.jsx)(mf.b, {
-                 name: kf ? "angle-up" : "angle-down"
-               })
-             }), !kf && (0, sf.jsxs)("div", {
-               className: "ReplayViewerBarBody",
- ... (116 more removed lines; see GitHub link above)
+             className: "SocialMenuColumn",
+             children: [tx && Ax, (0, hx.jsxs)(Bh.e, {
+               className: "SocialMenuBox SocialMenuAddFriend",
+               children: [(0, hx.jsx)(ip.e, {
+                 label: xx("socialBar:addFriend")
+               }), (0, hx.jsx)(Kh.c, {
+                 analyticsValue: "social_menu"
+               }), (0, hx.jsx)(Hh.d, {
+                 surface: "social_menu",
+                 prefetchOnMount: !0
+               })]
+             }), Px.length > 0 && (0, hx.jsxs)(Bh.e, {
+               className: "SocialMenuBox SocialMenuInvites",
+               children: [(0, hx.jsx)(ip.e, {
+                 label: xx("socialBar:invites"),
+                 meta: Px.length
+ ... (77 more added lines; see GitHub link above)
```

#### 512. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L21795-L21797` → after: `L11120-L11122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R11120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L11120-L11122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L11120-L11122) · [Before (L21795-L21797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L21795-L21797)

```diff
-                         children: (0, sf.jsxs)(xe.db, {
-                           className: "ReplayViewerModeButton",
-                           active: "recording" === Nf,
+                         delayShow: 0,
+                         children: (0, hx.jsx)(Tx.f, {
+                           className: "FriendRequestButton",
```

#### 513. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L21799` → after: `L11124-L11127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R11124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L11124-L11127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L11124-L11127) · [Before (L21799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L21799)

```diff
-                             Jt("recording")
+                             dx((0, rh.f)(Gx, Hx)), (0, xh.h)(Ex.name, !0, {
+                               source: "social_menu",
+                               announceFriend: !1
+                             })
```

#### 514. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L21801-L21815` → after: `L11129-L11131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R11129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L11129-L11131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L11129-L11131) · [Before (L21801-L21815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L21801-L21815)

```diff
-                           disabled: !Yf,
-                           children: ["Recorded ", (0, sf.jsx)(mf.b, {
-                             name: "circle-info"
-                           })]
-                         })
-                       }), (0, sf.jsx)(yf.c, {
-                         tooltipInner: (0, sf.jsx)("div", {
-                           className: "ReplayTooltip",
-                           children: "Move the camera freely around."
-                         }),
-                         children: (0, sf.jsxs)(xe.db, {
-                           className: "ReplayViewerModeButton",
-                           active: "freecam" === Nf,
-                           onClick: () => {
-                             Jt("freecam")
+                           analyticsClick: {
+                             id: "social.accept_friend_request",
+                             value: "social_menu"
```

#### 515. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L21817-L21820` → after: `L11133-L11135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R11133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L11133-L11135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L11133-L11135) · [Before (L21817-L21820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L21817-L21820)

```diff
-                           disabled: !Yf,
-                           children: ["Free ", (0, sf.jsx)(mf.b, {
-                             name: "circle-info"
-                           })]
+                           children: (0, hx.jsx)(ox.c, {
+                             name: "check"
+                           })
```

#### 516. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L21822-L21825` → after: `L11137-L11139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R11137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L11137-L11139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L11137-L11139) · [Before (L21822-L21825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L21822-L21825)

```diff
-                       }), (0, sf.jsx)(yf.c, {
-                         tooltipInner: (0, sf.jsx)("div", {
-                           className: "ReplayTooltip",
-                           children: "Display the replay in real time using keyframes."
+                       }), (0, hx.jsx)(ep.g, {
+                         tooltipInner: (0, hx.jsx)(hx.Fragment, {
+                           children: xx("general:decline")
```

#### 517. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L21827-L21829` → after: `L11141-L11143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R11141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L11141-L11143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L11141-L11143) · [Before (L21827-L21829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L21827-L21829)

```diff
-                         children: (0, sf.jsxs)(xe.db, {
-                           className: "ReplayViewerModeButton",
-                           active: "keyframe" === Nf,
+                         delayShow: 0,
+                         children: (0, hx.jsx)(Tx.i, {
+                           className: "FriendRequestButton",
```

#### 518. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L21831` → after: `L11145-L11147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R11145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L11145-L11147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L11145-L11147) · [Before (L21831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L21831)

```diff
-                             Jt("keyframe")
+                             dx((0, rh.f)(Gx, Hx)), (0, xh.h)(Ex.name, !1, {
+                               source: "social_menu"
+                             })
```

#### 519. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L21833-L21961` → after: `L11149-L11155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R11149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L11149-L11155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L11149-L11155) · [Before (L21833-L21961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L21833-L21961)

```diff
-                           disabled: !Yf,
-                           children: ["Preview ", (0, sf.jsx)(mf.b, {
-                             name: "circle-info"
-                           })]
-                         })
-                       })]
-                     })]
-                   })]
-                 }), (0, sf.jsxs)("div", {
-                   className: "ReplayViewerControlsGroup TimeGroup",
-                   children: [(0, sf.jsxs)("div", {
-                     className: "ReplayViewerTimecodeContainer",
-                     children: [(0, sf.jsxs)("span", {
-                       className: "ReplayViewerTimecode",
-                       children: [(0, sf.jsx)("span", {
-                         className: "ReplayViewerTimecodeNow",
- ... (113 more removed lines; see GitHub link above)
+                           analyticsClick: {
+                             id: "social.decline_friend_request",
+                             value: "social_menu"
+                           },
+                           children: (0, hx.jsx)(ox.c, {
+                             name: "xmark"
+                           })
```

#### 520. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L21964-L22001` → after: `L11158-L11252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R11158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L11158-L11252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L11158-L11252) · [Before (L21964-L22001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L21964-L22001)

```diff
-                     })]
-                   }), (0, sf.jsxs)("div", {
-                     className: "ReplayViewerControlBox",
-                     children: [(0, sf.jsx)("span", {
-                       className: "ReplayViewerControlBoxLabel",
-                       children: "Timeline Zoom"
-                     }), (0, sf.jsxs)("div", {
-                       className: "ReplayViewerControlBoxBody",
-                       children: [(0, sf.jsxs)(xe.i, {
-                         className: "ReplayViewerMediaButton Compact",
-                         onClick: () => {
-                           Ut("replayTimelineZoomOut")
-                         },
-                         disabled: !Yf || Uf <= MC[0],
-                         children: [(0, sf.jsx)("span", {
-                           children: " \u2212 "
- ... (22 more removed lines; see GitHub link above)
+                     }, `${Ex.name}_${Ex.isError}`)
+                   }))
+                 })
+               })]
+             }), (0, hx.jsx)(zp.l, {})]
+           }), !tx && (0, hx.jsxs)("div", {
+             className: "SocialMenuColumn",
+             children: [Ax, bx]
+           })]
+         })
+       })
+     }
+     var ph = Hx(4926),
+       hh = Hx(4253),
+       Ph = Hx(4731),
+       Zh = Hx(2959),
+ ... (79 more added lines; see GitHub link above)
```

#### 521. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L22003-L22005` → after: `L11254-L11309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R11254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L11254-L11309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L11254-L11309) · [Before (L22003-L22005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L22003-L22005)

```diff
-               }), (0, sf.jsx)("div", {
-                 className: "ReplayViewerEmptyState",
-                 children: !Yf && "Load a recording to begin playback"
+               })
+             })]
+           }), (0, hx.jsxs)("span", {
+             className: "SeasonPassHeaderTimeLeft",
+             children: [(0, hx.jsx)(ox.c, {
+               name: "hourglass"
+             }), " ", Sx ? rx("seasonPass:endsIn", {
+               time: (0, ah.c)((Ex.endsAtMs - Yx) / 6e4)
+             }) : (0, uT.b)(Ex.claimEndsAtMs, rx, Yx)]
+           })]
+         }), (0, hx.jsxs)("div", {
+           className: "SeasonPassHeaderProgress",
+           children: [(0, hx.jsxs)("div", {
+             className: "SeasonPassHeaderProgressRow",
+             children: [(0, hx.jsx)("span", {
+               className: "SeasonPassHeaderTierBadge",
+ ... (40 more added lines; see GitHub link above)
```

#### 522. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L22009-L22011` → after: `L11319-L11349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R11319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L11319-L11349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L11319-L11349) · [Before (L22009-L22011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L22009-L22011)

```diff
-         })
-       }));
-     var Gw = If(1628);
+         }), (0, hx.jsx)(Rh, {
+           count: Ex.claimable.length,
+           claiming: Hx
+         }), null !== Kx && (0, hx.jsx)(yv.d, {
+           className: "SeasonPassHeaderTabs",
+           ariaLabel: rx("seasonPass:title"),
+           options: [{
+             value: "pass",
+             label: rx("seasonPass:passTab")
+           }, {
+             value: "gifting",
+             label: `\ud83c\udf81 ${rx("seasonPass:giftingTab")}`
+           }],
+           value: Kx.value,
+           onChange: Kx.onChange,
+           padTabs: "2"
+ ... (15 more added lines; see GitHub link above)
```

#### 523. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L22013-L22023` → after: `L11351-L11462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R11351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L11351-L11462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L11351-L11462) · [Before (L22013-L22023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L22013-L22023)

```diff
-     function Zw() {
-       const [, ff] = (0, ef.useState)(0);
-       return (0, af.e)("replayViewer|uiVisibilityChanged", (() => {
-           ff((ff => ff + 1))
-         })), (0, af.e)("replayViewer|replayLoaded", (() => {
-           ff((ff => ff + 1))
-         })),
-         function() {
-           if (!(0, Gw.g)()) return {};
-           const ff = {
-               [Bw.d]: "true"
+     function lh(xx) {
+       let {
+         reward: Ex
+       } = xx;
+       const {
+         t: Hx
+       } = (0, fx.J)(), {
+         userContext: Kx
+       } = (0, dx.c)(), rx = (0, Sx.e)(), vx = Kx.getOwnedCosmeticPacks(), Bx = (0, uT.r)(Ex);
+       if ("cosmetic" !== Ex.kind || null === Ex.pack || !vx.includes(Ex.pack) || null === Bx) return null;
+       const cx = function(xx, Ex, Hx) {
+         if (0 === Object.keys(Hx.cosmetics).length) return null === Hx.emote ? null : (0, Vh.s)(xx).includes(Hx.emote) ? [] : [
+           ["emote", (0, Vh.j)(xx, Hx.emote)]
+         ];
+         const Kx = (0, Ih.d)(xx.dailyDrop, Ex);
+         return (0, Vh.n)(Hx.cosmetics, xx.getPlayerCosmetics(), Ex, ((xx, Ex) => (0, Ih.h)(Kx, xx, Ex)))
+ ... (96 more added lines; see GitHub link above)
```

#### 524. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L22025-L22032` → after: `L11464-L11492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R11464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L11464-L11492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L11464-L11492) · [Before (L22025-L22032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L22025-L22032)

```diff
-             tf = (0, Qw.c)();
-           for (const {
-               group: If,
-               dataAttr: bf
-             }
-             of Bw.f) bf && !tf[If] && (ff[bf] = "true");
-           return ff
-         }()
+             children: [(0, hx.jsx)(zo.e, {}), " ", rx("homePage:getHyperRank")]
+           }), Ex > 0 && (0, hx.jsx)("span", {
+             className: "SeasonPassHyperUpsellCount",
+             children: Ex
+           })]
+         }), ox && (0, hx.jsxs)("span", {
+           className: "SeasonPassHyperUpsellGifts",
+           children: [(0, hx.jsxs)(Tx.ab, {
+             className: "SeasonPassHyperUpsellGift",
+             ariaLabel: rx("homePage:giftHyperRank"),
+             onClick: px,
+             children: [mc.e, cx ? (0, hx.jsxs)(hx.Fragment, {
+               children: [(0, hx.jsxs)("span", {
+                 className: "SeasonPassHyperUpsellGiftText SeasonPassHyperUpsellGiftTextFull",
+                 children: [" ", rx("homePage:giftHyperRank")]
+               }), (0, hx.jsxs)("span", {
+ ... (13 more added lines; see GitHub link above)
```

#### 525. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L22039-L22044` → after: `L11496-L11503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R11496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L11496-L11503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L11496-L11503) · [Before (L22039-L22044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L22039-L22044)

```diff
-       Xf.gameBridge.send("pressCustomButton", {
-         id: ff,
-         down: !0
-       }), Xf.gameBridge.send("pressCustomButton", {
-         id: ff,
-         down: !1
+       (0, HT.f)(Wx.g.id, Date.now()) ? (0, ME.b)({
+         productId: yc.l.id,
+         start: "me",
+         source: xx
+       }) : (0, kE.t)({
+         mode: "self",
+         source: xx,
+         openItem: "superRank"
```

#### 526. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L22100-L22101` → after: `L11509-L11519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R11509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L11509-L11519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L11509-L11519) · [Before (L22100-L22101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L22100-L22101)

```diff
-         button: tf,
-         padGlyph: If
+         reward: Ex,
+         rewardKey: Hx,
+         tileState: rx,
+         claiming: vx,
+         hasHyperRank: Bx,
+         skipPrice: cx,
+         confirmedSkipPrice: px,
+         boostChoice: Px,
+         onClaim: Zx,
+         closePreview: jx,
+         reopenPreview: Yx
```

#### 527. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L22103-L22134` → after: `L11521-L11594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R11521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L11521-L11594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L11521-L11594) · [Before (L22103-L22134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L22103-L22134)

```diff
-       const bf = (0, ef.useRef)(null),
-         Lf = () => {
-           null !== bf.current && (bf.current = null, Xf.gameBridge.send("pressCustomButton", {
-             id: tf.id,
-             down: !1
-           }))
-         };
-       (0, ef.useEffect)((() => Lf), []);
-       const nf = (0, Gb.e)(Lf, {
-           pressesOnPointerDown: !0
-         }),
-         Ef = ff => {
-           bf.current === ff.pointerId && Lf()
-         };
-       return (0, sf.jsxs)("div", {
-         className: "CustomIcon",
- ... (16 more removed lines; see GitHub link above)
+       const {
+         t: Sx,
+         selectedLanguage: dx
+       } = (0, fx.J)(), Gx = (0, ZE.usePurchasesAllowed)(), [ux, ax] = (0, Kx.useState)(!1), [Rx, tx] = (0, Kx.useState)(null), Ax = (0, Kx.useRef)(!1), bx = (0, Kx.useRef)(!0), Qx = (0, Kx.useRef)(Hx);
+       Qx.current = Hx;
+       const {
+         tier: nx
+       } = Hx;
+       (0, Kx.useEffect)((() => (bx.current = !0, () => {
+         bx.current = !1
+       })), []), (0, Kx.useEffect)((() => {
+         null === px || Ax.current || (Ax.current = !0, ax(!0), Uh(nx, px).then((xx => {
+           bx.current ? (ax(!1), tx(xx)) : null !== xx && kH.l.showMessage({
+             translationKey: xx
+           })
+         })))
+ ... (58 more added lines; see GitHub link above)
```

#### 528. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L22136-L22142` → after: `L11596-L11601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R11596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L11596-L11601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L11596-L11601) · [Before (L22136-L22142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L22136-L22142)

```diff
-           onPointerUp: Ef,
-           onPointerCancel: Ef,
-           showTouchTutorialPubSubId: !1,
-           showRedDotPubSubId: !1
-         }), tf.description && (0, sf.jsx)("div", {
-           className: "CustomIconDescription SmallTextBold",
-           children: tf.description
+           children: [(0, hx.jsx)(qh.e, {}), Sx("seasonPass:saveForLater")]
+         }), null !== Rx && (0, hx.jsxs)("div", {
+           className: "SeasonPassRewardPreviewError SmallTextBold",
+           children: [(0, hx.jsx)(ox.c, {
+             name: "triangle-exclamation"
+           }), " ", Sx(Rx)]
```

#### 529. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L22146-L22154` → after: `L11605-L11606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R11605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L11605-L11606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L11605-L11606) · [Before (L22146-L22154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L22146-L22154)

```diff
-     const Fw = {
-         [qf.s.previous]: "sessionBasedGame:spectatorPreviousPlayer",
-         [qf.s.next]: "sessionBasedGame:spectatorNextPlayer",
-         [qf.s.swapView]: "sessionBasedGame:spectatorSwapView",
-         [qf.s.flyFree]: "sessionBasedGame:spectatorFreecam",
-         [qf.s.watch]: "sessionBasedGame:spectatorWatchPlayers",
-         [qf.s.playAgain]: "sessionBasedGame:spectatorPlayAgain"
-       },
-       Hw = new Set([qf.s.previous, qf.s.next, qf.s.swapView]);
+     var Lh = Hx(4902);
+     let Oh = null;
```

#### 530. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L22157-L22159` → after: `L11609-L11613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R11609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L11609-L11613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L11609-L11613) · [Before (L22157-L22159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L22157-L22159)

```diff
-       return [...document.querySelectorAll(ff)].flatMap((ff => {
-         const If = ff.getBoundingClientRect();
-         return If.width > 0 && tf(If) && "hidden" !== getComputedStyle(ff).visibility ? [If] : []
+       let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+       ih((0, hx.jsx)(Ch, {
+         reward: xx,
+         rewardKey: Ex,
+         confirmedSkipPrice: Hx
```

#### 531. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L22164` → after: `L11618-L11623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R11618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L11618-L11623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L11618-L11623) · [Before (L22164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L22164)

```diff
-       return null === ff.watching ? "flying" : ff.close ? "close" : "chase"
+       const Ex = EE.NotificationProvider.showCustomPopup({
+         body: xx
+       });
+       Oh = Ex, Ex.getResult().finally((() => {
+         Oh === Ex && (Oh = null)
+       }))
```

#### 532. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L22201-L22241` → after: `L11626-L11628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R11626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L11626-L11628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L11626-L11628) · [Before (L22201-L22241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L22201-L22241)

```diff
-     function eU(ff) {
-       let {
-         children: tf
-       } = ff;
-       const If = (0, ef.useRef)(null),
-         {
-           isTouchScreen: bf
-         } = (0, rf.m)(["isTouchScreen"]),
-         Lf = (0, ef.useRef)(null);
-       return (0, af.e)(ut.e, (() => {
-         var ff;
-         null === (ff = Lf.current) || void 0 === ff || ff.call(Lf)
-       })), (0, ef.useLayoutEffect)((() => {
-         const ff = If.current;
-         if (!bf || !ff) return;
-         const tf = () => {
- ... (25 more removed lines; see GitHub link above)
+     function zh() {
+       var xx;
+       null === (xx = Oh) || void 0 === xx || xx.tearDownNotification()
```

#### 533. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L22246-L22247` → after: `L11640-L11642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R11640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L11640-L11642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L11640-L11642) · [Before (L22246-L22247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L22246-L22247)

```diff
-         button: tf,
-         label: If
+         reward: Hx,
+         rewardKey: rx,
+         confirmedSkipPrice: vx
```

#### 534. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L22249-L22256` → after: `L11644-L11655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R11644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L11644-L11655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L11644-L11655) · [Before (L22249-L22256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L22249-L22256)

```diff
-       const bf = tf.id === qf.s.playAgain,
-         ef = Hw.has(tf.id),
-         Lf = bf ? xe.q : xe.i,
-         Ef = (0, iw.c)(tf.keycode);
-       return (0, sf.jsx)(Lf, {
-         className: nf()("SpectatorButton", {
-           SpectatorIconButton: ef,
-           SpectatorPlayAgain: bf
+       const {
+         t: cx,
+         selectedLanguage: Tx
+       } = (0, fx.J)(), {
+         userContext: px
+       } = (0, dx.c)(), Px = (0, aB.e)("listen"), Zx = "loaded" === Px.status ? Px.view : null, jx = (0, uT.x)(Hx), Yx = (0, Kx.useMemo)((() => null === jx ? (0, uT.r)(Hx) : null), [Hx, jx]), {
+         tier: Sx,
+         track: Gx
+       } = rx, ux = null !== Zx && Sx === Zx.config.tierCount, ax = null !== (Ex = null === Zx || void 0 === Zx ? void 0 : Zx.tileState(rx)) && void 0 !== Ex ? Ex : null, Rx = (0, wh.g)((0, uT.o)(Hx)), tx = (0, Lh.w)();
+       return (0, hx.jsxs)("div", {
+         className: Bx()("PromptGenericPopup SeasonPassRewardPreview", `SeasonPassRewardPreview-${Gx}`, {
+           SeasonPassRewardPreviewFinal: ux
```

#### 535. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L22258-L22277` → after: `L11657-L11673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R11657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L11657-L11673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L11657-L11673) · [Before (L22258-L22277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L22258-L22277)

```diff
-         onClick: () => {
-           Ww(tf.id)
-         },
-         touchPressOn: "pointerup",
-         padIgnore: !0,
-         ariaLabel: ef ? If : void 0,
-         title: ef ? void 0 === Ef ? If : `${If} (${Ef})` : void 0,
-         children: (0, sf.jsxs)("div", {
-           className: "SpectatorButtonInner",
-           children: [(0, sf.jsx)(mf.b, {
-             name: tf.icon
-           }), !ef && (0, sf.jsxs)(sf.Fragment, {
-             children: [(0, sf.jsx)("span", {
-               className: "SpectatorButtonLabel",
-               children: If
-             }), (0, sf.jsx)(lz.b, {
- ... (4 more removed lines; see GitHub link above)
+         children: [(0, hx.jsx)(Dh.e, {
+           children: (0, uT.k)(Hx, cx, Tx.code)
+         }), (0, hx.jsxs)("div", {
+           className: "SeasonPassRewardPreviewHeader",
+           children: [(0, hx.jsx)("span", {
+             className: "SeasonPassRewardPreviewTier SmallTextBold",
+             children: cx("seasonPass:previewTier", {
+               tier: Sx
+             })
+           }), (0, hx.jsxs)("span", {
+             className: "SeasonPassRewardPreviewTrack SmallTextBold",
+             children: ["hyper" === Gx ? (0, hx.jsx)(zo.e, {}) : (0, hx.jsx)(ox.c, {
+               name: "star"
+             }), cx("hyper" === Gx ? "seasonPass:hyperTrack" : "seasonPass:freeTrack")]
+           }), ux && (0, hx.jsx)("span", {
+             className: "SeasonPassRewardPreviewFinalTag SmallTextBold",
+ ... (1 more added lines; see GitHub link above)
```

#### 536. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L22279-L22566` → after: `L11675-L11702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R11675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L11675-L11702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L11675-L11702) · [Before (L22279-L22566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L22279-L22566)

```diff
-         })
-       })
-     }
-     var nU = If(40786),
-       EU = If(1144);
- 
-     function aU(ff) {
-       const tf = rf.c.get("clientEscMenuOptions");
-       return "mouse" === ff ? tf.mouseSensitivity : (0, EU.m)(tf)
-     }
-     const dU = (0, ef.memo)((function() {
-       const ff = (0, Tf.j)("_spectatorHud");
-       return ff && null !== ff.watching ? (0, sf.jsx)(cU, {}) : null
-     }));
- 
-     function cU() {
- ... (272 more removed lines; see GitHub link above)
+         }), (0, hx.jsxs)("div", {
+           className: Bx()("SeasonPassRewardPreviewStage", {
+             SeasonPassRewardPreviewStageGameArt: null !== Rx.src
+           }),
+           style: null !== Rx.src ? {
+             "--previewGameArt": `url("${Rx.src}")`
+           } : void 0,
+           children: [null !== jx && (0, hx.jsx)("div", {
+             className: "SeasonPassRewardPreviewProfileEffect",
+             children: (0, hx.jsx)(Fh.e, {
+               profileEffect: jx,
+               name: px.getPlayerName(),
+               cosmetics: px.getPlayerCosmetics()
+             })
+           }), null !== Yx && (0, hx.jsx)(EP, {
+             outfit: Yx
+ ... (12 more added lines; see GitHub link above)
```

#### 537. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L22568-L22571` → after: `L11704-L11716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R11704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L11704-L11716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L11704-L11716) · [Before (L22568-L22571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L22568-L22571)

```diff
-             text: If,
-             className: "MiddleText",
-             maxHeightFraction: UU,
-             shown: !bf
+             reward: Hx,
+             rewardKey: rx,
+             tileState: ax,
+             claiming: "loaded" === Px.status && Px.claimingKeys.has((0, jh.w)(rx)),
+             hasHyperRank: Zx.state.hasHyperRank,
+             skipPrice: (0, jh.u)(Zx) && ("free" === Gx || Zx.state.hasHyperRank) ? (0, Ph.i)(Zx.config, Zx.state.xp, Sx) : null,
+             confirmedSkipPrice: vx,
+             boostChoice: (0, jh.v)(Hx, Zx, tx),
+             onClaim: xx => aB.c.claim(rx, xx),
+             closePreview: zh,
+             reopenPreview: xx => {
+               Wh(Hx, rx, xx)
+             }
```

#### 538. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L22574-L22576` → after: `L11777-L11778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R11777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L11777-L11778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L11777-L11778) · [Before (L22574-L22576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L22574-L22576)

```diff
-       })),
-       wU = .3,
-       UU = .2;
+       })
+     }
```

#### 539. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L22580-L22583` → after: `L11782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R11782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L11782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L11782) · [Before (L22580-L22583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L22580-L22583)

```diff
-         text: tf,
-         className: If,
-         maxHeightFraction: bf,
-         shown: Lf
+         view: Ex
```

#### 540. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L22585-L22612` → after: `L11784-L11816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R11784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L11784-L11816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L11784-L11816) · [Before (L22585-L22612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L22585-L22612)

```diff
-       const nf = (0, ef.useRef)(null),
-         Ef = (0, ef.useRef)(null);
-       return function(ff, tf, If, bf) {
-         (0, ef.useLayoutEffect)((() => {
-           const bf = ff.current,
-             ef = tf.current;
-           if (!bf || !ef) return;
-           let Lf = -1,
-             nf = -1;
-           const Ef = ff => (ef.style.setProperty("zoom", String(ff)), bf.getBoundingClientRect().height),
-             af = () => {
-               const ff = document.documentElement.clientHeight * If;
-               let tf = 1;
-               if (Ef(1) > ff) {
-                 let If = .5,
-                   bf = 1;
- ... (12 more removed lines; see GitHub link above)
+       const {
+         t: Hx,
+         selectedLanguage: rx
+       } = (0, fx.J)(), {
+         config: vx,
+         state: Bx
+       } = Ex, ox = vx.tierCount, cx = (0, jh.u)(Ex) ? (0, Ph.i)(vx, Bx.xp, ox) : null, [px, Px] = (0, Kx.useState)(null), Zx = (0, Kx.useRef)(!0);
+       if ((0, Kx.useEffect)((() => (Zx.current = !0, () => {
+           Zx.current = !1
+         })), []), null === cx && null === px) return null;
+       return (0, hx.jsx)("div", {
+         className: "SeasonPassTrackUnlockAll",
+         children: (0, hx.jsx)(ep.g, {
+           tooltipInner: (0, hx.jsx)("div", {
+             className: "CircleInfoTooltip",
+             children: Hx(Bx.hasHyperRank ? "seasonPass:unlockAllTooltipHyper" : "seasonPass:unlockAllTooltip")
+ ... (17 more added lines; see GitHub link above)
```

#### 541. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L22614-L22631` → after: `L11818-L11830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R11818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L11818-L11830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L11818-L11830) · [Before (L22614-L22631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L22614-L22631)

```diff
-             Df = new ResizeObserver((() => {
-               const {
-                 width: ff,
-                 height: tf
-               } = bf.getBoundingClientRect();
-               ff === Lf && tf === nf || sf()
-             }));
-           return Df.observe(bf), window.addEventListener("resize", sf), () => {
-             Df.disconnect(), window.removeEventListener("resize", sf), cancelAnimationFrame(df), ef.style.removeProperty("zoom")
-           }
-         }), [ff, tf, If, bf])
-       }(nf, Ef, bf, tf.content), (0, le.d)(Lf && tf.hasText, Ef, tf.content), (0, sf.jsx)("div", {
-         ref: nf,
-         className: "MiddleTextFit",
-         children: (0, sf.jsx)(Mu, {
-           ref: Ef,
- ... (2 more removed lines; see GitHub link above)
+             analyticsClick: {
+               id: "season_pass.skip",
+               value: `${ox}:${cx}`
+             },
+             children: (0, hx.jsxs)("span", {
+               className: "SeasonPassTrackUnlockAllLabel",
+               children: [Hx("seasonPass:unlockAll"), (0, hx.jsx)("span", {
+                 children: "\xb7"
+               }), (0, hx.jsx)(Dp.c, {
+                 amount: null !== cx && void 0 !== cx ? cx : px
+               })]
+             })
+           })
```

#### 542. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L22635-L22654` → after: `L11834-L11862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R11834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L11834-L11862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L11834-L11862) · [Before (L22635-L22654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L22635-L22654)

```diff
-     const rU = (0, ef.memo)((function(ff) {
-         let {
-           isTouchScreen: tf
-         } = ff;
-         const If = (0, af.f)("aimingOverlay", "none");
-         (0, Qf.b)();
-         const bf = (0, Tf.j)("useInventory"),
-           ef = tf ? 1 : jt.c.scale();
-         return (0, sf.jsxs)("div", {
-           className: "BottomMiddleElements",
-           style: {
-             visibility: "sniper" === If ? "hidden" : void 0,
-             zoom: 1 === ef ? void 0 : ef
-           },
-           children: [(0, sf.jsx)(Df, {}), (0, sf.jsx)(ye.e, {}), (0, sf.jsx)(bU, {}), (0, sf.jsx)(me, {}), (0, sf.jsx)(Cf.l, {
-             children: (0, sf.jsx)(Uu, {})
- ... (4 more removed lines; see GitHub link above)
+     var KP = Hx(37610),
+       rP = Hx(6577);
+     const vP = {
+       display: "none"
+     };
+ 
+     function BP(xx) {
+       const [Ex, Hx] = (0, Kx.useState)({
+         show: xx,
+         key: 0,
+         hiddenKeys: []
+       });
+       Ex.show !== xx && Hx(xx ? {
+         ...Ex,
+         show: xx
+       } : {
+ ... (13 more added lines; see GitHub link above)
```

#### 543. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L22656-L22691` → after: `L11864-L11911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R11864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L11864-L11911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L11864-L11911) · [Before (L22656-L22691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L22656-L22691)

```diff
-       })),
-       TU = (0, ef.memo)((function(ff) {
-         let {
-           showChat: tf
-         } = ff;
-         const {
-           t: If
-         } = (0, kf.B)(), {
-           clientEscMenuOptions: bf,
-           sessionReplayRecording: Lf,
-           isTouchScreen: Ef
-         } = (0, rf.m)(["clientEscMenuOptions", "sessionReplayRecording", "isTouchScreen"]);
-         (0, Qf.b)();
-         const {
-           userContext: af,
-           isUserContextUpdating: df
- ... (20 more removed lines; see GitHub link above)
+       }), [rx]), xx ? {
+         keys: [...Ex.hiddenKeys, Ex.key],
+         shownKey: Ex.key
+       } : {
+         keys: Ex.hiddenKeys,
+         shownKey: null
+       }
+     }
+ 
+     function oP(xx) {
+       var Ex, Hx;
+       let {
+         view: rx,
+         claimingKeys: vx,
+         hyperWaitingCount: ox,
+         onClaim: cx,
+ ... (32 more added lines; see GitHub link above)
```

#### 544. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L22693` → after: `L11913-L11940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R11913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L11913-L11940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L11913-L11940) · [Before (L22693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L22693)

```diff
-         }), []), eE(Yf), (0, sf.jsxs)(sf.Fragment, {
+         }
+         nx || wx((0, rP.b)(xx, ".SeasonPassTrackColumn:not(.SeasonPassTrackColumnFinal)"))
+       }), [bx, rx.placeholder]), (0, Kx.useLayoutEffect)((() => {
+         if (nx) return;
+         const xx = Px.current;
+         return (0, rP.e)(xx, (() => {
+           wx((0, rP.b)(xx, ".SeasonPassTrackColumn:not(.SeasonPassTrackColumnFinal)"))
+         }))
+       }), [nx, wx]), (0, Kx.useEffect)((() => {
+         const xx = Px.current;
+ 
+         function Ex(Ex) {
+           Ax.current = !0, Math.abs(Ex.deltaY) <= Math.abs(Ex.deltaX) || xx.scrollWidth <= xx.clientWidth || (Ex.preventDefault(), xx.scrollLeft += Ex.deltaY)
+         }
+         return xx.addEventListener("wheel", Ex, {
+           passive: !1
+ ... (12 more added lines; see GitHub link above)
```

#### 545. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L22695-L22696` → after: `L11942-L11943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R11942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L11942-L11943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L11942-L11943) · [Before (L22695-L22696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L22695-L22696)

```diff
-             className: nf()(In.n, {
-               Touchscreen: Ef
+             className: Bx()("SeasonPassTrackLabel SeasonPassTrackLabelHyper", {
+               SeasonPassTrackLabelWithUpsell: !ux.hasHyperRank || tx
```

#### 546. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L22699-L22749` → after: `L11946-L11949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R11946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L11946-L11949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L11946-L11949) · [Before (L22699-L22749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L22699-L22749)

```diff
-             children: [(0, sf.jsxs)("div", {
-               className: "InGameHeader",
-               children: [(0, sf.jsxs)("div", {
-                 className: "InGameHeaderLogo",
-                 onMouseDown: ff => {
-                   ff.stopPropagation(), ff.preventDefault()
-                 },
-                 onClick: () => {
-                   rf.c.set({
-                     openEverythingMenuName: qf.r.SETTINGS
-                   })
-                 },
-                 children: [(0, sf.jsx)(ZE.d, {
-                   showFace: !0,
-                   loading: !1
-                 }), "bloxd.io"]
- ... (35 more removed lines; see GitHub link above)
+             children: [(0, hx.jsx)(bh.e, {
+               track: "hyper",
+               name: px("seasonPass:hyperTrack"),
+               locked: !ux.hasHyperRank
```

#### 547. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L22751-L22753` → after: `L11951-L11954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R11951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L11951-L11954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L11951-L11954) · [Before (L22751-L22753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L22751-L22753)

```diff
-               show: bf.showFPS,
-               asText: Lf
-             }), !Df && bf.showCoordinates && (0, sf.jsx)(Xu, {}), !Df && bf.showChunkCoordinates && (0, sf.jsx)(ou, {}), (0, sf.jsx)(qu, {})]
+               waitingCount: ox,
+               hasHyperRank: ux.hasHyperRank,
+               accruing: Rx
+             })]
```

#### 548. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L22755-L22760` → after: `L11956-L11959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R11956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L11956-L11959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L11956-L11959) · [Before (L22755-L22760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L22755-L22760)

```diff
-             className: "TopLeftElements",
-             "data-holds-camera-keeper": "",
-             children: (0, sf.jsx)("div", {
-               className: "InGameHeaderAndChat",
-               "data-holds-camera-keeper": "",
-               children: tf && (0, sf.jsx)(Ib, {})
+             className: "SeasonPassTrackLabel SeasonPassTrackLabelFree",
+             children: (0, hx.jsx)(bh.e, {
+               track: "free",
+               name: px("seasonPass:freeTrack")
```

#### 549. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L22763-L22778` → after: `L11962-L11975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R11962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L11962-L11975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L11962-L11975) · [Before (L22763-L22778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L22763-L22778)

```diff
-         })
-       })),
-       OU = (0, ef.memo)((function() {
-         var ff, tf;
-         (0, Qf.b)();
-         const If = (0, Tf.k)("RightInfoText"),
-           bf = null !== (ff = null === (tf = (0, Tf.j)("survivalOnboarding")) || void 0 === tf ? void 0 : tf.goals) && void 0 !== ff ? ff : null,
-           [Lf, Ef] = (0, ef.useState)(null);
-         (0, ut.p)(Lf, ".RightElements");
-         const af = (0, ef.useRef)(null),
-           Df = (0, BL.i)(af, "y", String(If.hasText)),
-           {
-             isTouchScreen: zf
-           } = (0, rf.m)(["isTouchScreen"]);
-         return If.hasText || bf ? (0, sf.jsx)("div", {
-           className: "RightInfoDivContainer",
+         }), (0, hx.jsx)("div", {
+           className: "SeasonPassTrackScroller",
+           ref: Px,
+           onPointerDown: () => {
+             Ax.current = !0
+           },
+           onScroll: xx => {
+             const Ex = Fx.current,
+               {
+                 scrollLeft: Hx,
+                 scrollTop: Kx
+               } = xx.currentTarget;
+             nx || (null === Ex || void 0 === Ex ? void 0 : Ex.left) === Hx && Ex.top === Kx || Dx()
+           },
```

#### 550. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L22780-L22795` → after: `L11977-L12020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R11977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L11977-L12020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L11977-L12020) · [Before (L22780-L22795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L22780-L22795)

```diff
-             ref: Ef,
-             className: "RightInfoStack",
-             children: [bf && (0, sf.jsx)(Pf, {
-               goals: bf
-             }), (0, sf.jsx)(Mu, {
-               ref: af,
-               text: If,
-               className: nf()("RightInfoDiv", {
-                 Scrollable: zf && (Df.before || Df.after)
-               }),
-               children: (0, sf.jsx)("div", {
-                 className: "RightInfoDivInner",
-                 children: (0, sf.jsx)(df.d, {
-                   text: If.content
-                 })
-               })
+             className: "SeasonPassTrackRow",
+             children: [jx.tiers.map((xx => {
+               const Ex = xx.tier,
+                 Hx = function(xx, Ex, Hx) {
+                   if (xx <= Ex) return "reached";
+                   return Hx && xx === Ex + 1 ? "earning" : "locked"
+                 }(Ex, Yx, Rx),
+                 Kx = "earning" === Hx,
+                 Bx = Ex === jx.tierCount;
+               return (0, hx.jsx)(cP, {
+                 tierRewards: xx,
+                 final: Bx,
+                 drawTiles: Bx || Ex >= Qx.from && Ex <= Qx.to,
+                 nodeState: Hx,
+                 progress: Kx ? Xx : 0,
+                 freeState: rx.tileState({
+ ... (28 more added lines; see GitHub link above)
```

#### 551. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L22798-L22906` → after: `L12023-L12070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R12023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L12023-L12070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L12023-L12070) · [Before (L22798-L22906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L22798-L22906)

```diff
-         }) : null
-       }))
-   },
-   40795: (ff, tf, If) => {
-     If.d(tf, {
-       d: () => lf
-     });
-     var bf = If(77),
-       ef = If(40800),
-       Lf = If(2373),
-       nf = If(716),
-       Ef = If(28),
-       af = If(1293),
-       df = If.n(af),
-       sf = If(40331),
-       Df = If(4475),
- ... (93 more removed lines; see GitHub link above)
+         })]
+       })
+     }
+     const fP = 2;
+     const cP = (0, Kx.memo)((function(xx) {
+       let {
+         tierRewards: Ex,
+         final: Hx,
+         drawTiles: Kx,
+         nodeState: rx,
+         progress: vx,
+         freeState: ox,
+         hyperState: fx,
+         freeClaiming: cx,
+         hyperClaiming: Tx,
+         freeOwnedSuperGems: px,
+ ... (32 more added lines; see GitHub link above)
```

#### 552. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L22930-L22931` → after: `L12073-L12092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R12073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L12073-L12092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L12073-L12092) · [Before (L22930-L22931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L22930-L22931)

```diff
-           }()
-         })
+           }), (0, hx.jsx)("span", {
+             className: Bx()("SeasonPassTrackRoadHalf SeasonPassTrackRoadRight", {
+               SeasonPassTrackRoadFilled: "reached" === rx
+             })
+           }), (0, hx.jsx)(KP.d, {
+             tier: Yx,
+             state: rx,
+             progress: vx
+           })]
+         }), (0, hx.jsx)(pP, {
+           tier: Yx,
+           track: "free",
+           reward: Kx ? Ex.free : null,
+           tileState: ox,
+           claiming: cx,
+           ownedSuperGems: px,
+ ... (4 more added lines; see GitHub link above)
```

#### 553. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L22937-L22943` → after: `L12102-L12110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R12102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L12102-L12110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L12102-L12110) · [Before (L22937-L22943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L22937-L22943)

```diff
-         playerId: tf,
-         playerName: If,
-         isOtherPlayer: ef,
-         opensProfileCard: Lf,
-         lobbyLeaderboardInfo: nf,
-         getPlayerValue: af,
-         playerColors: Uf
+         tier: Ex,
+         track: Hx,
+         reward: Kx,
+         tileState: rx,
+         claiming: vx,
+         ownedSuperGems: Bx,
+         hyperMark: ox,
+         final: cx,
+         onClaim: Tx
```

#### 554. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L22945-L22957` → after: `L12112-L12125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R12112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L12112-L12125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L12112-L12125) · [Before (L22945-L22957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L22945-L22957)

```diff
-       const Jf = (0, bf.useRef)(null);
-       (0, bf.useEffect)((() => () => {
-         Df.d.closeIfOwner(Jf)
-       }), []);
-       const rf = {
-           icon: "flag",
-           text: "Report",
-           onClick: () => {
-             Ef.f.Os("OpenReportMenu", {
-               playerEId: tf,
-               playerName: If,
-               Xn: null,
-               serverChatMsgId: null
+       const {
+         t: px
+       } = (0, fx.J)();
+       return Kx ? (0, hx.jsx)("div", {
+         className: `SeasonPassTrackSlot SeasonPassTrackSlot-${Hx}`,
+         children: (0, hx.jsx)(Ah.g, {
+           reward: Kx,
+           tileState: rx,
+           track: Hx,
+           size: "large",
+           onClaim: () => {
+             Tx({
+               tier: Ex,
+               track: Hx
```

#### 555. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L22959-L22977` → after: `L12127-L12139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R12127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L12127-L12139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L12127-L12139) · [Before (L22959-L22977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L22959-L22977)

```diff
-           }
-         },
-         Tf = () => ({
-           ...(0, zf.l)(tf, If),
-           showLocation: !1,
-           status: null,
-           extraActions: [rf],
-           moderationActions: null === If ? [] : (0, Cf.c)(If),
-           friendRequestSource: "leaderboard"
-         });
-       return (0, Kf.jsxs)("tr", {
-         ref: Jf,
-         "data-pad-focusable": Lf || void 0,
-         [Df.g]: Lf || void 0,
-         onClick: Lf ? () => {
-           var ff;
- ... (3 more removed lines; see GitHub link above)
+           },
+           claiming: vx,
+           hyperMark: ox,
+           ownedSuperGems: Bx,
+           onPreview: () => {
+             Wh(Kx, {
+               tier: Ex,
+               track: Hx
+             })
+           },
+           children: cx && (0, hx.jsx)("span", {
+             className: "SeasonPassTrackFinalRibbon",
+             children: px("seasonPass:finalReward")
```

#### 556. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L22979-L23007` → after: `L12141-L12143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R12141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L12141-L12143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L12141-L12143) · [Before (L22979-L23007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L22979-L23007)

```diff
-         } : void 0,
-         onContextMenu: Lf ? ff => {
-           (0, uf.h)(Jf, ff, Tf(), wf.c.get("isTouchScreen"))
-         } : void 0,
-         onPointerDown: Lf ? ff => {
-           (0, Xf.b)(ff, (() => (0, zf.l)(tf, If).playerSocialPreview))
-         } : void 0,
-         children: [Object.keys(nf).map((ff => !0 === nf[ff].hidden ? null : (0, Kf.jsxs)("td", {
-           className: df()("LobbyLeaderboardValue SmallTextBold", {
-             LobbyLeaderboardValueHighlighted: !ef
-           }),
-           children: [(0, Kf.jsx)("div", {
-             className: "LobbyLeaderboardValueText",
-             children: af(tf, ff)
-           }), (0, Kf.jsx)("div", {
-             className: "LobbyLeaderboardValueBg",
- ... (13 more removed lines; see GitHub link above)
+         })
+       }) : (0, hx.jsx)("div", {
+         className: `SeasonPassTrackSlot SeasonPassTrackSlot-${Hx}`
```

#### 557. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L23010-L23023` → after: `L12146-L12147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R12146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L12146-L12147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L12146-L12147) · [Before (L23010-L23023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L23010-L23023)

```diff
-   },
-   40338: (ff, tf, If) => {
-     If.d(tf, {
-       c: () => Df
-     });
-     var bf = If(2439),
-       ef = If(3977),
-       Lf = If(40347),
-       nf = If(40355);
-     const Ef = {
-       kick: "lobbyManageEntry:kicked",
-       ban: "lobbyManageEntry:banned",
-       unban: "lobbyManageEntry:unbanned"
-     };
+     var hP = Hx(6558),
+       PP = Hx(4617);
```

#### 558. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L23026-L23043` → after: `L12150-L12153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R12150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L12150-L12153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L12150-L12153) · [Before (L23026-L23043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L23026-L23043)

```diff
-       return async () => function(ff, tf, If) {
-         return null === tf ? {
-           message: {
-             key: "lobbyManageEntry:noAnswer"
-           },
-           next: null
-         } : tf.ok ? {
-           message: {
-             key: Ef[ff.type]
-           },
-           next: If
-         } : {
-           message: {
-             fromServer: tf.message
-           },
-           next: null
- ... (2 more removed lines; see GitHub link above)
+       return null === xx ? {
+         name: Ex("seasonPass:giftingUltraCharacter"),
+         previewUrl: null
+       } : jP(xx)
```

#### 559. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L23048-L23055` → after: `L12159-L12178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R12159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L12159-L12178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L12159-L12178) · [Before (L23048-L23055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L23048-L23055)

```diff
-         kind: "act",
-         icon: "gavel",
-         text: "lobbyManageEntry:ban",
-         destructive: !0,
-         confirm: "lobbyManageEntry:banConfirm",
-         analyticsClick: {
-           id: "lobby_manage.ban",
-           value: "profile_card"
+         name: null !== (Ex = lc.c[xx].displayName) && void 0 !== Ex ? Ex : xx,
+         previewUrl: (0, PP.e)(xx)
+       }
+     }
+ 
+     function YP(xx) {
+       let {
+         className: Ex,
+         onBeforeOpen: Hx
+       } = xx;
+       const {
+         t: Kx
+       } = (0, fx.J)();
+       return (0, ZE.usePurchasesAllowed)() ? (0, hx.jsxs)(Tx.m, {
+         className: Ex,
+         onClick: () => {
+ ... (4 more added lines; see GitHub link above)
```

#### 560. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L23057-L23076` → after: `L12180-L12193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R12180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L12180-L12193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L12180-L12193) · [Before (L23057-L23076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L23057-L23076)

```diff
-         run: af({
-           type: "ban",
-           name: ff
-         }, (() => function(ff) {
-           return {
-             kind: "act",
-             icon: "user-unlock",
-             text: "lobbyManageEntry:unban",
-             destructive: !1,
-             confirm: null,
-             analyticsClick: {
-               id: "lobby_manage.unban",
-               value: "profile_card"
-             },
-             run: af({
-               type: "unban",
- ... (4 more removed lines; see GitHub link above)
+         children: [(0, hx.jsx)(ox.c, {
+           name: "gift"
+         }), " ", Kx("store:sendGift")]
+       }) : null
+     }
+ 
+     function SP(xx, Ex, Hx) {
+       let Kx = null;
+       return null !== Hx && (Kx = Hx.unlocked[Ex] ? 0 : xx.superGems - Hx.superGems), {
+         pack: xx.pack,
+         earnedBy: (0, hx.jsx)(Dp.c, {
+           amount: xx.superGems
+         }),
+         toGo: Kx
```

#### 561. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L23081-L23096` → after: `L12198-L12210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R12198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L12198-L12210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L12198-L12210) · [Before (L23081-L23096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L23081-L23096)

```diff
-       if (null === ff) return [];
-       const If = [],
-         bf = function(ff, tf) {
-           var If, bf;
-           return null !== (If = null !== (bf = ff.here.find((ff => ff.name === tf))) && void 0 !== bf ? bf : ff.away.find((ff => ff.name === tf))) && void 0 !== If ? If : null
-         }(ff, tf);
-       var Lf, Ef;
-       null !== bf && void 0 !== bf && bf.can.kick && If.push((Lf = tf, Ef = bf.can.ban, {
-         kind: "act",
-         icon: "person-falling-burst",
-         text: "lobbyManageEntry:kick",
-         destructive: !1,
-         confirm: null,
-         analyticsClick: {
-           id: "lobby_manage.kick",
-           value: "profile_card"
+       ih((0, hx.jsx)(GP, {
+         prize: xx,
+         accruing: Ex
+       }))
+     }
+ 
+     function GP(xx) {
+       let {
+         prize: {
+           pack: Ex,
+           earnedBy: Hx,
+           toGo: rx,
+           topPlaces: vx
```

#### 562. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L23098-L23114` → after: `L12212-L12276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R12212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L12212-L12276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L12212-L12276) · [Before (L23098-L23114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L23098-L23114)

```diff
-         run: af({
-           type: "kick",
-           name: Lf
-         }, (() => Ef ? df(Lf) : null))
-       })), null !== bf && void 0 !== bf && bf.can.ban && If.push(df(tf));
-       const sf = null !== bf && (0, nf.i)(bf).length > 0;
-       let Df = "lobbyManageEntry:manageLobby";
-       return sf && (Df = "none" === bf.role ? "lobbyManageEntry:giveRole" : "lobbyManageEntry:changeRole"), If.push({
-         kind: "leave",
-         icon: "users-gear",
-         text: Df,
-         destructive: !1,
-         onClick: () => {
-           (0, ef.h)({
-             page: "players",
-             focusName: tf,
- ... (1 more removed lines; see GitHub link above)
+         accruing: cx
+       } = xx;
+       const {
+         t: Tx
+       } = (0, fx.J)(), px = ZP(Ex, Tx), Px = (0, Kx.useMemo)((() => null === Ex ? null : (0, uT.h)(Ex)), [Ex]), Zx = function(xx, Ex, Hx) {
+         if (null === Ex) return null;
+         if (0 === Ex) return xx("seasonPass:giftingUnlocked");
+         return Hx ? xx("seasonPass:giftingPreviewLocked", {
+           superGems: Ex.toLocaleString()
+         }) : xx("seasonPass:seasonOver")
+       }(Tx, rx, cx);
+       return (0, hx.jsxs)("div", {
+         className: "PromptGenericPopup SeasonPassRewardPreview",
+         children: [(0, hx.jsx)(Dh.e, {
+           children: px.name
+         }), (0, hx.jsxs)("div", {
+ ... (49 more added lines; see GitHub link above)
```

#### 563. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L23116-L23117` → after: `L12278-L12279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R12278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L12278-L12279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L12278-L12279) · [Before (L23116-L23117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L23116-L23117)

```diff
-         }
-       }), If
+         })]
+       })
```

#### 564. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L23121-L23122` → after: `L12283-L12356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R12283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L12283-L12356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L12283-L12356) · [Before (L23121-L23122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L23121-L23122)

```diff
-       var tf;
-       return sf(null !== (tf = bf.d.get("lobbyManage")) && void 0 !== tf ? tf : null, ff)
+       let {
+         config: Ex,
+         own: Hx,
+         accruing: Kx
+       } = xx;
+       const {
+         t: rx
+       } = (0, fx.J)(), vx = (0, ZE.usePurchasesAllowed)(), Bx = (0, kh.e)(Kx && vx);
+       return (0, hx.jsxs)(WE.b, {
+         level: 3,
+         size: "medium",
+         surface: "panel",
+         as: "aside",
+         className: "SeasonGiftingCard SeasonGiftingExplainer",
+         children: [(0, hx.jsxs)("div", {
+           children: [(0, hx.jsxs)("div", {
+ ... (58 more added lines; see GitHub link above)
```

#### 565. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L23124-L23152` → after: `L12358-L12491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R12358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L12358-L12491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L12358-L12491) · [Before (L23124-L23152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L23124-L23152)

```diff
-   },
-   40510: (ff, tf, If) => {
-     If.d(tf, {
-       e: () => rf,
-       h: () => Tf,
-       l: () => kf,
-       n: () => Jf
-     });
-     var bf = If(1293),
-       ef = If.n(bf),
-       Lf = If(1379),
-       nf = If(2455),
-       Ef = If(1686),
-       af = If(3914),
-       df = If(2373),
-       sf = If(40501),
- ... (13 more removed lines; see GitHub link above)
+ 
+     function aP(xx) {
+       let {
+         prize: Ex,
+         accruing: Hx
+       } = xx;
+       const {
+         t: Kx
+       } = (0, fx.J)(), rx = ZP(Ex.pack, Kx);
+       return (0, hx.jsxs)("button", {
+         type: "button",
+         className: Bx()("SeasonGiftingExplainerPrize", {
+           SeasonGiftingExplainerPrizeUltra: null === Ex.pack
+         }),
+         onClick: () => {
+           dP(Ex, Hx)
+ ... (118 more added lines; see GitHub link above)
```

#### 566. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L23156-L23157` → after: `L12498-L12571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R12498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L12498-L12571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L12498-L12571) · [Before (L23156-L23157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L23156-L23157)

```diff
-       return tf = wf(ff), If = Xf, (Math.max(tf, If) + .05) / (Math.min(tf, If) + .05) >= uf;
-       var tf, If
+       let {
+         topPlace: Ex,
+         config: Hx,
+         accruing: Kx
+       } = xx;
+       const {
+         t: rx
+       } = (0, fx.J)(), vx = (0, dx.c)().userContext.getOwnedCosmeticPacks();
+       if (null === Ex) return null;
+       const cx = [];
+       1 === Ex && cx.push({
+         key: "ultra",
+         name: rx("seasonPass:giftingUltraCharacter"),
+         previewUrl: null,
+         icon: "crown",
+         prize: {
+ ... (58 more added lines; see GitHub link above)
```

#### 567. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L23161-L23165` → after: `L12575-L12591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R12575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L12575-L12591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L12575-L12591) · [Before (L23161-L23165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L23161-L23165)

```diff
-       const [tf, If, bf] = ff.map((ff => {
-         const tf = ff / 255;
-         return tf <= .03928 ? tf / 12.92 : ((tf + .055) / 1.055) ** 2.4
-       }));
-       return .2126 * tf + .7152 * If + .0722 * bf
+       let {
+         superGems: Ex,
+         lastTier: Hx
+       } = xx;
+       const {
+         t: Kx
+       } = (0, fx.J)();
+       return null === Ex ? (0, hx.jsx)(ep.d, {
+         className: "SeasonGiftingRowGemsHidden",
+         icon: "circle-question",
+         hoverInfo: Kx("seasonPass:giftingTotalsHidden", {
+           tier: Hx
+         })
+       }) : (0, hx.jsx)(Dp.c, {
+         className: "SeasonGiftingRowGems SmallTextBold",
+         amount: Ex
+ ... (1 more added lines; see GitHub link above)
```

#### 568. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L23170` → after: `L12595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R12595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L12595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L12595) · [Before (L23170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L23170)

```diff
-       var tf;
+       var Ex, Hx;
```

#### 569. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L23172-L23173` → after: `L12597-L12599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R12597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L12597-L12599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L12597-L12599) · [Before (L23172-L23173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L23172-L23173)

```diff
-         Vs: If,
-         group: bf
+         config: rx,
+         own: vx,
+         accruing: cx
```

#### 570. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L23175-L23183` → after: `L12601-L12695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R12601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L12601-L12695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L12601-L12695) · [Before (L23175-L23183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L23175-L23183)

```diff
-       const ef = null === (tf = If.teamLabels) || void 0 === tf ? void 0 : tf[bf.team];
-       return (0, Uf.jsxs)("span", {
-         className: "PostMatchTeamName SmallTextBold",
-         style: {
-           "--teamColour": null === bf.colour ? void 0 : of(bf.colour)
-         },
-         children: [void 0 !== ef && (0, Uf.jsx)(df.d, {
-           text: ef
-         }), void 0 === ef && bf.team]
+       const {
+         t: Tx
+       } = (0, fx.J)(), px = null !== (Ex = null === vx || void 0 === vx ? void 0 : vx.superGems) && void 0 !== Ex ? Ex : 0, Px = null !== (Hx = null === vx || void 0 === vx ? void 0 : vx.unlocked) && void 0 !== Hx ? Hx : [], Zx = rx.tiers[rx.tiers.length - 1], jx = null !== vx && … [truncated]
+       return (0, hx.jsxs)(WE.b, {
+         level: 3,
+         size: "medium",
+         surface: "panel",
+         as: "section",
+         className: "SeasonGiftingCard SeasonGiftingRoad",
+         children: [(0, hx.jsxs)("div", {
+           className: "SeasonGiftingRoadHeader",
+           children: [(0, hx.jsx)("h2", {
+             className: "SeasonGiftingCardTitle",
+             children: Tx("seasonPass:giftingYourGifts")
+           }), jx && cx && (0, hx.jsx)("span", {
+             className: "SeasonGiftingRoadStatus",
+ ... (79 more added lines; see GitHub link above)
```

#### 571. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L23189` → after: `L12701-L12702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R12701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L12701-L12702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L12701-L12702) · [Before (L23189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L23189)

```diff
-         row: tf
+         message: Ex,
+         onRetry: Hx
```

#### 572. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L23193-L23197` → after: `L12706-L12717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R12706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L12706-L12717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L12706-L12717) · [Before (L23193-L23197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L23193-L23197)

```diff
-       } = (0, Lf.B)();
-       return tf.isMvp || tf.isSvp ? (0, Uf.jsx)("span", {
-         className: ef()("PostMatchTag", tf.isMvp ? "Tag-mvp" : "Tag-svp"),
-         children: If(tf.isMvp ? "postMatch:mvp" : "postMatch:svp")
-       }) : null
+       } = (0, fx.J)();
+       return (0, hx.jsxs)("div", {
+         className: "SeasonPassScreenNotice",
+         children: [(0, hx.jsx)("p", {
+           className: "SeasonPassScreenMessage",
+           children: Ex
+         }), (0, hx.jsx)(Tx.f, {
+           className: "SeasonPassScreenRetry",
+           onClick: Hx,
+           children: Kx("seasonPass:retry")
+         })]
+       })
```

#### 573. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L23202` → after: `L12723-L12725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R12723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L12723-L12725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L12723-L12725) · [Before (L23202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L23202)

```diff
-         row: tf
+         seasonId: Ex,
+         config: Hx,
+         accruing: Kx
```

#### 574. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L23206-L23209` → after: `L12729-L12776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R12729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L12729-L12776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L12729-L12776) · [Before (L23206-L23209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L23206-L23209)

```diff
-       } = (0, Lf.B)();
-       return !0 !== tf.left ? null : (0, Uf.jsx)("span", {
-         className: "PostMatchTag Tag-left",
-         children: If("postMatch:left")
+       } = (0, fx.J)(), {
+         state: vx,
+         retry: Bx
+       } = (0, XP.d)(Ex, !0), ox = (0, dx.c)().userContext.getOwnedCosmeticPacks(), cx = "loaded" === vx.status ? {
+         superGems: vx.leaderboard.own.superGems,
+         unlocked: (0, hP.g)(Hx.tiers, vx.leaderboard.own.superGems, ox),
+         topPacksOwned: Hx.topPacks.map((xx => {
+           let {
+             pack: Ex
+           } = xx;
+           return ox.includes(Ex)
+         }))
+       } : null;
+       return (0, hx.jsxs)("div", {
+         className: "SeasonGifting",
+         children: [(0, hx.jsxs)("div", {
+ ... (32 more added lines; see GitHub link above)
```

#### 575. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L23216` → after: `L12782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R12782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L12782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L12782) · [Before (L23216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L23216)

```diff
-         view: tf
+         show: Ex
```

#### 576. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L23218-L23241` → after: `L12784-L12788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R12784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L12784-L12788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L12784-L12788) · [Before (L23218-L23241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L23218-L23241)

```diff
-       const If = tf.groups.flatMap((ff => {
-         if (tf.Vs.teams || ff.rows.length <= Of) return [{
-           key: ff.team,
-           group: ff
-         }];
-         const If = Math.ceil(ff.rows.length / 2);
-         return [{
-           key: `${ff.team}-1`,
-           group: {
-             ...ff,
-             rows: ff.rows.slice(0, If)
-           }
-         }, {
-           key: `${ff.team}-2`,
-           group: {
-             ...ff,
- ... (8 more removed lines; see GitHub link above)
+       const {
+         keys: Hx,
+         shownKey: Kx
+       } = BP(Ex);
+       return (0, hx.jsx)(hx.Fragment, {
```

#### 577. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L23243-L23245` → after: `L12790-L12791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R12790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L12790-L12791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L12790-L12791) · [Before (L23243-L23245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L23243-L23245)

```diff
-           view: tf,
-           group: ff.group
-         }, ff.key)))
+           show: xx === Kx
+         }, xx)))
```

#### 578. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L23252-L23253` → after: `L12797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R12797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L12797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L12797) · [Before (L23252-L23253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L23252-L23253)

```diff
-         view: If,
-         group: bf
+         show: Ex
```

#### 579. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L23257-L23284` → after: `L12801-L12844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R12801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L12801-L12844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L12801-L12844) · [Before (L23257-L23284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L23257-L23284)

```diff
-       } = (0, Lf.B)(), zf = (0, nf.i)("players"), {
-         columns: uf
-       } = If.Vs, Xf = !If.Vs.teams;
-       return (0, Uf.jsxs)("table", {
-         className: ef()("PostMatchTable", {
-           Won: bf.won
-         }),
-         style: {
-           "--teamColour": null !== (tf = bf.colour) && void 0 !== tf ? tf : void 0
-         },
-         children: [(0, Uf.jsx)("thead", {
-           children: (0, Uf.jsxs)("tr", {
-             children: [(0, Uf.jsxs)("th", {
-               className: "PostMatchTableName",
-               children: [Xf && df("postMatch:player"), !Xf && (0, Uf.jsxs)("span", {
-                 className: "PostMatchTableTeam",
- ... (12 more removed lines; see GitHub link above)
+       } = (0, fx.J)(), rx = (0, aB.e)();
+       (0, Kx.useEffect)((() => Ex ? zh : void 0), [Ex]);
+       const [vx, Bx] = (0, Zh.h)((xx => {
+         (0, zE.reportAnalyticsClick)({
+           id: "season_pass.open",
+           value: xx
+         })
+       })), {
+         userContext: ox
+       } = (0, dx.c)(), cx = "loaded" === rx.status ? rx.view : "noSeason" === rx.status ? null : function(xx) {
+         var Ex;
+         let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
+         const Kx = (0, FT.x)(Hx),
+           rx = (0, Yh.l)(Kx);
+         if (null === rx) return null;
+         if ((null === (Ex = Sh) || void 0 === Ex ? void 0 : Ex.config) !== rx || Sh.state.hasHyperRank !== xx || dh !== (0, FT.e)()) {
+ ... (28 more added lines; see GitHub link above)
```

#### 580. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L23286-L23323` → after: `L12846-L12852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R12846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L12846-L12852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L12846-L12852) · [Before (L23286-L23323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L23286-L23323)

```diff
-         }), (0, Uf.jsx)("tbody", {
-           children: bf.rows.map((ff => {
-             const tf = (0, sf.r)(ff, zf.byId);
-             return (0, Uf.jsxs)("tr", {
-               className: ef()({
-                 IsLocal: ff.isLocal,
-                 Won: ff.won,
-                 Left: !0 === ff.left
-               }),
-               children: [(0, Uf.jsx)("td", {
-                 className: "PostMatchTableName",
-                 children: (0, Uf.jsxs)("div", {
-                   className: "PostMatchTablePlayer",
-                   children: [Xf && (0, Uf.jsx)("span", {
-                     className: "PostMatchTablePlace",
-                     children: !0 === ff.left ? null : (0, sf.o)(ff)
- ... (22 more removed lines; see GitHub link above)
+         }), null !== cx && (0, hx.jsx)(yP, {
+           show: Ex,
+           view: cx,
+           claimingKeys: "loaded" === rx.status ? rx.claimingKeys : lP,
+           loadFailed: "error" === rx.status,
+           tab: vx,
+           onTabChange: Bx
```

#### 581. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L23337-L23350` → after: `L12857-L12865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R12857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L12857-L12865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L12857-L12865) · [Before (L23337-L23350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L23337-L23350)

```diff
-     function Ef(ff) {
-       let {
-         column: tf
-       } = ff;
-       const If = tf.icon;
-       return void 0 === If ? null : "item" in If ? (0, nf.jsx)("span", {
-         className: "PostMatchStatIcon PostMatchItemIcon",
-         children: (0, nf.jsx)(ef.c, {
-           itemName: If.item,
-           amount: 0
-         })
-       }) : (0, nf.jsx)(bf.b, {
-         className: "PostMatchStatIcon",
-         name: If.icon
+     function IP() {
+       const {
+         t: xx
+       } = (0, fx.J)();
+       return (0, hx.jsx)(FP, {
+         message: xx("seasonPass:errorLoad"),
+         onRetry: () => {
+           aB.c.retry()
+         }
```

#### 582. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L23356-L23359` → after: `L12872-L12914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R12872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L12872-L12914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L12872-L12914) · [Before (L23356-L23359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L23356-L23359)

```diff
-         column: tf
-       } = ff;
-       return (0, nf.jsxs)("span", {
-         className: "PostMatchStatLabel",
+         show: Ex,
+         view: Hx,
+         claimingKeys: rx,
+         loadFailed: vx,
+         tab: ox,
+         onTabChange: fx
+       } = xx;
+       const cx = Hx.config.gifting,
+         Tx = null !== cx && "gifting" === ox,
+         px = Hx.config.tiers.filter((xx => "needsHyper" === Hx.tileState({
+           tier: xx.tier,
+           track: "hyper"
+         }))).length,
+         Px = rx.size > 0,
+         Zx = (0, Lh.w)(),
+         jx = (0, Kx.useRef)({
+ ... (27 more added lines; see GitHub link above)
```

#### 583. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L23361-L23365` → after: `L12916-L13000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R12916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L12916-L13000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L12916-L13000) · [Before (L23361-L23365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L23361-L23365)

```diff
-           column: tf
-         }), (0, nf.jsx)("span", {
-           className: "PostMatchStatName",
-           children: (0, nf.jsx)(Lf.d, {
-             text: tf.label
+           view: Hx,
+           claiming: Px,
+           tabs: null !== cx ? {
+             value: ox,
+             onChange: fx
+           } : null
+         }), Tx && (0, hx.jsx)(qP, {
+           seasonId: Hx.state.seasonId,
+           config: cx,
+           accruing: (0, jh.u)(Hx)
+         }, Hx.state.seasonId), !Tx && vx && (0, hx.jsx)(IP, {}), Sx.map((xx => {
+           const vx = !Ex || xx !== dx;
+           return (0, hx.jsxs)(Kx.Fragment, {
+             children: [(0, hx.jsx)(oP, {
+               view: Hx,
+               claimingKeys: rx,
+ ... (69 more added lines; see GitHub link above)
```

#### 584. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L23367-L23386` → after: `L13002-L13058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R13002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L13002-L13058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L13002-L13058) · [Before (L23367-L23386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L23367-L23386)

```diff
-         })]
-       })
-     }
-   },
-   40501: (ff, tf, If) => {
-     If.d(tf, {
-       d: () => Df,
-       g: () => Ef,
-       k: () => df,
-       o: () => sf,
-       r: () => zf,
-       v: () => nf
-     });
-     var bf = If(452),
-       ef = If(6439);
-     const Lf = 4;
- ... (4 more removed lines; see GitHub link above)
+         }), [Hx]);
+         const Qx = {
+             ..."inGame" === Ex ? {} : (0, Tx.hb)({
+               focusOnClick: !1
+             }),
+             ...bB.g
+           },
+           nx = xx => {
+             const Ex = (0, QB.f)((Ex => {
+               (0, Tx.fb)(Ex.currentTarget), Dx.d.set({
+                 openEverythingMenuName: xx
+               })
+             }), "pointerup");
+             return {
+               ...Qx,
+               onPointerDown: xx => {
+ ... (41 more added lines; see GitHub link above)
```

#### 585. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L23388-L23416` → after: `L13060-L13086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R13060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L13060-L13086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L13060-L13086) · [Before (L23388-L23416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L23388-L23416)

```diff
-     function Ef(ff, tf) {
-       var If;
-       const ef = new Set(ff.winnerIndices),
-         Lf = new Set(ff.svpIndices),
-         nf = ff.players.map(((If, nf) => {
-           var Ef;
-           return {
-             ...If,
-             index: nf,
-             isLocal: null !== tf && If.id === tf,
-             won: ef.has(nf),
-             isMvp: ff.mvpIndex === nf,
-             isSvp: Lf.has(nf),
-             colour: ff.teams && null !== If.team && null !== (Ef = (0, bf.qb)(If.team)) && void 0 !== Ef ? Ef : null
-           }
-         })),
- ... (13 more removed lines; see GitHub link above)
+         function yx() {
+           lx() || Vx()
+         }(0, Kx.useEffect)((() => (0, Fc.c)(lx)), [lx]);
+         const Ux = (0, Kx.useMemo)((() => "inGame" === Ex ? {
+             text: xx("settingsMenu:exitGame"),
+             onClick: () => {
+               (0, Up.c)()
+             }
+           } : (0, gx.isDiscordClient)() ? {
+             text: xx("settingsMenu:exitGame"),
+             onClick: () => {
+               KH.bloxdSdkManager.discordActivity().then((xx => {
+                 xx.exit("User exited the game")
+               }))
+             }
+           } : null), [Ex, xx]),
+ ... (11 more added lines; see GitHub link above)
```

#### 586. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L23418-L23479` → after: `L13088-L13276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R13088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L13088-L13276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L13088-L13276) · [Before (L23418-L23479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L23418-L23479)

```diff
-           return [...tf.values()]
-         }(nf) : [{
-           team: "",
-           colour: null,
-           won: !1,
-           rows: nf
-         }];
-       return {
-         Vs: ff,
-         result: af(ff, Ef),
-         rows: nf,
-         local: Ef,
-         groups: df,
-         winners: nf.filter((ff => ff.won && !0 !== ff.left)),
-         winningGroup: ff.teams ? df.find((ff => ff.won)) : void 0,
-         advanced: uf(ff, nf)
- ... (46 more removed lines; see GitHub link above)
+         }), [Jx]);
+         const mx = (0, Kx.useRef)(null),
+           Lx = kx && !(0, Fc.p)(Hx) && "inGame" === Ex;
+         (0, kP.e)(mx, Lx, ".EverythingMenuBackButton", "leave"), (0, kP.e)(mx, Lx, ".EverythingMenuBody", "menu");
+         const Ox = (0, hx.jsx)("div", {
+           className: Bx()("EverythingMenuCloseButtonClickZone", {
+             EverythingMenuCloseButtonInSlot: null !== ax
+           }),
+           onClick: yx,
+           children: (0, hx.jsx)(Tx.k, {
+             className: "EverythingMenuCloseButton"
+           })
+         });
+         return (0, hx.jsx)(nB.b, {
+           showing: Fx,
+           globallyUniqueKey: "EverythingMenu",
+ ... (173 more added lines; see GitHub link above)
```

#### 587. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L23481` → after: `L13278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R13278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L13278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L13278) · [Before (L23481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L23481)

```diff
-   37066: (ff, tf, If) => {
+   37581: (xx, Ex, Hx) => {
```

#### 588. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L23484` → after: `L13281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R13281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L13281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L13281) · [Before (L23484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L23484)

```diff
-       e: () => zf
+       g: () => Sx
```

#### 589. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L23486-L23492` → after: `L13283-L13295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R13283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L13283-L13295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L13283-L13295) · [Before (L23486-L23492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L23486-L23492)

```diff
-     var bf = If(77),
-       ef = If(1641),
-       Lf = If(1379),
-       nf = If(1776),
-       Ef = If(5823),
-       af = If(7090),
-       df = If(1474);
+     Hx(37583);
+     var Kx = Hx(76),
+       rx = Hx(1311),
+       vx = Hx.n(rx),
+       Bx = Hx(1391),
+       ox = Hx(1475),
+       fx = Hx(1772),
+       cx = Hx(4338),
+       Tx = Hx(1700),
+       px = Hx(3992),
+       hx = Hx(4634),
+       Px = Hx(2982),
+       Zx = Hx(1482);
```

#### 590. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L23496-L23500` → after: `L13299-L13301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R13299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L13299-L13301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L13299-L13301) · [Before (L23496-L23500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L23496-L23500)

```diff
-         loading: tf,
-         schematics: If,
-         onSchematicPicked: bf,
-         selectedSchematicIdList: ef = [],
-         disableAutoExport: af
+         endsAt: Ex,
+         className: Hx,
+         children: Kx
```

#### 591. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L23502-L23527` → after: `L13303-L13311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R13303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L13303-L13311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L13303-L13311) · [Before (L23502-L23527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L23502-L23527)

```diff
-       const {
-         t: sf
-       } = (0, Lf.B)();
-       return (0, df.jsxs)("div", {
-         className: "SchematicList",
-         children: [tf && (0, df.jsx)(nf.d, {}), !tf && 0 === If.length && (0, df.jsx)("div", {
-           className: "NoSchematicsText",
-           children: sf("worldBuilder:noSavedSchematic")
-         }), !tf && If.map((ff => (0, df.jsx)(Ef.e, {
-           source: {
-             type: "schematic",
-             schematic: ff
-           },
-           gameWidth: "25%",
-           useLongRatio: !0,
-           onClick: () => {
- ... (10 more removed lines; see GitHub link above)
+       return (0, Zx.jsxs)(ox.b, {
+         level: 2,
+         as: "span",
+         className: vx()("NewPlayerDealClock", Hx),
+         children: [(0, Zx.jsx)(Tx.c, {
+           name: "hourglass"
+         }), (0, Zx.jsx)(cx.g, {
+           toTime: Ex
+         }), Kx]
```

#### 592. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L23533-L23535` → after: `L13317-L13322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R13317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L13317-L13322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L13317-L13322) · [Before (L23533-L23535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L23533-L23535)

```diff
-         ownedSchematics: tf,
-         currentWorldSchematicId: If,
-         onClose: ef
+         offered: Ex,
+         needsLogin: Hx,
+         busy: Kx,
+         highlight: rx,
+         lit: cx,
+         onBuy: Tx
```

#### 593. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L23539-L23558` → after: `L13326-L13359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R13326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L13326-L13359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L13326-L13359) · [Before (L23539-L23558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L23539-L23558)

```diff
-       } = (0, Lf.B)(), [Ef, Df] = (0, bf.useState)(null);
-       return (0, df.jsxs)("div", {
-         className: "SchematicListWindow",
-         children: [null === Ef && (0, df.jsxs)(df.Fragment, {
-           children: [(0, df.jsx)("h1", {
-             className: "SchematicPopupTitle",
-             children: nf("worldBuilder:schematicList")
-           }), (0, df.jsx)("h2", {
-             className: "SchematicPopupSubtitle",
-             children: nf("worldBuilder:clickSchematicForOptions")
-           }), (0, df.jsx)("div", {
-             className: "SchematicPopupSchematicListContainer",
-             children: (0, df.jsx)(sf, {
-               loading: !1,
-               schematics: tf,
-               onSchematicPicked: ff => {
- ... (4 more removed lines; see GitHub link above)
+       } = (0, Bx.J)(), {
+         pack: Yx
+       } = Ex, Sx = (0, hx.f)(Ex.package), dx = jx("newPlayerDeal:split", {
+         usual: Yx.usualGems.toLocaleString(),
+         bonus: (Yx.gems - Yx.usualGems).toLocaleString()
+       });
+       return (0, Zx.jsxs)(ox.b, {
+         level: 2,
+         className: vx()("NewPlayerDealPack", {
+           NewPlayerDealPackHighlight: rx
+         }),
+         children: [(0, Zx.jsxs)("div", {
+           className: "NewPlayerDealPackArt",
+           children: [cx && (0, Zx.jsxs)("span", {
+             className: "NewPlayerDealPackLight",
+             "aria-hidden": !0,
+ ... (18 more added lines; see GitHub link above)
```

#### 594. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L23560-L23568` → after: `L13361-L13385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R13361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L13361-L13385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L13361-L13385) · [Before (L23560-L23568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L23560-L23568)

```diff
-         }), null !== Ef && (0, df.jsx)(af.j, {
-           schematic: Ef,
-           inSourceWorld: Ef.schematicId === If,
-           onSchematicUpdate: ff => {
-             Df(ff)
-           },
-           onClose: () => {
-             Df(null), ef()
-           }
+         }), (0, Zx.jsxs)("div", {
+           className: "NewPlayerDealPackText",
+           children: [(0, Zx.jsx)(px.c, {
+             className: "NewPlayerDealPackAmount",
+             amount: Yx.gems
+           }), cx && (0, Zx.jsx)(ox.b, {
+             level: 2,
+             as: "span",
+             className: "NewPlayerDealSplit",
+             children: dx
+           }), !cx && (0, Zx.jsx)("span", {
+             className: "NewPlayerDealSplit",
+             children: dx
+           })]
+         }), (0, Zx.jsx)(fx.m, {
+           className: "NewPlayerDealBuy",
+ ... (9 more added lines; see GitHub link above)
```

#### 595. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L23575-L23577` → after: `L13392-L13398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R13392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L13392-L13398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L13392-L13398) · [Before (L23575-L23577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L23575-L23577)

```diff
-         ownedSchematics: tf,
-         currentWorldSchematicId: If,
-         onClose: bf
+         view: Ex,
+         needsLogin: Hx,
+         busy: rx,
+         highlight: fx,
+         lit: cx = !1,
+         limitBelow: Tx = !0,
+         onBuy: px
```

#### 596. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L23618-L23897` → after: `L13402-L13426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R13402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L13402-L13426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L13402-L13426) · [Before (L23618-L23897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L23618-L23897)

```diff
-       } = (0, zf.B)(), [tf, If] = (0, Lf.useState)(!1), [Xf, Tf] = (0, Lf.useState)(null), [kf, Kf] = (0, Lf.useState)(1), [lf, Bf] = (0, Lf.useState)(!1), [Qf, Yf] = (0, Lf.useState)(!1), Af = (0, Lf.useRef)(0), Sf = (0, Lf.useRef)(!1), Vf = (0, Lf.useRef)(!1), jf = (0, Lf.useRe … [truncated]
- 
-       function Pf() {
-         const ff = null !== Xf && void 0 !== Xf ? Xf : "Rested Speed";
-         df.gameBridge.send("wakeUp", Qf ? ff : null), Rf.current = null, If(!1), Tf(null), Kf(1), Bf(!1), Yf(!1)
-       }
- 
-       function yf() {
-         return !lf && (Pf(), !0)
-       }
-       return (0, ef.e)("PlayerPhysicsTypeUpdate", (ff => {
-         ff !== Rf.current && (Rf.current = ff, ff === nf.p.SLEEPING ? (Vf.current || (Af.current = df.gameBridge.lookup("cameraZoom", null), Vf.current = !0), Sf.current = !0, df.gameBridge.send("setCameraZoom", 3), If(!0), Kf(function() {
-           for (const ff of df.gameBridge.lookup("blocksStandingOn", null)) {
-             if (uf.b.leafBeds.includes(ff)) return console.log(`Found leaf bed: ${ff}`), 1;
-             if (uf.b.woolBeds.includes(ff)) return console.log(`Found woold bed: ${ff}`), 2;
-             if (uf.b.strongBeds.includes(ff)) return console.log(`Found strong bed ${ff}`), 3
- ... (264 more removed lines; see GitHub link above)
+       } = (0, Bx.J)();
+       return (0, Zx.jsxs)("div", {
+         className: vx()("NewPlayerDealPacks", Ex.packs.length > 1 ? "NewPlayerDealPacksTwo" : "NewPlayerDealPacksOne"),
+         children: [Ex.packs.map(((xx, Ex) => (0, Zx.jsxs)(Kx.Fragment, {
+           children: [Ex > 0 && (0, Zx.jsx)("div", {
+             className: "NewPlayerDealDivider",
+             "aria-hidden": !0,
+             children: (0, Zx.jsx)("i", {})
+           }), (0, Zx.jsx)(Yx, {
+             offered: xx,
+             needsLogin: Hx,
+             busy: rx,
+             highlight: fx === xx.pack.packageId,
+             lit: cx,
+             onBuy: () => {
+               px(xx)
+ ... (9 more added lines; see GitHub link above)
```

#### 597. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L23907` → after: `L13432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R13432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L13432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L13432) · [Before (L23907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L23907)

```diff
-   40724: (ff, tf, If) => {
+   37590: (xx, Ex, Hx) => {
```

#### 598. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L23911-L23912` → after: `L13435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R13435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L13435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L13435) · [Before (L23911-L23912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L23911-L23912)

```diff
-       f: () => kf,
-       h: () => Xf
+       g: () => Ax
```

#### 599. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L23914-L23945` → after: `L13437-L13455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R13437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L13437-L13455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L13437-L13455) · [Before (L23914-L23945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L23914-L23945)

```diff
-     var bf = If(1293),
-       ef = If.n(bf),
-       Lf = If(77),
-       nf = If(88),
-       Ef = If(1659),
-       af = If(1768),
-       df = If(1651),
-       sf = If(1460),
-       Df = If(1379),
-       zf = If(40728),
-       uf = If(1474);
- 
-     function Xf(ff) {
-       const [tf, If] = (0, Lf.useState)((() => (0, zf.m)(ff)));
-       return (0, Lf.useEffect)((() => (If((0, zf.m)(ff)), (0, zf.G)((() => {
-         If((0, zf.m)(ff))
- ... (16 more removed lines; see GitHub link above)
+     Hx(37583);
+     var Kx = Hx(4414),
+       rx = Hx(1811),
+       vx = Hx(4404),
+       Bx = Hx(4459),
+       ox = Hx(4486),
+       fx = Hx(4428),
+       cx = Hx(1391),
+       Tx = Hx(1662),
+       px = Hx(1326),
+       hx = Hx(1772),
+       Px = Hx(1700),
+       Zx = Hx(3992),
+       jx = Hx(4353),
+       Yx = Hx(4311),
+       Sx = Hx(4316),
+ ... (3 more added lines; see GitHub link above)
```

#### 600. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L23948-L23950` → after: `L13458-L13461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R13458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L13458-L13461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L13458-L13461) · [Before (L23948-L23950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L23948-L23950)

```diff
-       const If = (0, zf.o)(ff),
-         bf = If.indexOf(tf);
-       return !If.slice(bf + 1).some((tf => (0, zf.w)(ff, tf)))
+       null !== xx && (0, Yx.q)(xx) || ((0, rx.reportAnalyticsClick)({
+         id: "store.purchase_done",
+         value: `self:${Ex.pack.packageId}`
+       }), null !== xx && (0, Yx.x)(xx), Rx(Ex.pack.gems))
```

#### 601. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L23953-L23968` → after: `L13464-L13472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R13464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L13464-L13472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L13464-L13472) · [Before (L23953-L23968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L23953-L23968)

```diff
-     function Uf(ff, tf, If, bf) {
-       let {
-         tutorial: ef,
-         step: Lf,
-         waitForClick: nf = !1,
-         onPrevious: Ef
-       } = ff;
-       const af = tf && (0, zf.v)(ef, Lf),
-         df = tf && !wf(ef, Lf),
-         Df = nf ? bf : If;
-       let uf = null;
-       af ? uf = () => {
-         null === Ef || void 0 === Ef || Ef(), (0, zf.r)(ef, Lf)
-       } : df && (uf = () => {
-         (0, zf.i)(ef)
-       }), (0, sf.r)("popup", null !== Df && void 0 !== Df ? Df : If, uf, tf && null !== Df, null, af ? void 0 : "controller:menusSkipTutorial")
+     function Rx(xx) {
+       Tx.NotificationProvider.showCustomPopup({
+         body: Ex => (0, Gx.jsx)(tx, {
+           gems: xx,
+           close: Ex
+         }),
+         middleScreenPopupClassName: "NewPlayerDealAddedPopup",
+         disableExitButton: !0
+       })
```

#### 602. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L23973-L23977` → after: `L13477-L13478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R13477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L13477-L13478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L13477-L13478) · [Before (L23973-L23977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L23973-L23977)

```diff
-         tutorial: tf,
-         step: If,
-         text: bf,
-         waitForClick: ef = !1,
-         onPrevious: Lf
+         gems: Ex,
+         close: Hx
```

#### 603. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L23981-L24006` → after: `L13482-L13492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R13482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L13482-L13492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L13482-L13492) · [Before (L23981-L24006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L23981-L24006)

```diff
-       } = (0, Df.B)(), Ef = wf(tf, If);
-       return (0, uf.jsxs)(uf.Fragment, {
-         children: [(0, uf.jsx)("div", {
-           className: "TutorialStepText",
-           children: bf
-         }), (0, uf.jsxs)("div", {
-           className: "TutorialStepButtons",
-           children: [(0, zf.v)(tf, If) && (0, uf.jsx)(af.k, {
-             className: "TutorialStepButton",
-             onClick: () => {
-               null === Lf || void 0 === Lf || Lf(), (0, zf.r)(tf, If)
-             },
-             children: nf("tutorial:back")
-           }), !ef && (0, uf.jsx)(af.i, {
-             className: "TutorialStepButton",
-             onClick: () => {
- ... (10 more removed lines; see GitHub link above)
+       } = (0, cx.J)();
+       return (0, Gx.jsxs)("div", {
+         className: "NewPlayerDealAdded",
+         children: [(0, Gx.jsxs)("div", {
+           className: "NewPlayerDealAddedHead",
+           children: [(0, Gx.jsx)(Px.c, {
+             name: "circle-check"
+           }), (0, Gx.jsx)(Zx.c, {
+             amount: Ex
+           }), (0, Gx.jsx)("span", {
+             children: Kx("newPlayerDeal:added")
```

#### 604. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L24011` → after: `L13501-L13567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R13501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L13501-L13567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L13501-L13567) · [Before (L24011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L24011)

```diff
-     const rf = 6;
+ 
+     function Ax(xx) {
+       let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
+       const {
+         userContext: Hx
+       } = (0, px.c)(), rx = (xx, Hx) => {
+         Ex(), (0, vx.b)(xx, Hx, {
+           newPlayerDeal: !0
+         })
+       }, {
+         purchaseUnderWay: ox,
+         notice: cx,
+         buy: Tx
+       } = (0, Bx.c)(rx), hx = (0, fx.usePageBillingEligible)(Hx), Px = (0, Sx.n)(), Zx = null === Px ? !hx : Px.guest && !Hx.isLoggedIn();
+       return {
+         purchaseUnderWay: ox,
+ ... (51 more added lines; see GitHub link above)
```

#### 605. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L24015-L24016` → after: `L13571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R13571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L13571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L13571) · [Before (L24015-L24016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L24015-L24016)

```diff
-         rect: tf,
-         margin: If
+         game: Ex
```

#### 606. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L24018-L24054` → after: `L13573-L13593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R13573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L13573-L13593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L13573-L13593) · [Before (L24018-L24054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L24018-L24054)

```diff
-       const bf = Math.max(0, tf.top - If),
-         ef = tf.bottom + If,
-         Lf = Math.max(0, tf.left - If),
-         nf = tf.right + If;
-       return (0, uf.jsxs)(uf.Fragment, {
-         children: [(0, uf.jsx)("div", {
-           className: "TutorialSpotlightBackdrop",
-           style: {
-             top: 0,
-             left: 0,
-             right: 0,
-             height: bf
-           }
-         }), (0, uf.jsx)("div", {
-           className: "TutorialSpotlightBackdrop",
-           style: {
- ... (21 more removed lines; see GitHub link above)
+       const Hx = (0, fx.is99NightsCrazyGamesBundle)() ? "large" : "small",
+         Kx = (0, cx.g)(Ex, Hx),
+         hx = (0, ox.g)(Kx),
+         Px = void 0 !== hx.blurhash;
+       return (0, px.jsxs)("div", {
+         className: "SchematicImageContainer",
+         children: [hx.isLoading && !Px && (0, px.jsx)(Bx.d, {
+           loaderType: "Secondary"
+         }), !hx.failed && (null !== hx.src || Px) && (0, px.jsx)("div", {
+           className: rx()("SchematicImage", Tx.f, {
+             SchematicImageFadeIn: hx.fadeIn && !Px
+           }),
+           style: (0, Tx.d)(hx),
+           children: (0, px.jsx)(Tx.b, {
+             image: hx
+           })
+ ... (5 more added lines; see GitHub link above)
```

#### 607. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L24061-L24067` → after: `L13618-L13622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R13618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L13618-L13622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L13618-L13622) · [Before (L24061-L24067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L24061-L24067)

```diff
-         target: tf,
-         placement: If,
-         boxRef: bf,
-         className: af,
-         spotlight: sf = !0,
-         spotlightMargin: Df = rf,
-         children: zf
+         folderName: Ex,
+         onTexturePackUpdated: rx,
+         disabled: Yx = !1,
+         maxFileSizeMb: Sx,
+         packOwner: dx
```

#### 608. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L24070-L24097` → after: `L13625-L13637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R13625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L13625-L13637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L13625-L13637) · [Before (L24070-L24097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L24070-L24097)

```diff
-         getArrowProps: Xf,
-         getTooltipProps: of,
-         setTooltipRef: Cf,
-         setTriggerRef: wf,
-         update: Uf
-       } = (0, Ef.d)({
-         placement: If,
-         trigger: null,
-         visible: !0,
-         interactive: !0,
-         closeOnOutsideClick: !1,
-         offset: [0, Df]
-       });
-       (0, Lf.useLayoutEffect)((() => {
-         wf(tf)
-       }), [tf, wf]);
- ... (12 more removed lines; see GitHub link above)
+         t: Gx
+       } = (0, fx.J)(), [ux, ax] = (0, Kx.useState)(!1), [Rx, tx] = (0, Kx.useState)(null), [Ax, bx] = (0, Kx.useState)(null), Qx = (0, Kx.useRef)(null);
+       async function nx(xx) {
+         ax(!0);
+         try {
+           const Ex = await (0, cx.o)(xx);
+           if ("customGame" === dx && (0, Tx.i)(Ex)) return void tx(Gx(Tx.e));
+           if (void 0 !== Sx) {
+             const xx = JSON.stringify(Ex).length / 1048576;
+             if (xx > Sx) return void tx(Gx("customTexturePack:packTooBig", {
+               size: xx.toFixed(1),
+               max: Sx
+             }))
```

#### 609. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L24099-L24109` → after: `L13639-L13662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R13639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L13639-L13662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L13639-L13662) · [Before (L24099-L24109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L24099-L24109)

```diff
-         }), [ff, tf]), If
-       }(tf, sf);
-       (0, Lf.useEffect)((() => {
-         null === Uf || void 0 === Uf || Uf()
-       }), [Jf, Uf]), (0, Lf.useEffect)((() => {
-         if (sf || !tf || !Uf) return;
-         const ff = new ResizeObserver((() => {
-           Uf()
-         }));
-         return ff.observe(tf), tf.parentElement && ff.observe(tf.parentElement), () => {
-           ff.disconnect()
+           tx(null), bx(null), rx(Ex), Qx.current = Ex,
+             function(xx, Ex) {
+               const Kx = xx.modelOverrides;
+               Kx && Promise.all([Hx.e(274), Hx.e(273)]).then((() => Hx(37702))).then((Hx => {
+                 let {
+                   packDisplayName: rx,
+                   refusedPackModels: vx,
+                   packModelSummary: Bx
+                 } = Hx;
+                 const ox = rx(xx.metaData);
+                 Ex(Bx(ox, vx(ox, Kx, !1)))
+               })).catch((xx => {
+                 console.error("Checking the texture pack's models failed:", xx)
+               }))
+             }(Ex, (xx => {
+               Qx.current === Ex && bx(xx)
+ ... (8 more added lines; see GitHub link above)
```

#### 610. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L24111-L24123` → after: `L13664-L13692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R13664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L13664-L13692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L13664-L13692) · [Before (L24111-L24123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L24111-L24123)

```diff
-       }), [tf, sf, Uf]), (0, Lf.useEffect)((() => {
-         sf && (null === tf || void 0 === tf || tf.scrollIntoView({
-           block: "nearest",
-           inline: "nearest"
-         }))
-       }), [tf, sf]);
-       const Of = (0, Lf.useCallback)((ff => {
-         Cf(ff), bf && (bf.current = ff)
-       }), [Cf, bf]);
-       return (0, nf.createPortal)((0, uf.jsxs)(uf.Fragment, {
-         children: [Jf && (0, uf.jsx)(Tf, {
-           rect: Jf,
-           margin: Df
+       }
+       const {
+         getRootProps: wx,
+         getInputProps: Dx,
+         isDragActive: Fx,
+         open: Xx
+       } = (0, Bx.d)({
+         onDrop: nx,
+         noClick: !0,
+         noKeyboard: !0,
+         useFsAccessApi: !1,
+         disabled: Yx
+       });
+       return (0, jx.jsxs)("div", {
+         className: "CustomTexturePackContainer",
+         children: [(0, jx.jsxs)("div", {
+ ... (13 more added lines; see GitHub link above)
```

#### 611. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L24125-L24127` → after: `L13694-L13698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R13694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L13694-L13698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L13694-L13698) · [Before (L24125-L24127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L24125-L24127)

```diff
-           ref: Of,
-           ...of({
-             className: ef()("tooltip-container SmallTextLight TutorialStep", af)
+           ...wx({
+             className: vx()("CustomTextureFolderUpload", {
+               ActiveDrag: Fx,
+               Disabled: Yx
+             })
```

#### 612. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L24129` → after: `L13700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R13700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L13700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L13700) · [Before (L24129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L24129)

```diff
-           children: [zf, (0, uf.jsx)("div", {
+           children: [(0, jx.jsx)("input", {
```

#### 613. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L24131` → after: `L13702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R13702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L13702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L13702) · [Before (L24131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L24131)

```diff
-               className: "tooltip-arrow"
+               webkitdirectory: "true"
```

#### 614. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L24179` → after: `L13738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R13738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L13738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L13738) · [Before (L24179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L24179)

```diff
-   40320: (ff, tf, If) => {
+   7402: (xx, Ex, Hx) => {
```

#### 615. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L24181-L24183` → after: `L13740-L13741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R13740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L13740-L13741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L13740-L13741) · [Before (L24181-L24183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L24181-L24183)

```diff
-       c: () => af,
-       d: () => Ef,
-       g: () => df
+       e: () => Tx,
+       i: () => cx
```

#### 616. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L24185-L24206` → after: `L13743-L13748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R13743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L13743-L13748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L13743-L13748) · [Before (L24185-L24206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L24185-L24206)

```diff
-     var bf = If(77);
-     const ef = new Set,
-       Lf = new Set;
- 
-     function nf() {
-       for (const ff of Lf) ff()
-     }
- 
-     function Ef(ff) {
-       let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
-         If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-       (0, bf.useEffect)((() => ff ? function() {
-         const ff = {
-           element: arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null
-         };
-         return ef.add(ff), nf(), () => {
- ... (6 more removed lines; see GitHub link above)
+     var Kx = Hx(76),
+       rx = Hx(1772),
+       vx = Hx(1391),
+       Bx = Hx(113),
+       ox = Hx(5569),
+       fx = Hx(1482);
```

#### 617. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L24209-L24225` → after: `L13751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R13751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L13751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L13751) · [Before (L24209-L24225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L24209-L24225)

```diff
-       const ff = [];
-       for (const {
-           element: If
-         }
-         of ef) {
-         var tf;
-         if (null === If) return {
-           anywhere: !0,
-           boxes: []
-         };
-         const bf = null === (tf = If.current) || void 0 === tf ? void 0 : tf.getBoundingClientRect();
-         bf && bf.width > 0 && ff.push(bf)
-       }
-       return {
-         anywhere: !1,
-         boxes: ff
- ... (1 more removed lines; see GitHub link above)
+       return !(0, Bx.isMobile)()
```

#### 618. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L24229-L24231` → after: `L13755-L13786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R13755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L13755-L13786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L13755-L13786) · [Before (L24229-L24231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L24229-L24231)

```diff
-       return Lf.add(ff), () => {
-         Lf.delete(ff)
-       }
+       let {
+         disabled: Ex,
+         openFolderPicker: Hx,
+         onFiles: Bx
+       } = xx;
+       const {
+         t: Tx
+       } = (0, vx.J)(), px = (0, Kx.useRef)(null);
+       return (0, fx.jsxs)("div", {
+         className: "PackPickButtons",
+         "data-pad-mouse-only": !0,
+         children: [(0, fx.jsx)("input", {
+           ref: px,
+           type: "file",
+           accept: ".zip,application/zip",
+           hidden: !0,
+ ... (16 more added lines; see GitHub link above)
```

#### 619. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L24234` → after: `L13789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R13789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L13789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L13789) · [Before (L24234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L24234)

```diff
-   40554: (ff, tf, If) => {
+   7387: (xx, Ex, Hx) => {
```

#### 620. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L24236` → after: `L13791-L13792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R13791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L13791-L13792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L13791-L13792) · [Before (L24236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L24236)

```diff
-       b: () => nf
+       c: () => jx,
+       g: () => Yx
```

#### 621. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L24238-L24240` → after: `L13794-L13805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R13794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L13794-L13805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L13794-L13805) · [Before (L24238-L24240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L24238-L24240)

```diff
-     var bf = If(11218),
-       ef = If(2455),
-       Lf = If(1761);
+     var Kx = Hx(5616),
+       rx = Hx(2801),
+       vx = Hx(76),
+       Bx = Hx(1311),
+       ox = Hx.n(Bx),
+       fx = Hx(1475),
+       cx = Hx(1781),
+       Tx = Hx(5607),
+       px = Hx(1662),
+       hx = Hx(7393),
+       Px = Hx(7407),
+       Zx = Hx(1482);
```

#### 622. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L24242-L24253` → after: `L13807-L13809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R13807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L13807-L13809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L13807-L13809) · [Before (L24242-L24253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L24242-L24253)

```diff
-     function nf(ff) {
-       (0, ef.c)("shotDamageToShow", ff);
-       const tf = (0, bf.h)(ff);
-       (0, Lf.e)("yourAttackHit", tf), (0, Lf.e)("localGunHitmarker", ff), (0, Lf.e)("damagedByOtherPlayer", tf)
-     }
-   },
-   40487: (ff, tf, If) => {
-     If.d(tf, {
-       e: () => nf
-     });
-     var bf = If(77);
-     const ef = new Set;
+     function jx() {
+       var xx;
+       const [, Ex] = (0, vx.useReducer)((xx => xx + 1), 0);
```

#### 623. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L24255-L24261` → after: `L13811-L13833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R13811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L13811-L13833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L13811-L13833) · [Before (L24255-L24261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L24255-L24261)

```diff
-     function Lf(ff) {
-       const tf = new Set(Array.from(ff.touches, (ff => ff.identifier)));
-       for (const If of ef) {
-         for (const ff of If.ids) tf.has(ff) || If.ids.delete(ff);
-         if (0 === If.ids.size) {
-           ef.delete(If);
-           If.pressesOnPointerDown && "touchstart" === ff.type && Array.from(ff.changedTouches).some((ff => ff.target instanceof Node && If.element.contains(ff.target))) || If.release()
+       function Hx(xx) {
+         Tx.d.setFromJson(xx, "player");
+         const Hx = Tx.d.saveTexturePack(),
+           Kx = Tx.d.toJson();
+         Hx.then((xx => {
+           xx && (0, Px.c)(Kx)
+         })), Ex()
+       }
+       async function Bx(xx) {
+         if (Tx.d.getId() !== xx.metaData.id) {
+           if (Tx.d.getId() === rx.l.CUSTOM && Tx.d.getFromFolderName()) {
+             const xx = px.NotificationProvider.showPromptPopup({
+               title: "settingsMenu:loseChangesTitle",
+               subtitle: "settingsMenu:loseChangesSubtitle",
+               confirmText: "general:continue",
+               destructive: !0,
+ ... (7 more added lines; see GitHub link above)
```

#### 624. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L24273-L24301` → after: `L13861-L13884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R13861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L13861-L13884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L13861-L13884) · [Before (L24273-L24301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L24273-L24301)

```diff
-         pressesOnPointerDown: tf = !1
-       } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-       const If = (0, bf.useRef)(ff);
-       If.current = ff;
-       const Lf = (0, bf.useRef)({
-         ids: new Set,
-         element: null,
-         pressesOnPointerDown: tf,
-         release: () => {
-           If.current()
-         }
-       });
-       (0, bf.useEffect)((() => {
-         const ff = Lf.current;
-         return () => {
-           ef.delete(ff), ff.ids.clear()
- ... (13 more removed lines; see GitHub link above)
+         id: Ex,
+         isSelected: Hx,
+         setSelected: Bx,
+         disabled: Tx = !1
+       } = xx;
+       const [px, hx] = (0, vx.useState)(!0), [Px, jx] = (0, vx.useState)(""), [Yx, Sx] = (0, vx.useState)(""), [dx, Gx] = (0, vx.useState)(""), ux = (0, vx.useRef)({});
+       return (0, vx.useEffect)((() => {
+         (0, Kx.m)(Ex).then((xx => {
+           var Ex;
+           xx && (ux.current = xx, hx(!1), jx(ux.current.metaData.name), Sx(ux.current.metaData.author), Gx(null !== (Ex = ux.current.metaData.previewImage) && void 0 !== Ex ? Ex : ""))
+         })).catch((xx => {
+           console.warn(`Failed to fetch texture pack ${Ex}`, xx)
+         }))
+       }), [Ex]), (0, Zx.jsxs)(fx.b, {
+         level: 3,
+         "data-pad-focusable": !0,
+ ... (8 more added lines; see GitHub link above)
```

#### 625. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L24303-L24305` → after: `L13886-L13901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R13886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L13886-L13901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L13886-L13901) · [Before (L24303-L24305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L24303-L24305)

```diff
-         onTouchEnd: nf,
-         onTouchCancel: nf
-       }
+         children: [(0, Zx.jsx)("div", {
+           className: "TexturePackBg",
+           style: {
+             backgroundImage: dx ? `url(${dx})` : void 0
+           }
+         }), px && (0, Zx.jsx)("div", {
+           className: "TexturePackName",
+           children: (0, Zx.jsx)(cx.d, {})
+         }), !px && Px && (0, Zx.jsx)("div", {
+           className: "TexturePackName",
+           children: Px
+         }), !px && Yx && (0, Zx.jsx)("div", {
+           className: "TexturePackAuthor",
+           children: Yx
+         })]
+       })
```

#### 626. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L24308` → after: `L13904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R13904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L13904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L13904) · [Before (L24308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L24308)

```diff
-   40519: (ff, tf, If) => {
+   7398: (xx, Ex, Hx) => {
```

#### 627. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L24310-L24312` → after: `L13906-L13908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R13906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L13906-L13908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L13906-L13908) · [Before (L24310-L24312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L24310-L24312)

```diff
-       b: () => nf,
-       e: () => ef,
-       f: () => Lf
+       c: () => ox,
+       d: () => Bx,
+       h: () => vx
```

#### 628. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L24314` → after: `L13910-L13918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R13910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L13910-L13918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L13910-L13918) · [Before (L24314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L24314)

```diff
-     var bf = If(77);
+     var Kx = Hx(5312);
+     const rx = [xx => xx.strict ? "strict" : "nonStrict", xx => xx.program];
+ 
+     function vx(xx, Ex) {
+       let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+       const Kx = {};
+       for (const rx in Hx) Kx[rx] = `\0${rx}\0`;
+       return xx(Ex, Kx).replace(/\0(\w+)\0/g, ((xx, Ex) => Hx[Ex]))
+     }
```

#### 629. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L24317` → after: `L13921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R13921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L13921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L13921) · [Before (L24317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L24317)

```diff
-       return Ef(ff, af)
+       return null === xx.file ? null : xx.line > 0 ? `${xx.file}:${xx.line}` : xx.file
```

#### 630. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L24321` → after: `L13925-L13932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R13925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L13925-L13932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L13925-L13932) · [Before (L24321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L24321)

```diff
-       return Ef(ff, df)
+       const Ex = new Map(xx.map((xx => [fx(xx).join("."), xx])));
+       if (0 === Ex.size) return [];
+       const Hx = Tx([...Ex.values()]);
+       return 0 === Hx[0].length ? [] : Hx
+     }
+ 
+     function fx(xx) {
+       return rx.map((Ex => Ex(xx)))
```

#### 631. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L24325` → after: `L13937-L13947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R13937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L13937-L13947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L13937-L13947) · [Before (L24325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L24325)

```diff
-       return `${Math.floor(ff/60)}:${String(ff%60).padStart(2,"0")}`
+       const Ex = rx.map((Ex => new Set(xx.map(Ex)))),
+         Hx = Ex.reduce(((xx, Ex) => xx * Ex.size), 1),
+         Kx = Ex.every(((xx, Ex) => 1 === xx.size || xx.size === cx[Ex]));
+       if (Hx === xx.length && Kx) return [rx.filter(((xx, Hx) => 1 === Ex[Hx].size)).map((Ex => Ex(xx[0])))];
+       let vx = null;
+       for (let Bx = 0; Bx < rx.length; Bx++) {
+         if (1 === Ex[Bx].size) continue;
+         const Hx = px(xx, rx[Bx]).flatMap(Tx);
+         (null === vx || Hx.length < vx.length) && (vx = Hx)
+       }
+       return vx
```

#### 632. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L24329-L24342` → after: `L13951-L13957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R13951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L13951-L13957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L13951-L13957) · [Before (L24329-L24342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L24329-L24342)

```diff
-       const [, If] = (0, bf.useState)(null);
-       return (0, bf.useEffect)((() => {
-         if (0 === ff) return;
-         const bf = window.setInterval((() => {
-           const bf = tf(ff);
-           If((tf => (null === tf || void 0 === tf ? void 0 : tf.endsAt) === ff && tf.value === bf ? tf : {
-             endsAt: ff,
-             value: bf
-           }))
-         }), 250);
-         return () => {
-           window.clearInterval(bf)
-         }
-       }), [ff, tf]), tf(ff)
+       const Hx = new Map;
+       for (const rx of xx) {
+         var Kx;
+         const xx = Ex(rx);
+         Hx.set(xx, [...null !== (Kx = Hx.get(xx)) && void 0 !== Kx ? Kx : [], rx])
+       }
+       return [...Hx.values()]
```

#### 633. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L24346` → after: `L13974-L13981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R13974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L13974-L13981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L13974-L13981) · [Before (L24346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L24346)

```diff
-       return (ff - performance.now()) / 1e3
+       return Array.isArray(xx) ? xx.map((xx => "object" === typeof xx && "style" in xx && xx.style ? {
+         ...xx,
+         style: {
+           ...xx.style,
+           colour: void 0,
+           color: void 0
+         }
+       } : xx)) : xx
```

#### 634. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L24350` → after: `L13985-L14017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R13985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L13985-L14017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L13985-L14017) · [Before (L24350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L24350)

```diff
-       return Math.max(0, Math.ceil(af(ff)))
+       var Ex, Hx;
+       let {
+         title: rx,
+         buttonText: hx,
+         onClick: Px,
+         analyticsClick: Zx,
+         touchPressOn: jx,
+         compact: Yx = !1
+       } = xx;
+       return (0, Tx.jsxs)(Kx.b, {
+         level: 2,
+         className: vx()("ShopHyperOffer", {
+           Compact: Yx
+         }),
+         "data-pad-focusable": !0,
+         ...(0, Bx.getAnalyticsClickAttributes)(Zx),
+ ... (17 more added lines; see GitHub link above)
```

#### 635. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L24353` → after: `L14020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R14020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L14020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L14020) · [Before (L24353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L24353)

```diff
-   37198: (ff, tf, If) => {
+   37341: (xx, Ex, Hx) => {
```

#### 636. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L24355-L24360` → after: `L14022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R14022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L14022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L14022) · [Before (L24355-L24360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L24355-L24360)

```diff
-       b: () => af,
-       f: () => zf,
-       j: () => sf,
-       n: () => Ef,
-       o: () => Df,
-       s: () => nf
+       c: () => Sx
```

#### 637. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L24362-L24364` → after: `L14024-L14061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R14024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L14024-L14061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L14024-L14061) · [Before (L24362-L24364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L24362-L24364)

```diff
-     var bf = If(2142);
-     let ef = !1;
-     const Lf = [];
+     var Kx = Hx(1311),
+       rx = Hx.n(Kx),
+       vx = Hx(6526),
+       Bx = Hx(1391),
+       ox = Hx(1700),
+       fx = Hx(1772),
+       cx = Hx(1834),
+       Tx = Hx(1662),
+       px = Hx(4181),
+       hx = Hx(1475),
+       Px = Hx(1482);
+     const Zx = {
+       youtube: {
+         icon: "youtube",
+         color: "#FF0033",
+         name: "YouTube"
+ ... (22 more added lines; see GitHub link above)
```

#### 638. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L24367-L24370` → after: `L14064-L14078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R14064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L14064-L14078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L14064-L14078) · [Before (L24367-L24370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L24367-L24370)

```diff
-       if (ff !== ef) {
-         ef = ff;
-         for (const ff of Lf) ff()
-       }
+       let {
+         platform: Ex
+       } = xx;
+       const Hx = "youtube" === Ex;
+       return (0, Px.jsxs)("span", {
+         className: rx()("PlayerProfileSocialLinkIcon", {
+           PlayerProfileSocialLinkIconYoutube: Hx
+         }),
+         children: [Hx && (0, Px.jsx)(px.e, {
+           variant: "white"
+         }), !Hx && (0, Px.jsx)(ox.c, {
+           name: Zx[Ex].icon,
+           kit: "brands"
+         })]
+       })
```

#### 639. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L24374-L24375` → after: `L14082-L14092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R14082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L14082-L14092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L14082-L14092) · [Before (L24374-L24375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L24374-L24375)

```diff
-       Lf.push(ff)
-     }
+       let {
+         platform: Ex,
+         link: Hx,
+         editable: Kx,
+         userContext: rx,
+         onLinksUpdated: px
+       } = xx;
+       const {
+         t: Yx
+       } = (0, Bx.J)(), Sx = Zx[Ex];
+       if (!Hx && !Kx) return null;
```

#### 640. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L24377-L24378` → after: `L14094-L14199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R14094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L14094-L14199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L14094-L14199) · [Before (L24377-L24378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L24377-L24378)

```diff
-     function af() {
-       return ef
+       function dx() {
+         var xx;
+         if (!rx || !px) return;
+         Tx.NotificationProvider.showInputPopup({
+           title: "homePage:profileSocialLinkEditTitle",
+           textOpts: {
+             title: {
+               platform: Sx.name
+             }
+           },
+           prefixText: vx.D[Ex],
+           placeholderText: "playBloxd",
+           initialValue: null !== (xx = null === Hx || void 0 === Hx ? void 0 : Hx.handle) && void 0 !== xx ? xx : "",
+           maxLength: 30,
+           submitText: "general:save",
+           secondaryButtonText: Hx ? "general:remove" : void 0
+ ... (90 more added lines; see GitHub link above)
```

#### 641. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L24382-L24383` → after: `L14202-L14224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R14202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L14202-L14224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L14202-L14224) · [Before (L24382-L24383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L24382-L24383)

```diff
-     function sf() {
-       for (const ff of df) ff()
+     function Sx(xx) {
+       let {
+         socialLinks: Ex,
+         editable: Hx = !1,
+         userContext: Kx,
+         onLinksUpdated: rx
+       } = xx;
+       if (!Hx && 0 === Ex.length) return null;
+       const Bx = new Map(Ex.map((xx => [xx.platform, xx]))),
+         ox = Hx ? vx.z : Ex.map((xx => xx.platform));
+       return (0, Px.jsx)("div", {
+         className: "PlayerProfileSocialLinks",
+         children: (0, Px.jsx)("div", {
+           className: "PlayerProfileSocialLinksList",
+           children: ox.map((xx => (0, Px.jsx)(Yx, {
+             platform: xx,
+ ... (7 more added lines; see GitHub link above)
```

#### 642. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L24387` → after: `L14236-L14249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R14236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L14236-L14249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L14236-L14249) · [Before (L24387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L24387)

```diff
-       df.push(ff)
+       let {
+         owned: Ex,
+         total: Hx
+       } = xx;
+       return Hx <= 1 ? null : (0, vx.jsx)("span", {
+         className: "TierPips",
+         children: Array.from({
+           length: Hx
+         }, ((xx, Hx) => (0, vx.jsx)("span", {
+           className: rx()("TierPip", {
+             Filled: Hx < Ex
+           })
+         }, Hx)))
+       })
```

#### 643. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L24391-L24392` → after: `L14260-L14268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R14260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L14260-L14268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L14260-L14268) · [Before (L24391-L24392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L24391-L24392)

```diff
-       let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : document.activeElement;
-       return ef || (0, bf.isTextEntry)(ff)
+       const [xx, Ex] = (0, Kx.useState)(!1);
+       return (0, Kx.useLayoutEffect)((() => {
+         let xx = !0;
+         return (0, rx.d)().then((() => {
+           xx && Ex(!0)
+         })), () => {
+           xx = !1
+         }
+       }), []), xx
```

#### 644. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L24395` → after: `L14271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R14271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L14271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L14271) · [Before (L24395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L24395)

```diff
-   40788: (ff, tf, If) => {
+   37602: (xx, Ex, Hx) => {
```

#### 645. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L24397-L24402` → after: `L14273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R14273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L14273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L14273) · [Before (L24397-L24402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L24397-L24402)

```diff
-       b: () => Df,
-       c: () => nf,
-       g: () => zf,
-       h: () => sf,
-       j: () => df,
-       l: () => af
+       d: () => Bx
```

#### 646. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L24404-L24423` → after: `L14275-L14277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R14275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L14275-L14277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L14275-L14277) · [Before (L24404-L24423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L24404-L24423)

```diff
-     var bf = If(77),
-       ef = If(912);
-     const Lf = {
-       frame: ff => {
-         const tf = requestAnimationFrame((() => {
-           ff()
-         }));
-         return () => {
-           cancelAnimationFrame(tf)
-         }
-       },
-       afterFrame: ff => {
-         const tf = setTimeout(ff, 0);
-         return () => {
-           clearTimeout(tf)
-         }
- ... (4 more removed lines; see GitHub link above)
+     var Kx = Hx(2437),
+       rx = Hx(1834);
+     const vx = new class {
```

#### 647. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L24425-L24438` → after: `L14279-L14290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R14279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L14279-L14290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L14279-L14290) · [Before (L24425-L24438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L24425-L24438)

```diff
-         let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ef.e,
-           tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Lf,
-           If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
-         this.idle = ff, this.page = tf, this.onHiddenMount = If, this.waiting = [], this.cancelIdle = null, this.cancelFrame = null, this.cancelAfterFrame = null, this.starvedFrames = 0, this.starvedFramesToMount = 4, this.shown = !1
-       }
-       request(ff) {
-         let tf = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         return this.shown ? (ff(), () => {}) : (tf ? this.waiting.unshift(ff) : this.waiting.push(ff), this.schedule(), () => {
-           const tf = this.waiting.indexOf(ff);
-           tf >= 0 && (this.waiting.splice(tf, 1), this.settle())
-         })
-       }
-       show() {
-         this.shown = !0, this.mountWhile((() => !0))
+         this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1
+       }
+       save(xx, Ex) {
+         xx !== this.userContext && this.sendHeld(), this.userContext = xx;
+         for (const [Kx, rx] of Ex) this.pending.set(Kx, rx);
+         if (null !== this.timer) return;
+         const Hx = this.lastSentAt + 1100 - Date.now();
+         Hx <= 0 ? this.send(xx) : (this.timer = setTimeout((() => {
+           this.sendHeld()
+         }), Hx), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
+           "hidden" === document.visibilityState && this.sendHeld()
+         }))))
```

#### 648. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L24440-L24444` → after: `L14292-L14293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R14292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L14292-L14293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L14292-L14293) · [Before (L24440-L24444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L24440-L24444)

```diff
-       finish(ff) {
-         const tf = () => {
-           this.mountWhile((() => this.page.hidden())), this.shown || 0 === this.waiting.length ? ff() : (this.mountForTask((() => !this.shown)), this.page.afterFrame(tf))
-         };
-         this.shown || 0 === this.waiting.length || this.page.hidden() ? tf() : this.page.afterFrame(tf)
+       sendHeld() {
+         null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
```

#### 649. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L24446-L24447` → after: `L14295-L14305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R14295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L14295-L14305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L14295-L14305) · [Before (L24446-L24447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L24446-L24447)

```diff
-       hurry() {
-         1 !== this.starvedFramesToMount && (this.starvedFramesToMount = 1, this.schedule())
+       send(xx) {
+         const Ex = Array.from(this.pending, (xx => {
+           let [Ex, Hx] = xx;
+           return {
+             nH: Ex,
+             wH: Hx
+           }
+         }));
+         this.pending.clear(), this.lastSentAt = Date.now(), rx.d.updateCosmetics(xx, Ex).catch((xx => {
+           console.error("Failed to update cosmetics", xx)
+         }))
```

#### 650. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L24449-L24452` → after: `L14307-L14384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R14307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L14307-L14384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L14307-L14384) · [Before (L24449-L24452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L24449-L24452)

```diff
-       mountForTask() {
-         let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => !0;
-         const tf = performance.now();
-         for (; this.waiting.length > 0 && ff() && (this.mountNext(), !(performance.now() - tf >= 30)););
+     };
+ 
+     function Bx(xx, Ex) {
+       for (const [Hx, Kx] of Ex) xx.setPlayerCosmetics(Hx, Kx);
+       if (null === Kx.gameBridge.latest("connectedGame").websocketUrl) vx.save(xx, Ex);
+       else
+         for (const [Hx, rx] of Ex) Kx.gameBridge.send("updateMyCosmetic", {
+           nH: Hx,
+           wH: rx
+         })
+     }
+   },
+   37417: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       d: () => jx,
+       f: () => Zx
+ ... (62 more added lines; see GitHub link above)
```

#### 651. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L24454-L24455` → after: `L14386-L14401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R14386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L14386-L14401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L14386-L14401) · [Before (L24454-L24455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L24454-L24455)

```diff
-       mountWhile(ff) {
-         for (; this.waiting.length > 0 && ff();) this.mountNext()
+       const Px = hx.map((xx => ({
+         ...xx,
+         x: xx.x - fx,
+         y: xx.y - fx,
+         w: xx.w + 2 * fx,
+         h: xx.h + 2 * fx
+       })));
+       let Zx = null,
+         jx = null;
+       if (xx.circle) {
+         const Ex = ox(xx.circleThickness, Hx),
+           vx = function(xx, Ex) {
+             return xx + (xx % 2 === Ex ? 0 : 1)
+           }(cx(xx, Hx), Kx),
+           Bx = (rx - vx) / 2;
+         Zx = px(Bx, vx, Ex), fx > 0 && (jx = px(Bx - fx, vx + 2 * fx, Ex + 2 * fx))
```

#### 652. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L24457-L24464` → after: `L14403-L14408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R14403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L14403-L14408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L14403-L14408) · [Before (L24457-L24464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L24457-L24464)

```diff
-       schedule() {
-         0 !== this.waiting.length && (this.cancelIdle ??= this.idle((ff => {
-           this.cancelIdle = null, this.mountForTask((() => ff.timeRemaining() >= 8)), this.schedule()
-         })), this.cancelFrame ??= this.page.frame((() => {
-           this.cancelFrame = null, this.starvedFrames++, this.starvedFrames >= this.starvedFramesToMount && (this.cancelAfterFrame ??= this.page.afterFrame((() => {
-             this.cancelAfterFrame = null, this.mountForTask(), this.schedule()
-           }))), this.schedule()
-         })))
+       return {
+         cell: rx,
+         fills: hx,
+         outlines: fx > 0 ? Px : [],
+         ring: Zx,
+         ringOutline: jx
```

#### 653. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L24466-L24475` → after: `L14410-L14427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R14410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L14410-L14427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L14410-L14427) · [Before (L24466-L24475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L24466-L24475)

```diff
-       mountNext() {
-         this.starvedFrames = 0;
-         const ff = this.waiting.shift(),
-           tf = !this.shown,
-           If = performance.now();
-         try {
-           ff()
-         } finally {
-           tf && this.onHiddenMount(performance.now() - If), this.settle()
-         }
+     }
+ 
+     function cx(xx, Ex) {
+       return Math.round(xx.circleRadius * Ex * 2 + ox(xx.circleThickness, Ex))
+     }
+ 
+     function Tx(xx, Ex) {
+       return Math.max(2 - Ex, 2 * Math.round((xx - Ex) / 2) + Ex)
+     }
+ 
+     function px(xx, Ex, Hx) {
+       const Kx = 2 * Hx >= Ex - 1;
+       return {
+         x: xx,
+         y: xx,
+         size: Ex,
+ ... (2 more added lines; see GitHub link above)
```

#### 654. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L24477-L24478` → after: `L14429-L14451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R14429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L14429-L14451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L14429-L14451) · [Before (L24477-L24478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L24477-L24478)

```diff
-       settle() {
-         0 === this.waiting.length && this.stop()
+     }
+     var hx = Hx(1482);
+     const Px = 1.4;
+ 
+     function Zx(xx, Ex) {
+       return xx && Ex ? `scale(${Px})` : "scale(1)"
+     }
+ 
+     function jx(xx) {
+       return "classic" === xx.settings.style ? (0, hx.jsx)(dx, {
+         ...xx
+       }) : (0, hx.jsx)(bx, {
+         ...xx
+       })
+     }
+     const Yx = .125;
+ ... (7 more added lines; see GitHub link above)
```

#### 655. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L24480-L24482` → after: `L14453-L14455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R14453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L14453-L14455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L14453-L14455) · [Before (L24480-L24482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L24480-L24482)

```diff
-       stop() {
-         var ff, tf, If;
-         null === (ff = this.cancelIdle) || void 0 === ff || ff.call(this), this.cancelIdle = null, null === (tf = this.cancelFrame) || void 0 === tf || tf.call(this), this.cancelFrame = null, null === (If = this.cancelAfterFrame) || void 0 === If || If.call(this), this.cancelAfte … [truncated]
+       if (xx.size !== Bx.f.size) {
+         const Kx = xx.size / 100;
+         Hx.fontSize = Ex ? `calc(max(1.3rem, 18px) * ${Kx})` : `calc(1.3rem * ${Kx})`, Hx.marginTop = `-${Yx}em`, Hx.transformOrigin = `50% calc(50% + ${Yx}em)`
```

#### 656. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L24488-L24489` → after: `L14461-L14493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R14461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L14461-L14493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L14461-L14493) · [Before (L24488-L24489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L24488-L24489)

```diff
-       return Ef = ff, () => {
-         Ef === ff && (Ef = null)
+       let {
+         settings: Ex,
+         touch: Hx,
+         inPreview: Kx,
+         inEditor: vx,
+         pressed: Bx = !1,
+         pressRef: ox
+       } = xx;
+       return (0, hx.jsx)("div", {
+         className: rx()("Crosshair", {
+           Touch: Hx,
+           CrosshairInPreview: Kx,
+           CrosshairInEditor: vx || Kx
+         }),
+         ref: ox,
+         style: {
+ ... (17 more added lines; see GitHub link above)
```

#### 657. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L24493-L24495` → after: `L14497-L14520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R14497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L14497-L14520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L14497-L14520) · [Before (L24493-L24495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L24493-L24495)

```diff
-     function df() {
-       var ff;
-       null === (ff = Ef) || void 0 === ff || ff.hurry()
+     function ax(xx, Ex, Hx) {
+       return {
+         left: Gx(xx.x, Ex),
+         top: Gx(xx.y, Ex),
+         width: Gx(xx.size, Ex),
+         height: Gx(xx.size, Ex),
+         borderWidth: Gx(xx.border, Ex),
+         borderColor: Hx,
+         background: xx.filled ? Hx : void 0
+       }
+     }
+     const Rx = {
+       left: [-1, 0],
+       right: [1, 0],
+       up: [0, -1],
+       down: [0, 1]
+ ... (8 more added lines; see GitHub link above)
```

#### 658. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L24499` → after: `L14524-L14528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R14524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L14524-L14528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L14524-L14528) · [Before (L24499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L24499)

```diff
-       null !== Ef ? Ef.finish(ff) : ff()
+       return xx.arm ? {
+         "data-arm": xx.arm,
+         "data-x": xx.x,
+         "data-y": xx.y
+       } : {}
```

#### 659. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L24505-L24506` → after: `L14533-L14538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R14533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L14533-L14538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L14533-L14538) · [Before (L24505-L24506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L24505-L24506)

```diff
-         children: tf,
-         first: If = !1
+         settings: Ex,
+         inPreview: Hx,
+         inEditor: Kx,
+         pressed: ox = !1,
+         spread: cx,
+         spreadRef: Tx
```

#### 660. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L24508-L24514` → after: `L14540-L14641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R14540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L14540-L14641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L14540-L14641) · [Before (L24508-L24514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L24508-L24514)

```diff
-       const ef = (0, bf.useContext)(Df),
-         [Lf, nf] = (0, bf.useState)(null === ef);
-       return (0, bf.useEffect)((() => {
-         if (!Lf && null !== ef) return ef.request((() => {
-           nf(!0)
-         }), If)
-       }), [If, Lf, ef]), Lf ? (0, bf.createElement)(bf.Fragment, null, tf) : null
+       const px = (0, vx.useRef)(null),
+         {
+           box: Zx,
+           dpr: jx
+         } = function(xx) {
+           const [Ex, Hx] = (0, vx.useState)({
+             box: {
+               left: 0,
+               top: 0,
+               width: 0,
+               height: 0
+             },
+             dpr: 1
+           });
+           return (0, vx.useLayoutEffect)((() => {
+             const Ex = xx.current;
+ ... (86 more added lines; see GitHub link above)
```

#### 661. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L24517` → after: `L14644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R14644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L14644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L14644) · [Before (L24517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L24517)

```diff
-   40497: (ff, tf, If) => {
+   37430: (xx, Ex, Hx) => {
```

#### 662. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L24519` → after: `L14646-L14648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R14646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L14646-L14648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L14646-L14648) · [Before (L24519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L24519)

```diff
-       e: () => af
+       b: () => Tx,
+       c: () => Yx,
+       f: () => jx
```

#### 663. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L24521-L24525` → after: `L14650-L14665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R14650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L14650-L14665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L14650-L14665) · [Before (L24521-L24525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L24521-L24525)

```diff
-     var bf = If(111),
-       ef = If(22),
-       Lf = If(2455),
-       nf = If(1622),
-       Ef = If(1845);
+     var Kx = Hx(37414);
+     const rx = "XH1-",
+       vx = ["lines", "dot", "circle", "tStyle", "growOnClick", "forGuns"],
+       Bx = ["opacity", "outline", "size", "lineLength", "lineThickness", "gap", "dotSize", "circleRadius", "circleThickness"],
+       ox = ["color", "outlineColor"],
+       fx = 1 + 3 * ox.length + Bx.length + 1,
+       cx = Math.ceil(8 * fx / Math.log2(62)),
+       Tx = rx.length + cx;
+ 
+     function px(xx) {
+       let Ex = 90;
+       for (const Hx of xx) Ex = 31 * Ex + Hx & 255;
+       return Ex
+     }
+     const hx = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz",
+       Px = BigInt(hx.length);
```

#### 664. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L24527-L24536` → after: `L14667-L14672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R14667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L14667-L14672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L14667-L14672) · [Before (L24527-L24536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L24527-L24536)

```diff
-     function af() {
-       const ff = (0, Ef.useNavigatePreserveSearch)(),
-         {
-           gameNameWithVariation: tf,
-           review: If
-         } = (0, Lf.i)("connectedGame");
-       return () => {
-         If ? (0, Ef.navigateToHomePage)() : (0, nf.bb)((() => {
-           (0, ef.j)("inGameReplay"), ff((0, bf.b)(tf))
-         }), "video_start")
+     function Zx(xx, Ex) {
+       let Hx = 0n;
+       for (const rx of xx) {
+         const xx = hx.indexOf(rx);
+         if (xx < 0) return null;
+         Hx = Hx * Px + BigInt(xx)
```

#### 665. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L24561-L24610` → after: `L14680-L14688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R14680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L14680-L14688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L14680-L14688) · [Before (L24561-L24610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L24561-L24610)

```diff
-     function ef(ff, tf, If) {
-       const ef = Math.abs(ff - tf),
-         Lf = Date.now() - If;
-       for (const nf of bf)
-         if (ff < nf.maxDist) return ef >= nf.hardUpdateDist || Lf > nf.timeBetweenSoftChecks && ef >= nf.softUpdateDist;
-       return !1
-     }
-   },
-   40778: (ff, tf, If) => {
-     If.d(tf, {
-       e: () => Df,
-       g: () => zf
-     });
-     var bf = If(730),
-       ef = If(36),
-       Lf = If(11505);
- ... (34 more removed lines; see GitHub link above)
+     function jx(xx) {
+       let Ex = "shapes" === xx.style ? 1 : 0;
+       vx.forEach(((Hx, Kx) => {
+         xx[Hx] && (Ex |= 1 << Kx + 1)
+       }));
+       const Hx = [Ex];
+       for (const rx of ox) {
+         const Ex = (0, Kx.g)(rx, xx[rx]);
+         Hx.push(Ex >> 16 & 255, Ex >> 8 & 255, 255 & Ex)
```

#### 666. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L24623` → after: `L14707-L14711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R14707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L14707-L14711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L14707-L14711) · [Before (L24623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L24623)

```diff
-       return bf.includes(ff)
+       for (const Ex of xx.matchAll(new RegExp(`XH1-([0-9A-Za-z]{${cx}})`, "gi"))) {
+         const xx = Sx(Zx(Ex[1], fx));
+         if (xx) return xx
+       }
+       return null
```

#### 667. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L24627` → after: `L14715-L14733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R14715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L14715-L14733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L14715-L14733) · [Before (L24627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L24627)

```diff
-       return null !== ff && ff >= 3 && ff < bf[0]
+       if (!xx || xx.length !== fx || px(xx.slice(0, -1)) !== xx[xx.length - 1]) return null;
+       const Ex = xx[0],
+         Hx = {
+           ...Kx.f,
+           style: 1 & Ex ? "shapes" : "classic"
+         };
+       vx.forEach(((xx, Kx) => {
+         Hx[xx] = 0 !== (Ex & 1 << Kx + 1)
+       }));
+       let rx = 1;
+       for (const Kx of ox) Hx[Kx] = xx[rx] << 16 | xx[rx + 1] << 8 | xx[rx + 2], rx += 3;
+       for (const vx of Bx) {
+         const {
+           min: Ex,
+           step: Bx
+         } = Kx.c[vx];
+ ... (3 more added lines; see GitHub link above)
```

#### 668. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L24630` → after: `L14736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R14736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L14736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L14736) · [Before (L24630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L24630)

```diff
-   40771: (ff, tf, If) => {
+   37414: (xx, Ex, Hx) => {
```

#### 669. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L24634` → after: `L14741-L14745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R14741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L14741-L14745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L14741-L14745) · [Before (L24634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L24634)

```diff
-       i: () => ef
+       k: () => cx,
+       m: () => fx,
+       n: () => Tx,
+       o: () => ox,
+       s: () => Bx
```

#### 670. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L24636` → after: `L14747-L14823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R14747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L14747-L14823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L14747-L14823) · [Before (L24636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L24636)

```diff
-     const bf = [.25, .5, 1, 2, 4, 8, 16];
+     const Kx = {
+         opacity: {
+           min: 5,
+           max: 100,
+           step: 1
+         },
+         outline: {
+           min: 0,
+           max: 4,
+           step: .1
+         },
+         size: {
+           min: 25,
+           max: 400,
+           step: 5
+         },
+ ... (61 more added lines; see GitHub link above)
```

#### 671. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L24639-L24641` → after: `L14826-L14835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R14826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L14826-L14835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L14826-L14835) · [Before (L24639-L24641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L24639-L24641)

```diff
-       const If = bf;
-       let ef = If.indexOf(ff);
-       return -1 === ef && (ef = If.findIndex((tf => tf >= ff)), -1 === ef && (ef = If.length - 1)), "up" === tf ? If[Math.min(ef + 1, If.length - 1)] : If[Math.max(ef - 1, 0)]
+       var Hx;
+       const {
+         min: vx,
+         max: Bx,
+         step: ox
+       } = Kx[xx];
+       if (!Number.isFinite(Ex)) return rx[xx];
+       const fx = (null !== (Hx = String(ox).split(".")[1]) && void 0 !== Hx ? Hx : "").length,
+         cx = Number((Math.round(Ex / ox) * ox).toFixed(fx));
+       return Math.min(Bx, Math.max(vx, cx))
```

#### 672. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L24644-L24645` → after: `L14838-L14848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R14838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L14838-L14848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L14838-L14848) · [Before (L24644-L24645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L24644-L24645)

```diff
-     function Lf(ff) {
-       return ff <= bf[0]
+     function Bx(xx, Ex, Hx) {
+       const Kx = "number" === typeof Hx ? vx(Ex, Hx) : Hx;
+       return {
+         ...xx,
+         [Ex]: Kx
+       }
+     }
+ 
+     function ox(xx, Ex) {
+       let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
+       return Object.keys(rx).every((Kx => Hx.includes(Kx) || xx[Kx] === Ex[Kx]))
```

#### 673. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L24649` → after: `L14852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R14852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L14852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L14852) · [Before (L24649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L24649)

```diff
-       return ff >= bf[bf.length - 1]
+       return ox(xx, rx)
```

#### 674. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L24660-L24661` → after: `L14856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R14856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L14856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L14856) · [Before (L24660-L24661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L24660-L24661)

```diff
-       var tf;
-       return null === ff ? null : null !== (tf = bf.get(ff)) && void 0 !== tf ? tf : null
+       return `#${xx.toString(16).padStart(6,"0")}`
```

#### 675. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L24664-L24667` → after: `L14859-L14861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R14859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L14859-L14861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L14859-L14861) · [Before (L24664-L24667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L24664-L24667)

```diff
-     function Lf(ff, tf) {
-       return bf.set(ff, tf), () => {
-         bf.get(ff) === tf && bf.delete(ff)
-       }
+     function Tx(xx) {
+       const Ex = /^#?([0-9a-f]{6})$/i.exec(xx.trim());
+       return Ex ? parseInt(Ex[1], 16) : null
```

#### 676. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L24670` → after: `L14864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R14864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L14864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L14864) · [Before (L24670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L24670)

```diff
-   40323: (ff, tf, If) => {
+   37437: (xx, Ex, Hx) => {
```

#### 677. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L24674-L24678` → after: `L14867-L14869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R14867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L14867-L14869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L14867-L14869) · [Before (L24674-L24678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L24674-L24678)

```diff
-       i: () => zf,
-       m: () => Ef,
-       p: () => af,
-       r: () => uf,
-       t: () => df
+       f: () => px,
+       g: () => hx,
+       k: () => Px
```

#### 678. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L24680-L24682` → after: `L14871-L14875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R14871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L14871-L14875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L14871-L14875) · [Before (L24680-L24682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L24680-L24682)

```diff
-     var bf = If(28),
-       ef = If(1628);
-     const Lf = "clientGameKillfeedChanged";
+     var Kx = Hx(76),
+       rx = Hx(42),
+       vx = Hx(37430),
+       Bx = Hx(37414);
+     const ox = "crosshairCode";
```

#### 679. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L24686` → after: `L14880-L14885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R14880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L14880-L14885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L14880-L14885) · [Before (L24686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L24686)

```diff
-       return (0, ef.g)() ? null : nf
+       if (null === fx) {
+         var xx;
+         const Ex = rx.j.getItem(ox);
+         fx = null !== (xx = "string" === typeof Ex ? (0, vx.c)(Ex) : null) && void 0 !== xx ? xx : Bx.f
+       }
+       return fx
```

#### 680. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L24689-L24690` → after: `L14888-L14890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R14888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L14888-L14890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L14888-L14890) · [Before (L24689-L24690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L24689-L24690)

```diff
-     function af() {
-       bf.f.Os(Lf)
+     function px(xx) {
+       fx = xx, (0, Bx.m)(xx) ? rx.j.removeItem(ox) : rx.j.setItem(ox, (0, vx.f)(xx));
+       for (const Ex of cx) Ex()
```

#### 681. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L24694-L24695` → after: `L14894-L14895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R14894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L14894-L14895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L14894-L14895) · [Before (L24694-L24695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L24694-L24695)

```diff
-       return nf = ff, af(), () => {
-         nf === ff && (nf = null, af())
+       return cx.add(xx), () => {
+         cx.delete(xx)
```

#### 682. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L24702-L24708` → after: `L14900-L14906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R14900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L14900-L14906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L14900-L14906) · [Before (L24702-L24708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L24702-L24708)

```diff
-       return (0, ef.g)() ? null : Df
-     }
- 
-     function uf(ff) {
-       return Df = ff, bf.f.Os(sf), () => {
-         Df === ff && (Df = null, bf.f.Os(sf))
-       }
+       const [xx, Ex] = (0, Kx.useState)(Tx);
+       return (0, Kx.useEffect)((() => {
+         const xx = () => {
+           Ex(Tx())
+         };
+         return xx(), hx(xx)
+       }), []), xx
```

#### 683. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L24711` → after: `L14909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R14909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L14909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L14909) · [Before (L24711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L24711)

```diff
-   37291: (ff, tf, If) => {
+   37529: (xx, Ex, Hx) => {
```
