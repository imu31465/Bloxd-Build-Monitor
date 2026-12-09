# Changed — Bundle Modifications Report (Part 054 / 133)

- **Updated at**: `2026-12-10T00:50 JST`
- **Part**: `54 / 133` (**346** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 053](part-053.md) · [Part 055 →](part-055.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/173.js` (i61msn.7a9e44af → 8wx45.6e265ffb · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/173.js` (27 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd)

#### 11. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L6009-L6243` → after: `L52-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L52-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/173.js#L52-L89) · [Before (L6009-L6243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/173.js#L6009-L6243)

```diff
-     var yS = function PP(JP) {
-       var RP, AP, fP;
- 
-       function sP(PP) {
-         var JP = this;
-         if (!(JP instanceof sP)) return new sP(PP);
-         if (JP.constructor = sP, PP instanceof sP) return JP.s = PP.s, JP.e = PP.e, void(JP.d = (PP = PP.d) ? PP.slice() : PP);
-         if ("number" === typeof PP) {
-           if (0 * PP !== 0) throw Error(Bs + PP);
-           if (PP > 0) JP.s = 1;
-           else {
-             if (!(PP < 0)) return JP.s = 0, JP.e = 0, void(JP.d = [0]);
-             PP = -PP, JP.s = -1
-           }
-           return PP === ~~PP && PP < 1e7 ? (JP.e = 0, void(JP.d = [PP])) : lS(JP, PP.toString())
-         }
- ... (219 more removed lines; see GitHub link above)
+     const Tt = 20,
+       Ot = {
+         top: [{
+           width: 970,
+           height: 250
+         }, {
+           width: 728,
+           height: 90
+         }, {
+           width: 320,
+           height: 50
+         }],
+         right: [{
+           width: 300,
+           height: 600
+         }, {
+ ... (22 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L6246-L6487` → after: `L92-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L92-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/173.js#L92-L100) · [Before (L6246-L6487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/173.js#L6246-L6487)

```diff
-         exports: {}
-       };
-     LS || (LS = 1, function(PP, JP) {
-       var RP = "__lodash_hash_undefined__",
-         AP = 9007199254740991,
-         sP = "[object Arguments]",
-         SP = "[object Array]",
-         GP = "[object Boolean]",
-         lP = "[object Date]",
-         wP = "[object Error]",
-         IP = "[object Function]",
-         gP = "[object Map]",
-         jP = "[object Number]",
-         vP = "[object Object]",
-         yP = "[object Promise]",
-         zP = "[object RegExp]",
- ... (226 more removed lines; see GitHub link above)
+         leaderboard: {
+           1: ["right", "left"],
+           5: ["top", "left"]
+         },
+         square: {
+           1: []
+         },
+         skyscraper: {
+           2: []
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L6491-L6493` → after: `L103-L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L103-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/173.js#L103-L105) · [Before (L6491-L6493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/173.js#L6491-L6493)

```diff
- 
-       function OJ(PP, JP) {
-         return PP && mJ(PP, JP, wR)
+     class ft extends Lt.c {
+       constructor() {
+         super(), this.name = "msn", this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L6495-L6498` → after: `L107-L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L107-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/173.js#L107-L108) · [Before (L6495-L6498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/173.js#L6495-L6498)

```diff
- 
-       function rJ(PP, JP) {
-         for (var RP = 0, AP = (JP = QJ(JP, PP) ? [JP] : kJ(JP)).length; null != PP && RP < AP;) PP = PP[tJ(JP[RP++])];
-         return RP && RP == AP ? PP : void 0
+       static async setup() {
+         return await kt(), new ft
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L6500-L6502` → after: `L110-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L110-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/173.js#L110-L111) · [Before (L6500-L6502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/173.js#L6500-L6502)

```diff
- 
-       function XJ(PP, JP) {
-         return null != PP && JP in Object(PP)
+       playVideoAd(tt, pt) {
+         this.playVideoOrRewarded("video", tt, tt)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L6504-L6587` → after: `L113-L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L113-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/173.js#L113-L114) · [Before (L6504-L6587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/173.js#L6504-L6587)

```diff
- 
-       function oJ(PP, JP, RP, AP, fP) {
-         return PP === JP || (null == PP || null == JP || !fR(PP) && !sR(JP) ? PP !== PP && JP !== JP : function(PP, JP, RP, AP, fP, IP) {
-           var yP = PR(PP),
-             HP = PR(JP),
-             DP = SP,
-             TP = SP;
-           yP || (DP = (DP = KJ(PP)) == sP ? vP : DP), HP || (TP = (TP = KJ(JP)) == sP ? vP : TP);
-           var hP = DP == vP && !dP(PP),
-             aP = TP == vP && !dP(JP),
-             YP = DP == TP;
-           if (YP && !hP) return IP || (IP = new YJ), yP || lR(PP) ? qJ(PP, JP, RP, AP, fP, IP) : function(PP, JP, RP, AP, fP, sP, SP) {
-             switch (RP) {
-               case nP:
-                 if (PP.byteLength != JP.byteLength || PP.byteOffset != JP.byteOffset) return !1;
-                 PP = PP.buffer, JP = JP.buffer;
- ... (68 more removed lines; see GitHub link above)
+       playRewarded(tt, pt) {
+         this.playVideoOrRewarded("rewarded", tt, pt)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L6589-L6592` → after: `L116-L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L116-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/173.js#L116-L119) · [Before (L6589-L6592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/173.js#L6589-L6592)

```diff
- 
-       function NJ(PP) {
-         return !(!fR(PP) || (JP = PP, bP && bP in JP)) && (RR(PP) || dP(PP) ? PJ : iP).test(bJ(PP));
-         var JP
+       canShowBloxdAd(tt) {
+         for (const pt in rt)
+           if (tt.adId in rt[pt]) return !1;
+         return !0
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L6594-L6636` → after: `L121-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L121-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/173.js#L121-L136) · [Before (L6594-L6636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/173.js#L6594-L6636)

```diff
- 
-       function cJ(PP) {
-         return "function" == typeof PP ? PP : null == PP ? IR : "object" == typeof PP ? PR(PP) ? (JP = PP[0], RP = PP[1], QJ(JP) && CJ(RP) ? MJ(tJ(JP), RP) : function(PP) {
-           var AP = function(PP, JP, RP) {
-             var AP = null == PP ? void 0 : rJ(PP, JP);
-             return void 0 === AP ? RP : AP
-           }(PP, JP);
-           return void 0 === AP && AP === RP ? function(PP, JP) {
-             return null != PP && function(PP, JP, RP) {
-               JP = QJ(JP, PP) ? [JP] : kJ(JP);
-               for (var AP, fP = -1, sP = JP.length; ++fP < sP;) {
-                 var SP = tJ(JP[fP]);
-                 if (!(AP = null != PP && RP(PP, SP))) break;
-                 PP = PP[SP]
-               }
-               return AP || !!(sP = PP ? PP.length : 0) && AR(sP) && BJ(SP, sP) && (PR(PP) || uJ(PP))
- ... (27 more removed lines; see GitHub link above)
+       async renderBanner(tt) {
+         if (null !== this.currentlyShowingBannerPlacement) return void console.log(`AD ${(0,At.e)(tt)}: msn placement is already showing so not requesting`);
+         const pt = rt[tt.adType][tt.adId];
+         if ((0, bt.I)(pt)) return void console.warn(`AD ${(0,At.e)(tt)}: no msn placement is configured for this bloxd placement so not showing any ad`);
+         const ht = [];
+         for (const Lt of pt)
+           for (const tt of Ot[Lt])
+             if (tt.width <= window.innerWidth - 40 && tt.height <= window.innerHeight - 40) {
+               const pt = {
+                 placement: Lt,
+                 width: tt.width,
+                 height: tt.height
+               };
+               if (!ht.some((tt => it(pt, tt)))) {
+                 ht.push(pt);
+                 break
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L6638-L6697` → after: `L138-L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L138-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/173.js#L138-L147) · [Before (L6638-L6697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/173.js#L6638-L6697)

```diff
-               return !0
-             }(RP, 0, JP)
-           }
-         }(PP) : function(PP) {
-           return QJ(PP) ? (JP = tJ(PP), function(PP) {
-             return null == PP ? void 0 : PP[JP]
-           }) : function(PP) {
-             return function(JP) {
-               return rJ(JP, PP)
-             }
-           }(PP);
-           var JP
-         }(PP);
-         var JP, RP
-       }
- 
- ... (44 more removed lines; see GitHub link above)
+             } if (ht.length > 0) {
+           console.log(`AD ${(0,At.e)(tt)}: Attempting to show msn units: `, ht);
+           const pt = ht.map((tt => `${tt.placement}:${tt.width}x${tt.height}`));
+           this.currentlyShowingBannerPlacement = {
+             placementId: (0, At.e)(tt),
+             renderPromise: window.$msstart.showDisplayAdsAsync(pt).then((() => {
+               console.log(`AD ${(0,At.e)(tt)}: Successfully request msn banner ad`)
+             })).catch((pt => {
+               console.log(`AD ${(0,At.e)(tt)}: Error while requesting msn banner ad`, pt)
+             }))
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L6699-L6708` → after: `L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/173.js#L149) · [Before (L6699-L6708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/173.js#L6699-L6708)

```diff
-         }
-         return sP.delete(PP), sP.delete(JP), gP
-       }
- 
-       function eJ(PP, JP) {
-         var RP = PP.__data__;
-         return function(PP) {
-           var JP = typeof PP;
-           return "string" == JP || "number" == JP || "symbol" == JP || "boolean" == JP ? "__proto__" !== PP : null === PP
-         }(JP) ? RP["string" == typeof JP ? "string" : "hash"] : RP.map
+         } else console.warn(`AD ${(0,At.e)(tt)}: couldn't find an msn unit that fit screen size`)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L6710-L6732` → after: `L151-L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L151-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/173.js#L151-L152) · [Before (L6710-L6732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/173.js#L6710-L6732)

```diff
- 
-       function dJ(PP, JP) {
-         var RP = function(PP, JP) {
-           return null == PP ? void 0 : PP[JP]
-         }(PP, JP);
-         return NJ(RP) ? RP : void 0
-       }
-       var KJ = function(PP) {
-         return uP.call(PP)
-       };
- 
-       function BJ(PP, JP) {
-         return !!(JP = null == JP ? AP : JP) && ("number" == typeof PP || WP.test(PP)) && PP > -1 && PP % 1 == 0 && PP < JP
-       }
- 
-       function QJ(PP, JP) {
- ... (7 more removed lines; see GitHub link above)
+       async clearBanner(tt) {
+         null !== this.currentlyShowingBannerPlacement && (0, At.e)(tt) === this.currentlyShowingBannerPlacement.placementId && (console.log(`AD ${(0,At.e)(tt)}: Attempting to clear msn banner ads for banner`, tt), await this.clearAllBannerAds())
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L6734-L6784` → after: `L154-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L154-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/173.js#L154-L161) · [Before (L6734-L6784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/173.js#L6734-L6784)

```diff
- 
-       function MJ(PP, JP) {
-         return function(RP) {
-           return null != RP && RP[PP] === JP && (void 0 !== JP || PP in Object(RP))
-         }
-       }(lJ && KJ(new lJ(new ArrayBuffer(1))) != nP || wJ && KJ(new wJ) != gP || IJ && KJ(IJ.resolve()) != yP || gJ && KJ(new gJ) != pP || jJ && KJ(new jJ) != HP) && (KJ = function(PP) {
-         var JP = uP.call(PP),
-           RP = JP == vP ? PP.constructor : void 0,
-           AP = RP ? bJ(RP) : void 0;
-         if (AP) switch (AP) {
-           case yJ:
-             return nP;
-           case zJ:
-             return gP;
-           case pJ:
-             return yP;
- ... (35 more removed lines; see GitHub link above)
+       async clearAllBannerAds() {
+         try {
+           if (this.isCurrentlyClearingAllBanners) return;
+           this.isCurrentlyClearingAllBanners = !0, null !== this.currentlyShowingBannerPlacement && await this.currentlyShowingBannerPlacement.renderPromise, await window.$msstart.hideDisplayAdsAsync(), console.log("AD: Successfully cleared all msn banner ads")
+         } catch (tt) {
+           console.log("AD: Error while clearing all msn banner ads", tt)
+         } finally {
+           this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L6788-L6797` → after: `L164-L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L164-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/173.js#L164-L166) · [Before (L6788-L6797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/173.js#L6788-L6797)

```diff
- 
-       function VJ(PP, JP) {
-         if ("function" != typeof PP || JP && "function" != typeof JP) throw new TypeError("Expected a function");
-         var RP = function() {
-           var AP = arguments,
-             fP = JP ? JP.apply(this, AP) : AP[0],
-             sP = RP.cache;
-           if (sP.has(fP)) return sP.get(fP);
-           var SP = PP.apply(this, AP);
-           return RP.cache = sP.set(fP, SP), SP
+       playVideoOrRewarded(tt, pt, ht) {
+         const Lt = pt => {
+           console.error(`AD: Error while playing MSN ${tt} ad: `, pt), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), ht()
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L6799-L6833` → after: `L168-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L168-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/173.js#L168-L182) · [Before (L6799-L6833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/173.js#L6799-L6833)

```diff
-         return RP.cache = new(VJ.Cache || hJ), RP
-       }
- 
-       function EJ(PP, JP) {
-         return PP === JP || PP !== PP && JP !== JP
-       }
- 
-       function uJ(PP) {
-         return function(PP) {
-           return sR(PP) && JR(PP)
-         }(PP) && EP.call(PP, "callee") && (!sJ.call(PP, "callee") || uP.call(PP) == sP)
-       }
-       VJ.Cache = hJ;
-       var PR = Array.isArray;
- 
-       function JR(PP) {
- ... (19 more removed lines; see GitHub link above)
+         if (window.$msstart) {
+           console.log(`AD: Attempting to play MSN ${tt} ad`), document.getElementById("GenericVideoWrapper").style.display = "flex";
+           const ht = async () => {
+             try {
+               const ht = await window.$msstart.loadAdsAsync("rewarded" === tt),
+                 Lt = await window.$msstart.showAdsAsync(ht.instanceId);
+               this.clearAllBannerAds(), await Lt.showAdsCompletedAsync, console.log(`AD: Successfully finished MSN ${tt} ad`), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), pt()
+             } catch (ht) {
+               Lt(ht)
+             }
+           };
+           window.adStartSoPause(null, {
+             preventMovement: !0
+           }), ht()
+         } else Lt(`AD: Can't play MSN ${tt} ad because sdk is not loaded`)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L6836-L6837` → after: `L186-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L186-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/173.js#L186-L196) · [Before (L6836-L6837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/173.js#L6836-L6837)

```diff
-       function SR(PP) {
-         return "symbol" == typeof PP || sR(PP) && uP.call(PP) == LP
+     function Kt(tt) {
+       let pt, ht;
+       switch (tt.placement) {
+         case "top":
+           pt = (window.innerWidth - tt.width) / 2, ht = Tt;
+           break;
+         case "right":
+           pt = window.innerWidth - tt.width - Tt, ht = window.innerHeight / 2 - tt.height / 2 - 10;
+           break;
+         case "left":
+           pt = Tt, ht = window.innerHeight / 2 - tt.height / 2 - 10
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L6839-L6846` → after: `L198-L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L198-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/173.js#L198-L202) · [Before (L6839-L6846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/173.js#L6839-L6846)

```diff
-       var GR, lR = kP ? (GR = kP, function(PP) {
-         return GR(PP)
-       }) : function(PP) {
-         return sR(PP) && AR(PP.length) && !!mP[uP.call(PP)]
-       };
- 
-       function wR(PP) {
-         return JR(PP) ? iJ(PP) : FJ(PP)
+       return {
+         x1: pt,
+         y1: ht,
+         x2: pt + tt.width,
+         y2: ht + tt.height
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L6849-L6867` → after: `L206-L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L206-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/173.js#L206-L210) · [Before (L6849-L6867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/173.js#L6849-L6867)

```diff
-       function IR(PP) {
-         return PP
-       }
-       PP.exports = function(PP, JP, RP) {
-         var AP, fP = PR(PP) || lR(PP);
-         if (JP = cJ(JP), null == RP)
-           if (fP || fR(PP)) {
-             var sP = PP.constructor;
-             RP = fP ? PR(PP) ? new sP : [] : RR(sP) && fR(AP = AJ(PP)) ? fJ(AP) : {}
-           } else RP = {};
-         return (fP ? qP : OJ)(PP, (function(PP, AP, fP) {
-           return JP(RP, PP, AP, fP)
-         })), RP
-       }
-     }(ZS, ZS.exports));
-     "function" === typeof SuppressedError && SuppressedError;
- ... (3 more removed lines; see GitHub link above)
+     function it(tt, pt) {
+       const ht = Kt(tt),
+         Lt = Kt(pt);
+       return !(ht.x2 <= Lt.x1 || Lt.x2 <= ht.x1 || ht.y2 <= Lt.y1 || Lt.y2 <= ht.y1)
+     }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/174.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/174.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390)

#### 1. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/174.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/174.js#L4)

```diff
-   8815: (PP, JP, RP) => {
+   9093: (tt, pt, ht) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/174.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/174.js#L6-L7)

```diff
-       BloxdMsnAccountSdk: () => gP,
-       MsnSdkAdaptor: () => zP
+       GameDistributionSdkAdaptor: () => At
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L9-L102` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/174.js#L8-L9) · [Before (L9-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/174.js#L9-L102)

```diff
-     var AP = RP(1635),
-       fP = RP(1409),
-       sP = RP(5670),
-       SP = RP(766),
-       GP = RP(2137);
-     const lP = "https://assets.msn.com/staticsb/statics/latest/msstart-games-sdk/msstart-v1.0.0-rc.23.min.js";
-     let wP = null;
- 
-     function IP() {
-       return wP ??= async function() {
-         await (0, fP.b)(lP, {}, !1);
-         for (let PP = 0; PP < 50 && !window.$msstart; PP++) await (0, SP.P)(100)
-       }(), wP
-     }
-     class gP {
-       constructor() {}
- ... (78 more removed lines; see GitHub link above)
+     var Lt = ht(1608),
+       Rt = ht(1398);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L104-L105` → after: `L11-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/174.js#L11-L12) · [Before (L104-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/174.js#L104-L105)

```diff
-       constructor() {
-         super(), this.name = "msn", this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
+       constructor(tt) {
+         super(), this.setOnEndCb = tt, this.name = "gamedistribution"
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L108` → after: `L15-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L15-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/174.js#L15-L53) · [Before (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/174.js#L108)

```diff
-         return await IP(), new zP
+         let tt;
+         let pt;
+         return window.GD_OPTIONS = {
+           gameId: "b35b336d21654aa5a378480d13ed7225",
+           onEvent: ht => {
+             const Lt = () => {
+               pt && (window.adCompleteSoResume(), pt = !1), tt && (tt(), tt = null)
+             };
+             switch (ht.name) {
+               case "SDK_GAME_START":
+                 console.log("Gamedis SDK_GAME_START"), pt = !1, tt ? (tt(), tt = null, window.adCompleteSoResume()) : console.error("onEndCb is not defined during SDK_GAME_START for gamedis sdk. Probably means error happened before.");
+                 break;
+               case "SDK_GAME_PAUSE":
+                 console.log("Gamedis SDK_GAME_PAUSE"), window.adStartSoPause(null, {
+                   preventMovement: !0
+                 }), pt = !0;
+ ... (23 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L111` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/174.js#L56) · [Before (L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/174.js#L111)

```diff
-         this.playVideoOrRewarded("video", PP, PP)
+         this.setOnEndCb(tt), console.log("Requesting gamedis preroll"), window.gdsdk.showAd()
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L113-L114` → after: `L58-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L58-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/174.js#L58-L59) · [Before (L113-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/174.js#L113-L114)

```diff
-       playRewarded(PP, JP) {
-         this.playVideoOrRewarded("rewarded", PP, JP)
+       willRequestBanner() {
+         return void 0 !== window.gdsdk.AdType.Display
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L116-L119` → after: `L61-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L61-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/174.js#L61-L64) · [Before (L116-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/174.js#L116-L119)

```diff
-       canShowBloxdAd(PP) {
-         for (const JP in yP)
-           if (PP.adId in yP[JP]) return !1;
-         return !0
+       renderBanner(tt) {
+         console.log("Getting new gamedis banners"), this.willRequestBanner() ? (console.log("requesting gamedis banner into", document.getElementById(tt.divId)), console.log("Params to window.gdsdk.showAd", window.gdsdk.AdType.Display, tt.divId), window.gdsdk.showAd(window.gdsdk. … [truncated]
+           containerId: tt.divId
+         }).then((() => console.info("showAd(window.gdsdk.AdType.Display) resolved."))).catch((tt => console.info(tt)))) : console.error("window.gdsdk.AdType.Display is undefined")
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/175.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/175.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff)

#### 1. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/175.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/175.js#L4)

```diff
-   8819: (PP, JP, RP) => {
+   9097: (tt, pt, ht) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/175.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/175.js#L6)

```diff
-       GameDistributionSdkAdaptor: () => sP
+       CoolMathGamesSdkAdaptor: () => At
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L8-L9` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/175.js#L8-L9) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/175.js#L8-L9)

```diff
-     var AP = RP(1635),
-       fP = RP(1409);
+     var Lt = ht(1608),
+       Rt = ht(1398);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L11-L12` → after: `L11-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L11-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/175.js#L11-L24) · [Before (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/175.js#L11-L12)

```diff
-       constructor(PP) {
-         super(), this.setOnEndCb = PP, this.name = "gamedistribution"
+       constructor() {
+         super(), this.name = "coolmathgames", this.adBreakStartCallback = () => {
+           console.error("adBreakStartCallback not set")
+         }, this.adBreakCompleteCallback = () => {
+           console.error("adBreakCompleteCallback not set")
+         }, document.addEventListener("adBreakStart", this.doAdBreakStart.bind(this)), document.addEventListener("adBreakComplete", this.doAdBreakComplete.bind(this))
+       }
+       doAdBreakStart() {
+         this.adBreakStartCallback();
+         const tt = document.getElementsByClassName("ads-popup");
+         for (const pt of tt) pt instanceof HTMLElement && (pt.style.position = "fixed")
+       }
+       doAdBreakComplete() {
+         this.adBreakCompleteCallback()
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L15-L53` → after: `L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/175.js#L27) · [Before (L15-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/175.js#L15-L53)

```diff
-         let PP;
-         let JP;
-         return window.GD_OPTIONS = {
-           gameId: "b35b336d21654aa5a378480d13ed7225",
-           onEvent: RP => {
-             const AP = () => {
-               JP && (window.adCompleteSoResume(), JP = !1), PP && (PP(), PP = null)
-             };
-             switch (RP.name) {
-               case "SDK_GAME_START":
-                 console.log("Gamedis SDK_GAME_START"), JP = !1, PP ? (PP(), PP = null, window.adCompleteSoResume()) : console.error("onEndCb is not defined during SDK_GAME_START for gamedis sdk. Probably means error happened before.");
-                 break;
-               case "SDK_GAME_PAUSE":
-                 console.log("Gamedis SDK_GAME_PAUSE"), window.adStartSoPause(null, {
-                   preventMovement: !0
-                 }), JP = !0;
- ... (23 more removed lines; see GitHub link above)
+         return await (0, Rt.b)("https://ajax.googleapis.com/ajax/libs/jquery/3.6.3/jquery.min.js"), await (0, Rt.b)("https://www.coolmathgames.com/sites/default/files/cmg-ads.js"), new At
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L56` → after: `L30-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L30-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/175.js#L30-L36) · [Before (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/175.js#L56)

```diff
-         this.setOnEndCb(PP), console.log("Requesting gamedis preroll"), window.gdsdk.showAd()
+         this.adBreakStartCallback = () => {
+           console.log("CoolMathGames adBreak Started"), window.adStartSoPause(null, {
+             preventMovement: !0
+           })
+         }, this.adBreakCompleteCallback = () => {
+           console.log("CoolMathGames adBreak Complete"), window.adCompleteSoResume(), tt()
+         }, window.hasOwnProperty("cmgAdBreak") && window.cmgAdBreak()
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L58-L59` → after: `L38-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L38-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/175.js#L38-L43) · [Before (L58-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/175.js#L58-L59)

```diff
-       willRequestBanner() {
-         return void 0 !== window.gdsdk.AdType.Display
+       onGameplayStart() {
+         try {
+           window.parent.cmgGameEvent("start")
+         } catch {
+           console.log("Couldn't access cmgGameEvent on parent")
+         }
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L61-L64` → after: `L45-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L45-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/175.js#L45-L51) · [Before (L61-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/175.js#L61-L64)

```diff
-       renderBanner(PP) {
-         console.log("Getting new gamedis banners"), this.willRequestBanner() ? (console.log("requesting gamedis banner into", document.getElementById(PP.divId)), console.log("Params to window.gdsdk.showAd", window.gdsdk.AdType.Display, PP.divId), window.gdsdk.showAd(window.gdsdk. … [truncated]
-           containerId: PP.divId
-         }).then((() => console.info("showAd(window.gdsdk.AdType.Display) resolved."))).catch((PP => console.info(PP)))) : console.error("window.gdsdk.AdType.Display is undefined")
+       onGameplayStop() {}
+       onGameEntered() {
+         try {
+           window.parent.cmgGameEvent("start")
+         } catch {
+           console.log("Couldn't access cmgGameEvent on parent")
+         }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/176.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/176.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/176.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/176.js#L4)

```diff
-   8824: (PP, JP, RP) => {
+   9099: (tt, pt, ht) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/176.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/176.js#L6)

```diff
-       CoolMathGamesSdkAdaptor: () => sP
+       AdMobSdkAdaptor: () => Dt
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L8-L9` → after: `L8-L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L8-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/176.js#L8-L104) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/176.js#L8-L9)

```diff
-     var AP = RP(1635),
-       fP = RP(1409);
+     var Lt = ht(1608),
+       Rt = ht(22),
+       At = ht(6639),
+       bt = ht(2102),
+       Ut = ht(2132),
+       Gt = ht(856),
+       et = ht(1801),
+       kt = ht(1815),
+       mt = ht(1809);
+ 
+     function Tt(tt, pt, ht) {
+       try {
+         (0, kt.reportClientAnalyticsEvent)({
+           type: "milestone",
+           milestone: tt,
+           durationMs: (0, mt.e)(pt, Gt.U),
+ ... (81 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L11-L24` → after: `L106-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L106-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/176.js#L106-L115) · [Before (L11-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/176.js#L11-L24)

```diff
-       constructor() {
-         super(), this.name = "coolmathgames", this.adBreakStartCallback = () => {
-           console.error("adBreakStartCallback not set")
-         }, this.adBreakCompleteCallback = () => {
-           console.error("adBreakCompleteCallback not set")
-         }, document.addEventListener("adBreakStart", this.doAdBreakStart.bind(this)), document.addEventListener("adBreakComplete", this.doAdBreakComplete.bind(this))
-       }
-       doAdBreakStart() {
-         this.adBreakStartCallback();
-         const PP = document.getElementsByClassName("ads-popup");
-         for (const JP of PP) JP instanceof HTMLElement && (JP.style.position = "fixed")
-       }
-       doAdBreakComplete() {
-         this.adBreakCompleteCallback()
+       constructor(tt) {
+         super(), this.name = "admob", this.bannerAutoRefresh = "alwaysOn", this.adUnitIds = void 0, this.bannerPlacementByBloxdId = new Map, this.bannerFirstResponseSeen = new Set, this.fullScreenAdsInFlight = 0, this.adUnitIds = Bt[tt], bt.appBridge.on("ads.bannerStatus", (tt => … [truncated]
+           let {
+             placementId: pt,
+             shown: ht,
+             error: Lt
+           } = tt;
+           const Rt = !this.bannerFirstResponseSeen.has(pt);
+           this.bannerFirstResponseSeen.add(pt), Rt ? ((0, Yt.k)(ht), ht ? console.log(`AD ${pt}: AdMob banner loaded`) : console.warn(`AD ${pt}: AdMob banner failed to load: ${Lt}`)) : ht || console.warn(`AD ${pt}: AdMob banner refresh failed: ${Lt}`)
+         }))
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L27` → after: `L118-L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L118-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/176.js#L118-L147) · [Before (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/176.js#L27)

```diff
-         return await (0, fP.b)("https://ajax.googleapis.com/ajax/libs/jquery/3.6.3/jquery.min.js"), await (0, fP.b)("https://www.coolmathgames.com/sites/default/files/cmg-ads.js"), new sP
+         const tt = "mobileIos" === ot.siteUsed ? "mobileIos" : "mobileAndroid";
+         return console.log(`AD: AdMobSDK initialised for ${tt}`), new Dt(tt)
+       }
+       muteGameDuring(tt) {
+         return this.fullScreenAdsInFlight++, Rt.b.set({
+           soundOnFromAd: !1
+         }), tt.finally((() => {
+           this.fullScreenAdsInFlight--, 0 === this.fullScreenAdsInFlight && (Rt.b.set({
+             soundOnFromAd: !0
+           }), At.b.recoverAudio())
+         }))
+       }
+       playRewarded(tt, pt) {
+         const ht = this.adUnitIds.rewarded,
+           Lt = bt.appBridge.request("ads.showRewarded", {
+             placementId: ht
+ ... (14 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L30-L53` → after: `L150-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L150-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/176.js#L150-L195) · [Before (L30-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/176.js#L30-L53)

```diff
-         this.adBreakStartCallback = () => {
-           console.log("CoolMathGames adBreak Started"), window.adStartSoPause(null, {
-             preventMovement: !0
-           })
-         }, this.adBreakCompleteCallback = () => {
-           console.log("CoolMathGames adBreak Complete"), window.adCompleteSoResume(), PP()
-         }, window.hasOwnProperty("cmgAdBreak") && window.cmgAdBreak()
-       }
-       onGameplayStart() {
-         try {
-           window.parent.cmgGameEvent("start")
-         } catch {
-           console.log("Couldn't access cmgGameEvent on parent")
-         }
-       }
-       onGameplayStop() {}
- ... (8 more removed lines; see GitHub link above)
+         const ht = this.adUnitIds.interstitial,
+           Lt = bt.appBridge.request("ads.showInterstitial", {
+             placementId: ht
+           });
+         it(pt, "ads.showInterstitial", Lt, this.muteGameDuring(Lt).then((() => {
+           tt()
+         }), (pt => {
+           console.warn(`AD ${ht}: AdMob interstitial failed:`, pt), tt()
+         })), (tt => {
+           let {
+             shown: pt
+           } = tt;
+           return pt ? "shown" : "not_shown"
+         }))
+       }
+       renderBanner(tt) {
+ ... (30 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/177.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/177.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703)

#### 1. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/177.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/177.js#L4)

```diff
-   8826: (PP, JP, RP) => {
+   9111: (tt, pt, ht) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/177.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/177.js#L6)

```diff
-       AdMobSdkAdaptor: () => hP
+       AdsenseForGamesSdkAdaptor: () => At
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L8-L104` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/177.js#L8-L9) · [Before (L8-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/177.js#L8-L104)

```diff
-     var AP = RP(1635),
-       fP = RP(16),
-       sP = RP(6326),
-       SP = RP(2084),
-       GP = RP(2129),
-       lP = RP(886),
-       wP = RP(1828),
-       IP = RP(1835),
-       gP = RP(1830);
- 
-     function jP(PP, JP, RP) {
-       try {
-         (0, IP.reportClientAnalyticsEvent)({
-           type: "milestone",
-           milestone: PP,
-           durationMs: (0, gP.d)(JP, lP.W),
- ... (81 more removed lines; see GitHub link above)
+     var Lt = ht(1608),
+       Rt = ht(1398);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L106-L115` → after: `L11-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/177.js#L11-L12) · [Before (L106-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/177.js#L106-L115)

```diff
-       constructor(PP) {
-         super(), this.name = "admob", this.bannerAutoRefresh = "alwaysOn", this.adUnitIds = void 0, this.bannerPlacementByBloxdId = new Map, this.bannerFirstResponseSeen = new Set, this.fullScreenAdsInFlight = 0, this.adUnitIds = TP[PP], SP.appBridge.on("ads.bannerStatus", (PP => … [truncated]
-           let {
-             placementId: JP,
-             shown: RP,
-             error: AP
-           } = PP;
-           const fP = !this.bannerFirstResponseSeen.has(JP);
-           this.bannerFirstResponseSeen.add(JP), fP ? ((0, DP.k)(RP), RP ? console.log(`AD ${JP}: AdMob banner loaded`) : console.warn(`AD ${JP}: AdMob banner failed to load: ${AP}`)) : RP || console.warn(`AD ${JP}: AdMob banner refresh failed: ${AP}`)
-         }))
+       constructor() {
+         super(), this.name = "adsense"
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L118-L147` → after: `L15-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L15-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/177.js#L15-L27) · [Before (L118-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/177.js#L118-L147)

```diff
-         const PP = "mobileIos" === HP.siteUsed ? "mobileIos" : "mobileAndroid";
-         return console.log(`AD: AdMobSDK initialised for ${PP}`), new hP(PP)
-       }
-       muteGameDuring(PP) {
-         return this.fullScreenAdsInFlight++, fP.e.set({
-           soundOnFromAd: !1
-         }), PP.finally((() => {
-           this.fullScreenAdsInFlight--, 0 === this.fullScreenAdsInFlight && (fP.e.set({
-             soundOnFromAd: !0
-           }), sP.b.recoverAudio())
-         }))
-       }
-       playRewarded(PP, JP) {
-         const RP = this.adUnitIds.rewarded,
-           AP = SP.appBridge.request("ads.showRewarded", {
-             placementId: RP
- ... (14 more removed lines; see GitHub link above)
+         return window.adsbygoogle = window.adsbygoogle || [], window.adBreak = window.adConfig = function(tt) {
+           window.adsbygoogle.push(tt)
+         }, window.adConfig({
+           preloadAdBreaks: "on",
+           sound: "on",
+           onReady: () => {
+             console.log("adsense for games ready")
+           }
+         }), await (0, Rt.b)("https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js", {
+           "data-ad-client": "ca-pub-5991928098122027",
+           "data-ad-frequency-hint": "120s",
+           type: "text/javascript"
+         }), console.log("Loaded adsense for games"), new At
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L150-L183` → after: `L30-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L30-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/177.js#L30-L48) · [Before (L150-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/177.js#L150-L183)

```diff
-         const RP = this.adUnitIds.interstitial,
-           AP = SP.appBridge.request("ads.showInterstitial", {
-             placementId: RP
-           });
-         xP(JP, "ads.showInterstitial", AP, this.muteGameDuring(AP).then((() => {
-           PP()
-         }), (JP => {
-           console.warn(`AD ${RP}: AdMob interstitial failed:`, JP), PP()
-         })), (PP => {
-           let {
-             shown: JP
-           } = PP;
-           return JP ? "shown" : "not_shown"
-         }))
-       }
-       renderBanner(PP) {
- ... (18 more removed lines; see GitHub link above)
+         console.log("playPreroll requested");
+         let ht = !1;
+         const Lt = setTimeout((() => {
+           console.log("Calling onEnd from timeout - window.adBreak did not respond after 3 seconds"), ht = !0, tt()
+         }), 3e3);
+         window.adBreak({
+           type: "video_start" === pt ? "start" : "next",
+           name: pt,
+           beforeAd: () => {
+             console.log("beforeAd called"), clearTimeout(Lt), window.adStartSoPause(null, {
+               preventMovement: !0
+             })
+           },
+           afterAd: () => {
+             console.log("afterAd called"), window.adCompleteSoResume()
+           },
+ ... (3 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/178.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/178.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/178.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/178.js#L4)

```diff
-   8838: (PP, JP, RP) => {
+   9117: (tt, pt, ht) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/178.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/178.js#L6)

```diff
-       AdsenseForGamesSdkAdaptor: () => sP
+       AditudeSdkAdaptor: () => bt
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L8-L9` → after: `L8-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L8-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/178.js#L8-L13) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/178.js#L8-L9)

```diff
-     var AP = RP(1635),
-       fP = RP(1409);
+     var Lt = ht(1608),
+       Rt = ht(1398);
+     const At = {
+       video: "pb-slot-interstitial-video",
+       rewarded: "pb-slot-rewarded-video"
+     };
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L12` → after: `L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/178.js#L16) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/178.js#L12)

```diff
-         super(), this.name = "adsense"
+         super(), this.name = "aditude"
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L15-L27` → after: `L19-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L19-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/178.js#L19-L21) · [Before (L15-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/178.js#L15-L27)

```diff
-         return window.adsbygoogle = window.adsbygoogle || [], window.adBreak = window.adConfig = function(PP) {
-           window.adsbygoogle.push(PP)
-         }, window.adConfig({
-           preloadAdBreaks: "on",
-           sound: "on",
-           onReady: () => {
-             console.log("adsense for games ready")
-           }
-         }), await (0, fP.b)("https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js", {
-           "data-ad-client": "ca-pub-5991928098122027",
-           "data-ad-frequency-hint": "120s",
-           type: "text/javascript"
-         }), console.log("Loaded adsense for games"), new sP
+         return window.tude = window.tude || {
+           cmd: []
+         }, await (0, Rt.b)("https://edge.aditude.io/site/bloxd-Jf9xJheMSn/bloxd-longform/bloxd.io/prod/load.js"), new bt
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L30` → after: `L24-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L24-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/178.js#L24-L42) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/178.js#L30)

```diff
-         console.log("playPreroll requested");
+         this.playVideoOrRewarded("video", tt, tt)
+       }
+       playRewarded(tt, pt) {
+         this.playVideoOrRewarded("rewarded", tt, pt)
+       }
+       renderBanner(tt) {
+         const pt = this.getBaseDivId(tt.adId, tt.width, tt.height);
+         window.tude.cmd.push((function() {
+           window.tude.refreshAdsViaDivMappings([{
+             divId: tt.divId,
+             baseDivId: pt
+           }])
+         }))
+       }
+       getBaseDivId(tt, pt, ht) {
+         return `pb-slot-bloxdio-${pt}-${ht}${tt>1?`-${tt}`:""}`
+ ... (3 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L32-L41` → after: `L44-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L44-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/178.js#L44-L45) · [Before (L32-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/178.js#L32-L41)

```diff
-         const AP = setTimeout((() => {
-           console.log("Calling onEnd from timeout - window.adBreak did not respond after 3 seconds"), RP = !0, PP()
-         }), 3e3);
-         window.adBreak({
-           type: "video_start" === JP ? "start" : "next",
-           name: JP,
-           beforeAd: () => {
-             console.log("beforeAd called"), clearTimeout(AP), window.adStartSoPause(null, {
-               preventMovement: !0
-             })
+         const bt = () => {
+             document.getElementById("GenericVideoWrapper").style.display = "none", Rt = !0
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L43-L47` → after: `L47-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L47-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/178.js#L47-L76) · [Before (L43-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/178.js#L43-L47)

```diff
-           afterAd: () => {
-             console.log("afterAd called"), window.adCompleteSoResume()
-           },
-           adBreakDone: JP => {
-             console.log("adBreakDone called", JP), clearTimeout(AP), RP || (console.log("Haven't called onEnd yet, calling it from adBreakDone."), PP())
+           Ut = (tt, pt) => {
+             console.error(`AD: Error while playing Aditude video ad: ${tt}:`, pt), bt(), ht()
+           };
+         if (console.log(`AD: Requesting Aditude ${tt} ad`), void 0 === (null === (Lt = window.tude) || void 0 === Lt ? void 0 : Lt.requestInstreamPlayer)) return console.log(`AD: Aditude ad lib not loaded, no ${tt} ad playing`), void Ut("Aditude ad lib not loaded", null);
+         document.getElementById("GenericVideoWrapper").style.display = "flex", document.getElementById("GenericVideoInner").classList.add("AditudeVideo"), window.tude.cmd.push((function() {
+           console.log("AD: Inside Aditude window.tude.cmd.push");
+           try {
+             window.tude.requestInstreamPlayer({
+               code: At[tt],
+               divId: "GenericVideoInner",
+               mode: "adOnly"
+             }).then((ht => {
+               console.log("AD: Inside Aditude window.tude.requestInstreamPlayer.then"), ht.on("playerClose", ((ht, Lt) => {
+                 console.log("AD: Inside Aditude player.on playerClose"), console.log(`AD: Successfully finished Aditude ${tt} ad`), bt(), pt()
+               })).on("adPrefetchError", ((tt, pt) => {
+                 console.log("AD: Inside Aditude player.on adPrefetchError"), Ut("Prefetch error", pt)
+ ... (14 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L49` → after: `L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/178.js#L78) · [Before (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/178.js#L49)

```diff
-         })
+         }))
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/179.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/179.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L4-L80` → after: `L5-L3008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L5-L3008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/179.js#L5-L3008) · [Before (L4-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/179.js#L4-L80)

```diff
-   8845: (PP, JP, RP) => {
-     RP.r(JP), RP.d(JP, {
-       AditudeSdkAdaptor: () => SP
-     });
-     var AP = RP(1635),
-       fP = RP(1409);
-     const sP = {
-       video: "pb-slot-interstitial-video",
-       rewarded: "pb-slot-rewarded-video"
-     };
-     class SP extends AP.c {
-       constructor() {
-         super(), this.name = "aditude"
-       }
-       static async setup() {
-         return window.tude = window.tude || {
- ... (61 more removed lines; see GitHub link above)
+   9139: (tt, pt, ht) => {
+     var Lt = ht(9141);
+     pt.c = {
+       prefix: Lt.prefix,
+       iconName: Lt.iconName,
+       icon: [Lt.width, Lt.height, Lt.aliases, Lt.unicode, Lt.svgPathData]
+     }, pt.g = pt.c, Lt.prefix, Lt.iconName, Lt.width, Lt.height, Lt.aliases, Lt.unicode, Lt.svgPathData, Lt.aliases
+   },
+   9145: (tt, pt) => {
+     var ht = "alarm-clock",
+       Lt = [9200],
+       Rt = "f34e",
+       At = "M504.4 132.5c-4.5 10.5-18.4 9.8-24.9 .4-27.8-40-66.1-72.2-111-92.6-10.4-4.7-13.7-18.3-4.1-24.6 15-9.9 33-15.7 52.3-15.7 52.6 0 95.2 42.6 95.2 95.2 0 13.2-2.7 25.8-7.6 37.3zm-471.9 .4c-6.5 9.4-20.5 10.1-24.9-.4-4.9-11.5-7.6-24.1-7.6-37.3 0-52.6 42.6-95.2 95.2-95.2 19.3 … [truncated]
+     pt.e = {
+       prefix: "fas",
+       iconName: ht,
+ ... (2988 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/180.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/180.js` (54 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca)

#### 1. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L5-L2514` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/180.js#L4-L8) · [Before (L5-L2514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/180.js#L5-L2514)

```diff
-   8880: (PP, JP, RP) => {
-     var AP = RP(8883);
-     JP.e = {
-       prefix: AP.prefix,
-       iconName: AP.iconName,
-       icon: [AP.width, AP.height, AP.aliases, AP.unicode, AP.svgPathData]
-     }, JP.h = JP.e, AP.prefix, AP.iconName, AP.width, AP.height, AP.aliases, AP.unicode, AP.svgPathData, AP.aliases
-   },
-   8890: (PP, JP) => {
-     var RP = "alarm-clock",
-       AP = [9200],
-       fP = "f34e",
-       sP = "M504.4 132.5c-4.5 10.5-18.4 9.8-24.9 .4-27.8-40-66.1-72.2-111-92.6-10.4-4.7-13.7-18.3-4.1-24.6 15-9.9 33-15.7 52.3-15.7 52.6 0 95.2 42.6 95.2 95.2 0 13.2-2.7 25.8-7.6 37.3zm-471.9 .4c-6.5 9.4-20.5 10.1-24.9-.4-4.9-11.5-7.6-24.1-7.6-37.3 0-52.6 42.6-95.2 95.2-95.2 19.3 … [truncated]
-     JP.d = {
-       prefix: "fas",
-       iconName: RP,
- ... (2494 more removed lines; see GitHub link above)
+   10762: (tt, pt) => {
+     var ht = "youtube",
+       Lt = [61802],
+       Rt = "f167",
+       At = "M549.7 124.1C543.5 100.4 524.9 81.8 501.4 75.5 458.9 64 288.1 64 288.1 64S117.3 64 74.7 75.5C51.2 81.8 32.7 100.4 26.4 124.1 15 167 15 256.4 15 256.4s0 89.4 11.4 132.3c6.3 23.6 24.8 41.5 48.3 47.8 42.6 11.5 213.4 11.5 213.4 11.5s170.8 0 213.4-11.5c23.5-6.3 42-24.2 48. … [truncated]
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L2516-L2527` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/180.js#L10) · [Before (L2516-L2527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/180.js#L2516-L2527)

```diff
-       prefix: AP.prefix,
-       iconName: AP.iconName,
-       icon: [AP.width, AP.height, AP.aliases, AP.unicode, AP.svgPathData]
-     }, JP.h = JP.d, AP.prefix, AP.iconName, AP.width, AP.height, AP.aliases, AP.unicode, AP.svgPathData, AP.aliases
-   },
-   10147: (PP, JP) => {
-     var RP = "teddy-bear",
-       AP = [],
-       fP = "e3cf",
-       sP = "M400.5 228.5c15.2-21.7 45.1-27.1 66.8-11.9s27.1 45.1 11.9 66.8c-24.5 35.1-57.2 64.2-95.2 84.6l0 48 32 0c0-26.5 21.5-48 48-48s48 21.5 48 48l0 32c0 35.3-28.7 64-64 64L64 512c-35.3 0-64-28.7-64-64l0-32c0-26.5 21.5-48 48-48 24.9 0 45.3 18.9 47.8 43.1l.2 4.9 32 0 0-48c-38. … [truncated]
-     JP.b = {
-       prefix: "fas",
+       prefix: "fab",
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L2529-L2530` → after: `L12-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L12-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/180.js#L12-L13) · [Before (L2529-L2530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/180.js#L2529-L2530)

```diff
-       icon: [512, 512, AP, fP, sP]
-     }, JP.d = JP.b
+       icon: [576, 512, Lt, Rt, At]
+     }, pt.f = pt.d
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L2532-L2536` → after: `L15-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L15-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/180.js#L15-L19) · [Before (L2532-L2536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/180.js#L2532-L2536)

```diff
-   10153: (PP, JP) => {
-     var RP = "terminal",
-       AP = [],
-       fP = "f120",
-       sP = "M9.4 118.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l160 160c12.5 12.5 12.5 32.8 0 45.3l-160 160c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L146.7 256 9.4 118.6zM224 384l256 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-256 0c-17.7 0-32-14.3-32-32s14.3-32 32-32z";
+   39833: (tt, pt) => {
+     var ht = "anchor",
+       Lt = [9875],
+       Rt = "f13d",
+       At = "M288 64a32 32 0 1 0 0 64 32 32 0 1 0 0-64zM192 96c0-53 43-96 96-96s96 43 96 96c0 41.8-26.7 77.4-64 90.5l0 257.9c62.9-14.3 110.2-69.7 111.9-136.5l-16.1 14.1c-10 8.7-25.1 7.7-33.9-2.3s-7.7-25.1 2.3-33.9l64-56c9-7.9 22.6-7.9 31.6 0l64 56c10 8.7 11 23.9 2.3 33.9s-23.9 11- … [truncated]
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L2563-L2571` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/180.js#L24) · [Before (L2563-L2571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/180.js#L2563-L2571)

```diff
-     }, JP.d = JP.b
-   },
-   10170: (PP, JP, RP) => {
-     var AP = RP(10176);
-     JP.e = {
-       prefix: AP.prefix,
-       iconName: AP.iconName,
-       icon: [AP.width, AP.height, AP.aliases, AP.unicode, AP.svgPathData]
-     }, JP.f = JP.e, AP.prefix, AP.iconName, AP.width, AP.height, AP.aliases, AP.unicode, AP.svgPathData, AP.aliases
+     }, pt.h = pt.e
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L2573` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/180.js#L26) · [Before (L2573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/180.js#L2573)

```diff
-   10176: (PP, JP) => {
+   9298: (tt, pt) => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L2577-L2580` → after: `L30-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L30-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/180.js#L30-L33) · [Before (L2577-L2580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/180.js#L2577-L2580)

```diff
-     var RP = "trash-can",
-       AP = [61460, "trash-alt"],
-       fP = "f2ed",
-       sP = "M136.7 5.9C141.1-7.2 153.3-16 167.1-16l113.9 0c13.8 0 26 8.8 30.4 21.9L320 32 416 32c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 96C14.3 96 0 81.7 0 64S14.3 32 32 32l96 0 8.7-26.1zM32 144l384 0 0 304c0 35.3-28.7 64-64 64L96 512c-35.3 0-64-28.7-64-64l0-304zm88 64c-13.3 0-24 … [truncated]
+     var ht = "bolt",
+       Lt = [9889, "zap"],
+       Rt = "f0e7",
+       At = "M338.8-9.9c11.9 8.6 16.3 24.2 10.9 37.8L271.3 224 416 224c13.5 0 25.5 8.4 30.1 21.1s.7 26.9-9.6 35.5l-288 240c-11.3 9.4-27.4 9.9-39.3 1.3s-16.3-24.2-10.9-37.8L176.7 288 32 288c-13.5 0-25.5-8.4-30.1-21.1s-.7-26.9 9.6-35.5l288-240c11.3-9.4 27.4-9.9 39.3-1.3z";
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L2585` → after: `L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/180.js#L38) · [Before (L2585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/180.js#L2585)

```diff
-     }, JP.faTrashCan = JP.definition, JP.prefix = "fas", JP.iconName = RP, JP.width = 448, JP.height = 512, JP.ligatures = AP, JP.unicode = fP, JP.svgPathData = sP, JP.aliases = AP
+     }, pt.faBolt = pt.definition, pt.prefix = "fas", pt.iconName = ht, pt.width = 448, pt.height = 512, pt.ligatures = Lt, pt.unicode = Rt, pt.svgPathData = At, pt.aliases = Lt
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L2587-L2592` → after: `L40-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L40-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/180.js#L40-L45) · [Before (L2587-L2592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/180.js#L2587-L2592)

```diff
-   10179: (PP, JP) => {
-     var RP = "tree-christmas",
-       AP = [127876],
-       fP = "f7db",
-       sP = "M403.8 170.2l1.8 2.6c3.7 6.2 4.2 13.9 1 20.6-3.6 7.6-11.3 12.5-19.7 12.5l-27.8 0 91.2 106.6c6.1 7.1 7.5 17.1 3.6 25.6-3.9 8.5-12.5 14-21.8 14l-53 0 103.2 120.4 2.1 2.8c4.3 6.8 5 15.4 1.5 22.8-3.9 8.5-12.5 14-21.8 14L48 512c-9.4 0-17.9-5.5-21.8-14-3.9-8.5-2.5-18.5 3.6- … [truncated]
-     JP.e = {
+   9393: (tt, pt) => {
+     var ht = "circle",
+       Lt = [128308, 128309, 128992, 128993, 128994, 128995, 128996, 9679, 9898, 9899, 11044, 61708, 61915],
+       Rt = "f111",
+       At = "M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0z";
+     pt.d = {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L2596` → after: `L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/180.js#L49) · [Before (L2596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/180.js#L2596)

```diff
-     }, JP.f = JP.e
+     }, pt.g = pt.d
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L2598-L2606` → after: `L51-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L51-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/180.js#L51-L56) · [Before (L2598-L2606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/180.js#L2598-L2606)

```diff
-   9364: (PP, JP) => {
-     Object.defineProperty(JP, "__esModule", {
-       value: !0
-     });
-     var RP = "triangle-exclamation",
-       AP = [9888, "exclamation-triangle", "warning"],
-       fP = "f071",
-       sP = "M256 0c14.7 0 28.2 8.1 35.2 21l216 400c6.7 12.4 6.4 27.4-.8 39.5S486.1 480 472 480L40 480c-14.1 0-27.2-7.4-34.4-19.5s-7.5-27.1-.8-39.5l216-400c7-12.9 20.5-21 35.2-21zm0 352a32 32 0 1 0 0 64 32 32 0 1 0 0-64zm0-192c-18.2 0-32.7 15.5-31.4 33.7l7.4 104c.9 12.5 11.4 22.3  … [truncated]
-     JP.definition = {
+   39840: (tt, pt) => {
+     var ht = "cloud",
+       Lt = [9729],
+       Rt = "f0c2",
+       At = "M0 336c0 79.5 64.5 144 144 144l304 0c70.7 0 128-57.3 128-128 0-51.6-30.5-96.1-74.5-116.3 6.7-13.1 10.5-28 10.5-43.7 0-53-43-96-96-96-17.7 0-34.2 4.8-48.4 13.1-24.1-45.8-72.2-77.1-127.6-77.1-79.5 0-144 64.5-144 144 0 8 .7 15.9 1.9 23.5-56.9 19.2-97.9 73.1-97.9 136.5z";
+     pt.d = {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L2609-L2610` → after: `L59-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L59-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/180.js#L59-L60) · [Before (L2609-L2610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/180.js#L2609-L2610)

```diff
-       icon: [512, 512, AP, fP, sP]
-     }, JP.faTriangleExclamation = JP.definition, JP.prefix = "fas", JP.iconName = RP, JP.width = 512, JP.height = 512, JP.ligatures = AP, JP.unicode = fP, JP.svgPathData = sP, JP.aliases = AP
+       icon: [576, 512, Lt, Rt, At]
+     }, pt.h = pt.d
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L2612-L2617` → after: `L62-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L62-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/180.js#L62-L67) · [Before (L2612-L2617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/180.js#L2612-L2617)

```diff
-   10187: (PP, JP) => {
-     var RP = "trophy",
-       AP = [127942],
-       fP = "f091",
-       sP = "M144.3 0l224 0c26.5 0 48.1 21.8 47.1 48.2-.2 5.3-.4 10.6-.7 15.8l49.6 0c26.1 0 49.1 21.6 47.1 49.8-7.5 103.7-60.5 160.7-118 190.5-15.8 8.2-31.9 14.3-47.2 18.8-20.2 28.6-41.2 43.7-57.9 51.8l0 73.1 64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32s14 … [truncated]
-     JP.d = {
+   39849: (tt, pt) => {
+     var ht = "club",
+       Lt = [9827],
+       Rt = "f327",
+       At = "M380 160.1c2.6-10.2 4-21 4-32.1 0-70.7-57.3-128-128-128S128 57.3 128 128c0 11.1 1.4 21.8 4 32.1-1.3 0-2.7-.1-4-.1-70.7 0-128 57.3-128 128S57.3 416 128 416c38.2 0 72.5-16.8 96-43.3l0 75.3-32 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l128 0c17.7 0 32-14.3 32-32s-14.3-32-32-3 … [truncated]
+     pt.b = {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L2621` → after: `L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/180.js#L71) · [Before (L2621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/180.js#L2621)

```diff
-     }, JP.e = JP.d
+     }, pt.f = pt.b
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L2623-L2627` → after: `L73-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L73-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/180.js#L73-L77) · [Before (L2623-L2627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/180.js#L2623-L2627)

```diff
-   10194: (PP, JP) => {
-     var RP = "truck",
-       AP = [128666, 9951],
-       fP = "f0d1",
-       sP = "M0 96C0 60.7 28.7 32 64 32l288 0c35.3 0 64 28.7 64 64l0 32 50.7 0c17 0 33.3 6.7 45.3 18.7L557.3 192c12 12 18.7 28.3 18.7 45.3L576 384c0 35.3-28.7 64-64 64l-3.3 0c-10.4 36.9-44.4 64-84.7 64s-74.2-27.1-84.7-64l-102.6 0c-10.4 36.9-44.4 64-84.7 64s-74.2-27.1-84.7-64L64 44 … [truncated]
+   39856: (tt, pt) => {
+     var ht = "diamond",
+       Lt = [9830],
+       Rt = "f219",
+       At = "M17 215L215 17C225.9 6.1 240.6 0 256 0s30.1 6.1 41 17L495 215c10.9 10.9 17 25.6 17 41s-6.1 30.1-17 41L297 495c-10.9 10.9-25.6 17-41 17s-30.1-6.1-41-17L17 297C6.1 286.1 0 271.4 0 256s6.1-30.1 17-41z";
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L2631-L2643` → after: `L81-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L81-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/180.js#L81-L82) · [Before (L2631-L2643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/180.js#L2631-L2643)

```diff
-       icon: [576, 512, AP, fP, sP]
-     }, JP.g = JP.c
-   },
-   10197: (PP, JP) => {
-     var RP = "up-from-bracket",
-       AP = [],
-       fP = "e590",
-       sP = "M241 7c-9.4-9.4-24.6-9.4-33.9 0L63 151c-6.9 6.9-8.9 17.2-5.2 26.2S70.3 192 80 192l80 0 0 112c0 26.5 21.5 48 48 48l32 0c26.5 0 48-21.5 48-48l0-112 80 0c9.7 0 18.5-5.8 22.2-14.8s1.7-19.3-5.2-26.2L241 7zM64 352c0-17.7-14.3-32-32-32S0 334.3 0 352l0 64c0 53 43 96 96 96l256 … [truncated]
-     JP.d = {
-       prefix: "fas",
-       iconName: RP,
-       icon: [448, 512, AP, fP, sP]
-     }, JP.g = JP.d
+       icon: [512, 512, Lt, Rt, At]
+     }, pt.d = pt.c
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L2645-L2649` → after: `L84-L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L84-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/180.js#L84-L88) · [Before (L2645-L2649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/180.js#L2645-L2649)

```diff
-   10206: (PP, JP) => {
-     var RP = "upload",
-       AP = [],
-       fP = "f093",
-       sP = "M256 109.3L256 320c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-210.7-41.4 41.4c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3l96-96c12.5-12.5 32.8-12.5 45.3 0l96 96c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L256 109.3zM224 400c44.2 0 80-35.8 80-80l80 0c35.3 0 64 28.7 64 64 … [truncated]
+   9748: (tt, pt) => {
+     var ht = "flag",
+       Lt = [127988, 61725],
+       Rt = "f024",
+       At = "M64 32C64 14.3 49.7 0 32 0S0 14.3 0 32L0 480c0 17.7 14.3 32 32 32s32-14.3 32-32l0-121.6 62.7-18.8c41.9-12.6 87.1-8.7 126.2 10.9 42.7 21.4 92.5 24 137.2 7.2l37.1-13.9c12.5-4.7 20.8-16.6 20.8-30l0-247.7c0-23-24.2-38-44.8-27.7l-11.8 5.9c-44.9 22.5-97.8 22.5-142.8 0-36.4- … [truncated]
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L2654` → after: `L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/180.js#L93) · [Before (L2654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/180.js#L2654)

```diff
-     }, JP.e = JP.b
+     }, pt.c = pt.b
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L2656-L2661` → after: `L95-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L95-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/180.js#L95-L100) · [Before (L2656-L2661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/180.js#L2656-L2661)

```diff
-   10214: (PP, JP) => {
-     var RP = "user",
-       AP = [128100, 62144, 62470, "user-alt", "user-large"],
-       fP = "f007",
-       sP = "M224 248a120 120 0 1 0 0-240 120 120 0 1 0 0 240zm-29.7 56C95.8 304 16 383.8 16 482.3 16 498.7 29.3 512 45.7 512l356.6 0c16.4 0 29.7-13.3 29.7-29.7 0-98.5-79.8-178.3-178.3-178.3l-59.4 0z";
-     JP.b = {
+   9876: (tt, pt) => {
+     var ht = "heart",
+       Lt = [128153, 128154, 128155, 128156, 128420, 129293, 129294, 129505, 9829, 10084, 61578],
+       Rt = "f004",
+       At = "M241 87.1l15 20.7 15-20.7C296 52.5 336.2 32 378.9 32 452.4 32 512 91.6 512 165.1l0 2.6c0 112.2-139.9 242.5-212.9 298.2-12.4 9.4-27.6 14.1-43.1 14.1s-30.8-4.6-43.1-14.1C139.9 410.2 0 279.9 0 167.7l0-2.6C0 91.6 59.6 32 133.1 32 175.8 32 216 52.5 241 87.1z";
+     pt.d = {
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L2664-L2665` → after: `L103-L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L103-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/180.js#L103-L104) · [Before (L2664-L2665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/180.js#L2664-L2665)

```diff
-       icon: [448, 512, AP, fP, sP]
-     }, JP.e = JP.b
+       icon: [512, 512, Lt, Rt, At]
+     }, pt.e = pt.d
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L2667-L2671` → after: `L106-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L106-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/180.js#L106-L110) · [Before (L2667-L2671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/180.js#L2667-L2671)

```diff
-   10217: (PP, JP) => {
-     var RP = "user-astronaut",
-       AP = [],
-       fP = "f4fb",
-       sP = "M224 336c74.6 0 138.4-46.4 164-112l4 0c13.3 0 24-10.7 24-24l0-80c0-13.3-10.7-24-24-24l-4 0C362.4 30.4 298.6-16 224-16S85.6 30.4 60 96l-4 0c-13.3 0-24 10.7-24 24l0 80c0 13.3 10.7 24 24 24l4 0c25.6 65.6 89.4 112 164 112zM208 80l32 0c53 0 96 43 96 96s-43 96-96 96l-32 0c- … [truncated]
+   39862: (tt, pt) => {
+     var ht = "hexagon",
+       Lt = [11043],
+       Rt = "f312",
+       At = "M33.5 220.3c-12.7 22.2-12.7 49.4 0 71.5l96.2 168.1c12.8 22.4 36.7 36.2 62.5 36.2l191.6 0c25.8 0 49.7-13.8 62.5-36.2l96.2-168.1c12.7-22.2 12.7-49.4 0-71.5L446.3 52.2C433.5 29.8 409.6 16 383.8 16L192.2 16c-25.8 0-49.7 13.8-62.5 36.2L33.5 220.3z";
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L2675-L2676` → after: `L114-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L114-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/180.js#L114-L115) · [Before (L2675-L2676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/180.js#L2675-L2676)

```diff
-       icon: [448, 512, AP, fP, sP]
-     }, JP.i = JP.e
+       icon: [576, 512, Lt, Rt, At]
+     }, pt.f = pt.e
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L2678-L2683` → after: `L117-L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L117-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/180.js#L117-L122) · [Before (L2678-L2683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/180.js#L2678-L2683)

```diff
-   10221: (PP, JP) => {
-     var RP = "user-check",
-       AP = [],
-       fP = "f4fc",
-       sP = "M286 304c98.5 0 178.3 79.8 178.3 178.3 0 16.4-13.3 29.7-29.7 29.7L78 512c-16.4 0-29.7-13.3-29.7-29.7 0-98.5 79.8-178.3 178.3-178.3l59.4 0zM585.7 105.9c7.8-10.7 22.8-13.1 33.5-5.3s13.1 22.8 5.3 33.5L522.1 274.9c-4.2 5.7-10.7 9.4-17.7 9.8s-14-2.2-18.9-7.3l-46.4-48c-9.2- … [truncated]
-     JP.b = {
+   10083: (tt, pt) => {
+     var ht = "moon",
+       Lt = [127769, 9214],
+       Rt = "f186",
+       At = "M256 0C114.6 0 0 114.6 0 256S114.6 512 256 512c68.8 0 131.3-27.2 177.3-71.4 7.3-7 9.4-17.9 5.3-27.1s-13.7-14.9-23.8-14.1c-4.9 .4-9.8 .6-14.8 .6-101.6 0-184-82.4-184-184 0-72.1 41.5-134.6 102.1-164.8 9.1-4.5 14.3-14.3 13.1-24.4S322.6 8.5 312.7 6.3C294.4 2.2 275.4 0 256 … [truncated]
+     pt.d = {
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L2686-L2687` → after: `L125-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L125-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/180.js#L125-L126) · [Before (L2686-L2687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/180.js#L2686-L2687)

```diff
-       icon: [640, 512, AP, fP, sP]
-     }, JP.f = JP.b
+       icon: [512, 512, Lt, Rt, At]
+     }, pt.h = pt.d
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L2689-L2690` → after: `L128-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L128-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/180.js#L128-L129) · [Before (L2689-L2690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/180.js#L2689-L2690)

```diff
-   10227: (PP, JP) => {
-     var RP = "user-clock",
+   10171: (tt, pt) => {
+     var ht = "person-military-pointing",
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L2692-L2693` → after: `L131-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L131-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/180.js#L131-L132) · [Before (L2692-L2693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/180.js#L2692-L2693)

```diff
-       fP = "f4fd",
-       sP = "M224 8a120 120 0 1 1 0 240 120 120 0 1 1 0-240zM194.3 304l59.4 0c3.9 0 7.9 .1 11.8 .4-16.2 28.2-25.5 60.8-25.5 95.6 0 41.8 13.4 80.5 36 112L45.7 512C29.3 512 16 498.7 16 482.3 16 383.8 95.8 304 194.3 304zM288 400a144 144 0 1 1 288 0 144 144 0 1 1 -288 0zm144-80c-8.8 0 … [truncated]
+       Rt = "e54a",
+       At = "M214.9 14.1C202 15.2 192 26 192 39 192 52.8 203.2 64 217 64l151 0c8.8 0 16-7.2 16-16l0-30.6C384 8 376 .7 366.7 1.4L214.9 14.1zM208 112c0 44.2 35.8 80 80 80s80-35.8 80-80c0-5.5-.6-10.8-1.6-16L209.6 96c-1 5.2-1.6 10.5-1.6 16zM40 224c-22.1 0-40 17.9-40 40s17.9 40 40 40l1 … [truncated]
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L2697` → after: `L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/180.js#L136) · [Before (L2697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/180.js#L2697)

```diff
-       icon: [576, 512, AP, fP, sP]
+       icon: [512, 512, Lt, Rt, At]
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L2700-L2722` → after: `L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/180.js#L139) · [Before (L2700-L2722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/180.js#L2700-L2722)

```diff
-   10234: (PP, JP, RP) => {
-     var AP = RP(10243);
-     JP.d = {
-       prefix: AP.prefix,
-       iconName: AP.iconName,
-       icon: [AP.width, AP.height, AP.aliases, AP.unicode, AP.svgPathData]
-     }, JP.e = JP.d, AP.prefix, AP.iconName, AP.width, AP.height, AP.aliases, AP.unicode, AP.svgPathData, AP.aliases
-   },
-   10243: (PP, JP) => {
-     Object.defineProperty(JP, "__esModule", {
-       value: !0
-     });
-     var RP = "user-group",
-       AP = [128101, "user-friends"],
-       fP = "f500",
-       sP = "M64 128a112 112 0 1 1 224 0 112 112 0 1 1 -224 0zM0 464c0-97.2 78.8-176 176-176s176 78.8 176 176l0 6c0 23.2-18.8 42-42 42L42 512c-23.2 0-42-18.8-42-42l0-6zM432 64a96 96 0 1 1 0 192 96 96 0 1 1 0-192zm0 240c79.5 0 144 64.5 144 144l0 22.4c0 23-18.6 41.6-41.6 41.6l-144.8 … [truncated]
- ... (7 more removed lines; see GitHub link above)
+   9141: (tt, pt) => {
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L2726-L2729` → after: `L143-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L143-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/180.js#L143-L145) · [Before (L2726-L2729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/180.js#L2726-L2729)

```diff
-     var RP = "user-group-crown",
-       AP = ["users-crown"],
-       fP = "f6a5",
-       sP = "M240 128c0 35.3-28.7 64-64 64s-64-28.7-64-64l128 0zM64 25.9L64 128c0 61.9 50.1 112 112 112s112-50.1 112-112l0-102.1c0-11.9-12.5-19.6-23.2-14.3L234.3 26.8c-6.2 3.1-13.6 1.9-18.5-3L187.3-4.7c-6.2-6.2-16.4-6.2-22.6 0L136.2 23.8c-4.9 4.9-12.3 6.1-18.5 3L87.2 11.6C76.5 6.3 … [truncated]
+     var ht = "plus",
+       Lt = [10133, 61543, "add"],
+       Rt = "M256 64c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 160-160 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l160 0 0 160c0 17.7 14.3 32 32 32s32-14.3 32-32l0-160 160 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-160 0 0-160z";
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L2733-L2734` → after: `L149-L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L149-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/180.js#L149-L150) · [Before (L2733-L2734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/180.js#L2733-L2734)

```diff
-       icon: [576, 512, AP, fP, sP]
-     }, JP.faUserGroupCrown = JP.definition, JP.prefix = "fas", JP.iconName = RP, JP.width = 576, JP.height = 512, JP.ligatures = AP, JP.unicode = fP, JP.svgPathData = sP, JP.aliases = AP
+       icon: [448, 512, Lt, "2b", Rt]
+     }, pt.faPlus = pt.definition, pt.prefix = "fas", pt.iconName = ht, pt.width = 448, pt.height = 512, pt.ligatures = Lt, pt.unicode = "2b", pt.svgPathData = Rt, pt.aliases = Lt
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L2736-L2741` → after: `L152-L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L152-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/180.js#L152-L157) · [Before (L2736-L2741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/180.js#L2736-L2741)

```diff
-   10254: (PP, JP) => {
-     var RP = "user-magnifying-glass",
-       AP = [],
-       fP = "e5c5",
-       sP = "M224 248c20.9 0 40.5-5.3 57.7-14.7 10.7-12.2 23.2-22.9 37.1-31.6 15.8-20.3 25.2-45.9 25.2-73.6 0-66.3-53.7-120-120-120S104 61.7 104 128 157.7 248 224 248zm-29.7 56C95.8 304 16 383.8 16 482.3 16 498.7 29.3 512 45.7 512l356.6 0c.6 0 1.1 0 1.7 0-90.9-2.1-164-76.5-164-168 … [truncated]
-     JP.c = {
+   10367: (tt, pt) => {
+     var ht = "snowflake",
+       Lt = [10052, 10054],
+       Rt = "f2dc",
+       At = "M288.2 0c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 62.1-15-15c-9.4-9.4-24.6-9.4-33.9 0s-9.4 24.6 0 33.9l49 49 0 70.6-61.2-35.3-17.9-66.9c-3.4-12.8-16.6-20.4-29.4-17S95.3 98 98.7 110.8l5.5 20.5-53.7-31C35.2 91.5 15.6 96.7 6.8 112s-3.6 34.9 11.7 43.7l53.7 31-20.5 5.5c-12.8  … [truncated]
+     pt.e = {
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L2744-L2745` → after: `L160-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L160-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/180.js#L160-L161) · [Before (L2744-L2745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/180.js#L2744-L2745)

```diff
-       icon: [576, 512, AP, fP, sP]
-     }, JP.d = JP.c
+       icon: [512, 512, Lt, Rt, At]
+     }, pt.i = pt.e
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L2747-L2752` → after: `L163-L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L163-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/180.js#L163-L168) · [Before (L2747-L2752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/180.js#L2747-L2752)

```diff
-   10257: (PP, JP) => {
-     var RP = "user-minus",
-       AP = [],
-       fP = "f503",
-       sP = "M285.7 304c98.5 0 178.3 79.8 178.3 178.3 0 16.4-13.3 29.7-29.7 29.7L77.7 512C61.3 512 48 498.7 48 482.3 48 383.8 127.8 304 226.3 304l59.4 0zM256 248a120 120 0 1 1 0-240 120 120 0 1 1 0 240zm344-96c13.3 0 24 10.7 24 24s-10.7 24-24 24l-144 0c-13.3 0-24-10.7-24-24s10.7-2 … [truncated]
-     JP.b = {
+   39865: (tt, pt) => {
+     var ht = "spade",
+       Lt = [9824],
+       Rt = "f2f4",
+       At = "M220.6 14.9C230.1 5.3 243 0 256.5 0s26.4 5.3 35.9 14.9L475 197.5c50 50 50 131 0 181s-131 50-181 0l-5.5-5.5 0 75 32 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-128 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l32 0 0-75-5.5 5.5c-50 50-131 50-181 0s-50-131 0-181L220.6 14.9z";
+     pt.d = {
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L2755-L2756` → after: `L171-L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L171-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/180.js#L171-L172) · [Before (L2755-L2756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/180.js#L2755-L2756)

```diff
-       icon: [640, 512, AP, fP, sP]
-     }, JP.e = JP.b
+       icon: [512, 512, Lt, Rt, At]
+     }, pt.f = pt.d
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L2758-L2759` → after: `L174-L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L174-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/180.js#L174-L175) · [Before (L2758-L2759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/180.js#L2758-L2759)

```diff
-   10262: (PP, JP) => {
-     var RP = "user-plus",
+   10377: (tt, pt) => {
+     var ht = "sparkle",
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L2761-L2763` → after: `L177-L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L177-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/180.js#L177-L179) · [Before (L2761-L2763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/180.js#L2761-L2763)

```diff
-       fP = "f234",
-       sP = "M285.7 304c98.5 0 178.3 79.8 178.3 178.3 0 16.4-13.3 29.7-29.7 29.7L77.7 512C61.3 512 48 498.7 48 482.3 48 383.8 127.8 304 226.3 304l59.4 0zM528 80c13.3 0 24 10.7 24 24l0 48 48 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-48 0 0 48c0 13.3-10.7 24-24 24s-24-10.7-24-24l0-48-4 … [truncated]
-     JP.d = {
+       Rt = "e5d6",
+       At = "M278.5 15.6C275 6.2 266 0 256 0s-19 6.2-22.5 15.6L174.2 174.2 15.6 233.5C6.2 237 0 246 0 256s6.2 19 15.6 22.5l158.6 59.4 59.4 158.6C237 505.8 246 512 256 512s19-6.2 22.5-15.6l59.4-158.6 158.6-59.4C505.8 275 512 266 512 256s-6.2-19-15.6-22.5L337.8 174.2 278.5 15.6z";
+     pt.c = {
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L2766-L2767` → after: `L182-L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L182-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/180.js#L182-L183) · [Before (L2766-L2767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/180.js#L2766-L2767)

```diff
-       icon: [640, 512, AP, fP, sP]
-     }, JP.h = JP.d
+       icon: [512, 512, Lt, Rt, At]
+     }, pt.e = pt.c
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L2769-L2773` → after: `L185-L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L185-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/180.js#L185-L189) · [Before (L2769-L2773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/180.js#L2769-L2773)

```diff
-   10264: (PP, JP) => {
-     var RP = "user-secret",
-       AP = [128373],
-       fP = "f21b",
-       sP = "M171-16c-36.4 0-57.8 58.3-68.3 112L72 96c-13.3 0-24 10.7-24 24s10.7 24 24 24l24 0 0 32c0 17 3.3 33.2 9.3 48l-9.3 0 0 0-20.5 0c-15.2 0-27.5 12.3-27.5 27.5 0 3 .5 5.9 1.4 8.7l28.9 86.6C40.2 379.6 16 428.1 16 482.3 16 498.7 29.3 512 45.7 512l356.6 0c16.4 0 29.7-13.3 29.7 … [truncated]
+   39870: (tt, pt) => {
+     var ht = "square",
+       Lt = [9632, 9723, 9724, 61590],
+       Rt = "f0c8",
+       At = "M64 32l320 0c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96C0 60.7 28.7 32 64 32z";
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L2778-L2789` → after: `L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/180.js#L194) · [Before (L2778-L2789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/180.js#L2778-L2789)

```diff
-     }, JP.e = JP.b
-   },
-   10268: (PP, JP) => {
-     var RP = "user-slash",
-       AP = [62714, "user-alt-slash", "user-large-slash"],
-       fP = "f506",
-       sP = "M41-24.9c-9.4-9.4-24.6-9.4-33.9 0S-2.3-.3 7 9.1l528 528c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9L311.5 245.7c55-10.9 96.5-59.5 96.5-117.7 0-66.3-53.7-120-120-120-58.2 0-106.8 41.5-117.7 96.5L41-24.9zM235.6 305.4C147.9 316.6 80 391.5 80 482.3 80 498.7 93.3 512 109.7 512 … [truncated]
-     JP.b = {
-       prefix: "fas",
-       iconName: RP,
-       icon: [576, 512, AP, fP, sP]
-     }, JP.d = JP.b
+     }, pt.c = pt.b
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L2791-L2795` → after: `L196-L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L196-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/180.js#L196-L200) · [Before (L2791-L2795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/180.js#L2791-L2795)

```diff
-   10274: (PP, JP) => {
-     var RP = "user-unlock",
-       AP = [],
-       fP = "e058",
-       sP = "M224 248a120 120 0 1 0 0-240 120 120 0 1 0 0 240zm-29.7 56C95.8 304 16 383.8 16 482.3 16 498.7 29.3 512 45.7 512l259.6 0c-.9-5.2-1.3-10.6-1.3-16.1l0-96c0-28.5 12.4-54 32-71.5l0-4.3c-24.6-12.8-52.6-20.1-82.3-20.1l-59.4 0zM496 304l48 0c0-44.2-35.8-80-80-80s-80 35.8-80 8 … [truncated]
+   10396: (tt, pt) => {
+     var ht = "star",
+       Lt = [11088, 61446],
+       Rt = "f005",
+       At = "M309.5-18.9c-4.1-8-12.4-13.1-21.4-13.1s-17.3 5.1-21.4 13.1L193.1 125.3 33.2 150.7c-8.9 1.4-16.3 7.7-19.1 16.3s-.5 18 5.8 24.4l114.4 114.5-25.2 159.9c-1.4 8.9 2.3 17.9 9.6 23.2s16.9 6.1 25 2L288.1 417.6 432.4 491c8 4.1 17.7 3.3 25-2s11-14.2 9.6-23.2L441.7 305.9 556.1 1 … [truncated]
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L2800` → after: `L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/180.js#L205) · [Before (L2800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/180.js#L2800)

```diff
-     }, JP.h = JP.e
+     }, pt.i = pt.e
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L2802-L2803` → after: `L207-L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L207-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/180.js#L207-L210) · [Before (L2802-L2803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/180.js#L2802-L2803)

```diff
-   10281: (PP, JP, RP) => {
-     var AP = RP(10245);
+   39875: (tt, pt) => {
+     var ht = [9728],
+       Lt = "f185",
+       Rt = "M288-32c8.4 0 16.3 4.4 20.6 11.7L364.1 72.3 468.9 46c8.2-2 16.9 .4 22.8 6.3S500 67 498 75.1l-26.3 104.7 92.7 55.5c7.2 4.3 11.7 12.2 11.7 20.6s-4.4 16.3-11.7 20.6L471.7 332.1 498 436.8c2 8.2-.4 16.9-6.3 22.8S477 468 468.9 466l-104.7-26.3-55.5 92.7c-4.3 7.2-12.2 11.7-20 … [truncated]
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L2817-L2831` → after: `L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/180.js#L213) · [Before (L2817-L2831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/180.js#L2817-L2831)

```diff
-       iconName: RP,
-       icon: [640, 512, AP, fP, sP]
-     }, JP.e = JP.b
-   },
-   10286: (PP, JP) => {
-     Object.defineProperty(JP, "__esModule", {
-       value: !0
-     });
-     var RP = "video",
-       AP = ["video-camera"],
-       fP = "f03d",
-       sP = "M96 64c-35.3 0-64 28.7-64 64l0 256c0 35.3 28.7 64 64 64l256 0c35.3 0 64-28.7 64-64l0-256c0-35.3-28.7-64-64-64L96 64zM464 336l73.5 58.8c4.2 3.4 9.4 5.2 14.8 5.2 13.1 0 23.7-10.6 23.7-23.7l0-240.6c0-13.1-10.6-23.7-23.7-23.7-5.4 0-10.6 1.8-14.8 5.2L464 176 464 336z";
-     JP.definition = {
-       prefix: "fas",
-       iconName: RP,
+       iconName: "sun",
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L2833-L2841` → after: `L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/180.js#L215) · [Before (L2833-L2841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/180.js#L2833-L2841)

```diff
-     }, JP.faVideo = JP.definition, JP.prefix = "fas", JP.iconName = RP, JP.width = 576, JP.height = 512, JP.ligatures = AP, JP.unicode = fP, JP.svgPathData = sP, JP.aliases = AP
-   },
-   10293: (PP, JP, RP) => {
-     var AP = RP(10286);
-     JP.d = {
-       prefix: AP.prefix,
-       iconName: AP.iconName,
-       icon: [AP.width, AP.height, AP.aliases, AP.unicode, AP.svgPathData]
-     }, JP.g = JP.d, AP.prefix, AP.iconName, AP.width, AP.height, AP.aliases, AP.unicode, AP.svgPathData, AP.aliases
+     }, pt.g = pt.e
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L2843-L2851` → after: `L217-L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L217-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/180.js#L217-L222) · [Before (L2843-L2851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/180.js#L2843-L2851)

```diff
-   10297: (PP, JP) => {
-     Object.defineProperty(JP, "__esModule", {
-       value: !0
-     });
-     var RP = "volume",
-       AP = [128265, "volume-medium"],
-       fP = "f6a8",
-       sP = "M48 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L96 160 48 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48zM441.1 107c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C443.3 170.7 … [truncated]
-     JP.definition = {
+   39883: (tt, pt) => {
+     var ht = "triangle",
+       Lt = [9650],
+       Rt = "f2ec",
+       At = "M291.2 21C284.2 8.1 270.7 0 256 0s-28.2 8.1-35.2 21L4.8 421c-6.7 12.4-6.4 27.4 .8 39.5S25.9 480 40 480l432 0c14.1 0 27.1-7.4 34.4-19.5s7.5-27.1 .8-39.5L291.2 21z";
+     pt.c = {
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L2855-L2863` → after: `L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/180.js#L226) · [Before (L2855-L2863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/180.js#L2855-L2863)

```diff
-     }, JP.faVolume = JP.definition, JP.prefix = "fas", JP.iconName = RP, JP.width = 512, JP.height = 512, JP.ligatures = AP, JP.unicode = fP, JP.svgPathData = sP, JP.aliases = AP
-   },
-   10302: (PP, JP, RP) => {
-     var AP = RP(10309);
-     JP.e = {
-       prefix: AP.prefix,
-       iconName: AP.iconName,
-       icon: [AP.width, AP.height, AP.aliases, AP.unicode, AP.svgPathData]
-     }, JP.f = JP.e, AP.prefix, AP.iconName, AP.width, AP.height, AP.aliases, AP.unicode, AP.svgPathData, AP.aliases
+     }, pt.f = pt.c
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L2865-L2873` → after: `L228-L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L228-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/180.js#L228-L233) · [Before (L2865-L2873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/180.js#L2865-L2873)

```diff
-   10309: (PP, JP) => {
-     Object.defineProperty(JP, "__esModule", {
-       value: !0
-     });
-     var RP = "volume-low",
-       AP = [128264, "volume-down"],
-       fP = "f027",
-       sP = "M48 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L96 160 48 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48zM380.6 181.5c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C361.1 227 … [truncated]
-     JP.definition = {
+   10481: (tt, pt) => {
+     var ht = "trophy",
+       Lt = [127942],
+       Rt = "f091",
+       At = "M144.3 0l224 0c26.5 0 48.1 21.8 47.1 48.2-.2 5.3-.4 10.6-.7 15.8l49.6 0c26.1 0 49.1 21.6 47.1 49.8-7.5 103.7-60.5 160.7-118 190.5-15.8 8.2-31.9 14.3-47.2 18.8-20.2 28.6-41.2 43.7-57.9 51.8l0 73.1 64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32s14 … [truncated]
+     pt.c = {
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L2876-L2885` → after: `L236-L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L236-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/180.js#L236-L237) · [Before (L2876-L2885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/180.js#L2876-L2885)

```diff
-       icon: [448, 512, AP, fP, sP]
-     }, JP.faVolumeLow = JP.definition, JP.prefix = "fas", JP.iconName = RP, JP.width = 448, JP.height = 512, JP.ligatures = AP, JP.unicode = fP, JP.svgPathData = sP, JP.aliases = AP
-   },
-   10315: (PP, JP, RP) => {
-     var AP = RP(10297);
-     JP.e = {
-       prefix: AP.prefix,
-       iconName: AP.iconName,
-       icon: [AP.width, AP.height, AP.aliases, AP.unicode, AP.svgPathData]
-     }, JP.f = JP.e, AP.prefix, AP.iconName, AP.width, AP.height, AP.aliases, AP.unicode, AP.svgPathData, AP.aliases
+       icon: [512, 512, Lt, Rt, At]
+     }, pt.e = pt.c
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L2887-L2892` → after: `L239-L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L239-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/180.js#L239-L244) · [Before (L2887-L2892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/180.js#L2887-L2892)

```diff
-   10319: (PP, JP) => {
-     var RP = "volume-slash",
-       AP = [128263],
-       fP = "f2e2",
-       sP = "M41-24.9c-9.4-9.4-24.6-9.4-33.9 0S-2.3-.3 7 9.1l528 528c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-249-249 0-187.3c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L179.8 114 41-24.9zM90.2 160L80 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48l48 0 134.1 119.2c6.4  … [truncated]
-     JP.e = {
+   10501: (tt, pt) => {
+     var ht = "user",
+       Lt = [128100, 62144, 62470, "user-alt", "user-large"],
+       Rt = "f007",
+       At = "M224 248a120 120 0 1 0 0-240 120 120 0 1 0 0 240zm-29.7 56C95.8 304 16 383.8 16 482.3 16 498.7 29.3 512 45.7 512l356.6 0c16.4 0 29.7-13.3 29.7-29.7 0-98.5-79.8-178.3-178.3-178.3l-59.4 0z";
+     pt.d = {
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L2895-L2904` → after: `L247-L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L247-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/180.js#L247-L248) · [Before (L2895-L2904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/180.js#L2895-L2904)

```diff
-       icon: [576, 512, AP, fP, sP]
-     }, JP.g = JP.e
-   },
-   10322: (PP, JP, RP) => {
-     var AP = RP(9364);
-     JP.e = {
-       prefix: AP.prefix,
-       iconName: AP.iconName,
-       icon: [AP.width, AP.height, AP.aliases, AP.unicode, AP.svgPathData]
-     }, JP.h = JP.e, AP.prefix, AP.iconName, AP.width, AP.height, AP.aliases, AP.unicode, AP.svgPathData, AP.aliases
+       icon: [448, 512, Lt, Rt, At]
+     }, pt.g = pt.d
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L2906` → after: `L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/180.js#L250) · [Before (L2906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/180.js#L2906)

```diff
-   10326: (PP, JP) => {
+   10630: (tt, pt) => {
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L2920-L2936` → after: `L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/180.js#L264) · [Before (L2920-L2936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/180.js#L2920-L2936)

```diff
-   10333: (PP, JP, RP) => {
-     var AP = RP(10326);
-     JP.d = {
-       prefix: AP.prefix,
-       iconName: AP.iconName,
-       icon: [AP.width, AP.height, AP.aliases, AP.unicode, AP.svgPathData]
-     }, JP.h = JP.d, AP.prefix, AP.iconName, AP.width, AP.height, AP.aliases, AP.unicode, AP.svgPathData, AP.aliases
-   },
-   10341: (PP, JP, RP) => {
-     var AP = RP(10326);
-     JP.c = {
-       prefix: AP.prefix,
-       iconName: AP.iconName,
-       icon: [AP.width, AP.height, AP.aliases, AP.unicode, AP.svgPathData]
-     }, JP.g = JP.c, AP.prefix, AP.iconName, AP.width, AP.height, AP.aliases, AP.unicode, AP.svgPathData, AP.aliases
-   },
- ... (1 more removed lines; see GitHub link above)
+   10645: (tt, pt) => {
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L2945-L2965` → after: `L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/180.js#L273) · [Before (L2945-L2965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/180.js#L2945-L2965)

```diff
-     }, JP.f = JP.b
-   },
-   10350: (PP, JP) => {
-     var RP = [120],
-       AP = "M376.6 84.5c11.3-13.6 9.5-33.8-4.1-45.1s-33.8-9.5-45.1 4.1L192 206 56.6 43.5C45.3 29.9 25.1 28.1 11.5 39.4S-3.9 70.9 7.4 84.5L150.3 256 7.4 427.5c-11.3 13.6-9.5 33.8 4.1 45.1s33.8 9.5 45.1-4.1L192 306 327.4 468.5c11.3 13.6 31.5 15.4 45.1 4.1s15.4-31.5 4.1-45.1L233.7 2 … [truncated]
-     JP.d = {
-       prefix: "fas",
-       iconName: "x",
-       icon: [384, 512, RP, "58", AP]
-     }, JP.e = JP.d
-   },
-   10357: (PP, JP) => {
-     var RP = "xmark",
-       AP = [128473, 10005, 10006, 10060, 215, "close", "multiply", "remove", "times"],
-       fP = "f00d",
-       sP = "M55.1 73.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L147.2 256 9.9 393.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192.5 301.3 329.9 438.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L237.8 256 375.1 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L192.5 210.7 … [truncated]
- ... (5 more removed lines; see GitHub link above)
+     }, pt.e = pt.b
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L2967-L2968` → after: `L275-L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L275-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/180.js#L275-L276) · [Before (L2967-L2968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/180.js#L2967-L2968)

```diff
-   10361: (PP, JP, RP) => {
-     var AP = RP(9042);
+   10653: (tt, pt, ht) => {
+     var Lt = ht(9298);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/181.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/181.js` (25 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8)

#### 1. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L4-L15` → after: `L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/181.js#L5) · [Before (L4-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/181.js#L4-L15)

```diff
-   10487: (PP, JP) => {
-     var RP = "youtube",
-       AP = [61802],
-       fP = "f167",
-       sP = "M549.7 124.1C543.5 100.4 524.9 81.8 501.4 75.5 458.9 64 288.1 64 288.1 64S117.3 64 74.7 75.5C51.2 81.8 32.7 100.4 26.4 124.1 15 167 15 256.4 15 256.4s0 89.4 11.4 132.3c6.3 23.6 24.8 41.5 48.3 47.8 42.6 11.5 213.4 11.5 213.4 11.5s170.8 0 213.4-11.5c23.5-6.3 42-24.2 48. … [truncated]
-     JP.b = {
-       prefix: "fab",
-       iconName: RP,
-       icon: [576, 512, AP, fP, sP]
-     }, JP.d = JP.b
-   },
-   39559: (PP, JP) => {
+   39833: (tt, pt) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L20` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/181.js#L10) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/181.js#L20)

```diff
-     JP.b = {
+     pt.e = {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L24-L26` → after: `L14-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L14-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/181.js#L14-L16) · [Before (L24-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/181.js#L24-L26)

```diff
-     }, JP.e = JP.b
-   },
-   9042: (PP, JP) => {
+     }, pt.h = pt.e
+   },
+   9298: (tt, pt) => {
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L40` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/181.js#L30) · [Before (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/181.js#L40)

```diff
-   9134: (PP, JP) => {
+   9393: (tt, pt) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L45-L51` → after: `L35-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L35-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/181.js#L35-L41) · [Before (L45-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/181.js#L45-L51)

```diff
-     JP.c = {
-       prefix: "fas",
-       iconName: RP,
-       icon: [512, 512, AP, fP, sP]
-     }, JP.d = JP.c
-   },
-   39566: (PP, JP) => {
+     pt.d = {
+       prefix: "fas",
+       iconName: ht,
+       icon: [512, 512, Lt, Rt, At]
+     }, pt.g = pt.d
+   },
+   39840: (tt, pt) => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L56` → after: `L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/181.js#L46) · [Before (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/181.js#L56)

```diff
-     JP.c = {
+     pt.d = {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L60-L62` → after: `L50-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L50-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/181.js#L50-L52) · [Before (L60-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/181.js#L60-L62)

```diff
-     }, JP.f = JP.c
-   },
-   39570: (PP, JP) => {
+     }, pt.h = pt.d
+   },
+   39849: (tt, pt) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L67-L73` → after: `L57-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L57-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/181.js#L57-L63) · [Before (L67-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/181.js#L67-L73)

```diff
-     JP.d = {
-       prefix: "fas",
-       iconName: RP,
-       icon: [512, 512, AP, fP, sP]
-     }, JP.f = JP.d
-   },
-   39575: (PP, JP) => {
+     pt.b = {
+       prefix: "fas",
+       iconName: ht,
+       icon: [512, 512, Lt, Rt, At]
+     }, pt.f = pt.b
+   },
+   39856: (tt, pt) => {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L78-L84` → after: `L68-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L68-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/181.js#L68-L74) · [Before (L78-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/181.js#L78-L84)

```diff
-     JP.b = {
-       prefix: "fas",
-       iconName: RP,
-       icon: [512, 512, AP, fP, sP]
-     }, JP.d = JP.b
-   },
-   9485: (PP, JP) => {
+     pt.c = {
+       prefix: "fas",
+       iconName: ht,
+       icon: [512, 512, Lt, Rt, At]
+     }, pt.d = pt.c
+   },
+   9748: (tt, pt) => {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L89` → after: `L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/181.js#L79) · [Before (L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/181.js#L89)

```diff
-     JP.e = {
+     pt.b = {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L93-L95` → after: `L83-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L83-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/181.js#L83-L85) · [Before (L93-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/181.js#L93-L95)

```diff
-     }, JP.i = JP.e
-   },
-   9619: (PP, JP) => {
+     }, pt.c = pt.b
+   },
+   9876: (tt, pt) => {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L104-L106` → after: `L94-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L94-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/181.js#L94-L96) · [Before (L104-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/181.js#L104-L106)

```diff
-     }, JP.f = JP.d
-   },
-   39580: (PP, JP) => {
+     }, pt.e = pt.d
+   },
+   39862: (tt, pt) => {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L111` → after: `L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/181.js#L101) · [Before (L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/181.js#L111)

```diff
-     JP.b = {
+     pt.e = {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L115-L117` → after: `L105-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L105-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/181.js#L105-L107) · [Before (L115-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/181.js#L115-L117)

```diff
-     }, JP.f = JP.b
-   },
-   9816: (PP, JP) => {
+     }, pt.f = pt.e
+   },
+   10083: (tt, pt) => {
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L122-L139` → after: `L112-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L112-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/181.js#L112-L118) · [Before (L122-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/181.js#L122-L139)

```diff
-     JP.c = {
-       prefix: "fas",
-       iconName: RP,
-       icon: [512, 512, AP, fP, sP]
-     }, JP.g = JP.c
-   },
-   9894: (PP, JP) => {
-     var RP = "person-military-pointing",
-       AP = [],
-       fP = "e54a",
-       sP = "M214.9 14.1C202 15.2 192 26 192 39 192 52.8 203.2 64 217 64l151 0c8.8 0 16-7.2 16-16l0-30.6C384 8 376 .7 366.7 1.4L214.9 14.1zM208 112c0 44.2 35.8 80 80 80s80-35.8 80-80c0-5.5-.6-10.8-1.6-16L209.6 96c-1 5.2-1.6 10.5-1.6 16zM40 224c-22.1 0-40 17.9-40 40s17.9 40 40 40l1 … [truncated]
-     JP.b = {
-       prefix: "fas",
-       iconName: RP,
-       icon: [512, 512, AP, fP, sP]
-     }, JP.e = JP.b
- ... (2 more removed lines; see GitHub link above)
+     pt.d = {
+       prefix: "fas",
+       iconName: ht,
+       icon: [512, 512, Lt, Rt, At]
+     }, pt.h = pt.d
+   },
+   9141: (tt, pt) => {
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L152` → after: `L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/181.js#L131) · [Before (L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/181.js#L152)

```diff
-   10064: (PP, JP) => {
+   10367: (tt, pt) => {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L157-L163` → after: `L136-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L136-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/181.js#L136-L142) · [Before (L157-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/181.js#L157-L163)

```diff
-     JP.b = {
-       prefix: "fas",
-       iconName: RP,
-       icon: [512, 512, AP, fP, sP]
-     }, JP.f = JP.b
-   },
-   39582: (PP, JP) => {
+     pt.e = {
+       prefix: "fas",
+       iconName: ht,
+       icon: [512, 512, Lt, Rt, At]
+     }, pt.i = pt.e
+   },
+   39865: (tt, pt) => {
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L183-L185` → after: `L151-L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L151-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/181.js#L151-L153) · [Before (L183-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/181.js#L183-L185)

```diff
-     }, JP.h = JP.d
-   },
-   39589: (PP, JP) => {
+     }, pt.f = pt.d
+   },
+   39870: (tt, pt) => {
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L190` → after: `L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/181.js#L158) · [Before (L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/181.js#L190)

```diff
-     JP.d = {
+     pt.b = {
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L194-L196` → after: `L162-L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L162-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/181.js#L162-L164) · [Before (L194-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/181.js#L194-L196)

```diff
-     }, JP.e = JP.d
-   },
-   10091: (PP, JP) => {
+     }, pt.c = pt.b
+   },
+   10396: (tt, pt) => {
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L205-L207` → after: `L173-L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L173-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/181.js#L173-L175) · [Before (L205-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/181.js#L205-L207)

```diff
-     }, JP.g = JP.e
-   },
-   39594: (PP, JP) => {
+     }, pt.i = pt.e
+   },
+   39875: (tt, pt) => {
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L211` → after: `L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/181.js#L179) · [Before (L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/181.js#L211)

```diff
-     JP.d = {
+     pt.e = {
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L215-L217` → after: `L183-L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L183-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/181.js#L183-L185) · [Before (L215-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/181.js#L215-L217)

```diff
-     }, JP.g = JP.d
-   },
-   39597: (PP, JP) => {
+     }, pt.g = pt.e
+   },
+   39883: (tt, pt) => {
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L226-L252` → after: `L194-L295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L194-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/181.js#L194-L295) · [Before (L226-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/181.js#L226-L252)

```diff
-     }, JP.d = JP.c
-   },
-   10187: (PP, JP) => {
-     var RP = "trophy",
-       AP = [127942],
-       fP = "f091",
-       sP = "M144.3 0l224 0c26.5 0 48.1 21.8 47.1 48.2-.2 5.3-.4 10.6-.7 15.8l49.6 0c26.1 0 49.1 21.6 47.1 49.8-7.5 103.7-60.5 160.7-118 190.5-15.8 8.2-31.9 14.3-47.2 18.8-20.2 28.6-41.2 43.7-57.9 51.8l0 73.1 64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32s14 … [truncated]
-     JP.d = {
-       prefix: "fas",
-       iconName: RP,
-       icon: [512, 512, AP, fP, sP]
-     }, JP.e = JP.d
-   },
-   10214: (PP, JP) => {
-     var RP = "user",
-       AP = [128100, 62144, 62470, "user-alt", "user-large"],
- ... (11 more removed lines; see GitHub link above)
+     }, pt.f = pt.c
+   },
+   40602: (tt, pt) => {
+     function ht(tt) {
+       if (tt && "object" === typeof tt) {
+         var pt = tt.which || tt.keyCode || tt.charCode;
+         pt && (tt = pt)
+       }
+       if ("number" === typeof tt) return bt[tt];
+       var ht, At = String(tt);
+       return (ht = Lt[At.toLowerCase()]) ? ht : (ht = Rt[At.toLowerCase()]) || (1 === At.length ? At.charCodeAt(0) : void 0)
+     }
+     ht.isEventKey = function(tt, pt) {
+       if (tt && "object" === typeof tt) {
+         var ht = tt.which || tt.keyCode || tt.charCode;
+         if (null === ht || void 0 === ht) return !1;
+ ... (86 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L254-L281` → after: `L297-L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L297-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/181.js#L297-L432) · [Before (L254-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/181.js#L254-L281)

```diff
-     var RP = "wifi",
-       AP = ["wifi-3", "wifi-strong"],
-       fP = "f1eb",
-       sP = "M288 96c-90.9 0-173.2 36-233.7 94.6-12.7 12.3-33 12-45.2-.7s-12-33 .7-45.2C81.7 74.9 179.9 32 288 32S494.3 74.9 566.3 144.7c12.7 12.3 13 32.6 .7 45.2s-32.6 13-45.2 .7C461.2 132 378.9 96 288 96zM240 432a48 48 0 1 1 96 0 48 48 0 1 1 -96 0zM168 326.2c-11.7 13.3-31.9 14.5 … [truncated]
-     JP.definition = {
-       prefix: "fas",
-       iconName: RP,
-       icon: [576, 512, AP, fP, sP]
-     }, JP.faWifi = JP.definition, JP.prefix = "fas", JP.iconName = RP, JP.width = 576, JP.height = 512, JP.ligatures = AP, JP.unicode = fP, JP.svgPathData = sP, JP.aliases = AP
-   },
-   10346: (PP, JP) => {
-     var RP = "wrench",
-       AP = [128295],
-       fP = "f0ad",
-       sP = "M509.4 98.6c7.6-7.6 20.3-5.7 24.1 4.3 6.8 17.7 10.5 37 10.5 57.1 0 88.4-71.6 160-160 160-17.5 0-34.4-2.8-50.2-8L146.9 498.9c-28.1 28.1-73.7 28.1-101.8 0s-28.1-73.7 0-101.8L232 210.2c-5.2-15.8-8-32.6-8-50.2 0-88.4 71.6-160 160-160 20.1 0 39.4 3.7 57.1 10.5 10 3.8 11.8  … [truncated]
-     JP.b = {
- ... (12 more removed lines; see GitHub link above)
+     var Lt = ht(64);
+     const Rt = Lt.useLayoutEffect;
+     const At = function(tt) {
+       var pt = (0, Lt.useRef)(tt);
+       return Rt((function() {
+         pt.current = tt
+       })), pt
+     };
+     var bt = function(tt) {
+       var pt = At(tt);
+       (0, Lt.useEffect)((function() {
+         var tt = function(tt) {
+           var ht;
+           if (null != pt.current && (ht = pt.current(tt)), tt.defaultPrevented && (tt.returnValue = ""), "string" === typeof ht) return tt.returnValue = ht, ht
+         };
+         return window.addEventListener("beforeunload", tt),
+ ... (120 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/182.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/182.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914)

#### 1. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L5-L34` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/182.js#L4-L8) · [Before (L5-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/182.js#L5-L34)

```diff
-   39559: (PP, JP) => {
-     var RP = "anchor",
-       AP = [9875],
-       fP = "f13d",
-       sP = "M288 64a32 32 0 1 0 0 64 32 32 0 1 0 0-64zM192 96c0-53 43-96 96-96s96 43 96 96c0 41.8-26.7 77.4-64 90.5l0 257.9c62.9-14.3 110.2-69.7 111.9-136.5l-16.1 14.1c-10 8.7-25.1 7.7-33.9-2.3s-7.7-25.1 2.3-33.9l64-56c9-7.9 22.6-7.9 31.6 0l64 56c10 8.7 11 23.9 2.3 33.9s-23.9 11- … [truncated]
-     JP.b = {
-       prefix: "fas",
-       iconName: RP,
-       icon: [576, 512, AP, fP, sP]
-     }, JP.e = JP.b
-   },
-   9042: (PP, JP) => {
-     Object.defineProperty(JP, "__esModule", {
-       value: !0
-     });
-     var RP = "bolt",
- ... (14 more removed lines; see GitHub link above)
+   10481: (tt, pt) => {
+     var ht = "trophy",
+       Lt = [127942],
+       Rt = "f091",
+       At = "M144.3 0l224 0c26.5 0 48.1 21.8 47.1 48.2-.2 5.3-.4 10.6-.7 15.8l49.6 0c26.1 0 49.1 21.6 47.1 49.8-7.5 103.7-60.5 160.7-118 190.5-15.8 8.2-31.9 14.3-47.2 18.8-20.2 28.6-41.2 43.7-57.9 51.8l0 73.1 64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32s14 … [truncated]
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L39-L94` → after: `L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/182.js#L13) · [Before (L39-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/182.js#L39-L94)

```diff
-     }, JP.d = JP.c
-   },
-   39566: (PP, JP) => {
-     var RP = "cloud",
-       AP = [9729],
-       fP = "f0c2",
-       sP = "M0 336c0 79.5 64.5 144 144 144l304 0c70.7 0 128-57.3 128-128 0-51.6-30.5-96.1-74.5-116.3 6.7-13.1 10.5-28 10.5-43.7 0-53-43-96-96-96-17.7 0-34.2 4.8-48.4 13.1-24.1-45.8-72.2-77.1-127.6-77.1-79.5 0-144 64.5-144 144 0 8 .7 15.9 1.9 23.5-56.9 19.2-97.9 73.1-97.9 136.5z";
-     JP.c = {
-       prefix: "fas",
-       iconName: RP,
-       icon: [576, 512, AP, fP, sP]
-     }, JP.f = JP.c
-   },
-   39570: (PP, JP) => {
-     var RP = "club",
-       AP = [9827],
- ... (40 more removed lines; see GitHub link above)
+     }, pt.e = pt.c
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L96-L105` → after: `L15-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L15-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/182.js#L15-L62) · [Before (L96-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/182.js#L96-L105)

```diff
-   39580: (PP, JP) => {
-     var RP = "hexagon",
-       AP = [11043],
-       fP = "f312",
-       sP = "M33.5 220.3c-12.7 22.2-12.7 49.4 0 71.5l96.2 168.1c12.8 22.4 36.7 36.2 62.5 36.2l191.6 0c25.8 0 49.7-13.8 62.5-36.2l96.2-168.1c12.7-22.2 12.7-49.4 0-71.5L446.3 52.2C433.5 29.8 409.6 16 383.8 16L192.2 16c-25.8 0-49.7 13.8-62.5 36.2L33.5 220.3z";
-     JP.b = {
-       prefix: "fas",
-       iconName: RP,
-       icon: [576, 512, AP, fP, sP]
-     }, JP.f = JP.b
+   44155: (tt, pt, ht) => {
+     tt.exports = Rt;
+     var Lt = ht(441);
+ 
+     function Rt(tt, pt) {
+       if (!(this instanceof Rt)) return new Rt(tt, pt);
+       var ht = Lt.create();
+       Lt.add(ht, tt, pt), this.base = Lt.min(Lt.create(), tt, ht), this.vec = Lt.clone(pt), this.max = Lt.max(Lt.create(), tt, ht), this.mag = Lt.length(this.vec)
+     }
+     var At = Rt.prototype;
+     At.width = function() {
+       return this.vec[0]
+     }, At.height = function() {
+       return this.vec[1]
+     }, At.depth = function() {
+       return this.vec[2]
+ ... (32 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L107-L116` → after: `L64-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L64-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/182.js#L64-L82) · [Before (L107-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/182.js#L107-L116)

```diff
-   9816: (PP, JP) => {
-     var RP = "moon",
-       AP = [127769, 9214],
-       fP = "f186",
-       sP = "M256 0C114.6 0 0 114.6 0 256S114.6 512 256 512c68.8 0 131.3-27.2 177.3-71.4 7.3-7 9.4-17.9 5.3-27.1s-13.7-14.9-23.8-14.1c-4.9 .4-9.8 .6-14.8 .6-101.6 0-184-82.4-184-184 0-72.1 41.5-134.6 102.1-164.8 9.1-4.5 14.3-14.3 13.1-24.4S322.6 8.5 312.7 6.3C294.4 2.2 275.4 0 256 … [truncated]
-     JP.c = {
-       prefix: "fas",
-       iconName: RP,
-       icon: [512, 512, AP, fP, sP]
-     }, JP.g = JP.c
+   44149: tt => {
+     tt.exports = function(tt, pt, ht, Lt, Rt, At) {
+       var bt = +pt[0],
+         Ut = +pt[1],
+         Gt = +pt[2],
+         et = +ht[0],
+         kt = +ht[1],
+         mt = +ht[2],
+         Tt = Math.sqrt(et * et + kt * kt + mt * mt);
+       if (0 === Tt) throw new Error("Can't raycast along a zero vector");
+       return function(tt, pt, ht, Lt, Rt, At, bt, Ut, Gt, et) {
+         for (var kt = 0, mt = Math.floor, Tt = 0 | mt(pt), Ot = 0 | mt(ht), rt = 0 | mt(Lt), ft = Rt > 0 ? 1 : -1, Kt = At > 0 ? 1 : -1, it = bt > 0 ? 1 : -1, qt = Math.abs(1 / Rt), ot = Math.abs(1 / At), It = Math.abs(1 / bt), Qt = qt < 1 / 0 ? qt * (ft > 0 ? Tt + 1 - pt : pt -  … [truncated]
+           var Mt = tt(Tt, Ot, rt);
+           if (Mt) return Gt && (Gt[0] = pt + kt * Rt, Gt[1] = ht + kt * At, Gt[2] = Lt + kt * bt), et && (et[0] = et[1] = et[2] = 0, 0 === Dt && (et[0] = -ft), 1 === Dt && (et[1] = -Kt), 2 === Dt && (et[2] = -it)), Mt;
+           Qt < Yt ? Qt < Bt ? (Tt += ft, kt = Qt, Qt += qt, Dt = 0) : (rt += it, kt = Bt, Bt += It, Dt = 2) : Yt < Bt ? (Ot += Kt, kt = Yt, Yt += ot, Dt = 1) : (rt += it, kt = Bt, Bt += It, Dt = 2)
+         }
+ ... (3 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L118-L120` → after: `L84-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L84-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/182.js#L84-L86) · [Before (L118-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/182.js#L118-L120)

```diff
-   8883: (PP, JP) => {
-     Object.defineProperty(JP, "__esModule", {
-       value: !0
+   44138: (tt, pt, ht) => {
+     ht.d(pt, {
+       b: () => Lt
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L122-L151` → after: `L88-L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L88-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/182.js#L88-L174) · [Before (L122-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/182.js#L122-L151)

```diff
-     var RP = "plus",
-       AP = [10133, 61543, "add"],
-       fP = "M256 64c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 160-160 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l160 0 0 160c0 17.7 14.3 32 32 32s32-14.3 32-32l0-160 160 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-160 0 0-160z";
-     JP.definition = {
-       prefix: "fas",
-       iconName: RP,
-       icon: [448, 512, AP, "2b", fP]
-     }, JP.faPlus = JP.definition, JP.prefix = "fas", JP.iconName = RP, JP.width = 448, JP.height = 512, JP.ligatures = AP, JP.unicode = "2b", JP.svgPathData = fP, JP.aliases = AP
-   },
-   10064: (PP, JP) => {
-     var RP = "snowflake",
-       AP = [10052, 10054],
-       fP = "f2dc",
-       sP = "M288.2 0c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 62.1-15-15c-9.4-9.4-24.6-9.4-33.9 0s-9.4 24.6 0 33.9l49 49 0 70.6-61.2-35.3-17.9-66.9c-3.4-12.8-16.6-20.4-29.4-17S95.3 98 98.7 110.8l5.5 20.5-53.7-31C35.2 91.5 15.6 96.7 6.8 112s-3.6 34.9 11.7 43.7l53.7 31-20.5 5.5c-12.8  … [truncated]
-     JP.b = {
-       prefix: "fas",
- ... (14 more removed lines; see GitHub link above)
+     class Lt {
+       constructor() {
+         let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
+           pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 10;
+         this.k_ = !1, this.m_ = !1, this.Ri = 30, this.L_ = 0, this.T_ = 100, this.oi = !1, this.fullscreen = !1, this.ZY = function(tt) {}, this.r_ = function(tt, pt, ht) {}, this.nm = function() {}, this.FY = function() {}, this.f_ = function() {}, this.onFullscreenChanged = fu … [truncated]
+           function(tt) {
+             if ("loading" === document.readyState) {
+               var pt = () => {
+                 document.removeEventListener("readystatechange", pt), tt()
+               };
+               document.addEventListener("readystatechange", pt)
+             } else setTimeout(tt, 0)
+           }((() => {
+             ! function(tt) {
+               var pt = tt._data,
+                 ht = pt.nowObject.now();
+ ... (71 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L153-L162` → after: `L176-L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L176-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/182.js#L176-L217) · [Before (L153-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/182.js#L153-L162)

```diff
-   39589: (PP, JP) => {
-     var RP = "square",
-       AP = [9632, 9723, 9724, 61590],
-       fP = "f0c8",
-       sP = "M64 32l320 0c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96C0 60.7 28.7 32 64 32z";
-     JP.d = {
-       prefix: "fas",
-       iconName: RP,
-       icon: [448, 512, AP, fP, sP]
-     }, JP.e = JP.d
+   42956: (tt, pt, ht) => {
+     ht.d(pt, {
+       b: () => At
+     });
+     var Lt = ht(42964);
+     const Rt = (tt, pt, ht) => tt ? tt.getClassName && "Mesh" === tt.getClassName() ? null : !tt.getClassName || "SubMesh" !== tt.getClassName() && "PhysicsBody" !== tt.getClassName() ? tt.clone ? tt.clone() : Array.isArray(tt) ? tt.slice() : ht && "object" === typeof tt ? {
+       ...tt
+     } : null : tt.clone(pt) : null;
+     class At {
+       static DeepCopy(tt, pt, ht, At) {
+         let bt = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+         const Ut = function(tt) {
+           const pt = [];
+           do {
+             const ht = Object.getOwnPropertyNames(tt);
+             for (const tt of ht) - 1 === pt.indexOf(tt) && pt.push(tt)
+ ... (26 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L164-L173` → after: `L219-L261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L219-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/182.js#L219-L261) · [Before (L164-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/182.js#L164-L173)

```diff
-   10091: (PP, JP) => {
-     var RP = "star",
-       AP = [11088, 61446],
-       fP = "f005",
-       sP = "M309.5-18.9c-4.1-8-12.4-13.1-21.4-13.1s-17.3 5.1-21.4 13.1L193.1 125.3 33.2 150.7c-8.9 1.4-16.3 7.7-19.1 16.3s-.5 18 5.8 24.4l114.4 114.5-25.2 159.9c-1.4 8.9 2.3 17.9 9.6 23.2s16.9 6.1 25 2L288.1 417.6 432.4 491c8 4.1 17.7 3.3 25-2s11-14.2 9.6-23.2L441.7 305.9 556.1 1 … [truncated]
-     JP.e = {
-       prefix: "fas",
-       iconName: RP,
-       icon: [576, 512, AP, fP, sP]
-     }, JP.g = JP.e
+   43006: (tt, pt, ht) => {
+     ht.d(pt, {
+       c: () => Rt,
+       d: () => At,
+       e: () => bt,
+       i: () => Ut
+     });
+     var Lt = ht(41329);
+     class Rt {
+       constructor(tt, pt, ht) {
+         this.gradient = tt, this.color1 = pt, this.color2 = ht
+       }
+       getColorToRef(tt) {
+         this.color2 ? Lt.e.LerpToRef(this.color1, this.color2, Math.random(), tt) : tt.Jw(this.color1)
+       }
+     }
+ ... (27 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L175-L183` → after: `L263-L332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L263-L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/182.js#L263-L332) · [Before (L175-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/182.js#L175-L183)

```diff
-   39594: (PP, JP) => {
-     var RP = [9728],
-       AP = "f185",
-       fP = "M288-32c8.4 0 16.3 4.4 20.6 11.7L364.1 72.3 468.9 46c8.2-2 16.9 .4 22.8 6.3S500 67 498 75.1l-26.3 104.7 92.7 55.5c7.2 4.3 11.7 12.2 11.7 20.6s-4.4 16.3-11.7 20.6L471.7 332.1 498 436.8c2 8.2-.4 16.9-6.3 22.8S477 468 468.9 466l-104.7-26.3-55.5 92.7c-4.3 7.2-12.2 11.7-20 … [truncated]
-     JP.d = {
-       prefix: "fas",
-       iconName: "sun",
-       icon: [576, 512, RP, AP, fP]
-     }, JP.g = JP.d
+   42964: (tt, pt, ht) => {
+     ht.d(pt, {
+       c: () => Lt
+     });
+     class Lt {
+       static _CheckLimit(tt, pt) {
+         let ht = Lt._LogLimitOutputs[tt];
+         return ht ? ht.current++ : (ht = {
+           limit: pt,
+           current: 1
+         }, Lt._LogLimitOutputs[tt] = ht), ht.current <= ht.limit
+       }
+       static _GenerateLimitMessage(tt) {
+         let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
+         const ht = Lt._LogLimitOutputs[tt];
+         if (!ht || !Lt.MessageLimitReached) return;
+ ... (54 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L185-L194` → after: `L334-L382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L334-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/182.js#L334-L382) · [Before (L185-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/182.js#L185-L194)

```diff
-   39597: (PP, JP) => {
-     var RP = "triangle",
-       AP = [9650],
-       fP = "f2ec",
-       sP = "M291.2 21C284.2 8.1 270.7 0 256 0s-28.2 8.1-35.2 21L4.8 421c-6.7 12.4-6.4 27.4 .8 39.5S25.9 480 40 480l432 0c14.1 0 27.1-7.4 34.4-19.5s7.5-27.1 .8-39.5L291.2 21z";
-     JP.c = {
-       prefix: "fas",
-       iconName: RP,
-       icon: [512, 512, AP, fP, sP]
-     }, JP.d = JP.c
+   43015: (tt, pt, ht) => {
+     ht.d(pt, {
+       c: () => bt
+     });
+     var Lt = ht(41225),
+       Rt = ht(41267),
+       At = ht(42956);
+     class bt {
+       constructor() {
+         this.direction1 = new Lt.s(0, 1, 0), this.direction2 = new Lt.s(0, 1, 0), this.minEmitBox = new Lt.s(-.5, -.5, -.5), this.maxEmitBox = new Lt.s(.5, .5, .5)
+       }
+       startDirectionFunction(tt, pt, ht, At) {
+         const bt = (0, Rt.RandomRange)(this.direction1.x, this.direction2.x),
+           Ut = (0, Rt.RandomRange)(this.direction1.y, this.direction2.y),
+           Gt = (0, Rt.RandomRange)(this.direction1.z, this.direction2.z);
+         if (At) return pt.x = bt, pt.y = Ut, void(pt.z = Gt);
+ ... (33 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L196-L200` → after: `L384-L475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L384-L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/182.js#L384-L475) · [Before (L196-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/182.js#L196-L200)

```diff
-   40267: (PP, JP) => {
-     function RP(PP) {
-       if (PP && "object" === typeof PP) {
-         var JP = PP.which || PP.keyCode || PP.charCode;
-         JP && (PP = JP)
+   42951: (tt, pt, ht) => {
+     ht.d(pt, {
+       b: () => Ut,
+       c: () => bt
+     });
+     var Lt = ht(41225),
+       Rt = ht(41267),
+       At = ht(42956);
+     class bt {
+       constructor() {
+         let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
+           pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
+           ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
+           Rt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
+         this.radius = tt, this.height = pt, this.radiusRange = ht, this.directionRandomizer = Rt, this._tempVector = Lt.s.Zero()
+       }
+ ... (76 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L293` → after: `L479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/182.js#L479) · [Before (L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/182.js#L293)

```diff
-   40574: (PP, JP, RP) => {
+   43090: (tt, pt, ht) => {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L297-L314` → after: `L483-L516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L483-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/182.js#L483-L516) · [Before (L297-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/182.js#L297-L314)

```diff
-     var AP = RP(71);
-     const fP = AP.useLayoutEffect;
-     const sP = function(PP) {
-       var JP = (0, AP.useRef)(PP);
-       return fP((function() {
-         JP.current = PP
-       })), JP
-     };
-     var SP = function(PP) {
-       var JP = sP(PP);
-       (0, AP.useEffect)((function() {
-         var PP = function(PP) {
-           var RP;
-           if (null != JP.current && (RP = JP.current(PP)), PP.defaultPrevented && (PP.returnValue = ""), "string" === typeof RP) return PP.returnValue = RP, RP
-         };
-         return window.addEventListener("beforeunload", PP),
- ... (2 more removed lines; see GitHub link above)
+     const Lt = .5 * (Math.sqrt(3) - 1),
+       Rt = (3 - Math.sqrt(3)) / 6,
+       At = 1 / 3,
+       bt = 1 / 6,
+       Ut = (Math.sqrt(5) - 1) / 4,
+       Gt = (5 - Math.sqrt(5)) / 20,
+       et = new Float32Array([1, 1, 0, -1, 1, 0, 1, -1, 0, -1, -1, 0, 1, 0, 1, -1, 0, 1, 1, 0, -1, -1, 0, -1, 0, 1, 1, 0, -1, 1, 0, 1, -1, 0, -1, -1]),
+       kt = new Float32Array([0, 1, 1, 1, 0, 1, 1, -1, 0, 1, -1, 1, 0, 1, -1, -1, 0, -1, 1, 1, 0, -1, 1, -1, 0, -1, -1, 1, 0, -1, -1, -1, 1, 0, 1, 1, 1, 0, 1, -1, 1, 0, -1, 1, 1, 0, -1, -1, -1, 0, 1, 1, -1, 0, 1, -1, -1, 0, -1, 1, -1, 0, -1, -1, 1, 1, 0, 1, 1, 1, 0, -1, 1, -1, 0,  … [truncated]
+     const mt = class {
+       constructor() {
+         let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Math.random;
+         const pt = "function" == typeof tt ? tt : function(tt) {
+           let pt = 0,
+             ht = 0,
+             Lt = 0,
+             Rt = 1;
+ ... (18 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L316` → after: `L518-L701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L518-L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/182.js#L518-L701) · [Before (L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/182.js#L316)

```diff
-       }), [])
+         }(tt);
+         this.p = function(tt) {
+           const pt = new Uint8Array(256);
+           for (let ht = 0; ht < 256; ht++) pt[ht] = ht;
+           for (let ht = 0; ht < 255; ht++) {
+             const Lt = ht + ~~(tt() * (256 - ht)),
+               Rt = pt[ht];
+             pt[ht] = pt[Lt], pt[Lt] = Rt
+           }
+           return pt
+         }(pt), this.perm = new Uint8Array(512), this.permMod12 = new Uint8Array(512);
+         for (let ht = 0; ht < 512; ht++) this.perm[ht] = this.p[255 & ht], this.permMod12[ht] = this.perm[ht] % 12
+       }
+       noise2D(tt, pt) {
+         const ht = this.permMod12,
+           At = this.perm;
+ ... (168 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/183.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/183.js` (39 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95)

#### 1. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L4-L17` → after: `L4-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L4-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/183.js#L4-L27) · [Before (L4-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/183.js#L4-L17)

```diff
-   10187: (PP, JP) => {
-     var RP = "trophy",
-       AP = [127942],
-       fP = "f091",
-       sP = "M144.3 0l224 0c26.5 0 48.1 21.8 47.1 48.2-.2 5.3-.4 10.6-.7 15.8l49.6 0c26.1 0 49.1 21.6 47.1 49.8-7.5 103.7-60.5 160.7-118 190.5-15.8 8.2-31.9 14.3-47.2 18.8-20.2 28.6-41.2 43.7-57.9 51.8l0 73.1 64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32s14 … [truncated]
-     JP.d = {
-       prefix: "fas",
-       iconName: RP,
-       icon: [512, 512, AP, fP, sP]
-     }, JP.e = JP.d
-   },
-   43850: (PP, JP, RP) => {
-     PP.exports = fP;
-     var AP = RP(467);
+   11412: (tt, pt, ht) => {
+     ht.d(pt, {
+       b: () => nt,
+       e: () => Pt,
+       h: () => gt
+     });
+     var Lt = ht(64),
+       Rt = ht(6450),
+       At = ht(1345),
+       bt = ht(1760),
+       Ut = ht(26),
+       Gt = ht(5803),
+       et = ht(2951),
+       kt = ht(752),
+       mt = ht(2391),
+       Tt = ht(2444),
+ ... (8 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L19-L61` → after: `L29-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L29-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/183.js#L29-L30) · [Before (L19-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/183.js#L19-L61)

```diff
-     function fP(PP, JP) {
-       if (!(this instanceof fP)) return new fP(PP, JP);
-       var RP = AP.create();
-       AP.add(RP, PP, JP), this.base = AP.min(AP.create(), PP, RP), this.vec = AP.clone(JP), this.max = AP.max(AP.create(), PP, RP), this.mag = AP.length(this.vec)
-     }
-     var sP = fP.prototype;
-     sP.width = function() {
-       return this.vec[0]
-     }, sP.height = function() {
-       return this.vec[1]
-     }, sP.depth = function() {
-       return this.vec[2]
-     }, sP.x0 = function() {
-       return this.base[0]
-     }, sP.y0 = function() {
-       return this.base[1]
- ... (27 more removed lines; see GitHub link above)
+     function Qt(tt) {
+       return (0, ot.u)(tt, kt.m, ot.c, ot.g, ot.i)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L63-L81` → after: `L32-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L32-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/183.js#L32-L96) · [Before (L63-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/183.js#L63-L81)

```diff
-   },
-   43844: PP => {
-     PP.exports = function(PP, JP, RP, AP, fP, sP) {
-       var SP = +JP[0],
-         GP = +JP[1],
-         lP = +JP[2],
-         wP = +RP[0],
-         IP = +RP[1],
-         gP = +RP[2],
-         jP = Math.sqrt(wP * wP + IP * IP + gP * gP);
-       if (0 === jP) throw new Error("Can't raycast along a zero vector");
-       return function(PP, JP, RP, AP, fP, sP, SP, GP, lP, wP) {
-         for (var IP = 0, gP = Math.floor, jP = 0 | gP(JP), vP = 0 | gP(RP), yP = 0 | gP(AP), zP = fP > 0 ? 1 : -1, pP = sP > 0 ? 1 : -1, xP = SP > 0 ? 1 : -1, LP = Math.abs(1 / fP), HP = Math.abs(1 / sP), ZP = Math.abs(1 / SP), nP = LP < 1 / 0 ? LP * (zP > 0 ? jP + 1 - JP : JP -  … [truncated]
-           var aP = PP(jP, vP, yP);
-           if (aP) return lP && (lP[0] = JP + IP * fP, lP[1] = RP + IP * sP, lP[2] = AP + IP * SP), wP && (wP[0] = wP[1] = wP[2] = 0, 0 === hP && (wP[0] = -zP), 1 === hP && (wP[1] = -pP), 2 === hP && (wP[2] = -xP)), aP;
-           nP < DP ? nP < TP ? (jP += zP, IP = nP, nP += LP, hP = 0) : (yP += xP, IP = TP, TP += ZP, hP = 2) : DP < TP ? (vP += pP, IP = DP, DP += HP, hP = 1) : (yP += xP, IP = TP, TP += ZP, hP = 2)
- ... (3 more removed lines; see GitHub link above)
+ 
+     function Yt(tt) {
+       let {
+         slots: pt,
+         highlightedSlotIdx: ht,
+         centreLabel: Lt,
+         onSelect: Rt
+       } = tt;
+       const {
+         t: At
+       } = (0, Ot.A)();
+       return (0, It.jsxs)("div", {
+         className: "EmoteWheel",
+         style: {
+           width: 2 * ot.r + "rem",
+           height: 2 * ot.r + "rem"
+ ... (49 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L83-L96` → after: `L98-L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L98-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/183.js#L98-L147) · [Before (L83-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/183.js#L83-L96)

```diff
-   },
-   43833: (PP, JP, RP) => {
-     RP.d(JP, {
-       d: () => AP
-     });
-     class AP {
-       constructor() {
-         let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
-           JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 10;
-         this.A_ = !1, this.f_ = !1, this.Ep = 30, this.Z2 = 0, this.S_ = 100, this.yx = !1, this.fullscreen = !1, this.nH = function(PP) {}, this.l_ = function(PP, JP, RP) {}, this.qg = function() {}, this.ZH = function() {}, this.j_ = function() {}, this.onFullscreenChanged = fu … [truncated]
-           function(PP) {
-             if ("loading" === document.readyState) {
-               var JP = () => {
-                 document.removeEventListener("readystatechange", JP), PP()
+     var Bt = ht(11419),
+       Dt = ht(11424),
+       Mt = ht(11316),
+       Ct = ht(11428),
+       jt = ht(4198),
+       lt = ht(11433),
+       Xt = ht(11436),
+       st = ht(11442),
+       dt = ht(2792);
+ 
+     function Wt(tt, pt) {
+       const [ht, Rt] = (0, Lt.useState)(!1), [At, bt] = (0, Lt.useState)(!1), [Ut, Gt] = (0, Lt.useState)(null), [et, kt] = (0, Lt.useState)(0), mt = (0, Lt.useRef)(null), Tt = (0, Lt.useRef)(tt);
+       Tt.current = tt;
+       const Ot = (0, Lt.useRef)(pt);
+       Ot.current = pt;
+       const ft = (0, Lt.useCallback)((() => {
+ ... (34 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L98-L156` → after: `L149-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L149-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/183.js#L149-L167) · [Before (L98-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/183.js#L98-L156)

```diff
-               document.addEventListener("readystatechange", JP)
-             } else setTimeout(PP, 0)
-           }((() => {
-             ! function(PP) {
-               var JP = PP._data,
-                 RP = JP.nowObject.now();
-               JP.lastTickStarted = RP, JP.lastFrameStarted = RP, JP.lastRenderStarted = RP, JP.frameCB = () => function(PP) {
-                 var JP = PP._data;
-                 requestAnimationFrame(JP.frameCB), GP(PP);
-                 var RP = JP.nowObject.now(),
-                   AP = RP - JP.lastFrameStarted;
-                 if (JP.lastFrameStarted = RP, PP.Z2 > 0) {
-                   JP.renderAccum += AP;
-                   var fP = 1e3 / PP.Z2;
-                   if (JP.renderAccum < fP) return;
-                   JP.renderAccum -= fP, JP.renderAccum > fP && (JP.renderAccum = fP)
- ... (43 more removed lines; see GitHub link above)
+               mt.current = () => {
+                 ft(), ht(), ot()
+               }, bt(pt), Gt(tt), kt = (0, Xt.d)((() => {
+                 At = setTimeout((() => {
+                   ht(), Kt("with its highlight")
+                 }), 150)
+               }))
+             }))
+           };
+         return it((() => {
+           Rt(!0), bt(pt), kt = (0, Xt.d)((() => {
+             bt(!1), (0, Xt.e)(function(tt) {
+               return tt.flatMap((tt => {
+                 const pt = null !== tt ? (0, qt.h)("emote", tt) : null;
+                 return null !== pt ? [pt] : []
+               }))
+ ... (3 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L162-L163` → after: `L184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/183.js#L184) · [Before (L162-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/183.js#L162-L163)

```diff
-       let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 10;
-       this.nowObject = performance || Date, this.pollTime = PP, this.renderAccum = 0, this.lastTickStarted = 0, this.lastFrameStarted = 0, this.lastRenderStarted = 0, this.avgTickTime = 2, this.frameCB = null, this.intervalCB = null, this.intervalID = -1
+       return null !== ut
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L168-L173` → after: `L187-L192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L187-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/183.js#L187-L192) · [Before (L168-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/183.js#L168-L173)

```diff
-     function GP(PP) {
-       for (var JP = PP._data, RP = 1e3 / PP.Ep, AP = JP.nowObject.now() + SP, fP = 0; JP.nowObject.now() >= JP.lastTickStarted + RP && JP.nowObject.now() < AP && ++fP <= sP;) PP.nH(RP), JP.lastTickStarted += RP;
-       var GP = 5 * (RP + 5),
-         lP = JP.nowObject.now();
-       if (lP - JP.lastTickStarted > GP)
-         for (; lP >= JP.lastTickStarted + RP;) JP.lastTickStarted += RP
+     function gt() {
+       return "pad" === ut
+     }
+ 
+     function Ft() {
+       return "inGame" === rt.b.get("gameState") && !(0, ft.q)()
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L176` → after: `L354-L364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L354-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/183.js#L354-L364) · [Before (L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/183.js#L176)

```diff
-   42694: (PP, JP, RP) => {
+   11358: (tt, pt, ht) => {
+     ht.d(pt, {
+       b: () => bt,
+       c: () => At
+     });
+     var Lt = ht(2370);
+     const Rt = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
+       At = tt => "string" === typeof tt.icon && "" !== tt.icon && "string" === typeof tt.keycode && Rt.test(tt.keycode),
+       bt = tt => "Space" === tt ? "_" : Lt.g[tt]
+   },
+   11419: (tt, pt, ht) => {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L180-L216` → after: `L368-L371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L368-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/183.js#L368-L371) · [Before (L180-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/183.js#L180-L216)

```diff
-     var AP = RP(42702);
-     const fP = (PP, JP, RP) => PP ? PP.getClassName && "Mesh" === PP.getClassName() ? null : !PP.getClassName || "SubMesh" !== PP.getClassName() && "PhysicsBody" !== PP.getClassName() ? PP.clone ? PP.clone() : Array.isArray(PP) ? PP.slice() : RP && "object" === typeof PP ? {
-       ...PP
-     } : null : PP.clone(JP) : null;
-     class sP {
-       static DeepCopy(PP, JP, RP, sP) {
-         let SP = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
-         const GP = function(PP) {
-           const JP = [];
-           do {
-             const RP = Object.getOwnPropertyNames(PP);
-             for (const PP of RP) - 1 === JP.indexOf(PP) && JP.push(PP)
-           } while (PP = Object.getPrototypeOf(PP));
-           return JP
-         }(PP);
-         for (const wP of GP) {
- ... (21 more removed lines; see GitHub link above)
+     var Lt = ht(22);
+ 
+     function Rt() {
+       return !Lt.b.get("isTouchScreen") && null !== document.pointerLockElement
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L219` → after: `L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/183.js#L374) · [Before (L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/183.js#L219)

```diff
-   42743: (PP, JP, RP) => {
+   11436: (tt, pt, ht) => {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L223-L224` → after: `L380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/183.js#L380) · [Before (L223-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/183.js#L223-L224)

```diff
-       j: () => SP,
-       k: () => GP
+       j: () => ft
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L226-L233` → after: `L382-L408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L382-L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/183.js#L382-L408) · [Before (L226-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/183.js#L226-L233)

```diff
-     var AP = RP(41088);
-     class fP {
-       constructor(PP, JP, RP) {
-         this.gradient = PP, this.color1 = JP, this.color2 = RP
-       }
-       getColorToRef(PP) {
-         this.color2 ? AP.g.LerpToRef(this.color1, this.color2, Math.random(), PP) : PP.Wk(this.color1)
-       }
+     var Lt = ht(64),
+       Rt = ht(3945),
+       At = ht(26),
+       bt = ht(22),
+       Ut = ht(11442),
+       Gt = ht(11433),
+       et = ht(886);
+     const kt = 2e3,
+       mt = 2,
+       Tt = 8;
+ 
+     function Ot(tt, pt) {
+       let {
+         lowPriority: ht = !1
+       } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+       const Lt = tt.map((tt => {
+ ... (11 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L235-L237` → after: `L410-L418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L410-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/183.js#L410-L418) · [Before (L235-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/183.js#L235-L237)

```diff
-     class sP {
-       constructor(PP, JP) {
-         this.gradient = PP, this.color = JP
+ 
+     function rt(tt) {
+       let pt = 0,
+         ht = 0;
+       const Lt = () => {
+         pt++, pt > mt ? tt() : ht = requestAnimationFrame(Lt)
+       };
+       return ht = requestAnimationFrame(Lt), () => {
+         cancelAnimationFrame(ht)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L240-L245` → after: `L421-L433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L421-L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/183.js#L421-L433) · [Before (L240-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/183.js#L240-L245)

```diff
-     class SP {
-       constructor(PP, JP, RP) {
-         this.gradient = PP, this.factor1 = JP, this.factor2 = RP
-       }
-       getFactor() {
-         return void 0 === this.factor2 || this.factor2 === this.factor1 ? this.factor1 : this.factor1 + (this.factor2 - this.factor1) * Math.random()
+ 
+     function ft(tt, pt) {
+       let ht, Lt = !1,
+         Rt = () => {};
+       const At = () => {
+         if (Lt) return;
+         const bt = tt.pollMsUntilIdle();
+         bt > 0 ? ht = setTimeout(At, bt) : Rt = (0, et.e)((ht => {
+           Lt || (ht.timeRemaining() < Tt || tt.pollMsUntilIdle() > 0 ? At() : pt())
+         }))
+       };
+       return At(), () => {
+         Lt = !0, clearTimeout(ht), Rt()
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L248-L256` → after: `L436-L497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L436-L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/183.js#L436-L497) · [Before (L248-L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/183.js#L248-L256)

```diff
-     class GP {
-       static GetCurrentGradient(PP, JP, RP) {
-         if (JP[0].gradient > PP) return void RP(JP[0], JP[0], 1);
-         for (let fP = 0; fP < JP.length - 1; fP++) {
-           const AP = JP[fP],
-             sP = JP[fP + 1];
-           if (PP >= AP.gradient && PP <= sP.gradient) {
-             return void RP(AP, sP, (PP - AP.gradient) / (sP.gradient - AP.gradient))
-           }
+ 
+     function Kt(tt, pt) {
+       let {
+         drawsOnShow: ht = !1
+       } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+       const et = (0, Rt.j)(),
+         [kt, mt] = (0, Lt.useState)((() => et.shown || !ht && bt.b.get("isAppSkipped")));
+       return (0, Lt.useEffect)((() => {
+         if (kt) return;
+         let Lt, Rt = !1,
+           Tt = () => {},
+           Ot = performance.now(),
+           Kt = () => {},
+           it = !ht,
+           qt = null,
+           ot = null,
+ ... (46 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L258-L260` → after: `L499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/183.js#L499) · [Before (L258-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/183.js#L258-L260)

```diff
-         const AP = JP.length - 1;
-         RP(JP[AP], JP[AP], 1)
-       }
+       }), []), !kt
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L263` → after: `L502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/183.js#L502) · [Before (L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/183.js#L263)

```diff
-   42702: (PP, JP, RP) => {
+   11415: (tt, pt, ht) => {
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L265` → after: `L504-L515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L504-L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/183.js#L504-L515) · [Before (L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/183.js#L265)

```diff
-       e: () => AP
+       A: () => Tt,
+       E: () => Ot,
+       b: () => At,
+       c: () => Ut,
+       g: () => et,
+       i: () => Gt,
+       l: () => bt,
+       p: () => Rt,
+       r: () => Lt,
+       u: () => rt,
+       v: () => mt,
+       y: () => kt
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L267-L317` → after: `L517-L537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L517-L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/183.js#L517-L537) · [Before (L267-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/183.js#L267-L317)

```diff
-     class AP {
-       static _CheckLimit(PP, JP) {
-         let RP = AP._LogLimitOutputs[PP];
-         return RP ? RP.current++ : (RP = {
-           limit: JP,
-           current: 1
-         }, AP._LogLimitOutputs[PP] = RP), RP.current <= RP.limit
-       }
-       static _GenerateLimitMessage(PP) {
-         let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
-         const RP = AP._LogLimitOutputs[PP];
-         if (!RP || !AP.MessageLimitReached) return;
-         const fP = this._Levels[JP];
-         RP.current === RP.limit && AP[fP.name](AP.MessageLimitReached.replace(/%LIMIT%/g, "" + RP.limit).replace(/%TYPE%/g, fP.name ?? ""))
-       }
-       static _AddLogEntry(PP) {
- ... (35 more removed lines; see GitHub link above)
+     const Lt = 14,
+       Rt = 6,
+       At = (Lt + Rt) / 2,
+       bt = 200,
+       Ut = bt / 2,
+       Gt = bt / 2 - 1,
+       et = Rt / Lt * (bt / 2),
+       kt = (tt, pt) => -Math.PI / 2 + 2 * tt * Math.PI / pt,
+       mt = (tt, pt, ht) => {
+         const Lt = 2 * Math.PI / ht;
+         return (Math.round((Math.atan2(pt, tt) + Math.PI / 2) / Lt) % ht + ht) % ht
+       },
+       Tt = .5,
+       Ot = (tt, pt, ht) => Math.hypot(tt.x, tt.y) < Tt ? ht : mt(tt.x, tt.y, pt),
+       rt = (tt, pt, ht, Lt, Rt) => {
+         const At = Math.PI / pt,
+ ... (5 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L334` → after: `L556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/183.js#L556) · [Before (L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/183.js#L334)

```diff
-   42752: (PP, JP, RP) => {
+   11349: (tt, pt, ht) => {
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L336` → after: `L558-L561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L558-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/183.js#L558-L561) · [Before (L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/183.js#L336)

```diff
-       b: () => SP
+       b: () => At,
+       e: () => bt,
+       g: () => Ut,
+       h: () => Rt
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L338-L350` → after: `L563-L597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L563-L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/183.js#L563-L597) · [Before (L338-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/183.js#L338-L350)

```diff
-     var AP = RP(40968),
-       fP = RP(41003),
-       sP = RP(42694);
-     class SP {
-       constructor() {
-         this.direction1 = new AP.s(0, 1, 0), this.direction2 = new AP.s(0, 1, 0), this.minEmitBox = new AP.s(-.5, -.5, -.5), this.maxEmitBox = new AP.s(.5, .5, .5)
-       }
-       startDirectionFunction(PP, JP, RP, sP) {
-         const SP = (0, fP.RandomRange)(this.direction1.x, this.direction2.x),
-           GP = (0, fP.RandomRange)(this.direction1.y, this.direction2.y),
-           lP = (0, fP.RandomRange)(this.direction1.z, this.direction2.z);
-         if (sP) return JP.x = SP, JP.y = GP, void(JP.z = lP);
-         AP.s.TransformNormalFromFloatsToRef(SP, GP, lP, PP, JP)
+     var Lt = ht(11358);
+     const Rt = tt => {
+         const pt = [];
+         tt.holdingGun && pt.push({
+           kind: "reload"
+         }), tt.touchscreenActionButton && pt.push({
+           kind: "touchButton",
+           label: tt.touchscreenActionButton
+         });
+         for (const At of null !== (ht = null === (Rt = tt.customButtons) || void 0 === Rt ? void 0 : Rt.filter(Lt.c)) && void 0 !== ht ? ht : []) {
+           var ht, Rt;
+           pt.push({
+             kind: "customButton",
+             id: At.id,
+             icon: At.icon,
+             description: At.description
+ ... (19 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L352-L357` → after: `L599-L627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L599-L627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/183.js#L599-L627) · [Before (L352-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/183.js#L352-L357)

```diff
-       startPositionFunction(PP, JP, RP, sP) {
-         const SP = (0, fP.RandomRange)(this.minEmitBox.x, this.maxEmitBox.x),
-           GP = (0, fP.RandomRange)(this.minEmitBox.y, this.maxEmitBox.y),
-           lP = (0, fP.RandomRange)(this.minEmitBox.z, this.maxEmitBox.z);
-         if (sP) return JP.x = SP, JP.y = GP, void(JP.z = lP);
-         AP.s.TransformCoordinatesFromFloatsToRef(SP, GP, lP, PP, JP)
+   },
+   11345: (tt, pt, ht) => {
+     ht.d(pt, {
+       c: () => kt,
+       d: () => Ot,
+       f: () => mt,
+       g: () => rt
+     });
+     var Lt = ht(64),
+       Rt = ht(26),
+       At = ht(1760),
+       bt = ht(11349),
+       Ut = ht(11360);
+     let Gt = null;
+     const et = () => Gt,
+       kt = tt => {
+ ... (13 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L359-L361` → after: `L629-L678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L629-L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/183.js#L629-L678) · [Before (L359-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/183.js#L359-L361)

```diff
-       clone() {
-         const PP = new SP;
-         return sP.b.DeepCopy(this, PP), PP
+   },
+   11360: (tt, pt, ht) => {
+     ht.d(pt, {
+       e: () => At,
+       f: () => Lt,
+       h: () => Rt,
+       k: () => Ut,
+       l: () => Gt,
+       m: () => et,
+       p: () => bt
+     });
+     const Lt = "controllerActionHintChanged",
+       Rt = "controllerActionWheelHintChanged",
+       At = "controllerOpenChat",
+       bt = "controllerSneakToggledChanged",
+       Ut = "controllerAttackLatchedChanged",
+ ... (34 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L363-L364` → after: `L680-L714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L680-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/183.js#L680-L714) · [Before (L363-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/183.js#L363-L364)

```diff
-       applyToShader(PP) {
-         PP.setVector3("direction1", this.direction1), PP.setVector3("direction2", this.direction2), PP.setVector3("minEmitBox", this.minEmitBox), PP.setVector3("maxEmitBox", this.maxEmitBox)
+   },
+   11286: (tt, pt, ht) => {
+     ht.d(pt, {
+       c: () => Tt,
+       f: () => Ut,
+       g: () => Gt,
+       j: () => bt,
+       n: () => At,
+       p: () => kt,
+       s: () => mt
+     });
+     let Lt = null;
+     const Rt = new Set,
+       At = tt => (Lt = tt, () => {
+         if (Lt === tt) {
+           Lt = null;
+ ... (19 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L366-L367` → after: `L716-L739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L716-L739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/183.js#L716-L739) · [Before (L366-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/183.js#L366-L367)

```diff
-       buildUniformLayout(PP) {
-         PP.addUniform("direction1", 3), PP.addUniform("direction2", 3), PP.addUniform("minEmitBox", 3), PP.addUniform("maxEmitBox", 3)
+   },
+   11300: (tt, pt, ht) => {
+     ht.d(pt, {
+       b: () => At,
+       f: () => bt
+     });
+     var Lt = ht(64);
+     const Rt = new WeakMap,
+       At = tt => {
+         var pt, ht;
+         return null !== (pt = null === (ht = Rt.get(tt)) || void 0 === ht ? void 0 : ht.current) && void 0 !== pt ? pt : null
+       },
+       bt = (tt, pt) => {
+         const ht = (0, Lt.useRef)(pt);
+         ht.current = pt;
+         const At = (0, Lt.useRef)(null);
+ ... (8 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L369-L370` → after: `L741-L774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L741-L774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/183.js#L741-L774) · [Before (L369-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/183.js#L369-L370)

```diff
-       getEffectDefines() {
-         return "#define BOXEMITTER"
+   },
+   11457: (tt, pt, ht) => {
+     ht.d(pt, {
+       b: () => Ut,
+       e: () => et,
+       g: () => mt,
+       h: () => kt,
+       i: () => Gt,
+       l: () => Ot
+     });
+     var Lt = ht(26),
+       Rt = ht(2385),
+       At = ht(1716),
+       bt = ht(1702);
+     const Ut = tt => {
+         var pt, ht;
+ ... (18 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L372-L373` → after: `L776-L875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L776-L875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/183.js#L776-L875) · [Before (L372-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/183.js#L372-L373)

```diff
-       getClassName() {
-         return "BoxParticleEmitter"
+   },
+   10790: (tt, pt, ht) => {
+     ht.d(pt, {
+       e: () => bt,
+       h: () => Gt,
+       j: () => At
+     });
+     const Lt = (tt, pt) => {
+         var ht, Lt;
+         return null !== (ht = tt && (null === (Lt = Object.getOwnPropertyDescriptor(tt, pt)) || void 0 === Lt ? void 0 : Lt.get)) && void 0 !== ht ? ht : null
+       },
+       Rt = tt => {
+         const pt = tt.vendorName;
+         return "string" === typeof pt ? pt : void 0
+       },
+       At = tt => {
+ ... (84 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L375-L377` → after: `L877-L896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L877-L896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/183.js#L877-L896) · [Before (L375-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/183.js#L375-L377)

```diff
-       serialize() {
-         const PP = {};
-         return PP.type = this.getClassName(), PP.direction1 = this.direction1.sGP(), PP.direction2 = this.direction2.sGP(), PP.minEmitBox = this.minEmitBox.sGP(), PP.maxEmitBox = this.maxEmitBox.sGP(), PP
+   },
+   11428: (tt, pt, ht) => {
+     ht.d(pt, {
+       b: () => Rt,
+       d: () => bt,
+       g: () => At,
+       k: () => Lt,
+       o: () => Ut,
+       s: () => et,
+       t: () => kt
+     });
+     const Lt = "controllerActionWheelOpen",
+       Rt = "controllerActionWheelAim",
+       At = "controllerActionWheelCommit",
+       bt = "controllerActionWheelClose",
+       Ut = "controllerActionWheelPick";
+ ... (4 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L379-L380` → after: `L898-L926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L898-L926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/183.js#L898-L926) · [Before (L379-L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/183.js#L379-L380)

```diff
-       parse(PP) {
-         AP.s.FromArrayToRef(PP.direction1, 0, this.direction1), AP.s.FromArrayToRef(PP.direction2, 0, this.direction2), AP.s.FromArrayToRef(PP.minEmitBox, 0, this.minEmitBox), AP.s.FromArrayToRef(PP.maxEmitBox, 0, this.maxEmitBox)
+   },
+   11424: (tt, pt, ht) => {
+     ht.d(pt, {
+       e: () => At,
+       i: () => Rt
+     });
+     let Lt = 0;
+     const Rt = () => {
+         Lt++
+       },
+       At = () => Lt
+   },
+   11316: (tt, pt, ht) => {
+     ht.d(pt, {
+       d: () => Gt,
+       h: () => Rt,
+ ... (13 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L384` → after: `L929-L936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L929-L936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/183.js#L929-L936) · [Before (L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/183.js#L384)

```diff
-   42688: (PP, JP, RP) => {
+   11446: (tt, pt, ht) => {
+     function Lt(tt, pt) {
+       return 0 === tt.length ? 0 : tt[Math.min(tt.length - 1, Math.floor(pt * tt.length))]
+     }
+ 
+     function Rt(tt) {
+       return tt.toFixed(1)
+     }
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L389-L436` → after: `L949-L959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L949-L959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/183.js#L949-L959) · [Before (L389-L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/183.js#L389-L436)

```diff
-     var AP = RP(40968),
-       fP = RP(41003),
-       sP = RP(42694);
-     class SP {
-       constructor() {
-         let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
-           JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
-           RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
-           fP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
-         this.radius = PP, this.height = JP, this.radiusRange = RP, this.directionRandomizer = fP, this._tempVector = AP.s.Zero()
-       }
-       startDirectionFunction(PP, JP, RP, sP, SP) {
-         RP.position.subtractToRef(PP.getTranslation(), this._tempVector), this._tempVector.normalize(), AP.s.TransformNormalToRef(this._tempVector, SP, this._tempVector);
-         const GP = (0, fP.RandomRange)(-this.directionRandomizer / 2, this.directionRandomizer / 2);
-         let lP = Math.atan2(this._tempVector.x, this._tempVector.z);
-         lP += (0, fP.RandomRange)(-Math.PI / 2, Math.PI / 2) * this.directionRandomizer, this._tempVector.y = GP, this._tempVector.x = Math.sin(lP), this._tempVector.z = Math.cos(lP), this._tempVector.normalize(), sP ? JP.Wk(this._tempVector) : AP.s.TransformNormalFromFloatsToRef … [truncated]
- ... (32 more removed lines; see GitHub link above)
+     var Lt = ht(26),
+       Rt = ht(11446),
+       At = ht(2792);
+     const bt = 40;
+     let Ut = !1,
+       Gt = 0;
+ 
+     function et() {
+       let tt = 0;
+       return pt => {
+         tt >= bt || (tt++, (0, At.j)("frame", `${pt} at ${(0,Rt.c)(performance.now())} ms${tt===bt?" (last of these lines)":""}`))
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L439-L476` → after: `L962-L991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L962-L991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/183.js#L962-L991) · [Before (L439-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/183.js#L439-L476)

```diff
-     class GP extends SP {
-       constructor() {
-         let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
-           JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
-           RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
-           fP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new AP.s(0, 1, 0),
-           sP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new AP.s(0, 1, 0);
-         super(PP, JP, RP), this.direction1 = fP, this.direction2 = sP
-       }
-       startDirectionFunction(PP, JP, RP, sP) {
-         const SP = (0, fP.RandomRange)(this.direction1.x, this.direction2.x),
-           GP = (0, fP.RandomRange)(this.direction1.y, this.direction2.y),
-           lP = (0, fP.RandomRange)(this.direction1.z, this.direction2.z);
-         sP ? JP.nAP(SP, GP, lP) : AP.s.TransformNormalFromFloatsToRef(SP, GP, lP, PP, JP)
-       }
-       clone() {
- ... (22 more removed lines; see GitHub link above)
+ 
+     function kt() {
+       if (Gt = 0, Ut) return;
+       Ut = !0;
+       const tt = et();
+       Lt.m.subscribe("cameraZoomSet", (pt => {
+         0 === Gt && pt > 0 ? tt(`zoom left first person (to ${pt.toFixed(1)})`) : Gt > 0 && 0 === pt && tt("zoom back to first person"), Gt = pt
+       }));
+       const pt = et(),
+         ht = {
+           requestEmoteWheelHoldOpen: "held key",
+           requestToggleEmoteWheel: "toggle",
+           requestEmoteWheelPadOpen: "pad",
+           requestEmoteRepeatLast: "pad tap, or the last emote"
+         };
+       for (const [Rt, At] of Object.entries(ht)) Lt.m.subscribe(Rt, (() => {
+ ... (14 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L479` → after: `L994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/183.js#L994) · [Before (L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/183.js#L479)

```diff
-   42842: (PP, JP, RP) => {
+   11433: (tt, pt, ht) => {
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L481` → after: `L996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/183.js#L996) · [Before (L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/183.js#L481)

```diff
-       b: () => gP
+       d: () => Tt
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L483-L508` → after: `L998-L1030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L998-L1030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/183.js#L998-L1030) · [Before (L483-L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/183.js#L483-L508)

```diff
-     const AP = .5 * (Math.sqrt(3) - 1),
-       fP = (3 - Math.sqrt(3)) / 6,
-       sP = 1 / 3,
-       SP = 1 / 6,
-       GP = (Math.sqrt(5) - 1) / 4,
-       lP = (5 - Math.sqrt(5)) / 20,
-       wP = new Float32Array([1, 1, 0, -1, 1, 0, 1, -1, 0, -1, -1, 0, 1, 0, 1, -1, 0, 1, 1, 0, -1, -1, 0, -1, 0, 1, 1, 0, -1, 1, 0, 1, -1, 0, -1, -1]),
-       IP = new Float32Array([0, 1, 1, 1, 0, 1, 1, -1, 0, 1, -1, 1, 0, 1, -1, -1, 0, -1, 1, 1, 0, -1, 1, -1, 0, -1, -1, 1, 0, -1, -1, -1, 1, 0, 1, 1, 1, 0, 1, -1, 1, 0, -1, 1, 1, 0, -1, -1, -1, 0, 1, 1, -1, 0, 1, -1, -1, 0, -1, 1, -1, 0, -1, -1, 1, 1, 0, 1, 1, 1, 0, -1, 1, -1, 0,  … [truncated]
-     const gP = class {
-       constructor() {
-         let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Math.random;
-         const JP = "function" == typeof PP ? PP : function(PP) {
-           let JP = 0,
-             RP = 0,
-             AP = 0,
-             fP = 1;
- ... (10 more removed lines; see GitHub link above)
+     var Lt = ht(1516),
+       Rt = ht(2178),
+       At = ht(10790),
+       bt = ht(1734),
+       Ut = ht(10795);
+     const Gt = 2e3,
+       et = 300,
+       kt = .25,
+       mt = ["keydown", "keyup", "pointermove", "pointerdown", "pointerup", "pointercancel", "touchstart", "touchmove", "wheel"];
+ 
+     function Tt() {
+       let tt = performance.now();
+       const pt = new Set,
+         ht = new Set,
+         Tt = Lt => {
+           tt = performance.now(), Lt instanceof KeyboardEvent ? "keyup" === Lt.type ? ("Meta" === Lt.key && pt.clear(), pt.delete(Lt.code)) : Lt.metaKey || pt.add(Lt.code) : "pointerdown" === Lt.type ? ht.add(Lt.pointerId) : "pointerup" !== Lt.type && "pointercancel" !== Lt.type  … [truncated]
+ ... (17 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L510-L616` → after: `L1032-L1046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R1032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L1032-L1046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/183.js#L1032-L1046) · [Before (L510-L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/183.js#L510-L616)

```diff
-           }();
-           JP = sP(" "), RP = sP(" "), AP = sP(" "), JP -= sP(PP), JP < 0 && (JP += 1);
-           RP -= sP(PP), RP < 0 && (RP += 1);
-           AP -= sP(PP), AP < 0 && (AP += 1);
-           return function() {
-             const PP = 2091639 * JP + 2.3283064365386963e-10 * fP;
-             return JP = RP, RP = AP, AP = PP - (fP = 0 | PP)
-           }
-         }(PP);
-         this.p = function(PP) {
-           const JP = new Uint8Array(256);
-           for (let RP = 0; RP < 256; RP++) JP[RP] = RP;
-           for (let RP = 0; RP < 255; RP++) {
-             const AP = RP + ~~(PP() * (256 - RP)),
-               fP = JP[RP];
-             JP[RP] = JP[AP], JP[AP] = fP
- ... (91 more removed lines; see GitHub link above)
+             for (const pt of tt) {
+               if (!pt) continue;
+               const tt = (0, At.j)(pt),
+                 ht = (0, bt.c)(tt) ? (0, Ut.d)(tt) : tt,
+                 Lt = "standard" === ht.mapping ? ht.axes.slice(0, 4) : [];
+               if (ht.buttons.some((tt => tt.pressed)) || Lt.some((tt => Math.abs(tt) > kt))) return !0
+             }
+             return !1
+           }()) && (tt = mt), Math.max(0, tt + ((0, Lt.j)() ? et : Gt) - mt)
+         },
+         stop: () => {
+           for (const tt of mt) window.removeEventListener(tt, Tt, {
+             capture: !0
+           });
+           window.removeEventListener("blur", Ot)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L620-L700` → after: `L1049-L1067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R1049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L1049-L1067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/183.js#L1049-L1067) · [Before (L620-L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/183.js#L620-L700)

```diff
-       noise4D(PP, JP, RP, AP) {
-         const fP = this.perm;
-         let sP, SP, wP, gP, jP;
-         const vP = (PP + JP + RP + AP) * GP,
-           yP = Math.floor(PP + vP),
-           zP = Math.floor(JP + vP),
-           pP = Math.floor(RP + vP),
-           xP = Math.floor(AP + vP),
-           LP = (yP + zP + pP + xP) * lP,
-           HP = PP - (yP - LP),
-           ZP = JP - (zP - LP),
-           nP = RP - (pP - LP),
-           DP = AP - (xP - LP);
-         let TP = 0,
-           hP = 0,
-           aP = 0,
- ... (65 more removed lines; see GitHub link above)
+     }
+   },
+   11387: (tt, pt, ht) => {
+     ht.d(pt, {
+       e: () => bt
+     });
+     var Lt = ht(11389),
+       Rt = ht(723),
+       At = ht(781);
+ 
+     function bt(tt) {
+       var pt, ht;
+       if ((0, Rt.I)(tt)) return !0;
+       const bt = null !== (pt = null === (ht = At.siteUsedData[At.siteUsed]) || void 0 === ht ? void 0 : ht.adConfig.showRewardedAds) && void 0 !== pt && pt;
+       for (const Rt in tt) {
+         const pt = tt[Rt];
+ ... (3 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L703` → after: `L1071-L1072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R1071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L1071-L1072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/183.js#L1071-L1072) · [Before (L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/183.js#L703)

```diff
-   }
+   },
+   11449: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/184.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/184.js` (295 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533)

#### 1. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L4)

```diff
-   11222: (PP, JP, RP) => {
+   11514: (tt, pt, ht) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L8-L11)

```diff
-     var AP = RP(16),
-       fP = RP(1442),
-       sP = RP(7075),
-       SP = RP(1536);
+     var Lt = ht(22),
+       Rt = ht(1418),
+       At = ht(7327),
+       bt = ht(1504);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L21` → after: `L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L21) · [Before (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L21)

```diff
-       } = (0, AP.q)(["clientEscMenuOptions"]);
+       } = (0, Lt.l)(["clientEscMenuOptions"]);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L26` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L26) · [Before (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L26)

```diff
-           AP.e.setClientEscMenuOptions({
+           Lt.b.setClientEscMenuOptions({
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L35` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L35) · [Before (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L35)

```diff
-   11213: (PP, JP, RP) => {
+   11501: (tt, pt, ht) => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L37-L38` → after: `L37-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L37-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L37-L38) · [Before (L37-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L37-L38)

```diff
-       e: () => KR,
-       f: () => dR
+       c: () => wh,
+       e: () => Nh
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L40-L44` → after: `L40-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L40-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L40-L44) · [Before (L40-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L40-L44)

```diff
-     var AP = RP(1442),
-       fP = RP(71),
-       sP = RP(2378),
-       SP = RP(2383),
-       GP = RP(1337),
+     var Lt = ht(1418),
+       Rt = ht(64),
+       At = ht(2363),
+       bt = ht(2370),
+       Ut = ht(1330),
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L46-L58` → after: `L46-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L46-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L46-L58) · [Before (L46-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L46-L58)

```diff
-       wP = RP(1784),
-       IP = RP(16),
-       gP = RP(115),
-       jP = RP(805),
-       vP = RP(7075),
-       yP = RP(3867),
-       zP = RP(948),
-       pP = RP(2389),
-       xP = RP(2392),
-       LP = RP(11218),
-       HP = RP(11222),
-       ZP = RP(445),
-       nP = RP(1536);
+       et = ht(1762),
+       kt = ht(22),
+       mt = ht(97),
+       Tt = ht(764),
+       Ot = ht(7327),
+       rt = ht(3941),
+       ft = ht(914),
+       Kt = ht(2376),
+       it = ht(2378),
+       qt = ht(11506),
+       ot = ht(11514),
+       It = ht(424),
+       Qt = ht(1504);
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L64-L73` → after: `L64-L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L64-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L64-L73) · [Before (L64-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L64-L73)

```diff
-     var TP = RP(1826),
-       hP = RP(11227),
-       aP = RP(3927),
-       YP = RP(4e3);
-     var iP = RP(11235);
-     var WP = RP(1658),
-       mP = RP(11242),
-       OP = RP(1740),
-       rP = RP(1706),
-       XP = RP(11247);
+     var Bt = ht(1797),
+       Dt = ht(11523),
+       Mt = ht(4e3),
+       Ct = ht(4073);
+     var jt = ht(11528);
+     var lt = ht(1631),
+       Xt = ht(11531),
+       st = ht(1716),
+       dt = ht(1679),
+       Wt = ht(11537);
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L98` → after: `L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L98) · [Before (L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L98)

```diff
-       if (!XP.g[JP].hide) return (0, nP.jsx)(oP, {
+       if (!Wt.h[pt].hide) return (0, Qt.jsx)(ut, {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L102-L103` → after: `L102-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L102-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L102-L103) · [Before (L102-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L102-L103)

```diff
-       const gP = (0, aP.u)(RP, JP);
-       return (0, nP.jsx)(wP.O, {
+       const mt = (0, Mt.w)(ht, pt);
+       return (0, Qt.jsx)(et.S, {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L106` → after: `L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L106) · [Before (L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L106)

```diff
-           name: (0, XP.r)(JP, fP, IP, sP)
+           name: (0, Wt.t)(pt, Rt, kt, At)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L112` → after: `L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L112) · [Before (L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L112)

```diff
-         children: (0, nP.jsx)(rP.b, {
+         children: (0, Qt.jsx)(dt.e, {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L132-L133` → after: `L132-L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L132-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L132-L133) · [Before (L132-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L132-L133)

```diff
-       } = (0, AP.A)(), vP = XP.g[JP], yP = (0, aP.O)(RP[JP]);
-       return !vP.move && !vP.scale || lP && yP ? (0, nP.jsx)(oP, {
+       } = (0, Lt.A)(), Ot = (0, Mt.P)(ht[pt]);
+       return Gt && Ot ? (0, Qt.jsx)(ut, {
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L136` → after: `L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L136) · [Before (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L136)

```diff
-       }) : (0, nP.jsx)(wP.O, {
+       }) : (0, Qt.jsx)(et.S, {
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L140` → after: `L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L140) · [Before (L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L140)

```diff
-           name: (0, XP.r)(JP, fP, jP, sP)
+           name: (0, Wt.t)(pt, Rt, Tt, At)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L149` → after: `L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L149) · [Before (L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L149)

```diff
-         children: (0, nP.jsx)(rP.b, {
+         children: (0, Qt.jsx)(dt.e, {
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L169` → after: `L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L169) · [Before (L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L169)

```diff
-       return lP || GP ? (0, nP.jsx)(wP.O, {
+       return Gt || Ut ? (0, Qt.jsx)(et.S, {
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L172` → after: `L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L172) · [Before (L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L172)

```diff
-           name: (0, XP.r)(JP, RP, gP, fP)
+           name: (0, Wt.t)(pt, ht, mt, Rt)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L178` → after: `L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L178) · [Before (L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L178)

```diff
-           value: `${GP?"unlock":"lock"}:${JP}`
+           value: `${Ut?"unlock":"lock"}:${pt}`
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L183` → after: `L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L183) · [Before (L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L183)

```diff
-         children: (0, nP.jsx)(rP.b, {
+         children: (0, Qt.jsx)(dt.e, {
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L202` → after: `L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L202) · [Before (L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L202)

```diff
-       return (0, nP.jsx)(wP.O, {
+       return (0, Qt.jsx)(et.S, {
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L215` → after: `L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L215) · [Before (L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L215)

```diff
-         children: (0, nP.jsx)(rP.b, {
+         children: (0, Qt.jsx)(dt.e, {
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L225` → after: `L225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L225) · [Before (L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L225)

```diff
-       }), null === (RP = (0, OP.f)()) || void 0 === RP || RP.handOverPadFocus(PP, JP)
+       }), null === (ht = (0, st.g)()) || void 0 === ht || ht.handOverPadFocus(tt, pt)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L243` → after: `L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L243) · [Before (L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L243)

```diff
-       return (0, nP.jsx)(wP.O, {
+       return (0, Qt.jsx)(et.S, {
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L254` → after: `L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L254) · [Before (L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L254)

```diff
-               return null !== (JP = null !== AP && void 0 !== AP ? AP : null === (RP = PP.closest(".HudLayoutSidePanel, .HudFullScreenToolbar")) || void 0 === RP ? void 0 : RP.querySelector(`:is(${dP}):not(.HudFixJoystickButton)`)) && void 0 !== JP ? JP : null
+               return null !== (pt = null !== Lt && void 0 !== Lt ? Lt : null === (ht = tt.closest(".HudLayoutSidePanel, .HudFullScreenToolbar")) || void 0 === ht ? void 0 : ht.querySelector(`:is(${yt}):not(.HudFixJoystickButton)`)) && void 0 !== pt ? pt : null
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L258` → after: `L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L258) · [Before (L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L258)

```diff
-           IP.e.setClientEscMenuOptions({
+           kt.b.setClientEscMenuOptions({
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L265-L275` → after: `L265-L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L265-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L265-L275) · [Before (L265-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L265-L275)

```diff
-     var QP = RP(93),
-       CP = RP(1521),
-       MP = RP(4486),
-       UP = RP(4940),
-       tP = RP(11251),
-       bP = RP(11257),
-       VP = RP(3994),
-       EP = RP(4003),
-       uP = RP(5319),
-       PJ = RP(457),
-       JJ = RP(11262);
+     var xt = ht(77),
+       Ht = ht(1490),
+       Vt = ht(4547),
+       ct = ht(5143),
+       zt = ht(11541),
+       Et = ht(11544),
+       St = ht(4066),
+       Jt = ht(4079),
+       tp = ht(5543),
+       pp = ht(432),
+       hp = ht(11549);
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L277` → after: `L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L277) · [Before (L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L277)

```diff
-       [XP.d]: PP
+       [Wt.e]: tt
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L292` → after: `L292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L292) · [Before (L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L292)

```diff
-         wP && IP.current && (0, JJ.p)(IP.current, wP)
+         et && kt.current && (0, hp.q)(kt.current, et)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L294` → after: `L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L294) · [Before (L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L294)

```diff
-         className: lP()("TouchKeyHit", `TouchSlot${RP}`, GP, {
+         className: Gt()("TouchKeyHit", `TouchSlot${ht}`, Ut, {
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L307` → after: `L307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L307) · [Before (L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L307)

```diff
-           children: [AP && (0, nP.jsx)(rP.b, {
+           children: [Lt && (0, Qt.jsx)(dt.e, {
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L324` → after: `L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L324) · [Before (L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L324)

```diff
-         AP.current && (0, JJ.p)(AP.current, JP)
+         Lt.current && (0, hp.q)(Lt.current, pt)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L355` → after: `L355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L355) · [Before (L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L355)

```diff
-         className: lP()("TopRightIcon", EP.o[JP], {
+         className: Gt()("TopRightIcon", Jt.q[pt], {
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L357-L358` → after: `L357-L358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L357-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L357-L358) · [Before (L357-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L357-L358)

```diff
-           [VP.d]: void 0 !== AP,
-           [VP.g]: fP
+           [St.b]: void 0 !== Lt,
+           [St.e]: Rt
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L366` → after: `L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L366) · [Before (L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L366)

```diff
-             children: (0, nP.jsx)(rP.b, {
+             children: (0, Qt.jsx)(dt.e, {
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L404` → after: `L404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L404) · [Before (L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L404)

```diff
-             [VP.d]: jP
+             [St.b]: Tt
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L413` → after: `L413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L413) · [Before (L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L413)

```diff
-               children: (0, nP.jsx)(rP.b, {
+               children: (0, Qt.jsx)(dt.e, {
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L441` → after: `L441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L441) · [Before (L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L441)

```diff
-             children: (0, nP.jsx)(rP.b, {
+             children: (0, Qt.jsx)(dt.e, {
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L491` → after: `L469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L469) · [Before (L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L491)

```diff
-                       children: (0, nP.jsx)(rP.b, {
+                       children: (0, Qt.jsx)(dt.e, {
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L507` → after: `L485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L485) · [Before (L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L507)

```diff
-                       children: (0, nP.jsx)(rP.b, {
+                       children: (0, Qt.jsx)(dt.e, {
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L559` → after: `L537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L537) · [Before (L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L559)

```diff
-               children: (0, nP.jsx)(rP.b, {
+               children: (0, Qt.jsx)(dt.e, {
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L573` → after: `L551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L551) · [Before (L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L573)

```diff
-                   children: (0, PJ.W)(fP)
+                   children: (0, pp.P)(Rt)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L577` → after: `L555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L555) · [Before (L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L577)

```diff
-                 children: (0, PJ.ob)(sP)
+                 children: (0, pp.jb)(At)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L625` → after: `L603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L603) · [Before (L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L625)

```diff
-         HudPreviewGhost: (0, XP.A)(PP).some((PP => fP.has(PP)))
+         HudPreviewGhost: (0, Wt.B)(tt).some((tt => Rt.has(tt)))
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L672` → after: `L650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L650) · [Before (L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L672)

```diff
-                   children: (0, nP.jsx)(rP.b, {
+                   children: (0, Qt.jsx)(dt.e, {
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L683` → after: `L661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L661) · [Before (L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L683)

```diff
-                     children: (0, nP.jsx)(rP.b, {
+                     children: (0, Qt.jsx)(dt.e, {
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L724` → after: `L702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L702) · [Before (L724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L724)

```diff
-               children: (0, nP.jsx)(rP.b, {
+               children: (0, Qt.jsx)(dt.e, {
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L757` → after: `L735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L735) · [Before (L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L757)

```diff
-                       children: [(0, nP.jsx)(rP.b, {
+                       children: [(0, Qt.jsx)(dt.e, {
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L769` → after: `L747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L747) · [Before (L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L769)

```diff
-                     src: (0, uP.g)("glint"),
+                     src: (0, tp.f)("glint"),
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L806` → after: `L784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L784) · [Before (L806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L806)

```diff
-                             children: (0, nP.jsx)(rP.b, {
+                             children: (0, Qt.jsx)(dt.e, {
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L820` → after: `L798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L798) · [Before (L820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L820)

```diff
-                             children: (0, nP.jsx)(rP.b, {
+                             children: (0, Qt.jsx)(dt.e, {
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L842` → after: `L817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L817) · [Before (L842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L842)

```diff
-                             children: (0, nP.jsx)(rP.b, {
+                             children: (0, Qt.jsx)(dt.e, {
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L859` → after: `L831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L831) · [Before (L859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L859)

```diff
-                 children: [null !== yP && JJ.k.map((PP => {
+                 children: [null !== rt && hp.i.map((tt => {
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L868` → after: `L840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L840) · [Before (L868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L868)

```diff
-                     id: JJ.i[PP],
+                     id: hp.h[tt],
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L875` → after: `L847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L847) · [Before (L875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L875)

```diff
-                   id: JJ.i[PP],
+                   id: hp.h[tt],
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L906-L907` → after: `L878-L879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L878-L879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L878-L879) · [Before (L906-L907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L906-L907)

```diff
-                   }), (0, JJ.l)(sP).map((PP => (0, nP.jsx)(AJ, {
-                     id: JJ.i[PP],
+                   }), (0, hp.m)(At).map((tt => (0, Qt.jsx)(Rp, {
+                     id: hp.h[tt],
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L954` → after: `L926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L926) · [Before (L954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L954)

```diff
-               children: (0, nP.jsx)(rP.b, {
+               children: (0, Qt.jsx)(dt.e, {
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L965` → after: `L937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L937) · [Before (L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L965)

```diff
-         JP((JP => [...new Set([...Object.keys(JP), ...Object.keys(PP)])].every((RP => JP[RP] === PP[RP])) ? JP : PP))
+         pt((pt => [...new Set([...Object.keys(pt), ...Object.keys(tt)])].every((ht => pt[ht] === tt[ht])) ? pt : tt))
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L991` → after: `L963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L963) · [Before (L991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L991)

```diff
-       } = (0, AP.A)(), ZP = RP ? XP.g[RP] : null, DP = null !== RP && zP.has(RP), TP = RP ? (0, aP.F)(fP.hudElements, RP)[2] : 1, hP = null !== (JP = RP && IP[RP]) && void 0 !== JP ? JP : aP.k, YP = PP => {
+       } = (0, Lt.A)(), It = ht ? Wt.h[ht] : null, Yt = null !== ht && ft.has(ht), Bt = ht ? (0, Mt.H)(Rt.hudElements, ht)[2] : 1, Dt = null !== (pt = ht && kt[ht]) && void 0 !== pt ? pt : Mt.j, Ct = tt => {
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L999` → after: `L971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L971) · [Before (L999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L999)

```diff
-           children: [GP.length > 0 && (0, nP.jsx)(rP.b, {
+           children: [Ut.length > 0 && (0, Qt.jsx)(dt.e, {
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L1001` → after: `L973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L973) · [Before (L1001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L1001)

```diff
-           }), ZP ? (0, XP.r)(ZP.id, sP, HP, SP) : HP("hudLayout:fullScreenHint"), GP.length > 0 && (0, nP.jsx)("span", {
+           }), It ? (0, Wt.t)(It.id, At, ot, bt) : ot("hudLayout:fullScreenHint"), Ut.length > 0 && (0, Qt.jsx)("span", {
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L1004` → after: `L976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L976) · [Before (L1004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L1004)

```diff
-               names: (0, XP.o)(GP, sP, HP, SP)
+               names: (0, Wt.r)(Ut, At, ot, bt)
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L1007` → after: `L979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L979) · [Before (L1007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L1007)

```diff
-         }), (null === ZP || void 0 === ZP ? void 0 : ZP.scale) && (0, nP.jsxs)("div", {
+         }), It && (0, Qt.jsxs)("div", {
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L1009` → after: `L981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L981) · [Before (L1009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L1009)

```diff
-           children: [(0, nP.jsx)(wP.O, {
+           children: [(0, Qt.jsx)(et.S, {
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L1015` → after: `L987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L987) · [Before (L1015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L1015)

```diff
-             children: (0, nP.jsx)(rP.b, {
+             children: (0, Qt.jsx)(dt.e, {
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L1020-L1021` → after: `L992-L993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L992-L993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L992-L993) · [Before (L1020-L1021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L1020-L1021)

```diff
-             children: `${Math.round(100*TP)}%`
-           }), (0, nP.jsx)(wP.O, {
+             children: `${Math.round(100*Bt)}%`
+           }), (0, Qt.jsx)(et.S, {
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L1027` → after: `L999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L999) · [Before (L1027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L1027)

```diff
-             children: (0, nP.jsx)(rP.b, {
+             children: (0, Qt.jsx)(dt.e, {
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L1059-L1060` → after: `L1031-L1032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R1031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L1031-L1032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L1031-L1032) · [Before (L1059-L1060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L1059-L1060)

```diff
-     var DJ = RP(1348),
-       TJ = RP(6038);
+     var Yp = ht(1339),
+       Bp = ht(6278);
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L1069-L1070` → after: `L1041-L1042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R1041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L1041-L1042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L1041-L1042) · [Before (L1069-L1070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L1069-L1070)

```diff
-       iJ = new Set(aP.y.map(EP.F)),
-       WJ = new Set(EP.i),
+       jp = new Set(Mt.A.map(Jt.F)),
+       lp = new Set(Jt.j),
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L1143-L1144` → after: `L1115-L1116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R1115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L1115-L1116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L1115-L1116) · [Before (L1143-L1144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L1143-L1144)

```diff
-       const sP = (0, aP.C)(RP, AP, "joystick"),
-         SP = (0, EP.J)((0, EP.T)(RP, AP, fP), AP),
+       const At = (0, Mt.D)(ht, Lt, "joystick"),
+         bt = (0, Jt.I)((0, Jt.V)(ht, Lt, Rt), Lt),
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L1148-L1149` → after: `L1120-L1121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R1120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L1120-L1121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L1120-L1121) · [Before (L1148-L1149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L1148-L1149)

```diff
-         IP = (0, EP.M)(wP, window.innerWidth, window.innerHeight, NJ(), wP ? (0, EP.U)(JP) : 0);
-       (0, EP.X)({
+         kt = (0, Jt.N)(et, window.innerWidth, window.innerHeight, gp(), et ? (0, Jt.Y)(pt) : 0);
+       (0, Jt.cb)({
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L1156` → after: `L1128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R1128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L1128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L1128) · [Before (L1156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L1156)

```diff
-       }), lP.style.setProperty("--preview-joystick-shift-left", `${IP[3]}px`), lP.style.setProperty("--preview-joystick-shift-bottom", `${IP[2]}px`), lP.style.setProperty("--preview-joystick-scale", String(sP[2])), (0, TJ.g)(lP, JP, RP, AP);
+       }), Gt.style.setProperty("--preview-joystick-shift-left", `${kt[3]}px`), Gt.style.setProperty("--preview-joystick-shift-bottom", `${kt[2]}px`), Gt.style.setProperty("--preview-joystick-scale", String(At[2])), (0, Bp.h)(Gt, pt, ht, Lt);
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L1161` → after: `L1133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R1133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L1133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L1133) · [Before (L1161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L1161)

```diff
-       return (0, EP.P)(IP.e.get("notchSize"), window.innerWidth, window.innerHeight)
+       return (0, Jt.S)(kt.b.get("notchSize"), window.innerWidth, window.innerHeight)
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L1165` → after: `L1137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R1137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L1137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L1137) · [Before (L1165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L1165)

```diff
-       return (0, EP.x)(NJ(), (0, EP.U)(PP))
+       return (0, Jt.x)(gp(), (0, Jt.Y)(tt))
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L1170` → after: `L1142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R1142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L1142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L1142) · [Before (L1170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L1170)

```diff
-         fP = (0, EP.N)(JP),
+         Rt = (0, Jt.O)(pt),
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L1185` → after: `L1157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R1157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L1157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L1157) · [Before (L1185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L1185)

```diff
-           return JP(RP), null !== (AP = null === (fP = PP.querySelector(".HotBarGameItemsContainer")) || void 0 === fP ? void 0 : fP.getBoundingClientRect().width) && void 0 !== AP ? AP : 0
+           return pt((0, Jt.C)(ht, (0, Jt.ab)())), null !== (Lt = null === (Rt = tt.querySelector(".HotBarGameItemsContainer")) || void 0 === Rt ? void 0 : Rt.getBoundingClientRect().width) && void 0 !== Lt ? Lt : 0
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L1187` → after: `L1159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R1159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L1159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L1159) · [Before (L1187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L1187)

```diff
-         return [RP(1), RP(aP.k)]
+         return [ht(1), ht(Mt.j)]
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L1189` → after: `L1161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R1161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L1161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L1161) · [Before (L1189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L1189)

```diff
-       return RP <= 0 ? aP.k : Math.min(aP.k, Math.max(1, Math.floor(AP / RP / JP + 1e-6) * JP))
+       return ht <= 0 ? Mt.j : Math.min(Mt.j, Math.max(1, Math.floor(Lt / ht / pt + 1e-6) * pt))
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L1194` → after: `L1166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R1166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L1166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L1166) · [Before (L1194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L1194)

```diff
-     const KJ = (PP, JP) => Math.abs((0, tP.e)(PP).x - (0, tP.e)(JP).x) + Math.abs((0, tP.e)(PP).y - (0, tP.e)(JP).y) + Math.abs(dJ(PP) - dJ(JP));
+     const wp = (tt, pt) => Math.abs((0, zt.c)(tt).x - (0, zt.c)(pt).x) + Math.abs((0, zt.c)(tt).y - (0, zt.c)(pt).y) + Math.abs(Np(tt) - Np(pt));
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L1204` → after: `L1176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R1176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L1176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L1176) · [Before (L1204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L1204)

```diff
-       const wP = [...XP.c].filter((AP => !lP.includes(AP) && (0, aP.C)(PP, RP, AP).join() === (0, aP.C)(JP, RP, AP).join())),
+       const et = [...Wt.c].filter((Lt => !Gt.includes(Lt) && (0, Mt.D)(tt, ht, Lt).join() === (0, Mt.D)(pt, ht, Lt).join())),
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L1206` → after: `L1178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R1178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L1178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L1178) · [Before (L1206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L1206)

```diff
-           const JP = (0, tP.K)(wP.flatMap((JP => PP[JP] ? [PP[JP]] : [])));
+           const pt = (0, zt.C)(et.flatMap((pt => tt[pt] ? [tt[pt]] : [])));
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L1209` → after: `L1181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R1181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L1181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L1181) · [Before (L1209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L1209)

```diff
-             cluster: null !== JP && void 0 !== JP ? JP : void 0
+             cluster: null !== pt && void 0 !== pt ? pt : void 0
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L1231` → after: `L1203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R1203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L1203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L1203) · [Before (L1231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L1231)

```diff
-         HP = new Set(lP.filter((PP => !(0, XP.s)(PP) || !("bag" === PP ? xP : LP))));
+         ot = new Set(Gt.filter((tt => !(0, Wt.v)(tt) || !("bag" === tt ? it : qt))));
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L1239` → after: `L1211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R1211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L1211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L1211) · [Before (L1239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L1239)

```diff
-             SP = fP && sP ? QJ(JP, (0, aP.C)(ZP, RP, JP), fP, sP, AP) : null;
+             bt = Rt && At ? Hp((0, Mt.D)(It, ht, pt), Rt, At, Lt) : null;
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L1244` → after: `L1216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R1216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L1216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L1216) · [Before (L1244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L1244)

```diff
-         for (const [JP, AP] of PP) fP = (0, aP.gb)(fP, RP, JP, AP);
+         for (const [pt, Lt] of tt) Rt = (0, Mt.mb)(Rt, ht, pt, Lt);
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L1250` → after: `L1222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R1222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L1222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L1222) · [Before (L1250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L1250)

```diff
-           PP && KJ(zP[JP], PP) < KJ(zP[JP], pP[JP]) - eJ ? SP = (0, aP.gb)(SP, RP, JP, AP) : HP.delete(JP)
+           tt && wp(ft[pt], tt) < wp(ft[pt], Kt[pt]) - yp ? bt = (0, Mt.mb)(bt, ht, pt, Lt) : ot.delete(pt)
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L1254-L1255` → after: `L1226-L1227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R1226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L1226-L1227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L1226-L1227) · [Before (L1254-L1255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L1254-L1255)

```diff
-         ZP = GP ? fP : SP;
-         const lP = GP ? sP : null === (DP = jP(ZP)) || void 0 === DP ? void 0 : DP.boxes;
+         It = Ut ? Rt : bt;
+         const Gt = Ut ? At : null === (Yt = Tt(It)) || void 0 === Yt ? void 0 : Yt.boxes;
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L1262` → after: `L1234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R1234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L1234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L1234) · [Before (L1262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L1262)

```diff
-     function QJ(PP, JP, RP, AP, fP) {
+     function Hp(tt, pt, ht, Lt) {
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L1264-L1269` → after: `L1236-L1240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R1236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L1236-L1240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L1236-L1240) · [Before (L1264-L1269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L1264-L1269)

```diff
-       const lP = aP.v[PP],
-         wP = {};
-       lP.scale && dJ(AP) > 0 && Math.abs(dJ(RP) - dJ(AP)) > eJ && (wP.scale = Math.max(aP.m, Math.min(aP.k, GP * dJ(RP) / dJ(AP))));
-       const IP = (0, tP.e)(RP).x - (0, tP.e)(AP).x,
-         gP = (0, tP.e)(RP).y - (0, tP.e)(AP).y;
-       return lP.move && (Math.abs(IP) > eJ || Math.abs(gP) > eJ) && (wP.dx = sP + IP / fP.width, wP.dy = SP + gP / fP.height), void 0 === wP.scale && void 0 === wP.dx ? null : wP
+       const Ut = {};
+       Np(ht) > 0 && Math.abs(Np(pt) - Np(ht)) > yp && (Ut.scale = Math.max(Mt.m, Math.min(Mt.j, bt * Np(pt) / Np(ht))));
+       const Gt = (0, zt.c)(pt).x - (0, zt.c)(ht).x,
+         et = (0, zt.c)(pt).y - (0, zt.c)(ht).y;
+       return (Math.abs(Gt) > yp || Math.abs(et) > yp) && (Ut.dx = Rt + Gt / Lt.width, Ut.dy = At + et / Lt.height), void 0 === Ut.scale && void 0 === Ut.dx ? null : Ut
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L1278` → after: `L1249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R1249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L1249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L1249) · [Before (L1278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L1278)

```diff
-       bJ = PP => Math.abs(PP.dx) >= 5e-4 || Math.abs(PP.dy) >= 5e-4 ? PP : {
+       Ep = tt => Math.abs(tt.dx) >= 5e-4 || Math.abs(tt.dy) >= 5e-4 ? tt : {
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L1307-L1308` → after: `L1278-L1279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R1278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L1278-L1279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L1278-L1279) · [Before (L1307-L1308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L1307-L1308)

```diff
-           const RP = (0, tP.e)(PP.origin),
-             AP = (0, tP.e)(JP),
+           const ht = (0, zt.c)(tt.origin),
+             Lt = (0, zt.c)(pt),
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L1334` → after: `L1305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R1305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L1305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L1305) · [Before (L1334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L1334)

```diff
-               JP = PP ? (0, tP.G)(PP, (0, tP.C)(IP.width, IP.height, yP)) : {
+               pt = tt ? (0, zt.B)(tt, (0, zt.z)(kt.width, kt.height, rt)) : {
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L1342` → after: `L1313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R1313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L1313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L1313) · [Before (L1342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L1342)

```diff
-               AP = UJ(SP.to) ? RP : bJ(RP);
+               Lt = zp(bt.to) ? ht : Ep(ht);
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L1357-L1359` → after: `L1328-L1330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R1328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L1328-L1330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L1328-L1330) · [Before (L1357-L1359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L1357-L1359)

```diff
-               sP = (0, tP.z)(fP, jP, 40 / wP),
-               SP = null !== vP ? XP.k.get(vP) : void 0,
-               lP = void 0 !== SP && null !== (0, tP.z)(fP, jP.filter((PP => {
+               At = (0, zt.t)(Rt, Tt, 40 / et),
+               bt = null !== Ot ? Wt.o.get(Ot) : void 0,
+               Gt = void 0 !== bt && null !== (0, zt.t)(Rt, Tt.filter((tt => {
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L1365-L1366` → after: `L1336-L1337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R1336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L1336-L1337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L1336-L1337) · [Before (L1365-L1366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L1365-L1366)

```diff
-               IP = "menu" === vP && void 0 !== gP.menu && (0, tP.g)(gP.menu, fP) && ("menu" === sP || null !== sP && (0, VP.w)(sP, zP.hudElements[sP])),
-               yP = lP ? vP : IP ? "menu" : null,
+               kt = "menu" === Ot && void 0 !== mt.menu && (0, zt.f)(mt.menu, Rt) && ("menu" === At || null !== At && (0, St.w)(At, ft.hudElements[At])),
+               rt = Gt ? Ot : kt ? "menu" : null,
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L1368` → after: `L1339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R1339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L1339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L1339) · [Before (L1368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L1368)

```diff
-               ZP = null !== yP && void 0 !== yP ? yP : sP;
+               It = null !== rt && void 0 !== rt ? rt : At;
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L1376` → after: `L1347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R1347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L1347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L1347) · [Before (L1376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L1376)

```diff
-               }(PP.pointerId), !pP(ZP)) return void xP(LP && sP ? sP : ZP);
+               }(tt.pointerId), !Kt(It)) return void it(qt && At ? At : It);
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L1378` → after: `L1349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R1349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L1349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L1349) · [Before (L1378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L1378)

```diff
-             const [nP, DP] = null !== (JP = zP.hudElements[ZP]) && void 0 !== JP ? JP : [0, 0], TP = {
+             const [Qt, Yt] = null !== (pt = ft.hudElements[It]) && void 0 !== pt ? pt : [0, 0], Bt = {
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L1398` → after: `L1369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R1369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L1369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L1369) · [Before (L1398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L1398)

```diff
-                 centre: (0, tP.e)(gP[ZP]),
+                 centre: (0, zt.c)(mt[It]),
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L1404` → after: `L1375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R1375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L1375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L1375) · [Before (L1404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L1404)

```diff
-               tapPick: LP ? sP : null
+               tapPick: qt ? At : null
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L1415-L1416` → after: `L1386-L1387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R1386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L1386-L1387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L1386-L1387) · [Before (L1415-L1416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L1415-L1416)

```diff
-             (RP.moved = !0, gP) && (RP.ringStyle = null !== (jP = null === (vP = AP.current) || void 0 === vP ? void 0 : vP.getAttribute("style")) && void 0 !== jP ? jP : null);
-             const zP = (0, tP.C)(IP.width, IP.height, yP);
+             (ht.moved = !0, mt) && (ht.ringStyle = null !== (Tt = null === (Ot = Lt.current) || void 0 === Ot ? void 0 : Ot.getAttribute("style")) && void 0 !== Tt ? Tt : null);
+             const ft = (0, zt.z)(kt.width, kt.height, rt);
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L1424` → after: `L1395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R1395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L1395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L1395) · [Before (L1424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L1424)

```diff
-                 AP = null !== (pP = nP(RP, PP)) && void 0 !== pP ? pP : {
+                 Lt = null !== (Kt = Qt(ht, tt)) && void 0 !== Kt ? Kt : {
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L1431` → after: `L1402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R1402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L1402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L1402) · [Before (L1431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L1431)

```diff
-                 fP = (0, tP.e)(RP.origin);
+                 Rt = (0, zt.c)(ht.origin);
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L1433` → after: `L1404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R1404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L1404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L1404) · [Before (L1433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L1433)

```diff
-                 centre: PP ? (0, tP.e)(PP) : {
+                 centre: tt ? (0, zt.c)(tt) : {
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L1444` → after: `L1415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R1415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L1415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L1415) · [Before (L1444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L1444)

```diff
-                 let AP = (0, tP.p)(PP.box, fP / wP, GP / wP, zP);
+                 let Lt = (0, zt.m)(tt.box, Rt / et, Ut / et, ft);
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L1446-L1448` → after: `L1417-L1419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R1417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L1417-L1419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L1417-L1419) · [Before (L1446-L1448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L1446-L1448)

```diff
-                 if (SP && Math.abs((0, tP.e)(RP.origin).x + AP.x - sP) <= 8 / wP) {
-                   const JP = sP - (0, tP.e)(RP.origin).x,
-                     fP = (0, tP.p)(PP.box, JP, AP.y, zP);
+                 if (bt && Math.abs((0, zt.c)(ht.origin).x + Lt.x - At) <= 8 / et) {
+                   const pt = At - (0, zt.c)(ht.origin).x,
+                     Rt = (0, zt.m)(tt.box, pt, Lt.y, ft);
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L1451` → after: `L1422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R1422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L1422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L1422) · [Before (L1451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L1451)

```diff
-                 const lP = (0, tP.x)(RP.from, AP.x - PP.skew.x, AP.y - PP.skew.y, IP.width, IP.height);
+                 const Gt = (0, zt.q)(ht.from, Lt.x - tt.skew.x, Lt.y - tt.skew.y, kt.width, kt.height);
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L1454` → after: `L1425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R1425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L1425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L1425) · [Before (L1454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L1454)

```diff
-               DP = (0, tP.p)(xP.anchor.box, fP / wP, GP / wP, zP),
+               Yt = (0, zt.m)(it.anchor.box, Rt / et, Ut / et, ft),
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L1456-L1457` → after: `L1427-L1428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R1427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L1427-L1428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L1427-L1428) · [Before (L1456-L1457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L1456-L1457)

```diff
-               hP = (0, tP.e)(RP.origin),
-               YP = ((0, aP.R)(RP.id) ? 20 : 6) / wP;
+               Dt = (0, zt.c)(ht.origin),
+               Ct = ((0, Mt.V)(ht.id) ? 20 : 6) / et;
```

#### 111. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L1465` → after: `L1436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R1436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L1436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L1436) · [Before (L1465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L1465)

```diff
-               ZP(xP.anchor), RP.away = null !== (iP = nP(RP, lP(RP.id))) && void 0 !== iP ? iP : xP.anchor, ZP(RP.away)
+               It(it.anchor), ht.away = null !== (jt = Qt(ht, Gt(ht.id))) && void 0 !== jt ? jt : it.anchor, It(ht.away)
```

#### 112. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L1474` → after: `L1445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R1445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L1445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L1445) · [Before (L1474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L1474)

```diff
-                 JP.style.left = AP.left * wP + "px", JP.style.top = AP.top * wP + "px", JP.style.width = (AP.right - AP.left) * wP + "px", JP.style.height = (AP.bottom - AP.top) * wP + "px", JP.style.translate = `${((PP.to.dx-PP.from.dx)*IP.width+RP.x)*wP}px ${((PP.to.dy-PP.from. … [truncated]
+                 pt.style.left = Lt.left * et + "px", pt.style.top = Lt.top * et + "px", pt.style.width = (Lt.right - Lt.left) * et + "px", pt.style.height = (Lt.bottom - Lt.top) * et + "px", pt.style.translate = `${((tt.to.dx-tt.from.dx)*kt.width+ht.x)*et}px ${((tt.to.dy-tt.from. … [truncated]
```

#### 113. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L1487-L1488` → after: `L1458-L1459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R1458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L1458-L1459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L1458-L1459) · [Before (L1487-L1488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L1487-L1488)

```diff
-     var EJ = RP(11269),
-       uJ = RP(11284);
+     var Jp = ht(11556),
+       th = ht(11585);
```

#### 114. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L1500` → after: `L1471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R1471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L1471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L1471) · [Before (L1500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L1500)

```diff
-         return `${JP}:${RP.left},${RP.top},${RP.right},${RP.bottom}`
+         return `${pt}:${ht.left},${ht.top},${ht.right},${ht.bottom}`
```

#### 115. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L1506-L1507` → after: `L1477-L1478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R1477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L1477-L1478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L1477-L1478) · [Before (L1506-L1507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L1506-L1507)

```diff
-         RP = JP => (0, aP.R)(JP) && !PP.documentElement.classList.contains((0, EP.K)(JP));
-       for (const GP of PP.querySelectorAll(`[${XP.d}]`)) {
+         ht = pt => (0, Mt.V)(pt) && !tt.documentElement.classList.contains((0, Jt.J)(pt));
+       for (const Ut of tt.querySelectorAll(`[${Wt.e}]`)) {
```

#### 116. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L1509-L1510` → after: `L1480-L1481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R1480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L1480-L1481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L1480-L1481) · [Before (L1509-L1510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L1509-L1510)

```diff
-         const PP = RP(GP.getAttribute(XP.d)) ? GP.querySelector(".ScaleOnHover") : null,
-           AP = (null !== PP && void 0 !== PP ? PP : GP).getBoundingClientRect();
+         const tt = ht(Ut.getAttribute(Wt.e)) ? Ut.querySelector(".ScaleOnHover") : null,
+           Lt = (null !== tt && void 0 !== tt ? tt : Ut).getBoundingClientRect();
```

#### 117. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L1512` → after: `L1483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R1483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L1483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L1483) · [Before (L1512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L1512)

```diff
-           id: GP.getAttribute(XP.d),
+           id: Ut.getAttribute(Wt.e),
```

#### 118. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L1516` → after: `L1487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R1487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L1487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L1487) · [Before (L1516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L1516)

```diff
-       const AP = PP => (0, tP.K)(JP.filter((JP => {
+       const Lt = tt => (0, zt.C)(pt.filter((pt => {
```

#### 119. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L1529` → after: `L1500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R1500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L1500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L1500) · [Before (L1529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L1529)

```diff
-       for (const [GP, lP] of XP.k) {
+       for (const [Ut, Gt] of Wt.o) {
```

#### 120. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L1548-L1549` → after: `L1519-L1520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R1519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L1519-L1520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L1519-L1520) · [Before (L1548-L1549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L1548-L1549)

```diff
-             const AP = [...PP.querySelectorAll(`[${XP.d}]:not(.HudPreviewGhost)`)].filter((PP => XP.c.has(PP.getAttribute(XP.d)))).map((PP => (0, tP.j)(PP.getBoundingClientRect()))),
-               fP = (0, tP.K)(AP);
+             const Lt = [...tt.querySelectorAll(`[${Wt.e}]:not(.HudPreviewGhost)`)].filter((tt => Wt.c.has(tt.getAttribute(Wt.e)))).map((tt => (0, zt.j)(tt.getBoundingClientRect()))),
+               Rt = (0, zt.C)(Lt);
```

#### 121. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L1557-L1560` → after: `L1528-L1531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R1528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L1528-L1531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L1528-L1531) · [Before (L1557-L1560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L1557-L1560)

```diff
-           lP = sP(aP.k);
-         if (!GP || SP(lP)) return aP.k;
-         const wP = (PP, JP, RP) => JP > PP ? 1 + (RP - PP) * (aP.k - 1) / (JP - PP) : aP.k;
-         let IP = Math.floor(Math.min(aP.k, wP(GP.w, lP.w, AP), wP(GP.h, lP.h, fP)) / RP + 1e-6) * RP;
+           Gt = At(Mt.j);
+         if (!Ut || bt(Gt)) return Mt.j;
+         const et = (tt, pt, ht) => pt > tt ? 1 + (ht - tt) * (Mt.j - 1) / (pt - tt) : Mt.j;
+         let kt = Math.floor(Math.min(Mt.j, et(Ut.w, Gt.w, Lt), et(Ut.h, Gt.h, Rt)) / ht + 1e-6) * ht;
```

#### 122. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L1607` → after: `L1578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R1578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L1578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L1578) · [Before (L1607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L1607)

```diff
-           wP && ((0, VP.z)(wP), jP(RR(wP)), yP(function(PP, JP) {
+           et && ((0, St.y)(et), Tt(Lh(et)), rt(function(tt, pt) {
```

#### 123. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L1609` → after: `L1580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R1580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L1580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L1580) · [Before (L1609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L1609)

```diff
-               [AP, fP, sP, SP] = JP ? (0, EP.B)(JP, window.innerWidth, window.innerHeight, RP) : RP;
+               [Lt, Rt, At, bt] = pt ? (0, Jt.z)(pt, window.innerWidth, window.innerHeight, ht) : ht;
```

#### 124. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L1638` → after: `L1609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R1609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L1609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L1609) · [Before (L1638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L1638)

```diff
-         for (const RP of wP.querySelectorAll(`[${XP.d}]`)) JP.observe(RP);
+         for (const ht of et.querySelectorAll(`[${Wt.e}]`)) pt.observe(ht);
```

#### 125. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L1693` → after: `L1664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R1664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L1664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L1664) · [Before (L1693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L1693)

```diff
-       return GR[(0, tP.w)(GR.map((PP => IP[PP])), gP, {
+       return Gh[(0, zt.p)(Gh.map((tt => kt[tt])), mt, {
```

#### 126. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L1699` → after: `L1670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R1670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L1670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L1670) · [Before (L1699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L1699)

```diff
-       const [PP, JP] = (0, MP.d)();
+       const [tt, pt] = (0, Vt.c)();
```

#### 127. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L1724` → after: `L1695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R1695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L1695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L1695) · [Before (L1724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L1724)

```diff
-       } = (0, AP.A)(), ZP = wR(), DP = (null !== (JP = (0, yP.f)("maxAuraLevel")) && void 0 !== JP ? JP : 0) > 0, TP = RP.hudLayouts[sP], hP = (0, fP.useRef)(null), YP = (0, fP.useRef)(null), iP = (0, fP.useRef)(null), WP = (0, fP.useRef)(null), mP = (0, fP.useRef)(null), OP = (0 … [truncated]
+       } = (0, Lt.A)(), It = kh(), Yt = (null !== (pt = (0, rt.g)("maxAuraLevel")) && void 0 !== pt ? pt : 0) > 0, Bt = ht.hudLayouts[At], Dt = (0, Rt.useRef)(null), Ct = (0, Rt.useRef)(null), jt = (0, Rt.useRef)(null), lt = (0, Rt.useRef)(null), Xt = (0, Rt.useRef)(null), st = (0 … [truncated]
```

#### 128. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L1753` → after: `L1724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R1724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L1724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L1724) · [Before (L1753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L1753)

```diff
-             const sP = AP.find((PP => XP.j.has(PP.id)));
+             const At = Lt.find((tt => Wt.n.has(tt.id)));
```

#### 129. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L1755` → after: `L1726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R1726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L1726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L1726) · [Before (L1755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L1755)

```diff
-             const SP = (0, tP.e)(fP),
+             const bt = (0, zt.c)(Rt),
```

#### 130. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L1768` → after: `L1739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R1739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L1739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L1739) · [Before (L1768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L1768)

```diff
-           }(RR(qP), (JP => (0, aP.C)(PP, sP, JP)[2]));
+           }(Lh(vt), (pt => (0, Mt.D)(tt, At, pt)[2]));
```

#### 131. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L1804` → after: `L1775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R1775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L1775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L1775) · [Before (L1804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L1804)

```diff
-             JP ? GJ((0, aP.gb)(RP, sP, PP, JP), PP) : (fJ(), uP(RP, PP))
+             pt ? Gp((0, Mt.mb)(ht, At, tt, pt), tt) : (Ap(), tp(ht, tt))
```

#### 132. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L1813` → after: `L1784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R1784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L1784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L1784) · [Before (L1813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L1813)

```diff
-             return JP && (0, tP.l)(JP, ZP.width, ZP.height) ? JP : null
+             return pt && (0, zt.k)(pt, It.width, It.height) ? pt : null
```

#### 133. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L1836` → after: `L1807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R1807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L1807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L1807) · [Before (L1836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L1836)

```diff
-           (null !== (PP = null === (JP = TP.hudElements[fP]) || void 0 === JP ? void 0 : JP[2]) && void 0 !== PP ? PP : 1) > (null !== (RP = null === (AP = IJ.current[fP]) || void 0 === AP ? void 0 : AP[2]) && void 0 !== RP ? RP : 1) && IP(fP) && !(0, VP.w)(fP, TP.hudElements[fP] … [truncated]
+           (null !== (tt = null === (pt = Bt.hudElements[Rt]) || void 0 === pt ? void 0 : pt[2]) && void 0 !== tt ? tt : 1) > (null !== (ht = null === (Lt = mp.current[Rt]) || void 0 === Lt ? void 0 : Lt[2]) && void 0 !== ht ? ht : 1) && kt(Rt) && !(0, St.w)(Rt, Bt.hudElements[Rt] … [truncated]
```

#### 134. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L1841` → after: `L1812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R1812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L1812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L1812) · [Before (L1841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L1841)

```diff
-         const PP = (0, tP.C)(ZP.width, ZP.height, KP);
+         const tt = (0, zt.z)(It.width, It.height, Nt);
```

#### 135. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L1844-L1845` → after: `L1815-L1816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R1815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L1815-L1816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L1815-L1816) · [Before (L1844-L1845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L1844-L1845)

```diff
-           if (!AP || lJ.busy() || !(0, tP.l)(AP, ZP.width, ZP.height)) continue;
-           const fP = (0, tP.G)(AP, PP);
+           if (!Lt || ep.busy() || !(0, zt.k)(Lt, It.width, It.height)) continue;
+           const Rt = (0, zt.B)(Lt, tt);
```

#### 136. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L1848` → after: `L1819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R1819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L1819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L1819) · [Before (L1848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L1848)

```diff
-             const [PP, AP] = null !== (JP = TP.hudElements[RP]) && void 0 !== JP ? JP : [0, 0];
+             const [tt, Lt] = null !== (pt = Bt.hudElements[ht]) && void 0 !== pt ? pt : [0, 0];
```

#### 137. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L1854` → after: `L1825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R1825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L1825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L1825) · [Before (L1854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L1854)

```diff
-           GJ((0, aP.gb)(RP, sP, PP, {
+           Gp((0, Mt.mb)(ht, At, tt, {
```

#### 138. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L1868-L1869` → after: `L1839-L1840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R1839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L1839-L1840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L1839-L1840) · [Before (L1868-L1869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L1868-L1869)

```diff
-           const JP = (0, EP.B)(PP, ZP.width, ZP.height, cJ(null !== qP && void 0 !== qP ? qP : document));
-           GJ((0, aP.nb)(RP, sP, PP)), OP.current && (OP.current.style.inset = JP.map((PP => PP * NP + "px")).join(" "))
+           const pt = (0, Jt.z)(tt, It.width, It.height, Fp(null !== vt && void 0 !== vt ? vt : document));
+           Gp((0, Mt.ob)(ht, At, tt)), st.current && (st.current.style.inset = pt.map((tt => tt * Pt + "px")).join(" "))
```

#### 139. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L1872` → after: `L1843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R1843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L1843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L1843) · [Before (L1872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L1872)

```diff
-       const gJ = (0, aP.r)(TP.hudElements),
+       const Tp = (0, Mt.s)(Bt.hudElements),
```

#### 140. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L1874-L1878` → after: `L1845-L1849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R1845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L1845-L1849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L1845-L1849) · [Before (L1874-L1878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L1874-L1878)

```diff
-         vJ = SP ? (0, XP.r)(SP, gP, HP, zP) : "",
-         yJ = (0, DJ.m)(ZP.width, ZP.height),
-         zJ = SP ? (0, bP.h)(SP, dP, TP, yJ) : [],
-         pJ = new Set((0, VP.t)(TP.hudElements)),
-         xJ = (0, VP.H)(TP, (0, VP.G)(vP.rowIcons)).state,
+         rp = bt ? (0, Wt.t)(bt, mt, ot, ft) : "",
+         fp = (0, Yp.q)(It.width, It.height),
+         Kp = bt ? (0, Et.g)(bt, yt, Bt, fp) : [],
+         ip = new Set((0, St.u)(Bt.hudElements)),
+         op = (0, St.K)(Bt, (0, St.G)(Ot.rowIcons)).state,
```

#### 141. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L1913` → after: `L1884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R1884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L1884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L1884) · [Before (L1913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L1913)

```diff
-               cluster: AR(qP, (0, tP.C)(ZP.width, ZP.height, KP), ZJ)
+               cluster: Rh(vt, (0, zt.z)(It.width, It.height, Nt), Ip)
```

#### 142. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L1951` → after: `L1922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R1922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L1922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L1922) · [Before (L1951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L1951)

```diff
-               transform: `scale(${NP})`
+               transform: `scale(${Pt})`
```

#### 143. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L1982-L1983` → after: `L1953-L1954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R1953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L1953-L1954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L1953-L1954) · [Before (L1982-L1983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L1982-L1983)

```diff
-                 style: YJ((0, tP.t)(AP, 40 / NP))
-               }, `${RP}:${JP}`)
+                 style: jp((0, zt.o)(Lt, 40 / Pt))
+               }, `${ht}:${pt}`)
```

#### 144. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L1992` → after: `L1963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R1963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L1963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L1963) · [Before (L1992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L1992)

```diff
-                 children: (0, nP.jsx)(rP.b, {
+                 children: (0, Qt.jsx)(dt.e, {
```

#### 145. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L2018` → after: `L1989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R1989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L1989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L1989) · [Before (L2018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L2018)

```diff
-     var gR = RP(11286);
+     var Th = ht(5152);
```

#### 146. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L2035` → after: `L2006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R2006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L2006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L2006) · [Before (L2035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L2035)

```diff
-       (0, CP.t)("popup", vP, IP),
+       (0, Ht.q)("popup", Ot, kt),
```

#### 147. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L2063` → after: `L2034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R2034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L2034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L2034) · [Before (L2063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L2063)

```diff
-       (0, gR.c)(pP, !xP);
+       (0, Th.b)(Kt, !it);
```

#### 148. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L2087-L2088` → after: `L2058-L2059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R2058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L2058-L2059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L2058-L2059) · [Before (L2087-L2088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L2087-L2088)

```diff
-             return wP[(0, tP.w)(IP, gP, {
-               avoid: RP && null !== (AP = JP[RP]) && void 0 !== AP ? AP : null
+             return et[(0, zt.p)(kt, mt, {
+               avoid: ht && null !== (Lt = pt[ht]) && void 0 !== Lt ? Lt : null
```

#### 149. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L2131` → after: `L2102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R2102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L2102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L2102) · [Before (L2131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L2131)

```diff
-           }), (0, nP.jsx)(wP.c, {
+           }), (0, Qt.jsx)(et.e, {
```

#### 150. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L2140` → after: `L2111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R2111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L2111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L2111) · [Before (L2140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L2140)

```diff
-     var yR = RP(11292);
+     var fh = ht(11592);
```

#### 151. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L2142` → after: `L2113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R2113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L2113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L2113) · [Before (L2142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L2142)

```diff
-       colour: RP(3933).b,
+       colour: ht(4006).c,
```

#### 152. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L2175` → after: `L2146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R2146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L2146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L2146) · [Before (L2175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L2175)

```diff
-         clearTimeout(wP.current), null !== lP.current && ((0, aP.V)(lP.current), lP.current = null)
+         clearTimeout(et.current), null !== Gt.current && ((0, Mt.ab)(Gt.current), Gt.current = null)
```

#### 153. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L2179` → after: `L2150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R2150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L2150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L2150) · [Before (L2179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L2179)

```diff
-         value: null !== SP && void 0 !== SP ? SP : JP,
+         value: null !== bt && void 0 !== bt ? bt : pt,
```

#### 154. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L2182` → after: `L2153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R2153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L2153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L2153) · [Before (L2182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L2182)

```diff
-           label: sP(`hudLayout:keyColour_${PP.name}`)
+           label: At(`hudLayout:keyColour_${tt.name}`)
```

#### 155. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L2198` → after: `L2169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R2169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L2169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L2169) · [Before (L2198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L2198)

```diff
-     const xR = PP => `${Math.round(100*PP)}%`;
+     const qh = tt => `${Math.round(100*tt)}%`;
```

#### 156. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L2209` → after: `L2180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R2180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L2180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L2180) · [Before (L2209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L2209)

```diff
-       return (0, nP.jsx)(vP.h, {
+       return (0, Qt.jsx)(Ot.j, {
```

#### 157. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L2212` → after: `L2183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R2183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L2183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L2183) · [Before (L2212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L2212)

```diff
-         max: aP.k,
+         max: Mt.j,
```

#### 158. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L2248` → after: `L2219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R2219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L2219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L2219) · [Before (L2248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L2248)

```diff
-       } = PP, ZP = (0, fP.useRef)(null), DP = null !== SP && (LP || !(0, aP.R)(SP));
+       } = tt, It = (0, Rt.useRef)(null), Yt = null !== bt && (qt || !(0, Mt.V)(bt));
```

#### 159. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L2251` → after: `L2222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R2222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L2222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/184.js#L2222) · [Before (L2251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/184.js#L2251)

```diff
-         const JP = SP ? null === (PP = ZP.current) || void 0 === PP ? void 0 : PP.querySelector(`[data-hud-row="${SP}"]`) : null;
+         const pt = bt ? null === (tt = It.current) || void 0 === tt ? void 0 : tt.querySelector(`[data-hud-row="${bt}"]`) : null;
```
