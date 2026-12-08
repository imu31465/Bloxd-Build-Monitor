# Changed — Bundle Modifications Report (Part 014 / 082)

- **Updated at**: `2026-12-09T00:42 JST`
- **Part**: `14 / 82` (**249** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 013](part-013.md) · [Part 015 →](part-015.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/224.js` (0b7cto.2022fe5f → i61msn.7a9e44af · continued)

- **File**: `bundles/bloxd.io/chunks/js/224.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bba9acb318f5a7cf254e55539f4d7804f9c4a32b9a3951fd5e21ed41c595c57a)

#### 4. `bundles/bloxd.io/chunks/js/224.js` (Changed code · before: `L8-L42` → after: `L7278-L7287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bba9acb318f5a7cf254e55539f4d7804f9c4a32b9a3951fd5e21ed41c595c57aR7278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bba9acb318f5a7cf254e55539f4d7804f9c4a32b9a3951fd5e21ed41c595c57a) · [After (L7278-L7287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/224.js#L7278-L7287) · [Before (L8-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/224.js#L8-L42)

```diff
-     var Zx = gx(1352),
-       Px = gx.n(Zx),
-       Ux = gx(74),
-       bx = gx(3802),
-       Fx = gx(4244),
-       fx = gx(730),
-       zx = gx(1894),
-       kx = gx(1812),
-       sx = gx(2502),
-       ax = gx(4356),
-       wx = gx(1540),
-       Nx = gx(1429),
-       lx = gx(1648),
-       Ix = gx(4191),
-       cx = gx(1656),
-       vx = gx(4251),
- ... (19 more removed lines; see GitHub link above)
+     var AP = function(PP, JP) {
+       return AP = Object.setPrototypeOf || {
+         __proto__: []
+       }
+       instanceof Array && function(PP, JP) {
+         PP.__proto__ = JP
+       } || function(PP, JP) {
+         for (var RP in JP) Object.prototype.hasOwnProperty.call(JP, RP) && (PP[RP] = JP[RP])
+       }, AP(PP, JP)
+     };
```

#### 5. `bundles/bloxd.io/chunks/js/224.js` (Changed code · before: `L44-L56` → after: `L7289-L7290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bba9acb318f5a7cf254e55539f4d7804f9c4a32b9a3951fd5e21ed41c595c57aR7289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bba9acb318f5a7cf254e55539f4d7804f9c4a32b9a3951fd5e21ed41c595c57a) · [After (L7289-L7290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/224.js#L7289-L7290) · [Before (L44-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/224.js#L44-L56)

```diff
-     function tx(xx) {
-       var px, gx;
-       let {
-         popup: Zx,
-         closePopup: Bx
-       } = xx;
-       const {
-         t: ex
-       } = (0, Nx.D)(), {
-         userContext: Xx
-       } = (0, qx.c)(), yx = (0, ox.g)(), Jx = Xx.getPlayerRanks().includes(fx.d.rank), tx = (0, Ux.useRef)(Jx), [Ox, Vx] = (0, Ux.useState)(sx.subscriptionsSold), Mx = yx && (0, sx.subscriptionsSold)() && Ox, Gx = null !== (px = Zx.noteKey) && void 0 !== px ? px : yx ? function(x … [truncated]
-         return "homes" !== xx.benefit ? null : "rankBenefit:homeLockedTitle" === xx.titleKey ? "rankBenefit:homeLockedHint" : xx.lapsed ? "rankBenefit:homesOverHint" : "rankBenefit:homesHint"
-       }(Zx) : null, Sx = yx && (0, zx.g)(fx.d.id, Date.now()), ux = `rankBenefitPopup:${Zx.benefit}`, ix = yx ? Mx || !Sx ? "cancel" : "content" : "confirm";
+     function fP(PP, JP) {
+       if ("function" !== typeof JP && null !== JP) throw new TypeError("Class extends value " + String(JP) + " is not a constructor or null");
```

#### 6. `bundles/bloxd.io/chunks/js/224.js` (Changed code · before: `L59-L60` → after: `L7293-L7378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bba9acb318f5a7cf254e55539f4d7804f9c4a32b9a3951fd5e21ed41c595c57aR7293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bba9acb318f5a7cf254e55539f4d7804f9c4a32b9a3951fd5e21ed41c595c57a) · [After (L7293-L7378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/224.js#L7293-L7378) · [Before (L59-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/224.js#L59-L60)

```diff
-         Wx ? Bx() : ((0, wx.u)(Kx), Bx(), async function(xx, px) {
-           Wx = !0;
+         this.constructor = PP
+       }
+       AP(PP, JP), PP.prototype = null === JP ? Object.create(JP) : (RP.prototype = JP.prototype, new RP)
+     }
+     var sP = function() {
+       return sP = Object.assign || function(PP) {
+         for (var JP, RP = 1, AP = arguments.length; RP < AP; RP++)
+           for (var fP in JP = arguments[RP]) Object.prototype.hasOwnProperty.call(JP, fP) && (PP[fP] = JP[fP]);
+         return PP
+       }, sP.apply(this, arguments)
+     };
+ 
+     function SP(PP, JP) {
+       var RP = {};
+       for (var AP in PP) Object.prototype.hasOwnProperty.call(PP, AP) && JP.indexOf(AP) < 0 && (RP[AP] = PP[AP]);
+       if (null != PP && "function" === typeof Object.getOwnPropertySymbols) {
+ ... (70 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/224.js` (Changed code · before: `L62-L105` → after: `L7380-L7409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bba9acb318f5a7cf254e55539f4d7804f9c4a32b9a3951fd5e21ed41c595c57aR7380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bba9acb318f5a7cf254e55539f4d7804f9c4a32b9a3951fd5e21ed41c595c57a) · [After (L7380-L7409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/224.js#L7380-L7409) · [Before (L62-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/224.js#L62-L105)

```diff
-             const gx = bx.k.id,
-               Zx = await (0, vx.h)(gx, null, xx, px);
-             if (!Zx) return;
-             const Px = await Ix.premiumCurrencyWalletStore.purchase(gx, null, Zx, px);
-             if (null !== Px) return Px === Fx.c.rankTierNotSold && (0, Cx.d)(gx), void lx.NotificationProvider.showAlertPopup({
-               title: Px,
-               confirmText: "general:ok",
-               unlockPointerKey: "rankBenefitBuyFailed"
-             });
-             (0, kx.reportAnalyticsClick)({
-               id: "store.purchase_done",
-               value: "self:superRank"
-             }), (0, Hx.d)(gx)
-           } finally {
-             Wx = !1, (0, wx.q)(Kx)
-           }
- ... (28 more removed lines; see GitHub link above)
+             lP(AP.next(PP))
+           } catch (JP) {
+             sP(JP)
+           }
+         }
+ 
+         function GP(PP) {
+           try {
+             lP(AP.throw(PP))
+           } catch (JP) {
+             sP(JP)
+           }
+         }
+ 
+         function lP(PP) {
+           var JP;
+ ... (14 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/224.js` (Changed code · before: `L107-L158` → after: `L7411-L7490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bba9acb318f5a7cf254e55539f4d7804f9c4a32b9a3951fd5e21ed41c595c57aR7411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bba9acb318f5a7cf254e55539f4d7804f9c4a32b9a3951fd5e21ed41c595c57a) · [After (L7411-L7490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/224.js#L7411-L7490) · [Before (L107-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/224.js#L107-L158)

```diff
-           children: ex("rankBenefit:seeAllBenefits")
-         }),
-         children: [(0, Dx.jsx)(Lx.c, {
-           className: "RankBenefitPopupLogo"
-         }), Zx.details && (0, Dx.jsx)("ul", {
-           className: Px()("RankBenefitPopupDetails", {
-             RankBenefitPopupDetailsColumns: Zx.details.length > Qx
-           }),
-           children: Zx.details.map((xx => (0, Dx.jsx)("li", {
-             children: xx
-           }, xx)))
-         }), Gx && (0, Dx.jsx)("p", {
-           className: "RankBenefitPopupNote",
-           children: ex(Gx, Zx.params)
-         }), yx && (0, Dx.jsxs)("div", {
-           className: "RankBenefitPopupSubscribe",
- ... (36 more removed lines; see GitHub link above)
+           trys: [],
+           ops: []
+         },
+         SP = Object.create(("function" === typeof Iterator ? Iterator : Object).prototype);
+       return SP.next = GP(0), SP.throw = GP(1), SP.return = GP(2), "function" === typeof Symbol && (SP[Symbol.iterator] = function() {
+         return this
+       }), SP;
+ 
+       function GP(GP) {
+         return function(lP) {
+           return function(GP) {
+             if (RP) throw new TypeError("Generator is already executing.");
+             for (; SP && (SP = 0, GP[0] && (sP = 0)), sP;) try {
+               if (RP = 1, AP && (fP = 2 & GP[0] ? AP.return : GP[0] ? AP.throw || ((fP = AP.return) && fP.call(AP), 0) : AP.next) && !(fP = fP.call(AP, GP[1])).done) return fP;
+               switch (AP = 0, fP && (GP = [2 & GP[0], fP.value]), GP[0]) {
+                 case 0:
+ ... (64 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/224.js` (Changed code · before: `L162-L169` → after: `L7494-L7503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bba9acb318f5a7cf254e55539f4d7804f9c4a32b9a3951fd5e21ed41c595c57aR7494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bba9acb318f5a7cf254e55539f4d7804f9c4a32b9a3951fd5e21ed41c595c57a) · [After (L7494-L7503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/224.js#L7494-L7503) · [Before (L162-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/224.js#L162-L169)

```diff
-       const px = function(xx, px, gx) {
-         return null !== px || xx.onlyWhereSold && !gx() ? void 0 !== xx.limitLine && px !== xx.benefit ? {
-           kind: "line",
-           line: xx.limitLine
-         } : {
-           kind: "drop"
-         } : {
-           kind: "open"
+       var JP = "function" === typeof Symbol && Symbol.iterator,
+         RP = JP && PP[JP],
+         AP = 0;
+       if (RP) return RP.call(PP);
+       if (PP && "number" === typeof PP.length) return {
+         next: function() {
+           return PP && AP >= PP.length && (PP = void 0), {
+             value: PP && PP[AP++],
+             done: !PP
+           }
```

#### 10. `bundles/bloxd.io/chunks/js/224.js` (Changed code · before: `L171-L186` → after: `L7505-L7517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bba9acb318f5a7cf254e55539f4d7804f9c4a32b9a3951fd5e21ed41c595c57aR7505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bba9acb318f5a7cf254e55539f4d7804f9c4a32b9a3951fd5e21ed41c595c57a) · [After (L7505-L7517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/224.js#L7505-L7517) · [Before (L171-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/224.js#L171-L186)

```diff
-       }(xx, Jx, ox.c);
-       if ("open" !== px.kind) return void("line" === px.kind && function(xx) {
-         var px;
-         Xx.d.addMessage({
-           content: [xx]
-         });
-         const gx = null !== (px = ex.d.get("middleTextLower")) && void 0 !== px ? px : "";
-         let Zx = gx;
-         null !== yx && (clearTimeout(yx.timer), gx === yx.line && (Zx = yx.replaced)), ex.d.apply({
-           middleTextLower: xx
-         });
-         const Px = setTimeout((() => {
-           yx = null, ex.d.get("middleTextLower") === xx && ex.d.apply({
-             middleTextLower: Zx
-           })
-         }), Bx.e);
+       };
+       throw new TypeError(JP ? "Object is not iterable." : "Symbol.iterator is not defined.")
+     }
+ 
+     function HP(PP, JP) {
+       var RP = "function" === typeof Symbol && PP[Symbol.iterator];
+       if (!RP) return PP;
+       var AP, fP, sP = RP.call(PP),
+         SP = [];
+       try {
+         for (;
+           (void 0 === JP || JP-- > 0) && !(AP = sP.next()).done;) SP.push(AP.value)
+       } catch (GP) {
```

#### 11. `bundles/bloxd.io/chunks/js/224.js` (Changed code · before: `L188-L195` → after: `L7519-L7716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bba9acb318f5a7cf254e55539f4d7804f9c4a32b9a3951fd5e21ed41c595c57aR7519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bba9acb318f5a7cf254e55539f4d7804f9c4a32b9a3951fd5e21ed41c595c57a) · [After (L7519-L7716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/224.js#L7519-L7716) · [Before (L188-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/224.js#L188-L195)

```diff
-           line: xx,
-           replaced: Zx,
-           timer: Px
-         }
-       }(px.line));
-       Jx = xx.benefit, (0, kx.reportAnalyticsClick)({
-         id: "rank_benefit.shown",
-         value: xx.benefit
+           error: GP
+         }
+       } finally {
+         try {
+           AP && !AP.done && (RP = sP.return) && RP.call(sP)
+         } finally {
+           if (fP) throw fP.error
+         }
+       }
+       return SP
+     }
+ 
+     function ZP() {
+       for (var PP = [], JP = 0; JP < arguments.length; JP++) PP = PP.concat(HP(arguments[JP]));
+       return PP
+     }
+ ... (182 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/224.js` (Changed code · before: `L197-L205` → after: `L7718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bba9acb318f5a7cf254e55539f4d7804f9c4a32b9a3951fd5e21ed41c595c57aR7718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bba9acb318f5a7cf254e55539f4d7804f9c4a32b9a3951fd5e21ed41c595c57a) · [After (L7718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/224.js#L7718) · [Before (L197-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/224.js#L197-L205)

```diff
-       lx.NotificationProvider.showCustomPopup({
-         body: px => (0, Dx.jsx)(tx, {
-           popup: xx,
-           closePopup: px
-         }),
-         unlockPointerKey: "rankBenefitPopup"
-       }).getResult().finally((() => {
-         Jx = null
-       }))
+       return JP
```

#### 13. `bundles/bloxd.io/chunks/js/224.js` (Changed code · before: `L207-L218` → after: `L7720-L7723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bba9acb318f5a7cf254e55539f4d7804f9c4a32b9a3951fd5e21ed41c595c57aR7720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bba9acb318f5a7cf254e55539f4d7804f9c4a32b9a3951fd5e21ed41c595c57a) · [After (L7720-L7723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/224.js#L7720-L7723) · [Before (L207-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/224.js#L207-L218)

```diff
-   },
-   11651: (xx, px, gx) => {
-     gx.d(px, {
-       b: () => fx,
-       e: () => bx,
-       f: () => Zx
-     });
-     const Zx = "Plugin|RankBenefits|Popup",
-       Px = ["homes", "protectors", "plots", "smpListings", "smpBuyOrders", "mapVotes"],
-       Ux = 32,
-       bx = 4e3,
-       Fx = 200;
+     var FP = "function" === typeof SuppressedError ? SuppressedError : function(PP, JP, RP) {
+       var AP = new Error(RP);
+       return AP.name = "SuppressedError", AP.error = PP, AP.suppressed = JP, AP
+     };
```

#### 14. `bundles/bloxd.io/chunks/js/224.js` (Changed code · before: `L221-L260` → after: `L7726-L7727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bba9acb318f5a7cf254e55539f4d7804f9c4a32b9a3951fd5e21ed41c595c57aR7726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bba9acb318f5a7cf254e55539f4d7804f9c4a32b9a3951fd5e21ed41c595c57a) · [After (L7726-L7727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/224.js#L7726-L7727) · [Before (L221-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/224.js#L221-L260)

```diff
-       if ("object" !== typeof xx || null === xx) return null;
-       const {
-         benefit: px,
-         titleKey: gx,
-         textKey: Zx,
-         params: bx,
-         lapsed: fx,
-         textKeyNoPurchase: zx,
-         details: kx,
-         noteKey: sx,
-         onlyWhereSold: ax,
-         limitLine: wx
-       } = xx;
-       if (Nx = px, !Px.includes(Nx) || "string" !== typeof gx || "string" !== typeof Zx || "boolean" !== typeof fx) return null;
-       var Nx;
-       const lx = {};
- ... (24 more removed lines; see GitHub link above)
+       function JP(JP) {
+         PP.error = PP.hasError ? new FP(JP, PP.error, "An error was suppressed during disposal.") : JP, PP.hasError = !0
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/225.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/225.js` (28 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789)

#### 1. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/225.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/225.js#L2)

```diff
- export const ids = [225];
+ export const ids = [225, 226];
```

#### 2. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/225.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/225.js#L4)

```diff
-   11645: (xx, px, gx) => {
+   11635: (PP, JP, RP) => {
```

#### 3. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/225.js#L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/225.js#L8)

```diff
-     var Zx = gx(1352),
+     var AP = RP(1337),
```

#### 4. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L10-L36` → after: `L10-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L10-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/225.js#L10-L36) · [Before (L10-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/225.js#L10-L36)

```diff
-       Ux = gx(74),
-       bx = gx(3802),
-       Fx = gx(4244),
-       fx = gx(730),
-       zx = gx(1894),
-       kx = gx(1812),
-       sx = gx(2502),
-       ax = gx(4356),
-       wx = gx(1540),
-       Nx = gx(1429),
-       lx = gx(1648),
-       Ix = gx(4191),
-       cx = gx(1656),
-       vx = gx(4251),
-       dx = gx(3840),
-       Yx = gx(1770),
- ... (11 more removed lines; see GitHub link above)
+       sP = RP(71),
+       SP = RP(3782),
+       GP = RP(4275),
+       lP = RP(741),
+       wP = RP(1925),
+       IP = RP(1826),
+       gP = RP(2492),
+       jP = RP(4391),
+       vP = RP(1548),
+       yP = RP(1442),
+       zP = RP(1658),
+       pP = RP(4214),
+       xP = RP(1664),
+       LP = RP(4278),
+       HP = RP(3825),
+       ZP = RP(1784),
+ ... (11 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L38` → after: `L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/225.js#L38) · [Before (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/225.js#L38)

```diff
-     var Dx = gx(1526);
+     var oP = RP(1536);
```

#### 6. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L52` → after: `L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/225.js#L52) · [Before (L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/225.js#L52)

```diff
-       } = (0, Nx.D)(), {
+       } = (0, yP.A)(), {
```

#### 7. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L54` → after: `L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/225.js#L54) · [Before (L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/225.js#L54)

```diff
-       } = (0, qx.c)(), yx = (0, ox.g)(), Jx = Xx.getPlayerRanks().includes(fx.d.rank), tx = (0, Ux.useRef)(Jx), [Ox, Vx] = (0, Ux.useState)(sx.subscriptionsSold), Mx = yx && (0, sx.subscriptionsSold)() && Ox, Gx = null !== (px = Zx.noteKey) && void 0 !== px ? px : yx ? function(x … [truncated]
+       } = (0, nP.e)(), XP = (0, hP.e)(), NP = rP.getPlayerRanks().includes(lP.e.rank), qP = (0, sP.useRef)(NP), [eP, dP] = (0, sP.useState)(gP.subscriptionsSold), KP = XP && (0, gP.subscriptionsSold)() && eP, BP = null !== (JP = AP.noteKey) && void 0 !== JP ? JP : XP ? function(P … [truncated]
```

#### 8. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L56` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/225.js#L56) · [Before (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/225.js#L56)

```diff
-       }(Zx) : null, Sx = yx && (0, zx.g)(fx.d.id, Date.now()), ux = `rankBenefitPopup:${Zx.benefit}`, ix = yx ? Mx || !Sx ? "cancel" : "content" : "confirm";
+       }(AP) : null, QP = XP && (0, wP.e)(lP.e.id, Date.now()), CP = `rankBenefitPopup:${AP.benefit}`, MP = XP ? KP || !QP ? "cancel" : "content" : "confirm";
```

#### 9. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L59` → after: `L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/225.js#L59) · [Before (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/225.js#L59)

```diff
-         Wx ? Bx() : ((0, wx.u)(Kx), Bx(), async function(xx, px) {
+         kP ? mP() : ((0, vP.q)(FP), mP(), async function(PP, JP) {
```

#### 10. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L62-L63` → after: `L62-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L62-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/225.js#L62-L63) · [Before (L62-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/225.js#L62-L63)

```diff
-             const gx = bx.k.id,
-               Zx = await (0, vx.h)(gx, null, xx, px);
+             const RP = SP.l.id,
+               AP = await (0, LP.e)(RP, null, PP, JP);
```

#### 11. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L66` → after: `L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/225.js#L66) · [Before (L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/225.js#L66)

```diff
-             if (null !== Px) return Px === Fx.c.rankTierNotSold && (0, Cx.d)(gx), void lx.NotificationProvider.showAlertPopup({
+             if (null !== fP) return fP === GP.b.rankTierNotSold && (0, iP.d)(RP), void zP.NotificationProvider.showAlertPopup({
```

#### 12. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L74` → after: `L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/225.js#L74) · [Before (L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/225.js#L74)

```diff
-             }), (0, Hx.d)(gx)
+             }), (0, WP.b)(RP)
```

#### 13. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L76` → after: `L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/225.js#L76) · [Before (L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/225.js#L76)

```diff
-             Wx = !1, (0, wx.q)(Kx)
+             kP = !1, (0, vP.p)(FP)
```

#### 14. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L79` → after: `L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/225.js#L79) · [Before (L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/225.js#L79)

```diff
-           (0, Tx.v)(Zx.benefit, "rankBenefitPopup"), (0, ax.e)(xx, px)
+           (0, YP.m)(AP.benefit, "rankBenefitPopup"), (0, jP.e)(PP, JP)
```

#### 15. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L84` → after: `L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/225.js#L84) · [Before (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/225.js#L84)

```diff
-       }), [Jx, Bx]), (0, Dx.jsxs)(cx.h, {
+       }), [NP, mP]), (0, oP.jsxs)(xP.j, {
```

#### 16. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L87` → after: `L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/225.js#L87) · [Before (L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/225.js#L87)

```diff
-         subtitle: yx ? Zx.textKey : null !== (gx = Zx.textKeyNoPurchase) && void 0 !== gx ? gx : Zx.textKey,
+         subtitle: XP ? AP.textKey : null !== (RP = AP.textKeyNoPurchase) && void 0 !== RP ? RP : AP.textKey,
```

#### 17. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L105` → after: `L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/225.js#L105) · [Before (L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/225.js#L105)

```diff
-             Bx(), (0, Tx.v)(Zx.benefit, "rankBenefitPopup")
+             mP(), (0, YP.m)(AP.benefit, "rankBenefitPopup")
```

#### 18. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L109` → after: `L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/225.js#L109) · [Before (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/225.js#L109)

```diff
-         children: [(0, Dx.jsx)(Lx.c, {
+         children: [(0, oP.jsx)(aP.d, {
```

#### 19. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L123` → after: `L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/225.js#L123) · [Before (L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/225.js#L123)

```diff
-           children: [(0, Dx.jsx)(hx.b, {
+           children: [(0, oP.jsx)(DP.e, {
```

#### 20. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L129-L131` → after: `L129-L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L129-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/225.js#L129-L131) · [Before (L129-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/225.js#L129-L131)

```diff
-             children: (0, Dx.jsx)(nx.e, {
-               days: bx.k.product.days,
-               price: bx.k.price,
+             children: (0, oP.jsx)(TP.b, {
+               days: SP.l.product.days,
+               price: SP.l.price,
```

#### 21. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L136` → after: `L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/225.js#L136) · [Before (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/225.js#L136)

```diff
-             children: (0, Dx.jsxs)(Yx.j, {
+             children: (0, oP.jsxs)(ZP.f, {
```

#### 22. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L147` → after: `L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/225.js#L147) · [Before (L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/225.js#L147)

```diff
-                   days: bx.k.product.days
+                   days: SP.l.product.days
```

#### 23. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L151-L152` → after: `L151-L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L151-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/225.js#L151-L152) · [Before (L151-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/225.js#L151-L152)

```diff
-                 children: ["\xb7", (0, Dx.jsx)(dx.d, {
-                   amount: bx.k.price
+                 children: ["\xb7", (0, oP.jsx)(HP.c, {
+                   amount: SP.l.price
```

#### 24. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L174` → after: `L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/225.js#L174) · [Before (L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/225.js#L174)

```diff
-         Xx.d.addMessage({
+         rP.b.addMessage({
```

#### 25. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L177` → after: `L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/225.js#L177) · [Before (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/225.js#L177)

```diff
-         const gx = null !== (px = ex.d.get("middleTextLower")) && void 0 !== px ? px : "";
+         const RP = null !== (JP = OP.b.get("middleTextLower")) && void 0 !== JP ? JP : "";
```

#### 26. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L179` → after: `L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/225.js#L179) · [Before (L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/225.js#L179)

```diff
-         null !== yx && (clearTimeout(yx.timer), gx === yx.line && (Zx = yx.replaced)), ex.d.apply({
+         null !== XP && (clearTimeout(XP.timer), RP === XP.line && (AP = XP.replaced)), OP.b.apply({
```

#### 27. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L183` → after: `L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/225.js#L183) · [Before (L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/225.js#L183)

```diff
-           yx = null, ex.d.get("middleTextLower") === xx && ex.d.apply({
+           XP = null, OP.b.get("middleTextLower") === PP && OP.b.apply({
```

#### 28. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L186` → after: `L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/225.js#L186) · [Before (L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/225.js#L186)

```diff
-         }), Bx.e);
+         }), mP.g);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/226.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/226.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65)

#### 1. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/226.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/226.js#L4-L7)

```diff
-   40243: (xx, px, gx) => {
-     gx.d(px, {
-       b: () => Ix,
-       f: () => cx
+   11635: (PP, JP, RP) => {
+     RP.r(JP), RP.d(JP, {
+       openRankBenefitPopup: () => eP
```

#### 2. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L9-L15` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/226.js#L8) · [Before (L9-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/226.js#L9-L15)

```diff
-     var Zx = gx(74),
-       Px = gx(1764),
-       Ux = gx(2473),
-       bx = gx(40234),
-       Fx = gx(11072),
-       fx = gx(757),
-       zx = gx(1352),
+     var AP = RP(1337),
```

#### 3. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L17-L18` → after: `L10-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L10-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/226.js#L10-L42) · [Before (L17-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/226.js#L17-L18)

```diff
-       sx = gx(1526);
-     const ax = [wx()];
+       sP = RP(71),
+       SP = RP(3782),
+       GP = RP(4275),
+       lP = RP(741),
+       wP = RP(1925),
+       IP = RP(1826),
+       gP = RP(2492),
+       jP = RP(4391),
+       vP = RP(1548),
+       yP = RP(1442),
+       zP = RP(1658),
+       pP = RP(4214),
+       xP = RP(1664),
+       LP = RP(4278),
+       HP = RP(3825),
+       ZP = RP(1784),
+ ... (17 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L20-L26` → after: `L44-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L44-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/226.js#L44-L80) · [Before (L20-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/226.js#L20-L26)

```diff
-     function wx() {
-       return {
-         source: null,
-         direction: null,
-         o9: null,
-         timeout: void 0,
-         writtenAngle: null
+     function qP(PP) {
+       var JP, RP;
+       let {
+         popup: AP,
+         closePopup: mP
+       } = PP;
+       const {
+         t: OP
+       } = (0, yP.A)(), {
+         userContext: rP
+       } = (0, nP.e)(), XP = (0, hP.e)(), NP = rP.getPlayerRanks().includes(lP.e.rank), qP = (0, sP.useRef)(NP), [eP, dP] = (0, sP.useState)(gP.subscriptionsSold), KP = XP && (0, gP.subscriptionsSold)() && eP, BP = null !== (JP = AP.noteKey) && void 0 !== JP ? JP : XP ? function(P … [truncated]
+         return "homes" !== PP.benefit ? null : "rankBenefit:homeLockedTitle" === PP.titleKey ? "rankBenefit:homeLockedHint" : PP.lapsed ? "rankBenefit:homesOverHint" : "rankBenefit:homesHint"
+       }(AP) : null, QP = XP && (0, wP.e)(lP.e.id, Date.now()), CP = `rankBenefitPopup:${AP.benefit}`, MP = XP ? KP || !QP ? "cancel" : "content" : "confirm";
+ 
+       function UP() {
+         kP ? mP() : ((0, vP.q)(FP), mP(), async function(PP, JP) {
+ ... (21 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L31-L71` → after: `L162-L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L162-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/226.js#L162-L169) · [Before (L31-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/226.js#L31-L71)

```diff
-       return ax.find((px => null !== px.source && px.source === xx))
-     }
- 
-     function lx(xx) {
-       clearTimeout(xx.timeout), xx.source = null, xx.direction = null, xx.writtenAngle = null, xx.o9 && (xx.o9.style.rotate = "")
-     }
-     const Ix = (0, Zx.memo)((function() {
-       const [, xx] = (0, Zx.useReducer)((xx => xx + 1), 0);
-       return (0, Px.g)("damagedByOtherPlayer", (px => {
-         let {
-           Og: gx,
-           direction: Zx
-         } = px;
-         const Px = gx || "nonDirectional",
-           Ux = function(xx) {
-             var px;
- ... (25 more removed lines; see GitHub link above)
+       const JP = function(PP, JP, RP) {
+         return null !== JP || PP.onlyWhereSold && !RP() ? void 0 !== PP.limitLine && JP !== PP.benefit ? {
+           kind: "line",
+           line: PP.limitLine
+         } : {
+           kind: "drop"
+         } : {
+           kind: "open"
```

#### 6. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L73-L81` → after: `L171-L184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L171-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/226.js#L171-L184) · [Before (L73-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/226.js#L73-L81)

```diff
-       }), []), (0, sx.jsx)("div", {
-         className: "DirectionalDamage",
-         children: ax.map(((xx, px) => (0, sx.jsx)("div", {
-           ref: px => {
-             xx.o9 = px
-           },
-           className: kx()("DamageIndicator", {
-             DamageIndicatorFullCircle: (0, fx.P)(xx.direction),
-             DamageIndicatorIdle: null === xx.source
+       }(PP, NP, hP.c);
+       if ("open" !== JP.kind) return void("line" === JP.kind && function(PP) {
+         var JP;
+         rP.b.addMessage({
+           content: [PP]
+         });
+         const RP = null !== (JP = OP.b.get("middleTextLower")) && void 0 !== JP ? JP : "";
+         let AP = RP;
+         null !== XP && (clearTimeout(XP.timer), RP === XP.line && (AP = XP.replaced)), OP.b.apply({
+           middleTextLower: PP
+         });
+         const fP = setTimeout((() => {
+           XP = null, OP.b.get("middleTextLower") === PP && OP.b.apply({
+             middleTextLower: AP
```

#### 7. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L83-L242` → after: `L186-L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L186-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/226.js#L186-L204) · [Before (L83-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/226.js#L83-L242)

```diff
-         }, px)))
-       })
-     }));
- 
-     function cx(xx) {
-       for (const px of ax) {
-         if (null === px.source || (0, fx.P)(px.direction)) continue;
-         const gx = px.direction - xx;
-         gx !== px.writtenAngle && (px.writtenAngle = gx, px.o9.style.rotate = `${gx}rad`)
-       }
-     }
-   },
-   40245: (xx, px, gx) => {
-     gx.d(px, {
-       d: () => Cx,
-       g: () => Lx
- ... (144 more removed lines; see GitHub link above)
+         }), mP.g);
+         XP = {
+           line: PP,
+           replaced: AP,
+           timer: fP
+         }
+       }(JP.line));
+       NP = PP.benefit, (0, IP.reportAnalyticsClick)({
+         id: "rank_benefit.shown",
+         value: PP.benefit
+       });
+       zP.NotificationProvider.showCustomPopup({
+         body: JP => (0, oP.jsx)(qP, {
+           popup: PP,
+           closePopup: JP
+         }),
+ ... (3 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/227.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/227.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2c)

#### 1. `bundles/bloxd.io/chunks/js/227.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/227.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/227.js#L4)

```diff
-   11772: (xx, px, gx) => {
+   40539: (PP, JP, RP) => {
```

#### 2. `bundles/bloxd.io/chunks/js/227.js` (Changed code · before: `L9-L1514` → after: `L9-L751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2cR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2c) · [After (L9-L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/227.js#L9-L751) · [Before (L9-L1514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/227.js#L9-L1514)

```diff
-     var Zx = gx(11705);
-     const Px = "Air",
-       Ux = Object.freeze(new Zx.e(Px, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
-   },
-   29297: xx => {
-     xx.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAACACAYAAADDPmHLAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAD4klEQVR4nO3cP2vbQBjH8XtLImAInfJ69BYCnavhtu7JkrG0Htq0Y7cOHprF4GaonyaBppChUApdrsSxXdfoz8kn+bmzvsMPDInlR/d8bP07yWT20jTEJR7TQVwENfSSfay8dgBgAQAACwAAWAAAwAIAABYAALAAMAB4 … [truncated]
-   },
-   35766: xx => {
-     xx.exports = "data:model/gltf-binary;base64,Z2xURgIAAADsSwAAtDQAAEpTT057ImFzc2V0Ijp7ImdlbmVyYXRvciI6ImdsVEYtVHJhbnNmb3JtIHY0LjMuMCIsInZlcnNpb24iOiIyLjAifSwiYWNjZXNzb3JzIjpbeyJ0eXBlIjoiU0NBTEFSIiwiY29tcG9uZW50VHlwZSI6NTEyMywiY291bnQiOjM2fSx7InR5cGUiOiJWRUMzIiwiY29tcG9uZW50VHlw … [truncated]
-   },
-   35769: xx => {
-     xx.exports = "data:model/gltf-binary;base64,Z2xURgIAAABkWAAACBEAAEpTT057ImFzc2V0Ijp7ImdlbmVyYXRvciI6ImdsVEYtVHJhbnNmb3JtIHY0LjMuMCIsInZlcnNpb24iOiIyLjAifSwiZXh0cmFzIjp7ImJsb3hkQnVpbGRIYXNoIjoiZDk5YzM4OTQifSwiYWNjZXNzb3JzIjpbeyJ0eXBlIjoiU0NBTEFSIiwiY29tcG9uZW50VHlwZSI6NTEyNSwi … [truncated]
-   },
-   29303: xx => {
-     xx.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAACACAYAAADDPmHLAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAD4klEQVR4nO3cP2vbQBjH8XtLImAInfJ69BYCnavhtu7JkrG0Htq0Y7cOHprF4GaonyaBppChUApdrsSxXdfoz8kn+bmzvsMPDInlR/d8bP07yWT20jTEJR7TQVwENfSSfay8dgBgAQAACwAAWAAAwAIAABYAALAAMAB4 … [truncated]
-   },
- ... (1490 more removed lines; see GitHub link above)
+     var AP = RP(71),
+       fP = RP(1781),
+       sP = RP(2460),
+       SP = RP(40535),
+       GP = RP(11063),
+       lP = RP(766),
+       wP = RP(1337),
+       IP = RP.n(wP),
+       gP = RP(1536);
+     const jP = [vP()];
+ 
+     function vP() {
+       return {
+         source: null,
+         direction: null,
+         p_: null,
+ ... (727 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/228.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/228.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba)

#### 1. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L4-L13` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/228.js#L4) · [Before (L4-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/228.js#L4-L13)

```diff
-   36723: (xx, px, gx) => {
-     gx.r(px), gx.d(px, {
-       FORMER_BLOCK_IMAGE_NAMES: () => Zx.d,
-       textureAnimationData: () => Px.s,
-       textureNameToIndex: () => Px.v
-     });
-     var Zx = gx(36729),
-       Px = gx(11659)
-   },
-   11772: (xx, px, gx) => {
+   11763: (PP, JP, RP) => {
```

#### 2. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L16` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/228.js#L7) · [Before (L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/228.js#L16)

```diff
-       g: () => Ux
+       i: () => sP
```

#### 3. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L18` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/228.js#L9) · [Before (L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/228.js#L18)

```diff
-     var Zx = gx(11705);
+     var AP = RP(11693);
```

#### 4. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L20` → after: `L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/228.js#L11) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/228.js#L20)

```diff
-       Ux = Object.freeze(new Zx.e(Px, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
+       sP = Object.freeze(new AP.f(fP, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
```

#### 5. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L22-L32` → after: `L13-L1514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L13-L1514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/228.js#L13-L1514) · [Before (L22-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/228.js#L22-L32)

```diff
-   36729: (xx, px, gx) => {
-     gx.d(px, {
-       d: () => Zx,
-       g: () => Px
-     });
-     const Zx = new Map(["graphite", "football", "torch", "torch_blue", "torch_cyan", "torch_green", "torch_orange", "torch_purple", "torch_red"].map((xx => [xx, `${xx}_block`])));
- 
-     function Px(xx) {
-       var px;
-       return null !== (px = Zx.get(xx)) && void 0 !== px ? px : xx
-     }
+   29509: PP => {
+     PP.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAACACAYAAADDPmHLAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAD4klEQVR4nO3cP2vbQBjH8XtLImAInfJ69BYCnavhtu7JkrG0Htq0Y7cOHprF4GaonyaBppChUApdrsSxXdfoz8kn+bmzvsMPDInlR/d8bP07yWT20jTEJR7TQVwENfSSfay8dgBgAQAACwAAWAAAwAIAABYAALAAMAB4 … [truncated]
+   },
+   35923: PP => {
+     PP.exports = "data:model/gltf-binary;base64,Z2xURgIAAADsSwAAtDQAAEpTT057ImFzc2V0Ijp7ImdlbmVyYXRvciI6ImdsVEYtVHJhbnNmb3JtIHY0LjMuMCIsInZlcnNpb24iOiIyLjAifSwiYWNjZXNzb3JzIjpbeyJ0eXBlIjoiU0NBTEFSIiwiY29tcG9uZW50VHlwZSI6NTEyMywiY291bnQiOjM2fSx7InR5cGUiOiJWRUMzIiwiY29tcG9uZW50VHlw … [truncated]
+   },
+   35932: PP => {
+     PP.exports = "data:model/gltf-binary;base64,Z2xURgIAAABkWAAACBEAAEpTT057ImFzc2V0Ijp7ImdlbmVyYXRvciI6ImdsVEYtVHJhbnNmb3JtIHY0LjMuMCIsInZlcnNpb24iOiIyLjAifSwiZXh0cmFzIjp7ImJsb3hkQnVpbGRIYXNoIjoiZDk5YzM4OTQifSwiYWNjZXNzb3JzIjpbeyJ0eXBlIjoiU0NBTEFSIiwiY29tcG9uZW50VHlwZSI6NTEyNSwi … [truncated]
+   },
+   29512: PP => {
+     PP.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAACACAYAAADDPmHLAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAD4klEQVR4nO3cP2vbQBjH8XtLImAInfJ69BYCnavhtu7JkrG0Htq0Y7cOHprF4GaonyaBppChUApdrsSxXdfoz8kn+bmzvsMPDInlR/d8bP07yWT20jTEJR7TQVwENfSSfay8dgBgAQAACwAAWAAAwAIAABYAALAAMAB4 … [truncated]
+   },
+   29520: PP => {
+     PP.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAACACAYAAADDPmHLAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAHHUlEQVR4nO3dP2vkRhgGcDX7YVxsYzfTuDl3Smdz1ZKwgnQGE8xyMTHxBULOcezjmgSTS2PwQbKBI80Rc+Ai5AO4MiFNiu2uSLmFmzBBy84yO9Y7mpFmpJHmKZ7Ca2lW0vx2RtLoTzJ+up+IDDc2a0Uuy2V56ZNdJ2Fb … [truncated]
+   },
+   35934: PP => {
+ ... (1486 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/229.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/229.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0)

#### 1. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L4-L5` → after: `L4-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L4-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/229.js#L4-L27) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/229.js#L4-L5)

```diff
-   41345: (xx, px, gx) => {
-     var Zx = gx(41351);
+   36869: (PP, JP, RP) => {
+     RP.r(JP), RP.d(JP, {
+       FORMER_BLOCK_IMAGE_NAMES: () => AP.c,
+       textureAnimationData: () => fP.s,
+       textureNameToIndex: () => fP.v
+     });
+     var AP = RP(36872),
+       fP = RP(11649)
+   },
+   11763: (PP, JP, RP) => {
+     RP.d(JP, {
+       e: () => fP,
+       i: () => sP
+     });
+     var AP = RP(11693);
+     const fP = "Air",
+ ... (8 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L8-L12` → after: `L30-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/229.js#L30-L31) · [Before (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/229.js#L8-L12)

```diff
-       for (var px, gx, Px = 0, Ux = xx.length, bx = 0; bx < xx.length;) {
-         for (px = xx[bx], gx = 0; bx < Ux && xx[bx] === px;) ++bx, ++gx;
-         Px += Zx.log2(gx) / 7 | 0, Px += Zx.log2(px >>> 0) / 7 | 0, Px += 2
-       }
-       return Px
+       var JP;
+       return null !== (JP = AP.get(PP)) && void 0 !== JP ? JP : PP
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/230.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/230.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26)

#### 1. `bundles/bloxd.io/chunks/js/230.js` (Changed code · before: `L4-L7` → after: `L4-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26) · [After (L4-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/230.js#L4-L95) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/230.js#L4-L7)

```diff
-   44972: (xx, px, gx) => {
-     gx.d(px, {
-       c: () => Ux,
-       e: () => bx
+   41657: (PP, JP, RP) => {
+     var AP = RP(41661);
+ 
+     function fP(PP) {
+       for (var JP, RP, fP = 0, sP = PP.length, SP = 0; SP < PP.length;) {
+         for (JP = PP[SP], RP = 0; SP < sP && PP[SP] === JP;) ++SP, ++RP;
+         fP += AP.log2(RP) / 7 | 0, fP += AP.log2(JP >>> 0) / 7 | 0, fP += 2
+       }
+       return fP
+     }
+     JP.size = fP, JP.encode = function(PP, JP) {
+       JP || (JP = new Uint8Array(fP(PP)));
+       for (var RP, AP, sP = 0, SP = JP.length, GP = 0; GP < PP.length;) {
+         for (RP = PP[GP], AP = 0; GP < PP.length && PP[GP] === RP;) ++GP, ++AP;
+         for (; sP < SP && AP >= 128;) JP[sP++] = 128 + (127 & AP), AP >>>= 7;
+         if (sP >= SP) throw new Error("RLE buffer overflow");
+ ... (76 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/230.js` (Changed code · before: `L9-L10` → after: `L97-L310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26R97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26) · [After (L97-L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/230.js#L97-L310) · [Before (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/230.js#L9-L10)

```diff
-     var Zx = gx(2414);
-     let Px = !1;
+     var AP = RP(3135),
+       fP = RP.n(AP),
+       sP = RP(3082),
+       SP = RP(41657),
+       GP = RP(898),
+       lP = RP(11649),
+       wP = RP(43649);
+     const IP = [{
+         name: "x",
+         type: "int"
+       }, {
+         name: "y",
+         type: "int"
+       }, {
+         name: "z",
+         type: "int"
+ ... (198 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/230.js` (Changed code · before: `L13-L20` → after: `L313-L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26R313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26) · [After (L313-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/230.js#L313-L318) · [Before (L13-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/230.js#L13-L20)

```diff
-       Px = !0
-     }
- 
-     function bx() {
-       Px && (Px = !1, (0, Zx.b)())
-     }
-   },
-   44806: (xx, px, gx) => {
+       return new Promise((PP => {
+         setTimeout(PP, 0)
+       }))
+     }
+   },
+   43649: (PP, JP, RP) => {
```

#### 4. `bundles/bloxd.io/chunks/js/230.js` (Changed code · before: `L221-L257` → after: `L322-L323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26R322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26) · [After (L322-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/230.js#L322-L323) · [Before (L221-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/230.js#L221-L257)

```diff
-     var Zx = gx(44670),
-       Px = gx(39550);
- 
-     function Ux(xx) {
-       if (xx.queries.drawCensus() < Zx.qb.BYTES) return null;
-       const px = xx.memoryData(xx.scratch(), Zx.qb.BYTES, 4, "the draw census");
-       return null === px ? null : {
-         terrainOpaque: Zx.qb.terrainOpaque(px, 0),
-         terrainTransparent: Zx.qb.terrainTransparent(px, 0),
-         terrainPack: Zx.qb.terrainPack(px, 0),
-         earthSky: Zx.qb.earthSky(px, 0),
-         skyMeshes: Zx.qb.skyMeshes(px, 0),
-         regular: Zx.qb.regular(px, 0),
-         thin: Zx.qb.thin(px, 0),
-         line: Zx.qb.line(px, 0),
-         text: Zx.qb.text(px, 0),
- ... (21 more removed lines; see GitHub link above)
+     var AP = RP(43656);
+     async function fP() {
```

#### 5. `bundles/bloxd.io/chunks/js/230.js` (Changed code · before: `L259-L887` → after: `L325-L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26R325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26) · [After (L325-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/230.js#L325-L330) · [Before (L259-L887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/230.js#L259-L887)

```diff
-         terrainOpaque: px,
-         terrainTransparent: gx,
-         earthSky: Zx,
-         skyMeshes: Px,
-         regular: Ux,
-         thin: bx,
-         line: Fx,
-         text: fx,
-         particles: zx
-       } = xx;
-       return px + gx + Zx + Px + Ux + bx + Fx + fx + zx
-     }
- 
-     function Fx() {
-       const xx = (0, Px.f)();
-       return !0 === (null === xx || void 0 === xx ? void 0 : xx.isCoreRunning) ? function(xx) {
- ... (613 more removed lines; see GitHub link above)
+         averageColors: PP
+       } = await RP.e(263).then((() => RP(37343)));
+       return new AP.e(PP)
+     }
+   },
+   43656: (PP, JP, RP) => {
```

#### 6. `bundles/bloxd.io/chunks/js/230.js` (Changed code · before: `L892` → after: `L335-L376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26R335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26) · [After (L335-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/230.js#L335-L376) · [Before (L892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/230.js#L892)

```diff
-     var Zx = gx(11705);
+     var AP = RP(11649);
+     const fP = {
+         Water: [63, 118, 228],
+         Lava: [232, 110, 30]
+       },
+       sP = [150, 150, 150],
+       SP = -2147483648;
+     class GP {
+       constructor(PP) {
+         this.averages = PP, this.byId = new Map
+       }
+       get(PP) {
+         var JP, RP, SP, GP, lP;
+         const wP = this.byId.get(PP);
+         if (void 0 !== wP) return wP;
+         const IP = null !== (JP = null === (RP = AP.f[PP]) || void 0 === RP ? void 0 : RP.name) && void 0 !== JP ? JP : "",
+ ... (26 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/230.js` (Changed code · before: `L894-L956` → after: `L378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26R378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26) · [After (L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/230.js#L378) · [Before (L894-L956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/230.js#L894-L956)

```diff
-       Ux = Object.freeze(new Zx.e(Px, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
-   },
-   42741: (xx, px, gx) => {
-     gx.d(px, {
-       e: () => Zx
-     });
-     class Zx {
-       constructor() {
-         this.members = new Map
-       }
-       apply(xx) {
-         const px = {
-           added: [],
-           removed: [],
-           settingChanges: []
-         };
- ... (47 more removed lines; see GitHub link above)
+       sP = Object.freeze(new AP.f(fP, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/231.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/231.js` (35 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26)

#### 1. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/231.js#L4-L7) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/231.js#L4-L6)

```diff
-   39743: (xx, px, gx) => {
-     gx.r(px), gx.d(px, {
-       default: () => ap
+   45418: (PP, JP, RP) => {
+     RP.d(JP, {
+       b: () => sP,
+       f: () => SP
```

#### 2. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L8-L39` → after: `L9-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L9-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/231.js#L9-L78) · [Before (L8-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/231.js#L8-L39)

```diff
-     var Zx = gx(74),
-       Px = gx(1855),
-       Ux = gx(488),
-       bx = gx(787),
-       Fx = gx(1953),
-       fx = gx(1498),
-       zx = gx(1870),
-       kx = gx(1834),
-       sx = gx(4716);
-     const ax = {
-       retries: 2,
-       minTimeout: 2e3
-     };
-     var wx = gx(1363),
-       Nx = gx(1946),
-       lx = gx(1369),
- ... (16 more removed lines; see GitHub link above)
+     var AP = RP(2419);
+     let fP = !1;
+ 
+     function sP() {
+       fP = !0
+     }
+ 
+     function SP() {
+       fP && (fP = !1, (0, AP.d)())
+     }
+   },
+   45248: (PP, JP, RP) => {
+     RP.d(JP, {
+       A: () => bP,
+       E: () => FP,
+       G: () => OP,
+ ... (54 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L42-L63` → after: `L81-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L81-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/231.js#L81-L86) · [Before (L42-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/231.js#L42-L63)

```diff
-       let {
-         icon: px,
-         label: gx,
-         value: Zx,
-         tone: Px
-       } = xx;
-       return (0, Xx.jsxs)("div", {
-         className: `PlayerProfileStat PlayerProfileStat--${Px}`,
-         children: [(0, Xx.jsx)(ex.b, {
-           name: px,
-           className: "PlayerProfileStatIcon"
-         }), (0, Xx.jsxs)("div", {
-           className: "PlayerProfileStatText",
-           children: [(0, Xx.jsx)("div", {
-             className: "PlayerProfileStatLabel SmallTextLight",
-             children: gx
- ... (6 more removed lines; see GitHub link above)
+       let JP = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+       if (PP !== TP) {
+         TP = PP;
+         for (const PP of [...aP]) PP(TP);
+         JP && BP()
+       }
```

#### 4. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L73-L84` → after: `L89-L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L89-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/231.js#L89-L105) · [Before (L73-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/231.js#L73-L84)

```diff
-     function Vx(xx, px, gx) {
-       const Zx = [];
-       for (let Px = gx - (0, Jx.o)(gx); Px + Jx.d > px; Px -= Jx.d) {
-         const Ux = [];
-         for (let Zx = Px; Zx < Px + Jx.d; Zx++) Ux.push(Zx < px || Zx > gx ? null : {
-           day: Zx,
-           played: xx.has(Zx)
-         });
-         Zx.push({
-           start: Px,
-           days: Ux
-         })
+     function rP(PP) {
+       return aP.add(PP), () => {
+         aP.delete(PP)
+       }
+     }
+ 
+     function XP() {
+       (0, GP.f)(SP.q.Menu, (0, sP.r)() ? 0 : SP.q.Menu)
+     }
+ 
+     function oP() {
+       HP = !1, ZP = 0, XP(), BP()
+     }
+ 
+     function NP(PP) {
+       return hP.add(PP), () => {
+ ... (1 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L95-L113` → after: `L195-L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L195-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/231.js#L195-L276) · [Before (L95-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/231.js#L95-L113)

```diff
-       return xx instanceof HTMLElement && void 0 !== xx.dataset.day ? {
-         element: xx,
-         day: Number(xx.dataset.day)
-       } : null
-     }
-     const Sx = (0, Zx.memo)((function(xx) {
-         var px, gx, Px, bx;
-         let {
-           playDays: Fx,
-           hidden: fx,
-           extraPlayedDay: zx,
-           visibility: kx,
-           onVisibilityChange: sx,
-           userContext: ax,
-           ownStreak: wx,
-           streakSaveWaitMs: Nx,
- ... (3 more removed lines; see GitHub link above)
+       fP = PP
+     }
+ 
+     function wP() {
+       return fP
+     }
+ 
+     function IP(PP) {
+       sP = PP
+     }
+ 
+     function gP() {
+       return sP
+     }
+ 
+     function jP() {
+ ... (66 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L115-L322` → after: `L278-L339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L278-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/231.js#L278-L339) · [Before (L115-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/231.js#L115-L322)

```diff
-           t: vx,
-           selectedLanguage: dx
-         } = (0, cx.D)(), [Yx, qx] = (0, Zx.useState)("last12Months"), [hx, nx] = (0, Zx.useState)(null), [ox, Lx] = (0, Zx.useState)(null), {
-           played: Tx,
-           lastDay: Cx
-         } = (0, Zx.useMemo)((() => {
-           const xx = new Set((0, Jx.n)(Fx));
-           return null !== zx && xx.add(zx), {
-             played: xx,
-             lastDay: Math.max((0, Jx.k)(), ...xx)
-           }
-         }), [Fx, zx]), Hx = (0, Zx.useMemo)((() => new Set(null === wx || void 0 === wx ? void 0 : wx.savedPlayDays)), [null === wx || void 0 === wx ? void 0 : wx.savedPlayDays]), ex = (0, Zx.useMemo)((() => new Set(null === wx || void 0 === wx ? void 0 : wx.frozenPlayDays)), [nu … [truncated]
-           if (!Sx) return null;
-           const xx = function(xx, px) {
-             let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
-             for (let Zx = px - 1; Zx >= px - gx; Zx--)
- ... (192 more removed lines; see GitHub link above)
+           terrainOpaque: RP,
+           terrainTransparent: AP,
+           terrainPack: fP,
+           earthSky: GP,
+           skyMeshes: lP,
+           regular: wP,
+           thin: IP,
+           line: gP,
+           text: jP,
+           particles: vP
+         } = JP;
+         return [{
+           label: "Drawn",
+           value: `${SP(JP)}`
+         }, {
+           label: "Terrain",
+ ... (46 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L324-L329` → after: `L341-L357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L341-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/231.js#L341-L357) · [Before (L324-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/231.js#L324-L329)

```diff
-       })),
-       ux = ["playDays", "timePlayed", "matchesPlayed"],
-       ix = Jx.t;
-     var rx = gx(1648),
-       mx = gx(39751),
-       Ex = gx(4507);
+       })), (0, wP.k)(GP.M, (PP => {
+         const JP = (0, lP.d)(GP.M, PP);
+         if (!(0, lP.b)(JP)) return;
+         const RP = JP;
+         (0, fP.d)(RP.BJ, jP) && AP.d.remove(RP.QJ)
+       })), (0, wP.f)((() => {
+         AP.d.clear()
+       })), (0, fP.l)((() => {
+         AP.d.clear()
+       })))
+     }
+ 
+     function yP(PP, JP) {
+       AP.d.update(PP, JP), IP.forEach((JP => {
+         JP(PP)
+       }))
+ ... (1 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L331-L334` → after: `L359-L417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L359-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/231.js#L359-L417) · [Before (L331-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/231.js#L331-L334)

```diff
-       playDays: "homePage:profileDaysPlayed",
-       timePlayed: "homePage:profileTimePlayed",
-       matchesPlayed: "homePage:profileMatchesPlayed"
-     };
+       localEffectUpdated: {
+         watch: PP => IP.add(PP)
+       }
+     }
+   },
+   45398: (PP, JP, RP) => {
+     RP.d(JP, {
+       c: () => IP
+     });
+     var AP = RP(6854),
+       fP = RP(6846),
+       sP = RP(45159),
+       SP = RP(45168);
+     const GP = new Set(AP.O),
+       lP = AP.O.map((PP => (new TextEncoder).encode(PP))),
+       wP = new Map;
+ ... (43 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L337-L372` → after: `L420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/231.js#L420) · [Before (L337-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/231.js#L337-L372)

```diff
-       let {
-         privacy: px,
-         setVisibility: gx
-       } = xx;
-       const {
-         t: Px
-       } = (0, cx.D)(), Ux = (0, mx.g)(px), bx = (0, Zx.useMemo)((() => ix.map((xx => ({
-         value: xx,
-         label: Px(Mx[xx])
-       })))), [Px]);
-       return (0, Xx.jsxs)("div", {
-         className: "PromptGenericPopup PlayerProfilePrivacyPopup",
-         children: [(0, Xx.jsx)("div", {
-           className: "PromptGenericPopupTitle SmallTextBold",
-           children: Px("homePage:profilePrivacy")
-         }), (0, Xx.jsx)("div", {
- ... (20 more removed lines; see GitHub link above)
+       return IP[PP]
```

#### 10. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L377-L378` → after: `L512-L516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L512-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/231.js#L512-L516) · [Before (L377-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/231.js#L377-L378)

```diff
-         privacy: px,
-         setVisibility: gx
+         deadEId: JP,
+         killerEId: RP,
+         killerLifeformType: AP,
+         withItem: fP,
+         killstreak: sP
```

#### 11. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L380-L424` → after: `L518-L528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L518-L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/231.js#L518-L528) · [Before (L380-L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/231.js#L380-L424)

```diff
-       const {
-         t: Px
-       } = (0, cx.D)(), Ux = (0, Zx.useMemo)((() => new mx.d), []);
-       (0, Zx.useEffect)((() => {
-         Ux.set(px)
-       }), [Ux, px]);
-       const bx = (0, Zx.useRef)(gx);
-       bx.current = gx;
-       const Fx = (0, Zx.useRef)(null);
-       return (0, Zx.useEffect)((() => () => {
-         var xx;
-         null === (xx = Fx.current) || void 0 === xx || xx.tearDownNotification()
-       }), []), (0, Xx.jsxs)("button", {
-         type: "button",
-         className: "PlayerProfilePrivacyRow",
-         onClick: () => {
- ... (29 more removed lines; see GitHub link above)
+       return {
+         killer: ZP({
+           eId: RP,
+           lifeformType: AP
+         }),
+         victim: ZP({
+           eId: JP
+         }),
+         withItem: fP,
+         killstreak: sP
+       }
```

#### 12. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L427-L480` → after: `L531-L536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L531-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/231.js#L531-L536) · [Before (L427-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/231.js#L427-L480)

```diff
-     function xp(xx, px, gx, Px) {
-       const [Ux, bx] = (0, Zx.useState)(null), [Fx, fx] = (0, Zx.useState)(px);
-       Fx !== px && (fx(px), bx(null));
-       const zx = (0, Zx.useRef)({}),
-         sx = (0, Zx.useRef)(0),
-         ax = (0, Zx.useRef)(null),
-         wx = (0, Zx.useRef)({}),
-         Nx = (0, Zx.useRef)(!0);
-       (0, Zx.useEffect)((() => (Nx.current = !0, () => {
-         Nx.current = !1
-       })), []);
-       const lx = (0, Zx.useCallback)(((xx, px, gx) => {
-           bx((Zx => {
-             const Px = (null === Zx || void 0 === Zx ? void 0 : Zx.userContext) === xx ? Zx.bySection : {};
-             return {
-               userContext: xx,
- ... (38 more removed lines; see GitHub link above)
+     function zP(PP) {
+       let {
+         killer: JP,
+         victim: RP,
+         withItem: AP
+       } = PP;
```

#### 13. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L482-L491` → after: `L538-L541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L538-L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/231.js#L538-L541) · [Before (L482-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/231.js#L482-L491)

```diff
-         privacy: (0, Zx.useMemo)((() => {
-           if (null === gx) return null;
-           const px = {
-               ...gx
-             },
-             Zx = (null === Ux || void 0 === Ux ? void 0 : Ux.userContext) === xx ? Ux.bySection : {};
-           for (const [xx, gx] of Object.entries(Zx)) void 0 !== gx && (px[xx] = gx);
-           return px
-         }), [gx, Ux, xx]),
-         setVisibility: Ix
+         killer: ZP(JP),
+         victim: ZP(RP),
+         withItem: AP,
+         killstreak: 0
```

#### 14. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L508` → after: `L559-L562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L559-L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/231.js#L559-L562) · [Before (L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/231.js#L508)

```diff
-         profile: gx
+         eId: jP,
+         name: vP,
+         colour: yP,
+         lifeformType: zP
```

#### 15. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L510-L519` → after: `L564-L573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L564-L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/231.js#L564-L573) · [Before (L510-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/231.js#L510-L519)

```diff
-       const {
-         t: Zx,
-         selectedLanguage: Px
-       } = (0, cx.D)();
-       let bx = Zx("homePage:profileUnknown");
-       if (gx.lastOnline) {
-         const xx = (0, cx.o)(Px.code, "homePage:profileTimeAgo");
-         bx = Zx("homePage:profileTimeAgo", {
-           time: (0, Ux.bb)(xx, gx.lastOnline, Date.now())
-         })
+       if (void 0 === jP || null === jP || "" === jP) {
+         const PP = vP || null;
+         return {
+           id: null,
+           shownName: PP,
+           lifeformType: null === PP && null !== zP && void 0 !== zP ? zP : null,
+           colour: yP || null,
+           local: !1,
+           realName: null
+         }
```

#### 16. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L521-L551` → after: `L575-L602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L575-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/231.js#L575-L602) · [Before (L521-L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/231.js#L521-L551)

```diff
-       let Fx = Zx("homePage:profileUnknown");
-       gx.accountCreatedAt && (Fx = new Date(gx.accountCreatedAt).toLocaleDateString(void 0, {
-         year: "numeric",
-         month: "short",
-         day: "numeric"
-       }));
-       const fx = null !== (px = gx.matchesPlayed) && void 0 !== px ? px : 0;
-       return (0, Xx.jsxs)("div", {
-         className: "PlayerProfileStats",
-         children: [!0 !== gx.timePlayedHidden && (0, Xx.jsx)(yx, {
-           tone: "indigo",
-           icon: "hourglass",
-           label: Zx("homePage:profileTimePlayed"),
-           value: (0, Pp.d)(gx.totalPlayMinutes)
-         }), (0, Xx.jsx)(yx, {
-           tone: "teal",
- ... (15 more removed lines; see GitHub link above)
+       const pP = String(jP),
+         ZP = null === (JP = (0, wP.h)()) || void 0 === JP ? void 0 : JP.api,
+         nP = void 0 !== ZP && String(ZP.localId) === pP,
+         DP = null !== (RP = gP.i.getName(pP)) && void 0 !== RP ? RP : null,
+         TP = null !== (SP = HP(pP, "hideNameSeed")) && void 0 !== SP ? SP : null;
+       let hP = null === DP ? null : (0, AP.c)(DP, !sP.featureFlags.canSeeRealPlayerNames, TP) || null,
+         aP = null;
+       if (null === hP && void 0 !== ZP) {
+         const PP = ZP.getEntityType(pP);
+         "Player" !== PP && (hP = (0, lP.l)(ZP, +pP) || null), aP = fP.f.includes(PP) ? PP : null
+       }
+       return {
+         id: pP,
+         shownName: hP,
+         lifeformType: null === hP && null !== (GP = null !== (IP = aP) && void 0 !== IP ? IP : zP) && void 0 !== GP ? GP : null,
+         colour: yP || HP(pP, "killfeedColour") || (nP ? xP : LP),
+ ... (12 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L555-L614` → after: `L606-L635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L606-L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/231.js#L606-L635) · [Before (L555-L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/231.js#L555-L614)

```diff
-       var xx, px, gx;
-       const {
-         t: dx
-       } = (0, cx.D)(), Tx = (0, nx.useNavigatePreserveSearch)(), Hx = (0, wx.m)(), {
-         playerName: yx,
-         playerUrlName: Jx
-       } = (0, Px.y)(), Qx = (0, Px.t)(), Kx = (0, bx.g)(Qx.pathname), Wx = Kx && ("urlId" in Kx ? `urlId:${Kx.urlId}` : `name:${Kx.lowerCaseName}`), tx = (0, Zx.useRef)(Wx);
-       tx.current = Wx;
-       const {
-         userContext: Vx,
-         isUserContextUpdating: Mx
-       } = (0, lx.c)(), Gx = (0, Zx.useRef)(null), ux = (0, Zx.useRef)(null), ix = (0, Zx.useRef)(null), rx = (0, Zx.useRef)(!1), mx = (0, Zx.useRef)(null), Ex = (0, Zx.useRef)((0, Ux.sc)(zp)), [jx, Rx] = (0, Zx.useState)((() => {
-         const xx = Kx && Lx.b.peek(Vx, Kx);
-         return xx ? {
-           status: "loaded",
-           profile: xx,
- ... (44 more removed lines; see GitHub link above)
+       aP || (aP = !0, (0, vP.k)(SP.pc.PlayerKilled, (PP => {
+         const JP = (0, jP.f)(PP);
+         (0, jP.b)(JP) && YP((() => yP(JP)))
+       })), (0, vP.k)(SP.pc.CustomKillfeed, (PP => {
+         const JP = (0, jP.f)(PP);
+         (0, jP.b)(JP) && (0, jP.b)(JP.killer) && (0, jP.b)(JP.victim) && YP((() => zP(JP)))
+       })), (0, vP.f)((() => {
+         DP = []
+       })))
+     }
+     const WP = Object.freeze([0, 0, 0]),
+       mP = [0, 0, 0],
+       OP = [0, 0, 0],
+       rP = {
+         kill: {
+           watch(PP) {
+ ... (14 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L631-L633` → after: `L639-L646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L639-L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/231.js#L639-L646) · [Before (L631-L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/231.js#L631-L633)

```diff
-       }), [Mx, Wx, Vx, Pp]);
-       const Np = "loading" === jx.status || jx.playerKey === Wx || "loaded" === jx.status && !!Kx && "urlId" in Kx && jx.profile.urlId === Kx.urlId ? jx : {
-           status: "loading"
+       },
+       XP = {
+         localPos() {
+           const PP = (0, wP.h)();
+           if (null === PP) return WP;
+           const JP = PP.api.apiView;
+           for (let RP = 0; RP < 3; RP++) mP[RP] = GP.t.localPos(JP, 0, RP);
+           return mP
```

#### 19. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L635-L702` → after: `L648-L652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L648-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/231.js#L648-L652) · [Before (L635-L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/231.js#L635-L702)

```diff
-         lp = "loaded" === Np.status ? Np.profile : null,
-         Ip = "loading" === Np.status ? null : function(xx) {
-           if ("loaded" === xx.status) {
-             const {
-               profile: px
-             } = xx;
-             return (0, zx.W)({
-               urlId: px.urlId,
-               name: px.player.name,
-               ranks: px.player.ranks,
-               socialLinks: px.socialLinks
-             })
-           }
-           return "notFound" === xx.status ? (0, zx.gb)() : null
-         }(Np),
-         cp = null !== lp && void 0 !== lp && lp.urlId ? (0, bx.k)({
- ... (52 more removed lines; see GitHub link above)
+         targetedBlockPos() {
+           const PP = (0, wP.h)();
+           if (null === PP || GP.t.targetBlockId(PP.api.apiView, 0) === GP._c) return null;
+           for (let JP = 0; JP < 3; JP++) OP[JP] = GP.t.targetBlock(PP.api.apiView, 0, JP);
+           return OP
```

#### 20. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L704-L828` → after: `L654-L688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L654-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/231.js#L654-L688) · [Before (L704-L828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/231.js#L704-L828)

```diff
-       }), [lp, Cp]), (0, Xx.jsxs)("div", {
-         className: Bx()("PlayerProfile", {
-           PlayerProfilePortrait: Hx
-         }),
-         children: [Ip && (0, Xx.jsx)(Fx.b, {
-           meta: Ip
-         }), (0, Xx.jsxs)("div", {
-           className: "PlayerProfileBackgroundContainer",
-           children: [vp && (0, Xx.jsx)(vp, {}), !vp && (0, Xx.jsx)("div", {
-             className: "PlayerProfileBackground",
-             style: {
-               backgroundImage: `url(${Ex.current})`
-             }
-           })]
-         }), (0, Xx.jsxs)("div", {
-           className: "PlayerProfileHeader",
- ... (109 more removed lines; see GitHub link above)
+       }
+   },
+   45144: (PP, JP, RP) => {
+     RP.d(JP, {
+       e: () => wP,
+       h: () => lP,
+       l: () => GP
+     });
+     var AP = RP(1509),
+       fP = RP(45122);
+     const sP = new TextDecoder,
+       SP = new TextEncoder;
+ 
+     function GP(PP, JP) {
+       const RP = PP.queries.entityName(JP);
+       if (RP === fP.Gc) return;
+ ... (19 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L831` → after: `L691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/231.js#L691) · [Before (L831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/231.js#L831)

```diff
-   36814: (xx, px, gx) => {
+   45128: (PP, JP, RP) => {
```

#### 22. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L833` → after: `L693-L716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L693-L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/231.js#L693-L716) · [Before (L833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/231.js#L833)

```diff
-       d: () => Ix
+       A: () => NP,
+       E: () => iP,
+       F: () => aP,
+       H: () => TP,
+       K: () => mP,
+       L: () => ZP,
+       P: () => nP,
+       Q: () => pP,
+       R: () => YP,
+       V: () => rP,
+       Y: () => yP,
+       _: () => cP,
+       cb: () => LP,
+       e: () => fP,
+       fb: () => xP,
+       gb: () => HP,
+ ... (8 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L835-L844` → after: `L718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/231.js#L718) · [Before (L835-L844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/231.js#L835-L844)

```diff
-     var Zx = gx(1352),
-       Px = gx.n(Zx),
-       Ux = gx(6216),
-       bx = gx(1429),
-       Fx = gx(1693),
-       fx = gx(1770),
-       zx = gx(1834),
-       kx = gx(1648),
-       sx = gx(4018),
-       ax = gx(1526);
+     var AP = RP(3547);
```

#### 24. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L846-L870` → after: `L720-L747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L720-L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/231.js#L720-L747) · [Before (L846-L870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/231.js#L846-L870)

```diff
-       youtube: {
-         icon: "youtube",
-         color: "#FF0033",
-         name: "YouTube"
-       },
-       tiktok: {
-         icon: "tiktok",
-         color: "#0F0F0F",
-         name: "TikTok"
-       },
-       instagram: {
-         icon: "instagram",
-         color: "#E1306C",
-         name: "Instagram"
-       },
-       twitter: {
- ... (9 more removed lines; see GitHub link above)
+       Chat: 49,
+       UiRequestResponded: 91,
+       CodeCollab: 89,
+       SetCustomLobbyBlock: 60,
+       UpdateBook: 56,
+       UpdateBoard: 33,
+       UpdateMyCosmetic: 45,
+       PlayEmote: 90,
+       ReqDiscordReportKey: 9,
+       UserReport: 11,
+       LobbyReport: 12,
+       CustomGameReport: 13,
+       IgnoreUser: 34,
+       ShopMenuChanged: 26,
+       GeneralCookieSet: 72,
+       CompleteTask: 69,
+ ... (12 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L874-L888` → after: `L755-L760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L755-L760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/231.js#L755-L760) · [Before (L874-L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/231.js#L874-L888)

```diff
-       let {
-         platform: px
-       } = xx;
-       const gx = "youtube" === px;
-       return (0, ax.jsxs)("span", {
-         className: Px()("PlayerProfileSocialLinkIcon", {
-           PlayerProfileSocialLinkIconYoutube: gx
-         }),
-         children: [gx && (0, ax.jsx)(sx.e, {
-           variant: "white"
-         }), !gx && (0, ax.jsx)(Fx.b, {
-           name: wx[px].icon,
-           kit: "brands"
-         })]
-       })
+       if ("string" !== typeof PP) return PP;
+       for (let JP = 0; JP < PP.length; JP++) {
+         const RP = PP.charCodeAt(JP);
+         if (RP >= 55296 && RP <= 57343) return lP.decode(GP.encode(PP))
+       }
+       return PP
```

#### 26. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L892-L902` → after: `L766-L768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L766-L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/231.js#L766-L768) · [Before (L892-L902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/231.js#L892-L902)

```diff
-       let {
-         platform: px,
-         link: gx,
-         editable: Zx,
-         userContext: Px,
-         onLinksUpdated: sx
-       } = xx;
-       const {
-         t: lx
-       } = (0, bx.D)(), Ix = wx[px];
-       if (!gx && !Zx) return null;
+       return PP
+     }
+     let IP;
```

#### 27. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L904-L999` → after: `L770-L771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L770-L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/231.js#L770-L771) · [Before (L904-L999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/231.js#L904-L999)

```diff
-       function cx() {
-         var xx;
-         if (!Px || !sx) return;
-         kx.NotificationProvider.showInputPopup({
-           title: "homePage:profileSocialLinkEditTitle",
-           textOpts: {
-             title: {
-               platform: Ix.name
-             }
-           },
-           prefixText: Ux.t[px],
-           placeholderText: "playBloxd",
-           initialValue: null !== (xx = null === gx || void 0 === gx ? void 0 : gx.handle) && void 0 !== xx ? xx : "",
-           maxLength: 30,
-           submitText: "general:save",
-           secondaryButtonText: gx ? "general:remove" : void 0
- ... (80 more removed lines; see GitHub link above)
+     function gP(PP) {
+       return null === PP || "object" !== typeof PP ? PP : [SP(PP.policy), SP(PP.RI)]
```

#### 28. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L1003-L1024` → after: `L775-L884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L775-L884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/231.js#L775-L884) · [Before (L1003-L1024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/231.js#L1003-L1024)

```diff
-       let {
-         socialLinks: px,
-         editable: gx = !1,
-         userContext: Zx,
-         onLinksUpdated: Px
-       } = xx;
-       if (!gx && 0 === px.length) return null;
-       const bx = new Map(px.map((xx => [xx.platform, xx]))),
-         Fx = gx ? Ux.p : px.map((xx => xx.platform));
-       return (0, ax.jsx)("div", {
-         className: "PlayerProfileSocialLinks",
-         children: (0, ax.jsx)("div", {
-           className: "PlayerProfileSocialLinksList",
-           children: Fx.map((xx => (0, ax.jsx)(lx, {
-             platform: xx,
-             link: bx.get(xx),
- ... (6 more removed lines; see GitHub link above)
+       return null === PP || "object" !== typeof PP ? PP : [sP(PP.Ks, wP), sP(PP.jG, wP)]
+     }
+ 
+     function vP(PP) {
+       return null === (JP = PP) || "object" !== typeof JP ? JP : [SP(JP.GI), SP(JP.lI)];
+       var JP
+     }
+ 
+     function yP(PP) {
+       return null === (JP = PP) || "object" !== typeof JP ? JP : [JP.id, JP.VG];
+       var JP
+     }
+ 
+     function zP(PP) {
+       return null === (JP = PP) || "object" !== typeof JP ? JP : [JP.vR, SP(JP.yR), JP.zR, SP(JP.LR), JP.DR, JP.hR, JP.LI, SP(JP.HI), SP(JP.ZI)];
+       var JP
+ ... (94 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L1027` → after: `L887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/231.js#L887) · [Before (L1027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/231.js#L1027)

```diff
-   39751: (xx, px, gx) => {
+   11763: (PP, JP, RP) => {
```

#### 30. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L1029-L1030` → after: `L889-L898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L889-L898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/231.js#L889-L898) · [Before (L1029-L1030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/231.js#L1029-L1030)

```diff
-       d: () => Px,
-       g: () => Ux
+       e: () => fP,
+       i: () => sP
+     });
+     var AP = RP(11693);
+     const fP = "Air",
+       sP = Object.freeze(new AP.f(fP, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
+   },
+   43070: (PP, JP, RP) => {
+     RP.d(JP, {
+       e: () => AP
```

#### 31. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L1035` → after: `L902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/231.js#L902) · [Before (L1035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/231.js#L1035)

```diff
-         this.value = null, this.listeners = new Set
+         this.members = new Map
```

#### 32. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L1037-L1040` → after: `L904-L923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L904-L923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/231.js#L904-L923) · [Before (L1037-L1040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/231.js#L1037-L1040)

```diff
-       set(xx) {
-         if (xx !== this.value) {
-           this.value = xx;
-           for (const xx of this.listeners) xx()
+       apply(PP) {
+         const JP = {
+           added: [],
+           removed: [],
+           settingChanges: []
+         };
+         for (const AP of PP.GP) {
+           let PP = this.members.get(AP.lP);
+           if (PP || (PP = {
+               name: null,
+               settings: {}
+             }, this.members.set(AP.lP, PP), JP.added.push(AP.lP)), null !== AP.wP && (PP.name = AP.wP), null !== AP.IP || AP.gP.length > 0) {
+             const RP = null === AP.IP ? {} : JSON.parse(AP.IP);
+             Object.assign(PP.settings, RP);
+             for (const JP of AP.gP) delete PP.settings[JP], RP[JP] = void 0;
+             JP.settingChanges.push({
+ ... (4 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L1042-L1045` → after: `L925-L931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L925-L931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/231.js#L925-L931) · [Before (L1042-L1045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/231.js#L1042-L1045)

```diff
-       }
-       claim(xx) {
-         return this.set(xx), () => {
-           this.value === xx && this.set(null)
+         for (const AP of PP.jP) {
+           const PP = this.members.get(AP);
+           var RP;
+           if (PP) this.members.delete(AP), JP.removed.push({
+             playerId: AP,
+             name: null !== (RP = PP.name) && void 0 !== RP ? RP : void 0
+           })
```

#### 34. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L1048-L1049` → after: `L935-L936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L935-L936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/231.js#L935-L936) · [Before (L1048-L1049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/231.js#L1048-L1049)

```diff
-       get() {
-         return this.value
+       has(PP) {
+         return this.members.has(PP)
```

#### 35. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L1051-L1054` → after: `L938-L954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L938-L954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/231.js#L938-L954) · [Before (L1051-L1054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/231.js#L1051-L1054)

```diff
-       subscribe(xx) {
-         return this.listeners.add(xx), () => {
-           this.listeners.delete(xx)
-         }
+       ids() {
+         return [...this.members.keys()]
+       }
+       getName(PP) {
+         var JP, RP;
+         return null !== (JP = null === (RP = this.members.get(PP)) || void 0 === RP ? void 0 : RP.name) && void 0 !== JP ? JP : void 0
+       }
+       getSettings(PP) {
+         var JP;
+         return null === (JP = this.members.get(PP)) || void 0 === JP ? void 0 : JP.settings
+       }
+       getSetting(PP, JP) {
+         var RP;
+         return null === (RP = this.members.get(PP)) || void 0 === RP ? void 0 : RP.settings[JP]
+       }
+       clear() {
+ ... (1 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/232.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/232.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608)

#### 1. `bundles/bloxd.io/chunks/js/232.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/232.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/232.js#L4)

```diff
-   36679: (xx, px, gx) => {
+   39956: (PP, JP, RP) => {
```

#### 2. `bundles/bloxd.io/chunks/js/232.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/232.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/232.js#L6-L7)

```diff
-       getLatestPublishedUpdateLog: () => Fx,
-       updateLogsData: () => bx
+       default: () => jJ
```

#### 3. `bundles/bloxd.io/chunks/js/232.js` (Changed code · before: `L9-L774` → after: `L8-L404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608) · [After (L8-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/232.js#L8-L404) · [Before (L9-L774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/232.js#L9-L774)

```diff
-     var Zx = gx(200),
-       Px = gx(475);
-     const Ux = "\xa0\xa0\xa0\xa0",
-       bx = [{
-         author: ["AnxietreeDev", "Harry", "Oliver"],
-         date: new Date("2026-12-04T17:00:00Z"),
-         title: "\u27289 new characters in the Store!\u2728",
-         description: "Nine new characters have just landed in the Store!\n\n\ud83d\ude08 Infernal: a Mythic character with animated bat wings, glowing eyes and the Rising Embers aura\n\ud83e\udd95 Bubbles: a two-tone dino suit\n\u2744\ufe0f Yeti and C Snorkleson\n\u2b50 Edgar, Sa … [truncated]
-         image: "new_characters_december.jpg",
-         onClickImage: {
-           type: "openMenu",
-           menu: Px.k.COSMETIC_SHOP
-         },
-         callToAction: {
-           color: "rainbow",
-           label: "Go to Store!",
- ... (750 more removed lines; see GitHub link above)
+     var AP = RP(71),
+       fP = RP(1871),
+       sP = RP(457),
+       SP = RP(792),
+       GP = RP(1968),
+       lP = RP(1509),
+       wP = RP(1895),
+       IP = RP(1843),
+       gP = RP(4798);
+     const jP = {
+       retries: 2,
+       minTimeout: 2e3
+     };
+     var vP = RP(1348),
+       yP = RP(1965),
+       zP = RP(1357),
+ ... (381 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/232.js` (Changed code · before: `L776-L2127` → after: `L406-L633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608R406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608) · [After (L406-L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/232.js#L406-L633) · [Before (L776-L2127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/232.js#L776-L2127)

```diff
-         mobileNotification: {
-           title: "Go to the moon! \ud83d\ude80\ud83c\udf15",
-           body: "You can now go to the moon in Build a Factory \ud83c\udfed"
-         }
-       }, {
-         date: new Date("2026-06-11T14:00:00Z"),
-         title: "Chunklock Protectors!\ud83d\udd10",
-         description: "Chunklock now has Protectors! Place a Protector block to protect your chunk from attackers\ud83d\udee1\ufe0f\nBut you need to fuel your Protectors to keep them protected from attackers\ud83d\udd25\nAttackers can raid your Protectors if they are willing to do … [truncated]
-         image: "chunklock_thumbnail.jpg",
-         author: ["pixelbaker", "jasninus"]
-       }, {
-         date: new Date("2026-06-10T13:00:00Z"),
-         title: "Chunklock is here!\ud83d\udd13",
-         description: "In Chunklock, you have to unlock every chunk first!\nMine, gather, and pay to crack open each chunk and claim the next.",
-         image: "chunklock_thumbnail.jpg",
-         author: ["pixelbaker", "jasninus"],
- ... (1336 more removed lines; see GitHub link above)
+         children: [(0, rP.jsx)("span", {
+           className: "PlayerProfilePrivacyRowIcon",
+           children: (0, rP.jsx)(OP.b, {
+             name: "lock"
+           })
+         }), (0, rP.jsxs)("span", {
+           className: "PlayerProfilePrivacyRowText",
+           children: [(0, rP.jsx)("span", {
+             className: "PlayerProfilePrivacyRowTitle SmallTextBold",
+             children: fP("homePage:profilePrivacy")
+           }), (0, rP.jsx)("span", {
+             className: "PlayerProfilePrivacyRowSubtitle SmallTextLight",
+             children: fP("homePage:profilePrivacyRowSubtitle")
+           })]
+         }), (0, rP.jsx)(OP.b, {
+           name: "caret-right",
+ ... (212 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/232.js` (Changed code · before: `L2129-L2193` → after: `L635-L976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608R635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608) · [After (L635-L976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/232.js#L635-L976) · [Before (L2129-L2193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/232.js#L2129-L2193)

```diff
-         author: "Oliver",
-         callToAction: {
-           color: "blue",
-           label: "Get in on the Apple App Store",
-           action: {
-             type: "openUrl",
-             url: "https://apps.apple.com/gb/app/bloxd-io/id6720761703"
-           }
-         }
-       }, {
-         date: new Date("2025-07-03T13:00:00Z"),
-         title: "Jungle Update!",
-         description: "Jungle biomes can now be found in Bloxd! Explore the dense foliage to find jungle ruins, mango trees, wildcats and gorillas! You can tame wildcats with meat, and they'll get the zoomies if you feed them a very special plant... The gorillas may look friendly, … [truncated]
-         image: "jungle.jpg",
-         author: "Dirty Flea Sack",
-         callToAction: {
- ... (49 more removed lines; see GitHub link above)
+         zJ = "loaded" === yJ.status ? yJ.profile : null,
+         pJ = "loading" === yJ.status ? null : function(PP) {
+           if ("loaded" === PP.status) {
+             const {
+               profile: JP
+             } = PP;
+             return (0, wP.W)({
+               urlId: JP.urlId,
+               name: JP.player.name,
+               ranks: JP.player.ranks,
+               socialLinks: JP.socialLinks
+             })
+           }
+           return "notFound" === PP.status ? (0, wP.eb)() : null
+         }(yJ),
+         xJ = null !== zJ && void 0 !== zJ && zJ.urlId ? (0, SP.g)({
+ ... (326 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/232.js` (Changed code · before: `L2195-L2241` → after: `L978-L980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608R978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608) · [After (L978-L980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/232.js#L978-L980) · [Before (L2195-L2241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/232.js#L2195-L2241)

```diff
-         author: "Oliver",
-         callToAction: {
-           color: "blue",
-           label: "Get in on Play Store",
-           action: {
-             type: "openUrl",
-             url: "https://play.google.com/store/apps/details?id=io.bloxd.play"
-           }
-         }
-       }, {
-         date: new Date("2025-05-30T12:00:00Z"),
-         title: "Knight Sword, Golem Pickaxe and Fur Armour!",
-         description: "A bunch of new items have dropped in Bloxd! Draugr Knights now carry a new sword - it's more powerful than a Diamond Sword, and it has knockback too! Golems now drop Golem Eyes, which can be used to craft a Golem Pickaxe. This special pickaxe has a chance to … [truncated]
-         image: "unique_tools_and_armour.jpg",
-         author: "Dirty Flea Sack"
-       }, {
- ... (31 more removed lines; see GitHub link above)
+         ...(0, lP.X)(),
+         onClick: () => {
+           xP()
```

#### 7. `bundles/bloxd.io/chunks/js/232.js` (Changed code · before: `L2243-L2869` → after: `L982-L1000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608R982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608) · [After (L982-L1000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/232.js#L982-L1000) · [Before (L2243-L2869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/232.js#L2243-L2869)

```diff
-         author: "Oliver",
-         callToAction: {
-           color: "blue",
-           label: "Get in on Play Store",
-           action: {
-             type: "openUrl",
-             url: "https://play.google.com/store/apps/details?id=io.bloxd.play"
-           }
-         }
-       }, {
-         date: new Date("2025-05-02T12:00:00Z"),
-         title: "Frozen Badlands!",
-         description: "Hostile mobs have made their way to the surface... and they've brought a new biome with them - the Frozen Badlands! Explore this new biome to find a new tree type, new blocks, and new mobs. Pay special attention for the Draugr Knight, which will now spawn de … [truncated]
-         image: "frozen_badlands.jpg",
-         author: "Dirty Flea Sack",
-         callToAction: {
- ... (611 more removed lines; see GitHub link above)
+         children: [(0, jP.jsx)(yP, {
+           platform: JP
+         }), (0, jP.jsxs)("span", {
+           className: "PlayerProfileSocialLinkText",
+           children: [(0, jP.jsx)("span", {
+             className: "PlayerProfileSocialLinkName SmallTextBold",
+             children: pP.name
+           }), (0, jP.jsx)("span", {
+             className: "PlayerProfileSocialLinkCount SmallTextLight",
+             children: zP("homePage:profileSocialLinkAdd")
+           })]
+         }), (0, jP.jsx)("span", {
+           className: "PlayerProfileSocialLinkEditButton",
+           children: (0, jP.jsx)(GP.b, {
+             name: "pen-to-square"
+           })
+ ... (3 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/232.js` (Changed code · before: `L2872-L2875` → after: `L1003-L1062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608R1003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608) · [After (L1003-L1062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/232.js#L1003-L1062) · [Before (L2872-L2875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/232.js#L2872-L2875)

```diff
-       const px = Date.now();
-       let gx = null;
-       for (const Zx of bx) Zx.date.getTime() > px || xx && !xx(Zx) || (!gx || Zx.date.getTime() > gx.date.getTime()) && (gx = Zx);
-       return gx
+       let {
+         socialLinks: JP,
+         editable: RP = !1,
+         userContext: AP,
+         onLinksUpdated: fP
+       } = PP;
+       if (!RP && 0 === JP.length) return null;
+       const SP = new Map(JP.map((PP => [PP.platform, PP]))),
+         GP = RP ? sP.r : JP.map((PP => PP.platform));
+       return (0, jP.jsx)("div", {
+         className: "PlayerProfileSocialLinks",
+         children: (0, jP.jsx)("div", {
+           className: "PlayerProfileSocialLinksList",
+           children: GP.map((PP => (0, jP.jsx)(zP, {
+             platform: PP,
+             link: SP.get(PP),
+ ... (44 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/233.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/233.js` (108 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c)

#### 1. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L4-L5541` → after: `L4-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L4-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/233.js#L4-L27) · [Before (L4-L5541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/233.js#L4-L5541)

```diff
-   36686: function(module, __unused_webpack_exports, __webpack_require__) {
-     var n;
-     this || self, n = function() {
-       return function() {
-         var __webpack_modules__ = {
-             4264: function(xx, px, gx) {
-               xx.exports = gx(7588)
-             },
-             5036: function(xx, px, gx) {
-               gx(1719), gx(5677), gx(6394), gx(5334), gx(6969), gx(2021), gx(8328), gx(2129);
-               var Zx = gx(1287);
-               xx.exports = Zx.Promise
-             },
-             2582: function(xx, px, gx) {
-               gx(1646), gx(6394), gx(2004), gx(462), gx(8407), gx(2429), gx(1172), gx(8288), gx(1274), gx(8201), gx(6626), gx(3211), gx(9952), gx(15), gx(9831), gx(7521), gx(2972), gx(6956), gx(5222), gx(2257);
-               var Zx = gx(1287);
- ... (5522 more removed lines; see GitHub link above)
+   36836: (PP, JP, RP) => {
+     RP.r(JP), RP.d(JP, {
+       getLatestPublishedUpdateLog: () => GP,
+       updateLogsData: () => SP
+     });
+     var AP = RP(198),
+       fP = RP(445);
+     const sP = "\xa0\xa0\xa0\xa0",
+       SP = [{
+         author: ["AnxietreeDev", "Harry", "Oliver"],
+         date: new Date("2026-12-04T17:00:00Z"),
+         title: "\u27289 new characters in the Store!\u2728",
+         description: "Nine new characters have just landed in the Store!\n\n\ud83d\ude08 Infernal: a Mythic character with animated bat wings, glowing eyes and the Rising Embers aura\n\ud83e\udd95 Bubbles: a two-tone dino suit\n\u2744\ufe0f Yeti and C Snorkleson\n\u2b50 Edgar, Sa … [truncated]
+         image: "new_characters_december.jpg",
+         onClickImage: {
+           type: "openMenu",
+ ... (8 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L5543-L5654` → after: `L29-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L29-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/233.js#L29-L45) · [Before (L5543-L5654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/233.js#L5543-L5654)

```diff
- 
-           function Cx(xx, gx, Zx) {
-             var Px, Ux = gx.show,
-               fx = void 0 === Ux || Ux,
-               zx = gx.position,
-               kx = void 0 === zx ? {
-                 x: 0,
-                 y: 0
-               } : zx,
-               sx = {
-                 hasMoved: !1,
-                 x: 0,
-                 y: 0,
-                 startX: 0,
-                 startY: 0,
-                 endX: 0,
- ... (96 more removed lines; see GitHub link above)
+         }
+       }, {
+         author: ["Oliver", "Harry", "AnxietreeDev"],
+         date: new Date("2026-12-04T11:00:00Z"),
+         title: "Gifting leaderboard \ud83c\udf81",
+         image: "season_gifting_leaderboard_top10.jpg",
+         onClickImage: {
+           type: "custom",
+           id: "seasonGifting"
+         },
+         description: "Spend money or SuperGems on gifts for anyone this Christmas and climb the new gifting leaderboard!\n\n\ud83c\udf81 Unlock Holly at 2,000, the Nutcracker at 5,000 and the Spectral Reindeer at 10,000 SuperGems gifted\n\ud83c\udfc6 The top 10 gifters win the Gi … [truncated]
+         callToAction: {
+           color: "gold",
+           label: "View leaderboard",
+           action: {
+             type: "custom",
+ ... (1 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L5656-L5746` → after: `L47-L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L47-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/233.js#L47-L87) · [Before (L5656-L5746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/233.js#L5656-L5746)

```diff
- 
-           function Xx(xx, gx, Zx) {
-             var Px = gx.pluginId,
-               Ux = void 0 === Px ? "" : Px,
-               Fx = gx.fixedHeight,
-               fx = void 0 !== Fx && Fx,
-               zx = gx.actived,
-               kx = void 0 !== zx && zx,
-               sx = gx.content,
-               ax = void 0 === sx ? void 0 : sx,
-               wx = void 0,
-               Nx = void 0;
-             return xx.$$set = function(xx) {
-               "pluginId" in xx && Zx(0, Ux = xx.pluginId), "fixedHeight" in xx && Zx(1, fx = xx.fixedHeight), "actived" in xx && Zx(2, kx = xx.actived), "content" in xx && Zx(4, ax = xx.content)
-             }, xx.$$.update = function() {
-               57 & xx.$$.AN && Nx !== Ux && ax && wx && (Zx(5, Nx = Ux), Zx(3, wx.innerHTML = "", wx), (0, px.HD)(ax) ? Zx(3, wx.innerHTML = ax, wx) : (0, px.kK)(ax) && wx.appendChild(ax))
- ... (75 more removed lines; see GitHub link above)
+         }
+       }, {
+         author: "Slushie",
+         date: new Date("2026-12-02T15:00:00Z"),
+         title: "Achievements are here!\ud83c\udfc6",
+         description: "Earn achievements as you play games on Bloxd. Claim Block Pass XP for them depending on difficulty and display the cool icons on your profile! More achievements are coming soon, and there are secret achievements to unlock too. Can you get them all?",
+         image: "achievements.jpg"
+       }, {
+         author: ["pegasys", "AnxietreeDev", "Oliver"],
+         date: new Date("2026-12-02T14:00:00Z"),
+         title: "Win a Christmas Jumper \ud83c\udf84",
+         description: "Win 10 games of Secret Santa before 4pm (UK time) on 26 December to earn the Christmas Jumper!\n\n\ud83c\udf81 Find your giftee in the busy Christmas market and give them a present before your own Secret Santa finds you\n\ud83c\udfc6 Climb the event leaderbo … [truncated]
+         image: "christmas_jumper_event.jpg",
+         onClickImage: {
+           type: "playGame",
+           game: "secretSanta"
+ ... (25 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L5748-L5751` → after: `L89-L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L89-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/233.js#L89-L105) · [Before (L5748-L5751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/233.js#L5748-L5751)

```diff
- 
-           function Gx(xx, px, gx) {
-             var Zx = xx.slice();
-             return Zx[43] = px[gx], Zx[45] = gx, Zx
+         }
+       }, {
+         author: ["ellie", "Harry"],
+         date: new Date("2026-11-27T16:00:00Z"),
+         title: "Greenville: The City Grows!",
+         description: "Greenville has been rebuilt from the ground up!\n\n\ud83d\uddfa\ufe0f Explore a completely new map with addresses and a minimap\n\u26cf\ufe0f Take jobs at the reworked Quarry, Farm, Lumber Mill, Market Street and Demolition Yard!\n\ud83d\ude97 Save up for yo … [truncated]
+         image: "greenville_v2.jpg",
+         onClickImage: {
+           type: "playGame",
+           game: "greenville"
+         },
+         callToAction: {
+           color: "blue",
+           label: "Play now",
+           action: {
+             type: "playGame",
+ ... (1 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L5753-L5756` → after: `L107-L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L107-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/233.js#L107-L123) · [Before (L5753-L5756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/233.js#L5753-L5756)

```diff
- 
-           function Sx(xx, px, gx) {
-             var Zx = xx.slice();
-             return Zx[39] = px[gx][0], Zx[40] = px[gx][1], Zx
+         }
+       }, {
+         author: ["Oliver", "Harry"],
+         date: new Date("2026-11-17T16:00:00Z"),
+         title: "\u2728Characters are back in the Store!\u2728",
+         description: "Every character from the Y2K, Spring and Astro packs is back, and you can now buy each one on its own!\n\n\ud83d\udcbf Y2K: Alice, Roy, Ela and Tilly\n\ud83c\udf37 Spring: Hazel, Gnorman, Poppy and Daisy\n\ud83d\ude80 Astro: Zara, Nova, Rex and Vex\n\nAlread … [truncated]
+         image: "CosmeticPacks.jpg",
+         onClickImage: {
+           type: "openMenu",
+           menu: fP.r.COSMETIC_SHOP
+         },
+         callToAction: {
+           color: "rainbow",
+           label: "Go to Store!",
+           action: {
+             type: "openMenu",
+ ... (1 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L5758-L5761` → after: `L125-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L125-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/233.js#L125-L145) · [Before (L5758-L5761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/233.js#L5758-L5761)

```diff
- 
-           function ux(xx, px, gx) {
-             var Zx = xx.slice();
-             return Zx[39] = px[gx][0], Zx[40] = px[gx][1], Zx
+         }
+       }, {
+         author: ["pegasys", "Harry"],
+         date: new Date("2026-11-12T14:00:00Z"),
+         title: "Build a Factory 2: Nuclear Expansion \u2622\ufe0f",
+         description: "Power your Core into the Atomic tiers and build a Nuclear Reactor!\n\n Keep it cool with Cryo from the Coolant Mixer, smash particles in the Collider, catch Isotope comets and suit up in Nova gear with a Jetpack. Then head down to the Wilds and test an Atomi … [truncated]
+         image: "build_a_factory_2_nuclear.jpg",
+         onClickImage: {
+           type: "playGame",
+           game: "buildAFactory2"
+         },
+         mobileNotification: {
+           title: "Build a Factory 2: Nuclear Expansion \u2622\ufe0f",
+           body: "Build a Nuclear Reactor, fly with a Jetpack and test an Atomic Bomb!"
+         },
+         callToAction: {
+ ... (5 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L5763-L5766` → after: `L147-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L147-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/233.js#L147-L163) · [Before (L5763-L5766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/233.js#L5763-L5766)

```diff
- 
-           function ix(xx, px, gx) {
-             var Zx = xx.slice();
-             return Zx[43] = px[gx], Zx[45] = gx, Zx
+         }
+       }, {
+         author: "Tom",
+         date: new Date("2026-11-11T10:00:00Z"),
+         title: "New Shader Packs Page! \ud83c\udfa8",
+         description: "Players using WebGPU can browse and share shaders!",
+         image: "shader_packs.jpg",
+         onClickImage: {
+           type: "navigate",
+           to: "/shader-packs"
+         },
+         callToAction: {
+           color: "blue",
+           label: "shaderPackListing:browse",
+           action: {
+             type: "navigate",
+ ... (1 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L5768-L5771` → after: `L165-L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L165-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/233.js#L165-L185) · [Before (L5768-L5771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/233.js#L5768-L5771)

```diff
- 
-           function rx(xx, px, gx) {
-             var Zx = xx.slice();
-             return Zx[39] = px[gx][0], Zx[40] = px[gx][1], Zx
+         }
+       }, {
+         author: ["pegasys", "AnxietreeDev"],
+         date: new Date("2026-11-04T12:00:00Z"),
+         title: "New Lucky Bedwars Map: Snowdrift! \u2744\ufe0f",
+         description: "Battle across frozen islands and icy towers in Snowdrift - play now in Lucky Bedwars!",
+         image: "lucky_bedwars_snowdrift.jpg",
+         onClickImage: {
+           type: "playGame",
+           game: "luckyBedwars"
+         },
+         mobileNotification: {
+           title: "New Lucky Bedwars Map: Snowdrift! \u2744\ufe0f",
+           body: "Play the new Lucky Bedwars map - Snowdrift!"
+         },
+         callToAction: {
+ ... (5 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L5773-L5793` → after: `L187-L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L187-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/233.js#L187-L203) · [Before (L5773-L5793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/233.js#L5773-L5793)

```diff
- 
-           function mx(xx) {
-             var px, gx, Zx, Px, Ux, Fx = xx[40].name + "";
- 
-             function fx() {
-               return xx[25](xx[40])
-             }
-             return {
-               c: function() {
-                 px = (0, bx.bGB)("a"), gx = (0, bx.fLW)(Fx), (0, bx.Ljt)(px, "class", "vc-tab"), (0, bx.Ljt)(px, "id", Zx = "__vc_tab_" + xx[40].id), (0, bx.VHj)(px, "vc-actived", xx[40].id === xx[2])
-               },
-               m: function(xx, Zx) {
-                 (0, bx.$Tr)(xx, px, Zx), (0, bx.R3I)(px, gx), Px || (Ux = (0, bx.oLt)(px, "click", fx), Px = !0)
-               },
-               p: function(Px, Ux) {
-                 xx = Px, 8 & Ux[0] && Fx !== (Fx = xx[40].name + "") && (0, bx.rTO)(gx, Fx), 8 & Ux[0] && Zx !== (Zx = "__vc_tab_" + xx[40].id) && (0, bx.Ljt)(px, "id", Zx), 12 & Ux[0] && (0, bx.VHj)(px, "vc-actived", xx[40].id === xx[2])
- ... (5 more removed lines; see GitHub link above)
+         }
+       }, {
+         author: "ellie",
+         date: AP.h,
+         title: "Skyblock: Wild Infernos! \ud83d\udd25",
+         description: "A fire mage has vanished into the Wild Infernos, and Emberwatch Outpost needs your help!\n\n Climb the Tower of Doom, escape the Shuffling Crypt and earn the Magmaward, the only armour that survives the volcano. Finish Lorenzo's combat lessons in the Hub and … [truncated]
+         image: "skyblock_wild_infernos.jpg",
+         onClickImage: {
+           type: "playGame",
+           game: "skyblock"
+         },
+         callToAction: {
+           color: "blue",
+           label: "Brave the Infernos",
+           action: {
+             type: "playGame",
+ ... (1 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L5795-L5811` → after: `L205-L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L205-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/233.js#L205-L231) · [Before (L5795-L5811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/233.js#L5795-L5811)

```diff
- 
-           function Ex(xx) {
-             var px, gx = xx[40].hasTabPanel && mx(xx);
-             return {
-               c: function() {
-                 gx && gx.c(), px = (0, bx.cSb)()
-               },
-               m: function(xx, Zx) {
-                 gx && gx.m(xx, Zx), (0, bx.$Tr)(xx, px, Zx)
-               },
-               p: function(xx, Zx) {
-                 xx[40].hasTabPanel ? gx ? gx.p(xx, Zx) : ((gx = mx(xx)).c(), gx.m(px.parentNode, px)) : gx && (gx.d(1), gx = null)
-               },
-               d: function(xx) {
-                 gx && gx.d(xx), xx && (0, bx.ogt)(px)
-               }
- ... (1 more removed lines; see GitHub link above)
+         }
+       }, {
+         author: ["pegasys", "Oliver", "Xander"],
+         date: new Date("2026-10-28T12:00:00Z"),
+         title: "New Game: Trick or Treat \ud83c\udf83",
+         description: "Race around a haunted town grabbing glowing jack o'lanterns!\n\n Knock on doors for treats, throw tricks at your rivals, hunt down the Great Pumpkin and run from the crones. Whoever holds the most treats at midnight wins!\n\n The event has ended. Everyone wh … [truncated]
+         image: "trick_or_treat.jpg",
+         mobileNotification: {
+           title: "New Game: Trick or Treat \ud83c\udf83",
+           body: "Race a haunted town for treats and earn the new Halloween profile effect!"
+         }
+       }, {
+         author: ["januaryboy", "Oliver"],
+         date: new Date("2026-10-27T12:00:00Z"),
+         title: "New Texture Pack: January 16x16 \ud83c\udfa8",
+         description: "A brand new 16x16 texture pack by januaryboy, giving every block, crop and model a fresh, crisp look!\n\n Pick it in Settings > Texture Pack.",
+ ... (11 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L5813-L5834` → after: `L233-L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L233-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/233.js#L233-L253) · [Before (L5813-L5834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/233.js#L5813-L5834)

```diff
- 
-           function jx(xx) {
-             var px, gx, Zx, Px, Ux, Fx = xx[43].name + "";
- 
-             function fx() {
-               for (var px, gx = arguments.length, Zx = new Array(gx), Px = 0; Px < gx; Px++) Zx[Px] = arguments[Px];
-               return (px = xx)[26].apply(px, [xx[40], xx[45]].concat(Zx))
-             }
-             return {
-               c: function() {
-                 px = (0, bx.bGB)("i"), gx = (0, bx.fLW)(Fx), (0, bx.Ljt)(px, "class", Zx = "vc-toptab vc-topbar-" + xx[40].id + " " + xx[43].className), (0, bx.VHj)(px, "vc-toggle", xx[40].id === xx[2]), (0, bx.VHj)(px, "vc-actived", xx[43].actived)
-               },
-               m: function(xx, Zx) {
-                 (0, bx.$Tr)(xx, px, Zx), (0, bx.R3I)(px, gx), Px || (Ux = (0, bx.oLt)(px, "click", fx), Px = !0)
-               },
-               p: function(Px, Ux) {
- ... (6 more removed lines; see GitHub link above)
+         }
+       }, {
+         author: "pegasys",
+         date: new Date("2026-10-22T12:00:00Z"),
+         title: "New Game: Build a Factory 2 \ud83c\udfed",
+         description: "Your own floating island, your own factory!\n\n Mine ore in the Wilds below, automate it with machines and conveyor belts, and power up your Core to unlock new tech.",
+         image: "build_a_factory_2.jpg",
+         onClickImage: {
+           type: "playGame",
+           game: "buildAFactory2"
+         },
+         mobileNotification: {
+           title: "New Game: Build a Factory 2 \ud83c\udfed",
+           body: "Build machines on your own floating island and watch them work!"
+         },
+         callToAction: {
+ ... (5 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L5836-L5862` → after: `L255-L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L255-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/233.js#L255-L266) · [Before (L5836-L5862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/233.js#L5836-L5862)

```diff
- 
-           function Rx(xx) {
-             for (var px, gx = xx[40].topbarList, Zx = [], Px = 0; Px < gx.length; Px += 1) Zx[Px] = jx(ix(xx, gx, Px));
-             return {
-               c: function() {
-                 for (var xx = 0; xx < Zx.length; xx += 1) Zx[xx].c();
-                 px = (0, bx.cSb)()
-               },
-               m: function(xx, gx) {
-                 for (var Px = 0; Px < Zx.length; Px += 1) Zx[Px].m(xx, gx);
-                 (0, bx.$Tr)(xx, px, gx)
-               },
-               p: function(xx, Px) {
-                 if (8204 & Px[0]) {
-                   var Ux;
-                   for (gx = xx[40].topbarList, Ux = 0; Ux < gx.length; Ux += 1) {
- ... (11 more removed lines; see GitHub link above)
+         }
+       }, {
+         date: new Date("2026-10-21T13:00:00Z"),
+         title: "Skyblock Official Trailer",
+         description: "We have released the official trailer for Bloxd Skyblock!",
+         youtubeVideoId: "A2LktM6_YFM",
+         callToAction: {
+           color: "blue",
+           label: "Watch on YouTube",
+           action: {
+             type: "openUrl",
+             url: "https://www.youtube.com/watch?v=A2LktM6_YFM"
```

#### 13. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L5864-L5908` → after: `L268-L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L268-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/233.js#L268-L284) · [Before (L5864-L5908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/233.js#L5864-L5908)

```diff
- 
-           function Ax(xx) {
-             var px, gx, Zx, Px = Dx;
- 
-             function Ux(xx) {
-               var px;
-               return {
-                 props: {
-                   pluginId: xx[40].id,
-                   fixedHeight: null == (px = xx[40].tabOptions) ? void 0 : px.fixedHeight,
-                   actived: xx[40].id === xx[2],
-                   content: xx[40].content
-                 }
-               }
-             }
-             return Px && (px = new Px(Ux(xx))), {
- ... (29 more removed lines; see GitHub link above)
+         }
+       }, {
+         author: ["Dirty Flea Sack", "ellie", "Harry"],
+         date: AP.e,
+         title: "Skyblock: Cragrock Mines! \u26cf\ufe0f",
+         description: "A meteor has struck Cragrock Mines, and the dwarves need your help!\n\n Ride a cannon over a lava lake, drive a gold-mining drill and earn the trust of the wary Elder Crag. Finish Ruby's mining lessons in the Hub and she'll show you the way.",
+         image: "skyblock_cragrock_mines.jpg",
+         onClickImage: {
+           type: "playGame",
+           game: "skyblock"
+         },
+         callToAction: {
+           color: "blue",
+           label: "Explore the mines",
+           action: {
+             type: "playGame",
+ ... (1 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L5910-L5931` → after: `L286-L320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L286-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/233.js#L286-L320) · [Before (L5910-L5931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/233.js#L5910-L5931)

```diff
- 
-           function xp(xx) {
-             var px, gx, Zx, Px, Ux, Fx = xx[43].name + "";
- 
-             function fx() {
-               for (var px, gx = arguments.length, Zx = new Array(gx), Px = 0; Px < gx; Px++) Zx[Px] = arguments[Px];
-               return (px = xx)[28].apply(px, [xx[40], xx[45]].concat(Zx))
-             }
-             return {
-               c: function() {
-                 px = (0, bx.bGB)("i"), gx = (0, bx.fLW)(Fx), (0, bx.Ljt)(px, "class", Zx = "vc-tool vc-tool-" + xx[40].id), (0, bx.VHj)(px, "vc-global-tool", xx[43].global), (0, bx.VHj)(px, "vc-toggle", xx[40].id === xx[2])
-               },
-               m: function(xx, Zx) {
-                 (0, bx.$Tr)(xx, px, Zx), (0, bx.R3I)(px, gx), Px || (Ux = (0, bx.oLt)(px, "click", fx), Px = !0)
-               },
-               p: function(Px, Ux) {
- ... (6 more removed lines; see GitHub link above)
+         }
+       }, {
+         author: "Oliver",
+         date: new Date("2026-10-14T12:00:00Z"),
+         title: "Invite Your Friends! \ud83d\udce8",
+         description: "Invite a friend to your game or party from their profile, and they'll get a notification to join you.\n\n Missed one? Your invites wait in the Social menu until they expire.",
+         callToAction: {
+           color: "blue",
+           label: "Open Social",
+           action: {
+             type: "openMenu",
+             menu: fP.r.SOCIAL
+           }
+         },
+         showPopupOnLoad: !1
+       }, {
+ ... (19 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L5933-L5959` → after: `L322-L342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L322-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/233.js#L322-L342) · [Before (L5933-L5959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/233.js#L5933-L5959)

```diff
- 
-           function pp(xx) {
-             for (var px, gx = xx[40].toolbarList, Zx = [], Px = 0; Px < gx.length; Px += 1) Zx[Px] = xp(Gx(xx, gx, Px));
-             return {
-               c: function() {
-                 for (var xx = 0; xx < Zx.length; xx += 1) Zx[xx].c();
-                 px = (0, bx.cSb)()
-               },
-               m: function(xx, gx) {
-                 for (var Px = 0; Px < Zx.length; Px += 1) Zx[Px].m(xx, gx);
-                 (0, bx.$Tr)(xx, px, gx)
-               },
-               p: function(xx, Px) {
-                 if (16396 & Px[0]) {
-                   var Ux;
-                   for (gx = xx[40].toolbarList, Ux = 0; Ux < gx.length; Ux += 1) {
- ... (11 more removed lines; see GitHub link above)
+         }
+       }, {
+         author: "pegasys",
+         date: new Date("2026-10-09T12:00:00Z"),
+         title: "Lucky Bedwars: New Armour & Weapons! \u2694\ufe0f",
+         description: "Open Super Armour and Super Weapon lucky blocks to loot powerful new gear sets, each with its own special ability:\n \u2022 Spectral Armour - stand still to turn invisible.\n \u2022 Astral Armour - jump higher.\n \u2022 Magmasteel Weapons - set the ground un … [truncated]
+         image: "lucky_bedwars_gear_sets.jpg",
+         onClickImage: {
+           type: "playGame",
+           game: "luckyBedwars"
+         },
+         mobileNotification: {
+           title: "Lucky Bedwars: New Armour & Weapons! \u2694\ufe0f",
+           body: "Loot new armour and weapon sets with special abilities - turn invisible, set enemies on fire and more!"
+         },
+         callToAction: {
+ ... (5 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L5961-L6079` → after: `L344-L360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L344-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/233.js#L344-L360) · [Before (L5961-L6079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/233.js#L5961-L6079)

```diff
- 
-           function gp(xx) {
-             var px, gx, Zx, Px, Ux, Fx, fx, zx, kx, sx, ax, wx, Nx, lx, Ix, cx, vx, dx, Yx, qx, hx;
- 
-             function nx(px) {
-               xx[23](px)
-             }
- 
-             function ox(px) {
-               xx[24](px)
-             }
-             var Lx = {};
-             void 0 !== xx[0] && (Lx.show = xx[0]), void 0 !== xx[1] && (Lx.position = xx[1]), gx = new Bx({
-               props: Lx
-             }), bx.VnY.push((function() {
-               return (0, bx.akz)(gx, "show", nx)
- ... (103 more removed lines; see GitHub link above)
+         }
+       }, {
+         author: ["Dirty Flea Sack", "ellie", "Harry", "AnxietreeDev"],
+         date: new Date("2026-10-07T08:00:00Z"),
+         title: "New Game: Skyblock!",
+         description: "Your Skyblock adventure begins! Complete quests, explore new islands and conquer dungeons in our new questing RPG!",
+         image: "skyblock_thumbnail_large.jpg",
+         onClickImage: {
+           type: "playGame",
+           game: "skyblock"
+         },
+         callToAction: {
+           color: "blue",
+           label: "Start your adventure",
+           action: {
+             type: "playGame",
+ ... (1 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L6081-L6451` → after: `L362-L382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L362-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/233.js#L362-L382) · [Before (L6081-L6451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/233.js#L6081-L6451)

```diff
- 
-           function Zp(xx, gx, Zx) {
-             var Px, Ux, fx = gx.theme,
-               zx = void 0 === fx ? "" : fx,
-               kx = gx.disableScrolling,
-               sx = void 0 !== kx && kx,
-               ax = gx.show,
-               wx = void 0 !== ax && ax,
-               Nx = gx.showSwitchButton,
-               lx = void 0 === Nx || Nx,
-               Ix = gx.switchButtonPosition,
-               cx = void 0 === Ix ? {
-                 x: 0,
-                 y: 0
-               } : Ix,
-               vx = gx.activedPluginId,
- ... (355 more removed lines; see GitHub link above)
+         }
+       }, {
+         author: "AnxietreeDev",
+         date: new Date("2026-10-02T12:00:00Z"),
+         title: "New Lucky Bedwars Map: Turtles! \ud83d\udc22",
+         description: "Turtles have come to the table to serve up chaos - play now in Lucky Bedwars!",
+         image: "lucky_bedwars_turtles.jpg",
+         onClickImage: {
+           type: "playGame",
+           game: "luckyBedwars"
+         },
+         mobileNotification: {
+           title: "New Lucky Bedwars Map: Turtles! \ud83d\udc22",
+           body: "Play the new Lucky Bedwars map - Turtles!"
+         },
+         callToAction: {
+ ... (5 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L6453-L6547` → after: `L384-L404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L384-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/233.js#L384-L404) · [Before (L6453-L6547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/233.js#L6453-L6547)

```diff
- 
-           function ap(xx, gx, Zx) {
-             var Px = gx.content,
-               Ux = void 0 === Px ? "" : Px,
-               bx = gx.handler,
-               Fx = void 0 === bx ? void 0 : bx,
-               fx = {
-                 target: document.documentElement
-               },
-               zx = !1;
-             return xx.$$set = function(xx) {
-               "content" in xx && Zx(2, Ux = xx.content), "handler" in xx && Zx(3, Fx = xx.handler)
-             }, [zx, function(xx) {
-               (function(xx, px) {
-                 var gx = (void 0 === px ? {} : px).target,
-                   Zx = void 0 === gx ? document.body : gx,
- ... (79 more removed lines; see GitHub link above)
+         }
+       }, {
+         author: "pegasys",
+         date: new Date("2026-09-30T12:00:00Z"),
+         title: "New Game: Lucky Bedwars \ud83c\udf40",
+         description: "Open lucky blocks, upgrade your gear and break enemy beds.\nLast team standing wins!",
+         image: "lucky_bedwars.jpg",
+         onClickImage: {
+           type: "playGame",
+           game: "luckyBedwars"
+         },
+         mobileNotification: {
+           title: "New Game: Lucky Bedwars \ud83c\udf40",
+           body: "Open lucky blocks, upgrade your gear and break enemy beds. Last team standing wins!"
+         },
+         callToAction: {
+ ... (5 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L6549-L6568` → after: `L406-L424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L406-L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/233.js#L406-L424) · [Before (L6549-L6568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/233.js#L6549-L6568)

```diff
- 
-           function hp(xx) {
-             var px, gx, Zx, Px, Ux = void 0 !== xx[1] && qp(xx);
-             return {
-               c: function() {
-                 Ux && Ux.c(), px = (0, bx.DhX)(), gx = (0, bx.bGB)("i"), Zx = (0, bx.fLW)(xx[3]), (0, bx.Ljt)(gx, "class", Px = "vc-log-val vc-log-val-" + xx[4]), (0, bx.Ljt)(gx, "style", xx[0]), (0, bx.VHj)(gx, "vc-log-val-haskey", void 0 !== xx[1])
-               },
-               m: function(xx, Px) {
-                 Ux && Ux.m(xx, Px), (0, bx.$Tr)(xx, px, Px), (0, bx.$Tr)(xx, gx, Px), (0, bx.R3I)(gx, Zx)
-               },
-               p: function(xx, Fx) {
-                 var fx = Fx[0];
-                 void 0 !== xx[1] ? Ux ? Ux.p(xx, fx) : ((Ux = qp(xx)).c(), Ux.m(px.parentNode, px)) : Ux && (Ux.d(1), Ux = null), 8 & fx && (0, bx.rTO)(Zx, xx[3]), 16 & fx && Px !== (Px = "vc-log-val vc-log-val-" + xx[4]) && (0, bx.Ljt)(gx, "class", Px), 1 & fx && (0, bx.Ljt)(gx, … [truncated]
-               },
-               i: bx.ZTd,
-               o: bx.ZTd,
- ... (4 more removed lines; see GitHub link above)
+         }
+       }, {
+         author: "Slushie",
+         date: new Date("2026-09-29T12:00:00Z"),
+         title: "Stairs!!!",
+         description: "At long last, stairs are finally here!\nThey have collision, just like stairs should do!\nDid you know, slabs also have half-block collision?\nUse them in your builds!",
+         image: "stairs.jpg"
+       }, {
+         author: ["JBL", "AnxietreeDev"],
+         date: new Date("2026-09-24T16:00:00Z"),
+         title: "New Game: Horror Hotel",
+         description: "An infinite series of rooms?\n Check out the new game, but beware... you might not be the only one checking in at the Horror Hotel",
+         image: "horror_hotel.jpg",
+         callToAction: {
+           color: "blue",
+           label: "Try it now",
+ ... (3 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L6570-L6663` → after: `L426-L441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L426-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/233.js#L426-L441) · [Before (L6570-L6663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/233.js#L6570-L6663)

```diff
- 
-           function np(xx, px, gx) {
-             var Zx = px.origData,
-               Px = px.style,
-               Ux = void 0 === Px ? "" : Px,
-               bx = px.dataKey,
-               fx = void 0 === bx ? void 0 : bx,
-               zx = px.keyType,
-               kx = void 0 === zx ? "" : zx,
-               sx = "",
-               ax = "",
-               wx = !1;
-             return (0, Fx.H3)((function() {
-               Yp.use()
-             })), (0, Fx.ev)((function() {
-               Yp.unuse()
- ... (78 more removed lines; see GitHub link above)
+         }
+       }, {
+         date: new Date("2026-09-23T12:00:00Z"),
+         title: "Parkour Place!",
+         description: "Discover a hand-picked collection of parkour games in Parkour Place!",
+         image: "parkour_place.jpg",
+         onClickImage: {
+           type: "navigate",
+           to: "/place/parkourPlace"
+         },
+         callToAction: {
+           color: "blue",
+           label: "Go to Parkour Place",
+           action: {
+             type: "navigate",
+             to: "/place/parkourPlace"
```

#### 21. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L6665-L6668` → after: `L443-L455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L443-L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/233.js#L443-L455) · [Before (L6665-L6668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/233.js#L6665-L6668)

```diff
- 
-           function Dp(xx, px, gx) {
-             var Zx = xx.slice();
-             return Zx[19] = px[gx], Zx
+         }
+       }, {
+         date: new Date("2026-09-22T12:00:00Z"),
+         title: "Oasis Biome",
+         image: "oasis_biome.jpg",
+         author: "Slushie",
+         description: "Discover a new oasis biome in Sandbox, with big palm trees, and lakes surrounded by lush grass!\n \u2022 Hop across lily pads that you can stand on!\n \u2022 Tame and saddle a camel, then bring a friend along for the ride! Two people can ride on a camel.\n \ … [truncated]
+         callToAction: {
+           color: "blue",
+           label: "Explore Survival",
+           action: {
+             type: "playGame",
+             game: "classic_survival"
```

#### 22. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L6670-L6673` → after: `L457-L473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L457-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/233.js#L457-L473) · [Before (L6670-L6673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/233.js#L6670-L6673)

```diff
- 
-           function Jp(xx, px, gx) {
-             var Zx = xx.slice();
-             return Zx[19] = px[gx], Zx[21] = gx, Zx
+         }
+       }, {
+         date: new Date("2026-09-18T12:00:00Z"),
+         title: "New Bedwars Map: Pine! \ud83c\udf32",
+         description: "Play now in Solos and Duos",
+         image: "bedwars_pine.jpg",
+         author: "Harry",
+         mobileNotification: {
+           title: "New Bedwars Map: Pine! \ud83c\udf32",
+           body: "Play the new Bedwars map - Pine!"
+         },
+         callToAction: {
+           color: "blue",
+           label: "Try it now",
+           action: {
+             type: "playGame",
+ ... (1 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L6675-L6746` → after: `L475-L491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L475-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/233.js#L475-L491) · [Before (L6675-L6746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/233.js#L6675-L6746)

```diff
- 
-           function Qp(xx) {
-             for (var px, gx, Zx, Px, Ux, Fx, fx, zx = [], kx = new Map, sx = [], ax = new Map, wx = [], Nx = new Map, lx = xx[7], Ix = function(xx) {
-                 return xx[19]
-               }, cx = 0; cx < lx.length; cx += 1) {
-               var vx = Jp(xx, lx, cx),
-                 dx = Ix(vx);
-               kx.set(dx, zx[cx] = Wp(dx, vx))
-             }
-             for (var Yx = xx[11] < xx[7].length && tp(xx), qx = xx[9], hx = function(xx) {
-                 return xx[19]
-               }, nx = 0; nx < qx.length; nx += 1) {
-               var ox = Dp(xx, qx, nx),
-                 Lx = hx(ox);
-               ax.set(Lx, sx[nx] = Op(Lx, ox))
-             }
- ... (56 more removed lines; see GitHub link above)
+         }
+       }, {
+         date: new Date("2026-09-10T12:00:00Z"),
+         title: "New Bedwars Map: Blossom! \ud83c\udf38",
+         description: "Redesigned, revamped and rebalanced! Back from its brief spotlight as a permanent addition - play now in Squads and Trios!",
+         image: "bedwars_blossom.jpg",
+         author: "AnxietreeDev",
+         mobileNotification: {
+           title: "New Bedwars Map: Blossom! \ud83c\udf38",
+           body: "Redesigned, revamped and rebalanced - play the new Bedwars map, Blossom!"
+         },
+         callToAction: {
+           color: "blue",
+           label: "Try it now",
+           action: {
+             type: "playGame",
+ ... (1 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L6748-L6778` → after: `L493-L505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L493-L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/233.js#L493-L505) · [Before (L6748-L6778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/233.js#L6748-L6778)

```diff
- 
-           function Kp(xx) {
-             var px, gx;
-             return px = new mp({
-               props: {
-                 origData: xx[16](xx[19]),
-                 dataKey: xx[19],
-                 keyPath: xx[3] + "." + xx[19],
-                 toggle: xx[0]
-               }
-             }), {
-               c: function() {
-                 (0, bx.YCL)(px.$$.fragment)
-               },
-               m: function(xx, Zx) {
-                 (0, bx.yef)(px, xx, Zx), gx = !0
- ... (15 more removed lines; see GitHub link above)
+         }
+       }, {
+         date: new Date("2026-09-09T12:00:00Z"),
+         title: "Featured Game: The Dark!",
+         description: "We are featuring The Dark as a really cool custom game we like! Play it to see what all the hype is about!",
+         image: "the_dark.jpg",
+         author: "Harry",
+         callToAction: {
+           color: "blue",
+           label: "Play now!",
+           action: {
+             type: "playGame",
+             game: "classic_playerSchematic|BJF_uwRKR8FMGAS5xRGy6"
```

#### 25. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L6780-L6806` → after: `L507-L523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L507-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/233.js#L507-L523) · [Before (L6780-L6806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/233.js#L6780-L6806)

```diff
- 
-           function Wp(xx, px) {
-             var gx, Zx, Px, Ux = px[21] < px[11] && Kp(px);
-             return {
-               key: xx,
-               first: null,
-               c: function() {
-                 gx = (0, bx.cSb)(), Ux && Ux.c(), Zx = (0, bx.cSb)(), this.first = gx
-               },
-               m: function(xx, px) {
-                 (0, bx.$Tr)(xx, gx, px), Ux && Ux.m(xx, px), (0, bx.$Tr)(xx, Zx, px), Px = !0
-               },
-               p: function(xx, gx) {
-                 (px = xx)[21] < px[11] ? Ux ? (Ux.p(px, gx), 2176 & gx && (0, bx.Ui)(Ux, 1)) : ((Ux = Kp(px)).c(), (0, bx.Ui)(Ux, 1), Ux.m(Zx.parentNode, Zx)) : Ux && ((0, bx.dvw)(), (0, bx.etI)(Ux, 1, 1, (function() {
-                   Ux = null
-                 })), (0, bx.gbL)())
- ... (11 more removed lines; see GitHub link above)
+         }
+       }, {
+         date: new Date("2026-09-04T12:00:00Z"),
+         title: "Bedwars Arena Collapse! \ud83d\udd25",
+         description: "No more late game stalling - towards the end of the match the arena will now start collapsing from the edges inwards until only the void is left.\n \u2022 Beds, generators and shops caught by the collapse are destroyed\n \u2022 Watch the countdown and stay i … [truncated]
+         image: "bedwars_arena_collapse.jpg",
+         author: "pegasys",
+         mobileNotification: {
+           title: "Bedwars Arena Collapse! \ud83d\udd25",
+           body: "Late game, the arena now collapses from the edges - no more stalling!"
+         },
+         callToAction: {
+           color: "blue",
+           label: "Play now!",
+           action: {
+             type: "playGame",
+ ... (1 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L6808-L6824` → after: `L525-L541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L525-L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/233.js#L525-L541) · [Before (L6808-L6824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/233.js#L6808-L6824)

```diff
- 
-           function tp(xx) {
-             var px, gx, Zx, Px, Ux = xx[14](xx[7].length - xx[11]) + "";
-             return {
-               c: function() {
-                 px = (0, bx.bGB)("div"), gx = (0, bx.fLW)(Ux), (0, bx.Ljt)(px, "class", "vc-log-tree-loadmore")
-               },
-               m: function(Ux, Fx) {
-                 (0, bx.$Tr)(Ux, px, Fx), (0, bx.R3I)(px, gx), Zx || (Px = (0, bx.oLt)(px, "click", xx[17]), Zx = !0)
-               },
-               p: function(xx, px) {
-                 2176 & px && Ux !== (Ux = xx[14](xx[7].length - xx[11]) + "") && (0, bx.rTO)(gx, Ux)
-               },
-               d: function(xx) {
-                 xx && (0, bx.ogt)(px), Zx = !1, Px()
-               }
- ... (1 more removed lines; see GitHub link above)
+         }
+       }, {
+         date: new Date("2026-08-27T12:00:00Z"),
+         title: "New Bedwars Map: Enchanted! \u2728",
+         description: "Play now in Squads and Trios",
+         image: "bedwars_enchanted.jpg",
+         author: "Harry",
+         mobileNotification: {
+           title: "New Bedwars Map: Enchanted! \u2728",
+           body: "Play the new Bedwars map - Enchanted!"
+         },
+         callToAction: {
+           color: "blue",
+           label: "Try it now",
+           action: {
+             type: "playGame",
+ ... (1 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L6826-L6860` → after: `L543-L559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L543-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/233.js#L543-L559) · [Before (L6826-L6860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/233.js#L6826-L6860)

```diff
- 
-           function Op(xx, px) {
-             var gx, Zx, Px;
-             return Zx = new mp({
-               props: {
-                 origData: px[16](px[19]),
-                 dataKey: String(px[19]),
-                 keyType: "symbol",
-                 keyPath: px[3] + "[" + String(px[19]) + "]",
-                 toggle: px[0]
-               }
-             }), {
-               key: xx,
-               first: null,
-               c: function() {
-                 gx = (0, bx.cSb)(), (0, bx.YCL)(Zx.$$.fragment), this.first = gx
- ... (19 more removed lines; see GitHub link above)
+         }
+       }, {
+         date: new Date("2026-08-21T12:00:00Z"),
+         title: "Bedwars Mutations! \ud83e\uddec",
+         description: "Four new Bedwars mutations, picked on the map vote:\n \u2022 Treasure Guardians - Guardians protect the Diamond and Moonstone generators.\n \u2022 Weapon Roulette - every respawn rolls you a new random weapon.\n \u2022 Specialists - your chosen role grants r … [truncated]
+         image: "bedwars_mutations.jpg",
+         author: "pegasys",
+         mobileNotification: {
+           title: "Bedwars Mutations! \ud83e\uddec",
+           body: "Four new mutations - Guardians, random weapons, role perks and faster ores!"
+         },
+         callToAction: {
+           color: "blue",
+           label: "Play now!",
+           action: {
+             type: "playGame",
+ ... (1 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L6862-L6893` → after: `L561-L573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L561-L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/233.js#L561-L573) · [Before (L6862-L6893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/233.js#L6862-L6893)

```diff
- 
-           function Vp(xx) {
-             var px, gx;
-             return px = new mp({
-               props: {
-                 origData: xx[16](xx[19]),
-                 dataKey: xx[19],
-                 keyType: "private",
-                 keyPath: xx[3] + "." + xx[19],
-                 toggle: xx[0]
-               }
-             }), {
-               c: function() {
-                 (0, bx.YCL)(px.$$.fragment)
-               },
-               m: function(xx, Zx) {
- ... (16 more removed lines; see GitHub link above)
+         }
+       }, {
+         date: new Date("2026-08-14T12:00:00Z"),
+         title: "Miner's Delight! \u26cf\ufe0f \n Bedwars",
+         description: "A new Bedwars mutation!\n\n Ores respawn twice as fast, and have a 50% chance of dropping double.\n\n Look for it on the map vote.",
+         image: "bedwars_miners_delight.png",
+         author: "pegasys",
+         callToAction: {
+           color: "blue",
+           label: "Play now!",
+           action: {
+             type: "playGame",
+             game: "bedwars_4v4v4v4"
```

#### 29. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L6895-L6921` → after: `L575-L586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L575-L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/233.js#L575-L586) · [Before (L6895-L6921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/233.js#L6895-L6921)

```diff
- 
-           function Mp(xx, px) {
-             var gx, Zx, Px, Ux = px[21] < px[12] && Vp(px);
-             return {
-               key: xx,
-               first: null,
-               c: function() {
-                 gx = (0, bx.cSb)(), Ux && Ux.c(), Zx = (0, bx.cSb)(), this.first = gx
-               },
-               m: function(xx, px) {
-                 (0, bx.$Tr)(xx, gx, px), Ux && Ux.m(xx, px), (0, bx.$Tr)(xx, Zx, px), Px = !0
-               },
-               p: function(xx, gx) {
-                 (px = xx)[21] < px[12] ? Ux ? (Ux.p(px, gx), 4352 & gx && (0, bx.Ui)(Ux, 1)) : ((Ux = Vp(px)).c(), (0, bx.Ui)(Ux, 1), Ux.m(Zx.parentNode, Zx)) : Ux && ((0, bx.dvw)(), (0, bx.etI)(Ux, 1, 1, (function() {
-                   Ux = null
-                 })), (0, bx.gbL)())
- ... (11 more removed lines; see GitHub link above)
+         }
+       }, {
+         date: new Date("2026-08-11T12:00:00Z"),
+         title: "Bloxd Mobile Trailer",
+         description: "We have released the mobile trailer for Bloxd!",
+         youtubeVideoId: "icITize2H3g",
+         callToAction: {
+           color: "blue",
+           label: "Watch on YouTube",
+           action: {
+             type: "openUrl",
+             url: "https://www.youtube.com/shorts/icITize2H3g"
```

#### 30. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L6923-L6939` → after: `L588-L599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L588-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/233.js#L588-L599) · [Before (L6923-L6939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/233.js#L6923-L6939)

```diff
- 
-           function Gp(xx) {
-             var px, gx, Zx, Px, Ux = xx[14](xx[8].length - xx[12]) + "";
-             return {
-               c: function() {
-                 px = (0, bx.bGB)("div"), gx = (0, bx.fLW)(Ux), (0, bx.Ljt)(px, "class", "vc-log-tree-loadmore")
-               },
-               m: function(Ux, Fx) {
-                 (0, bx.$Tr)(Ux, px, Fx), (0, bx.R3I)(px, gx), Zx || (Px = (0, bx.oLt)(px, "click", xx[18]), Zx = !0)
-               },
-               p: function(xx, px) {
-                 4352 & px && Ux !== (Ux = xx[14](xx[8].length - xx[12]) + "") && (0, bx.rTO)(gx, Ux)
-               },
-               d: function(xx) {
-                 xx && (0, bx.ogt)(px), Zx = !1, Px()
-               }
- ... (1 more removed lines; see GitHub link above)
+         }
+       }, {
+         date: new Date("2026-07-28T12:00:00Z"),
+         title: "Bloxd Official Trailer",
+         description: "We have released the official trailer for Bloxd!",
+         youtubeVideoId: "2N4m-PXYZqM",
+         callToAction: {
+           color: "blue",
+           label: "Watch on YouTube",
+           action: {
+             type: "openUrl",
+             url: "https://www.youtube.com/watch?v=2N4m-PXYZqM"
```

#### 31. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L6941-L6972` → after: `L601-L617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L601-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/233.js#L601-L617) · [Before (L6941-L6972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/233.js#L6941-L6972)

```diff
- 
-           function Sp(xx) {
-             var px, gx;
-             return px = new mp({
-               props: {
-                 origData: xx[16]("__proto__"),
-                 dataKey: "__proto__",
-                 keyType: "private",
-                 keyPath: xx[3] + ".__proto__",
-                 toggle: xx[0]
-               }
-             }), {
-               c: function() {
-                 (0, bx.YCL)(px.$$.fragment)
-               },
-               m: function(xx, Zx) {
- ... (16 more removed lines; see GitHub link above)
+         }
+       }, {
+         date: new Date("2026-07-21T13:00:00Z"),
+         title: "Frontline - Missile Silo! \ud83d\ude80",
+         image: "missile_silo_map.jpg",
+         description: "The front has a second battlefield - a hidden mountain missile facility!\n \u2022 Maps now rotate every round: Shipment and Missile Silo back to back\n \u2022 Play with your friends in parties or solo\n \u2022 Earn brand new kits, like the Demon Ripper and W … [truncated]
+         author: ["Harry", "ellie"],
+         mobileNotification: {
+           title: "The new Missile Silo map for Frontline is here!",
+           body: "Fight it out on a brand new map!"
+         },
+         callToAction: {
+           color: "blue",
+           label: "Storm the frontline!",
+           action: {
+             type: "playGame",
+ ... (1 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L6974-L7008` → after: `L619-L635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L619-L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/233.js#L619-L635) · [Before (L6974-L7008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/233.js#L6974-L7008)

```diff
- 
-           function ip(xx) {
-             var px, gx, Zx, Px, Ux, Fx, fx;
-             Zx = new Lp({
-               props: {
-                 origData: xx[1],
-                 dataKey: xx[2],
-                 keyType: xx[4]
-               }
-             });
-             var zx = xx[6] && xx[5] && Qp(xx);
-             return {
-               c: function() {
-                 px = (0, bx.bGB)("div"), gx = (0, bx.bGB)("div"), (0, bx.YCL)(Zx.$$.fragment), Px = (0, bx.DhX)(), zx && zx.c(), (0, bx.Ljt)(gx, "class", "vc-log-tree-node"), (0, bx.Ljt)(px, "class", "vc-log-tree"), (0, bx.Ljt)(px, "data-keypath", xx[3]), (0, bx.VHj)(px, "vc-togg … [truncated]
-               },
-               m: function(kx, sx) {
- ... (19 more removed lines; see GitHub link above)
+         }
+       }, {
+         date: new Date("2026-07-20T13:00:00Z"),
+         title: "Slimes and Night are in Survival! \ud83c\udf19",
+         image: "day_night_slime.jpg",
+         description: "Will tamed slimes help you survive the night?\n \u2022 Day & Night is now enabled by default in survival\n \u2022 New rare slime mobs with bright slime trails\n \u2022 New mob settings for custom game devs",
+         author: ["Harry", "Tom"],
+         mobileNotification: {
+           title: "Slimes and Day & Night in Survival!",
+           body: "Survival is bigger than ever!"
+         },
+         callToAction: {
+           color: "blue",
+           label: "Try it now!",
+           action: {
+             type: "playGame",
+ ... (1 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L7010-L7132` → after: `L637-L653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L637-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/233.js#L637-L653) · [Before (L7010-L7132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/233.js#L7010-L7132)

```diff
- 
-           function rp(xx, gx, Zx) {
-             var Px, Ux, bx, fx = gx.origData,
-               zx = gx.dataKey,
-               kx = void 0 === zx ? void 0 : zx,
-               sx = gx.keyPath,
-               ax = void 0 === sx ? "" : sx,
-               wx = gx.keyType,
-               Nx = void 0 === wx ? "" : wx,
-               lx = gx.toggle,
-               Ix = void 0 === lx ? {} : lx,
-               cx = !1,
-               vx = !1,
-               dx = !1,
-               Yx = 50,
-               qx = 50;
- ... (107 more removed lines; see GitHub link above)
+         }
+       }, {
+         date: new Date("2026-07-15T09:00:00Z"),
+         title: "Containment Breach - New Anomalies! \ud83e\uddea",
+         image: "containmentBreachBroodfather.jpg",
+         description: 'Two new anomalies just breached containment:\n \u2022 ANOM-0808 "Broodfather" \ud83e\udddf - spawns zombies faster than you can kill them, and the corpses explode. Don\'t stand near the bodies!\n \u2022 ANOM-1033 "Deadlock" \ud83d\udca3 - the room is rigged  … [truncated]
+         author: "ellie",
+         mobileNotification: {
+           title: "Containment Breach update \ud83e\uddea",
+           body: "Face the Broodfather & Deadlock, and build your perfect loadout!"
+         },
+         callToAction: {
+           color: "blue",
+           label: "Fight the new anomalies!",
+           action: {
+             type: "playGame",
+ ... (1 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L7134-L7137` → after: `L655-L671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L655-L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/233.js#L655-L671) · [Before (L7134-L7137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/233.js#L7134-L7137)

```diff
- 
-           function Pg(xx, px, gx) {
-             var Zx = xx.slice();
-             return Zx[12] = px[gx], Zx
+         }
+       }, {
+         date: new Date("2026-07-08T09:00:00Z"),
+         title: "Bedwars ranked 1v1 and new 4v4 map",
+         image: "4v4_interchange.jpg",
+         description: "New ranked Bedwars mode for 1v1! \u2694\ufe0f\nSmaller map and faster pace, no teammates to blame now.\n\nAnd try out the new 4v4 map, Interchange! \ud83d\ude97\n\nAlso includes quality of life changes:\n \u2022 Win streak system\n \u2022 MVP system\n \u2022 … [truncated]
+         author: ["Harry", "jasninus", "pixelbaker"],
+         mobileNotification: {
+           title: "Play 1v1 Bedwars now!",
+           body: "Also try out new 4v4 Map: Interchange! \u2694\ufe0f"
+         },
+         callToAction: {
+           color: "blue",
+           label: "Play 1v1 now!",
+           action: {
+             type: "playGame",
+ ... (1 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L7139-L7181` → after: `L673-L731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L673-L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/233.js#L673-L731) · [Before (L7139-L7181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/233.js#L7139-L7181)

```diff
- 
-           function Ug(xx) {
-             for (var px, gx, Zx, Px, Ux, Fx, fx, zx, kx, sx, ax, wx, Nx, lx = [], Ix = new Map, cx = xx[0].groupLevel && bg(xx), vx = xx[2] > 0 && fg(), dx = xx[1] && zg(xx), Yx = xx[0].repeated && kg(xx), qx = xx[0].data, hx = function(xx) {
-                 return xx[11]
-               }, nx = 0; nx < qx.length; nx += 1) {
-               var ox = Zg(xx, qx, nx),
-                 Lx = hx(ox);
-               Ix.set(Lx, lx[nx] = wg(Lx, ox))
-             }
-             return kx = new Np({
-               props: {
-                 handler: xx[6]
-               }
-             }), {
-               c: function() {
-                 px = (0, bx.bGB)("div"), cx && cx.c(), gx = (0, bx.DhX)(), vx && vx.c(), Zx = (0, bx.DhX)(), dx && dx.c(), Px = (0, bx.DhX)(), Yx && Yx.c(), Ux = (0, bx.DhX)(), Fx = (0, bx.bGB)("div");
- ... (27 more removed lines; see GitHub link above)
+         }
+       }, {
+         date: new Date("2026-07-06T09:00:00Z"),
+         title: "Frontline \u2694\ufe0f vs Containment Breach \ud83e\uddea",
+         image: "FrontlineVContainmentBreach.png",
+         description: "Two new games are here, with two completely different fights. Which one's your favorite?\nFrontline \u2694\ufe0f :\n \u2022 Classic all-out warfare on a massive scale\n \u2022 Grab a vehicle, capture points for your team, and earn new powerful kits!\nContain … [truncated]
+         author: ["ellie", "Harry"],
+         mobileNotification: {
+           title: "Two new squad shooters \u2694\ufe0f\ud83e\uddea",
+           body: "Frontline 12v12 war or co-op Containment Breach - pick your fight!"
+         }
+       }, {
+         date: new Date("2026-07-01T09:00:00Z"),
+         title: "New Pirates map \ud83c\udff4\u200d\u2620\ufe0f",
+         description: "Play the new Pirates map - Dynasty Docks!",
+         image: "dynasty_docks.jpg",
+ ... (43 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L7183-L7209` → after: `L733-L745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L733-L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/233.js#L733-L745) · [Before (L7183-L7209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/233.js#L7183-L7209)

```diff
- 
-           function bg(xx) {
-             for (var px, gx = new Array(xx[0].groupLevel), Zx = [], Px = 0; Px < gx.length; Px += 1) Zx[Px] = Fg(Pg(xx, gx, Px));
-             return {
-               c: function() {
-                 for (var xx = 0; xx < Zx.length; xx += 1) Zx[xx].c();
-                 px = (0, bx.cSb)()
-               },
-               m: function(xx, gx) {
-                 for (var Px = 0; Px < Zx.length; Px += 1) Zx[Px].m(xx, gx);
-                 (0, bx.$Tr)(xx, px, gx)
-               },
-               p: function(xx, Px) {
-                 if (1 & Px) {
-                   var Ux;
-                   for (gx = new Array(xx[0].groupLevel), Ux = 0; Ux < gx.length; Ux += 1) {
- ... (11 more removed lines; see GitHub link above)
+         }
+       }, {
+         date: new Date("2026-06-22T13:00:00Z"),
+         title: "New Lighting Items! \ud83d\udd26",
+         description: "\n\u2022 Added Mining Helmet and Flashlight\n\u2022 Added Wood Clock and Gold Clock to Day & Night\n\u2022 Added an alternate (easier) torch recipe\n\u2022 Rare Draugr Warper mob spawns at night\n\u2022 Lots of lighting and material fixes\n\u2022 More Day &  … [truncated]
+         image: "flashlight_mining_helmet.jpg",
+         author: ["Harry", "Tom"],
+         callToAction: {
+           color: "blue",
+           label: "Try now in Day & Night!",
+           action: {
+             type: "playGame",
+             game: "classic_survivalDayNight"
```

#### 37. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L7211-L7225` → after: `L747-L759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L747-L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/233.js#L747-L759) · [Before (L7211-L7225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/233.js#L7211-L7225)

```diff
- 
-           function Fg(xx) {
-             var px;
-             return {
-               c: function() {
-                 px = (0, bx.bGB)("i"), (0, bx.Ljt)(px, "class", "vc-log-padding")
-               },
-               m: function(xx, gx) {
-                 (0, bx.$Tr)(xx, px, gx)
-               },
-               p: bx.ZTd,
-               d: function(xx) {
-                 xx && (0, bx.ogt)(px)
-               }
-             }
+         }
+       }, {
+         date: new Date("2026-06-22T12:00:00Z"),
+         title: "\u2694\ufe0f New Weapons in PvP Civilisation! \u2694\ufe0f",
+         description: "Pick your loadout at the Weaponmaster in the safe zone!\n\u2022 Sword: Balanced reach and speed - the all-rounder\n\u2022 Axe: Slow swing, heavy hits\n\u2022 Spear: Long reach plus a dash - difficult to master but rewarding\n\u2022 Dagger: Fast combos and ba … [truncated]
+         image: "pvp_civ_weapons.png",
+         author: "pegasys",
+         callToAction: {
+           color: "blue",
+           label: "Try it now!",
+           action: {
+             type: "playGame",
+             game: "pvpCiv"
```

#### 38. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L7227-L7240` → after: `L761-L807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L761-L807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/233.js#L761-L807) · [Before (L7227-L7240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/233.js#L7227-L7240)

```diff
- 
-           function fg(xx) {
-             var px;
-             return {
-               c: function() {
-                 px = (0, bx.bGB)("div"), (0, bx.Ljt)(px, "class", "vc-log-group-toggle")
-               },
-               m: function(xx, gx) {
-                 (0, bx.$Tr)(xx, px, gx)
-               },
-               d: function(xx) {
-                 xx && (0, bx.ogt)(px)
-               }
-             }
+         }
+       }, {
+         date: new Date("2026-06-12T14:00:00Z"),
+         title: "Go to the moon! \ud83d\ude80\ud83c\udf15",
+         description: "You can now go to the moon in Build a Factory \ud83c\udfed\nFind the new Lunite ore on the moon and use it to build Tier 2 machines \u26cf\ufe0f\nTier 2 machines work faster and can produce duplicate items \u26a1",
+         image: "survival_factory_update_5.jpg",
+         author: ["jasninus", "Harry", "Dirty Flea Sack"],
+         callToAction: {
+           color: "blue",
+           label: "Lift off now!",
+           action: {
+             type: "playGame",
+             game: "classic_survivalFactoryPersistent"
+           }
+         },
+         mobileNotification: {
+ ... (31 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L7242-L7258` → after: `L809-L827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L809-L827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/233.js#L809-L827) · [Before (L7242-L7258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/233.js#L7242-L7258)

```diff
- 
-           function zg(xx) {
-             var px, gx;
-             return {
-               c: function() {
-                 px = (0, bx.bGB)("div"), gx = (0, bx.fLW)(xx[3]), (0, bx.Ljt)(px, "class", "vc-log-time")
-               },
-               m: function(xx, Zx) {
-                 (0, bx.$Tr)(xx, px, Zx), (0, bx.R3I)(px, gx)
-               },
-               p: function(xx, px) {
-                 8 & px && (0, bx.rTO)(gx, xx[3])
-               },
-               d: function(xx) {
-                 xx && (0, bx.ogt)(px)
-               }
- ... (1 more removed lines; see GitHub link above)
+         }
+       }, {
+         date: new Date("2026-06-08T12:00:00Z"),
+         title: "Backrooms VS PvP Civilisation!",
+         description: "Two new limited time game modes are here for you to try:\n\n\ud83d\udfe8\ud83d\udfe8Backrooms\ud83d\udfe8\ud83d\udfe8:\n \u2022 Navigate endless yellow halls with your squad and find the blue room to escape \ud83d\udfe6\n \u2022 Watch out for the Stalker - s … [truncated]
+         image: "backrooms_vs_pvp_civ.jpg",
+         author: ["pegasys", "Harry"]
+       }, {
+         date: new Date("2026-06-05T11:00:00Z"),
+         title: "Build a Factory classic mode cheaper recipes!",
+         description: "Made all factory recipes in the Build a Factory classic mode considerably cheaper \ud83d\udd27\ud83d\udcb8\nGo try it out if you want to build a factory even faster! \u26a1\ud83c\udfed",
+         image: "survival_factory_update_4.jpg",
+         author: ["jasninus"],
+         callToAction: {
+           color: "blue",
+           label: "Automate now!",
+ ... (3 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L7260-L7276` → after: `L829-L841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L829-L841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/233.js#L829-L841) · [Before (L7260-L7276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/233.js#L7260-L7276)

```diff
- 
-           function kg(xx) {
-             var px, gx, Zx, Px = xx[0].repeated + "";
-             return {
-               c: function() {
-                 px = (0, bx.bGB)("div"), gx = (0, bx.bGB)("i"), Zx = (0, bx.fLW)(Px), (0, bx.Ljt)(px, "class", "vc-log-repeat")
-               },
-               m: function(xx, Px) {
-                 (0, bx.$Tr)(xx, px, Px), (0, bx.R3I)(px, gx), (0, bx.R3I)(gx, Zx)
-               },
-               p: function(xx, px) {
-                 1 & px && Px !== (Px = xx[0].repeated + "") && (0, bx.rTO)(Zx, Px)
-               },
-               d: function(xx) {
-                 xx && (0, bx.ogt)(px)
-               }
- ... (1 more removed lines; see GitHub link above)
+         }
+       }, {
+         date: new Date("2026-06-05T10:59:00Z"),
+         title: "The Bloxd SMP - Season 2!",
+         description: "The Bloxd SMP has been updated with a new season!\n\u2022 Earn lottery tickets to redeem for rare uncraftable items\n\u2022 Sell enchanted items at the marketplace\n\u2022 Economy and worlds have been reset",
+         image: "bloxd_smp2_update.jpg",
+         author: ["Stan"],
+         callToAction: {
+           color: "blue",
+           label: "Try it now",
+           action: {
+             type: "playGame",
+             game: "classic_smp2"
```

#### 41. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L7278-L7306` → after: `L843-L861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L843-L861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/233.js#L843-L861) · [Before (L7278-L7306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/233.js#L7278-L7306)

```diff
- 
-           function sg(xx) {
-             var px, gx;
-             return px = new Lp({
-               props: {
-                 origData: xx[9].origData,
-                 style: xx[9].style
-               }
-             }), {
-               c: function() {
-                 (0, bx.YCL)(px.$$.fragment)
-               },
-               m: function(xx, Zx) {
-                 (0, bx.yef)(px, xx, Zx), gx = !0
-               },
-               p: function(xx, gx) {
- ... (13 more removed lines; see GitHub link above)
+         }
+       }, {
+         date: new Date("2026-06-04T12:00:00Z"),
+         title: "Eat to Grow vs Break Lucky Blocks for Aura !",
+         description: "Two brand new games just dropped - go check them out!\n\nEat to Grow:\n Eat the map and grow to crazy sizes! \ud83c\udfd9\ufe0f\n Can you become the biggest in the lobby?\n\nBreak Lucky Blocks for Aura:\nMine lucky blocks, roll auras, and increase your luck! … [truncated]
+         image: "aura-vs-eat.jpg",
+         author: ["ellie"]
+       }, {
+         date: new Date("2026-06-03T13:00:00Z"),
+         title: "Day & Night Update! \ud83c\udf1e",
+         description: "Sleeping, sun damage, stats, and more!\n\u2022 You can skip the night when players are sleeping\n\u2022 Hostile mobs take damage from sunlight\n\u2022 Number of days survived is now tracked\n\u2022 Better sunset and difficulty balancing",
+         image: "day_night_sunlight.jpg",
+         author: ["Tom"],
+         callToAction: {
+           color: "blue",
+           label: "Try it now!",
+ ... (3 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L7308-L7337` → after: `L863-L875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L863-L875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/233.js#L863-L875) · [Before (L7308-L7337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/233.js#L7308-L7337)

```diff
- 
-           function ag(xx) {
-             var px, gx;
-             return px = new Ep({
-               props: {
-                 origData: xx[9].origData,
-                 keyPath: String(xx[11]),
-                 toggle: xx[0].toggle
-               }
-             }), {
-               c: function() {
-                 (0, bx.YCL)(px.$$.fragment)
-               },
-               m: function(xx, Zx) {
-                 (0, bx.yef)(px, xx, Zx), gx = !0
-               },
- ... (14 more removed lines; see GitHub link above)
+         }
+       }, {
+         date: new Date("2026-06-03T12:00:00Z"),
+         title: "Build a Factory Auto Harvester!",
+         description: "\u2022 The Auto Harvester will automatically harvest and replant crops around it \ud83c\udf3e\n\u2022 Did some FPS and server optimizations yesterday and today \ud83d\ude80\n\u2022 Also allowed special pipes to connect directly to other special pipes \ud83d\ … [truncated]
+         image: "survival_factory_update_3.jpg",
+         author: ["jasninus", "Harry"],
+         callToAction: {
+           color: "blue",
+           label: "Play now!",
+           action: {
+             type: "playGame",
+             game: "classic_survivalFactoryPersistent"
```

#### 43. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L7339-L7371` → after: `L877-L889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L877-L889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/233.js#L877-L889) · [Before (L7339-L7371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/233.js#L7339-L7371)

```diff
- 
-           function wg(xx, px) {
-             var gx, Zx, Px, Ux, Fx, fx, zx = [ag, sg],
-               kx = [];
- 
-             function sx(xx, px) {
-               return 1 & px && (Zx = null), null == Zx && (Zx = !!xx[4](xx[9].origData)), Zx ? 0 : 1
-             }
-             return Px = sx(px, -1), Ux = kx[Px] = zx[Px](px), {
-               key: xx,
-               first: null,
-               c: function() {
-                 gx = (0, bx.cSb)(), Ux.c(), Fx = (0, bx.cSb)(), this.first = gx
-               },
-               m: function(xx, px) {
-                 (0, bx.$Tr)(xx, gx, px), kx[Px].m(xx, px), (0, bx.$Tr)(xx, Fx, px), fx = !0
- ... (17 more removed lines; see GitHub link above)
+         }
+       }, {
+         date: new Date("2026-05-29T12:00:00Z"),
+         title: "Build a Factory persistent mode!",
+         description: "Tired of the world getting reset every 6 hours?\nYou can now build for as long as you'd like in the persistent mode! \ud83c\udfed\nLimitations on how many machines you can build per chunk do exist though.\nAlso added Merger Pipes",
+         image: "survival_factory_persistent.jpg",
+         author: ["jasninus"],
+         callToAction: {
+           color: "blue",
+           label: "Try it now!",
+           action: {
+             type: "playGame",
+             game: "classic_survivalFactoryPersistent"
```

#### 44. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L7373-L7398` → after: `L891-L903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L891-L903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/233.js#L891-L903) · [Before (L7373-L7398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/233.js#L7373-L7398)

```diff
- 
-           function Ng(xx) {
-             var px, gx, Zx = xx[0] && Ug(xx);
-             return {
-               c: function() {
-                 Zx && Zx.c(), px = (0, bx.cSb)()
-               },
-               m: function(xx, Px) {
-                 Zx && Zx.m(xx, Px), (0, bx.$Tr)(xx, px, Px), gx = !0
-               },
-               p: function(xx, gx) {
-                 var Px = gx[0];
-                 xx[0] ? Zx ? (Zx.p(xx, Px), 1 & Px && (0, bx.Ui)(Zx, 1)) : ((Zx = Ug(xx)).c(), (0, bx.Ui)(Zx, 1), Zx.m(px.parentNode, px)) : Zx && ((0, bx.dvw)(), (0, bx.etI)(Zx, 1, 1, (function() {
-                   Zx = null
-                 })), (0, bx.gbL)())
-               },
- ... (10 more removed lines; see GitHub link above)
+         }
+       }, {
+         date: new Date("2026-05-28T12:00:00Z"),
+         title: "Solar panels and new pipes!",
+         description: "Try out the new blocks in Build a Factory! \ud83c\udfed\n\u2022 Connect an Auto Miner to a Solar Panel using Wire to power it for free! \u2600\ufe0f\n\u2022 Use Splitter Pipes to split items into multiple outputs! \u2b05\ufe0f\u27a1\ufe0f\n\u2022 Use Filter  … [truncated]
+         image: "survival_factory_update_1.jpg",
+         author: ["jasninus"],
+         callToAction: {
+           color: "blue",
+           label: "Try it now!",
+           action: {
+             type: "playGame",
+             game: "classic_survivalFactory"
```

#### 45. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L7400-L7542` → after: `L905-L917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L905-L917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/233.js#L905-L917) · [Before (L7400-L7542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/233.js#L7400-L7542)

```diff
- 
-           function lg(xx, gx, Zx) {
-             var Px = gx.log,
-               Ux = gx.showTimestamps,
-               bx = void 0 !== Ux && Ux,
-               fx = gx.groupHeader,
-               zx = void 0 === fx ? 0 : fx,
-               kx = (0, Fx.x)(),
-               sx = "",
-               ax = function(xx, px) {
-                 var gx = "000" + xx;
-                 return gx.substring(gx.length - px)
-               };
-             return (0, Fx.H3)((function() {
-               gg.use()
-             })), (0, Fx.ev)((function() {
- ... (127 more removed lines; see GitHub link above)
+         }
+       }, {
+         date: new Date("2026-05-26T13:00:00Z"),
+         title: "Day & Night Survival! \ud83c\udf19",
+         description: "Fight for survival with a day-night cycle. Make the most of the day by getting geared and storing your loot somewhere safe. Use torches to protect your base from the monsters that thrive at night!",
+         image: "day_night_survival.jpg",
+         author: ["Tom"],
+         callToAction: {
+           color: "blue",
+           label: "Try it now!",
+           action: {
+             type: "playGame",
+             game: "classic_survivalDayNight"
```

#### 46. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L7544-L8030` → after: `L919-L931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L919-L931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/233.js#L919-L931) · [Before (L7544-L8030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/233.js#L7544-L8030)

```diff
- 
-           function Xg(xx, px, gx) {
-             var Zx, Px = px.$$slots,
-               Ux = void 0 === Px ? {} : Px,
-               fx = px.$$scope,
-               zx = px.show,
-               kx = void 0 === zx ? !Hg() : zx,
-               sx = px.top,
-               ax = px.wq,
-               wx = void 0 === ax ? function() {} : ax,
-               Nx = null,
-               lx = Hg();
-             return (0, Fx.H3)((function() {
-               if (kx && wx(Zx.getBoundingClientRect().height), lx) {
-                 var xx = Bg();
-                 (Nx = new xx((function(xx) {
- ... (471 more removed lines; see GitHub link above)
+         }
+       }, {
+         date: new Date("2026-05-26T12:00:00Z"),
+         title: "Try out Build a Factory!",
+         description: "Automate mining and crafting in this new survival mode \ud83c\udfed\nBuild a rocket to win \ud83d\ude80 Who can do it the fastest? \ud83c\udfc6\n\nUse the new blocks: Auto Miner, Auto Crafter and Pipes!",
+         image: "survival_factory.jpg",
+         author: ["jasninus", "Harry"],
+         callToAction: {
+           color: "blue",
+           label: "Automate now!",
+           action: {
+             type: "playGame",
+             game: "classic_survivalFactory"
```

#### 47. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L8032-L8055` → after: `L933-L951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L933-L951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/233.js#L933-L951) · [Before (L8032-L8055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/233.js#L8032-L8055)

```diff
- 
-           function kZ(xx) {
-             var px, gx = xx[24].empty,
-               Zx = (0, bx.nuO)(gx, xx, xx[31], ZZ);
-             return {
-               c: function() {
-                 Zx && Zx.c()
-               },
-               m: function(xx, gx) {
-                 Zx && Zx.m(xx, gx), px = !0
-               },
-               p: function(xx, Px) {
-                 Zx && Zx.p && (!px || 1 & Px[1]) && (0, bx.kmG)(Zx, gx, xx, xx[31], px ? (0, bx.u2N)(gx, xx[31], Px, gZ) : (0, bx.VOJ)(xx[31]), ZZ)
-               },
-               i: function(xx) {
-                 px || ((0, bx.Ui)(Zx, xx), px = !0)
- ... (8 more removed lines; see GitHub link above)
+         }
+       }, {
+         date: new Date("2026-05-22T13:53:00Z"),
+         title: "\u2747\ufe0f New Cave Blocks! \u2747\ufe0f",
+         description: "New blocks can be found in caves! While lighting would normally make caves dark, these new light sources will glow, helping you discover underground treasures. \ud83c\udf44",
+         image: "cave_decorations.jpg",
+         author: ["Harry", "Tom"]
+       }, {
+         date: new Date("2026-05-20T12:50:00Z"),
+         title: "\ud83c\udfdc\ufe0f Core Defenders Desert Map! \ud83c\udfdc\ufe0f",
+         description: "Core Defenders gets a brand new map and a huge gear expansion!\n\n\ud83c\udfdc\ufe0f Explore the treacherous Desert Map with new terrain and bosses!\n\u2694\ufe0f Unleash devastating damage with all-new swords, bow, and arrow upgrades!\n\u2728 Upgrade your a … [truncated]
+         image: "core-defenders-desert.jpg",
+         author: ["Harry", "ellie"],
+         callToAction: {
+           color: "blue",
+           label: "Fight in the Sand!",
+ ... (3 more added lines; see GitHub link above)
```

#### 48. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L8057-L8092` → after: `L953-L965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L953-L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/233.js#L953-L965) · [Before (L8057-L8092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/233.js#L8057-L8092)

```diff
- 
-           function sZ(xx) {
-             for (var px, gx, Zx = [], Px = new Ag, Ux = xx[10], Fx = function(xx) {
-                 return xx[53].key
-               }, fx = 0; fx < Ux.length; fx += 1) {
-               var zx = PZ(xx, Ux, fx),
-                 kx = Fx(zx);
-               Px.set(kx, Zx[fx] = wZ(kx, zx))
-             }
-             return {
-               c: function() {
-                 for (var xx = 0; xx < Zx.length; xx += 1) Zx[xx].c();
-                 px = (0, bx.cSb)()
-               },
-               m: function(xx, Px) {
-                 for (var Ux = 0; Ux < Zx.length; Ux += 1) Zx[Ux].m(xx, Px);
- ... (20 more removed lines; see GitHub link above)
+         }
+       }, {
+         date: new Date("2026-05-19T13:00:00Z"),
+         title: "\ud83d\udc1d33% off the Bee Pack for World Bee Day!\ud83d\udc1d",
+         description: "To celebrate World Bee Day, the Bee Pack is 33% off until end of day on May 20th!\n\nBees pollinate the food we eat and sustain the ecosystems we depend on, let's celebrate them this World Bee Day!",
+         image: "beePackSale.jpg",
+         author: "Oliver",
+         callToAction: {
+           color: "rainbow",
+           label: "Go to Shop!",
+           action: {
+             type: "openMenu",
+             menu: fP.r.COSMETIC_SHOP
```

#### 49. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L8094-L8131` → after: `L967-L979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L967-L979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/233.js#L967-L979) · [Before (L8094-L8131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/233.js#L8094-L8131)

```diff
- 
-           function aZ(xx) {
-             var px, gx, Zx = xx[24].item,
-               Px = (0, bx.nuO)(Zx, xx, xx[31], bZ),
-               Ux = Px || function() {
-                 var xx;
-                 return {
-                   c: function() {
-                     xx = (0, bx.fLW)("Missing template")
-                   },
-                   m: function(px, gx) {
-                     (0, bx.$Tr)(px, xx, gx)
-                   },
-                   d: function(px) {
-                     px && (0, bx.ogt)(xx)
-                   }
- ... (22 more removed lines; see GitHub link above)
+         }
+       }, {
+         date: new Date("2026-05-14T13:00:00Z"),
+         title: "\u2728New Cosmetic Packs!\u2728",
+         description: "The Cosmetic Shop has been refreshed, check out our 3 brand new packs!\n\n\ud83c\udfa9 High Society: Suit up with top hats, monocles and aristocratic flair.\n\ud83d\udc1d Bee: Buzz around as a bee, with a bee keeper and a gardener.\n\u269c\ufe0f Medieval: Kn … [truncated]
+         image: "cosmetics2.jpg",
+         author: ["Harry", "Oliver"],
+         callToAction: {
+           color: "rainbow",
+           label: "Go to Shop!",
+           action: {
+             type: "openMenu",
+             menu: fP.r.COSMETIC_SHOP
```

#### 50. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L8133-L8179` → after: `L981-L993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L981-L993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/233.js#L981-L993) · [Before (L8133-L8179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/233.js#L8133-L8179)

```diff
- 
-           function wZ(xx, px) {
-             var gx, Zx, Px;
- 
-             function Ux() {
-               for (var xx, gx = arguments.length, Zx = new Array(gx), Px = 0; Px < gx; Px++) Zx[Px] = arguments[Px];
-               return (xx = px)[26].apply(xx, [px[53]].concat(Zx))
-             }
-             return Zx = new Dg({
-               props: {
-                 show: px[53].show,
-                 top: px[9][px[53].index],
-                 wq: Ux,
-                 $$slots: {
-                   default: [aZ]
-                 },
- ... (31 more removed lines; see GitHub link above)
+         }
+       }, {
+         date: new Date("2026-05-13T14:30:00Z"),
+         title: "Core Defenders - Brave the Night",
+         description: "How far can you get in Core Defenders?!\nBrave infinite waves, giant boss mobs, and wild beasts.\nUpgrade your core for more health, buffs, and to unlock new tower slots!\nTry out the new bomb turrets, which target the highest-health enemies in their range." … [truncated]
+         image: "core-defenders-brave-the-night.jpg",
+         author: ["ellie"],
+         callToAction: {
+           color: "blue",
+           label: "Brave the Night!",
+           action: {
+             type: "playGame",
+             game: "coreDefenders"
```

#### 51. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L8181-L8204` → after: `L995-L1007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L995-L1007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/233.js#L995-L1007) · [Before (L8181-L8204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/233.js#L8181-L8204)

```diff
- 
-           function NZ(xx) {
-             var px, gx, Zx = xx[24].footer,
-               Px = (0, bx.nuO)(Zx, xx, xx[31], pZ);
-             return {
-               c: function() {
-                 px = (0, bx.bGB)("div"), Px && Px.c(), (0, bx.Ljt)(px, "class", "vc-scroller-footer")
-               },
-               m: function(Zx, Ux) {
-                 (0, bx.$Tr)(Zx, px, Ux), Px && Px.m(px, null), xx[28](px), gx = !0
-               },
-               p: function(xx, px) {
-                 Px && Px.p && (!gx || 1 & px[1]) && (0, bx.kmG)(Px, Zx, xx, xx[31], gx ? (0, bx.u2N)(Zx, xx[31], px, xZ) : (0, bx.VOJ)(xx[31]), pZ)
-               },
-               i: function(xx) {
-                 gx || ((0, bx.Ui)(Px, xx), gx = !0)
- ... (8 more removed lines; see GitHub link above)
+         }
+       }, {
+         date: new Date("2026-05-13T12:00:00Z"),
+         title: "\ud83d\udd2b\ud83d\udc08 Pets pack heat in Survival with Guns!",
+         description: "Tame a mob and they'll fight by your side, armed with their own gun.\n\n Each pet type can have a range of different guns so try and get the strongest! \ud83d\udcaa",
+         image: "pets_with_guns.png",
+         author: ["pegasys"],
+         callToAction: {
+           color: "blue",
+           label: "Try it now!",
+           action: {
+             type: "playGame",
+             game: "classic_survivalGuns"
```

#### 52. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L8206-L8223` → after: `L1009-L1027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR1009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L1009-L1027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/233.js#L1009-L1027) · [Before (L8206-L8223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/233.js#L8206-L8223)

```diff
- 
-           function lZ(xx) {
-             var px, gx, Zx = xx[7] + "%",
-               Px = xx[8] + "%";
-             return {
-               c: function() {
-                 px = (0, bx.bGB)("div"), gx = (0, bx.bGB)("div"), (0, bx.Ljt)(gx, "class", "vc-scroller-scrollbar-thumb"), (0, bx.czc)(gx, "height", Zx, !1), (0, bx.czc)(gx, "top", Px, !1), (0, bx.Ljt)(px, "class", "vc-scroller-scrollbar-track"), (0, bx.czc)(px, "display", xx[7]  … [truncated]
-               },
-               m: function(xx, Zx) {
-                 (0, bx.$Tr)(xx, px, Zx), (0, bx.R3I)(px, gx)
-               },
-               p: function(xx, Ux) {
-                 128 & Ux[0] && Zx !== (Zx = xx[7] + "%") && (0, bx.czc)(gx, "height", Zx, !1), 256 & Ux[0] && Px !== (Px = xx[8] + "%") && (0, bx.czc)(gx, "top", Px, !1), 128 & Ux[0] && (0, bx.czc)(px, "display", xx[7] < 100 ? "block" : "none", !1)
-               },
-               d: function(xx) {
-                 xx && (0, bx.ogt)(px)
- ... (2 more removed lines; see GitHub link above)
+         }
+       }, {
+         date: new Date("2026-05-12T13:00:00Z"),
+         title: "Emotes are here! \ud83d\udc4b",
+         description: "Hold Z, middle mouse click, or press the Emote button to open the emote wheel.\n\nWave at a friend, cheer on a teammate, or sit down and admire your build!",
+         image: "emotes.jpg",
+         author: ["Oliver", "Harry"]
+       }, {
+         date: new Date("2026-05-11T12:00:00Z"),
+         title: "New game: Survival with Guns!",
+         description: "A brand new twist on Survival has arrived! \ud83d\udd2b\n\u2022 Craft a variety of guns from materials like wood, stone, iron, gold, diamond and moonstone\n\u2022 Watch out for armed mobs. Zombies, Skeletons, Golems and even Draugr Knights now pack heat!\n\u … [truncated]
+         image: "survival_guns.jpg",
+         author: ["pegasys"],
+         callToAction: {
+           color: "blue",
+           label: "Try it now!",
+ ... (3 more added lines; see GitHub link above)
```

#### 53. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L8225-L8274` → after: `L1029-L1041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR1029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L1029-L1041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/233.js#L1029-L1041) · [Before (L8225-L8274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/233.js#L8225-L8274)

```diff
- 
-           function IZ(xx) {
-             var px, gx, Zx, Px, Ux, Fx, fx, zx, kx, sx, ax, wx = xx[15].header && zZ(xx),
-               Nx = [sZ, kZ],
-               lx = [];
- 
-             function Ix(xx, px) {
-               return xx[0].length ? 0 : 1
-             }
-             Ux = Ix(xx), Fx = lx[Ux] = Nx[Ux](xx);
-             var cx = xx[15].footer && NZ(xx),
-               vx = xx[1] && lZ(xx);
-             return {
-               c: function() {
-                 px = (0, bx.bGB)("div"), gx = (0, bx.bGB)("div"), wx && wx.c(), Zx = (0, bx.DhX)(), Px = (0, bx.bGB)("div"), Fx.c(), fx = (0, bx.DhX)(), cx && cx.c(), zx = (0, bx.DhX)(), vx && vx.c(), (0, bx.Ljt)(Px, "class", "vc-scroller-items"), (0, bx.Ljt)(gx, "class", "vc-scr … [truncated]
-               },
- ... (34 more removed lines; see GitHub link above)
+         }
+       }, {
+         date: new Date("2026-05-08T13:00:00Z"),
+         title: "Sky Islands perks and diamond bounty",
+         description: "Sky Islands now has perks, buy them from the perks NPC in the lobby!\nThere are also added diamond bounties on the diamond spawner island \ud83d\udc8e\nThe diamond spawner on the spiky ice island will now spawn more diamonds, but staying too long puts a mark … [truncated]
+         image: "sky_islands_perks.jpg",
+         author: ["jasninus"],
+         callToAction: {
+           color: "blue",
+           label: "Try it now!",
+           action: {
+             type: "playGame",
+             game: "skyIslands"
```

#### 54. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L8276-L8691` → after: `L1043-L1055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR1043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L1043-L1055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/233.js#L1043-L1055) · [Before (L8276-L8691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/233.js#L8276-L8691)

```diff
- 
-           function cZ(xx, px, gx) {
-             var Zx, Px, Ux, fx, zx, kx, sx, ax = px.$$slots,
-               wx = void 0 === ax ? {} : ax,
-               Nx = px.$$scope,
-               lx = (0, bx.XGm)(wx),
-               Ix = this && this.__awaiter || function(xx, px, gx, Zx) {
-                 return new(gx || (gx = Promise))((function(Px, Ux) {
-                   function bx(xx) {
-                     try {
-                       fx(Zx.next(xx))
-                     } catch (xx) {
-                       Ux(xx)
-                     }
-                   }
- 
- ... (400 more removed lines; see GitHub link above)
+         }
+       }, {
+         date: new Date("2026-05-07T13:00:00Z"),
+         title: "\ud83d\udea8Cosmetic Shop Refresh!",
+         description: "The Cosmetic Shop is being refreshed on May 14th, and the current packs are leaving, this is your last chance to grab them!\n\nHere's a sneak peek of what's coming \ud83d\udc40\n\n\u203c\ufe0f The Y2K, Spring and Astro packs will disappear, so pick them up n … [truncated]
+         image: "newCosmetics.jpg",
+         author: ["Harry", "Oliver"],
+         callToAction: {
+           color: "rainbow",
+           label: "Go to Shop!",
+           action: {
+             type: "openMenu",
+             menu: fP.r.COSMETIC_SHOP
```

#### 55. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L8693-L8723` → after: `L1057-L1075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR1057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L1057-L1075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/233.js#L1057-L1075) · [Before (L8693-L8723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/233.js#L8693-L8723)

```diff
- 
-           function qZ(xx) {
-             var px, gx;
-             return (px = new cg({
-               props: {
-                 slot: "item",
-                 log: xx[16],
-                 showTimestamps: xx[1],
-                 groupHeader: xx[16].groupHeader
-               }
-             })).$on("groupCollapsed", xx[6]), {
-               c: function() {
-                 (0, bx.YCL)(px.$$.fragment)
-               },
-               m: function(xx, Zx) {
-                 (0, bx.yef)(px, xx, Zx), gx = !0
- ... (15 more removed lines; see GitHub link above)
+         }
+       }, {
+         date: new Date("2026-05-07T12:00:00Z"),
+         title: "Heroes vs Brainrots & Core Defenders are here!",
+         description: "Two brand new games just dropped - go check them out!\n\nHeroes vs Brainrots:\nSuit up as a hero or unleash chaos as a brainrot in this all - out PvP showdown \ud83e\uddb8\nMaster your powers, rack up the kills, and prove who really runs this city \ud83d\udc … [truncated]
+         image: "heroes_vs_core.jpg",
+         author: ["ellie", "Harry"]
+       }, {
+         date: new Date("2026-05-05T12:00:00Z"),
+         title: "5 More New Guns in Cube Warfare!",
+         description: "5 brand new guns are now available in Cube Warfare! Unlock them from the shop and take them into Teams or Free-For-All, or try them all out in Gun Game:\n\u2022 SKAR: Hard hitting automatic assault rifle\n\u2022 Mini Izu: Rapid-fire machine pistol\n\u2022 DM … [truncated]
+         image: "new_guns_2.jpg",
+         author: ["pegasys"],
+         callToAction: {
+           color: "blue",
+           label: "Try them out",
+ ... (3 more added lines; see GitHub link above)
```

#### 56. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L8725-L8745` → after: `L1077-L1089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR1077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L1077-L1089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/233.js#L1077-L1089) · [Before (L8725-L8745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/233.js#L8725-L8745)

```diff
- 
-           function hZ(xx) {
-             var px, gx;
-             return (px = new vg.Z({})).$on("filterText", xx[5]), {
-               c: function() {
-                 (0, bx.YCL)(px.$$.fragment)
-               },
-               m: function(xx, Zx) {
-                 (0, bx.yef)(px, xx, Zx), gx = !0
-               },
-               p: bx.ZTd,
-               i: function(xx) {
-                 gx || ((0, bx.Ui)(px.$$.fragment, xx), gx = !0)
-               },
-               o: function(xx) {
-                 (0, bx.etI)(px.$$.fragment, xx), gx = !1
- ... (5 more removed lines; see GitHub link above)
+         }
+       }, {
+         date: new Date("2026-05-01T12:00:00Z"),
+         title: "New Sky Islands islands and guns!",
+         description: "4 brand new islands have been added to Sky Islands!\n\u2022 Parkour: Are you up for the challenge? \ud83e\udd14\n\u2022 Golden Temple: Filled with gold \ud83e\ude99\n\u2022 Skyscraper: An overrun skyscraper \ud83c\udf07\n\u2022 Cabin: A cozy wooden cabin wit … [truncated]
+         image: "sky_islands_update_3.jpg",
+         author: ["jasninus", "Harry"],
+         callToAction: {
+           color: "blue",
+           label: "Try it now",
+           action: {
+             type: "playGame",
+             game: "skyIslands"
```

#### 57. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L8747-L8771` → after: `L1091-L1103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR1091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L1091-L1103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/233.js#L1091-L1103) · [Before (L8747-L8771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/233.js#L8747-L8771)

```diff
- 
-           function nZ(xx) {
-             var px, gx, Zx = xx[0] && hZ(xx);
-             return {
-               c: function() {
-                 Zx && Zx.c(), px = (0, bx.cSb)()
-               },
-               m: function(xx, Px) {
-                 Zx && Zx.m(xx, Px), (0, bx.$Tr)(xx, px, Px), gx = !0
-               },
-               p: function(xx, gx) {
-                 xx[0] ? Zx ? (Zx.p(xx, gx), 1 & gx && (0, bx.Ui)(Zx, 1)) : ((Zx = hZ(xx)).c(), (0, bx.Ui)(Zx, 1), Zx.m(px.parentNode, px)) : Zx && ((0, bx.dvw)(), (0, bx.etI)(Zx, 1, 1, (function() {
-                   Zx = null
-                 })), (0, bx.gbL)())
-               },
-               i: function(xx) {
- ... (9 more removed lines; see GitHub link above)
+         }
+       }, {
+         date: new Date("2026-04-30T12:00:00Z"),
+         title: "New Pet Lucky Block!",
+         description: "A brand new lucky block has been added to Lucky Block Battlegrounds!\n\u2022 Break a Pet Lucky Block to instantly tame a random pet \ud83d\udc3e\n\u2022 Pets also will no longer disappear when entering spawn areas\n\u2022 Already at your pet limit? One of yo … [truncated]
+         image: "lucky_battlegrounds_pet_luckyblock.jpg",
+         author: ["pegasys"],
+         callToAction: {
+           color: "blue",
+           label: "Play now!",
+           action: {
+             type: "playGame",
+             game: "luckyBattlegrounds"
```

#### 58. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L8773-L8832` → after: `L1105-L1117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR1105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L1105-L1117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/233.js#L1105-L1117) · [Before (L8773-L8832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/233.js#L8773-L8832)

```diff
- 
-           function oZ(xx) {
-             var px, gx, Zx, Px;
- 
-             function Ux(px) {
-               xx[15](px)
-             }
-             var Fx = {
-               items: xx[4],
-               itemKey: "_id",
-               itemHeight: 30,
-               buffer: 100,
-               stickToBottom: !0,
-               scrollbar: !0,
-               $$slots: {
-                 footer: [nZ],
- ... (44 more removed lines; see GitHub link above)
+         }
+       }, {
+         date: new Date("2026-04-29T12:00:00Z"),
+         title: "5 More New Guns!",
+         description: "5 brand new guns have been added to Clutch! They are available to buy and upgrade from the armoury.\n\u2022 SKAR: Hard hitting automatic assault rifle\n\u2022 Mini Izu: Rapid-fire machine pistol\n\u2022 DMR: Scoped marksman rifle for precision picks\n\u2022  … [truncated]
+         image: "new_guns_2.jpg",
+         author: ["pegasys"],
+         callToAction: {
+           color: "blue",
+           label: "Try them out!",
+           action: {
+             type: "playGame",
+             game: "clutch"
```

#### 59. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L8834-L9164` → after: `L1119-L1131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR1119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L1119-L1131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/233.js#L1119-L1131) · [Before (L8834-L9164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/233.js#L8834-L9164)

```diff
- 
-           function LZ(xx, px, gx) {
-             var Zx, Px = bx.ZTd;
-             xx.$$.on_destroy.push((function() {
-               return Px()
-             }));
-             var Ux, fx, zx = px.pluginId,
-               kx = void 0 === zx ? "default" : zx,
-               sx = px.showCmd,
-               ax = void 0 !== sx && sx,
-               wx = px.filterType,
-               Nx = void 0 === wx ? "all" : wx,
-               lx = px.showTimestamps,
-               Ix = void 0 !== lx && lx,
-               cx = !1,
-               vx = "",
- ... (315 more removed lines; see GitHub link above)
+         }
+       }, {
+         date: new Date("2026-04-27T13:00:00Z"),
+         title: "Goal Rush rework!",
+         description: "We're trying something new with Goal Rush, to hopefully make it more fun.\n\u2022 The pitch has been made much smaller, which should make every kick more impactful\n\u2022 You can now take possession of the ball while it's on the ground, and it will follow y … [truncated]
+         image: "goal_rush_rework.jpg",
+         author: ["jasninus"],
+         callToAction: {
+           color: "blue",
+           label: "Score now!",
+           action: {
+             type: "playGame",
+             game: "goalRush"
```

#### 60. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L9166-L9444` → after: `L1133-L1145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR1133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L1133-L1145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/233.js#L1133-L1145) · [Before (L9166-L9444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/233.js#L9166-L9444)

```diff
- 
-           function WZ(xx, px) {
-             (null == px || px > xx.length) && (px = xx.length);
-             for (var gx = 0, Zx = new Array(px); gx < px; gx++) Zx[gx] = xx[gx];
-             return Zx
-           }
-           var tZ = function(xx, gx) {
-               void 0 === gx && (gx = {}), px.Kn(gx) || (gx = {});
-               var Zx = xx ? xx.split("?") : [];
-               if (Zx.shift(), Zx.length > 0)
-                 for (var Px, Ux = KZ(Zx = Zx.join("?").split("&")); !(Px = Ux()).done;) {
-                   var bx = Px.value.split("=");
-                   try {
-                     gx[bx[0]] = decodeURIComponent(bx[1])
-                   } catch (xx) {
-                     gx[bx[0]] = bx[1]
- ... (263 more removed lines; see GitHub link above)
+         }
+       }, {
+         date: new Date("2026-04-24T09:00:00Z"),
+         title: "Sky Islands PvE mode",
+         description: "\n\u2022 PvE mode: Try out a more peaceful version of Sky Islands where players can't damage each other \u262e\ufe0f\n\u2022 Also added coal to islands, so you can actually smelt the iron and gold you find \ud83d\udd25",
+         image: "sky_islands_update_2.jpg",
+         author: ["jasninus"],
+         callToAction: {
+           color: "blue",
+           label: "Try it now",
+           action: {
+             type: "playGame",
+             game: "skyIslands"
```

#### 61. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L9446-L9700` → after: `L1147-L1159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR1147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L1147-L1159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/233.js#L1147-L1159) · [Before (L9446-L9700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/233.js#L9446-L9700)

```diff
- 
-           function mZ(xx, px) {
-             (null == px || px > xx.length) && (px = xx.length);
-             for (var gx = 0, Zx = new Array(px); gx < px; gx++) Zx[gx] = xx[gx];
-             return Zx
-           }
-           iZ.origXMLHttpRequest = XMLHttpRequest;
-           var EZ = function() {
-               function xx(xx, px, gx) {
-                 this.resp = void 0, this.item = void 0, this.onUpdateCallback = void 0, this.resp = xx, this.item = px, this.onUpdateCallback = gx, this.mockReader()
-               }
-               var gx = xx.prototype;
-               return gx.set = function(xx, px, gx) {
-                 return Reflect.set(xx, px, gx)
-               }, gx.get = function(xx, px) {
-                 var gx = this,
- ... (239 more removed lines; see GitHub link above)
+         }
+       }, {
+         date: new Date("2026-04-23T12:00:00Z"),
+         title: "New Guns in Cube Warfare!",
+         description: "The 4 new guns are now available in Cube Warfare! Unlock them from the shop and take them into Teams or Free-For-All:\n\u2022 FMR: Reliable burst fire rifle\n\u2022 Deagle: Classic handgun with a high damage output\n\u2022 Striker-12: Lethal fully automatic  … [truncated]
+         image: "new_guns_1.jpg",
+         author: ["pegasys"],
+         callToAction: {
+           color: "blue",
+           label: "Try them out",
+           action: {
+             type: "playGame",
+             game: "shooting_tdm"
```

#### 62. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L9702-L9705` → after: `L1161-L1173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR1161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L1161-L1173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/233.js#L1161-L1173) · [Before (L9702-L9705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/233.js#L9702-L9705)

```diff
- 
-           function aP(xx, px, gx) {
-             var Zx = xx.slice();
-             return Zx[11] = px[gx][0], Zx[12] = px[gx][1], Zx
+         }
+       }, {
+         date: new Date("2026-04-22T12:00:00Z"),
+         title: "New Clutch Map: Station!",
+         description: "\ud83d\ude89 The new Station map has been added to Clutch.\n\nOutplay your opponents in this brand new train station arena!",
+         image: "clutch_station_map.jpg",
+         author: ["pegasys", "Harry"],
+         callToAction: {
+           color: "blue",
+           label: "Try it now",
+           action: {
+             type: "playGame",
+             game: "clutch"
```

#### 63. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L9707-L9710` → after: `L1175-L1187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR1175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L1175-L1187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/233.js#L1175-L1187) · [Before (L9707-L9710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/233.js#L9707-L9710)

```diff
- 
-           function wP(xx, px, gx) {
-             var Zx = xx.slice();
-             return Zx[11] = px[gx][0], Zx[12] = px[gx][1], Zx
+         }
+       }, {
+         date: new Date("2026-04-22T11:59:00Z"),
+         title: "Sky Islands update - Blitz mode and new islands",
+         description: "\n\u2022 Blitz mode: Fast-paced version of Sky Islands keeping you on your toes while you rush through the phases \u26a1\n\u2022 New islands: Snowy Mountain, Flowers and Pyramid \ud83d\uddfb\ud83c\udf38",
+         image: "skyislands_update_1.jpg",
+         author: ["jasninus", "Harry"],
+         callToAction: {
+           color: "blue",
+           label: "Try it now",
+           action: {
+             type: "playGame",
+             game: "skyIslands"
```

#### 64. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L9712-L9715` → after: `L1189-L1207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR1189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L1189-L1207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/233.js#L1189-L1207) · [Before (L9712-L9715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/233.js#L9712-L9715)

```diff
- 
-           function NP(xx, px, gx) {
-             var Zx = xx.slice();
-             return Zx[11] = px[gx][0], Zx[12] = px[gx][1], Zx
+         }
+       }, {
+         date: new Date("2026-04-21T13:00:00Z"),
+         title: "New games - Sky Islands and Goal Rush!",
+         description: "Go check out the new games!\nSky Islands: Explore and play around in a sandbox of islands.\nFind loot and secrets, power up and compete for kills and diamonds \u2694\ufe0f\n\nGoal Rush: Become the best soccer player!\nUse dashes and powerups to make every ki … [truncated]
+         image: "skyislands_vs_goalrush.jpg",
+         author: ["jasninus", "Harry"]
+       }, {
+         date: new Date("2026-04-17T12:00:00Z"),
+         title: "New Guns!",
+         description: "4 brand new guns have been added to the game! They are available to buy and upgrade from the armoury in Clutch.\n\u2022 FMR: Reliable burst fire rifle\n\u2022 Deagle: Classic handgun with a high damage output\n\u2022 Striker-12: Lethal fully automatic shotgu … [truncated]
+         image: "new_guns_1.jpg",
+         author: ["pegasys"],
+         callToAction: {
+           color: "blue",
+           label: "Give them a try!",
+ ... (3 more added lines; see GitHub link above)
```

#### 65. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L9717-L9733` → after: `L1209-L1221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR1209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L1209-L1221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/233.js#L1209-L1221) · [Before (L9717-L9733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/233.js#L9717-L9733)

```diff
- 
-           function lP(xx) {
-             var px, gx, Zx;
-             return {
-               c: function() {
-                 px = (0, bx.fLW)("("), gx = (0, bx.fLW)(xx[0]), Zx = (0, bx.fLW)(")")
-               },
-               m: function(xx, Px) {
-                 (0, bx.$Tr)(xx, px, Px), (0, bx.$Tr)(xx, gx, Px), (0, bx.$Tr)(xx, Zx, Px)
-               },
-               p: function(xx, px) {
-                 1 & px && (0, bx.rTO)(gx, xx[0])
-               },
-               d: function(xx) {
-                 xx && (0, bx.ogt)(px), xx && (0, bx.ogt)(gx), xx && (0, bx.ogt)(Zx)
-               }
- ... (1 more removed lines; see GitHub link above)
+         }
+       }, {
+         date: new Date("2026-04-15T12:00:00Z"),
+         title: "Nuketown has been reworked",
+         description: "The Nuketown map has been completely remade from the ground up.\n\nTry it out now in Clutch and let us know what you think!",
+         image: "nuketown_rework.jpg",
+         author: ["Harry", "pegasys"],
+         callToAction: {
+           color: "blue",
+           label: "Try it out",
+           action: {
+             type: "playGame",
+             game: "clutch"
```

#### 66. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L9735-L9751` → after: `L1223-L1235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR1223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L1223-L1235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/233.js#L1223-L1235) · [Before (L9735-L9751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/233.js#L9735-L9751)

```diff
- 
-           function IP(xx) {
-             var px, gx, Zx, Px, Ux, Fx, fx = xx[0] > 0 && lP(xx);
-             return {
-               c: function() {
-                 px = (0, bx.bGB)("dl"), gx = (0, bx.bGB)("dd"), Zx = (0, bx.fLW)("Name "), fx && fx.c(), (Px = (0, bx.bGB)("dd")).textContent = "Method", (Ux = (0, bx.bGB)("dd")).textContent = "Status", (Fx = (0, bx.bGB)("dd")).textContent = "Time", (0, bx.Ljt)(gx, "class", "vc-t … [truncated]
-               },
-               m: function(xx, zx) {
-                 (0, bx.$Tr)(xx, px, zx), (0, bx.R3I)(px, gx), (0, bx.R3I)(gx, Zx), fx && fx.m(gx, null), (0, bx.R3I)(px, Px), (0, bx.R3I)(px, Ux), (0, bx.R3I)(px, Fx)
-               },
-               p: function(xx, px) {
-                 xx[0] > 0 ? fx ? fx.p(xx, px) : ((fx = lP(xx)).c(), fx.m(gx, null)) : fx && (fx.d(1), fx = null)
-               },
-               d: function(xx) {
-                 xx && (0, bx.ogt)(px), fx && fx.d()
-               }
- ... (1 more removed lines; see GitHub link above)
+         }
+       }, {
+         date: new Date("2026-04-10T15:02:00Z"),
+         title: "\u2728Cosmetic Shop!\u2728",
+         description: "The Cosmetic Shop has just opened! Three packs are available:\n\xa0\xa0\xa0\xa0Y2K: retro-futuristic streetwear vibes\n\xa0\xa0\xa0\xa0Spring: floral hats, animal suits and pastel looks\n\xa0\xa0\xa0\xa0Astro: spacesuits, alien skins and cosmic gear\n\n\u203 … [truncated]
+         image: "CosmeticPacks.jpg",
+         author: ["Harry", "Oliver"],
+         callToAction: {
+           color: "rainbow",
+           label: "Go to Shop!",
+           action: {
+             type: "openMenu",
+             menu: fP.r.COSMETIC_SHOP
```

#### 67. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L9753-L9767` → after: `L1237-L1249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR1237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L1237-L1249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/233.js#L1237-L1249) · [Before (L9753-L9767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/233.js#L9753-L9767)

```diff
- 
-           function cP(xx) {
-             var px;
-             return {
-               c: function() {
-                 (px = (0, bx.bGB)("div")).textContent = "Empty", (0, bx.Ljt)(px, "slot", "empty"), (0, bx.Ljt)(px, "class", "vc-plugin-empty")
-               },
-               m: function(xx, gx) {
-                 (0, bx.$Tr)(xx, px, gx)
-               },
-               p: bx.ZTd,
-               d: function(xx) {
-                 xx && (0, bx.ogt)(px)
-               }
-             }
+         }
+       }, {
+         date: new Date("2026-04-10T11:00:00Z"),
+         title: "The Frozen Wastes arrive in DimensionZ!",
+         description: "Check out the new Frozen Wastes Dimension!\nExplore new locations, from frigid lakes to an abandoned lab complex, fight new bosses for rare and legendary loot, and hunt down the Collector, a mysterious tradesman with special loot for sale!\n\nA new training  … [truncated]
+         image: "DimensionZ_FrozenWastes.jpg",
+         author: ["ellie"],
+         callToAction: {
+           color: "blue",
+           label: "Brave the cold!",
+           action: {
+             type: "playGame",
+             game: "extraction"
```

#### 68. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L9769-L9810` → after: `L1251-L1269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR1251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L1251-L1269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/233.js#L1251-L1269) · [Before (L9769-L9810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/233.js#L9769-L9810)

```diff
- 
-           function vP(xx) {
-             var px, gx, Zx, Px, Ux, Fx, fx, zx;
-             Fx = new Np({
-               props: {
-                 content: xx[10].requestHeader
-               }
-             });
-             for (var kx = Object.entries(xx[10].requestHeader), sx = [], ax = 0; ax < kx.length; ax += 1) sx[ax] = dP(NP(xx, kx, ax));
-             return {
-               c: function() {
-                 px = (0, bx.bGB)("div"), gx = (0, bx.bGB)("dl"), Zx = (0, bx.bGB)("dt"), Px = (0, bx.fLW)("Request Headers\n                "), Ux = (0, bx.bGB)("i"), (0, bx.YCL)(Fx.$$.fragment), fx = (0, bx.DhX)();
-                 for (var xx = 0; xx < sx.length; xx += 1) sx[xx].c();
-                 (0, bx.Ljt)(Ux, "class", "vc-table-row-icon"), (0, bx.Ljt)(Zx, "class", "vc-table-col vc-table-col-title"), (0, bx.Ljt)(gx, "class", "vc-table-row vc-left-border")
-               },
-               m: function(xx, kx) {
- ... (26 more removed lines; see GitHub link above)
+         }
+       }, {
+         date: new Date("2026-04-07T13:00:00Z"),
+         title: "Lighting has been added to Graphics Settings!",
+         description: "This new graphics setting makes the world look more dynamic and realistic, and is now available for everyone! While we are still optimising it, it will make the world generate a little slower, so try it out and let us know what you think!\n\nWe've also added … [truncated]
+         image: "lighting_setting_cave.jpg",
+         author: ["Tom", "Arthur"]
+       }, {
+         date: new Date("2026-04-07T10:00:00Z"),
+         title: "One Block shops and quests!",
+         description: "Check out the guild shops in the newly opened town hall!\nThese shops can be upgraded to unlock even more items.\n\nThere are also new daily and weekly quests!\nExplore the Hub as well for hidden chests\nThese mostly contain coins, but also something else... … [truncated]
+         image: "one_block_guilds.jpg",
+         author: ["jasninus", "Harry"],
+         callToAction: {
+           color: "blue",
+           label: "Start mining!",
+ ... (3 more added lines; see GitHub link above)
```

#### 69. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L9812-L9829` → after: `L1271-L1301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR1271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L1271-L1301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/233.js#L1271-L1301) · [Before (L9812-L9829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/233.js#L9812-L9829)

```diff
- 
-           function dP(xx) {
-             var px, gx, Zx, Px, Ux, Fx, fx, zx = xx[11] + "",
-               kx = xx[4](xx[12]) + "";
-             return {
-               c: function() {
-                 px = (0, bx.bGB)("div"), gx = (0, bx.bGB)("div"), Zx = (0, bx.fLW)(zx), Px = (0, bx.DhX)(), Ux = (0, bx.bGB)("div"), Fx = (0, bx.fLW)(kx), fx = (0, bx.DhX)(), (0, bx.Ljt)(gx, "class", "vc-table-col vc-table-col-2"), (0, bx.Ljt)(Ux, "class", "vc-table-col vc-table- … [truncated]
-               },
-               m: function(xx, zx) {
-                 (0, bx.$Tr)(xx, px, zx), (0, bx.R3I)(px, gx), (0, bx.R3I)(gx, Zx), (0, bx.R3I)(px, Px), (0, bx.R3I)(px, Ux), (0, bx.R3I)(Ux, Fx), (0, bx.R3I)(px, fx)
-               },
-               p: function(xx, px) {
-                 1024 & px && zx !== (zx = xx[11] + "") && (0, bx.rTO)(Zx, zx), 1024 & px && kx !== (kx = xx[4](xx[12]) + "") && (0, bx.rTO)(Fx, kx)
-               },
-               d: function(xx) {
-                 xx && (0, bx.ogt)(px)
- ... (2 more removed lines; see GitHub link above)
+         }
+       }, {
+         date: new Date("2026-04-07T09:00:00Z"),
+         title: "Custom Games & Worlds - Code Editor and more!",
+         description: "A bunch of new updates have been added to creating Custom Games & Worlds!\n\u2022 Code Editor: A new and improved code editor with syntax highlighting and autocomplete\n\u2022 Mesh entities: You can now spawn custom Mesh Entities and Throwables\n\u2022 Lobby … [truncated]
+         image: "code_editor.jpg",
+         author: "Slushie"
+       }, {
+         date: new Date("2026-04-02T11:00:00Z"),
+         title: "The Bloxd SMP - Duels!",
+         description: "Lots of improvements to the Bloxd SMP!\n\u2022 1v1 Duels are now available from the spawn hub\n\u2022 You can now cancel your market listings at any time\n\u2022 Increased max number of listings (20 \u2192 50) per player",
+         image: "smp_update_duels.jpg",
+         author: "Stan"
+       }, {
+         date: new Date("2026-03-31T13:00:00Z"),
+         title: "Dress Up VS DimensionZ!",
+ ... (15 more added lines; see GitHub link above)
```

#### 70. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L9831-L9872` → after: `L1303-L1315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR1303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L1303-L1315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/233.js#L1303-L1315) · [Before (L9831-L9872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/233.js#L9831-L9872)

```diff
- 
-           function YP(xx) {
-             var px, gx, Zx, Px, Ux, Fx, fx, zx;
-             Fx = new Np({
-               props: {
-                 content: xx[10].getData
-               }
-             });
-             for (var kx = Object.entries(xx[10].getData), sx = [], ax = 0; ax < kx.length; ax += 1) sx[ax] = qP(wP(xx, kx, ax));
-             return {
-               c: function() {
-                 px = (0, bx.bGB)("div"), gx = (0, bx.bGB)("dl"), Zx = (0, bx.bGB)("dt"), Px = (0, bx.fLW)("Query String Parameters\n                "), Ux = (0, bx.bGB)("i"), (0, bx.YCL)(Fx.$$.fragment), fx = (0, bx.DhX)();
-                 for (var xx = 0; xx < sx.length; xx += 1) sx[xx].c();
-                 (0, bx.Ljt)(Ux, "class", "vc-table-row-icon"), (0, bx.Ljt)(Zx, "class", "vc-table-col vc-table-col-title"), (0, bx.Ljt)(gx, "class", "vc-table-row vc-left-border")
-               },
-               m: function(xx, kx) {
- ... (26 more removed lines; see GitHub link above)
+         }
+       }, {
+         date: new Date("2026-03-26T12:00:00Z"),
+         title: "New Clutch Map: Construction!",
+         description: "\ud83c\udfd7\ufe0f The new Construction map has been added to Clutch.\n\nOutplay your opponents in on this multi level arena!",
+         image: "clutch_construction_map.jpg",
+         author: ["pegasys", "Harry"],
+         callToAction: {
+           color: "blue",
+           label: "Try it now",
+           action: {
+             type: "playGame",
+             game: "clutch"
```

#### 71. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L9874-L9891` → after: `L1317-L1329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR1317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L1317-L1329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/233.js#L1317-L1329) · [Before (L9874-L9891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/233.js#L9874-L9891)

```diff
- 
-           function qP(xx) {
-             var px, gx, Zx, Px, Ux, Fx, fx, zx = xx[11] + "",
-               kx = xx[4](xx[12]) + "";
-             return {
-               c: function() {
-                 px = (0, bx.bGB)("div"), gx = (0, bx.bGB)("div"), Zx = (0, bx.fLW)(zx), Px = (0, bx.DhX)(), Ux = (0, bx.bGB)("div"), Fx = (0, bx.fLW)(kx), fx = (0, bx.DhX)(), (0, bx.Ljt)(gx, "class", "vc-table-col vc-table-col-2"), (0, bx.Ljt)(Ux, "class", "vc-table-col vc-table- … [truncated]
-               },
-               m: function(xx, zx) {
-                 (0, bx.$Tr)(xx, px, zx), (0, bx.R3I)(px, gx), (0, bx.R3I)(gx, Zx), (0, bx.R3I)(px, Px), (0, bx.R3I)(px, Ux), (0, bx.R3I)(Ux, Fx), (0, bx.R3I)(px, fx)
-               },
-               p: function(xx, px) {
-                 1024 & px && zx !== (zx = xx[11] + "") && (0, bx.rTO)(Zx, zx), 1024 & px && kx !== (kx = xx[4](xx[12]) + "") && (0, bx.rTO)(Fx, kx)
-               },
-               d: function(xx) {
-                 xx && (0, bx.ogt)(px)
- ... (2 more removed lines; see GitHub link above)
+         }
+       }, {
+         date: new Date("2026-03-24T11:00:00Z"),
+         title: "Tsunami Gauntlet!",
+         description: '\u26a0\ufe0fGet ready to test your skills in the Gauntlet!\u26a0\ufe0f\n\u2022 Complete courses with parkour and mobs while still avoiding the waves \ud83c\udf0a\n\u2022 Are you bold enough to try Nightmare difficulty? \ud83d\udc80\n\u2022 Earn diamonds for  … [truncated]
+         image: "tsunami_gauntlet.jpg",
+         author: ["jasninus"],
+         callToAction: {
+           color: "blue",
+           label: "Try it now",
+           action: {
+             type: "playGame",
+             game: "tsunami"
```

#### 72. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L9893-L9927` → after: `L1331-L1355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR1331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L1331-L1355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/233.js#L1331-L1355) · [Before (L9893-L9927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/233.js#L9893-L9927)

```diff
- 
-           function hP(xx) {
-             var px, gx, Zx, Px, Ux, Fx, fx, zx;
- 
-             function kx(xx, px) {
-               return "string" == typeof xx[10].postData ? oP : nP
-             }
-             Fx = new Np({
-               props: {
-                 content: xx[10].postData
-               }
-             });
-             var sx = kx(xx),
-               ax = sx(xx);
-             return {
-               c: function() {
- ... (19 more removed lines; see GitHub link above)
+         }
+       }, {
+         date: new Date("2026-03-23T12:00:00Z"),
+         title: "Knockout VS Clutch!",
+         description: "Two new game modes are here for you to try:\n\u2022 KNOCKOUT: Bonk your way to victory in this chaotic boat brawl \ud83d\udea3\n\u2022 CLUTCH: Pick your loadout, buy upgrades, and outplay your opponents in fast paced shooting combat \ud83d\udd2b",
+         image: "knockout_vs_clutch.jpg",
+         author: ["pegasys"]
+       }, {
+         date: new Date("2026-03-19T16:00:00Z"),
+         title: "Torch and Neon blocks!",
+         description: "New blocks have been added!\n\u2022 Normal torches are crafted using planks and coal\n\u2022 Colourful torches are crafted at artisan benches using torches and flowers\n\u2022 Colourful neon blocks are crafted at artisan benches using colourful torches and g … [truncated]
+         image: "torch_and_neon.jpg",
+         author: ["Tom", "Harry"]
+       }, {
+         date: new Date("2026-03-18T16:00:00Z"),
+         title: "Fishing: Fire & Ice!",
+ ... (9 more added lines; see GitHub link above)
```

#### 73. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L9929-L9955` → after: `L1357-L1369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR1357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L1357-L1369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/233.js#L1357-L1369) · [Before (L9929-L9955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/233.js#L9929-L9955)

```diff
- 
-           function nP(xx) {
-             for (var px, gx = Object.entries(xx[10].postData), Zx = [], Px = 0; Px < gx.length; Px += 1) Zx[Px] = LP(aP(xx, gx, Px));
-             return {
-               c: function() {
-                 for (var xx = 0; xx < Zx.length; xx += 1) Zx[xx].c();
-                 px = (0, bx.cSb)()
-               },
-               m: function(xx, gx) {
-                 for (var Px = 0; Px < Zx.length; Px += 1) Zx[Px].m(xx, gx);
-                 (0, bx.$Tr)(xx, px, gx)
-               },
-               p: function(xx, Px) {
-                 if (1040 & Px) {
-                   var Ux;
-                   for (gx = Object.entries(xx[10].postData), Ux = 0; Ux < gx.length; Ux += 1) {
- ... (11 more removed lines; see GitHub link above)
+         }
+       }, {
+         date: new Date("2026-03-18T11:00:00Z"),
+         title: "Alien Invasion in Tsunami!",
+         description: "Check out the new Alien Invasion event in Tsunami!\n\u2022 UFOs are abducting brainrots to ENHANCE them. Be careful not to get abducted yourself \ud83d\udef8\n\u2022 Use the vote menu to pick the next Ultimate Event \ud83d\uddf3\ufe0f\n\u2022 Also go check o … [truncated]
+         image: "tsunami_alien_invasion.jpg",
+         author: ["jasninus"],
+         callToAction: {
+           color: "blue",
+           label: "Try it now",
+           action: {
+             type: "playGame",
+             game: "tsunami"
```

#### 74. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L9957-L9973` → after: `L1371-L1389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR1371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L1371-L1389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/233.js#L1371-L1389) · [Before (L9957-L9973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/233.js#L9957-L9973)

```diff
- 
-           function oP(xx) {
-             var px, gx, Zx, Px = xx[10].postData + "";
-             return {
-               c: function() {
-                 px = (0, bx.bGB)("div"), gx = (0, bx.bGB)("pre"), Zx = (0, bx.fLW)(Px), (0, bx.Ljt)(gx, "class", "vc-table-col vc-table-col-value vc-max-height-line"), (0, bx.Ljt)(gx, "data-scrollable", "1"), (0, bx.Ljt)(px, "class", "vc-table-row vc-left-border vc-small")
-               },
-               m: function(xx, Px) {
-                 (0, bx.$Tr)(xx, px, Px), (0, bx.R3I)(px, gx), (0, bx.R3I)(gx, Zx)
-               },
-               p: function(xx, px) {
-                 1024 & px && Px !== (Px = xx[10].postData + "") && (0, bx.rTO)(Zx, Px)
-               },
-               d: function(xx) {
-                 xx && (0, bx.ogt)(px)
-               }
- ... (1 more removed lines; see GitHub link above)
+         }
+       }, {
+         date: new Date("2026-03-17T09:00:00Z"),
+         title: "Simon Says VS The Bloxd SMP",
+         description: "Check out the new Simon Says and The Bloxd SMP games!\n\u2022 Simon Says: Carefully follow Simon's bizarre instructions to complete a series of competitive tasks! \ud83e\udd14\n\u2022 The Bloxd SMP: Trade, Sell and Buy to become the wealthiest player in all  … [truncated]
+         image: "update_simon_says_vs_the_bloxd_smp.jpg",
+         author: ["Stan"]
+       }, {
+         date: new Date("2026-03-11T09:00:00Z"),
+         title: "Base skins and more brainrots!",
+         description: "Lots of new stuff in Tsunami Steal Brainrots!\n\u2022 Show off your wealth and customize your base with new skins! \u2728\n\u2022 Look out for the new brainrots, who can get one of each first? \ud83d\udd0d\n\u2022 Spawn cannon upgrade which lets you skip som … [truncated]
+         image: "tsunami_update_3.jpg",
+         author: ["jasninus", "Harry"],
+         callToAction: {
+           color: "blue",
+           label: "Try it now",
+ ... (3 more added lines; see GitHub link above)
```

#### 75. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L9975-L9992` → after: `L1391-L1403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR1391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L1391-L1403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/233.js#L1391-L1403) · [Before (L9975-L9992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/233.js#L9975-L9992)

```diff
- 
-           function LP(xx) {
-             var px, gx, Zx, Px, Ux, Fx, fx, zx = xx[11] + "",
-               kx = xx[4](xx[12]) + "";
-             return {
-               c: function() {
-                 px = (0, bx.bGB)("div"), gx = (0, bx.bGB)("div"), Zx = (0, bx.fLW)(zx), Px = (0, bx.DhX)(), Ux = (0, bx.bGB)("div"), Fx = (0, bx.fLW)(kx), fx = (0, bx.DhX)(), (0, bx.Ljt)(gx, "class", "vc-table-col vc-table-col-2"), (0, bx.Ljt)(Ux, "class", "vc-table-col vc-table- … [truncated]
-               },
-               m: function(xx, zx) {
-                 (0, bx.$Tr)(xx, px, zx), (0, bx.R3I)(px, gx), (0, bx.R3I)(gx, Zx), (0, bx.R3I)(px, Px), (0, bx.R3I)(px, Ux), (0, bx.R3I)(Ux, Fx), (0, bx.R3I)(px, fx)
-               },
-               p: function(xx, px) {
-                 1024 & px && zx !== (zx = xx[11] + "") && (0, bx.rTO)(Zx, zx), 1024 & px && kx !== (kx = xx[4](xx[12]) + "") && (0, bx.rTO)(Fx, kx)
-               },
-               d: function(xx) {
-                 xx && (0, bx.ogt)(px)
- ... (2 more removed lines; see GitHub link above)
+         }
+       }, {
+         date: new Date("2026-03-05T11:00:00Z"),
+         title: "Brainrot merging and Signal Hunt in Tsunami!",
+         description: "Check out the new stuff in Tsunami Steal Brainrots!\n\u2022 Got some bad brainrots? Merge them to get a better one! \ud83d\udd00\n\u2022 Look out for the new Signal Hunt ultimate event! Use radars to find hidden brainrots \ud83d\udce1\n\u2022 Gold Rush event … [truncated]
+         image: "tsunami_update_2.jpg",
+         author: ["jasninus"],
+         callToAction: {
+           color: "blue",
+           label: "Try it now",
+           action: {
+             type: "playGame",
+             game: "tsunami"
```

#### 76. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L9994-L10035` → after: `L1405-L1417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR1405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L1405-L1417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/233.js#L1405-L1417) · [Before (L9994-L10035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/233.js#L9994-L10035)

```diff
- 
-           function TP(xx) {
-             var px, gx, Zx, Px, Ux, Fx, fx, zx;
-             Fx = new Np({
-               props: {
-                 content: xx[10].header
-               }
-             });
-             for (var kx = Object.entries(xx[10].header), sx = [], ax = 0; ax < kx.length; ax += 1) sx[ax] = CP(sP(xx, kx, ax));
-             return {
-               c: function() {
-                 px = (0, bx.bGB)("div"), gx = (0, bx.bGB)("dl"), Zx = (0, bx.bGB)("dt"), Px = (0, bx.fLW)("Response Headers\n                "), Ux = (0, bx.bGB)("i"), (0, bx.YCL)(Fx.$$.fragment), fx = (0, bx.DhX)();
-                 for (var xx = 0; xx < sx.length; xx += 1) sx[xx].c();
-                 (0, bx.Ljt)(Ux, "class", "vc-table-row-icon"), (0, bx.Ljt)(Zx, "class", "vc-table-col vc-table-col-title"), (0, bx.Ljt)(gx, "class", "vc-table-row vc-left-border")
-               },
-               m: function(xx, kx) {
- ... (26 more removed lines; see GitHub link above)
+         }
+       }, {
+         date: new Date("2026-03-03T11:00:00Z"),
+         title: "Tsunami Steal Brainrots update!",
+         description: "Check out the new additions to Tsunami Steal Brainrots!\n\u2022 Complete collections of brainrots to earn income bonuses! \ud83d\udcb0\n\u2022 Watch out for the Ultimate Events: Lucky Spree and Evolution! \ud83c\udf40\ud83e\udd5a\n\u2022 Upgrade your carry c … [truncated]
+         image: "tsunami_update_1.jpg",
+         author: ["jasninus"],
+         callToAction: {
+           color: "blue",
+           label: "Try it now",
+           action: {
+             type: "playGame",
+             game: "tsunami"
```

#### 77. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L10037-L10054` → after: `L1419-L1437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR1419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L1419-L1437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/233.js#L1419-L1437) · [Before (L10037-L10054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/233.js#L10037-L10054)

```diff
- 
-           function CP(xx) {
-             var px, gx, Zx, Px, Ux, Fx, fx, zx = xx[11] + "",
-               kx = xx[4](xx[12]) + "";
-             return {
-               c: function() {
-                 px = (0, bx.bGB)("div"), gx = (0, bx.bGB)("div"), Zx = (0, bx.fLW)(zx), Px = (0, bx.DhX)(), Ux = (0, bx.bGB)("div"), Fx = (0, bx.fLW)(kx), fx = (0, bx.DhX)(), (0, bx.Ljt)(gx, "class", "vc-table-col vc-table-col-2"), (0, bx.Ljt)(Ux, "class", "vc-table-col vc-table- … [truncated]
-               },
-               m: function(xx, zx) {
-                 (0, bx.$Tr)(xx, px, zx), (0, bx.R3I)(px, gx), (0, bx.R3I)(gx, Zx), (0, bx.R3I)(px, Px), (0, bx.R3I)(px, Ux), (0, bx.R3I)(Ux, Fx), (0, bx.R3I)(px, fx)
-               },
-               p: function(xx, px) {
-                 1024 & px && zx !== (zx = xx[11] + "") && (0, bx.rTO)(Zx, zx), 1024 & px && kx !== (kx = xx[4](xx[12]) + "") && (0, bx.rTO)(Fx, kx)
-               },
-               d: function(xx) {
-                 xx && (0, bx.ogt)(px)
- ... (2 more removed lines; see GitHub link above)
+         }
+       }, {
+         date: new Date("2026-02-24T12:00:00Z"),
+         title: "Work at a Restaurant VS Tsunami Steal Brainrots",
+         description: "Check out the Work at the Restaurant and Tsunami Steal Brainrots games!\n\u2022 Grab the best brainrots in Tsunami Steal Brainrots and become the richest! \ud83d\udcb0\ud83d\udcb0\ud83d\udcb0\n\u2022 Start cooking up dishes for customers in Work at a Restaur … [truncated]
+         image: "tsunami_vs_cooking.jpg",
+         author: ["jasninus", "Harry"]
+       }, {
+         date: new Date("2026-02-09T08:00:00Z"),
+         title: "New Bedwars Squads Map!!",
+         description: "You can now play Bedwars on Camp!",
+         image: "bedwars_camp.jpg",
+         author: "Harry",
+         callToAction: {
+           color: "blue",
+           label: "Try it now",
+ ... (3 more added lines; see GitHub link above)
```

#### 78. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L10056-L10072` → after: `L1439-L1451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR1439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L1439-L1451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/233.js#L1439-L1451) · [Before (L10056-L10072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/233.js#L10056-L10072)

```diff
- 
-           function HP(xx) {
-             var px, gx, Zx, Px, Ux, Fx = xx[10].responseSizeText + "";
-             return {
-               c: function() {
-                 px = (0, bx.bGB)("div"), (gx = (0, bx.bGB)("div")).textContent = "Size", Zx = (0, bx.DhX)(), Px = (0, bx.bGB)("div"), Ux = (0, bx.fLW)(Fx), (0, bx.Ljt)(gx, "class", "vc-table-col vc-table-col-2"), (0, bx.Ljt)(Px, "class", "vc-table-col vc-table-col-4 vc-table-col- … [truncated]
-               },
-               m: function(xx, Fx) {
-                 (0, bx.$Tr)(xx, px, Fx), (0, bx.R3I)(px, gx), (0, bx.R3I)(px, Zx), (0, bx.R3I)(px, Px), (0, bx.R3I)(Px, Ux)
-               },
-               p: function(xx, px) {
-                 1024 & px && Fx !== (Fx = xx[10].responseSizeText + "") && (0, bx.rTO)(Ux, Fx)
-               },
-               d: function(xx) {
-                 xx && (0, bx.ogt)(px)
-               }
- ... (1 more removed lines; see GitHub link above)
+         }
+       }, {
+         date: new Date("2026-02-04T12:00:00Z"),
+         title: "New Skywars Map!!",
+         description: "You can now play Skywars in Warehouse!",
+         image: "skywars_warehouse.jpg",
+         author: "Harry",
+         callToAction: {
+           color: "blue",
+           label: "Try it now",
+           action: {
+             type: "playGame",
+             game: "skywars"
```

#### 79. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L10074-L10137` → after: `L1453-L1465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR1453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L1453-L1465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/233.js#L1453-L1465) · [Before (L10074-L10137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/233.js#L10074-L10137)

```diff
- 
-           function BP(xx) {
-             var px, gx, Zx, Px, Ux, Fx, fx, zx, kx, sx, ax, wx, Nx, lx, Ix, cx, vx, dx, Yx, qx, hx, nx, ox, Lx, Tx, Cx, Hx, Bx, ex, Xx, yx, Dx, Jx, Qx, Kx, Wx, tx, Ox, Vx, Mx, Gx, Sx, ux, ix, rx, mx, Ex, jx, Rx, Ax, xp, pp, gp, Zp, Pp, Up, bp, Fp, fp, zp, kp, sp, ap, wp, lp, Ip,  … [truncated]
-               Yp = xx[10].method + "",
-               qp = xx[10].statusText + "",
-               hp = xx[10].costTime + "",
-               np = xx[10].url + "",
-               op = xx[10].method + "",
-               Lp = xx[10].requestType + "",
-               Tp = xx[10].status + "",
-               Cp = xx[10].startTimeText + "",
-               Hp = (xx[10].response || "") + "";
- 
-             function Bp() {
-               return xx[7](xx[10])
-             }
- ... (48 more removed lines; see GitHub link above)
+         }
+       }, {
+         date: new Date("2026-02-04T11:00:00Z"),
+         title: "4v4 RANKED BEDWARS!",
+         description: "A new Bedwars mode is here! Play ranked 4v4 battles and compete for the highest rank!",
+         image: "ranked_bedwars.jpg",
+         author: ["Slushie"],
+         callToAction: {
+           color: "blue",
+           label: "Try it now",
+           action: {
+             type: "playGame",
+             game: "bedwars_4v4"
```

#### 80. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L10139-L10189` → after: `L1467-L1479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR1467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L1467-L1479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/233.js#L1467-L1479) · [Before (L10139-L10189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/233.js#L10139-L10189)

```diff
- 
-           function eP(xx) {
-             var px, gx, Zx, Px;
-             return Zx = new dZ({
-               props: {
-                 items: xx[1],
-                 itemKey: "id",
-                 itemHeight: 30,
-                 buffer: 100,
-                 stickToBottom: !0,
-                 scrollbar: !0,
-                 $$slots: {
-                   item: [BP, function(xx) {
-                     return {
-                       10: xx.item
-                     }
- ... (35 more removed lines; see GitHub link above)
+         }
+       }, {
+         date: new Date("2026-02-03T13:00:00Z"),
+         title: "99 Nights - Frozen Forest!",
+         description: "A massive 99 Nights update has just dropped! Venture into the Frozen Forest to fight new boss mobs, open the portal to save the lost kids, and enter inferno mode for an ultra hardcore experience... \ud83d\udd25",
+         image: "99_nights_frozen_forest.jpg",
+         author: ["Dirty Flea Sack", "Harry"],
+         callToAction: {
+           color: "blue",
+           label: "Try it now!",
+           action: {
+             type: "playGame",
+             game: "ninetyNineNights"
```

#### 81. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L10191-L10301` → after: `L1481-L1493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR1481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L1481-L1493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/233.js#L1481-L1493) · [Before (L10191-L10301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/233.js#L10191-L10301)

```diff
- 
-           function XP(xx, gx, Zx) {
-             var Px;
-             (0, bx.FIv)(xx, ZP, (function(xx) {
-               return Zx(6, Px = xx)
-             }));
-             var Ux = 0,
-               fx = function(xx) {
-                 Zx(0, Ux = Object.keys(xx).length)
-               },
-               zx = ZP.subscribe(fx);
-             fx(Px);
-             var kx = [],
-               sx = function(xx) {
-                 (0, bx.fxP)(ZP, Px[xx].actived = !Px[xx].actived, Px)
-               };
- ... (95 more removed lines; see GitHub link above)
+         }
+       }, {
+         date: new Date("2026-02-03T12:00:00Z"),
+         title: "New Dive minigame!",
+         description: "Try out the new Dive minigame!\nLand in the pool to score points \ud83c\udfaf",
+         image: "dive_minigame_update.jpg",
+         author: ["jasninus"],
+         callToAction: {
+           color: "blue",
+           label: "Try it now!",
+           action: {
+             type: "playGame",
+             game: "arcadeMode"
```

#### 82. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L10303-L10306` → after: `L1495-L1507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR1495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L1495-L1507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/233.js#L1495-L1507) · [Before (L10303-L10306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/233.js#L10303-L10306)

```diff
- 
-           function mP(xx, px, gx) {
-             var Zx = xx.slice();
-             return Zx[11] = px[gx], Zx
+         }
+       }, {
+         date: new Date("2026-02-02T14:00:00Z"),
+         title: "Bed Fight is here!",
+         description: "Another 1v1 Fight!!! This time with beds (but they're not for sleeping)\nDestroy your opponent's bed and eliminate them to win!",
+         image: "ranked_pvp.jpg",
+         author: ["Slushie"],
+         callToAction: {
+           color: "blue",
+           label: "1v1 someone now!",
+           action: {
+             type: "playGame",
+             game: "duels_bed"
```

#### 83. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L10308-L10333` → after: `L1509-L1521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR1509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L1509-L1521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/233.js#L1509-L1521) · [Before (L10308-L10333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/233.js#L10308-L10333)

```diff
- 
-           function EP(xx) {
-             var px, gx, Zx, Px = xx[0].nodeType === Node.ELEMENT_NODE && jP(xx),
-               Ux = xx[0].nodeType === Node.TEXT_NODE && fU(xx);
-             return {
-               c: function() {
-                 px = (0, bx.bGB)("div"), Px && Px.c(), gx = (0, bx.DhX)(), Ux && Ux.c(), (0, bx.Ljt)(px, "class", "vcelm-l"), (0, bx.VHj)(px, "vc-actived", xx[0]._isActived), (0, bx.VHj)(px, "vc-toggle", xx[0]._isExpand), (0, bx.VHj)(px, "vcelm-noc", xx[0]._isSingleLine)
-               },
-               m: function(xx, Fx) {
-                 (0, bx.$Tr)(xx, px, Fx), Px && Px.m(px, null), (0, bx.R3I)(px, gx), Ux && Ux.m(px, null), Zx = !0
-               },
-               p: function(xx, Zx) {
-                 xx[0].nodeType === Node.ELEMENT_NODE ? Px ? (Px.p(xx, Zx), 1 & Zx && (0, bx.Ui)(Px, 1)) : ((Px = jP(xx)).c(), (0, bx.Ui)(Px, 1), Px.m(px, gx)) : Px && ((0, bx.dvw)(), (0, bx.etI)(Px, 1, 1, (function() {
-                   Px = null
-                 })), (0, bx.gbL)()), xx[0].nodeType === Node.TEXT_NODE ? Ux ? Ux.p(xx, Zx) : ((Ux = fU(xx)).c(), Ux.m(px, null)) : Ux && (Ux.d(1), Ux = null), 1 & Zx && (0, bx.VHj)(px, "vc-actived", xx[0]._isActived), 1 & Zx && (0, bx.VHj)(px, "vc-toggle", xx[0]._isExpand), 1 & Z … [truncated]
-               },
- ... (10 more removed lines; see GitHub link above)
+         }
+       }, {
+         date: new Date("2026-01-29T13:00:00Z"),
+         title: "Bridge Battle more Prestige!",
+         description: "\u2022 You can now fully reset your rank to gain Prestige Upgrades! \ud83d\udc51\n\u2022 Upgrades include decreased RPG cooldown, longer block placement range and more \u26a1\n\u2022 Also added charges to RPGs and improved the aim accuracy \ud83c\udfaf\n\u20 … [truncated]
+         image: "bridge_battle_prestige_trophy.jpg",
+         author: ["jasninus"],
+         callToAction: {
+           color: "blue",
+           label: "Try it now!",
+           action: {
+             type: "playGame",
+             game: "bridgeBattle"
```

#### 84. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L10335-L10363` → after: `L1523-L1535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR1523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L1523-L1535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/233.js#L1523-L1535) · [Before (L10335-L10363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/233.js#L10335-L10363)

```diff
- 
-           function jP(xx) {
-             var px, gx, Zx, Px, Ux, Fx, fx, zx, kx, sx, ax = xx[0].nodeName + "",
-               wx = (xx[0].className || xx[0].attributes.length) && RP(xx),
-               Nx = xx[0]._isNullEndTag && gU(),
-               lx = xx[0].childNodes.length > 0 && ZU(xx),
-               Ix = !xx[0]._isNullEndTag && FU(xx);
-             return {
-               c: function() {
-                 px = (0, bx.bGB)("span"), gx = (0, bx.fLW)("<"), Zx = (0, bx.fLW)(ax), wx && wx.c(), Px = (0, bx.cSb)(), Nx && Nx.c(), Ux = (0, bx.fLW)(">"), lx && lx.c(), Fx = (0, bx.cSb)(), Ix && Ix.c(), fx = (0, bx.cSb)(), (0, bx.Ljt)(px, "class", "vcelm-node")
-               },
-               m: function(ax, cx) {
-                 (0, bx.$Tr)(ax, px, cx), (0, bx.R3I)(px, gx), (0, bx.R3I)(px, Zx), wx && wx.m(px, null), (0, bx.R3I)(px, Px), Nx && Nx.m(px, null), (0, bx.R3I)(px, Ux), lx && lx.m(ax, cx), (0, bx.$Tr)(ax, Fx, cx), Ix && Ix.m(ax, cx), (0, bx.$Tr)(ax, fx, cx), zx = !0, kx || (sx =  … [truncated]
-               },
-               p: function(xx, gx) {
-                 (!zx || 1 & gx) && ax !== (ax = xx[0].nodeName + "") && (0, bx.rTO)(Zx, ax), xx[0].className || xx[0].attributes.length ? wx ? wx.p(xx, gx) : ((wx = RP(xx)).c(), wx.m(px, Px)) : wx && (wx.d(1), wx = null), xx[0]._isNullEndTag ? Nx || ((Nx = gU()).c(), Nx.m(px, Ux) … [truncated]
- ... (13 more removed lines; see GitHub link above)
+         }
+       }, {
+         date: new Date("2026-01-28T14:00:00Z"),
+         title: "1v1 Fights Update!",
+         description: `1v1 Fights (previously known as Ranked PvP) has been updated!\n\t${sP}\u2022\tRANKS! What rank will you be?\n\t${sP}\u2022\tNew Mode: Build Fight! Use spikes and nets to win in a whole different way!\n\t${sP}\u2022\tDuels has become Sword Fight! How much can … [truncated]
+         image: "ranked_pvp.jpg",
+         author: ["Slushie"],
+         callToAction: {
+           color: "blue",
+           label: "Fight someone!",
+           action: {
+             type: "goToGamePage",
+             gamemode: "ranked"
```

#### 85. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L10365-L10392` → after: `L1537-L1549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR1537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L1537-L1549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/233.js#L1537-L1549) · [Before (L10365-L10392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/233.js#L10365-L10392)

```diff
- 
-           function RP(xx) {
-             for (var px, gx = xx[0].attributes, Zx = [], Px = 0; Px < gx.length; Px += 1) Zx[Px] = pU(mP(xx, gx, Px));
-             return {
-               c: function() {
-                 px = (0, bx.bGB)("i");
-                 for (var xx = 0; xx < Zx.length; xx += 1) Zx[xx].c();
-                 (0, bx.Ljt)(px, "class", "vcelm-k")
-               },
-               m: function(xx, gx) {
-                 (0, bx.$Tr)(xx, px, gx);
-                 for (var Px = 0; Px < Zx.length; Px += 1) Zx[Px].m(px, null)
-               },
-               p: function(xx, Px) {
-                 if (1 & Px) {
-                   var Ux;
- ... (12 more removed lines; see GitHub link above)
+         }
+       }, {
+         date: new Date("2026-01-26T09:00:00Z"),
+         title: "Bridge Battle Prestige and 4-team battles!",
+         description: "\u2022 Show off who's the best bridger with the new Prestige Ranks! \ud83d\udc51\n\u2022 And try out the new 4-team battles for even more chaos \ud83d\udca5\n\u2022 Shop cooldowns, so you don't get blown up by Super RPGs *all* the time \u23f0\n\u2022 Backgro … [truncated]
+         image: "bridge_battle_prestige.jpg",
+         author: ["jasninus"],
+         callToAction: {
+           color: "blue",
+           label: "Try it now!",
+           action: {
+             type: "playGame",
+             game: "bridgeBattle"
```

#### 86. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L10394-L10410` → after: `L1551-L1563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR1551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L1551-L1563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/233.js#L1551-L1563) · [Before (L10394-L10410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/233.js#L10394-L10410)

```diff
- 
-           function AP(xx) {
-             var px, gx = xx[11].name + "";
-             return {
-               c: function() {
-                 px = (0, bx.fLW)(gx)
-               },
-               m: function(xx, gx) {
-                 (0, bx.$Tr)(xx, px, gx)
-               },
-               p: function(xx, Zx) {
-                 1 & Zx && gx !== (gx = xx[11].name + "") && (0, bx.rTO)(px, gx)
-               },
-               d: function(xx) {
-                 xx && (0, bx.ogt)(px)
-               }
- ... (1 more removed lines; see GitHub link above)
+         }
+       }, {
+         date: new Date("2026-01-22T14:00:00Z"),
+         title: "Ranked PvP is here!",
+         description: `Ranked PvP is here!\n\t${sP}\u2022\tPlay 1v1 Duels or 2v2 Bridge to test your skills!\n\t${sP}\u2022\tPlay your placement games to get an MMR value!\n\t${sP}\u2022\tCan you get a higher MMR than Arthur? (he's cracked)`,
+         image: "ranked_pvp.jpg",
+         author: ["Slushie"],
+         callToAction: {
+           color: "blue",
+           label: "Grind now!",
+           action: {
+             type: "goToGamePage",
+             gamemode: "ranked"
```

#### 87. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L10412-L10429` → after: `L1565-L1583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR1565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L1565-L1583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/233.js#L1565-L1583) · [Before (L10412-L10429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/233.js#L10412-L10429)

```diff
- 
-           function xU(xx) {
-             var px, gx, Zx, Px, Ux, Fx = xx[11].name + "",
-               fx = xx[11].value + "";
-             return {
-               c: function() {
-                 px = (0, bx.fLW)(Fx), gx = (0, bx.fLW)('="'), Zx = (0, bx.bGB)("i"), Px = (0, bx.fLW)(fx), Ux = (0, bx.fLW)('"'), (0, bx.Ljt)(Zx, "class", "vcelm-v")
-               },
-               m: function(xx, Fx) {
-                 (0, bx.$Tr)(xx, px, Fx), (0, bx.$Tr)(xx, gx, Fx), (0, bx.$Tr)(xx, Zx, Fx), (0, bx.R3I)(Zx, Px), (0, bx.$Tr)(xx, Ux, Fx)
-               },
-               p: function(xx, gx) {
-                 1 & gx && Fx !== (Fx = xx[11].name + "") && (0, bx.rTO)(px, Fx), 1 & gx && fx !== (fx = xx[11].value + "") && (0, bx.rTO)(Px, fx)
-               },
-               d: function(xx) {
-                 xx && (0, bx.ogt)(px), xx && (0, bx.ogt)(gx), xx && (0, bx.ogt)(Zx), xx && (0, bx.ogt)(Ux)
- ... (2 more removed lines; see GitHub link above)
+         }
+       }, {
+         date: new Date("2026-01-20T15:00:00Z"),
+         title: "Minigames VS Bridge Battle!",
+         description: "New gamemodes are here!\nMinigames: Rapid-fire games to test all your skills!\ud83c\udfc6\nBridge Battle: Build your team's bridge the fastest and shoot the other team with RPGs!\ud83d\udca5",
+         image: "bridge_vs_minigames.jpg",
+         author: ["jasninus"]
+       }, {
+         date: new Date("2026-01-20T14:00:00Z"),
+         title: "Show off your stats and get lucky in Fishing!",
+         description: "Flex your progress with new nametags and completion stats, get lucky with randomized events, and scour the oceans for every last fish! \ud83d\udc1f",
+         image: "fishingRanks.jpg",
+         author: ["ellie", "Harry"],
+         callToAction: {
+           color: "blue",
+           label: "Show off all your fish!",
+ ... (3 more added lines; see GitHub link above)
```

#### 88. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L10431-L10453` → after: `L1585-L1597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR1585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L1585-L1597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/233.js#L1585-L1597) · [Before (L10431-L10453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/233.js#L10431-L10453)

```diff
- 
-           function pU(xx) {
-             var px, gx;
- 
-             function Zx(xx, px) {
-               return "" !== xx[11].value ? xU : AP
-             }
-             var Px = Zx(xx),
-               Ux = Px(xx);
-             return {
-               c: function() {
-                 px = (0, bx.fLW)("\xa0\n            "), Ux.c(), gx = (0, bx.cSb)()
-               },
-               m: function(xx, Zx) {
-                 (0, bx.$Tr)(xx, px, Zx), Ux.m(xx, Zx), (0, bx.$Tr)(xx, gx, Zx)
-               },
- ... (7 more removed lines; see GitHub link above)
+         }
+       }, {
+         date: new Date("2026-01-09T14:00:00Z"),
+         title: "New secrets await in Fishing!",
+         description: "A whole host of new creatures have landed in Fishing, alongside a bunch of improvements!\n\nGrab your trusty fishing rod, cast out the line, and discover new leviathans, shiny fish and more!",
+         image: "fishing_content_drop_1.jpg",
+         author: ["ellie", "Harry"],
+         callToAction: {
+           color: "blue",
+           label: "Catch them now!",
+           action: {
+             type: "playGame",
+             game: "fishing"
```

#### 89. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L10455-L10468` → after: `L1599-L1611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR1599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L1599-L1611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/233.js#L1599-L1611) · [Before (L10455-L10468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/233.js#L10455-L10468)

```diff
- 
-           function gU(xx) {
-             var px;
-             return {
-               c: function() {
-                 px = (0, bx.fLW)("/")
-               },
-               m: function(xx, gx) {
-                 (0, bx.$Tr)(xx, px, gx)
-               },
-               d: function(xx) {
-                 xx && (0, bx.ogt)(px)
-               }
-             }
+         }
+       }, {
+         date: new Date("2025-12-19T14:00:00Z"),
+         title: "Mobs have come to One Block!",
+         description: "Mobs will now spawn when you mine your One Block!\nKill them immediately for loot or tame them to have a pet!\nYou can also enable hostile mobs in the shop for an extra challenge.\nVisit Farmer Fred in the hub to spend your coins on more mobs.",
+         image: "one_block_mobs.jpg",
+         author: ["jasninus", "Harry"],
+         callToAction: {
+           color: "blue",
+           label: "Try it now",
+           action: {
+             type: "playGame",
+             game: "oneBlock"
```

#### 90. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L10470-L10500` → after: `L1613-L1631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR1613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L1613-L1631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/233.js#L1613-L1631) · [Before (L10470-L10500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/233.js#L10470-L10500)

```diff
- 
-           function ZU(xx) {
-             var px, gx, Zx, Px, Ux = [UU, PU],
-               Fx = [];
- 
-             function fx(xx, px) {
-               return xx[0]._isExpand ? 1 : 0
-             }
-             return px = fx(xx), gx = Fx[px] = Ux[px](xx), {
-               c: function() {
-                 gx.c(), Zx = (0, bx.cSb)()
-               },
-               m: function(xx, gx) {
-                 Fx[px].m(xx, gx), (0, bx.$Tr)(xx, Zx, gx), Px = !0
-               },
-               p: function(xx, Px) {
- ... (15 more removed lines; see GitHub link above)
+         }
+       }, {
+         date: new Date("2025-12-19T13:59:00Z"),
+         title: "Fishing vs Capture the Flag!",
+         description: "Check out our new Limited-Time Games! Play Capture the Flag for some high-intensity action, or relax and explore a mysterious string of islands in Fishing!.",
+         image: "ctf.png",
+         author: ["ellie", "Harry"]
+       }, {
+         date: new Date("2025-12-19T12:00:00Z"),
+         title: "Maverick has moved!",
+         description: "But where did he go?\nPlay now and jump through your portal to find Maverick\nExplore around, and who knows what you might find...",
+         image: "maverickq.png",
+         author: ["jasninus", "Harry"],
+         callToAction: {
+           color: "blue",
+           label: "Teleport now",
+ ... (3 more added lines; see GitHub link above)
```

#### 91. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L10502-L10544` → after: `L1633-L1645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR1633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L1633-L1645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/233.js#L1633-L1645) · [Before (L10502-L10544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/233.js#L10502-L10544)

```diff
- 
-           function PU(xx) {
-             for (var px, gx, Zx = xx[0].childNodes, Px = [], Ux = 0; Ux < Zx.length; Ux += 1) Px[Ux] = bU(rP(xx, Zx, Ux));
-             var Fx = function(xx) {
-               return (0, bx.etI)(Px[xx], 1, 1, (function() {
-                 Px[xx] = null
-               }))
-             };
-             return {
-               c: function() {
-                 for (var xx = 0; xx < Px.length; xx += 1) Px[xx].c();
-                 px = (0, bx.cSb)()
-               },
-               m: function(xx, Zx) {
-                 for (var Ux = 0; Ux < Px.length; Ux += 1) Px[Ux].m(xx, Zx);
-                 (0, bx.$Tr)(xx, px, Zx), gx = !0
- ... (27 more removed lines; see GitHub link above)
+         }
+       }, {
+         date: new Date("2025-12-18T12:00:00Z"),
+         title: "99 Nights Radar! \ud83d\udce1",
+         description: "Use the new Radar Dish in 99 Nights to discover cabins, graveyards and even fortresses! Give it a go - it's pretty satisfying \ud83d\ude06",
+         image: "99_nights_radar.jpg",
+         author: ["Dirty Flea Sack", "Harry"],
+         callToAction: {
+           color: "blue",
+           label: "Try it now",
+           action: {
+             type: "playGame",
+             game: "ninetyNineNights"
```

#### 92. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L10546-L10562` → after: `L1647-L1659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR1647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L1647-L1659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/233.js#L1647-L1659) · [Before (L10546-L10562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/233.js#L10546-L10562)

```diff
- 
-           function UU(xx) {
-             var px;
-             return {
-               c: function() {
-                 px = (0, bx.fLW)("...")
-               },
-               m: function(xx, gx) {
-                 (0, bx.$Tr)(xx, px, gx)
-               },
-               p: bx.ZTd,
-               i: bx.ZTd,
-               o: bx.ZTd,
-               d: function(xx) {
-                 xx && (0, bx.ogt)(px)
-               }
- ... (1 more removed lines; see GitHub link above)
+         }
+       }, {
+         date: new Date("2025-12-16T11:15:00Z"),
+         title: "One Block Cross-Lobby Islands & Portal Skins!",
+         description: `Bunch of new stuff for One Block for you!\n\t\u2022\tCross-Lobby Islands!\n\t${sP}\u2022\tYou can now migrate your island to any lobby you want!\n\t${sP}\u2022\tYou can also freely switch between your different islands at any time.\n\t${sP}\u2022\tUse the Is … [truncated]
+         image: "ob_portal_skins.jpg",
+         author: ["Slushie", "jasninus"],
+         callToAction: {
+           color: "blue",
+           label: "Try it now",
+           action: {
+             type: "playGame",
+             game: "oneBlock"
```

#### 93. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L10564-L10591` → after: `L1661-L1673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR1661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L1661-L1673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/233.js#L1661-L1673) · [Before (L10564-L10591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/233.js#L10564-L10591)

```diff
- 
-           function bU(xx) {
-             var px, gx, Zx;
-             return (px = new sU({
-               props: {
-                 node: xx[8]
-               }
-             })).$on("toggleNode", xx[4]), {
-               c: function() {
-                 (0, bx.YCL)(px.$$.fragment), gx = (0, bx.DhX)()
-               },
-               m: function(xx, Px) {
-                 (0, bx.yef)(px, xx, Px), (0, bx.$Tr)(xx, gx, Px), Zx = !0
-               },
-               p: function(xx, gx) {
-                 var Zx = {};
- ... (12 more removed lines; see GitHub link above)
+         }
+       }, {
+         date: new Date("2025-12-12T14:00:00Z"),
+         title: "The Warper has Risen",
+         description: "A new monster has risen in 99 Nights - the Warper! Feel safe around the campfire at night? Well, that won't last much longer...",
+         image: "99_nights_warper.jpg",
+         author: ["Dirty Flea Sack", "Harry"],
+         callToAction: {
+           color: "blue",
+           label: "Try it now",
+           action: {
+             type: "playGame",
+             game: "ninetyNineNights"
```

#### 94. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L10593-L10609` → after: `L1675-L1687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR1675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L1675-L1687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/233.js#L1675-L1687) · [Before (L10593-L10609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/233.js#L10593-L10609)

```diff
- 
-           function FU(xx) {
-             var px, gx, Zx, Px, Ux = xx[0].nodeName + "";
-             return {
-               c: function() {
-                 px = (0, bx.bGB)("span"), gx = (0, bx.fLW)("</"), Zx = (0, bx.fLW)(Ux), Px = (0, bx.fLW)(">"), (0, bx.Ljt)(px, "class", "vcelm-node")
-               },
-               m: function(xx, Ux) {
-                 (0, bx.$Tr)(xx, px, Ux), (0, bx.R3I)(px, gx), (0, bx.R3I)(px, Zx), (0, bx.R3I)(px, Px)
-               },
-               p: function(xx, px) {
-                 1 & px && Ux !== (Ux = xx[0].nodeName + "") && (0, bx.rTO)(Zx, Ux)
-               },
-               d: function(xx) {
-                 xx && (0, bx.ogt)(px)
-               }
- ... (1 more removed lines; see GitHub link above)
+         }
+       }, {
+         date: new Date("2025-12-10T14:00:00Z"),
+         title: "Lucky Block Battlegrounds Wins!",
+         description: "We've done a small rework to the map, as well as adding a bunch of fun new things for the lucky blocks to do!\n\nThere is a thread for feedback and suggestions on the discord.",
+         image: "lucky_battlegrounds_ltm_win.jpg",
+         author: ["pegasys", "Harry"],
+         callToAction: {
+           color: "blue",
+           label: "Give it a try",
+           action: {
+             type: "playGame",
+             game: "luckyBattlegrounds"
```

#### 95. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L10611-L10627` → after: `L1689-L1701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR1689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L1689-L1701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/233.js#L1689-L1701) · [Before (L10611-L10627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/233.js#L10611-L10627)

```diff
- 
-           function fU(xx) {
-             var px, gx, Zx = xx[1](xx[0].textContent) + "";
-             return {
-               c: function() {
-                 px = (0, bx.bGB)("span"), gx = (0, bx.fLW)(Zx), (0, bx.Ljt)(px, "class", "vcelm-t vcelm-noc")
-               },
-               m: function(xx, Zx) {
-                 (0, bx.$Tr)(xx, px, Zx), (0, bx.R3I)(px, gx)
-               },
-               p: function(xx, px) {
-                 1 & px && Zx !== (Zx = xx[1](xx[0].textContent) + "") && (0, bx.rTO)(gx, Zx)
-               },
-               d: function(xx) {
-                 xx && (0, bx.ogt)(px)
-               }
- ... (1 more removed lines; see GitHub link above)
+         }
+       }, {
+         date: new Date("2025-12-05T14:00:00Z"),
+         title: "99 Nights Quests and Landmarks!",
+         description: "The Travelling Trader has arrived in 99 Nights! He'll give you a compass to help you discover landmarks, and if you bring him what he wants, he'll be sure to reward you with epic loot...\nStay tuned for more advanced quests and improved base building next we … [truncated]
+         image: "99_nights_quests.jpg",
+         author: "Dirty Flea Sack",
+         callToAction: {
+           color: "blue",
+           label: "Try it now",
+           action: {
+             type: "playGame",
+             game: "ninetyNineNights"
```

#### 96. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L10629-L10654` → after: `L1703-L1715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR1703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L1703-L1715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/233.js#L1703-L1715) · [Before (L10629-L10654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/233.js#L10629-L10654)

```diff
- 
-           function zU(xx) {
-             var px, gx, Zx = xx[0] && EP(xx);
-             return {
-               c: function() {
-                 Zx && Zx.c(), px = (0, bx.cSb)()
-               },
-               m: function(xx, Px) {
-                 Zx && Zx.m(xx, Px), (0, bx.$Tr)(xx, px, Px), gx = !0
-               },
-               p: function(xx, gx) {
-                 var Px = gx[0];
-                 xx[0] ? Zx ? (Zx.p(xx, Px), 1 & Px && (0, bx.Ui)(Zx, 1)) : ((Zx = EP(xx)).c(), (0, bx.Ui)(Zx, 1), Zx.m(px.parentNode, px)) : Zx && ((0, bx.dvw)(), (0, bx.etI)(Zx, 1, 1, (function() {
-                   Zx = null
-                 })), (0, bx.gbL)())
-               },
- ... (10 more removed lines; see GitHub link above)
+         }
+       }, {
+         date: new Date("2025-12-04T13:00:00Z"),
+         title: "New blocks in One Block!",
+         description: "\nWe've redesigned the phases in One Block!\nThe chests have also been changed (you have to make your own slabs now :P)",
+         image: "ob_phases.jpg",
+         author: ["jasninus"],
+         callToAction: {
+           color: "blue",
+           label: "Try it now",
+           action: {
+             type: "playGame",
+             game: "oneBlock"
```

#### 97. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L10656-L10732` → after: `L1717-L1735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR1717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L1717-L1735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/233.js#L1717-L1735) · [Before (L10656-L10732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/233.js#L10656-L10732)

```diff
- 
-           function kU(xx, px, gx) {
-             var Zx;
-             (0, bx.FIv)(xx, OP, (function(xx) {
-               return gx(3, Zx = xx)
-             }));
-             var Px = px.node,
-               Ux = (0, Fx.x)(),
-               fx = ["br", "hr", "img", "input", "link", "meta"];
-             return (0, Fx.H3)((function() {
-               iP.use()
-             })), (0, Fx.ev)((function() {
-               iP.unuse()
-             })), xx.$$set = function(xx) {
-               "node" in xx && gx(0, Px = xx.node)
-             }, xx.$$.update = function() {
- ... (61 more removed lines; see GitHub link above)
+         }
+       }, {
+         date: new Date("2025-12-01T14:00:00Z"),
+         title: "Lucky Block Battlegrounds vs Pet Simulator!",
+         description: "Check out our new Limited-Time Games! Play Lucky Block Battlegrounds for some chaos, or smash crates and get rich with some pets.",
+         image: "lucky_vs_pets.jpg",
+         author: ["pegasys", "Harry"]
+       }, {
+         date: new Date("2025-11-28T15:00:00Z"),
+         title: "99 Nights Random Map!",
+         description: "99 Nights now has a randomized map and new structures! Next week we'll add merchant trading, base upgrades and more! Let us know what you think in our Discord server.",
+         image: "99_nights_winner.jpg",
+         author: ["Dirty Flea Sack", "Harry"],
+         callToAction: {
+           color: "blue",
+           label: "Try it now",
+ ... (3 more added lines; see GitHub link above)
```

#### 98. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L10734-L10914` → after: `L1737-L1749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR1737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L1737-L1749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/233.js#L1737-L1749) · [Before (L10734-L10914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/233.js#L10734-L10914)

```diff
- 
-           function NU(xx, px, gx) {
-             var Zx;
-             return (0, bx.FIv)(xx, tP, (function(xx) {
-               return gx(0, Zx = xx)
-             })), [Zx, function(px) {
-               bx.cKT.call(this, xx, px)
-             }]
-           }
-           var lU = function(xx) {
-               function px(px) {
-                 var gx;
-                 return gx = xx.call(this) || this, (0, bx.S1n)((0, Px.Z)(gx), px, NU, wU, bx.N8, {}), gx
-               }
-               return (0, Ux.Z)(px, xx), px
-             }(bx.f_C),
- ... (165 more removed lines; see GitHub link above)
+         }
+       }, {
+         date: new Date("2025-11-25T10:00:00Z"),
+         title: "One Block update season!",
+         description: "A few of you have been asking for some One Block updates for a little while :P\nSo we are now kicking off a series of updates for One Block!\nToday's updates are mostly quality of life improvements:\n\t\u2022\tClose your portal if you don't want people to vi … [truncated]
+         image: "ob1.jpg",
+         author: ["jasninus"],
+         callToAction: {
+           color: "blue",
+           label: "Try it now",
+           action: {
+             type: "playGame",
+             game: "oneBlock"
```

#### 99. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L10916-L10945` → after: `L1751-L1763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR1751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L1751-L1763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/233.js#L1751-L1763) · [Before (L10916-L10945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/233.js#L10916-L10945)

```diff
- 
-           function dU(xx) {
-             return function() {
-               var px = this,
-                 gx = arguments;
-               return new Promise((function(Zx, Px) {
-                 var Ux = xx.apply(px, gx);
- 
-                 function bx(xx) {
-                   vU(Ux, Zx, Px, bx, Fx, "next", xx)
-                 }
- 
-                 function Fx(xx) {
-                   vU(Ux, Zx, Px, bx, Fx, "throw", xx)
-                 }
-                 bx(void 0)
- ... (14 more removed lines; see GitHub link above)
+         }
+       }, {
+         date: new Date("2025-11-21T14:00:00Z"),
+         title: "99 Nights Revives and Map Expansion!",
+         description: "99 Nights is here to stay, and we've added a bunch of stuff to it!\n\t\u2022\tRevive your downed allies\n\t\u2022\tExplore a bigger map\n\t\u2022\tCraft guns and ammo with the new campfire level\n\nNext week we'll be working on a randomized map and adding me … [truncated]
+         image: "99_week1.jpg",
+         author: ["Dirty Flea Sack", "Harry"],
+         callToAction: {
+           color: "blue",
+           label: "Try it now",
+           action: {
+             type: "playGame",
+             game: "ninetyNineNights"
```

#### 100. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L10947-L11292` → after: `L1765-L1783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR1765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L1765-L1783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/233.js#L1765-L1783) · [Before (L10947-L11292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/233.js#L10947-L11292)

```diff
- 
-           function hU(xx) {
-             for (var px = 1; px < arguments.length; px++) {
-               var gx = null != arguments[px] ? arguments[px] : {};
-               px % 2 ? qU(Object(gx), !0).forEach((function(px) {
-                 (0, YU.Z)(xx, px, gx[px])
-               })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(xx, Object.getOwnPropertyDescriptors(gx)) : qU(Object(gx)).forEach((function(px) {
-                 Object.defineProperty(xx, px, Object.getOwnPropertyDescriptor(gx, px))
-               }))
-             }
-             return xx
-           }
-           var nU = function(xx) {
-               if (!xx || 0 === xx.length) return {};
-               for (var px = {}, gx = xx.split(";"), Zx = 0; Zx < gx.length; Zx++) {
-                 var Px = gx[Zx].indexOf("=");
- ... (330 more removed lines; see GitHub link above)
+         }
+       }, {
+         date: new Date("2025-11-14T12:00:00Z"),
+         title: "99 Nights vs SkyGrid!",
+         description: "Check out our new Limited-Time Games! Play SkyGrid for our classic sandbox experience with a novel twist, or survive 99 nights in a brutal haunted forest...",
+         image: "99_vs_skygrid.jpg",
+         author: ["Dirty Flea Sack", "Harry"]
+       }, {
+         date: new Date("2025-11-13T11:00:00Z"),
+         title: "Cube Warfare new mutations!",
+         description: "\t\u2022\tAdded map mutations for TDM and FFA\n\t\u2022\tCollect Diamonds!: Players drop all diamonds on death, hold enough to win\n\t\u2022\tExplosives: Players keep getting explosives! Kill to get more\n\t\u2022\tAlso added diamonds around all maps to shoo … [truncated]
+         image: "cw_mutations.jpg",
+         author: ["jasninus"],
+         callToAction: {
+           color: "blue",
+           label: "Try it now",
+ ... (3 more added lines; see GitHub link above)
```

#### 101. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L11294-L11308` → after: `L1785-L1815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR1785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L1785-L1815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/233.js#L1785-L1815) · [Before (L11294-L11308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/233.js#L11294-L11308)

```diff
- 
-           function XU(xx) {
-             var px;
-             return {
-               c: function() {
-                 (px = (0, bx.bGB)("div")).textContent = "Empty", (0, bx.Ljt)(px, "class", "vc-plugin-empty")
-               },
-               m: function(xx, gx) {
-                 (0, bx.$Tr)(xx, px, gx)
-               },
-               p: bx.ZTd,
-               d: function(xx) {
-                 xx && (0, bx.ogt)(px)
-               }
-             }
+         }
+       }, {
+         date: new Date("2025-11-11T09:00:00Z"),
+         title: "Cube Warfare new mode and map!",
+         description: "\t\u2022\tAdded a new queue for the Gungame mode in Cube Warfare!\n\t\u2022\tIn Gungame, you progress through weapons by getting kills, get kills with the sword to win!\n\t\u2022\tCheck out the new Cabins map! You can either go through the caves or build you … [truncated]
+         image: "cw_cabins.jpg",
+         author: ["jasninus", "Harry"]
+       }, {
+         date: new Date("2025-11-10T09:00:00Z"),
+         title: "Pet Friendship and Feeding!",
+         description: "\t\u2022\tYou can now feed your pets regularly and build up a friendship with them!\n\t\u2022\tLevelling up your friendship with your pets will give bonuses for both you and your pets.\n\t\u2022\tThese can range from special foods with cool effects, stat boo … [truncated]
+         image: "mob_feeding.jpg",
+         author: "Slushie"
+       }, {
+         date: new Date("2025-10-29T11:00:00Z"),
+         title: "Spirit Mobs!",
+ ... (15 more added lines; see GitHub link above)
```

#### 102. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L11310-L11327` → after: `L1817-L1835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR1817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L1817-L1835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/233.js#L1817-L1835) · [Before (L11310-L11327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/233.js#L11310-L11327)

```diff
- 
-           function yU(xx) {
-             var px, gx, Zx, Px, Ux, Fx = xx[20] + "",
-               fx = xx[5](xx[21]) + "";
-             return {
-               c: function() {
-                 px = (0, bx.bGB)("div"), gx = (0, bx.fLW)(Fx), Zx = (0, bx.DhX)(), Px = (0, bx.bGB)("div"), Ux = (0, bx.fLW)(fx), (0, bx.Ljt)(px, "class", "vc-table-col"), (0, bx.Ljt)(Px, "class", "vc-table-col vc-table-col-2")
-               },
-               m: function(xx, Fx) {
-                 (0, bx.$Tr)(xx, px, Fx), (0, bx.R3I)(px, gx), (0, bx.$Tr)(xx, Zx, Fx), (0, bx.$Tr)(xx, Px, Fx), (0, bx.R3I)(Px, Ux)
-               },
-               p: function(xx, px) {
-                 1 & px && Fx !== (Fx = xx[20] + "") && (0, bx.rTO)(gx, Fx), 1 & px && fx !== (fx = xx[5](xx[21]) + "") && (0, bx.rTO)(Ux, fx)
-               },
-               d: function(xx) {
-                 xx && (0, bx.ogt)(px), xx && (0, bx.ogt)(Zx), xx && (0, bx.ogt)(Px)
- ... (2 more removed lines; see GitHub link above)
+         }
+       }, {
+         date: new Date("2025-10-23T11:00:00Z"),
+         title: "Underground Ruins!",
+         description: "\t\u2022\tRuinous dungeons have appeared in caves!\n\t\u2022\tWatch out for Draugr Huntresses and Magma Golems guarding precious loot.\n\t\u2022\tIf you're quick, grab unique Draugr Banners on your way out!\n\t\u2022\tMore special and unique loot coming soon … [truncated]
+         image: "underground_ruins.jpg",
+         author: ["Dirty Flea Sack", "Harry"]
+       }, {
+         date: new Date("2025-10-21T12:00:00Z"),
+         title: "Skywars variations!",
+         description: "Try out the new Skywars variations! Includes:\t\n\u2022\tOverpowered: Chests start with refilled loot\t\n\u2022\tGolem Gauntlet: Loot golems spawn around the map\t\n\u2022\tExplosives Frenzy: Explosives in all chests!\nAnd more! As well as some quality of li … [truncated]
+         image: "skywars_variations.jpg",
+         author: ["jasninus"],
+         callToAction: {
+           color: "blue",
+           label: "Try it now",
+ ... (3 more added lines; see GitHub link above)
```

#### 103. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L11329-L11345` → after: `L1837-L1855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR1837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L1837-L1855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/233.js#L1837-L1855) · [Before (L11329-L11345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/233.js#L11329-L11345)

```diff
- 
-           function DU(xx) {
-             var px, gx, Zx, Px, Ux, Fx, fx;
-             return {
-               c: function() {
-                 px = (0, bx.bGB)("div"), gx = (0, bx.bGB)("textarea"), Zx = (0, bx.DhX)(), Px = (0, bx.bGB)("div"), Ux = (0, bx.bGB)("textarea"), (0, bx.Ljt)(gx, "class", "vc-table-input"), (0, bx.Ljt)(px, "class", "vc-table-col"), (0, bx.Ljt)(Ux, "class", "vc-table-input"), (0,  … [truncated]
-               },
-               m: function(zx, kx) {
-                 (0, bx.$Tr)(zx, px, kx), (0, bx.R3I)(px, gx), (0, bx.BmG)(gx, xx[2]), (0, bx.$Tr)(zx, Zx, kx), (0, bx.$Tr)(zx, Px, kx), (0, bx.R3I)(Px, Ux), (0, bx.BmG)(Ux, xx[3]), Fx || (fx = [(0, bx.oLt)(gx, "input", xx[11]), (0, bx.oLt)(Ux, "input", xx[12])], Fx = !0)
-               },
-               p: function(xx, px) {
-                 4 & px && (0, bx.BmG)(gx, xx[2]), 8 & px && (0, bx.BmG)(Ux, xx[3])
-               },
-               d: function(xx) {
-                 xx && (0, bx.ogt)(px), xx && (0, bx.ogt)(Zx), xx && (0, bx.ogt)(Px), Fx = !1, (0, bx.j7q)(fx)
-               }
- ... (1 more removed lines; see GitHub link above)
+         }
+       }, {
+         date: new Date("2025-10-20T13:00:00Z"),
+         title: "Banners!",
+         description: "Mark your territory with coloured banners! Place them on the floor for upright banners, or place them on walls and ceilings for hanging banners. More designs coming soon!!!",
+         image: "banners.jpg",
+         author: ["Dirty Flea Sack", "Harry"]
+       }, {
+         date: new Date("2025-10-15T10:00:00Z"),
+         title: "New Skywars map and updates!",
+         description: "\t\n\u2022\tNew Aqueduct map for Skywars. \t\n\u2022\tBalance changes. \t\n\u2022\tFixes, especially for spawn perks.",
+         image: "aqueduct.jpg",
+         author: ["Harry", "jasninus"],
+         callToAction: {
+           color: "blue",
+           label: "Try it now",
+ ... (3 more added lines; see GitHub link above)
```

#### 104. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L11347-L11387` → after: `L1857-L1869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR1857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L1857-L1869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/233.js#L1857-L1869) · [Before (L11347-L11387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/233.js#L11347-L11387)

```diff
- 
-           function JU(xx) {
-             var px, gx, Zx, Px, Ux, Fx;
-             return (px = new kp.Z({
-               props: {
-                 name: "delete"
-               }
-             })).$on("click", (function() {
-               return xx[14](xx[20])
-             })), Zx = new Np({
-               props: {
-                 content: [xx[20], xx[21]].join("=")
-               }
-             }), (Ux = new kp.Z({
-               props: {
-                 name: "edit"
- ... (25 more removed lines; see GitHub link above)
+         }
+       }, {
+         date: new Date("2025-10-07T10:00:00Z"),
+         title: "Skywars kits and perks update!",
+         description: "\t\n\u2022\tIntroducing a killstreak system for perks.\t\n\u2022\tSelect a perk for each of three killstreak tiers.\t\n\u2022\tReworked kits to be more balanced.\t\n\u2022\tQuality of life improvements.",
+         image: "skywars_update2.jpg",
+         author: ["jasninus"],
+         callToAction: {
+           color: "blue",
+           label: "Try it now",
+           action: {
+             type: "playGame",
+             game: "skywars"
```

#### 105. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L11389-L11421` → after: `L1871-L1883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR1871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L1871-L1883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/233.js#L1871-L1883) · [Before (L11389-L11421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/233.js#L11389-L11421)

```diff
- 
-           function QU(xx) {
-             var px, gx, Zx, Px;
-             return (px = new kp.Z({
-               props: {
-                 name: "cancel"
-               }
-             })).$on("click", xx[9]), (Zx = new kp.Z({
-               props: {
-                 name: "done"
-               }
-             })).$on("click", (function() {
-               return xx[13](xx[20])
-             })), {
-               c: function() {
-                 (0, bx.YCL)(px.$$.fragment), gx = (0, bx.DhX)(), (0, bx.YCL)(Zx.$$.fragment)
- ... (17 more removed lines; see GitHub link above)
+         }
+       }, {
+         date: new Date("2025-10-03T12:00:00Z"),
+         title: "Character Customization Improvements",
+         description: "\t\u2022\tMore eye styles and colors\t\n\u2022\tMore hair styles\t\n\u2022\tMore top styles and colors",
+         image: "personalisationUpdate.jpg",
+         author: ["Harry", "Oliver"],
+         callToAction: {
+           color: "blue",
+           label: "Try it now",
+           action: {
+             type: "openMenu",
+             menu: fP.r.CUSTOMISATION
```

#### 106. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L11423-L11461` → after: `L1885-L1903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR1885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L1885-L1903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/233.js#L1885-L1903) · [Before (L11423-L11461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/233.js#L11423-L11461)

```diff
- 
-           function KU(xx) {
-             var px, gx, Zx, Px, Ux, Fx, fx;
- 
-             function zx(xx, px) {
-               return xx[1] === xx[23] ? DU : yU
-             }
-             var kx = zx(xx),
-               sx = kx(xx),
-               ax = [QU, JU],
-               wx = [];
- 
-             function Nx(xx, px) {
-               return xx[1] === xx[23] ? 0 : 1
-             }
-             return Px = Nx(xx), Ux = wx[Px] = ax[Px](xx), {
- ... (23 more removed lines; see GitHub link above)
+         }
+       }, {
+         date: new Date("2025-10-02T09:00:00Z"),
+         title: "Funky Foods!",
+         description: "\t\u2022\tCarrots give you X-RAY VISION!\t\n\u2022\tCook Raw Potatoes for a tasty Baked Potato.\t\n\u2022\tBeetroot gives you extra Mining Yield.\t\n\u2022\tYou already know what Rotten Brains give you...\t\n\u2022\tZombies drop Carrots, Raw Potatoes and Rot … [truncated]
+         image: "funky_foods.jpg",
+         author: "Dirty Flea Sack"
+       }, {
+         date: new Date("2025-10-01T09:00:00Z"),
+         title: "\u2728New Character Customization!\u2728",
+         description: "We\u2019ve revamped how you can personalize your character, giving you more ways than ever to stand out and express yourself!\n\t\n\u2022\tNew player model design\t\n\u2022\tNew hair, skin, and clothing cosmetics\t\n\u2022\tNew colours to choose from\t\n\u20 … [truncated]
+         image: "personalisation.jpg",
+         author: ["Harry", "Oliver"],
+         callToAction: {
+           color: "blue",
+           label: "Try it now",
+ ... (3 more added lines; see GitHub link above)
```

#### 107. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L11463-L11509` → after: `L1905-L1917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR1905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L1905-L1917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/233.js#L1905-L1917) · [Before (L11463-L11509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/233.js#L11463-L11509)

```diff
- 
-           function WU(xx) {
-             for (var px, gx, Zx, Px, Ux = xx[0], Fx = [], fx = 0; fx < Ux.length; fx += 1) Fx[fx] = KU(eU(xx, Ux, fx));
-             var zx = function(xx) {
-                 return (0, bx.etI)(Fx[xx], 1, 1, (function() {
-                   Fx[xx] = null
-                 }))
-               },
-               kx = null;
-             return Ux.length || (kx = XU()), {
-               c: function() {
-                 px = (0, bx.bGB)("div"), (gx = (0, bx.bGB)("div")).innerHTML = '<div class="vc-table-col">Key</div> \n    <div class="vc-table-col vc-table-col-2">Value</div> \n    <div class="vc-table-col vc-table-col-1 vc-table-action"></div>', Zx = (0, bx.DhX)();
-                 for (var xx = 0; xx < Fx.length; xx += 1) Fx[xx].c();
-                 kx && kx.c(), (0, bx.Ljt)(gx, "class", "vc-table-row"), (0, bx.Ljt)(px, "class", "vc-table")
-               },
-               m: function(xx, Ux) {
- ... (31 more removed lines; see GitHub link above)
+         }
+       }, {
+         date: new Date("2025-09-24T12:00:00Z"),
+         title: "Skywars updates!",
+         description: "\t\tXP, updated maps and improved chest refill system!\t\n\u2022\tXP and enchanting tables have been added to Skywars! Watch out for loot that gives XP and enchant your gear\t\n\u2022\tMaps have been updated to be more balanced and consistent with smoother b … [truncated]
+         image: "skywars2_1.jpg",
+         author: "jasninus",
+         callToAction: {
+           color: "blue",
+           label: "Try it now",
+           action: {
+             type: "playGame",
+             game: "skywars"
```

#### 108. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L11511-L11892` → after: `L1919-L2876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR1919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L1919-L2876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/233.js#L1919-L2876) · [Before (L11511-L11892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/233.js#L11511-L11892)

```diff
- 
-           function tU(xx, gx, Zx) {
-             var Px, Ux = this && this.__awaiter || function(xx, px, gx, Zx) {
-                 return new(gx || (gx = Promise))((function(Px, Ux) {
-                   function bx(xx) {
-                     try {
-                       fx(Zx.next(xx))
-                     } catch (xx) {
-                       Ux(xx)
-                     }
-                   }
- 
-                   function Fx(xx) {
-                     try {
-                       fx(Zx.throw(xx))
-                     } catch (xx) {
- ... (366 more removed lines; see GitHub link above)
+         }
+       }, {
+         date: new Date("2025-09-18T09:00:00Z"),
+         title: "New Bedwars Trios/Squads map!",
+         description: "Play the new Bedwars map - Shard!",
+         image: "bw_shard.jpg",
+         author: "Harry",
+         callToAction: {
+           color: "blue",
+           label: "Try it now",
+           action: {
+             type: "playGame",
+             game: "bedwars_4v4v4v4"
+           }
+         }
+       }, {
+ ... (942 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/234.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/234.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7)

#### 1. `bundles/bloxd.io/chunks/js/234.js` (Changed code · before: `L4-L59` → after: `L4-L5395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7) · [After (L4-L5395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/234.js#L4-L5395) · [Before (L4-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/234.js#L4-L59)

```diff
-   36698: (xx, px, gx) => {
-     gx.r(px), gx.d(px, {
-       compilePagePack: () => kx,
-       prefetchCompiler: () => fx,
-       reconcileHint: () => zx
-     });
-     var Zx = gx(8695),
-       Px = gx(8724),
-       Ux = gx(4916),
-       bx = gx(8715),
-       Fx = gx(8720);
- 
-     function fx() {
-       (0, Zx.loadPageShaderPackCompiler)()
-     }
-     async function zx() {
- ... (40 more removed lines; see GitHub link above)
+   36844: function(module, __unused_webpack_exports, __webpack_require__) {
+     var n;
+     this || self, n = function() {
+       return function() {
+         var __webpack_modules__ = {
+             4264: function(PP, JP, RP) {
+               PP.exports = RP(7588)
+             },
+             5036: function(PP, JP, RP) {
+               RP(1719), RP(5677), RP(6394), RP(5334), RP(6969), RP(2021), RP(8328), RP(2129);
+               var AP = RP(1287);
+               PP.exports = AP.Promise
+             },
+             2582: function(PP, JP, RP) {
+               RP(1646), RP(6394), RP(2004), RP(462), RP(8407), RP(2429), RP(1172), RP(8288), RP(1274), RP(8201), RP(6626), RP(3211), RP(9952), RP(15), RP(9831), RP(7521), RP(2972), RP(6956), RP(5222), RP(2257);
+               var AP = RP(1287);
+ ... (5376 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/234.js` (Changed code · before: `L61-L62` → after: `L5397-L11892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7R5397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7) · [After (L5397-L11892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/234.js#L5397-L11892) · [Before (L61-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/234.js#L61-L62)

```diff
-       }
-     }
+         __nested_webpack_require_223763__.n = function(PP) {
+           var JP = PP && PP.__esModule ? function() {
+             return PP.default
+           } : function() {
+             return PP
+           };
+           return __nested_webpack_require_223763__.d(JP, {
+             a: JP
+           }), JP
+         }, __nested_webpack_require_223763__.d = function(PP, JP) {
+           for (var RP in JP) __nested_webpack_require_223763__.o(JP, RP) && !__nested_webpack_require_223763__.o(PP, RP) && Object.defineProperty(PP, RP, {
+             enumerable: !0,
+             get: JP[RP]
+           })
+         }, __nested_webpack_require_223763__.g = function() {
+           if ("object" == typeof globalThis) return globalThis;
+ ... (6480 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/235.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/235.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-33711df323eefbe95b4189ae89adb9e0cb2f219a9fbc2c7eead43839b383d22f)

#### 1. `bundles/bloxd.io/chunks/js/235.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-33711df323eefbe95b4189ae89adb9e0cb2f219a9fbc2c7eead43839b383d22fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-33711df323eefbe95b4189ae89adb9e0cb2f219a9fbc2c7eead43839b383d22f) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/235.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/235.js#L4)

```diff
-   36703: (xx, px, gx) => {
+   36855: (PP, JP, RP) => {
```

#### 2. `bundles/bloxd.io/chunks/js/235.js` (Changed code · before: `L6` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-33711df323eefbe95b4189ae89adb9e0cb2f219a9fbc2c7eead43839b383d22fR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-33711df323eefbe95b4189ae89adb9e0cb2f219a9fbc2c7eead43839b383d22f) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/235.js#L6-L8) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/235.js#L6)

```diff
-       PRESET_SOURCES: () => Zx
+       compilePagePack: () => IP,
+       prefetchCompiler: () => lP,
+       reconcileHint: () => wP
```

#### 3. `bundles/bloxd.io/chunks/js/235.js` (Changed code · before: `L8-L40` → after: `L10-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-33711df323eefbe95b4189ae89adb9e0cb2f219a9fbc2c7eead43839b383d22fR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-33711df323eefbe95b4189ae89adb9e0cb2f219a9fbc2c7eead43839b383d22f) · [After (L10-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/235.js#L10-L60) · [Before (L8-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/235.js#L8-L40)

```diff
-     const Zx = {
-       low: {
-         "clouds.wgsl": "// Clouds: a layer of pixelated clouds as blocks, high above the camera,\n// drifting.\n\n#ifdef CLOUDS\n// Each cloud texel's density minus CLOUD_THRESHOLD, so cloud is above 0. The\n// engine bakes it once into a repeating tile, which bloxdCloudTexel rea … [truncated]
-         "common.wgsl": "// Helpers the light, ice and water share.\n\nconst BLOCK_TEXELS = 8.0;        // Texels along a block's texture.\n\n// Relative luminance (apparent brightness).\nfn luma(colour: vec3f) -> f32 {\n    return dot(colour, vec3f(0.2126, 0.7152, 0.0722));\n}\n\ … [truncated]
-         "foam.wgsl": "// Shore foam: a band along the water's edge that laps in and out, with a\n// grain of bubbles, where water.wgsl finds a shore behind the water (with\n// SCENE_DEPTH).\n\n#ifdef SCENE_DEPTH\n// Foam on a top texel, by how far its centre is from the block sid … [truncated]
-         "ice.wgsl": "// Ice: a wide sheen from the sun and, with ICE_GLINTS, a few texels that\n// glint now and then. It's lit and graded like the rest of the pack, with its\n// own tint and face light. It's paler where it's brightest, by day and night.\n\n// The sheen, added be … [truncated]
-         "light.wgsl": "// Light and colour for terrain and models, which ice and water build on. We\n// re-weight and tint the game's light, add shadows, then grade the colour.\n\n// ---- Shadows\n\n#ifdef SHADOWS\n// How much of the sun or moon reaches the fragment past what's i … [truncated]
-         "pack.json": '{ "apiVersion": 5, "name": "Low Preset", "author": "Bloxd" }\n',
-         "pack.wgsl": "// Low: shade under cover, and water of even depth with plain glints. No\n// shore foam, rings, sparkles, ice glints or clouds.\n\n// Switches: put // before one to turn it off, or remove it to turn it on.\n// #define SHADOWS                          // Real … [truncated]
-         "water.wgsl": "// Water: teal, deepening to blue, with shore foam (both with SCENE_DEPTH).\n// Its sky, glints, crest glow, whitecaps and drift foam are based on Natural\n// Pack's water (CubeShaders by NotCubeYT). We work out waves, glints and\n// foam at the centre of e … [truncated]
-         "waves.wgsl": "// Water's moving surface, based on Natural Pack's water (CubeShaders by\n// NotCubeYT). There are swells streaming with a fixed wind, a slow drift\n// layer, chop, spreading rings (RINGS) and glitter (SPARKLES).\n\n// A random value in 0-1 per point (Dave  … [truncated]
-       },
-       high: {
-         "clouds.wgsl": "// Clouds: a layer of pixelated clouds as blocks, high above the camera,\n// drifting.\n\n#ifdef CLOUDS\n// Each cloud texel's density minus CLOUD_THRESHOLD, so cloud is above 0. The\n// engine bakes it once into a repeating tile, which bloxdCloudTexel rea … [truncated]
-         "common.wgsl": "// Helpers the light, ice and water share.\n\nconst BLOCK_TEXELS = 8.0;        // Texels along a block's texture.\n\n// Relative luminance (apparent brightness).\nfn luma(colour: vec3f) -> f32 {\n    return dot(colour, vec3f(0.2126, 0.7152, 0.0722));\n}\n\ … [truncated]
-         "foam.wgsl": "// Shore foam: a band along the water's edge that laps in and out, with a\n// grain of bubbles, where water.wgsl finds a shore behind the water (with\n// SCENE_DEPTH).\n\n#ifdef SCENE_DEPTH\n// Foam on a top texel, by how far its centre is from the block sid … [truncated]
- ... (17 more removed lines; see GitHub link above)
+     var AP = RP(8718),
+       fP = RP(8754),
+       sP = RP(5037),
+       SP = RP(8746),
+       GP = RP(8749);
+ 
+     function lP() {
+       (0, AP.loadPageShaderPackCompiler)()
+     }
+     async function wP() {
+       const PP = await (0, AP.loadPageShaderPackCompiler)();
+       await (PP ? (0, fP.reconcileStoredShaderPackHint)(PP) : (0, fP.forgetShaderPackActiveHint)())
+     }
+     async function IP(PP) {
+       var JP;
+       const RP = await (0, AP.loadPageShaderPackCompiler)();
+ ... (35 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/236.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/236.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0)

#### 1. `bundles/bloxd.io/chunks/js/236.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/236.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/236.js#L4-L6)

```diff
-   36711: (xx, px, gx) => {
-     gx.d(px, {
-       parseShaderPack: () => Zx
+   36858: (PP, JP, RP) => {
+     RP.r(JP), RP.d(JP, {
+       PRESET_SOURCES: () => AP
```

#### 2. `bundles/bloxd.io/chunks/js/236.js` (Changed code · before: `L8-L25` → after: `L8-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0) · [After (L8-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/236.js#L8-L37) · [Before (L8-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/236.js#L8-L25)

```diff
- 
-     function Zx(xx) {
-       var px, gx;
-       const Zx = xx.get("shaderPackUrl"),
-         Px = null !== (px = xx.get("shaderPackMode")) && void 0 !== px ? px : "strict";
-       if (null === Zx) {
-         if (xx.has("shaderPackMode")) throw new Error("shaderPackMode= needs shaderPackUrl=");
-         return null
-       }
-       if ("lite" !== xx.get("renderer")) throw new Error("shaderPackUrl= needs renderer=lite: shader packs run on Lite only");
-       if (! function(xx) {
-           return "strict" === xx || "allow" === xx
-         }(Px)) throw new Error(`Unknown shaderPackMode "${Px}" - use strict or allow`);
-       const Ux = (null !== (gx = xx.get("variants")) && void 0 !== gx ? gx : "").split(",").find((xx => xx.trim().startsWith("liteShaderPack")));
-       if (void 0 !== Ux) throw new Error(`shaderPackUrl= runs its own pack: drop variants=${Ux.trim()}`);
-       return {
- ... (2 more removed lines; see GitHub link above)
+     const AP = {
+       low: {
+         "clouds.wgsl": "// Clouds: a layer of pixelated clouds as blocks, high above the camera,\n// drifting.\n\n#ifdef CLOUDS\n// Each cloud texel's density minus CLOUD_THRESHOLD, so cloud is above 0. The\n// engine bakes it once into a repeating tile, which bloxdCloudTexel rea … [truncated]
+         "common.wgsl": "// Helpers the light and water share.\n\nconst BLOCK_TEXELS = 8.0;        // Texels along a block's texture.\n\n// Relative luminance (apparent brightness).\nfn luma(colour: vec3f) -> f32 {\n    return dot(colour, vec3f(0.2126, 0.7152, 0.0722));\n}\n\n// T … [truncated]
+         "light.wgsl": "// Light and colour for terrain and models, which water builds on. We\n// re-weight and tint the game's light, add shadows, then grade the colour.\n\n// ---- Shadows\n\n#ifdef SHADOWS\n// How much of the sun or moon reaches the fragment past what's in its w … [truncated]
+         "pack.json": '{ "apiVersion": 5, "name": "Low Preset", "author": "Bloxd" }\n',
+         "pack.wgsl": "// Low: shade under cover, and deep water with bright crests, without\n// reflections, glints or foam. Ice is lit like other blocks, and there are no\n// clouds.\n\n// Switches: put // before one to turn it off, or remove it to turn it on.\n// #define SHADOW … [truncated]
+         "water.wgsl": "// Water: one deep colour, turning towards CREST_TINT on the crests of a\n// swell, a cross swell and chop, which each move their own way. One read of\n// the engine's noise bends the swells, shifts them in patches and makes the\n// chop, so no crest runs s … [truncated]
+       },
+       high: {
+         "clouds.wgsl": "// Clouds: a layer of pixelated clouds as blocks, high above the camera,\n// drifting.\n\n#ifdef CLOUDS\n// Each cloud texel's density minus CLOUD_THRESHOLD, so cloud is above 0. The\n// engine bakes it once into a repeating tile, which bloxdCloudTexel rea … [truncated]
+         "common.wgsl": "// Helpers the light, ice and water share.\n\nconst BLOCK_TEXELS = 8.0;        // Texels along a block's texture.\n\n// Relative luminance (apparent brightness).\nfn luma(colour: vec3f) -> f32 {\n    return dot(colour, vec3f(0.2126, 0.7152, 0.0722));\n}\n\ … [truncated]
+         "foam.wgsl": "// Shore foam: a band along the water's edge that laps in and out, with a\n// grain of bubbles, where water.wgsl finds a shore behind the water (with\n// SCENE_DEPTH).\n\n#ifdef SCENE_DEPTH\n// Foam on a top texel, by how far its centre is from the block sid … [truncated]
+         "ice.wgsl": "// Ice: a wide sheen from the sun and, with ICE_GLINTS, a few texels that\n// glint now and then. It's lit and graded like the rest of the pack, with its\n// own tint and face light. It's paler where it's brightest, by day and night.\n\n// The sheen, added be … [truncated]
+         "light.wgsl": "// Light and colour for terrain and models, which ice and water build on. We\n// re-weight and tint the game's light, add shadows, then grade the colour.\n\n// ---- Shadows\n\n#ifdef SHADOWS\n// How much of the sun or moon reaches the fragment past what's i … [truncated]
+         "pack.json": '{ "apiVersion": 5, "name": "High Preset", "author": "Bloxd" }\n',
+ ... (14 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/237.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/237.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3)

#### 1. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/237.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/237.js#L2)

```diff
- export const ids = [237, 238];
+ export const ids = [237];
```

#### 2. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/237.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/237.js#L4-L7)

```diff
-   36732: (xx, px, gx) => {
-     gx.r(px), gx.d(px, {
-       reportJsMainStall: () => Fx,
-       resetJsMainStallReport: () => fx
+   36863: (PP, JP, RP) => {
+     RP.d(JP, {
+       parseShaderPack: () => AP
```

#### 3. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L52` → after: `L10-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L10-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/237.js#L10-L26) · [Before (L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/237.js#L52)

```diff
-       (0, Zx.reportClientError)("wasm_load", xx.message, xx.code)
+       var JP, RP;
+       const AP = PP.get("shaderPackUrl"),
+         fP = null !== (JP = PP.get("shaderPackMode")) && void 0 !== JP ? JP : "strict";
+       if (null === AP) {
+         if (PP.has("shaderPackMode")) throw new Error("shaderPackMode= needs shaderPackUrl=");
+         return null
+       }
+       if ("lite" !== PP.get("renderer")) throw new Error("shaderPackUrl= needs renderer=lite: shader packs run on Lite only");
+       if (! function(PP) {
+           return "strict" === PP || "allow" === PP
+         }(fP)) throw new Error(`Unknown shaderPackMode "${fP}" - use strict or allow`);
+       const sP = (null !== (RP = PP.get("variants")) && void 0 !== RP ? RP : "").split(",").find((PP => PP.trim().startsWith("liteShaderPack")));
+       if (void 0 !== sP) throw new Error(`shaderPackUrl= runs its own pack: drop variants=${sP.trim()}`);
+       return {
+         url: AP,
+         mode: fP
+ ... (1 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/238.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/238.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf)

#### 1. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/238.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/238.js#L2)

```diff
- export const ids = [238];
+ export const ids = [238, 239];
```

#### 2. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L4` → after: `L4-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L4-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/238.js#L4-L41) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/238.js#L4)

```diff
-   36737: (xx, px, gx) => {
+   36875: (PP, JP, RP) => {
+     RP.r(JP), RP.d(JP, {
+       reportJsMainStall: () => GP,
+       resetJsMainStallReport: () => lP
+     });
+     var AP = RP(36878),
+       fP = RP(2216),
+       sP = RP(36886);
+     let SP = !1;
+ 
+     function GP(PP, JP, RP, GP) {
+       SP || (SP = !0, (0, fP.reportClientError)("wasm_load", (0, sP.e)(PP, JP, RP, GP, (0, sP.g)()), "JS-mainStall", !0, AP.CAPPED_COUNTS_VISIT_CAP))
+     }
+ 
+     function lP() {
+       SP = !1
+ ... (22 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L12` → after: `L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/238.js#L49) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/238.js#L12)

```diff
-     var Zx = gx(2215);
+     var AP = RP(2216);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/239.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/239.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f)

#### 1. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/239.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/239.js#L2)

```diff
- export const ids = [238, 239];
+ export const ids = [239];
```

#### 2. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/239.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/239.js#L4)

```diff
-   36737: (xx, px, gx) => {
+   36878: (PP, JP, RP) => {
```

#### 3. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L12` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/239.js#L12) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/239.js#L12)

```diff
-     var Zx = gx(2215);
+     var AP = RP(2216);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/240.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/240.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1)

#### 1. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/240.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/240.js#L2)

```diff
- export const ids = [240];
+ export const ids = [239, 240];
```

#### 2. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/240.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/240.js#L4)

```diff
-   36796: (xx, px, gx) => {
+   36878: (PP, JP, RP) => {
```

#### 3. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L6-L8` → after: `L6-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/240.js#L6-L10) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/240.js#L6-L8)

```diff
-       ALL_DEV_TOOLS: () => bx,
-       coreDevTools: () => zx,
-       devTools: () => fx
+       CAPPED_COUNTS_VISIT_CAP: () => sP,
+       reportCappedWasmFailure: () => lP,
+       reportUncappedWasmFailure: () => GP,
+       reportWasmCrash: () => fP,
+       reportWasmFailure: () => SP
```

#### 4. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L10-L14` → after: `L12-L1218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L12-L1218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/240.js#L12-L1218) · [Before (L10-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/240.js#L10-L14)

```diff
-     var Zx = gx(1046),
-       Px = gx(1547),
-       Ux = gx(36803);
-     const bx = new Set(["sceneDownload", "ambientLight", "weaponRaycasts", "chunkBorders"]);
-     async function Fx() {
+     var AP = RP(2216);
+ 
+     function fP(PP) {
+       (0, AP.reportClientError)("wasm_load", PP.message, PP.code)
+     }
+     const sP = AP.MAX_ERRORS_PER_VISIT - 4;
+ 
+     function SP(PP, JP, RP, fP) {
+       (0, AP.reportClientError)(PP, JP, RP, !1, AP.MAX_ERRORS_PER_VISIT, {
+         context: fP
+       })
+     }
+ 
+     function GP(PP, JP, RP, fP) {
+       (0, AP.reportClientError)(PP, JP, RP, !1, 1 / 0, {
+         context: fP
+ ... (1191 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L16-L22` → after: `L1220-L1246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R1220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L1220-L1246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/240.js#L1220-L1246) · [Before (L16-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/240.js#L16-L22)

```diff
-         noaDevTools: xx
-       } = await gx.e(303).then((() => gx(45126)));
-       return xx
-     }
-     const fx = new class {
-         constructor() {
-           this.loadHost = Fx, this.tools = bx
+         instance: RP,
+         module: AP
+       } = await async function(PP, JP) {
+         if ("function" === typeof Response && PP instanceof Response) {
+           if (!PP.ok) throw new Error(`failed to fetch Wasm: ${PP.status} ${PP.statusText} fetching '${PP.url}'`);
+           if ("function" === typeof WebAssembly.instantiateStreaming) try {
+             return await WebAssembly.instantiateStreaming(PP, JP)
+           } catch (RP) {
+             if (! function(PP) {
+                 switch (PP) {
+                   case "basic":
+                   case "cors":
+                   case "default":
+                     return !0
+                 }
+                 return !1
+ ... (11 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L24-L58` → after: `L1248-L1335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R1248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L1248-L1335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/240.js#L1248-L1335) · [Before (L24-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/240.js#L24-L58)

```diff
-         setHost(xx) {
-           this.tools = null === xx ? bx : xx.tools, this.loadHost = null === xx ? Fx : async () => xx
-         }
-         supports(xx) {
-           return this.tools.has(xx)
-         }
-         async downloadScene(xx, px) {
-           const gx = await this.loadHost();
-           await gx.downloadScene(xx, px)
-         }
-         async setAmbientLightIntensity(xx) {
-           const px = await this.loadHost();
-           await px.setAmbientLightIntensity(xx)
-         }
-         async capturePhoto(xx, px, gx) {
-           return (await this.loadHost()).capturePhoto(xx, px, gx)
- ... (19 more removed lines; see GitHub link above)
+       }(await PP, JP);
+       return nJ(RP, AP)
+     }
+   },
+   39440: (PP, JP, RP) => {
+     RP.d(JP, {
+       e: () => SP,
+       h: () => GP,
+       l: () => lP
+     });
+     var AP = RP(39442),
+       fP = RP(3038),
+       sP = RP(39445);
+     const SP = {
+       name: fP.d,
+       url: () => new RP.U(RP(39459)),
+ ... (72 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L60-L62` → after: `L1337-L1349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R1337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L1337-L1349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/240.js#L1337-L1349) · [Before (L60-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/240.js#L60-L62)

```diff
-     Zx.E && fx.setHost(zx), (0, Px.J)((() => {
-       fx.setHost(zx)
-     }))
+       const fP = JP(),
+         sP = RP();
+       return {
+         kind: AP,
+         panic: sP > 0 ? null : fP,
+         refusedBytes: sP
+       }
+     }
+     const GP = 300;
+ 
+     function lP(PP) {
+       return PP.replace(/\s*\n\s*/g, " / ").slice(0, GP)
+     }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/241.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/241.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5)

#### 1. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/241.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/241.js#L2)

```diff
- export const ids = [240, 241];
+ export const ids = [241];
```

#### 2. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L4-L10` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/241.js#L4) · [Before (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/241.js#L4-L10)

```diff
-   36803: (xx, px, gx) => {
-     gx.d(px, {
-       c: () => Zx
-     });
-     const Zx = new Set(["chunkBorders"])
-   },
-   36796: (xx, px, gx) => {
+   36940: (PP, JP, RP) => {
```

#### 3. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L16-L18` → after: `L10-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L10-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/241.js#L10-L12) · [Before (L16-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/241.js#L16-L18)

```diff
-     var Zx = gx(1046),
-       Px = gx(1547),
-       Ux = gx(36803);
+     var AP = RP(1054),
+       fP = RP(1554),
+       sP = RP(36947);
```

#### 4. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L23` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/241.js#L17) · [Before (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/241.js#L23)

```diff
-       } = await gx.e(303).then((() => gx(45126)));
+       } = await RP.e(304).then((() => RP(45569)));
```

#### 5. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L31` → after: `L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/241.js#L25) · [Before (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/241.js#L31)

```diff
-           this.tools = null === xx ? bx : xx.tools, this.loadHost = null === xx ? Fx : async () => xx
+           this.tools = null === PP ? SP : PP.tools, this.loadHost = null === PP ? GP : async () => PP
```

#### 6. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L52` → after: `L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/241.js#L46) · [Before (L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/241.js#L52)

```diff
-         tools: Ux.c,
+         tools: sP.e,
```

#### 7. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L66` → after: `L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/241.js#L60) · [Before (L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/241.js#L66)

```diff
-     Zx.E && fx.setHost(zx), (0, Px.J)((() => {
+     AP.B && lP.setHost(wP), (0, fP.M)((() => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/242.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/242.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66ee)

#### 1. `bundles/bloxd.io/chunks/js/242.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66eeR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66ee) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/242.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/242.js#L2)

```diff
- export const ids = [242];
+ export const ids = [241, 242];
```

#### 2. `bundles/bloxd.io/chunks/js/242.js` (Changed code · before: `L4` → after: `L4-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66eeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66ee) · [After (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/242.js#L4-L10) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/242.js#L4)

```diff
-   39764: (xx, px, gx) => {
+   36947: (PP, JP, RP) => {
+     RP.d(JP, {
+       e: () => AP
+     });
+     const AP = new Set(["chunkBorders"])
+   },
+   36940: (PP, JP, RP) => {
```

#### 3. `bundles/bloxd.io/chunks/js/242.js` (Changed code · before: `L6-L8` → after: `L12-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66eeR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66ee) · [After (L12-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/242.js#L12-L14) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/242.js#L6-L8)

```diff
-       isMoreOptionsInFooter: () => ix,
-       isOnboardingShort: () => rx,
-       showOnboardingPopup: () => mx
+       ALL_DEV_TOOLS: () => SP,
+       coreDevTools: () => wP,
+       devTools: () => lP
```

#### 4. `bundles/bloxd.io/chunks/js/242.js` (Changed code · before: `L10-L37` → after: `L16-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66eeR16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66ee) · [After (L16-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/242.js#L16-L20) · [Before (L10-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/242.js#L10-L37)

```diff
-     var Zx = gx(74),
-       Px = gx(1352),
-       Ux = gx.n(Px),
-       bx = gx(1429),
-       Fx = gx(1513),
-       fx = gx(1648),
-       zx = gx(2663),
-       kx = gx(1770),
-       sx = gx(1243),
-       ax = gx(5814),
-       wx = gx(1887),
-       Nx = gx(488),
-       lx = gx(1883),
-       Ix = gx(2935),
-       cx = gx(1376),
-       vx = gx(37055),
- ... (12 more removed lines; see GitHub link above)
+     var AP = RP(1054),
+       fP = RP(1554),
+       sP = RP(36947);
+     const SP = new Set(["sceneDownload", "ambientLight", "weaponRaycasts", "chunkBorders"]);
+     async function GP() {
```

#### 5. `bundles/bloxd.io/chunks/js/242.js` (Changed code · before: `L39-L47` → after: `L22-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66eeR22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66ee) · [After (L22-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/242.js#L22-L54) · [Before (L39-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/242.js#L39-L47)

```diff
-         t: Zx
-       } = (0, bx.D)();
-       return (0, nx.jsxs)("button", {
-         type: "button",
-         className: "OnboardingMoreOptions",
-         "aria-expanded": px,
-         "aria-controls": px ? ox : void 0,
-         onClick: () => {
-           px || (0, ax.j)("more"), gx()
+         noaDevTools: PP
+       } = await RP.e(304).then((() => RP(45569)));
+       return PP
+     }
+     const lP = new class {
+         constructor() {
+           this.loadHost = GP, this.tools = SP
+         }
+         setHost(PP) {
+           this.tools = null === PP ? SP : PP.tools, this.loadHost = null === PP ? GP : async () => PP
+         }
+         supports(PP) {
+           return this.tools.has(PP)
+         }
+         async downloadScene(PP, JP) {
+           const RP = await this.loadHost();
+ ... (17 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/242.js` (Changed code · before: `L49-L68` → after: `L56-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66eeR56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66ee) · [After (L56-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/242.js#L56-L63) · [Before (L49-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/242.js#L49-L68)

```diff
-         children: [Zx("homePage:onboardingMoreOptions"), (0, nx.jsx)(hx.b, {
-           name: px ? "caret-up" : "caret-down"
-         })]
-       })
-     }
-     const Tx = Object.entries(wx.d).filter((xx => {
-       let [, px] = xx;
-       return "default" === px.cosmeticPack
-     }));
- 
-     function Cx(xx) {
-       return lx.c.default.colourGroups[xx].colours.map(((xx, px) => {
-         let {
-           rbg: gx,
-           order: Zx
-         } = xx;
- ... (4 more removed lines; see GitHub link above)
+         setAmbientLightIntensity: async () => {
+           throw new Error("This client can't set the ambient light")
+         },
+         capturePhoto: async () => {
+           throw new Error("No game is drawing yet")
+         },
+         snapshotNextFrame: async () => {
+           throw new Error("No game is drawing yet")
```
