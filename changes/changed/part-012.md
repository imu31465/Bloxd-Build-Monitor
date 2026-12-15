# Changed — Bundle Modifications Report (Part 012 / 080)

- **Updated at**: `2026-12-16T01:15 JST`
- **Part**: `12 / 80` (**287** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 011](part-011.md) · [Part 013 →](part-013.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/266.js` (wzxp2c.0107583b → f5x29.8b65fa83 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/266.js` (50 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927)

#### 35. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L6747-L6790` → after: `L11310-L11327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R11310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L11310-L11327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/266.js#L11310-L11327) · [Before (L6747-L6790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/266.js#L6747-L6790)

```diff
-         }
-         return new RZ(op)
-       }
-       anyCategoryHasRedDots() {
-         for (const pp in this.info)
-           if (this.categoryHasRedDot(pp)) return !0;
-         return !1
-       }
-       doesCategoryExist(pp) {
-         return !(0, dp.G)(this.info[pp])
-       }
-       categoryHasRedDot(pp) {
-         return !0 === this.info[pp].redDot
-       }
-       updateCategoryRedDot(pp, op) {
-         this.info[pp].redDot = op
- ... (28 more removed lines; see GitHub link above)
+ 
+           function EU(DD) {
+             var JD, FD, kD, sD, UD, dD = DD[20] + "",
+               uD = DD[5](DD[21]) + "";
+             return {
+               c: function() {
+                 JD = (0, xD.bGB)("div"), FD = (0, xD.fLW)(dD), kD = (0, xD.DhX)(), sD = (0, xD.bGB)("div"), UD = (0, xD.fLW)(uD), (0, xD.Ljt)(JD, "class", "vc-table-col"), (0, xD.Ljt)(sD, "class", "vc-table-col vc-table-col-2")
+               },
+               m: function(DD, dD) {
+                 (0, xD.$Tr)(DD, JD, dD), (0, xD.R3I)(JD, FD), (0, xD.$Tr)(DD, kD, dD), (0, xD.$Tr)(DD, sD, dD), (0, xD.R3I)(sD, UD)
+               },
+               p: function(DD, JD) {
+                 1 & JD && dD !== (dD = DD[20] + "") && (0, xD.rTO)(FD, dD), 1 & JD && uD !== (uD = DD[5](DD[21]) + "") && (0, xD.rTO)(UD, uD)
+               },
+               d: function(DD) {
+                 DD && (0, xD.ogt)(JD), DD && (0, xD.ogt)(kD), DD && (0, xD.ogt)(sD)
+ ... (2 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L6792-L6862` → after: `L11329-L11344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R11329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L11329-L11344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/266.js#L11329-L11344) · [Before (L6792-L6862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/266.js#L6792-L6862)

```diff
-         }
-       }
-       return Zp
-     }
- 
-     function yZ(pp, op, gp, Zp, Tp) {
-       if (null !== op && !Zp) return op;
-       if (null === gp || !pp[gp] || Tp && !Zp) {
-         const op = (0, Yg.j)(pp);
-         return op.length > 0 ? op[0] : null
-       }
-       return gp
-     }
- 
-     function sZ(pp, op, gp) {
-       if ((0, dp.G)(pp) || 0 === Object.keys(pp).length) return {
- ... (55 more removed lines; see GitHub link above)
+ 
+           function YU(DD) {
+             var JD, FD, kD, sD, UD, dD, uD;
+             return {
+               c: function() {
+                 JD = (0, xD.bGB)("div"), FD = (0, xD.bGB)("textarea"), kD = (0, xD.DhX)(), sD = (0, xD.bGB)("div"), UD = (0, xD.bGB)("textarea"), (0, xD.Ljt)(FD, "class", "vc-table-input"), (0, xD.Ljt)(JD, "class", "vc-table-col"), (0, xD.Ljt)(UD, "class", "vc-table-input"), (0,  … [truncated]
+               },
+               m: function(pD, zD) {
+                 (0, xD.$Tr)(pD, JD, zD), (0, xD.R3I)(JD, FD), (0, xD.BmG)(FD, DD[2]), (0, xD.$Tr)(pD, kD, zD), (0, xD.$Tr)(pD, sD, zD), (0, xD.R3I)(sD, UD), (0, xD.BmG)(UD, DD[3]), dD || (uD = [(0, xD.oLt)(FD, "input", DD[11]), (0, xD.oLt)(UD, "input", DD[12])], dD = !0)
+               },
+               p: function(DD, JD) {
+                 4 & JD && (0, xD.BmG)(FD, DD[2]), 8 & JD && (0, xD.BmG)(UD, DD[3])
+               },
+               d: function(DD) {
+                 DD && (0, xD.ogt)(JD), DD && (0, xD.ogt)(kD), DD && (0, xD.ogt)(sD), dD = !1, (0, xD.j7q)(uD)
+               }
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L6864-L6877` → after: `L11346-L11386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R11346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L11346-L11386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/266.js#L11346-L11386) · [Before (L6864-L6877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/266.js#L6864-L6877)

```diff
-             case "text":
-             case "number":
-               var Cp, ip, Up;
-               if ((null === Op || void 0 === Op ? void 0 : Op.userInput) !== Dp.userInput) zp[Ip] = null !== (Cp = null !== (ip = Dp.userInput.initialValue) && void 0 !== ip ? ip : bp) && void 0 !== Cp ? Cp : "";
-               else zp[Ip] = null !== (Up = null !== bp && void 0 !== bp ? bp : Dp.userInput.initialValue) && void 0 !== Up ? Up : "";
-               return;
-             case "color":
-               var rp, Vp, vp;
-               if ((null === Op || void 0 === Op ? void 0 : Op.userInput) !== Dp.userInput) zp[Ip] = null !== (rp = null !== (Vp = Dp.userInput.initialValue) && void 0 !== Vp ? Vp : bp) && void 0 !== rp ? rp : "#000000";
-               else zp[Ip] = null !== (vp = null !== bp && void 0 !== bp ? bp : Dp.userInput.initialValue) && void 0 !== vp ? vp : "#000000";
-               return;
-             case "player": {
-               const pp = (0, lp.h)(Zp, Tp, Dp.userInput);
-               return void(bp && pp.includes(bp) ? zp[Ip] = bp : zp[Ip] = pp.length > 0 ? pp[0] : null)
+           }
+ 
+           function MU(DD) {
+             var JD, FD, kD, sD, UD, dD;
+             return (JD = new zJ.Z({
+               props: {
+                 name: "delete"
+               }
+             })).$on("click", (function() {
+               return DD[14](DD[20])
+             })), kD = new yJ({
+               props: {
+                 content: [DD[20], DD[21]].join("=")
+               }
+             }), (UD = new zJ.Z({
+               props: {
+ ... (25 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L6880-L6952` → after: `L11389-L11420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R11389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L11389-L11420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/266.js#L11389-L11420) · [Before (L6880-L6952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/266.js#L6880-L6952)

```diff
-         };
-       for (const ap in pp)
-         for (const gp in pp[ap].items) {
-           var Dp;
-           const Zp = pp[ap].items[gp];
-           Op(ap, gp, null === (Dp = op[ap]) || void 0 === Dp ? void 0 : Dp.items[gp], Zp)
-         }
-       return zp
-     }
-     const LZ = (0, mp.memo)((function(pp) {
-       let {
-         show: op,
-         LegacySidebar: gp
-       } = pp;
-       const {
-         t: Tp
- ... (57 more removed lines; see GitHub link above)
+ 
+           function NU(DD) {
+             var JD, FD, kD, sD;
+             return (JD = new zJ.Z({
+               props: {
+                 name: "cancel"
+               }
+             })).$on("click", DD[9]), (kD = new zJ.Z({
+               props: {
+                 name: "done"
+               }
+             })).$on("click", (function() {
+               return DD[13](DD[20])
+             })), {
+               c: function() {
+                 (0, xD.YCL)(JD.$$.fragment), FD = (0, xD.DhX)(), (0, xD.YCL)(kD.$$.fragment)
+ ... (16 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L6954-L6981` → after: `L11422-L11428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R11422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L11422-L11428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/266.js#L11422-L11428) · [Before (L6954-L6981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/266.js#L6954-L6981)

```diff
-           })
-         },
-         zo = pp => {
-           const op = sZ(pp, Vp, !0);
-           return (0 === Object.keys(op.shopInfo).length || hp.current && !(0, Yg.o)(op.shopInfo)) && Op.b.closePage(ap.t.SHOP), {
-             ...op,
-             userInputsPerItem: JZ(op.shopInfo, Vp.shopInfo, Vp.userInputsPerItem, Bp, Ip)
-           }
-         },
-         Oo = () => {
-           var pp;
-           return null !== (pp = Ep.current) && void 0 !== pp ? pp : Vp
-         },
-         Do = pp => {
-           const op = Oo(),
-             gp = sZ(pp, op, !1);
- ... (12 more removed lines; see GitHub link above)
+           }
+ 
+           function aU(DD) {
+             var JD, FD, kD, sD, UD, dD, uD;
+ 
+             function pD(DD, JD) {
+               return DD[1] === DD[23] ? YU : EU
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L6983-L7029` → after: `L11430-L11436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R11430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L11430-L11436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/266.js#L11430-L11436) · [Before (L6983-L7029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/266.js#L6983-L7029)

```diff
-           })))
-         },
-         Bo = (pp, op, gp) => {
-           const Zp = Vp.selectedCategoryKey,
-             Tp = FZ(Zp, pp),
-             zp = null !== gp && void 0 !== gp ? gp : Vp.userInputsPerItem[Tp],
-             Op = {
-               categoryKey: Zp,
-               itemKey: pp,
-               userInput: zp
-             };
-           if (Ap.current = Zp, op.isRewardedAd) {
-             if (Date.now() - Xp.current < 5e3) return;
-             (0, Up.ib)((() => {
-               var gp, Zp, zp;
-               console.log("bought rewarded ad");
- ... (31 more removed lines; see GitHub link above)
+             var zD = pD(DD),
+               jD = zD(DD),
+               tD = [NU, MU],
+               eD = [];
+ 
+             function yD(DD, JD) {
+               return DD[1] === DD[23] ? 0 : 1
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L7031-L7114` → after: `L11438-L11459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R11438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L11438-L11459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/266.js#L11438-L11459) · [Before (L7031-L7114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/266.js#L7031-L7114)

```diff
-             op.onBoughtMessage && To(op.onBoughtMessage)
-           }
-         },
-         Io = (pp, op) => {
-           if (null === op || !pp.shopInfo[op]) return pp;
-           let gp = pp.redDotInfo;
-           return gp.categoryHasRedDot(op) && (gp.updateCategoryRedDot(op, !1), gp = gp.shallowCopy()), {
-             ...pp,
-             selectedCategoryKey: op,
-             redDotInfo: gp
-           }
-         },
-         jo = pp => {
-           ao(), vp((op => Io(op, pp)))
-         };
-       (0, sp.f)(Pp.i, (() => {
- ... (68 more removed lines; see GitHub link above)
+             return sD = yD(DD), UD = eD[sD] = tD[sD](DD), {
+               c: function() {
+                 JD = (0, xD.bGB)("div"), jD.c(), FD = (0, xD.DhX)(), kD = (0, xD.bGB)("div"), UD.c(), dD = (0, xD.DhX)(), (0, xD.Ljt)(kD, "class", "vc-table-col vc-table-col-1 vc-table-action"), (0, xD.Ljt)(JD, "class", "vc-table-row")
+               },
+               m: function(DD, UD) {
+                 (0, xD.$Tr)(DD, JD, UD), jD.m(JD, null), (0, xD.R3I)(JD, FD), (0, xD.R3I)(JD, kD), eD[sD].m(kD, null), (0, xD.R3I)(JD, dD), uD = !0
+               },
+               p: function(DD, dD) {
+                 zD === (zD = pD(DD)) && jD ? jD.p(DD, dD) : (jD.d(1), (jD = zD(DD)) && (jD.c(), jD.m(JD, FD)));
+                 var uD = sD;
+                 (sD = yD(DD)) === uD ? eD[sD].p(DD, dD) : ((0, xD.dvw)(), (0, xD.etI)(eD[uD], 1, 1, (function() {
+                   eD[uD] = null
+                 })), (0, xD.gbL)(), (UD = eD[sD]) ? UD.p(DD, dD) : (UD = eD[sD] = tD[sD](DD)).c(), (0, xD.Ui)(UD, 1), UD.m(kD, null))
+               },
+               i: function(DD) {
+                 uD || ((0, xD.Ui)(UD), uD = !0)
+ ... (6 more added lines; see GitHub link above)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L7140-L7190` → after: `L11462-L11492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R11462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L11462-L11492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/266.js#L11462-L11492) · [Before (L7140-L7190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/266.js#L7140-L7190)

```diff
-           }, ap) : (0, Rp.jsxs)(Zp.b, {
-             level: 3,
-             size: "medium",
-             interactive: !Ip.userInput && Up,
-             className: zp()("ShopItem", {
-               ShopItemNoInput: !Ip.userInput,
-               ShopItemNoInputCanBuy: !Ip.userInput && Up,
-               ShopItemNoInputSelected: Ip.isSelected,
-               ShopItemEnchant: !!rp
-             }),
-             "data-pad-focusable": !Ip.userInput || void 0,
-             "data-pad-unavailable": !Ip.userInput && !Up || void 0,
-             "data-pad-repeat": null !== (Op = (0, Pp.b)(Ip)) && void 0 !== Op ? Op : void 0,
-             "data-pad-repeat-wait": Vp.awaitingPurchase || void 0,
-             onClick: () => {
-               if (rp && Kp.current) {
- ... (35 more removed lines; see GitHub link above)
+           }
+ 
+           function RU(DD) {
+             for (var JD, FD, kD, sD, UD = DD[0], dD = [], uD = 0; uD < UD.length; uD += 1) dD[uD] = aU(mU(DD, UD, uD));
+             var pD = function(DD) {
+                 return (0, xD.etI)(dD[DD], 1, 1, (function() {
+                   dD[DD] = null
+                 }))
+               },
+               zD = null;
+             return UD.length || (zD = KU()), {
+               c: function() {
+                 JD = (0, xD.bGB)("div"), (FD = (0, xD.bGB)("div")).innerHTML = '<div class="vc-table-col">Key</div> \n    <div class="vc-table-col vc-table-col-2">Value</div> \n    <div class="vc-table-col vc-table-col-1 vc-table-action"></div>', kD = (0, xD.DhX)();
+                 for (var DD = 0; DD < dD.length; DD += 1) dD[DD].c();
+                 zD && zD.c(), (0, xD.Ljt)(FD, "class", "vc-table-row"), (0, xD.Ljt)(JD, "class", "vc-table")
+               },
+ ... (15 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L7192-L7228` → after: `L11494-L11520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R11494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L11494-L11520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/266.js#L11494-L11520) · [Before (L7192-L7228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/266.js#L7192-L7228)

```diff
-               })
-             }), (0, Rp.jsxs)("div", {
-               className: "ShopItemRight",
-               children: [(0, Rp.jsxs)("div", {
-                 className: "ShopItemHeader",
-                 children: [(0, Rp.jsx)("div", {
-                   className: "ShopItemHeaderTitle",
-                   children: (0, Rp.jsx)(Mp.d, {
-                     text: dp
-                   })
-                 }), (0, Rp.jsx)("div", {
-                   className: "ShopItemHeaderDescription",
-                   children: (0, Rp.jsx)(Mp.d, {
-                     text: Ip.description
-                   })
-                 })]
- ... (21 more removed lines; see GitHub link above)
+               },
+               i: function(DD) {
+                 if (!sD) {
+                   for (var JD = 0; JD < UD.length; JD += 1)(0, xD.Ui)(dD[JD]);
+                   sD = !0
+                 }
+               },
+               o: function(DD) {
+                 dD = dD.filter(Boolean);
+                 for (var JD = 0; JD < dD.length; JD += 1)(0, xD.etI)(dD[JD]);
+                 sD = !1
+               },
+               d: function(DD) {
+                 DD && (0, xD.ogt)(JD), (0, xD.RMB)(dD, DD), zD && zD.d()
+               }
+             }
+ ... (11 more added lines; see GitHub link above)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L7230-L7330` → after: `L11522-L11531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R11522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L11522-L11531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/266.js#L11522-L11531) · [Before (L7230-L7330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/266.js#L7230-L7330)

```diff
-                 }), ("dropdown" !== Ip.userInput.type || !Ip.userInput.autoSubmit) && (0, Rp.jsx)(Dp.d, {
-                   className: "ItemCostButton",
-                   disabled: !Up && null !== bp,
-                   onClick: () => {
-                     vp()
-                   },
-                   children: (0, Rp.jsx)(kZ, {
-                     item: Ip,
-                     cost: jp,
-                     currencyAmounts: Vp.currencyAmounts
-                   })
-                 })]
-               })]
-             }), !Ip.userInput && (0, Rp.jsx)("div", {
-               className: "ShopItemNoInputCost",
-               children: (0, Rp.jsx)(kZ, {
- ... (85 more removed lines; see GitHub link above)
+ 
+                   function dD(DD) {
+                     try {
+                       uD(kD.throw(DD))
+                     } catch (DD) {
+                       UD(DD)
+                     }
+                   }
+ 
+                   function uD(DD) {
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L7332-L7339` → after: `L11533-L11560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R11533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L11533-L11560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/266.js#L11533-L11560) · [Before (L7332-L7339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/266.js#L7332-L7339)

```diff
-                     return op === qg ? {
-                       id: op,
-                       title: pp("loadoutShop:title"),
-                       redDot: !1
-                     } : {
-                       id: op,
-                       title: pp(null !== (gp = Vp.shopInfo[op].customTitle) && void 0 !== gp ? gp : op),
-                       redDot: Vp.redDotInfo.categoryHasRedDot(op)
+                     DD.done ? sD(DD.value) : (JD = DD.value, JD instanceof FD ? JD : new FD((function(DD) {
+                       DD(JD)
+                     }))).then(xD, dD)
+                   }
+                   uD((kD = kD.apply(DD, JD || [])).next())
+                 }))
+               },
+               dD = iU.getSingleton(iU, "VConsoleStorageModel"),
+               uD = TU.updateTime;
+             (0, xD.FIv)(DD, uD, (function(DD) {
+               return kD(10, sD = DD)
+             }));
+             var pD = [],
+               zD = -1,
+               jD = "",
+               tD = "",
+ ... (12 more added lines; see GitHub link above)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L7341-L7377` → after: `L11562-L11563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R11562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L11562-L11563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/266.js#L11562-L11563) · [Before (L7341-L7377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/266.js#L7341-L7377)

```diff
-                   })),
-                   link: dp ? {
-                     faIcon: "users-gear",
-                     title: pp("lobbyManageEntry:manageLobby"),
-                     onClick: Ro
-                   } : void 0,
-                   selectedItemId: So ? qg : Co,
-                   onClick: pp => {
-                     pp !== qg ? jo(pp) : So || jo(Cg(Vp.shopInfo)[0].categoryKey)
-                   },
-                   padStartsOnTab: (0, Pp.c)(Co)
-                 };
-               return gp ? (0, Rp.jsx)(gp, {
-                 ...op
-               }) : (0, Rp.jsx)(kp.b, {
-                 ...op
- ... (21 more removed lines; see GitHub link above)
+                   }), JD)
+                 })))
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L7379-L8062` → after: `L11565-L11579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R11565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L11565-L11579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/266.js#L11565-L11579) · [Before (L7379-L8062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/266.js#L7379-L8062)

```diff
-               canAfford: Uo,
-               message: Vp.onBoughtInfo
-             }), So && op && (0, Rp.jsxs)(Rp.Fragment, {
-               children: [so, (0, Rp.jsx)(Mg, {
-                 shopInfo: Vp.shopInfo,
-                 selectedCategoryKey: Co,
-                 selectCategory: jo,
-                 buy: Bo,
-                 canAfford: Uo,
-                 currencyAmounts: Vp.currencyAmounts
-               })]
-             }), null === vo && !So && (0, Rp.jsxs)(Rp.Fragment, {
-               children: [so, (0, Rp.jsx)("div", {
-                 className: "ShopItemsWrapper",
-                 children: (0, Rp.jsx)("div", {
-                   className: "ShopItemsInner",
- ... (668 more removed lines; see GitHub link above)
+               hD = function(DD) {
+                 return UD(void 0, void 0, void 0, cF().mark((function JD() {
+                   return cF().wrap((function(JD) {
+                     for (;;) switch (JD.prev = JD.next) {
+                       case 0:
+                         if (jD === DD) {
+                           JD.next = 3;
+                           break
+                         }
+                         return JD.next = 3, dD.removeItem(DD);
+                       case 3:
+                         dD.setItem(jD, tD), eD();
+                       case 5:
+                       case "end":
+                         return JD.stop()
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L8064-L8164` → after: `L11581-L11689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R11581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L11581-L11689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/266.js#L11581-L11689) · [Before (L8064-L8164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/266.js#L8064-L8164)

```diff
-                   },
-                   confirmText: "store:cancelSubscription",
-                   confirmTooltip: "",
-                   cancelText: "store:keepSubscription",
-                   cancelTooltip: "",
-                   destructive: !0,
-                   unlockPointerKey: "rankSubscriptionCancel"
-                 }).getResult()
-               }(Bp, Fp, mp(Up.currentPeriodEnd, (0, Jp.o)(ap.code, "store:cancelKeepsUntil")))))
-             },
-             children: Dp("store:cancelSubscription")
-           })]
-         }), null !== bp && (0, Xp.jsx)("div", {
-           className: "RankSubscriptionManageError SmallTextBold",
-           children: Dp(bp)
-         })]
- ... (85 more removed lines; see GitHub link above)
+                   }), JD)
+                 })))
+               },
+               rD = function(DD, JD, FD) {
+                 return UD(void 0, void 0, void 0, cF().mark((function sD() {
+                   return cF().wrap((function(sD) {
+                     for (;;) switch (sD.prev = sD.next) {
+                       case 0:
+                         kD(2, jD = DD), kD(3, tD = JD), kD(1, zD = FD);
+                       case 3:
+                       case "end":
+                         return sD.stop()
+                     }
+                   }), sD)
+                 })))
+               };
+ ... (93 more added lines; see GitHub link above)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L8166-L9167` → after: `L11691-L11753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R11691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L11691-L11753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/266.js#L11691-L11753) · [Before (L8166-L9167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/266.js#L8166-L9167)

```diff
-               })
-             } catch (op) {
-               Up("refunding", op, "store:retiredRankRefundFailed")
-             }
-           }().finally((() => {
-             zp(!1)
-           }))
-         },
-         children: gp("store:retiredRankRefund")
-       })
-     }
-   },
-   38345: (pp, op, gp) => {
-     gp.d(op, {
-       d: () => tp
-     });
- ... (986 more removed lines; see GitHub link above)
+               }, FD
+             }(dJ),
+             PU = function() {
+               function FD(DD) {
+                 var sD = this;
+                 if (this.version = "3.15.1", this.isInited = !1, this.option = {}, this.compInstance = void 0, this.pluginList = {}, this.log = void 0, this.system = void 0, this.network = void 0, FD.instance && FD.instance instanceof FD) return console.debug("[vConsole] vConsole … [truncated]
+                 if (FD.instance = this, this.isInited = !1, this.option = {
+                     defaultPlugins: ["system", "network", "element", "storage"],
+                     log: {},
+                     network: {},
+                     storage: {}
+                   }, JD.Kn(DD))
+                   for (var UD in DD) this.option[UD] = DD[UD];
+                 void 0 !== this.option.maxLogNumber && (this.option.log.maxLogNumber = this.option.maxLogNumber, console.debug("[vConsole] Deprecated option: `maxLogNumber`, use `log.maxLogNumber` instead.")), void 0 !== this.option.onClearLog && console.debug("[vConsole] Depreca … [truncated]
+                 var xD, dD = function() {
+                   sD.isInited || (sD._initComponent(), sD._autoRun())
+ ... (47 more added lines; see GitHub link above)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L9836-L11262` → after: `L11756-L11893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R11756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L11756-L11893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/266.js#L11756-L11893) · [Before (L9836-L11262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/266.js#L9836-L11262)

```diff
-               })
-             },
-             children: [(0, bp.jsx)(ap.e, {
-               name: qp ? "check" : "copy"
-             }), " ", Zp(qp ? "general:copied" : "crosshairSettings:copy")]
-           }), (0, bp.jsx)(Ip.b, {
-             className: "CrosshairPaste",
-             domRef: rp,
-             ariaLabel: Zp("crosshairSettings:paste"),
-             placeholderText: Zp("crosshairSettings:paste"),
-             onValueChange: pp => {
-               const op = (0, lp.g)(pp);
-               Sp(!op && pp.trim().length >= lp.d), op && (gp(op), rp.current.value = "", Vp())
-             }
-           })]
-         }), ip && (0, bp.jsx)("input", {
- ... (1411 more removed lines; see GitHub link above)
+                 this._updateComponentByOptions()
+               }, sD._updateComponentByOptions = function() {
+                 if (this.compInstance) {
+                   if (this.compInstance.theme !== this.option.theme) {
+                     var DD = this.option.theme;
+                     DD = "light" !== DD && "dark" !== DD ? "" : DD, this.compInstance.theme = DD
+                   }
+                   this.compInstance.disableScrolling !== this.option.disableLogScrolling && (this.compInstance.disableScrolling = !!this.option.disableLogScrolling)
+                 }
+               }, sD.setSwitchPosition = function(DD, JD) {
+                 this.compInstance.switchButtonPosition = {
+                   x: DD,
+                   y: JD
+                 }
+               }, sD._autoRun = function() {
+                 for (var DD in this.isInited = !0, this.pluginList) this._initPlugin(this.pluginList[DD]);
+ ... (122 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/267.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/267.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/267.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/267.js#L2)

```diff
- export const ids = [267];
+ export const ids = [267, 268];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/267.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/267.js#L4)

```diff
-   37887: (pp, op, gp) => {
+   38027: (DD, JD, FD) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/267.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/267.js#L6-L7)

```diff
-       coreDevTools: () => Tp,
-       devTools: () => zp
+       GemsBought: () => vD
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L9` → after: `L8-L502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L8-L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/267.js#L8-L502) · [Before (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/267.js#L9)

```diff
-     var Zp = gp(1678);
+     var kD = FD(66),
+       sD = FD(1319),
+       UD = FD.n(sD),
+       xD = FD(1447),
+       dD = FD(4575),
+       uD = FD(38034),
+       pD = FD(6738),
+       zD = FD(2449),
+       jD = FD(4838),
+       tD = FD(2349),
+       eD = FD(5868),
+       yD = FD(4563),
+       hD = FD(2335),
+       rD = FD(2326),
+       GD = FD(2340),
+       BD = FD(1349);
+ ... (479 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L11-L23` → after: `L504-L515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L504-L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/267.js#L504-L515) · [Before (L11-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/267.js#L11-L23)

```diff
-       tools: gp(37892).d,
-       downloadScene: async () => {
-         throw new Error("This client can't download the scene")
-       },
-       setAmbientLightIntensity: async () => {
-         throw new Error("This client can't set the ambient light")
-       },
-       capturePhoto: async () => {
-         throw new Error("No game is drawing yet")
-       },
-       snapshotNextFrame: async () => {
-         throw new Error("No game is drawing yet")
-       }
+       stop: () => cD,
+       fade: () => cD,
+       rate: () => cD,
+       stopsAtOnce: () => !1,
+       isAlive: () => !1,
+       getDurationMs: () => 0,
+       getVolume: () => 0,
+       getRelativeVolume: () => 0,
+       setRelativeVolume: () => cD,
+       setPannerAttr: () => cD,
+       setPosition: () => cD,
+       setMuffle: () => cD
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L27-L50` → after: `L639-L735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L639-L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/267.js#L639-L735) · [Before (L27-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/267.js#L27-L50)

```diff
-         this.host = Tp
-       }
-       setHost(pp) {
-         this.host = null !== pp && void 0 !== pp ? pp : Tp
-       }
-       supports(pp) {
-         return this.host.tools.has(pp)
-       }
-       downloadScene(pp, op) {
-         return this.host.downloadScene(pp, op)
-       }
-       setAmbientLightIntensity(pp) {
-         return this.host.setAmbientLightIntensity(pp)
-       }
-       capturePhoto(pp, op, gp) {
-         return this.host.capturePhoto(pp, op, gp)
- ... (8 more removed lines; see GitHub link above)
+         this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new rD.e, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, yD.h.subscribe("appManagerUpdated|soundVolume", (DD => {
+           const JD = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
+           for (const FD of JD) FD.setGlobalVolume(DD)
+         }))
+       }
+       play(DD, JD) {
+         var FD;
+         let UD, xD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (FD = (0, tD.e)()) || void 0 === FD ? void 0 : FD.pY,
+           dD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : eD.c,
+           uD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : eD.e,
+           zD = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
+         var yD;
+         (0, tD.e)() ? UD = !!Array.isArray(xD) || (0, pD.b)(xD) !== (null === (yD = (0, tD.e)()) || void 0 === yD ? void 0 : yD.pY): UD = !1;
+         const hD = (0, kD.o)(DD),
+           GD = this.loadSound(UD ? this.spatialSounds : this.stereoSounds, DD);
+         if (!UD) {
+ ... (81 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/268.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/268.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813)

#### 1. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/268.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/268.js#L2)

```diff
- export const ids = [267, 268];
+ export const ids = [268];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/268.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/268.js#L4)

```diff
-   37892: (pp, op, gp) => {
+   38043: (DD, JD, FD) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/268.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/268.js#L6)

```diff
-       d: () => Zp
+       b: () => sD
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L8` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/268.js#L8-L12) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/268.js#L8)

```diff
-     const Zp = new Set(["chunkBorders"])
+     var kD = FD(3278);
+ 
+     function sD(DD) {
+       return DD === (0, kD.e)().XE ? (0, kD.e)().pY : DD
+     }
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L10` → after: `L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/268.js#L14) · [Before (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/268.js#L10)

```diff
-   37887: (pp, op, gp) => {
+   38034: (DD, JD, FD) => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L12-L13` → after: `L16-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L16-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/268.js#L16-L17) · [Before (L12-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/268.js#L12-L13)

```diff
-       coreDevTools: () => Tp,
-       devTools: () => zp
+       soundManager: () => ZD,
+       soundVolumes: () => ID
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L15` → after: `L19-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L19-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/268.js#L19-L46) · [Before (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/268.js#L15)

```diff
-     var Zp = gp(1678);
+     var kD = FD(12619),
+       sD = FD(870),
+       UD = FD(7616),
+       xD = FD(12612),
+       dD = FD(38040),
+       uD = FD(38095),
+       pD = FD(38043),
+       zD = FD(439),
+       jD = FD.n(zD),
+       tD = FD(3278),
+       eD = FD(38087),
+       yD = FD(22),
+       hD = FD(18),
+       rD = FD(38047),
+       GD = FD(38054),
+       BD = FD(38059),
+ ... (12 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L17-L29` → after: `L48-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L48-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/268.js#L48-L59) · [Before (L17-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/268.js#L17-L29)

```diff
-       tools: gp(37892).d,
-       downloadScene: async () => {
-         throw new Error("This client can't download the scene")
-       },
-       setAmbientLightIntensity: async () => {
-         throw new Error("This client can't set the ambient light")
-       },
-       capturePhoto: async () => {
-         throw new Error("No game is drawing yet")
-       },
-       snapshotNextFrame: async () => {
-         throw new Error("No game is drawing yet")
-       }
+       stop: () => cD,
+       fade: () => cD,
+       rate: () => cD,
+       stopsAtOnce: () => !1,
+       isAlive: () => !1,
+       getDurationMs: () => 0,
+       getVolume: () => 0,
+       getRelativeVolume: () => 0,
+       setRelativeVolume: () => cD,
+       setPannerAttr: () => cD,
+       setPosition: () => cD,
+       setMuffle: () => cD
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L33-L56` → after: `L183-L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L183-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/268.js#L183-L279) · [Before (L33-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/268.js#L33-L56)

```diff
-         this.host = Tp
-       }
-       setHost(pp) {
-         this.host = null !== pp && void 0 !== pp ? pp : Tp
-       }
-       supports(pp) {
-         return this.host.tools.has(pp)
-       }
-       downloadScene(pp, op) {
-         return this.host.downloadScene(pp, op)
-       }
-       setAmbientLightIntensity(pp) {
-         return this.host.setAmbientLightIntensity(pp)
-       }
-       capturePhoto(pp, op, gp) {
-         return this.host.capturePhoto(pp, op, gp)
- ... (8 more removed lines; see GitHub link above)
+         this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new rD.e, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, yD.h.subscribe("appManagerUpdated|soundVolume", (DD => {
+           const JD = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
+           for (const FD of JD) FD.setGlobalVolume(DD)
+         }))
+       }
+       play(DD, JD) {
+         var FD;
+         let UD, xD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (FD = (0, tD.e)()) || void 0 === FD ? void 0 : FD.pY,
+           dD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : eD.c,
+           uD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : eD.e,
+           zD = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
+         var yD;
+         (0, tD.e)() ? UD = !!Array.isArray(xD) || (0, pD.b)(xD) !== (null === (yD = (0, tD.e)()) || void 0 === yD ? void 0 : yD.pY): UD = !1;
+         const hD = (0, kD.o)(DD),
+           GD = this.loadSound(UD ? this.spatialSounds : this.stereoSounds, DD);
+         if (!UD) {
+ ... (81 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/269.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/269.js` (49 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70)

#### 1. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/269.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/269.js#L2)

```diff
- export const ids = [269];
+ export const ids = [268, 269];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/269.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/269.js#L4)

```diff
-   41120: (pp, op, gp) => {
+   41731: (DD, JD, FD) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L6-L8` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/269.js#L6) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/269.js#L6-L8)

```diff
-       isMoreOptionsInFooter: () => tp,
-       isOnboardingShort: () => ep,
-       showOnboardingPopup: () => fp
+       GiftOpening: () => xJ
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L10-L11` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/269.js#L8-L9) · [Before (L10-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/269.js#L10-L11)

```diff
-     var Zp = gp(64),
-       Tp = gp(1396),
+     var kD = FD(66),
+       sD = FD(1319),
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L13-L32` → after: `L11-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L11-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/269.js#L11-L27) · [Before (L13-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/269.js#L13-L32)

```diff
-       Op = gp(1521),
-       Dp = gp(1639),
-       ap = gp(1840),
-       Bp = gp(2893),
-       Ip = gp(1954),
-       lp = gp(1655),
-       bp = gp(1205),
-       jp = gp(6435),
-       qp = gp(2073),
-       Cp = gp(441),
-       ip = gp(2067),
-       Up = gp(3257),
-       rp = gp(1446),
-       dp = gp(38470),
-       Vp = gp(4191),
-       vp = gp(2958),
- ... (4 more removed lines; see GitHub link above)
+       xD = FD(1447),
+       dD = FD(18),
+       uD = FD(1902),
+       pD = FD(4706),
+       zD = FD(6738),
+       jD = FD(1862),
+       tD = FD(1788),
+       eD = FD(2449),
+       yD = FD(4682),
+       hD = FD(4108),
+       rD = FD(1385),
+       GD = FD(5868),
+       BD = FD(1349);
+     const LD = {
+       festive: "\ud83c\udf84 \u26c4 \ud83c\udf81",
+       sweater: "\u2744"
+ ... (1 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L36-L37` → after: `L31-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L31-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/269.js#L31-L36) · [Before (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/269.js#L36-L37)

```diff
-         open: op,
-         onToggle: gp
+         wrap: JD,
+         className: FD,
+         rootRef: kD,
+         bodyRef: sD,
+         lidRef: xD,
+         seamRef: dD
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L39-L51` → after: `L38-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L38-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/269.js#L38-L91) · [Before (L39-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/269.js#L39-L51)

```diff
-       const {
-         t: Zp
-       } = (0, Op.D)();
-       return (0, Fp.jsxs)("button", {
-         type: "button",
-         className: "OnboardingMoreOptions",
-         "aria-expanded": op,
-         "aria-controls": op ? Ap : void 0,
-         onClick: () => {
-           op || (0, jp.k)("more"), gp()
-         },
-         children: [Zp("homePage:onboardingMoreOptions"), (0, Fp.jsx)(Rp.e, {
-           name: op ? "caret-up" : "caret-down"
+       const uD = LD[JD];
+       return (0, BD.jsxs)("div", {
+         className: UD()("GiftBox", `GiftBoxWrap_${JD}`, FD),
+         ref: kD,
+         children: [(0, BD.jsx)("div", {
+           className: "GiftBoxPlinth"
+         }), (0, BD.jsxs)("div", {
+           className: "GiftBoxBody",
+           ref: sD,
+           children: [(0, BD.jsxs)("div", {
+             className: "GiftBoxCube",
+             children: [(0, BD.jsxs)("div", {
+               className: "GiftBoxFace GiftBoxFront",
+               children: [uD && (0, BD.jsx)("span", {
+                 className: "GiftBoxPrint",
+                 children: uD
+ ... (38 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L55-L74` → after: `L95-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L95-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/269.js#L95-L97) · [Before (L55-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/269.js#L55-L74)

```diff
-     const sp = Object.entries(qp.d).filter((pp => {
-       let [, op] = pp;
-       return "default" === op.cosmeticPack
-     }));
- 
-     function Jp(pp) {
-       return ip.d.default.colourGroups[pp].colours.map(((pp, op) => {
-         let {
-           rbg: gp,
-           order: Zp
-         } = pp;
-         return {
-           rbg: gp,
-           order: Zp,
-           index: op
-         }
- ... (4 more removed lines; see GitHub link above)
+     var fD = FD(6548),
+       nD = FD(4874),
+       qD = FD(3940);
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L77-L80` → after: `L100-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L100-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/269.js#L100-L109) · [Before (L77-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/269.js#L77-L80)

```diff
-       var gp;
-       if (void 0 === op || "default" !== (null === (gp = (0, Up.j)(pp, op)) || void 0 === gp ? void 0 : gp.cosmeticPack)) return null;
-       const Zp = (0, Up.g)(op);
-       return Zp && [Zp[0], Number(Zp[1])]
+       const [FD] = JD.cosmeticPacks;
+       return void 0 !== FD ? (0, qD.j)(FD) : JD.superDays > 0 ? DD("paymentHistory:superRankDays", {
+         count: JD.superDays
+       }) : JD.hyperDays > 0 ? DD("paymentHistory:hyperRankDays", {
+         count: JD.hyperDays
+       }) : void 0 !== JD.seasonPassLevel ? DD("paymentHistory:seasonPassLevel", {
+         level: JD.seasonPassLevel
+       }) : DD("paymentHistory:premiumCurrency", {
+         count: JD.premiumCurrency
+       })
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L83-L84` → after: `L112-L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L112-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/269.js#L112-L120) · [Before (L83-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/269.js#L83-L84)

```diff
-     function np(pp, op, gp) {
-       return `${pp}_${op}_${gp}`
+     function cD(DD) {
+       var JD, FD;
+       const {
+         t: kD
+       } = (0, xD.I)(), sD = (0, nD.h)(null !== (JD = DD.message) && void 0 !== JD ? JD : "");
+       return null === sD ? null : kD(sD.key, {
+         name: DD.recipientName,
+         tier: null !== (FD = DD.tierLabel) && void 0 !== FD ? FD : ""
+       })
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L89-L92` → after: `L125-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L125-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/269.js#L125-L126) · [Before (L89-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/269.js#L89-L92)

```diff
-         label: op,
-         colours: gp,
-         picked: Zp,
-         onPick: Tp
+         gift: JD,
+         shown: FD
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L96` → after: `L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/269.js#L130) · [Before (L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/269.js#L96)

```diff
-       } = (0, Op.D)();
+       } = (0, xD.I)(), sD = cD(JD);
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L98` → after: `L132-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L132-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/269.js#L132-L134) · [Before (L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/269.js#L98)

```diff
-         className: "OnboardingColours",
+         className: UD()("GiftOpeningCard", {
+           GiftOpeningCardShown: FD
+         }),
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L100` → after: `L136-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L136-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/269.js#L136-L139) · [Before (L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/269.js#L100)

```diff
-           className: "OnboardingColoursLabel",
+           className: "GiftOpeningItem SmallTextBold",
+           children: ID(kD, JD.items)
+         }), null !== sD && (0, BD.jsx)("div", {
+           className: "GiftOpeningCardMessage SmallTextLight",
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L103-L128` → after: `L142-L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L142-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/269.js#L142-L143) · [Before (L103-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/269.js#L103-L128)

```diff
-           className: "OnboardingSwatches",
-           role: "radiogroup",
-           "aria-label": op,
-           children: gp.map(((pp, op) => {
-             let {
-               rbg: gp,
-               index: Op
-             } = pp;
-             return (0, Fp.jsx)("button", {
-               type: "button",
-               className: zp()("OnboardingSwatch", {
-                 OnboardingSwatchSelected: Op === Zp
-               }),
-               style: {
-                 backgroundColor: `rgb(${gp.join(",")})`
-               },
- ... (10 more removed lines; see GitHub link above)
+           className: "GiftOpeningFrom SmallTextLight",
+           children: JD.senderName
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L135-L137` → after: `L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/269.js#L150) · [Before (L135-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/269.js#L135-L137)

```diff
-         moreOptions: op,
-         onToggleMoreOptions: gp,
-         moreOptionsBelowPresets: Tp
+         gift: JD
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L139-L272` → after: `L152-L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L152-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/269.js#L152-L155) · [Before (L139-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/269.js#L139-L272)

```diff
-       const {
-         t: Dp
-       } = (0, Op.D)(), {
-         userContext: ap,
-         isUserContextUpdating: Bp
-       } = (0, Sp.d)(), [, Ip] = (0, Zp.useReducer)((pp => pp + 1), 0), lp = (0, Zp.useRef)({}), bp = (0, Zp.useRef)(null), qp = (0, Zp.useRef)({}), ip = (0, vp.d)(), Up = {
-         ...ap.getPlayerCosmetics(),
-         ...bp.current
-       }, Rp = (0, Zp.useRef)(null);
-       (0, Zp.useEffect)((() => {
-         var pp;
-         op && (null === (pp = Rp.current) || void 0 === pp || pp.scrollIntoView({
-           block: "nearest"
-         }))
-       }), [op]);
-       const Jp = (pp, op) => {
- ... (118 more removed lines; see GitHub link above)
+       const FD = cD(JD);
+       return null === FD ? null : (0, BD.jsx)("div", {
+         className: "GiftOpeningIntroMessage SmallTextLight",
+         children: `"${FD}"`
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L281-L284` → after: `L161-L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L161-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/269.js#L161-L165) · [Before (L281-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/269.js#L281-L284)

```diff
-         disabled: op,
-         loading: gp,
-         onPress: Zp,
-         withIcon: Tp
+         gift: JD,
+         preview: FD,
+         analyticsValue: kD,
+         onReplay: sD,
+         onClose: UD
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L288-L303` → after: `L169-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L169-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/269.js#L169-L171) · [Before (L288-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/269.js#L288-L303)

```diff
-       } = (0, Op.D)();
-       return (0, Fp.jsxs)(Ip.d, {
-         className: "OnboardingSignInButton",
-         disabled: op,
-         loading: gp,
-         onClick: Zp,
-         children: [Tp && (0, Fp.jsx)(Rp.e, {
-           name: "user"
-         }), zp("appPrompts:signInAction")]
-       })
-     }
- 
-     function Pp(pp) {
-       const {
-         t: op
-       } = (0, Op.D)();
+       } = (0, xD.I)(), {
+         gameState: zD
+       } = (0, dD.p)(["gameState"]), eD = !FD && JD.items.cosmeticPacks.length > 0 && !(0, dD.i)(zD);
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L305-L319` → after: `L173-L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L173-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/269.js#L173-L197) · [Before (L305-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/269.js#L305-L319)

```diff
-         className: "OnboardingSignIn",
-         children: [(0, Fp.jsx)(Rp.e, {
-           className: "OnboardingSignInIcon",
-           name: "user"
-         }), (0, Fp.jsxs)("div", {
-           className: "OnboardingSignInText",
-           children: [(0, Fp.jsx)("span", {
-             children: op("appPrompts:signInTitle")
-           }), (0, Fp.jsx)("span", {
-             className: "OnboardingSignInOptional",
-             children: op("appPrompts:optional")
-           })]
-         }), (0, Fp.jsx)(wp, {
-           ...pp,
-           withIcon: !1
+         className: "GiftOpeningButtons",
+         children: [FD && (0, BD.jsxs)(jD.h, {
+           className: "GiftOpeningButton",
+           touchPressOn: "pointerup",
+           onClick: sD,
+           children: [(0, BD.jsx)(tD.e, {
+             name: "rotate-right"
+           }), " ", pD("giftOpening:replay")]
+         }), eD && (0, BD.jsx)(jD.h, {
+           className: "GiftOpeningButton",
+           padDefaultFocus: !0,
+           touchPressOn: "pointerup",
+           onClick: () => {
+             (0, uD.reportAnalyticsClick)({
+               id: "gift.open_customise",
+               value: kD
+ ... (9 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L323-L327` → after: `L201-L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L201-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/269.js#L201-L217) · [Before (L323-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/269.js#L323-L327)

```diff
-     var Hp = gp(1597),
-       Yp = gp(18),
-       xp = gp(37906),
-       Qp = gp(1962),
-       Ep = gp(2279);
+     var bD = FD(38034);
+     const TD = {
+         1: "harp_pling",
+         2: "exp_levelup",
+         3: "trumpetFlare"
+       },
+       iD = {
+         wobble: "chestClose",
+         pop: "chestOpen",
+         sparkle: "exp_collect"
+       },
+       mD = {
+         wobble: .55,
+         pop: .8,
+         sparkle: .4,
+         sting: .7
+ ... (1 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L329-L346` → after: `L219-L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L219-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/269.js#L219-L245) · [Before (L329-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/269.js#L329-L346)

```diff
-     function hp(pp) {
-       const {
-         t: op
-       } = (0, Op.D)(), {
-         userContext: gp,
-         isUserContextUpdating: Tp
-       } = (0, Sp.d)(), zp = Tp ? null : gp.getPlayerName(), Dp = (0, Zp.useRef)(null), [ap, Bp] = (0, Zp.useState)((() => null === zp ? (0, Hp.h)() : null)), [lp, bp] = (0, Zp.useState)(null), [qp, Cp] = (0, Zp.useState)(!1), [ip, Up] = (0, Zp.useState)(!1), rp = (0, Zp.useRef)(" … [truncated]
-         Dp.current && (Dp.current.value = pp), Bp(pp)
-       }, kp = (0, Zp.useRef)(!1);
-       (0, Zp.useEffect)((() => {
-         var pp, op;
-         !ip && kp.current && (kp.current = !1, null === (pp = Dp.current) || void 0 === pp || pp.focus(), null === (op = Dp.current) || void 0 === op || op.select())
-       }), [ip]);
-       const Mp = (0, Zp.useRef)(null);
-       (0, Zp.useEffect)((() => {
-         var pp;
- ... (2 more removed lines; see GitHub link above)
+     function KD(DD, JD) {
+       return "sting" === DD ? TD[JD] : iD[DD]
+     }
+ 
+     function ED(DD, JD) {
+       let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+       try {
+         bD.soundManager.play(KD(DD, JD), mD[DD]).rate(Math.pow(2, 2 * FD / 12))
+       } catch (kD) {
+         console.warn("[gift-opening] a sound failed to play", kD)
+       }
+     }
+     const YD = "cubic-bezier(0.22, 1, 0.36, 1)";
+     class MD {
+       constructor(DD, JD) {
+         this.parts = DD, this.options = JD, this.phase = "arrive", this.timers = [], this.animations = [], this.opened = !1, this.popped = !1
+ ... (11 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L348-L352` → after: `L247-L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L247-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/269.js#L247-L277) · [Before (L348-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/269.js#L348-L352)

```diff
-       }), [lp]);
-       const np = (pp, op) => {
-         const gp = document.activeElement === Dp.current || kp.current;
-         Up(!0), bp(null), pp.then((pp => {
-           dp.current && (Up(!1), kp.current = gp, op(pp))
+       }
+       markOpened() {
+         this.opened || (this.opened = !0, this.options.onOpened())
+       }
+       arrive() {
+         const {
+           timeline: DD,
+           reducedMotion: JD
+         } = this.options, FD = JD ? [{
+           opacity: 0
+         }, {
+           opacity: 1
+         }] : [{
+           transform: "translateY(-140%) scale(0.9)",
+           opacity: 0,
+           easing: "cubic-bezier(0.55, 0, 1, 0.45)"
+ ... (15 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L354-L371` → after: `L279-L359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L279-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/269.js#L279-L359) · [Before (L354-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/269.js#L354-L371)

```diff
-       };
-       (0, Zp.useEffect)((() => {
-         var pp, op;
-         Yp.b.get("isTouchScreen") || (null === (pp = Dp.current) || void 0 === pp || pp.focus(), null === (op = Dp.current) || void 0 === op || op.select())
-       }), []);
-       const Xp = () => {
-           (0, jp.m)(rp.current), pp()
-         },
-         mp = (pp, op) => {
-           var gp, Zp;
-           if (yp.current === pp) return rp.current = null !== (gp = null === (Zp = Jp.current) || void 0 === Zp ? void 0 : Zp.outcome) && void 0 !== gp ? gp : "Ol", void Xp();
-           yp.current = pp, bp(op)
-         },
-         Wp = pp => "refused" === pp.outcome ? pp.message : op((0, xp.g)(pp.failure)),
-         cp = pp => !(pp.length >= Hp.k) && (bp({
-           kind: "error",
- ... (2 more removed lines; see GitHub link above)
+       }
+       tap() {
+         switch (this.phase) {
+           case "wait":
+             return void(this.options.reducedMotion ? this.openQuietly() : this.charge());
+           case "charge":
+             return this.clearTimers(), this.cancelAnimations(), void this.burst(this.options.timeline.burstAt);
+           case "reveal":
+           case "card":
+             return void this.skip()
+         }
+       }
+       openQuietly() {
+         this.setPhase("reveal"), this.markOpened(), this.animate(this.parts.body, [{
+           opacity: 1
+         }, {
+ ... (65 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L373-L397` → after: `L361-L488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L361-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/269.js#L361-L488) · [Before (L373-L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/269.js#L373-L397)

```diff
-         }), !0),
-         Gp = pp => {
-           var Zp, Tp, Op;
-           pp.toLowerCase() !== (null === (Zp = null !== (Tp = null === (Op = Jp.current) || void 0 === Op ? void 0 : Op.name) && void 0 !== Tp ? Tp : zp) || void 0 === Zp ? void 0 : Zp.toLowerCase()) ? cp(pp) || np((0, xp.d)(gp, pp), (gp => {
-             "taken" !== gp.outcome ? "refused" !== gp.outcome && "failed" !== gp.outcome ? gp.name !== pp ? (rp.current = "suffixed", Jp.current = {
-               name: gp.name,
-               outcome: rp.current
-             }, Lp(gp.name), bp({
-               kind: "suffixed",
-               taken: pp,
-               name: gp.name
-             })) : Xp() : mp(pp, {
-               kind: "error",
-               message: Wp(gp)
-             }) : mp(pp, {
-               kind: "error",
- ... (9 more removed lines; see GitHub link above)
+         })), dD.push({
+           opacity: 1,
+           transform: "translate(-50%, -50%) scale(1.3)"
+         }), this.animate(this.parts.seam, dD, {
+           duration: sD,
+           easing: "linear"
+         });
+         const uD = this.parts.box.querySelector(".GiftBoxCracks");
+         uD && this.animate(uD, [{
+           opacity: 0
+         }, {
+           opacity: 1
+         }], {
+           duration: sD,
+           easing: "steps(3, end)"
+         });
+ ... (112 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L403-L485` → after: `L491-L550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L491-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/269.js#L491-L550) · [Before (L403-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/269.js#L403-L485)

```diff
-       }), [ip, zp]), (0, Zp.useEffect)((() => {
-         if (null === zp) return;
-         const pp = Vp.current && "Ol" === rp.current && gp.isLoggedIn();
-         Vp.current = !1, yp.current = null, "noAccount" === (null === lp || void 0 === lp ? void 0 : lp.kind) && bp(null), pp && Lp(zp), Ap.current && (Ap.current = !1, Up(!1), Gp(pp ? zp : sp))
-       }), [zp]);
-       const wp = "error" === (null === lp || void 0 === lp ? void 0 : lp.kind) ? lp.message : "noAccount" === (null === lp || void 0 === lp ? void 0 : lp.kind) ? op("homePage:onboardingNameNoAccount") : null;
-       return {
-         field: (0, Fp.jsxs)("div", {
-           className: "OnboardingNameField",
-           ref: Mp,
-           onFocus: pp => {
-             pp.target === Dp.current && Cp(!0)
-           },
-           children: [(0, Fp.jsx)("div", {
-             className: "OnboardingSubtitle",
-             children: op("general:name")
- ... (67 more removed lines; see GitHub link above)
+         ED("pop", FD), ED("sparkle", FD, 2);
+         const {
+           x: xD,
+           y: dD,
+           floorY: uD
+         } = this.boxCentre();
+         null === kD || void 0 === kD || kD.burst(xD, dD, JD.burstParticles, uD), this.at(sD(JD.revealAt), (() => {
+           this.reveal()
+         })), this.at(sD(JD.cardAt), (() => {
+           this.setPhase("card")
+         })), this.at(sD(JD.buttonsAt), (() => {
+           this.setPhase("done")
+         }))
+       }
+       reveal() {
+         const {
+ ... (44 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L490` → after: `L601-L605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L601-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/269.js#L601-L605) · [Before (L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/269.js#L490)

```diff
-       return pp < 500
+       const JD = RD[DD];
+       return {
+         ...JD,
+         burstAt: JD.chargeMs + JD.hitStopMs
+       }
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L494` → after: `L700-L701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L700-L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/269.js#L700-L701) · [Before (L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/269.js#L494)

```diff
-       return pp < 320
+       let [JD, FD] = DD;
+       return JD + Math.random() * (FD - JD)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L497-L521` → after: `L704-L766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L704-L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/269.js#L704-L766) · [Before (L497-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/269.js#L497-L521)

```diff
-     function fp() {
-       const pp = {
-           finished: !1,
-           signIn: !1
-         },
-         op = {
-           press: null
-         };
-       return ap.NotificationProvider.showCustomPopup({
-         body: gp => (0, Fp.jsx)(Kp, {
-           onFinish: op => {
-             pp.finished || ((0, jp.h)(), op && (0, jp.s)(), pp.finished = !0, pp.signIn = op, gp())
-           },
-           doneRef: op
-         }),
-         middleScreenPopupClassName: "OnboardingPopup",
- ... (9 more removed lines; see GitHub link above)
+     function WD(DD) {
+       return DD[Math.floor(Math.random() * DD.length)]
+     }
+     class AD {
+       constructor(DD, JD) {
+         var FD, kD, sD;
+         this.canvas = DD, this.options = JD, this.context = void 0, this.sprites = void 0, this.particles = [], this.scale = void 0, this.frame = 0, this.lastAt = 0, this.embersUntil = 0, this.embersX = 0, this.rainUntil = 0, this.spawnCarry = 0, this.stopped = !1, this.frameMs = … [truncated]
+           const JD = Math.min(DD - this.lastAt, 50);
+           this.lastAt = DD, this.spawnLingering(JD), this.step(JD), this.draw();
+           const FD = DD < this.embersUntil || DD < this.rainUntil;
+           this.frame = this.particles.length > 0 || FD ? requestAnimationFrame(this.Yj) : 0, 0 === this.frame && (this.canvas.style.visibility = "hidden")
+         }, this.context = DD.getContext("2d"), this.scale = Math.min(window.devicePixelRatio || 1, JD.phone ? 1.5 : 2), this.sprites = (FD = JD.wrap, kD = oD[JD.tier], sD = this.scale, {
+           burst: QD[FD](sD),
+           spark: OD(kD, sD),
+           rain: [lD("#ffc83d", sD, 16), vD("#ffc83d", sD), vD("#fff1b8", sD)]
+         }), this.resize()
+ ... (47 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L523` → after: `L768-L885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L768-L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/269.js#L768-L885) · [Before (L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/269.js#L523)

```diff
-       })
+       }
+       burst(DD, JD, FD, kD) {
+         const sD = XD[this.options.wrap];
+         for (let UD = 0; UD < this.count(FD); UD++) {
+           const FD = -Math.PI / 2 + (Math.random() - .5) * Math.PI * 1.5,
+             UD = wD(sD.speed);
+           this.add({
+             sprite: WD(this.sprites.burst),
+             x: DD + 30 * (Math.random() - .5),
+             y: JD,
+             vx: Math.cos(FD) * UD,
+             vy: Math.sin(FD) * UD,
+             gravity: sD.gravity,
+             drag: sD.drag,
+             spin: 14 * (Math.random() - .5),
+             flutterSpeed: sD.flutter ? wD([8, 16]) : 0,
+ ... (102 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L528-L529` → after: `L896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/269.js#L896) · [Before (L528-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/269.js#L528-L529)

```diff
-         onFinish: op,
-         doneRef: gp
+         request: JD
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L533-L572` → after: `L900-L958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L900-L958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/269.js#L900-L958) · [Before (L533-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/269.js#L533-L572)

```diff
-       } = (0, Op.D)(), [ap, Bp] = (0, Zp.useState)(!1), qp = (0, Zp.useRef)(!1), Cp = hp((() => {
-         op(qp.current)
-       })), ip = pp => {
-         qp.current = pp, Bp(pp), Cp.submit()
-       };
-       (0, Zp.useEffect)((() => {
-         !Cp.busy && ap && Bp(!1)
-       }), [Cp.busy, ap]);
-       const Up = Cp.busy ? ap ? "signIn" : "done" : null,
-         rp = pp => ({
-           loading: Up === pp,
-           disabled: !Cp.ready || null !== Up && Up !== pp
-         }),
-         dp = Cp.ready && !Cp.busy ? () => {
-           ip(!1)
-         } : null,
- ... (24 more removed lines; see GitHub link above)
+       } = (0, xD.I)(), {
+         userContext: sD
+       } = (0, rD.b)(), {
+         gift: LD,
+         preview: nD
+       } = JD, {
+         isTouchScreen: qD
+       } = (0, dD.p)(["isTouchScreen"]), ID = function(DD) {
+         var JD;
+         const FD = ND.i.find((JD => JD.id === DD));
+         return null !== (JD = null === FD || void 0 === FD ? void 0 : FD.id) && void 0 !== JD ? JD : "classic"
+       }(LD.wrap), cD = (TD = LD.gems) >= aD[3] ? 3 : TD >= aD[2] ? 2 : 1;
+       var TD;
+       const iD = `${ID}:t${cD}`,
+         [mD] = (0, kD.useState)((() => function(DD, JD) {
+           const [FD] = DD.cosmeticPacks;
+ ... (43 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L574-L589` → after: `L960-L1017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L960-L1017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/269.js#L960-L1017) · [Before (L574-L589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/269.js#L574-L589)

```diff
-       (0, Zp.useEffect)((() => (gp.press = dp, () => {
-         gp.press = null
-       })));
-       const [Ap, sp] = (0, Zp.useState)(!1), Jp = function(pp) {
-         const [op, gp] = (0, Zp.useState)(!1);
-         return (0, Zp.useLayoutEffect)((() => {
-           if (pp) return (0, Dp.b)((pp => {
-             let {
-               height: op
-             } = pp;
-             gp(ep(op))
-           }))
-         }), [pp]), pp && op
-       }(Cp.hadFocus), Lp = (0, Zp.useRef)(null);
-       (0, Zp.useLayoutEffect)((() => {
-         Jp && Lp.current && (Lp.current.scrollTop = 0)
+       (0, GD.h)("paused"), (0, kD.useEffect)((() => {
+         const DD = setTimeout((() => {
+           OD(!0)
+         }), UJ);
+         return () => {
+           clearTimeout(DD)
+         }
+       }), []), (0, kD.useEffect)((() => {
+         const DD = (0, sJ.b)(),
+           FD = wD.canvas.current,
+           kD = FD && !DD ? new AD(FD, {
+             wrap: ID,
+             tier: cD,
+             phone: qD
+           }) : null,
+           sD = () => {
+ ... (42 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L591` → after: `L1019-L1021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R1019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L1019-L1021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/269.js#L1019-L1021) · [Before (L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/269.js#L591)

```diff
-       const kp = (0, bp.p)(((pp, op) => tp(op))) || Jp,
+       const WD = () => {
+           (0, fD.b)(JD)
+         },
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L593` → after: `L1023-L1033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R1023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L1023-L1033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/269.js#L1023-L1033) · [Before (L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/269.js#L593)

```diff
-           sp(!Ap)
+           var DD;
+           nD || (0, uD.reportAnalyticsClick)({
+             id: "gift.open_skip",
+             value: `${iD}:${ED}`
+           }), null === (DD = XD.current) || void 0 === DD || DD.skip()
+         },
+         dJ = vD || lD,
+         uJ = "arrive" === ED || "wait" === ED || "charge" === ED,
+         pJ = "charge" === ED || "reveal" === ED || "card" === ED || "wait" === ED && dJ,
+         zJ = {
+           "--gift-tier": oD[cD]
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L595-L626` → after: `L1035-L1126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R1035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L1035-L1126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/269.js#L1035-L1126) · [Before (L595-L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/269.js#L595-L626)

```diff
-       return (0, Zp.useEffect)((() => {
-         (0, jp.n)()
-       }), []), (0, Fp.jsxs)("div", {
-         className: zp()("Onboarding", {
-           OnboardingShort: Jp
-         }),
-         children: [(0, Fp.jsx)(lp.b, {
-           children: Tp("homePage:onboardingTitle")
-         }), (0, Fp.jsxs)("div", {
-           className: "OnboardingBody",
-           ref: Lp,
-           children: [Cp.field, (0, Fp.jsx)(mp, {
-             moreOptions: Ap,
-             onToggleMoreOptions: Mp,
-             moreOptionsBelowPresets: !kp
-           })]
- ... (16 more removed lines; see GitHub link above)
+       return (0, BD.jsx)(zD.d, {
+         className: "GiftOpeningScreen",
+         close: "done" === ED ? WD : pJ ? xJ : () => {},
+         togglePointerLock: !0,
+         forcePointerUnlock: !0,
+         globallyUniqueKey: "giftOpening",
+         closeOnPressBackground: !1,
+         children: (0, BD.jsxs)("div", {
+           className: UD()("GiftOpening", `GiftOpeningTier${cD}`, `GiftOpeningPhase_${ED}`, {
+             GiftOpeningDrawn: vD
+           }),
+           style: zJ,
+           ref: wD.shake,
+           children: [(0, BD.jsx)("div", {
+             className: "GiftOpeningBackdrop"
+           }), (0, BD.jsx)("div", {
+ ... (76 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L628` → after: `L1128-L1142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R1128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L1128-L1142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/269.js#L1128-L1142) · [Before (L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/269.js#L628)

```diff
-               ip(!1)
+               var DD;
+               ("wait" !== ED || dJ) && (null === (DD = XD.current) || void 0 === DD || DD.tap())
+             }
+           }), pJ && (0, BD.jsxs)(jD.l, {
+             className: "GiftOpeningSkip",
+             onClick: xJ,
+             children: [FD("giftOpening:skip"), " ", (0, BD.jsx)(tD.e, {
+               name: "arrow-right"
+             })]
+           }), "done" === ED && (0, BD.jsx)(VD, {
+             gift: LD,
+             preview: nD,
+             analyticsValue: iD,
+             onReplay: () => {
+               gD(RD + 1)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L630` → after: `L1144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R1144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L1144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/269.js#L1144) · [Before (L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/269.js#L630)

```diff
-             children: Tp("homePage:onboardingDone")
+             onClose: WD
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L632` → after: `L1146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R1146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L1146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/269.js#L1146) · [Before (L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/269.js#L632)

```diff
-         })]
+         })
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L636` → after: `L1150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R1150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L1150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/269.js#L1150) · [Before (L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/269.js#L636)

```diff
-   38470: (pp, op, gp) => {
+   38043: (DD, JD, FD) => {
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L638` → after: `L1152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R1152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L1152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/269.js#L1152) · [Before (L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/269.js#L638)

```diff
-       c: () => Op
+       b: () => sD
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L640-L672` → after: `L1154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R1154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L1154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/269.js#L1154) · [Before (L640-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/269.js#L640-L672)

```diff
-     var Zp = gp(2611),
-       Tp = gp(2011);
-     const zp = new class {
-       constructor() {
-         this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1
-       }
-       save(pp, op) {
-         pp !== this.userContext && this.sendHeld(), this.userContext = pp;
-         for (const [Zp, Tp] of op) this.pending.set(Zp, Tp);
-         if (null !== this.timer) return;
-         const gp = this.lastSentAt + 1100 - Date.now();
-         gp <= 0 ? this.send(pp) : (this.timer = setTimeout((() => {
-           this.sendHeld()
-         }), gp), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
-           "hidden" === document.visibilityState && this.sendHeld()
-         }))))
- ... (17 more removed lines; see GitHub link above)
+     var kD = FD(3278);
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L674-L681` → after: `L1156-L1157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R1156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L1156-L1157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/269.js#L1156-L1157) · [Before (L674-L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/269.js#L674-L681)

```diff
-     function Op(pp, op) {
-       for (const [gp, Zp] of op) pp.setPlayerCosmetics(gp, Zp);
-       if (null === Zp.gameBridge.latest("connectedGame").websocketUrl) zp.save(pp, op);
-       else
-         for (const [gp, Tp] of op) Zp.gameBridge.send("updateMyCosmetic", {
-           bZ: gp,
-           jZ: Tp
-         })
+     function sD(DD) {
+       return DD === (0, kD.e)().XE ? (0, kD.e)().pY : DD
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L684-L689` → after: `L1160-L1163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R1160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L1160-L1163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/269.js#L1160-L1163) · [Before (L684-L689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/269.js#L684-L689)

```diff
-   37906: (pp, op, gp) => {
-     gp.d(op, {
-       d: () => rp,
-       g: () => Bp,
-       h: () => Cp,
-       k: () => qp
+   38034: (DD, JD, FD) => {
+     FD.r(JD), FD.d(JD, {
+       soundManager: () => ZD,
+       soundVolumes: () => ID
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L691-L695` → after: `L1165-L1192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R1165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L1165-L1192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/269.js#L1165-L1192) · [Before (L691-L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/269.js#L691-L695)

```diff
-     var Zp = gp(762),
-       Tp = gp(1597),
-       zp = gp(1531),
-       Op = gp(1446),
-       Dp = gp(2339);
+     var kD = FD(12619),
+       sD = FD(870),
+       UD = FD(7616),
+       xD = FD(12612),
+       dD = FD(38040),
+       uD = FD(38095),
+       pD = FD(38043),
+       zD = FD(439),
+       jD = FD.n(zD),
+       tD = FD(3278),
+       eD = FD(38087),
+       yD = FD(22),
+       hD = FD(18),
+       rD = FD(38047),
+       GD = FD(38054),
+       BD = FD(38059),
+ ... (12 more added lines; see GitHub link above)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L697-L700` → after: `L1194-L1205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R1194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L1194-L1205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/269.js#L1194-L1205) · [Before (L697-L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/269.js#L697-L700)

```diff
-       offline: "homePage:onboardingNameNoAccount",
-       outdated: "general:updatedReloading",
-       busy: "homePage:changeNameTooFast",
-       server: "homePage:changeNameFailed"
+       stop: () => cD,
+       fade: () => cD,
+       rate: () => cD,
+       stopsAtOnce: () => !1,
+       isAlive: () => !1,
+       getDurationMs: () => 0,
+       getVolume: () => 0,
+       getRelativeVolume: () => 0,
+       setRelativeVolume: () => cD,
+       setPannerAttr: () => cD,
+       setPosition: () => cD,
+       setMuffle: () => cD
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L702-L727` → after: `L1207-L1324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R1207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L1207-L1324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/269.js#L1207-L1324) · [Before (L702-L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/269.js#L702-L727)

```diff
- 
-     function Bp(pp) {
-       return ap[pp]
-     }
- 
-     function Ip(pp) {
-       return (0, Dp.d)(pp) ? "outdated" : pp instanceof Zp.b ? 429 === pp.httpCode ? "busy" : "server" : "offline"
-     }
- 
-     function lp(pp, op, gp) {
-       return (0, Op.postJsonWithMetricsCookiesAndJsonResponse)(`${zp.clientSideServerUrls.indexUrl}${op}`, gp, {
-         retries: 3
-       }, pp.getMetricsCookies()).catch((pp => (console.error("Bad response from the server when trying to change name:", op, pp), {
-         outcome: "failed",
-         failure: Ip(pp)
-       })))
- ... (10 more removed lines; see GitHub link above)
+     class CD {
+       constructor(DD, JD) {
+         this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new uD.f, this._volumeMultiplier.setMultiplierType("globalVolume", JD), this._howl = (0, dD.countDecodesAs)(new UD.Howl({
+           src: [...(0, kD.z)(DD).src],
+           pool: 15
+         }), "sound"), this._howl.once("loaderror", (() => {
+           this._loadFailed = !0
+         }))
+       }
+       play() {
+         let DD = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         const JD = this._howl.play(xD.c);
+         DD && this._howl.loop(!0, JD);
+         let FD = 1;
+         (0, xD.e)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), JD);
+         const kD = {
+ ... (102 more added lines; see GitHub link above)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L730-L762` → after: `L1327-L1332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R1327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L1327-L1332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/269.js#L1327-L1332) · [Before (L730-L762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/269.js#L730-L762)

```diff
-     async function qp(pp) {
-       const op = await lp(pp, "/index/name/random", {});
-       return bp(op) ? op : "err" in op ? jp(op.err) : (pp.setPlayerName(op.name), {
-         outcome: "changed",
-         name: op.name
-       })
-     }
-     async function Cp(pp, op) {
-       const gp = await lp(pp, "/index/name/update", {
-         name: op
-       });
-       return bp(gp) ? gp : "err" in gp ? jp(gp.err) : gp.nameExists ? {
-         outcome: "taken"
-       } : (pp.setPlayerName(op), {
-         outcome: "changed",
-         name: op
- ... (17 more removed lines; see GitHub link above)
+     const ZD = new class {
+       constructor() {
+         this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new rD.e, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, yD.h.subscribe("appManagerUpdated|soundVolume", (DD => {
+           const JD = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
+           for (const FD of JD) FD.setGlobalVolume(DD)
+         }))
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L764-L765` → after: `L1334-L1423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R1334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L1334-L1423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/269.js#L1334-L1423) · [Before (L764-L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/269.js#L764-L765)

```diff
-       return {
-         outcome: "taken"
+       play(DD, JD) {
+         var FD;
+         let UD, xD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (FD = (0, tD.e)()) || void 0 === FD ? void 0 : FD.pY,
+           dD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : eD.c,
+           uD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : eD.e,
+           zD = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
+         var yD;
+         (0, tD.e)() ? UD = !!Array.isArray(xD) || (0, pD.b)(xD) !== (null === (yD = (0, tD.e)()) || void 0 === yD ? void 0 : yD.pY): UD = !1;
+         const hD = (0, kD.o)(DD),
+           GD = this.loadSound(UD ? this.spatialSounds : this.stereoSounds, DD);
+         if (!UD) {
+           const DD = GD.play(zD);
+           return DD.setRelativeVolume(JD), DD
+         }
+         const BD = (0, tD.e)(),
+           LD = Array.isArray(xD) ? xD : BD.wZ.PB(xD),
+ ... (74 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/270.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/270.js` (54 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0)

#### 1. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/270.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/270.js#L2)

```diff
- export const ids = [270];
+ export const ids = [268, 270];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L4-L16` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/270.js#L4-L7) · [Before (L4-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/270.js#L4-L16)

```diff
-   38046: (pp, op, gp) => {
-     gp.d(op, {
-       d: () => bo,
-       h: () => Wo,
-       i: () => No,
-       l: () => Ko,
-       n: () => og,
-       p: () => ko,
-       r: () => Xo,
-       t: () => mo,
-       v: () => Go,
-       z: () => pg,
-       C: () => co
+   41756: (DD, JD, FD) => {
+     FD.r(JD), FD.d(JD, {
+       openTeamRace: () => LJ,
+       showTeamRaceResult: () => SJ
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L18-L53` → after: `L9-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L9-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/270.js#L9-L37) · [Before (L18-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/270.js#L18-L53)

```diff
-     var Zp = gp(976),
-       Tp = gp(18),
-       zp = gp(106),
-       Op = gp(2147),
-       Dp = gp(6613),
-       ap = gp(5707),
-       Bp = gp(5716),
-       Ip = gp(5840),
-       lp = gp(5832),
-       bp = gp(33);
-     const {
-       windows: jp,
-       target: qp,
-       stepDown: Cp,
-       stepUp: ip,
-       noGain: Up,
- ... (20 more removed lines; see GitHub link above)
+     FD(4503), FD(38993), FD(39001);
+     var kD = FD(1319),
+       sD = FD.n(kD),
+       UD = FD(66),
+       xD = FD(1447),
+       dD = FD(1748),
+       uD = FD(38034),
+       pD = FD(4054),
+       zD = FD(1788),
+       jD = FD(2342),
+       tD = FD(1862),
+       eD = (FD(5007), FD(2227)),
+       yD = FD(3881),
+       hD = FD(4664),
+       rD = FD(2983),
+       GD = FD(1984),
+ ... (13 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L56-L61` → after: `L40-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L40-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/270.js#L40-L46) · [Before (L56-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/270.js#L56-L61)

```diff
-     function Ap(pp, op, gp) {
-       const {
-         fast: Zp,
-         masked: Tp,
-         longFrame: zp,
-         paced: Op
+     function bD(DD) {
+       return `TeamRaceTeam-${DD}`
+     }
+ 
+     function TD(DD) {
+       let {
+         team: JD
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L63-L333` → after: `L48-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L48-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/270.js#L48-L56) · [Before (L63-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/270.js#L63-L333)

```diff
-       return !zp && (Zp && !Op || op) ? Tp && !gp ? "hold" : "rise" : Tp ? pp.dropping ? "break" : "hold" : (zp ? Zp || op : Zp && !gp) ? "hold" : "break"
-     }
-     const yp = jp.windowMs,
-       sp = jp.settleMs,
-       Jp = jp.graceMs,
-       Lp = jp.minIntervals,
-       kp = 1e3 * Lp / yp,
-       Mp = Math.floor(1e4 / yp),
-       np = Up.backoffMs,
-       Xp = Up.maxMs;
-     class mp {
-       constructor(pp, op) {
-         let {
-           lowest: gp,
-           startStep: Zp = 0,
-           noGain: Tp = null,
- ... (255 more removed lines; see GitHub link above)
+       const {
+         t: FD
+       } = (0, xD.I)();
+       return (0, ZD.jsxs)("span", {
+         className: sD()("TeamRaceTeamName", bD(JD)),
+         children: [(0, ZD.jsx)(CD.b, {
+           team: JD
+         }), " ", VD(FD, JD)]
+       })
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L341-L344` → after: `L60-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L60-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/270.js#L60-L65) · [Before (L341-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/270.js#L341-L344)

```diff
-       var op;
-       const gp = Math.floor(pp + 1e-6),
-         Zp = null !== (op = wp[gp]) && void 0 !== op ? op : "many";
-       return pp - gp < .001 ? Zp : `${Zp} plus`
+       const [JD, FD] = DD.teams, kD = JD.superGems + FD.superGems;
+       if (kD <= 0 || JD.superGems === FD.superGems) return [50, 50];
+       const sD = JD.superGems > FD.superGems,
+         [UD, xD] = sD ? [JD.superGems, FD.superGems] : [FD.superGems, JD.superGems],
+         dD = xD > 0 ? Math.min(Math.ceil(100 * UD / kD), 99) : 100;
+       return sD ? [dD, 100 - dD] : [100 - dD, dD]
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L349-L350` → after: `L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/270.js#L70) · [Before (L349-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/270.js#L349-L350)

```diff
-         fps: op,
-         targetFps: gp
+         race: JD
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L354-L357` → after: `L73-L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L73-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/270.js#L73-L140) · [Before (L354-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/270.js#L354-L357)

```diff
-         cleanShare: Zp,
-         dropShare: Tp
-       } = Bp.d.target;
-       return op >= gp * Zp ? "fps at target" : op < gp * Tp ? "fps dropping" : "fps near target"
+         t: FD
+       } = (0, xD.I)(), [kD, dD] = JD.teams, uD = iD(JD), pD = uD[0], [zD, jD] = (0, UD.useState)(50);
+       return (0, UD.useEffect)((() => {
+         const DD = requestAnimationFrame((() => {
+           jD(pD)
+         }));
+         return () => {
+           cancelAnimationFrame(DD)
+         }
+       }), [pD]), (0, ZD.jsxs)("div", {
+         className: "TeamRaceVersus",
+         children: [(0, ZD.jsx)("div", {
+           className: "TeamRaceVersusTeams",
+           children: JD.teams.map(((DD, kD) => {
+             let {
+               team: xD
+ ... (52 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L362-L363` → after: `L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/270.js#L145) · [Before (L362-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/270.js#L362-L363)

```diff
-         dpr: op,
-         displayScale: gp
+         race: JD
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L365` → after: `L147-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L147-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/270.js#L147-L171) · [Before (L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/270.js#L365)

```diff
-       return null === gp ? "display scale none" : Math.abs(op - gp) < .001 ? "display scale same" : "display scale zoomed"
+       const {
+         t: FD,
+         selectedLanguage: kD
+       } = (0, xD.I)();
+       if (Date.now() >= JD.endsAtMs) {
+         const DD = (0, xD.i)(kD.code, "teamRace:raceOver", JD.fixAtMs, {
+           day: "numeric",
+           month: "short"
+         });
+         return (0, ZD.jsx)("span", {
+           className: "TeamRaceOver SmallTextBold",
+           children: FD("teamRace:raceOver", {
+             date: DD
+           })
+         })
+       }
+ ... (9 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L368-L372` → after: `L176-L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L176-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/270.js#L176-L178) · [Before (L368-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/270.js#L368-L372)

```diff
-     function xp() {
-       var pp, op;
-       if ("undefined" === typeof document) return !1;
-       const gp = document;
-       return null !== (null !== (pp = null !== (op = gp.fullscreenElement) && void 0 !== op ? op : gp.webkitFullscreenElement) && void 0 !== pp ? pp : null) || "function" === typeof window.matchMedia && window.matchMedia("(display-mode: fullscreen)").matches
+     function MD(DD) {
+       var JD;
+       return null !== (JD = DD.hyperPack) && void 0 !== JD ? JD : null
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L392-L393` → after: `L181-L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L181-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/270.js#L181-L191) · [Before (L392-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/270.js#L392-L393)

```diff
-     function oo() {
-       return (0, ap.I)(Tp.b.get("clientEscMenuOptions").pixelScale) * (0, ap.F)()
+     function ND(DD, JD) {
+       return "gloves" === JD ? {
+         pack: MD(DD),
+         cut: !1
+       } : "boots" === JD && null !== DD.restPack ? {
+         pack: DD.restPack,
+         cut: !1
+       } : {
+         pack: DD.topPack,
+         cut: "boots" === JD
+       }
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L396-L402` → after: `L194-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L194-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/270.js#L194-L195) · [Before (L396-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/270.js#L396-L402)

```diff
-     function go() {
-       const pp = oo(),
-         op = (0, ap.n)(pp);
-       return (0, lp.c)() ? function(pp, op) {
-         const gp = vo(pp, op) + 1;
-         return pp.slice(gp < pp.length ? gp : 0)
-       }(op, pp) : null === (0, lp.f)() ? op : op.slice(vo(op, pp))
+     function aD(DD, JD) {
+       return null === ND(DD, JD).pack
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L406-L423` → after: `L198-L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L198-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/270.js#L198-L204) · [Before (L406-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/270.js#L406-L423)

```diff
-     function To() {
-       if (null === Zo) {
-         const pp = new URLSearchParams(window.location.search).get("stepProbe"),
-           {
-             keepShare: op,
-             weakKeepShare: gp
-           } = Bp.d.probe;
-         if (null === pp) Zo = {
-           share: (0, Ip.c)() ? gp : 0,
-           byUrl: !1
-         };
-         else {
-           const Zp = Number(pp),
-             Tp = 1 === Zp ? (0, hp.f)() ? gp : op : Zp > .5 && Zp < 1 ? Zp : 0;
-           0 !== Zp && 0 === Tp && console.warn(`?stepProbe=${pp} is not 0, 1 or a share over 0.5 and under 1: the probe is off`), Zo = {
-             share: Tp,
- ... (2 more removed lines; see GitHub link above)
+     function RD(DD, JD) {
+       var FD, kD;
+       if ("gloves" === JD) {
+         var sD, UD;
+         const JD = MD(DD);
+         return null !== (sD = null === JD ? null : null === (UD = (0, LD.i)(JD)) || void 0 === UD ? void 0 : UD.cosmetics) && void 0 !== sD ? sD : {
+           hands: YD
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L426` → after: `L207-L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L207-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/270.js#L207-L213) · [Before (L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/270.js#L426)

```diff
-       return Zo
+       const {
+         pack: xD,
+         cut: dD
+       } = ND(DD, JD), uD = null !== (FD = null === xD ? null : null === (kD = (0, LD.i)(xD)) || void 0 === kD ? void 0 : kD.cosmetics) && void 0 !== FD ? FD : GD.d[ED].cosmetics;
+       return dD ? {
+         shoes: uD.shoes
+       } : uD
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L429-L430` → after: `L216-L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L216-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/270.js#L216-L252) · [Before (L429-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/270.js#L429-L430)

```diff
-     function zo() {
-       return To().share
+     function HD(DD) {
+       var JD;
+       let {
+         prizes: FD,
+         piece: kD,
+         className: UD,
+         onOpen: dD
+       } = DD;
+       const {
+         t: uD
+       } = (0, xD.I)(), {
+         pack: pD,
+         cut: jD
+       } = ND(FD, kD), tD = "gloves" === kD ? function(DD) {
+         var JD, FD;
+         const kD = MD(DD);
+ ... (21 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L433-L434` → after: `L255-L267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L255-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/270.js#L255-L267) · [Before (L433-L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/270.js#L433-L434)

```diff
-     function Oo() {
-       return To().byUrl ? Kp : fp
+     function oD(DD, JD) {
+       const {
+         topPack: FD,
+         restPack: kD
+       } = DD, sD = MD(DD);
+       return (0, UD.useMemo)((() => ({
+         cosmetics: RD({
+           topPack: FD,
+           restPack: kD,
+           hyperPack: sD
+         }, JD),
+         emote: null
+       })), [FD, kD, sD, JD])
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L437-L439` → after: `L270-L289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L270-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/270.js#L270-L289) · [Before (L437-L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/270.js#L437-L439)

```diff
-     function Do() {
-       const pp = bp.j.getItem(Oo());
-       return "object" !== typeof pp || null === pp || "string" !== typeof pp.gpu ? null : pp
+     function gD(DD) {
+       let {
+         prizes: JD,
+         piece: FD,
+         name: kD
+       } = DD;
+       const sD = oD(JD, FD);
+       return (0, ZD.jsx)("div", {
+         className: "TeamRaceArt TeamRaceHeroArt TeamRaceHeroWorn",
+         role: "img",
+         "aria-label": kD,
+         children: (0, ZD.jsx)(nD.e, {
+           outfit: sD,
+           fallback: (0, ZD.jsx)(HD, {
+             prizes: JD,
+             piece: FD,
+ ... (4 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L442-L447` → after: `L292-L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L292-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/270.js#L292-L293) · [Before (L442-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/270.js#L442-L447)

```diff
-     function ao(pp) {
-       return {
-         untilEpochMs: Date.now() + (pp.untilMs - performance.now()),
-         backoffMs: pp.backoffMs,
-         fps: pp.fps
-       }
+     function vD(DD, JD) {
+       return "gloves" === JD || "boots" === JD && (null !== DD.restPack || null === DD.topPack)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L451-L455` → after: `L297-L329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L297-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/270.js#L297-L329) · [Before (L451-L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/270.js#L451-L455)

```diff
-       return void 0 === pp || "number" !== typeof pp.fps ? null : {
-         untilMs: performance.now() + (pp.untilEpochMs - Date.now()),
-         backoffMs: pp.backoffMs,
-         fps: pp.fps
-       }
+       let {
+         prizes: JD,
+         piece: FD,
+         reveal: kD = !1,
+         onOpen: dD,
+         name: uD = "",
+         children: pD
+       } = DD;
+       const {
+         t: zD
+       } = (0, xD.I)(), jD = (0, UD.useRef)(null);
+       return (0, cD.b)(jD), (0, ZD.jsxs)("div", {
+         className: sD()("TeamRaceHero", {
+           TeamRaceHeroReveal: kD
+         }),
+         children: [(0, ZD.jsx)("div", {
+ ... (17 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L460-L464` → after: `L333-L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L333-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/270.js#L333-L343) · [Before (L460-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/270.js#L460-L464)

```diff
-       if (null === Io) {
-         const pp = new URLSearchParams(window.location.search).get("msaa");
-         Io = Tp.b.get("clientEscMenuOptions").antiAliasing && ("0" === pp || "1" !== pp && !(0, Dp.e)("antiAliasing") && (0, hp.f)())
-       }
-       return Io
+       return (0, ZD.jsx)("div", {
+         className: "TeamRaceBurst",
+         "aria-hidden": !0,
+         children: Array.from({
+           length: 8
+         }, ((DD, JD) => (0, ZD.jsx)("span", {
+           style: {
+             transform: `rotate(${45*JD}deg)`
+           }
+         }, JD)))
+       })
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L468-L469` → after: `L347-L358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L347-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/270.js#L347-L358) · [Before (L468-L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/270.js#L468-L469)

```diff
-       const op = "number" === typeof pp ? Date.now() - pp : -1;
-       return op >= 0 && op < Np
+       let {
+         team: JD
+       } = DD;
+       const {
+         t: FD
+       } = (0, xD.I)();
+       return (0, ZD.jsxs)("span", {
+         className: sD()("TeamRaceBadge", bD(JD)),
+         children: [(0, ZD.jsx)(zD.e, {
+           name: "award"
+         }), FD("teamRace:profileBadge")]
+       })
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L473-L474` → after: `L361-L362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L361-L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/270.js#L361-L362) · [Before (L473-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/270.js#L473-L474)

```diff
-     function Co() {
-       return qo ??= (0, zp.getDeviceDefaultPixelScale)(), io(qo)
+     function QD(DD) {
+       return "rest" === DD ? "boots" : "skin"
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L477-L479` → after: `L365-L372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L365-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/270.js#L365-L372) · [Before (L477-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/270.js#L477-L479)

```diff
-     function io(pp) {
-       const op = Tp.b.get("clientEscMenuOptions");
-       return op.pixelSmoothing && !(0, Dp.e)("pixelScale") && op.pixelScale === pp
+     function XD(DD, JD, FD) {
+       return "gloves" === FD ? function(DD, JD) {
+         return null === JD ? DD("teamRace:skinGloves") : (0, fD.j)(JD)
+       }(DD, MD(JD)) : "boots" === FD ? function(DD, JD) {
+         return null === JD ? DD("teamRace:skinBoots") : (0, fD.j)(JD)
+       }(DD, JD.restPack) : function(DD, JD) {
+         return null === JD ? DD("teamRace:fullSkin") : (0, fD.j)(JD)
+       }(DD, JD.topPack)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L481-L482` → after: `L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/270.js#L374) · [Before (L481-L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/270.js#L481-L482)

```diff
-     let Uo = null,
-       ro = 0;
+     const wD = "\0";
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L484-L498` → after: `L376-L392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L376-L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/270.js#L376-L392) · [Before (L484-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/270.js#L484-L498)

```diff
-     function Vo() {
-       if (null === Uo || ro !== oo()) {
-         var pp;
-         ro = oo();
-         const op = Number(null !== (pp = new URLSearchParams(window.location.search).get(po)) && void 0 !== pp ? pp : ""),
-           gp = go();
-         if (op > 0 && op <= 1) Uo = (0, ap.y)(gp, gp[0] / op);
-         else {
-           const pp = Do(),
-             op = vo(gp, oo()),
-             Zp = !(0, hp.k)() && jo(null === pp || void 0 === pp ? void 0 : pp.heldAt) && (null === pp || void 0 === pp ? void 0 : pp.heldTarget) === oo() ? null === pp || void 0 === pp ? void 0 : pp.heldN : void 0;
-           Uo = "number" === typeof Zp ? Math.min(op, (0, ap.y)(gp, Zp)) : op
-         }
-       }
-       return Uo
+     function WD(DD) {
+       let {
+         labelKey: JD,
+         gems: FD,
+         options: kD
+       } = DD;
+       const {
+         t: sD
+       } = (0, xD.I)(), [UD, dD = ""] = sD(JD, {
+         ...kD,
+         gems: wD
+       }).split(wD).map((DD => DD.replace(/^ | $/g, "\xa0")));
+       return (0, ZD.jsxs)(ZD.Fragment, {
+         children: [UD, void 0 === FD ? (0, ZD.jsx)(SD.f, {}) : (0, ZD.jsx)(SD.d, {
+           amount: FD
+         }), dD]
+ ... (1 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L502` → after: `L396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/270.js#L396) · [Before (L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/270.js#L502)

```diff
-       return (0, ap.y)(pp, (0, ap.B)(op))
+       return null !== JD && JD <= DD.topPlaces ? "top" : null !== JD && JD <= DD.prizePlaces ? "skin" : "rest"
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L505-L514` → after: `L399-L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L399-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/270.js#L399-L449) · [Before (L505-L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/270.js#L505-L514)

```diff
-     function So(pp, op, gp) {
-       const Zp = pp.length - 1,
-         Tp = vo(pp, op);
-       if (!(0, zp.isMobile)()) {
-         const op = pp[Tp] * Bp.d.pixels.desktopCeilingRatio - 1e-9;
-         let zp = Tp;
-         for (; zp < Zp && pp[zp + 1] < op;) zp++;
-         return Math.max(gp, zp)
-       }
-       return zo() > 0 && ((0, hp.f)() || (0, Ip.c)()) ? Zp : Math.min(Zp, Math.max(gp, Tp + Bp.d.pixels.mobileRungsBelowStart))
+     function DJ(DD) {
+       let {
+         race: JD,
+         team: FD,
+         openPrize: kD
+       } = DD;
+       const {
+         t: sD
+       } = (0, xD.I)(), UD = JD.prizes[FD], dD = VD(sD, FD), uD = null === JD.result && JD.own.team === FD && JD.own.superGems > 0 ? QD(AD(JD, JD.own.place)) : null, pD = [{
+         piece: "skin",
+         title: sD("teamRace:topPlayers", {
+           places: JD.prizePlaces,
+           team: dD
+         })
+       }, {
+         piece: "boots",
+ ... (35 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L517` → after: `L452-L495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L452-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/270.js#L452-L495) · [Before (L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/270.js#L517)

```diff
-     function Ro(pp, op) {
+     function JJ(DD) {
+       let {
+         prizes: JD,
+         piece: FD,
+         title: kD,
+         own: UD = !1,
+         className: dD,
+         onOpen: uD
+       } = DD;
+       const {
+         t: pD
+       } = (0, xD.I)(), jD = XD(pD, JD, FD);
+       return (0, ZD.jsxs)("button", {
+         type: "button",
+         className: sD()("TeamRaceTier", `TeamRaceTier-${FD}`, dD, {
+           TeamRaceTierOwn: UD
+ ... (28 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L519-L523` → after: `L497-L521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L497-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/270.js#L497-L521) · [Before (L519-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/270.js#L519-L523)

```diff
-       const Zp = op.indexOf(null !== (gp = pp.failedUpN) && void 0 !== gp ? gp : -1);
-       return Zp >= 0 && jo(pp.failedUpAt) ? {
-         step: Zp,
-         untilMs: performance.now() + Bp.d.stepUp.failWaitsMs[0]
-       } : null
+       let {
+         race: FD,
+         close: kD
+       } = DD;
+       (0, eD.usePurchasesAllowed)(), (0, hD.k)();
+       const sD = null !== (JD = FD.hyperBonus) && void 0 !== JD ? JD : null;
+       return null === sD || Date.now() >= FD.endsAtMs ? null : sD.subscribed ? (0, ZD.jsx)("div", {
+         className: "TeamRaceHyperLine",
+         children: (0, ZD.jsx)(WD, {
+           labelKey: "teamRace:hyperYours",
+           gems: sD.dailySuperGems
+         })
+       }) : (0, yD.o)() && (0, eD.subscriptionsSold)() ? (0, ZD.jsx)(rD.c, {
+         className: "HyperRankOneOff TeamRaceHyperLine",
+         analyticsClick: {
+           id: "team_race.hyper_rank_subscribe"
+ ... (9 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L530-L531` → after: `L524-L538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L524-L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/270.js#L524-L538) · [Before (L530-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/270.js#L530-L531)

```diff
-     function Jo() {
-       for (const pp of so) pp()
+     function kJ(DD) {
+       let {
+         prizes: JD,
+         openPrize: FD
+       } = DD;
+       const {
+         t: kD
+       } = (0, xD.I)();
+       return (0, ZD.jsx)(JJ, {
+         prizes: JD,
+         piece: "gloves",
+         title: kD("teamRace:hyperPiece"),
+         className: "TeamRaceHyperPiece",
+         onOpen: FD
+       })
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L534-L535` → after: `L544-L595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L544-L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/270.js#L544-L595) · [Before (L534-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/270.js#L534-L535)

```diff
-     function Lo() {
-       return Ao ? null : (uo(), null === Fo ? (null !== qo || null !== (0, zp.peekGpuVendor)() ? Co() : io(1)) ? Vo() : null : Co() ? Fo.currentStep() : null)
+     function dJ(DD) {
+       let {
+         race: JD,
+         team: FD,
+         piece: kD,
+         back: UD
+       } = DD;
+       const {
+         t: dD
+       } = (0, xD.I)(), uD = JD.prizes[FD], pD = VD(dD, FD), jD = oD(uD, kD);
+       return (0, ZD.jsxs)("div", {
+         className: "PremiumCurrencyPurchase TeamRace TeamRacePrizeDetail",
+         children: [(0, ZD.jsx)("div", {
+           className: "PremiumCurrencyPurchaseTitle SmallTextBold",
+           children: XD(dD, uD, kD)
+         }), (0, ZD.jsxs)("div", {
+ ... (36 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L538-L543` → after: `L598-L612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L598-L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/270.js#L598-L612) · [Before (L538-L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/270.js#L538-L543)

```diff
-     function ko() {
-       const pp = Lo();
-       if (null === pp) return null;
-       const op = go(),
-         gp = op[Math.min(pp, op.length - 1)];
-       return gp === Mo() ? null : gp
+     function uJ(DD, JD) {
+       const [FD, kD] = (0, UD.useState)(null);
+       return [null === FD ? null : (0, ZD.jsx)(dJ, {
+         race: DD,
+         team: FD.team,
+         piece: FD.piece,
+         back: () => {
+           kD(null)
+         }
+       }), function(DD) {
+         kD({
+           team: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : JD,
+           piece: DD
+         })
+       }]
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L546-L547` → after: `L615-L640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L615-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/270.js#L615-L640) · [Before (L546-L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/270.js#L546-L547)

```diff
-     function Mo() {
-       return (0, ap.s)(Tp.b.get("clientEscMenuOptions").pixelScale, (0, ap.F)())
+     function pJ(DD) {
+       let {
+         race: JD
+       } = DD;
+       const {
+         t: FD
+       } = (0, xD.I)(), {
+         team: kD,
+         place: sD,
+         prizeCutoff: UD,
+         superGems: dD
+       } = JD.own, uD = VD(FD, kD);
+       if (null !== JD.result) return null;
+       if (dD > 0 && "rest" !== AD(JD, sD) || null === UD) return null;
+       const pD = Math.max(UD - dD + 1, 1);
+       return (0, ZD.jsx)("span", {
+ ... (10 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L550-L553` → after: `L645-L745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L645-L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/270.js#L645-L745) · [Before (L550-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/270.js#L550-L553)

```diff
-     function no() {
-       if (!(0, lp.c)()) return Mo();
-       const pp = go();
-       return pp[vo(pp, oo())]
+     function tJ(DD) {
+       let {
+         race: JD,
+         team: FD,
+         row: kD,
+         rowKey: UD,
+         open: dD,
+         toggle: uD,
+         openPrize: pD,
+         rowRef: jD
+       } = DD;
+       const {
+         t: tD
+       } = (0, xD.I)(), {
+         place: eD,
+         superGems: yD,
+ ... (85 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L556-L558` → after: `L748-L835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L748-L835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/270.js#L748-L835) · [Before (L556-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/270.js#L556-L558)

```diff
-     function Xo() {
-       const pp = null === Fo ? null : ko();
-       return null !== pp && pp !== no()
+     function eJ(DD) {
+       let {
+         race: JD,
+         teamState: FD,
+         share: kD,
+         lists: dD,
+         shown: uD,
+         openPrize: pD,
+         openKey: zD,
+         setOpenKey: jD,
+         scrollMemory: tD
+       } = DD;
+       const {
+         t: eD
+       } = (0, xD.I)(), {
+         team: yD,
+ ... (72 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L561-L563` → after: `L838-L906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L838-L906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/270.js#L838-L906) · [Before (L561-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/270.js#L561-L563)

```diff
-     function mo() {
-       const pp = null === Fo ? null : ko();
-       return null !== pp && pp > no()
+     function yJ(DD) {
+       let {
+         race: JD,
+         lists: FD
+       } = DD;
+       const {
+         t: kD
+       } = (0, xD.I)(), [dD, uD] = (0, UD.useState)(JD.own.team), [pD, zD] = uJ(JD, JD.own.team), [jD, tD] = (0, UD.useState)({
+         sun: null,
+         moon: null
+       }), eD = (DD, JD) => {
+         tD((FD => ({
+           ...FD,
+           [DD]: JD
+         })))
+       }, yD = (0, UD.useRef)({
+ ... (53 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L566-L567` → after: `L911-L914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L911-L914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/270.js#L911-L914) · [Before (L566-L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/270.js#L566-L567)

```diff
-     function Wo() {
-       Jo(), Qo("chosen", xo())
+     function GJ(DD) {
+       (0, UD.useEffect)((() => {
+         DD && uD.soundManager.play("exp_levelup", .6)
+       }), [DD])
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L571-L573` → after: `L918-L925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L918-L925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/270.js#L918-L925) · [Before (L571-L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/270.js#L571-L573)

```diff
-       return so.add(pp), () => {
-         so.delete(pp)
-       }
+       let JD = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+       dD.NotificationProvider.showCustomPopup({
+         body: DD,
+         middleScreenPopupClassName: sD()("PremiumCurrencyPurchasePopup TeamRacePopup", {
+           TeamRacePopupWide: JD
+         }),
+         unlockPointerKey: "teamRace"
+       })
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L576-L589` → after: `L928-L932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L928-L932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/270.js#L928-L932) · [Before (L576-L589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/270.js#L576-L589)

```diff
-     function Go(pp, op, gp) {
-       var Tp;
-       if (null !== Fo || Ao || (0, hp.k)()) return;
-       const zp = (0, Ep.c)(pp, op, gp);
-       null !== zp && ((0, hp.o)(zp.vendor), "" !== zp.renderer && (0, Zp.B)(zp.vendor, zp.renderer)), yo = `${pp}:${(null===zp||void 0===zp?void 0:zp.renderer)||(null===zp||void 0===zp?void 0:zp.vendor)||""}`, (null === (Tp = Do()) || void 0 === Tp ? void 0 : Tp.gpu) !== yo && (b … [truncated]
-         gpu: yo
-       }), Uo = null), Ho(), Yo.start(), document.addEventListener("visibilitychange", (() => {
-         if (document.hidden) try {
-           var pp;
-           null === (pp = Fo) || void 0 === pp || pp.hidden()
-         } catch (op) {
-           pg(), console.error("The quality steps stopped", op)
-         }
-       }))
+     function LJ(DD, JD) {
+       null !== DD.result ? ((0, hJ.i)("result", DD.raceId, JD), SJ(DD, DD.result, !0)) : (0, hJ.e)("intro", DD.raceId, JD) ? fJ(DD) : ((0, hJ.i)("intro", DD.raceId, JD), BJ((JD => (0, ZD.jsx)(qJ, {
+         race: DD,
+         close: JD
+       }))))
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L594-L670` → after: `L935-L942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L935-L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/270.js#L935-L942) · [Before (L594-L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/270.js#L594-L670)

```diff
-     function Ho() {
-       var pp;
-       const op = null !== (pp = Do()) && void 0 !== pp ? pp : {
-           gpu: yo
-         },
-         gp = go();
-       wo = oo();
-       const Zp = Vo();
-       Po = gp[0] === (0, ap.n)(wo)[0] && null === (0, lp.f)(), Fo = new mp({
-           changed: (pp, op) => {
-             Jo(), Qo(op.why, {
-               fps: "left" === op.why ? null : op.fps,
-               targetFps: op.targetFps
-             })
-           },
-           Ol: () => {
- ... (61 more removed lines; see GitHub link above)
+     function SJ(DD, JD) {
+       let FD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+       BJ((kD => (0, ZD.jsx)(VJ, {
+         race: DD,
+         result: JD,
+         close: kD,
+         sting: FD
+       })))
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L673-L677` → after: `L945-L949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L945-L949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/270.js#L945-L949) · [Before (L673-L677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/270.js#L673-L677)

```diff
-     function uo() {
-       if (null !== Fo && oo() !== wo) {
-         const pp = xo();
-         Uo = null, Ho(), Qo("target", pp)
-       }
+     function fJ(DD) {
+       BJ((JD => (0, ZD.jsx)(CJ, {
+         opened: DD,
+         close: JD
+       })))
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L784-L789` → after: `L952-L961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L952-L961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/270.js#L952-L961) · [Before (L784-L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/270.js#L784-L789)

```diff
-     function xo() {
-       var pp, op, gp, Zp, Tp;
-       return {
-         fps: null !== (pp = null === (op = Fo) || void 0 === op || null === (gp = op.windows.at(-1)) || void 0 === gp ? void 0 : gp.fps) && void 0 !== pp ? pp : null,
-         targetFps: null !== (Zp = null === (Tp = Fo) || void 0 === Tp ? void 0 : Tp.lastTarget()) && void 0 !== Zp ? Zp : null
-       }
+     function nJ(DD) {
+       let {
+         opened: JD
+       } = DD;
+       const FD = (0, rJ.e)(!0, !0),
+         kD = "loaded" === FD.status && FD.race.raceId === JD.raceId;
+       return (0, ZD.jsx)(yJ, {
+         race: kD ? FD.race : JD,
+         lists: kD ? "loaded" : "loading" === FD.status ? "loading" : "error"
+       })
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L792-L793` → after: `L964-L1023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L964-L1023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/270.js#L964-L1023) · [Before (L792-L793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/270.js#L792-L793)

```diff
-     function Qo(pp, op) {
-       null !== Fo && oo() !== wo || Yo.note(pp, op)
+     function qJ(DD) {
+       let {
+         race: JD,
+         close: FD
+       } = DD;
+       const {
+         t: kD,
+         selectedLanguage: UD
+       } = (0, xD.I)(), dD = JD.own.team, uD = VD(kD, dD), [pD, zD] = uJ(JD, dD);
+       if (GJ(!0), null !== pD) return pD;
+       const jD = DD => (0, xD.i)(UD.code, "teamRace:dates", DD, {
+         day: "numeric",
+         month: "short"
+       });
+       return (0, ZD.jsxs)("div", {
+         className: "PremiumCurrencyPurchase TeamRace",
+ ... (44 more added lines; see GitHub link above)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L797-L800` → after: `L1027-L1051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R1027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L1027-L1051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/270.js#L1027-L1051) · [Before (L797-L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/270.js#L797-L800)

```diff
-       bp.j.setItem(Oo(), {
-         ...Do(),
-         ...pp,
-         gpu: yo
+       let {
+         race: JD,
+         close: FD,
+         from: kD
+       } = DD;
+       const {
+         t: sD
+       } = (0, xD.I)();
+       return (0, ZD.jsxs)(tD.X, {
+         className: "TeamRaceLeaderboardLink",
+         analyticsClick: {
+           id: "team_race.leaderboard",
+           value: kD
+         },
+         onClick: () => {
+           FD(),
+ ... (9 more added lines; see GitHub link above)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L808-L809` → after: `L1055-L1094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R1055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L1055-L1094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/270.js#L1055-L1094) · [Before (L808-L809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/270.js#L808-L809)

```diff
-     function Ko() {
-       ho++
+     function cJ(DD) {
+       let {
+         race: JD,
+         close: FD
+       } = DD;
+       const {
+         t: kD
+       } = (0, xD.I)(), {
+         team: UD,
+         superGems: dD,
+         place: uD
+       } = JD.own, pD = VD(kD, UD);
+       return (0, ZD.jsxs)("div", {
+         className: sD()("TeamRaceYou SmallTextBold", bD(UD)),
+         children: [(0, ZD.jsxs)("span", {
+           className: "TeamRaceYouScore",
+ ... (24 more added lines; see GitHub link above)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L812-L818` → after: `L1097-L1148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R1097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L1097-L1148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/270.js#L1097-L1148) · [Before (L812-L818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/270.js#L812-L818)

```diff
-     function No(pp, op, gp) {
-       let Zp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
-       if (uo(), null === Fo) return;
-       pp - eo >= 1e3 && (fo = ho - to > Bp.d.sceneChange.meshesPerSecond, to = ho, eo = pp);
-       const Tp = Co(),
-         zp = Yo.lastAuto();
-       null !== zp && Tp !== zp && Qo("chosen", xo()), ep.c.isHeld() || tp.b.isHeld() ? Fo.paused(pp) : Fo.frame(pp, op, gp && !document.hidden && Tp, fo || Zp > 0 || (0, Op.r)())
+     function CJ(DD) {
+       let {
+         opened: JD,
+         close: FD
+       } = DD;
+       const {
+         t: kD
+       } = (0, xD.I)(), sD = function(DD) {
+         const JD = (0, rJ.e)(!0);
+         return "loaded" === JD.status && JD.race.raceId === DD.raceId ? JD.race : DD
+       }(JD), [UD, dD] = uJ(sD, sD.own.team);
+       return null !== UD ? UD : (0, ZD.jsxs)("div", {
+         className: "PremiumCurrencyPurchase TeamRace",
+         children: [(0, ZD.jsxs)("div", {
+           className: "TeamRaceHead",
+           children: [(0, ZD.jsx)("div", {
+ ... (36 more added lines; see GitHub link above)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L821-L833` → after: `L1151-L1176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R1151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L1151-L1176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/270.js#L1151-L1176) · [Before (L821-L833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/270.js#L821-L833)

```diff
-     function pg() {
-       if (Ao) return;
-       Ao = !0;
-       const pp = xo();
-       null !== Fo && (Fo = null, Po && Eo({
-         noGain: void 0
-       }));
-       try {
-         Jo()
-       } catch (op) {
-         console.error("The quality steps' resize to the player's n failed", op)
-       }
-       Qo("stopped", pp)
+     function ZJ(DD) {
+       let {
+         race: JD,
+         result: FD,
+         className: kD
+       } = DD;
+       const {
+         t: UD
+       } = (0, xD.I)(), {
+         team: dD,
+         superGems: uD,
+         place: pD
+       } = JD.own, zD = FD.winningTeam === dD && "top" !== FD.ownPrize && "skin" !== FD.ownPrize && null !== pD && pD <= JD.prizePlaces, jD = null !== pD && !zD;
+       return (0, ZD.jsxs)("span", {
+         className: sD()("TeamRaceFinalScore", kD, bD(dD)),
+         children: [(0, ZD.jsx)(WD, {
+ ... (10 more added lines; see GitHub link above)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L836-L838` → after: `L1179-L1285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R1179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L1179-L1285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/270.js#L1179-L1285) · [Before (L836-L838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/270.js#L836-L838)

```diff
-     function og() {
-       var pp;
-       null === (pp = Fo) || void 0 === pp || pp.resized(performance.now())
+     function VJ(DD) {
+       let {
+         race: JD,
+         result: FD,
+         close: kD,
+         sting: UD
+       } = DD;
+       const {
+         t: dD
+       } = (0, xD.I)(), {
+         winningTeam: uD,
+         ownPrize: jD,
+         restPrizeTo: eD
+       } = FD, {
+         team: yD,
+         superGems: hD
+ ... (91 more added lines; see GitHub link above)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L841` → after: `L1288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R1288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L1288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/270.js#L1288) · [Before (L841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/270.js#L841)

```diff
-   38054: (pp, op, gp) => {
+   38043: (DD, JD, FD) => {
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L843` → after: `L1290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R1290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L1290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/270.js#L1290) · [Before (L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/270.js#L843)

```diff
-       c: () => zp
+       b: () => sD
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L845-L846` → after: `L1292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R1292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L1292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/270.js#L1292) · [Before (L845-L846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/270.js#L845-L846)

```diff
-     var Zp = gp(106),
-       Tp = gp(843);
+     var kD = FD(3278);
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L848-L865` → after: `L1294-L1537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R1294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L1294-L1537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/270.js#L1294-L1537) · [Before (L848-L865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/270.js#L848-L865)

```diff
-     function zp(pp, op, gp) {
-       if ("webgpu" === pp) return gp ? ((0, Zp.seedGpuVendor)(gp), {
-         vendor: gp,
-         renderer: ""
-       }) : null;
-       try {
-         const gp = function(pp, op) {
-           if ("transferControlToOffscreen" in op) return "webgl" === pp ? op.getContext("webgl2") : op.getContext("webgl");
-           return op.getContext("webgl2")
-         }(pp, op);
-         "webgl" === pp && gp && (0, Tp.G)(gp);
-         const zp = null === gp || void 0 === gp ? void 0 : gp.getExtension("WEBGL_debug_renderer_info");
-         if (gp && zp) {
-           const pp = String(gp.getParameter(zp.UNMASKED_VENDOR_WEBGL)),
-             op = String(gp.getParameter(zp.UNMASKED_RENDERER_WEBGL));
-           return (0, Zp.seedGpuVendor)(pp), (0, Tp.J)(pp, op), {
- ... (2 more removed lines; see GitHub link above)
+     function sD(DD) {
+       return DD === (0, kD.e)().XE ? (0, kD.e)().pY : DD
+     }
+   },
+   38034: (DD, JD, FD) => {
+     FD.r(JD), FD.d(JD, {
+       soundManager: () => ZD,
+       soundVolumes: () => ID
+     });
+     var kD = FD(12619),
+       sD = FD(870),
+       UD = FD(7616),
+       xD = FD(12612),
+       dD = FD(38040),
+       uD = FD(38095),
+       pD = FD(38043),
+ ... (228 more added lines; see GitHub link above)
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L868-L870` → after: `L1549-L1562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R1549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L1549-L1562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/270.js#L1549-L1562) · [Before (L868-L870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/270.js#L868-L870)

```diff
-         gp && (0, Tp.J)(String(gp.getParameter(gp.VENDOR)), String(gp.getParameter(gp.RENDERER)))
-       } catch {}
-       return null
+         return sD
+       }
+       makeSound(DD, JD) {
+         (0, LD.g)(JD);
+         const FD = new CD(JD, hD.e.get("soundVolume"));
+         return DD[JD] = FD, FD
+       }
+       freeSoundsAfterGame() {
+         (0, SD.c)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
+       }
+       freeSounds() {
+         for (const DD of [this.stereoSounds, this.spatialSounds])
+           for (const [JD, FD] of Object.entries(DD)) !GD.c.has((0, kD.o)(JD)) && FD.loaded() && (FD.unloadOnceIdle(), delete DD[JD])
+       }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/271.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/271.js` (36 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136)

#### 1. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/271.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/271.js#L4)

```diff
-   40790: (pp, op, gp) => {
+   38097: (DD, JD, FD) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/271.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/271.js#L6-L7)

```diff
-       c: () => Zp,
-       f: () => Tp
+       encode: () => ED
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L9-L104` → after: `L8-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L8-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/271.js#L8-L54) · [Before (L9-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/271.js#L9-L104)

```diff
-     const Zp = "renderer",
-       Tp = "bloxdRenderer"
-   },
-   40781: (pp, op, gp) => {
-     gp.d(op, {
-       A: () => to,
-       Ab: () => To,
-       C: () => Po,
-       Db: () => Qo,
-       E: () => Ho,
-       Gb: () => Ro,
-       H: () => ho,
-       Ib: () => Yp,
-       Kb: () => xp,
-       L: () => Eo,
-       M: () => pg,
- ... (80 more removed lines; see GitHub link above)
+     var kD = (DD => (DD[DD.Border = -1] = "Border", DD[DD.Data = 0] = "Data", DD[DD.Function = 1] = "Function", DD[DD.Position = 2] = "Position", DD[DD.Timing = 3] = "Timing", DD[DD.Alignment = 4] = "Alignment", DD))(kD || {});
+     const sD = [1, 0],
+       UD = [2, 3],
+       xD = [3, 2],
+       dD = {
+         L: [0, 1],
+         M: sD,
+         Q: UD,
+         H: xD
+       },
+       uD = /^\d*$/,
+       pD = /^[A-Z0-9 $%*+./:-]*$/,
+       zD = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:",
+       jD = 1,
+       tD = 40,
+       eD = [
+ ... (31 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L106-L116` → after: `L56-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L56-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/271.js#L56-L61) · [Before (L106-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/271.js#L106-L116)

```diff
-       return op
-     }
- 
-     function xp(pp) {
-       let op;
-       try {
-         op = pp.getContext("webgl", {
-           powerPreference: Ap.d
-         })
-       } catch {
-         op = null
+       size;
+       mask;
+       modules = [];
+       types = [];
+       getModule(DD, JD) {
+         return DD >= 0 && DD < this.size && JD >= 0 && JD < this.size && this.modules[JD][DD]
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L118-L124` → after: `L63-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L63-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/271.js#L63-L70) · [Before (L118-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/271.js#L118-L124)

```diff
-       if (null === op) return null;
-       let gp = null;
-       try {
-         const pp = op.getParameter(op.MAX_TEXTURE_SIZE);
-         gp = "number" === typeof pp && pp > 0 ? pp : null
-       } catch {
-         gp = null
+       drawFunctionPatterns() {
+         for (let FD = 0; FD < this.size; FD++) this.setFunctionModule(6, FD, FD % 2 === 0, kD.Timing), this.setFunctionModule(FD, 6, FD % 2 === 0, kD.Timing);
+         this.drawFinderPattern(3, 3), this.drawFinderPattern(this.size - 4, 3), this.drawFinderPattern(3, this.size - 4);
+         const DD = this.getAlignmentPatternPositions(),
+           JD = DD.length;
+         for (let FD = 0; FD < JD; FD++)
+           for (let kD = 0; kD < JD; kD++) 0 === FD && 0 === kD || 0 === FD && kD === JD - 1 || FD === JD - 1 && 0 === kD || this.drawAlignmentPattern(DD[FD], DD[kD]);
+         this.drawFormatBits(0), this.drawVersion()
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L126-L296` → after: `L72-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L72-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/271.js#L72-L82) · [Before (L126-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/271.js#L126-L296)

```diff
-       try {
-         var Zp;
-         null === (Zp = op.getExtension("WEBGL_lose_context")) || void 0 === Zp || Zp.loseContext()
-       } catch {}
-       return gp
-     }
-     const Qp = new Set(["android_arm", "chromeos_other", "chromeos_intel", "windows_intel_low", "ios"]),
-       Ep = "mali_valhall",
-       hp = "mali_bifrost",
-       tp = "adreno_6",
-       ep = new Map([
-         ["intel_gen11", "gen11_low_webgl2"],
-         ["intel_xe_lp", "n100_webgl2"]
-       ]);
-     const fp = new Set(["nvidia_pre_turing"]),
-       Kp = new Set(["intel_gen7_8"]),
- ... (155 more removed lines; see GitHub link above)
+       drawFormatBits(DD) {
+         const JD = this.ecc[1] << 3 | DD;
+         let FD = JD;
+         for (let sD = 0; sD < 10; sD++) FD = FD << 1 ^ 1335 * (FD >>> 9);
+         const kD = 21522 ^ (JD << 10 | FD);
+         for (let sD = 0; sD <= 5; sD++) this.setFunctionModule(8, sD, GD(kD, sD));
+         this.setFunctionModule(8, 7, GD(kD, 6)), this.setFunctionModule(8, 8, GD(kD, 7)), this.setFunctionModule(7, 8, GD(kD, 8));
+         for (let sD = 9; sD < 15; sD++) this.setFunctionModule(14 - sD, 8, GD(kD, sD));
+         for (let sD = 0; sD < 8; sD++) this.setFunctionModule(this.size - 1 - sD, 8, GD(kD, sD));
+         for (let sD = 8; sD < 15; sD++) this.setFunctionModule(8, this.size - 15 + sD, GD(kD, sD));
+         this.setFunctionModule(8, this.size - 8, !0)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L298-L331` → after: `L84-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L84-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/271.js#L84-L93) · [Before (L298-L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/271.js#L298-L331)

```diff
-     }
- 
-     function Io() {
-       var pp, op;
-       return null !== (pp = null === (op = qo(!(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0])) || void 0 === op ? void 0 : op.asked) && void 0 !== pp ? pp : null
-     }
-     let bo = null;
- 
-     function jo() {
-       return bo
-     }
- 
-     function qo() {
-       let pp = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
-       if ((0, ap.o)("render") && "webgl1" === (0, ap.n)("renderer")) return {
-         asked: "webgl1",
- ... (18 more removed lines; see GitHub link above)
+       drawVersion() {
+         if (this.version < 7) return;
+         let DD = this.version;
+         for (let FD = 0; FD < 12; FD++) DD = DD << 1 ^ 7973 * (DD >>> 11);
+         const JD = this.version << 12 | DD;
+         for (let FD = 0; FD < 18; FD++) {
+           const DD = GD(JD, FD),
+             kD = this.size - 11 + FD % 3,
+             sD = Math.floor(FD / 3);
+           this.setFunctionModule(kD, sD, DD), this.setFunctionModule(sD, kD, DD)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L334-L341` → after: `L96-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L96-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/271.js#L96-L103) · [Before (L334-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/271.js#L334-L341)

```diff
-       return null
-     }
- 
-     function Co(pp) {
-       try {
-         return pp()
-       } catch {
-         return null
+       drawFinderPattern(DD, JD) {
+         for (let FD = -4; FD <= 4; FD++)
+           for (let sD = -4; sD <= 4; sD++) {
+             const UD = Math.max(Math.abs(sD), Math.abs(FD)),
+               xD = DD + sD,
+               dD = JD + FD;
+             xD >= 0 && xD < this.size && dD >= 0 && dD < this.size && this.setFunctionModule(xD, dD, 2 !== UD && 4 !== UD, kD.Position)
+           }
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L343-L349` → after: `L105-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L105-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/271.js#L105-L107) · [Before (L343-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/271.js#L343-L349)

```diff
-     }
- 
-     function io(pp) {
-       try {
-         return pp()
-       } catch {
-         return !1
+       drawAlignmentPattern(DD, JD) {
+         for (let FD = -2; FD <= 2; FD++)
+           for (let sD = -2; sD <= 2; sD++) this.setFunctionModule(DD + sD, JD + FD, 1 !== Math.max(Math.abs(sD), Math.abs(FD)), kD.Alignment)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L351-L369` → after: `L109-L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L109-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/271.js#L109-L122) · [Before (L351-L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/271.js#L351-L369)

```diff
-     }
- 
-     function Uo(pp) {
-       return "lite" === pp ? "webgpu" : "webgl2" === pp || "babylon" === pp ? "webgl" : null
-     }
- 
-     function ro(pp) {
-       return "none" === pp || "compatibility_mode" === pp
-     }
-     async function Vo() {
-       let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Bo();
-       const op = await async function(pp) {
-         var op, gp, Zp;
-         const Tp = Ro(pp),
-           {
-             source: zp
- ... (3 more removed lines; see GitHub link above)
+       setFunctionModule(DD, JD, FD) {
+         let sD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : kD.Function;
+         this.modules[JD][DD] = FD, this.types[JD][DD] = sD
+       }
+       addEccAndInterleave(DD) {
+         const JD = this.version,
+           FD = this.ecc;
+         if (DD.length !== iD(JD, FD)) throw new RangeError("Invalid argument");
+         const kD = yD[FD[0]][JD],
+           sD = eD[FD[0]][JD],
+           UD = Math.floor(TD(JD) / 8),
+           xD = kD - UD % kD,
+           dD = Math.floor(UD / kD),
+           uD = [],
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L371-L379` → after: `L124-L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L124-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/271.js#L124-L131) · [Before (L371-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/271.js#L371-L379)

```diff
-             let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-             return ap && !ro(pp) ? {
-               reason: "webgl_holdback",
-               adapter: null,
-               source: zp
-             } : {
-               reason: pp,
-               adapter: op,
-               source: zp
+             if (DD < 1 || DD > 255) throw new RangeError("Degree out of range");
+             const JD = [];
+             for (let kD = 0; kD < DD - 1; kD++) JD.push(0);
+             JD.push(1);
+             let FD = 1;
+             for (let kD = 0; kD < DD; kD++) {
+               for (let DD = 0; DD < JD.length; DD++) JD[DD] = KD(JD[DD], FD), DD + 1 < JD.length && (JD[DD] ^= JD[DD + 1]);
+               FD = KD(FD, 2)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L381-L389` → after: `L133-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L133-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/271.js#L133-L139) · [Before (L381-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/271.js#L381-L389)

```diff
-           };
-         if (!("gpu" in Tp)) return Bp(Tp.refused);
-         let Ip;
-         try {
-           Ip = await (0, Lp.m)((0, yp.i)(Tp.gpu, {
-             compatibility: So(pp, Tp)
-           }), Ko, `requestAdapter didn't settle in ${Ko/1e3} s`)
-         } catch {
-           return Bp("adapter_error")
+             return JD
+           }(sD);
+         for (let jD = 0, tD = 0; jD < kD; jD++) {
+           const JD = DD.slice(tD, tD + dD - sD + (jD < xD ? 0 : 1));
+           tD += JD.length;
+           const FD = mD(JD, pD);
+           jD < xD && JD.push(0), uD.push(JD.concat(FD))
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L391-L413` → after: `L141-L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L141-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/271.js#L141-L157) · [Before (L391-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/271.js#L391-L413)

```diff
-         if ("string" === typeof Ip) return Bp(Ip);
-         const {
-           adapter: lp,
-           compatibility: bp
-         } = Ip, jp = (0, yp.b)(lp);
-         if ((0, yp.e)(lp)) return Bp("software_adapter", jp);
-         const qp = pp.windows() && zo((0, Op.l)(jp.vendor, jp.architecture));
-         if (pp.storeHoldbackSpared(qp), ap && !qp) return Bp("webgl_holdback");
-         const Cp = pp.intelGen9(lp);
-         pp.storeIntelGen9Verdict(Cp);
-         const ip = Cp ? null : pp.gpuClassWebGlArm(lp);
-         pp.storeGpuClassVerdict(null !== ip && void 0 !== ip && ip);
-         const Up = pp.webGlDefaultFamily(jp);
-         if (pp.storeWebGlDefaultFamilyVerdict(Up), Dp && pp.oldIntelDriver(lp)) return Bp("old_intel_driver", jp);
-         const rp = Bp(null !== (op = vo(zp, {
-             intelGen9: Cp,
- ... (7 more removed lines; see GitHub link above)
+         const zD = [];
+         for (let jD = 0; jD < uD[0].length; jD++) uD.forEach(((DD, JD) => {
+           (jD !== dD - sD || JD >= xD) && zD.push(DD[jD])
+         }));
+         return zD
+       }
+       drawCodewords(DD) {
+         if (DD.length !== Math.floor(TD(this.version) / 8)) throw new RangeError("Invalid argument");
+         let JD = 0;
+         for (let FD = this.size - 1; FD >= 1; FD -= 2) {
+           6 === FD && (FD = 5);
+           for (let kD = 0; kD < this.size; kD++)
+             for (let sD = 0; sD < 2; sD++) {
+               const UD = FD - sD,
+                 xD = 0 === (FD + 1 & 2) ? this.size - 1 - kD : kD;
+               !this.types[xD][UD] && JD < 8 * DD.length && (this.modules[xD][UD] = GD(DD[JD >>> 3], 7 - (7 & JD)), JD++)
+ ... (1 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L437-L493` → after: `L160-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L160-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/271.js#L160-L193) · [Before (L437-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/271.js#L437-L493)

```diff
-     }
- 
-     function vo(pp, op, gp) {
-       let {
-         intelGen9: Zp,
-         webGlArm: Tp,
-         webGlDefaultFamily: zp
-       } = op;
-       return "default" !== pp ? null : Zp && gp.intelGen9OnWebGl() ? "intel_gen9" : null !== Tp && gp.gpuClassOnWebGl(Tp) ? "gpu_class_webgl" : zp ? "gpu_wasm_arm" : null
-     }
- 
-     function So(pp, op) {
-       let {
-         source: gp
-       } = op;
-       return "pack" === gp || "claim" === gp ? void 0 : (0, mp.e)(gp, pp.defaultCompatibility)
- ... (41 more removed lines; see GitHub link above)
+       applyMask(DD) {
+         if (DD < 0 || DD > 7) throw new RangeError("Mask value out of range");
+         for (let JD = 0; JD < this.size; JD++)
+           for (let FD = 0; FD < this.size; FD++) {
+             let kD;
+             switch (DD) {
+               case 0:
+                 kD = (FD + JD) % 2 === 0;
+                 break;
+               case 1:
+                 kD = JD % 2 === 0;
+                 break;
+               case 2:
+                 kD = FD % 3 === 0;
+                 break;
+               case 3:
+ ... (18 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L495-L503` → after: `L195-L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L195-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/271.js#L195-L219) · [Before (L495-L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/271.js#L495-L503)

```diff
-     }
-     let Fo = !1;
-     async function Ao(pp) {
-       let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Bo();
-       if (null === pp) return null;
-       const gp = await Vo(op);
-       return Fo = !("missing" in gp) && "webgpu" === gp.backend && "claim" === gp.source, "missing" in gp ? gp : {
-         ...gp,
-         load: pp[gp.backend]
+       getPenaltyScore() {
+         let DD = 0;
+         for (let kD = 0; kD < this.size; kD++) {
+           let JD = !1,
+             FD = 0;
+           const sD = [0, 0, 0, 0, 0, 0, 0];
+           for (let UD = 0; UD < this.size; UD++) this.modules[kD][UD] === JD ? (FD++, 5 === FD ? DD += 3 : FD > 5 && DD++) : (this.finderPenaltyAddHistory(FD, sD), JD || (DD += 40 * this.finderPenaltyCountPatterns(sD)), JD = this.modules[kD][UD], FD = 1);
+           DD += 40 * this.finderPenaltyTerminateAndCount(JD, FD, sD)
+         }
+         for (let kD = 0; kD < this.size; kD++) {
+           let JD = !1,
+             FD = 0;
+           const sD = [0, 0, 0, 0, 0, 0, 0];
+           for (let UD = 0; UD < this.size; UD++) this.modules[UD][kD] === JD ? (FD++, 5 === FD ? DD += 3 : FD > 5 && DD++) : (this.finderPenaltyAddHistory(FD, sD), JD || (DD += 40 * this.finderPenaltyCountPatterns(sD)), JD = this.modules[UD][kD], FD = 1);
+           DD += 40 * this.finderPenaltyTerminateAndCount(JD, FD, sD)
+         }
+ ... (9 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L505-L522` → after: `L221-L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L221-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/271.js#L221-L240) · [Before (L505-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/271.js#L505-L522)

```diff
-     }
-     async function yo(pp, op) {
-       let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Bo().gpu,
-         Zp = arguments.length > 3 ? arguments[3] : void 0;
-       if ("webgpu" !== pp.backend) return !1;
-       const Tp = wo(pp, op, "indirectDraws", "off", "on");
-       if (null !== Tp) return Tp;
-       if ("vega_webgpu_no_indirect" === pp.vegaArm) return !0;
-       if (null !== pp.adapter && (0, dp.w)(pp.adapter, Zp)) return !0;
-       if (null === gp) return !1;
-       try {
-         var zp;
-         const pp = await (0, Lp.m)(gp.requestAdapter({
-           powerPreference: "low-power"
-         }).then((async pp => (null !== pp && await (0, yp.d)(pp), pp))), Ko, `the low-power requestAdapter didn't settle in ${Ko/1e3} s`);
-         return (0, dp.w)(null !== (zp = null === pp || void 0 === pp ? void 0 : pp.info) && void 0 !== zp ? zp : {}, Zp)
- ... (2 more removed lines; see GitHub link above)
+       getAlignmentPatternPositions() {
+         if (1 === this.version) return [];
+         {
+           const DD = Math.floor(this.version / 7) + 2,
+             JD = 32 === this.version ? 26 : 2 * Math.ceil((4 * this.version + 4) / (2 * DD - 2)),
+             FD = [6];
+           for (let kD = this.size - 7; FD.length < DD; kD -= JD) FD.splice(1, 0, kD);
+           return FD
+         }
+       }
+       finderPenaltyCountPatterns(DD) {
+         const JD = DD[1],
+           FD = JD > 0 && DD[2] === JD && DD[3] === 3 * JD && DD[4] === JD && DD[5] === JD;
+         return (FD && DD[0] >= 4 * JD && DD[6] >= JD ? 1 : 0) + (FD && DD[6] >= 4 * JD && DD[0] >= JD ? 1 : 0)
+       }
+       finderPenaltyTerminateAndCount(DD, JD, FD) {
+ ... (4 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L527-L554` → after: `L245-L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L245-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/271.js#L245-L246) · [Before (L527-L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/271.js#L527-L554)

```diff
-       let Zp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, jp.pageOperatingSystem)();
-       if ("webgpu" !== pp.backend) return !1;
-       const Tp = wo(pp, op, "terrainFetch", "texture", "storage");
-       return null !== Tp ? Tp : null !== pp.adapter && ((0, dp.m)(pp.adapter, gp) || (0, dp.l)(pp.adapter, Zp))
-     }
- 
-     function Jo(pp, op) {
-       if ("webgpu" !== pp.backend) return !1;
-       const gp = wo(pp, op, "skyOrder", "early", "last");
-       return null !== gp ? gp : null !== pp.adapter && (0, Op.l)(pp.adapter.vendor, pp.adapter.architecture) === Ep
-     }
-     const Lo = new Set(["android", "chrome_os", "linux"]);
- 
-     function ko(pp, op) {
-       let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, jp.pageOperatingSystem)();
-       if ("webgpu" !== pp.backend) return !1;
- ... (12 more removed lines; see GitHub link above)
+       if (JD < 0 || JD > 31 || DD >>> JD !== 0) throw new RangeError("Value out of range");
+       for (let kD = JD - 1; kD >= 0; kD--) FD.push(DD >>> kD & 1)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L558` → after: `L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/271.js#L250) · [Before (L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/271.js#L558)

```diff
-       return "webgl" === pp.backend ? wo(pp, op, "lifeformFold", "1", "0") : null
+       return 0 !== (DD >>> JD & 1)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L560-L565` → after: `L252-L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L252-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/271.js#L252-L255) · [Before (L560-L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/271.js#L560-L565)

```diff
- 
-     function mo(pp, op) {
-       if ("webgl" === pp.backend) {
-         const gp = !0 === wo(pp, op, "glFenceTrim", "on", "off"),
-           Zp = !0 === wo(pp, op, "constantArrays", "on", "off");
-         return (gp ? Xp.g : 0) | (Zp ? Xp.d : 0)
+     class BD {
+       constructor(DD, JD, FD) {
+         if (this.mode = DD, this.numChars = JD, this.bitData = FD, JD < 0) throw new RangeError("Invalid argument");
+         this.bitData = FD.slice()
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L567-L568` → after: `L257-L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L257-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/271.js#L257-L258) · [Before (L567-L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/271.js#L567-L568)

```diff
-       if ("webgpu" === pp.backend) {
-         return (!0 === wo(pp, op, "gpuWorkDoneTrim", "on", "off") ? Xp.k : 0) | ("vega_webgpu_pacing" === pp.vegaArm ? Xp.l : 0)
+       getData() {
+         return this.bitData.slice()
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L574-L598` → after: `L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/271.js#L266) · [Before (L574-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/271.js#L574-L598)

```diff
-       let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, jp.pageOperatingSystem)();
-       if ("webgl" !== pp.backend) return 0;
-       const Zp = wo(pp, op, "vaoPool", "1", "0");
-       if (!(null !== Zp && void 0 !== Zp ? Zp : "ios" === gp)) return 0;
-       const Tp = !0 === wo(pp, op, "vaoPoolSize", "256", "64");
-       return Xp.p | (Tp ? Xp.m : 0)
-     }
- 
-     function co(pp, op) {
-       return "webgpu" !== pp.backend || op && (null === pp.adapter || !(0, rp.T)(pp.adapter))
-     }
- 
-     function Go(pp, op, gp, Zp) {
-       const Tp = new URLSearchParams(op).get(gp),
-         zp = null !== Tp && void 0 !== Tp ? Tp : null === pp ? null : (0, Bp.d)(gp);
-       return null !== zp && Zp(zp) ? (Fo ||= null === Tp && "webgpu" === (null === pp || void 0 === pp ? void 0 : pp.backend), zp) : null
- ... (9 more removed lines; see GitHub link above)
+       return DD[Math.floor((JD + 7) / 17) + 1]
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L602` → after: `L270-L272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L270-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/271.js#L270-L272) · [Before (L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/271.js#L602)

```diff
-       return 1 === pp.missing.length && pp.missing[0] === wp
+       const JD = [];
+       for (const FD of DD) rD(FD, 8, JD);
+       return new BD(fD, DD.length, JD)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L606-L636` → after: `L276-L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L276-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/271.js#L276-L280) · [Before (L606-L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/271.js#L606-L636)

```diff
-       let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : !Qo(),
-         gp = arguments.length > 2 ? arguments[2] : void 0;
-       return op ? function(pp) {
-         let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Dp.b,
-           gp = arguments.length > 2 ? arguments[2] : void 0;
-         try {
-           const Zp = "start_failed" === pp || "pipeline_failed" === pp,
-             Tp = (0, cp.k)(pp, gp),
-             zp = op.turnOffWebGpuAfterDeviceLoss(Zp ? "visible" : (0, rp.p)((0, ip.f)()), Zp, Tp);
-           return Fo && (0, Bp.s)("webgpuLoss"), op.isWebGpuOffAfterLoss() && "webgpu" === Uo(Up.j.getItem(lp.f)) && Up.j.removeItem(lp.f), (0, ap.o)("webgpuloss") && (0, Ip.d)((op => {
-             var gp;
-             op.noteWebGpuLoss("wasm", zp ? pp : `${pp}, which storage didn't keep`, null !== (gp = Tp.message) && void 0 !== gp ? gp : null)
-           })), zp
-         } catch {
-           return !1
-         }
- ... (15 more removed lines; see GitHub link above)
+       if (!CD(DD)) throw new RangeError("String contains non-numeric characters");
+       const JD = [];
+       for (let FD = 0; FD < DD.length;) {
+         const kD = Math.min(DD.length - FD, 3);
+         rD(Number.parseInt(DD.substring(FD, FD + kD), 10), 3 * kD + 1, JD), FD += kD
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L641-L765` → after: `L286-L291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L286-L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/271.js#L286-L291) · [Before (L641-L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/271.js#L641-L765)

```diff
-       return !!ho(pp) || pp instanceof Error && !(pp instanceof WebAssembly.RuntimeError) && pp.message.startsWith(`${sp.l.RenderSurfaceUnusable}:`)
-     }
- 
-     function ho(pp) {
-       const {
-         name: op,
-         message: gp
-       } = null !== pp && void 0 !== pp ? pp : {};
-       return "InvalidStateError" === op && "string" === typeof gp && gp.startsWith("GPUDevice.")
-     }
- 
-     function to(pp) {
-       const op = pp;
-       return "function" === typeof op.K4 && "function" === typeof op.p_ ? op : null
-     }
- 
- ... (109 more removed lines; see GitHub link above)
+       if (!ZD(DD)) throw new RangeError("String contains unencodable characters in alphanumeric mode");
+       const JD = [];
+       let FD;
+       for (FD = 0; FD + 2 <= DD.length; FD += 2) {
+         let kD = 45 * zD.indexOf(DD.charAt(FD));
+         kD += zD.indexOf(DD.charAt(FD + 1)), rD(kD, 11, JD)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L767-L793` → after: `L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/271.js#L293) · [Before (L767-L793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/271.js#L767-L793)

```diff
-     }
-   },
-   40816: (pp, op, gp) => {
-     gp.d(op, {
-       d: () => Ip,
-       g: () => ap,
-       k: () => Bp,
-       l: () => jp,
-       m: () => bp,
-       p: () => lp,
-       s: () => Cp,
-       u: () => qp
-     });
-     var Zp = gp(988),
-       Tp = gp(106);
-     const zp = 1,
- ... (11 more removed lines; see GitHub link above)
+       return FD < DD.length && rD(zD.indexOf(DD.charAt(FD)), 6, JD), new BD(SD, DD.length, JD)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L797-L803` → after: `L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/271.js#L297) · [Before (L797-L803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/271.js#L797-L803)

```diff
-       var op;
-       const gp = (0, Tp.pageOperatingSystem)();
-       return null !== (op = function(pp, op, gp, Zp) {
-         if ("android" === op && !gp) return "flush" === Zp ? "webgl" === pp ? zp : void 0 : "pause_compiles" !== Zp || "webgl" !== pp && "webgpu" !== pp ? void 0 : Op
-       }(pp, gp, (0, Tp.isMobileApp)(), Zp.c.android_held_frames_v1)) && void 0 !== op ? op : function(pp, op, gp) {
-         return "windows" !== op || "webgl" !== pp && "webgpu" !== pp || "capped" !== gp ? void 0 : Dp
-       }(pp, gp, Zp.c.cpu_warm_links_v1)
+       return uD.test(DD)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L853-L894` → after: `L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/271.js#L301) · [Before (L853-L894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/271.js#L853-L894)

```diff
-       return function(pp, op, gp, Zp) {
-         if ("webgl" !== pp || "windows" !== op) return;
-         const Tp = Zp();
-         return null !== Tp && (Vp.has(Tp) || vp.has(Tp) && "capped" === gp) ? dp : void 0
-       }(pp.backend, (0, Op.pageOperatingSystem)(), Up.c.khr_warm_links_v1, (() => (0, rp.b)(pp)))
-     }
- 
-     function Fp(pp) {
-       return function(pp, op, gp) {
-         if ("android" === op) return !1;
-         if ("webgl" !== pp || "windows" !== op) return;
-         const Zp = gp();
-         return (null === Zp || !Sp.has(Zp)) && void 0
-       }(pp.backend, (0, Op.pageOperatingSystem)(), (() => (0, rp.b)(pp)))
-     }
-     var Ap = gp(40859),
- ... (26 more removed lines; see GitHub link above)
+       return pD.test(DD)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L925-L937` → after: `L305-L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L305-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/271.js#L305-L309) · [Before (L925-L937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/271.js#L925-L937)

```diff
-       let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
-       switch (pp) {
-         case "override":
-           return `override:${null!==op&&void 0!==op?op:"unknown"}`;
-         case "setting":
-           return `setting:${(0,cp.h)(!1,gp)}`;
-         case "claim":
-           return "claim:diag";
-         case "pack":
-         case "default":
-           return pp;
-         default:
-           return pp
+       let FD = 0;
+       for (const kD of DD) {
+         const DD = nD(kD.mode, JD);
+         if (kD.numChars >= 1 << DD) return Number.POSITIVE_INFINITY;
+         FD += 4 + DD + kD.bitData.length
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L974-L990` → after: `L315-L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L315-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/271.js#L315-L317) · [Before (L974-L990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/271.js#L974-L990)

```diff
-       po = pp, (0, Bp.d)(pp), lp.b.noteOpened()
-     }
-     const go = "wasmClientRenderLost";
- 
-     function Zo() {
-       Ip.n.setItem(go, !0)
-     }
- 
-     function To() {
-       return !0 === Ip.n.getItem(go)
-     }
- 
-     function zo() {
-       po = null
-     }
- 
- ... (1 more removed lines; see GitHub link above)
+       DD = encodeURI(DD);
+       const JD = [];
+       for (let FD = 0; FD < DD.length; FD++) "%" !== DD.charAt(FD) ? JD.push(DD.charCodeAt(FD)) : (JD.push(Number.parseInt(DD.substring(FD + 1, FD + 3), 16)), FD += 2);
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L994-L1008` → after: `L321-L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L321-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/271.js#L321-L326) · [Before (L994-L1008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/271.js#L994-L1008)

```diff
-     function Do() {
-       if (null === Hp) {
-         Ip.j.removeItem("wasmLastPick"), Ip.j.removeItem("wasmGuessVerdict");
-         try {
-           localStorage.removeItem("wasmClientMisdrawnGpu"), localStorage.removeItem("wasmClientGameGpu")
-         } catch {}(0, Bp.j)(), Hp = (0, bp.o)().then((() => (0, jp.N)(Ap.f))).then((pp => (lp.b.notePick(pp, (0, Op.pageOperatingSystem)()), function(pp) {
-           if (null !== pp && !("missing" in pp) && "not_requested" === pp.reason) try {
-             (0, Wp.f)({
-               id: "device.webgpu_not_requested",
-               value: Gp(pp.source, (0, jp.S)())
-             })
-           } catch (op) {
-             console.error("Failed to report device.webgpu_not_requested", op)
-           }
-         }(pp), null === pp || (0, jp.C)(pp) || (Yp = yp.b[pp.backend], Tp.b.followGameGpu("webgpu" === pp.backend ? pp.adapter : null), "webgpu" === pp.backend && (0, mp.e)()), pp)))
+     function TD(DD) {
+       if (DD < jD || DD > tD) throw new RangeError("Version number out of range");
+       let JD = (16 * DD + 128) * DD + 64;
+       if (DD >= 2) {
+         const FD = Math.floor(DD / 7) + 2;
+         JD -= (25 * FD - 10) * FD - 55, DD >= 7 && (JD -= 36)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L1033-L1055` → after: `L332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/271.js#L332) · [Before (L1033-L1055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/271.js#L1033-L1055)

```diff
-       const gp = Ip.j.getItem(Pp);
-       return null === gp ? function(pp) {
-         if (!1 === (0, Dp.s)()) return "webgl1";
-         if (void 0 !== (0, Zp.b)(pp, "webgpu") && Xp()) return "webgpu";
-         return function() {
-           try {
-             return (0, jp.Ab)((0, Op.getOperatingSystem)(), Dp.n)
-           } catch (pp) {
-             return console.warn("[bloxd-wasm-client] the WebGL1 guess failed: guessing WebGL2", pp), !1
-           }
-         }() ? "webgl1" : "webgl"
-       }(pp) : "none" === gp ? null : "string" === typeof gp && void 0 !== (0, Zp.b)(pp, gp) ? gp : (op && console.warn(`[bloxd-wasm-client] the last join's build, ${JSON.stringify(gp)}, is none of this client's: guessing WebGL2's`), "webgl")
-     }
-     async function qo() {
-       if (null === Ap.f) return Bo(null);
-       const pp = jo(Ap.f, !0);
- ... (7 more removed lines; see GitHub link above)
+       return Math.floor(TD(DD) / 8) - eD[JD[0]][DD] * yD[JD[0]][DD]
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L1061-L1094` → after: `L335-L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L335-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/271.js#L335-L340) · [Before (L1061-L1094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/271.js#L1061-L1094)

```diff
-     function Vo() {
-       return io ??= Do().then((async pp => {
-         const op = null !== pp && !(0, jp.C)(pp),
-           gp = op ? Rp(pp) : void 0,
-           Zp = {
-             indirectHangs: op && await (0, jp._)(pp, window.location.search),
-             storagePullBreaks: op && (0, jp.hb)(pp, window.location.search),
-             splitPassBreaks: op && (0, jp.fb)(pp, window.location.search),
-             earlySky: op && (0, jp.X)(pp, window.location.search),
-             instancedTerrain: op ? (0, jp.ab)(pp, window.location.search) : null,
-             cellLight: op && await (0, zp.g)("cellLight"),
-             framesAhead: (0, jp.t)(window.location.search, op ? pp : null),
-             webGpuRestores: !op || (0, jp.mb)(pp, (0, Cp.d)()),
-             bufferCopiesCrash: op && (0, jp.W)(pp, window.location.search),
-             firstVertex: op ? (0, qp.f)(pp.backend, window.location.search) : void 0,
-             khrWarmLinks: gp,
- ... (18 more removed lines; see GitHub link above)
+     function mD(DD, JD) {
+       const FD = JD.map((DD => 0));
+       for (const kD of DD) {
+         const DD = kD ^ FD.shift();
+         FD.push(0), JD.forEach(((JD, kD) => FD[kD] ^= KD(JD, DD)))
+       }
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L1111-L1113` → after: `L345-L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L345-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/271.js#L345-L348) · [Before (L1111-L1113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/271.js#L1111-L1113)

```diff
-       if ("webgl" !== pp) return;
-       const gp = new URLSearchParams(op).get(Tp);
-       return "first" === gp || "last" !== gp && null
+       if (DD >>> 8 !== 0 || JD >>> 8 !== 0) throw new RangeError("Byte out of range");
+       let FD = 0;
+       for (let kD = 7; kD >= 0; kD--) FD = FD << 1 ^ 285 * (FD >>> 7), FD ^= (JD >>> kD & 1) * DD;
+       return FD
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L1118-L1167` → after: `L352-L359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L352-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/271.js#L352-L359) · [Before (L1118-L1167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/271.js#L1118-L1167)

```diff
-       var gp, Tp;
-       let zp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null !== (gp = null === (Tp = globalThis.navigator) || void 0 === Tp ? void 0 : Tp.userAgent) && void 0 !== gp ? gp : "";
-       try {
-         !1 === op || Op.has(pp) || (Op.add(pp), pp.addEventListener("webglcontextrestored", (() => {
-           Dp(pp, op, zp)
-         })));
-         const gp = pp.getContext("webgl2");
-         if (null === gp || gp.isContextLost()) return !1;
-         if (!(null !== op && void 0 !== op ? op : function(pp, op) {
-             var gp, Tp;
-             const zp = pp.getExtension("WEBGL_debug_renderer_info");
-             if (null === zp) return !1;
-             return function(pp, op, gp) {
-               return gp.includes("Windows") && "adreno_6" === (0, Zp.p)(pp, op)
-             }(String(null !== (gp = pp.getParameter(zp.UNMASKED_VENDOR_WEBGL)) && void 0 !== gp ? gp : ""), String(null !== (Tp = pp.getParameter(zp.UNMASKED_RENDERER_WEBGL)) && void 0 !== Tp ? Tp : ""), op)
-           }(gp, zp))) return !1;
- ... (34 more removed lines; see GitHub link above)
+       const {
+         ecc: FD = "L",
+         boostEcc: uD = !1,
+         minVersion: pD = 1,
+         maxVersion: zD = 40,
+         maskPattern: eD = -1,
+         border: yD = 1
+       } = JD || {}, GD = "string" === typeof DD ? "" === (BD = DD) ? [] : CD(BD) ? [ID(BD)] : ZD(BD) ? [cD(BD)] : [qD(bD(BD))] : Array.isArray(DD) ? [qD(DD)] : void 0;
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L1169-L1209` → after: `L361-L375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L361-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/271.js#L361-L375) · [Before (L1169-L1209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/271.js#L1169-L1209)

```diff
-       const gp = null === pp || void 0 === pp || null === (op = pp.b_) || void 0 === op ? void 0 : op.call(pp),
-         Zp = null === pp || void 0 === pp ? void 0 : pp.l_();
-       if (void 0 === Zp) return;
-       const Tp = new Error(Zp);
-       return void 0 !== gp && (Tp.reason = gp), Tp
-     }
- 
-     function Bp(pp) {
-       return pp instanceof Error ? pp : void 0
-     }
- 
-     function Ip(pp, op) {
-       return "lost" !== pp && "frames_refused" !== pp ? {} : (0, Zp.r)("frames_refused" === pp ? pp : null === op || void 0 === op ? void 0 : op.reason, null === op || void 0 === op ? void 0 : op.message)
-     }
-   },
-   40859: (pp, op, gp) => {
- ... (25 more removed lines; see GitHub link above)
+       if (!GD) throw new Error("uqr only supports encoding string and binary data, but got: " + typeof DD);
+       const LD = function(DD, JD) {
+           let FD, kD, dD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
+             uD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 40,
+             pD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
+             zD = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
+           if (!(jD <= dD && dD <= uD && uD <= tD) || pD < -1 || pD > 7) throw new RangeError("Invalid value");
+           for (FD = dD;; FD++) {
+             const sD = 8 * iD(FD, JD),
+               UD = VD(DD, FD);
+             if (UD <= sD) {
+               kD = UD;
+               break
+             }
+             if (FD >= uD) throw new RangeError("Data too long")
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L1211-L1335` → after: `L377-L422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L377-L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/271.js#L377-L422) · [Before (L1211-L1335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/271.js#L1211-L1335)

```diff
-         }(), (await gp.e(8).then((() => gp(45292)))).bloxdWasmWebgpu),
-         webgl: async () => (await gp.e(6).then((() => gp(45301)))).bloxdWasmWebgl,
-         webgl1: async () => (await gp.e(7).then((() => gp(45308)))).bloxdWasmWebgl1
-       },
-       Op = async () => (await gp.e(5).then((() => gp(45322)))).compileAnimationPackInWasm
-   },
-   40850: (pp, op, gp) => {
-     gp.d(op, {
-       b: () => Bp
-     });
-     var Zp = gp(976),
-       Tp = gp(106),
-       zp = gp(843);
-     const Op = new Set(["android", "ios"]);
-     let Dp = null;
- 
- ... (109 more removed lines; see GitHub link above)
+           for (const jD of [sD, UD, xD]) zD && kD <= 8 * iD(FD, jD) && (JD = jD);
+           const eD = [];
+           for (const sD of DD) {
+             rD(sD.mode[0], 4, eD), rD(sD.numChars, nD(sD.mode, FD), eD);
+             for (const DD of sD.getData()) eD.push(DD)
+           }
+           const yD = 8 * iD(FD, JD);
+           rD(0, Math.min(4, yD - eD.length), eD), rD(0, (8 - eD.length % 8) % 8, eD);
+           for (let sD = 236; eD.length < yD; sD ^= 253) rD(sD, 8, eD);
+           const GD = Array.from({
+             length: Math.ceil(eD.length / 8)
+           }, (() => 0));
+           return eD.forEach(((DD, JD) => GD[JD >>> 3] |= DD << 7 - (7 & JD))), new hD(FD, JD, GD, pD)
+         }(GD, dD[FD], pD, zD, eD, uD),
+         SD = function(DD) {
+           let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
+ ... (30 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/272.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/272.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb)

#### 1. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/272.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/272.js#L2)

```diff
- export const ids = [272];
+ export const ids = [271, 272];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L4-L175` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/272.js#L4) · [Before (L4-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/272.js#L4-L175)

```diff
-   38201: (pp, op, gp) => {
-     gp.d(op, {
-       e: () => zp
-     });
-     var Zp = gp(6657),
-       Tp = gp(6651);
- 
-     function zp(pp) {
-       let {
-         children: op,
-         showing: gp,
-         globallyUniqueKey: zp,
-         alwaysMountChildren: Op = !1,
-         doGameplayStartStopOnShow: Dp = !0,
-         keepsMovement: ap = !1
-       } = pp;
- ... (156 more removed lines; see GitHub link above)
+   38478: (DD, JD, FD) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L179-L181` → after: `L8-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/272.js#L8-L14) · [Before (L179-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/272.js#L179-L181)

```diff
-     var Zp = gp(64),
-       Tp = gp(1620);
-     const zp = (0, Zp.memo)((function(pp) {
+     var kD = FD(5199),
+       sD = FD(1447),
+       UD = FD(5229),
+       xD = FD(1862),
+       dD = FD(1349);
+ 
+     function uD(DD) {
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L183` → after: `L16-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L16-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/272.js#L16-L17) · [Before (L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/272.js#L183)

```diff
-         controller: op
+         text: JD,
+         shareLabel: FD
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L186-L187` → after: `L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/272.js#L23) · [Before (L186-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/272.js#L186-L187)

```diff
-         className: "DamageFeedback",
-         ref: op.bindElement,
+         className: "CopyTextRow",
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L189-L194` → after: `L25-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L25-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/272.js#L25-L40) · [Before (L189-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/272.js#L189-L194)

```diff
-           className: "DamageFeedbackLow",
-           children: (0, Tp.jsx)("div", {
-             className: "DamageFeedbackShade"
-           })
-         }), (0, Tp.jsx)("div", {
-           className: "DamageFeedbackArcs"
+           className: "CopyTextRowText",
+           children: JD
+         }), (0, dD.jsx)(xD.h, {
+           className: "CopyTextRowButton",
+           onClick: () => {
+             jD ? (0, UD.f)(JD, {
+               useShareSheet: !0,
+               onOutcome: DD => {
+                 "copied" === DD && zD()
+               }
+             }) : ((0, kD.j)(JD).catch((DD => {
+               console.error("Failed to copy text:", DD)
+             })), zD())
+           },
+           disabled: pD,
+           children: pD ? uD("general:copied") : jD ? FD : uD("general:copy")
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L197` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/272.js#L43) · [Before (L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/272.js#L197)

```diff
-     }))
+     }
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L199` → after: `L45-L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L45-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/272.js#L45-L164) · [Before (L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/272.js#L199)

```diff
-   65659: (pp, op, gp) => {
+   39080: (DD, JD, FD) => {
+     FD.r(JD), FD.d(JD, {
+       DevPhoneTestOverlay: () => rD
+     });
+     var kD = FD(66),
+       sD = FD(38097),
+       UD = FD(837),
+       xD = FD(378),
+       dD = FD(38478),
+       uD = FD(5868),
+       pD = FD(1564),
+       zD = FD(5891),
+       jD = FD(5898),
+       tD = FD(1349);
+     const eD = "DevPhoneTest";
+ 
+ ... (104 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L201` → after: `L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/272.js#L166) · [Before (L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/272.js#L201)

```diff
-       c: () => ap
+       encode: () => ED
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L203-L207` → after: `L168-L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L168-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/272.js#L168-L194) · [Before (L203-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/272.js#L203-L207)

```diff
-     var Zp = gp(4250),
-       Tp = gp(20);
-     const zp = "DamageFeedbackArcsShown",
-       Op = .45,
-       Dp = .2;
+     var kD = (DD => (DD[DD.Border = -1] = "Border", DD[DD.Data = 0] = "Data", DD[DD.Function = 1] = "Function", DD[DD.Position = 2] = "Position", DD[DD.Timing = 3] = "Timing", DD[DD.Alignment = 4] = "Alignment", DD))(kD || {});
+     const sD = [1, 0],
+       UD = [2, 3],
+       xD = [3, 2],
+       dD = {
+         L: [0, 1],
+         M: sD,
+         Q: UD,
+         H: xD
+       },
+       uD = /^\d*$/,
+       pD = /^[A-Z0-9 $%*+./:-]*$/,
+       zD = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:",
+       jD = 1,
+       tD = 40,
+       eD = [
+ ... (11 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L209-L454` → after: `L196-L582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L196-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/272.js#L196-L582) · [Before (L209-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/272.js#L209-L454)

```diff
-       constructor(pp, op) {
-         let {
-           arcs: gp = !0,
-           edgeGlow: Zp = !0,
-           lowHealthShade: zp = !0,
-           enabled: Op = !0
-         } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-         this.api = pp, this.localPlayerId = op, this.root = null, this.lowLayer = null, this.arcLayer = null, this.arcs = [], this.flashes = [], this.lastHealthPool = null, this.lastDrop = {
-           frac: 0,
-           at: -1 / 0
-         }, this.maxHealth = null, this.Po = 1, this.dead = !1, this.enabled = void 0, this.parts = void 0, this.cameraHeading = 0, this.token = void 0, this.readHealth = NaN, this.readShield = NaN, this.readMaxHealth = NaN, this.readWatching = void 0, this.bindElement = pp => {
-           var op, gp;
-           this.clearHits(), this.root = pp, this.lowLayer = null !== (op = null === pp || void 0 === pp ? void 0 : pp.querySelector(".DamageFeedbackLow")) && void 0 !== op ? op : null, this.arcLayer = null !== (gp = null === pp || void 0 === pp ? void 0 : pp.querySelector(".Damag … [truncated]
-         }, this.parts = {
-           arcs: gp,
-           edgeGlow: Zp,
- ... (230 more removed lines; see GitHub link above)
+       constructor(DD, JD, FD, kD) {
+         if (this.version = DD, this.ecc = JD, DD < jD || DD > tD) throw new RangeError("Version value out of range");
+         if (kD < -1 || kD > 7) throw new RangeError("Mask value out of range");
+         this.size = 4 * DD + 17;
+         const sD = Array.from({
+           length: this.size
+         }).fill(!1);
+         for (let xD = 0; xD < this.size; xD++) this.modules.push(sD.slice()), this.types.push(sD.map((() => 0)));
+         this.drawFunctionPatterns();
+         const UD = this.addEccAndInterleave(FD);
+         if (this.drawCodewords(UD), -1 === kD) {
+           let DD = 1e9;
+           for (let JD = 0; JD < 8; JD++) {
+             this.applyMask(JD), this.drawFormatBits(JD);
+             const FD = this.getPenaltyScore();
+             FD < DD && (kD = JD, DD = FD), this.applyMask(JD)
+ ... (371 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/273.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/273.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L4-L232` → after: `L4-L9825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L4-L9825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/273.js#L4-L9825) · [Before (L4-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/273.js#L4-L232)

```diff
-   38252: (pp, op, gp) => {
-     gp.r(op), gp.d(op, {
-       MAX_BLOCK_ID: () => Zp,
-       armourReductionOf: () => Yp,
-       clipSizeOf: () => Hp,
-       creativeAltNames: () => Bo,
-       creativeCategoryOf: () => oo,
-       creativeItemCategories: () => Dp,
-       creativeItemCategoryIcons: () => ap,
-       creativeItemIds: () => po,
-       dashImpulseOf: () => xp,
-       descriptionOf: () => Gp,
-       displayNameOf: () => cp,
-       dropsNothing: () => hp,
-       enchantmentPerksOf: () => Kp,
-       gunTypeOf: () => Ep,
- ... (213 more removed lines; see GitHub link above)
+   38100: function(DD) {
+     var JD;
+     "undefined" !== typeof self && self, JD = function() {
+       return function(DD) {
+         var JD = {};
+ 
+         function FD(kD) {
+           if (JD[kD]) return JD[kD].exports;
+           var sD = JD[kD] = {
+             i: kD,
+             l: !1,
+             exports: {}
+           };
+           return DD[kD].call(sD.exports, sD, sD.exports, FD), sD.l = !0, sD.exports
+         }
+         return FD.m = DD, FD.c = JD, FD.d = function(DD, JD, kD) {
+ ... (9806 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/274.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/274.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0)

#### 1. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L4-L232` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/274.js#L4-L6) · [Before (L4-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/274.js#L4-L232)

```diff
-   40615: (pp, op, gp) => {
-     gp.d(op, {
-       b: () => Rp,
-       c: () => Fp,
-       g: () => yp
-     });
-     var Zp = gp(40600),
-       Tp = gp(6216),
-       zp = gp(40619),
-       Op = gp(6225);
-     const Dp = new(gp(40621).d)(new URL(gp.p + gp.u(44), gp.b), {
-       name: "figurePictureWorker",
-       type: "module"
-     });
-     var ap = gp(1190),
-       Bp = gp(106);
- ... (213 more removed lines; see GitHub link above)
+   38112: (DD, JD, FD) => {
+     FD.r(JD), FD.d(JD, {
+       PRESET_SOURCES: () => kD
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L235-L238` → after: `L9-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L9-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/274.js#L9-L15) · [Before (L235-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/274.js#L235-L238)

```diff
-         yaw: .61 * Math.PI,
-         pitch: Math.PI / 2.05,
-         radius: 30,
-         target: [0, 0, 0]
+       low: {
+         "clouds.wgsl": "// Clouds: a layer of pixelated clouds as blocks, high above the camera,\n// drifting.\n\n#ifdef CLOUDS\n// Each cloud texel's density minus CLOUD_THRESHOLD, so cloud is above 0. The\n// engine bakes it once into a repeating tile, which bloxdCloudTexel rea … [truncated]
+         "common.wgsl": "// Helpers the light and water share.\n\nconst BLOCK_TEXELS = 8.0;        // Texels along a block's texture.\n\n// Relative luminance (apparent brightness).\nfn luma(colour: vec3f) -> f32 {\n    return dot(colour, vec3f(0.2126, 0.7152, 0.0722));\n}\n\n// T … [truncated]
+         "light.wgsl": "// Light and colour for terrain and models, which water builds on. We\n// re-weight and tint the game's light, add shadows, then grade the colour.\n\n// ---- Shadows\n\n#ifdef SHADOWS\n// How much of the sun or moon reaches the fragment past what's in its w … [truncated]
+         "pack.json": '{ "apiVersion": 5, "name": "Low Preset", "author": "Bloxd" }\n',
+         "pack.wgsl": "// Low: shade under cover, and deep water with bright crests, without\n// reflections, glints or foam. Ice is lit like other blocks, and there are no\n// clouds.\n\n// Switches: put // before one to turn it off, or remove it to turn it on.\n// #define SHADOW … [truncated]
+         "water.wgsl": "// Water: one deep colour, turning towards CREST_TINT on the crests of a\n// swell, a cross swell and chop, which each move their own way. One read of\n// the engine's noise bends the swells, shifts them in patches and makes the\n// chop, so no crest runs s … [truncated]
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L240-L243` → after: `L17-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L17-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/274.js#L17-L26) · [Before (L240-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/274.js#L240-L243)

```diff
-       Tp = {
-         ...Zp,
-         radius: 33,
-         target: [0, 3.9, 0]
+       high: {
+         "clouds.wgsl": "// Clouds: a layer of pixelated clouds as blocks, high above the camera,\n// drifting.\n\n#ifdef CLOUDS\n// Each cloud texel's density minus CLOUD_THRESHOLD, so cloud is above 0. The\n// engine bakes it once into a repeating tile, which bloxdCloudTexel rea … [truncated]
+         "common.wgsl": "// Helpers the light, ice and water share.\n\nconst BLOCK_TEXELS = 8.0;        // Texels along a block's texture.\n\n// Relative luminance (apparent brightness).\nfn luma(colour: vec3f) -> f32 {\n    return dot(colour, vec3f(0.2126, 0.7152, 0.0722));\n}\n\ … [truncated]
+         "foam.wgsl": "// Shore foam: a band along the water's edge that laps in and out, with a\n// grain of bubbles, where water.wgsl finds a shore behind the water (with\n// SCENE_DEPTH).\n\n#ifdef SCENE_DEPTH\n// Foam on a top texel, by how far its centre is from the block sid … [truncated]
+         "ice.wgsl": "// Ice: a wide sheen from the sun and, with ICE_GLINTS, a few texels that\n// glint now and then. It's lit and graded like the rest of the pack, with its\n// own tint and face light. It's paler where it's brightest, by day and night.\n\n// The sheen, added be … [truncated]
+         "light.wgsl": "// Light and colour for terrain and models, which ice and water build on. We\n// re-weight and tint the game's light, add shadows, then grade the colour.\n\n// ---- Shadows\n\n#ifdef SHADOWS\n// How much of the sun or moon reaches the fragment past what's i … [truncated]
+         "pack.json": '{ "apiVersion": 5, "name": "High Preset", "author": "Bloxd" }\n',
+         "pack.wgsl": "// High: shade under cover, glinting water and ice, shore foam and 3D clouds.\n\n// Switches: put // before one to turn it off, or remove it to turn it on.\n// #define SHADOWS                          // Real shadows, not shade under\n                        … [truncated]
+         "water.wgsl": "// Water: teal, deepening to blue, with shore foam (both with SCENE_DEPTH).\n// Its sky, glints, crest glow, whitecaps and drift foam are based on Natural\n// Pack's water (CubeShaders by NotCubeYT). We work out waves, glints and\n// foam at the centre of e … [truncated]
+         "waves.wgsl": "// Water's moving surface, based on Natural Pack's water (CubeShaders by\n// NotCubeYT). There are swells streaming with a fixed wind, a slow drift\n// layer, chop and glitter (SPARKLES).\n\n// One travelling sine wave: height, and slope along world x and z … [truncated]
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L245-L598` → after: `L28-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L28-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/274.js#L28-L37) · [Before (L245-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/274.js#L245-L598)

```diff
-       zp = {
-         player: Zp,
-         store: Tp,
-         showcase: {
-           ...Tp,
-           target: [0, 1.9, 0]
-         }
-       }
-   },
-   38390: (pp, op, gp) => {
-     gp.d(op, {
-       d: () => zp,
-       f: () => Bp
-     });
-     var Zp = gp(2073),
-       Tp = gp(38399);
- ... (338 more removed lines; see GitHub link above)
+       ultra: {
+         "clouds.wgsl": "// Clouds: a layer of pixelated clouds as blocks, high above the camera,\n// drifting.\n\n#ifdef CLOUDS\n// Each cloud texel's density minus CLOUD_THRESHOLD, so cloud is above 0. The\n// engine bakes it once into a repeating tile, which bloxdCloudTexel rea … [truncated]
+         "common.wgsl": "// Helpers the light, ice and water share.\n\nconst BLOCK_TEXELS = 8.0;        // Texels along a block's texture.\n\n// Relative luminance (apparent brightness).\nfn luma(colour: vec3f) -> f32 {\n    return dot(colour, vec3f(0.2126, 0.7152, 0.0722));\n}\n\ … [truncated]
+         "foam.wgsl": "// Shore foam: a band along the water's edge that laps in and out, with a\n// grain of bubbles, where water.wgsl finds a shore behind the water (with\n// SCENE_DEPTH).\n\n#ifdef SCENE_DEPTH\n// Foam on a top texel, by how far its centre is from the block sid … [truncated]
+         "ice.wgsl": "// Ice: a wide sheen from the sun and, with ICE_GLINTS, a few texels that\n// glint now and then. It's lit and graded like the rest of the pack, with its\n// own tint and face light. It's paler where it's brightest, by day and night.\n\n// The sheen, added be … [truncated]
+         "light.wgsl": "// Light and colour for terrain and models, which ice and water build on. We\n// re-weight and tint the game's light, add shadows, then grade the colour.\n\n// ---- Shadows\n\n#ifdef SHADOWS\n// How much of the sun or moon reaches the fragment past what's i … [truncated]
+         "pack.json": '{ "apiVersion": 5, "name": "Ultra Preset", "author": "Bloxd" }\n',
+         "pack.wgsl": "// Ultra: real shadows, glinting water and ice, shore foam and 3D clouds.\n\n// Switches: put // before one to turn it off, or remove it to turn it on.\n#define SHADOWS                             // Real shadows, not shade under\n                            … [truncated]
+         "water.wgsl": "// Water: teal, deepening to blue, with shore foam (both with SCENE_DEPTH).\n// Its sky, glints, crest glow, whitecaps and drift foam are based on Natural\n// Pack's water (CubeShaders by NotCubeYT). We work out waves, glints and\n// foam at the centre of e … [truncated]
+         "waves.wgsl": "// Water's moving surface, based on Natural Pack's water (CubeShaders by\n// NotCubeYT). There are swells streaming with a fixed wind, a slow drift\n// layer, chop and glitter (SPARKLES).\n\n// One travelling sine wave: height, and slope along world x and z … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/275.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/275.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896)

#### 1. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/275.js#L4-L7) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/275.js#L4-L6)

```diff
-   41209: (pp, op, gp) => {
-     gp.d(op, {
-       e: () => zp
+   38119: (DD, JD, FD) => {
+     FD.r(JD), FD.d(JD, {
+       harnessPackFiles: () => xD,
+       harnessPresetPack: () => dD
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L8-L26` → after: `L9-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L9-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/275.js#L9-L14) · [Before (L8-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/275.js#L8-L26)

```diff
-     var Zp = gp(64),
-       Tp = gp(5545);
- 
-     function zp(pp, op, gp) {
-       const zp = (0, Zp.useRef)(null),
-         {
-           width: Op,
-           height: Dp
-         } = (0, Tp.c)(pp);
-       (0, Zp.useEffect)((() => {
-         const gp = op(pp.current);
-         return zp.current = gp, () => {
-           gp.close(), zp.current = null
-         }
-       }), [pp, op]), (0, Zp.useEffect)((() => {
-         Op <= 0 || Dp <= 0 || zp.current.resize(Op, Dp)
- ... (3 more removed lines; see GitHub link above)
+     const kD = "fn bloxdTerrainSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    var out = bloxdDefaultSurface(surface);\n    out.colour = out.colour.bgr;\n    return out;\n}\n";
+     async function sD(DD) {
+       return [{
+         path: "pack.wgsl",
+         source: (await DD).default
+       }]
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L28-L78` → after: `L16-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L16-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/275.js#L16-L50) · [Before (L28-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/275.js#L28-L78)

```diff
-   },
-   41184: (pp, op, gp) => {
-     gp.d(op, {
-       c: () => bp,
-       e: () => lp,
-       i: () => ap
-     });
-     var Zp = gp(41198),
-       Tp = gp(41189);
- 
-     function zp(pp, op) {
-       let [gp, Zp, Tp] = pp;
-       return [0, .5, 1].map((pp => ({
-         timeFraction: pp,
-         rotation: {
-           oO: "catmull-rom-spline",
- ... (35 more removed lines; see GitHub link above)
+     const UD = {
+       water: () => sD(Promise.resolve().then((function() {
+         var DD = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/water/pack.wgsl?raw'");
+         throw DD.code = "MODULE_NOT_FOUND", DD
+       }))),
+       sway: () => sD(Promise.resolve().then((function() {
+         var DD = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/sway/pack.wgsl?raw'");
+         throw DD.code = "MODULE_NOT_FOUND", DD
+       }))),
+       crack: () => sD(Promise.resolve().then((function() {
+         var DD = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/crack/pack.wgsl?raw'");
+         throw DD.code = "MODULE_NOT_FOUND", DD
+       }))),
+       vivid: () => sD(Promise.resolve().then((function() {
+         var DD = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/vivid/pack.wgsl?raw'");
+         throw DD.code = "MODULE_NOT_FOUND", DD
+ ... (19 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L80-L121` → after: `L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/275.js#L52) · [Before (L80-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/275.js#L80-L121)

```diff
-     }
-     const Dp = Op([0, 0, 0], [0, 0, 0], .07),
-       ap = (0, Tp.d)((0, Zp.h)(Dp), "mobIdle"),
-       Bp = Op([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
-       Ip = Op([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
-       lp = (0, Tp.d)((0, Zp.h)(Bp), "gunReady"),
-       bp = (0, Tp.d)((0, Zp.h)(Ip), "gunAimed")
-   },
-   38399: (pp, op, gp) => {
-     gp.d(op, {
-       c: () => zp
-     });
-     const Zp = {
-         yaw: .61 * Math.PI,
-         pitch: Math.PI / 2.05,
-         radius: 30,
- ... (26 more removed lines; see GitHub link above)
+     };
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L124-L125` → after: `L55-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L55-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/275.js#L55-L58) · [Before (L124-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/275.js#L124-L125)

```diff
-       var op;
-       return null !== (op = Zp.get(pp)) && void 0 !== op ? op : null
+       return "swizzle" === DD ? Promise.resolve([{
+         path: "surface.wgsl",
+         source: kD
+       }]) : UD[DD]()
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L127-L141` → after: `L60-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L60-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/275.js#L60-L67) · [Before (L127-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/275.js#L127-L141)

```diff
-   },
-   38390: (pp, op, gp) => {
-     gp.d(op, {
-       d: () => zp,
-       f: () => Bp
-     });
-     var Zp = gp(2073),
-       Tp = gp(38399);
- 
-     function zp(pp) {
-       var op;
-       return {
-         ...Tp.c.store,
-         yaw: Tp.c.store.yaw + (null !== (op = Zp.d[pp].previewYaw) && void 0 !== op ? op : 0)
-       }
+     async function dD() {
+       const [{
+         checkShaderPackPreset: DD
+       }, {
+         loadShaderPackPreset: JD,
+         toStoredPreset: kD
+       }] = await Promise.all([FD.e(276).then((() => FD(38128))), FD.e(181).then((() => FD(9509)))]);
+       return DD(new URLSearchParams(location.search)), kD(await JD("low"), null, "low")
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/276.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/276.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651)

#### 1. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/276.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/276.js#L4)

```diff
-   67839: (pp, op, gp) => {
+   38128: (DD, JD, FD) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L6` → after: `L6-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/276.js#L6-L10) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/276.js#L6)

```diff
-       MobPreview: () => lp
+       RENDERER_STORAGE_KEY: () => uD,
+       checkShaderPackPreset: () => yD,
+       parseHarnessParams: () => zD,
+       parseShaderPack: () => rD,
+       sceneWithWorldParams: () => LD
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L8-L14` → after: `L12-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L12-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/276.js#L12-L24) · [Before (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/276.js#L8-L14)

```diff
-     var Zp = gp(64),
-       Tp = gp(1396),
-       zp = gp.n(Tp),
-       Op = gp(41209),
-       Dp = gp(38382),
-       ap = gp(41184),
-       Bp = gp(1620);
+     const kD = 72e4,
+       sD = {
+         dawn: 675,
+         sunrise: 697.5,
+         day: 0,
+         midday: 195,
+         afternoon: 195,
+         evening: 390,
+         sunset: 412.5,
+         dusk: 390,
+         night: 435,
+         midnight: 555
+       };
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L17-L80` → after: `L27-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L27-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/276.js#L27-L33) · [Before (L17-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/276.js#L17-L80)

```diff
-       return Dp.j.openMob(pp)
-     }
-     const lp = (0, Zp.memo)((function(pp) {
-       let {
-         mobType: op,
-         variation: gp = null,
-         animation: Tp = ap.i,
-         className: Dp
-       } = pp;
-       const lp = (0, Zp.useRef)(null),
-         bp = (0, Zp.useMemo)((() => ({
-           mobType: op,
-           variation: gp,
-           animation: Tp
-         })), [op, gp, Tp]);
-       return (0, Op.e)(lp, Ip, bp), (0, Bp.jsx)("div", {
- ... (48 more removed lines; see GitHub link above)
+       if (null === DD) return null;
+       const JD = DD.trim().toLowerCase();
+       if (Object.hasOwn(sD, JD)) return sD[JD];
+       const FD = Number(JD);
+       if ("" === JD || !Number.isFinite(FD)) throw new Error(`Expected skyTime= as seconds from the start of day or one of ${Object.keys(sD).join(", ")}, got "${DD}"`);
+       const UD = kD / 1e3;
+       return (FD % UD + UD) % UD
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L83-L113` → after: `L36-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L36-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/276.js#L36-L43) · [Before (L83-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/276.js#L83-L113)

```diff
-     function Op(pp, op, gp) {
-       return {
-         ez: 3200,
-         loop: !0,
-         Kz: {
-           Root: {
-             timeline: [0, .5, 1].map((pp => ({
-               timeFraction: pp,
-               position: {
-                 oO: "catmull-rom-spline",
-                 point: [0, .5 === pp ? .18 : 0, 0]
-               }
-             })))
-           },
-           HeadMesh: {
-             timeline: [0, .25, .75, 1].map((pp => ({
- ... (15 more removed lines; see GitHub link above)
+     function xD(DD) {
+       const JD = DD.get("skyTimePerFrame");
+       if (null === JD) return null;
+       const FD = Number(JD);
+       if ("" === JD || !Number.isFinite(FD) || FD <= 0) throw new Error(`Expected skyTimePerFrame= in seconds, above 0, got "${JD}"`);
+       if (!DD.has("skyTime")) throw new Error("skyTimePerFrame= needs skyTime=, the time it starts from");
+       if (DD.has("sunDegreesPerFrame")) throw new Error("skyTimePerFrame= and sunDegreesPerFrame= both move the sky: use one");
+       return FD
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L115-L152` → after: `L45-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L45-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/276.js#L45-L46) · [Before (L115-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/276.js#L115-L152)

```diff
-     const Dp = Op([0, 0, 0], [0, 0, 0], .07),
-       ap = (0, Tp.d)((0, Zp.h)(Dp), "mobIdle"),
-       Bp = Op([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
-       Ip = Op([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
-       lp = (0, Tp.d)((0, Zp.h)(Bp), "gunReady"),
-       bp = (0, Tp.d)((0, Zp.h)(Ip), "gunAimed")
-   },
-   38399: (pp, op, gp) => {
-     gp.d(op, {
-       c: () => zp
-     });
-     const Zp = {
-         yaw: .61 * Math.PI,
-         pitch: Math.PI / 2.05,
-         radius: 30,
-         target: [0, 0, 0]
- ... (22 more removed lines; see GitHub link above)
+     var dD = FD(5555);
+     const uD = "bloxdRenderer";
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L155-L159` → after: `L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/276.js#L49) · [Before (L155-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/276.js#L155-L159)

```diff
-       var op;
-       return {
-         ...Tp.c.store,
-         yaw: Tp.c.store.yaw + (null !== (op = Zp.d[pp].previewYaw) && void 0 !== op ? op : 0)
-       }
+       return "babylon" !== DD
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L162-L196` → after: `L52-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L52-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/276.js#L52-L70) · [Before (L162-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/276.js#L162-L196)

```diff
-     function Op(pp, op) {
-       pp instanceof Promise ? pp.then(op).catch((pp => {
-         console.error("Couldn't open the preview", pp)
-       })) : op(pp)
-     }
-     class Dp {
-       constructor(pp) {
-         this.opened = null, this.view = null, this.size = null, this.closed = !1, Op(pp, (pp => {
-           this.closed ? pp.close() : (this.opened = pp, null !== this.size && pp.resize(this.size.width, this.size.height), null !== this.view && pp.show(this.view))
-         }))
-       }
-       show(pp) {
-         var op;
-         this.view = pp, null === (op = this.opened) || void 0 === op || op.show(pp)
-       }
-       resize(pp, op) {
- ... (19 more removed lines; see GitHub link above)
+     function zD(DD) {
+       var JD, FD, kD, sD, dD, zD;
+       const yD = new URLSearchParams(DD);
+       if (yD.has("layers")) throw new Error("layers= is not supported: this build has no render-layer mask");
+       const hD = yD.get("renderer"),
+         GD = null !== hD && void 0 !== hD ? hD : "babylon";
+       if ("babylon" !== GD && "lite" !== GD) throw new Error(`Unknown renderer "${GD}" - use babylon or lite`);
+       const BD = null !== (JD = yD.get("backend")) && void 0 !== JD ? JD : pD(GD) ? "webgpu" : "webgl";
+       if ("webgl" !== BD && "webgpu" !== BD) throw new Error(`Unknown backend "${BD}" - use webgl or webgpu`);
+       if (pD(GD) && "webgpu" !== BD) throw new Error(`renderer=${GD} is WebGPU only: drop backend=${BD} or use backend=webgpu`);
+       if ("babylon" === GD && "webgl" !== BD) throw new Error(`Babylon draws only on WebGL: drop backend=${BD}, or use renderer=lite for WebGPU`);
+       const LD = {};
+       for (const [UD, xD] of yD)
+         if (UD.startsWith("ls.")) {
+           if (UD.slice(3) === uD) throw new Error(`ls.${uD} is not allowed: use renderer=babylon|lite`);
+           try {
+ ... (3 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L198-L324` → after: `L72-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L72-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/276.js#L72-L92) · [Before (L198-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/276.js#L198-L324)

```diff
-         }))
-       }
-       get dev() {
-         return this.opened.dev
-       }
-       isReady() {
-         var pp, op;
-         return null !== (pp = null === (op = this.opened) || void 0 === op ? void 0 : op.isReady()) && void 0 !== pp && pp
-       }
-       setCosmetic(pp, op) {
-         var gp;
-         this.cosmetics.set(pp, op), null === (gp = this.opened) || void 0 === gp || gp.setCosmetic(pp, op)
-       }
-       setNametag(pp) {
-         var op;
-         null === (op = this.opened) || void 0 === op || op.setNametag(pp)
- ... (111 more removed lines; see GitHub link above)
+         } return {
+         OF: null !== (FD = yD.get("OF")) && void 0 !== FD ? FD : "smoke",
+         backend: BD,
+         renderer: GD,
+         width: SD(yD.get("w")),
+         height: SD(yD.get("h")),
+         EY: qD(yD.get("aa")),
+         freeRun: null !== (kD = qD(yD.get("freeRun"))) && void 0 !== kD && kD,
+         rigOverlay: null !== (sD = qD(yD.get("rigOverlay"))) && void 0 !== sD && sD,
+         meshWorkers: null !== (dD = SD(yD.get("meshWorkers"))) && void 0 !== dD ? dD : 1,
+         worldSeed: yD.get("worldSeed"),
+         worldCenter: fD(yD.get("worldCenter")),
+         worldDistance: nD(yD.get("worldDistance")),
+         storageOverrides: LD,
+         Ct: rD(yD),
+         packSeconds: tD(yD, "packSeconds", GD),
+ ... (5 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L329` → after: `L97-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L97-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/276.js#L97-L100) · [Before (L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/276.js#L329)

```diff
-       return Zp.f.openMobLineup(pp)
+       if (null === DD) return null;
+       const JD = Number(DD);
+       if ("" === DD || !Number.isFinite(JD) || JD <= 0 || JD > 90) throw new Error(`Expected sunDegreesPerFrame= in degrees, above 0 and at most 90, got "${DD}"`);
+       return JD
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L331` → after: `L102-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L102-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/276.js#L102-L195) · [Before (L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/276.js#L331)

```diff
-     Zp.f.setDefaultHost((() => new zp))
+ 
+     function tD(DD, JD, FD) {
+       const kD = DD.get(JD);
+       if (null === kD) return null;
+       if ("lite" !== FD) throw new Error(`${JD}= needs renderer=lite: shader packs run on Lite only`);
+       const sD = Number(kD);
+       if ("" === kD || !Number.isFinite(sD) || sD < 0) throw new Error(`Expected ${JD}= in seconds, 0 or more, got "${kD}"`);
+       return sD
+     }
+ 
+     function eD(DD, JD) {
+       const FD = tD(DD, "packSecondsPerFrame", JD);
+       if (null !== FD && !DD.has("packSeconds")) throw new Error("packSecondsPerFrame= needs packSeconds=, the time it starts from");
+       return FD
+     }
+ 
+ ... (78 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/277.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/277.js` (16 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592)

#### 1. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/277.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/277.js#L2)

```diff
- export const ids = [277];
+ export const ids = [277, 278];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/277.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/277.js#L4)

```diff
-   54572: (pp, op, gp) => {
+   38151: (DD, JD, FD) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/277.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/277.js#L6)

```diff
-       CharacterPreview: () => Up
+       reportJsMainStall: () => dD,
+       resetJsMainStallReport: () => uD
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L8-L17` → after: `L9-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L9-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/277.js#L9-L12) · [Before (L8-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/277.js#L8-L17)

```diff
-     var Zp = gp(64),
-       Tp = gp(5545),
-       zp = gp(812),
-       Op = gp(4494),
-       Dp = gp(38399),
-       ap = gp(38382),
-       Bp = gp(5504),
-       Ip = gp(4674),
-       lp = gp(1682),
-       bp = gp(1620);
+     var kD = FD(38157),
+       sD = FD(2522),
+       UD = FD(38162);
+     let xD = !1;
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L19-L34` → after: `L14-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L14-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/277.js#L14-L15) · [Before (L19-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/277.js#L19-L34)

```diff
-     function jp(pp, op, gp) {
-       let {
-         framing: Zp,
-         owner: Tp
-       } = gp;
-       try {
-         (0, lp.logClientErrorFromEveryPage)(op, {
-           site: "characterPreview",
-           step: pp,
-           framing: Zp,
-           owner: Tp,
-           client: ap.j.client()
-         })
-       } catch (zp) {
-         console.warn("Failed to log the character preview's failure", zp)
-       }
+     function dD(DD, JD, FD, dD) {
+       xD || (xD = !0, (0, sD.reportClientError)("wasm_load", (0, UD.b)(DD, JD, FD, dD, (0, UD.d)()), "JS-mainStall", !0, kD.CAPPED_COUNTS_VISIT_CAP))
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L36-L256` → after: `L17-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L17-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/277.js#L17-L20) · [Before (L36-L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/277.js#L36-L256)

```diff
-     let qp = null;
-     const Cp = [],
-       ip = .6 * Math.PI,
-       Up = (0, Zp.memo)((0, Zp.forwardRef)((function(pp, op) {
-         let {
-           onReady: gp,
-           onDrawn: lp,
-           onSetupFailed: Up,
-           owner: rp = "other",
-           framing: dp = "player",
-           forcedCosmetics: Vp,
-           vD: vp,
-           emotePlaySeq: Sp,
-           turntableFromYaw: Rp = null,
-           nametag: Fp,
-           zoom: Ap,
- ... (205 more removed lines; see GitHub link above)
+ 
+     function uD() {
+       xD = !1
+     }
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L258` → after: `L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/277.js#L22) · [Before (L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/277.js#L258)

```diff
-   38399: (pp, op, gp) => {
+   38162: (DD, JD, FD) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L260` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/277.js#L24-L25) · [Before (L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/277.js#L260)

```diff
-       c: () => zp
+       b: () => xD,
+       d: () => UD
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L262-L280` → after: `L27-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L27-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/277.js#L27-L38) · [Before (L262-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/277.js#L262-L280)

```diff
-     const Zp = {
-         yaw: .61 * Math.PI,
-         pitch: Math.PI / 2.05,
-         radius: 30,
-         target: [0, 0, 0]
-       },
-       Tp = {
-         ...Zp,
-         radius: 33,
-         target: [0, 3.9, 0]
-       },
-       zp = {
-         player: Zp,
-         store: Tp,
-         showcase: {
-           ...Tp,
- ... (3 more removed lines; see GitHub link above)
+     var kD = FD(905),
+       sD = FD(38170);
+ 
+     function UD() {
+       var DD;
+       return null !== (DD = (0, kD.v)()) && void 0 !== DD ? DD : "unknown"
+     }
+ 
+     function xD(DD, JD, FD, kD, UD) {
+       const xD = null === JD ? "untimed" : `${Math.round(JD)} ms`;
+       return `frames stalled, ${FD}, gpu ${(0,sD.d)(UD)}, blocking ${xD}, drawn ${Math.round(DD)} ms apart, timers ${kD.timers}, timer gap ${Math.round(kD.longestGapMs)} ms`
+     }
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L282-L285` → after: `L40-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L40-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/277.js#L40-L46) · [Before (L282-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/277.js#L282-L285)

```diff
-   38390: (pp, op, gp) => {
-     gp.d(op, {
-       d: () => zp,
-       f: () => Bp
+   38157: (DD, JD, FD) => {
+     FD.r(JD), FD.d(JD, {
+       CAPPED_COUNTS_VISIT_CAP: () => UD,
+       reportCappedWasmFailure: () => uD,
+       reportUncappedWasmFailure: () => dD,
+       reportWasmCrash: () => sD,
+       reportWasmFailure: () => xD
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L287-L288` → after: `L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/277.js#L48) · [Before (L287-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/277.js#L287-L288)

```diff
-     var Zp = gp(2073),
-       Tp = gp(38399);
+     var kD = FD(2522);
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L291-L295` → after: `L51-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L51-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/277.js#L51-L58) · [Before (L291-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/277.js#L291-L295)

```diff
-       var op;
-       return {
-         ...Tp.c.store,
-         yaw: Tp.c.store.yaw + (null !== (op = Zp.d[pp].previewYaw) && void 0 !== op ? op : 0)
-       }
+       (0, kD.reportClientError)("wasm_load", DD.message, DD.code)
+     }
+     const UD = kD.MAX_ERRORS_PER_VISIT - 4;
+ 
+     function xD(DD, JD, FD, sD) {
+       (0, kD.reportClientError)(DD, JD, FD, !1, kD.MAX_ERRORS_PER_VISIT, {
+         context: sD
+       })
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L298-L301` → after: `L61-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L61-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/277.js#L61-L64) · [Before (L298-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/277.js#L298-L301)

```diff
-     function Op(pp, op) {
-       pp instanceof Promise ? pp.then(op).catch((pp => {
-         console.error("Couldn't open the preview", pp)
-       })) : op(pp)
+     function dD(DD, JD, FD, sD) {
+       (0, kD.reportClientError)(DD, JD, FD, !1, 1 / 0, {
+         context: sD
+       })
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L303-L426` → after: `L66-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L66-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/277.js#L66-L70) · [Before (L303-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/277.js#L303-L426)

```diff
-     class Dp {
-       constructor(pp) {
-         this.opened = null, this.view = null, this.size = null, this.closed = !1, Op(pp, (pp => {
-           this.closed ? pp.close() : (this.opened = pp, null !== this.size && pp.resize(this.size.width, this.size.height), null !== this.view && pp.show(this.view))
-         }))
-       }
-       show(pp) {
-         var op;
-         this.view = pp, null === (op = this.opened) || void 0 === op || op.show(pp)
-       }
-       resize(pp, op) {
-         var gp;
-         this.size = {
-           width: pp,
-           height: op
-         }, null === (gp = this.opened) || void 0 === gp || gp.resize(pp, op)
- ... (108 more removed lines; see GitHub link above)
+ 
+     function uD(DD, JD, FD, sD) {
+       (0, kD.reportClientError)(DD, JD, FD, !1, UD, {
+         context: sD
+       })
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L429` → after: `L73-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L73-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/277.js#L73-L76) · [Before (L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/277.js#L429)

```diff
-   38382: (pp, op, gp) => {
+   38170: (DD, JD, FD) => {
+     function kD(DD) {
+       return String(DD).replace(/\d/g, (DD => String.fromCharCode(97 + Number(DD))))
+     }
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L431-L467` → after: `L78-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L78-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/277.js#L78-L79) · [Before (L431-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/277.js#L431-L467)

```diff
-       c: () => Zp.d,
-       f: () => Op,
-       j: () => Zp.f
-     });
-     var Zp = gp(38390);
-     class Tp {
-       constructor(pp) {
-         this.load = pp, this.loaded = null, this.loading = null
-       }
-       run(pp) {
-         return null !== this.loaded ? pp(this.loaded) : (this.loading ??= this.load().then((pp => (this.loaded = pp, pp)), (pp => {
-           throw this.loading = null, pp
-         })), this.loading.then(pp))
-       }
-     }
-     class zp {
- ... (21 more removed lines; see GitHub link above)
+       d: () => kD
+     })
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/278.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/278.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/278.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/278.js#L4)

```diff
-   41138: (pp, op, gp) => {
+   38157: (DD, JD, FD) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L6` → after: `L6-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/278.js#L6-L10) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/278.js#L6)

```diff
-       default: () => zo
+       CAPPED_COUNTS_VISIT_CAP: () => UD,
+       reportCappedWasmFailure: () => uD,
+       reportUncappedWasmFailure: () => dD,
+       reportWasmCrash: () => sD,
+       reportWasmFailure: () => xD
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L8-L12` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/278.js#L12) · [Before (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/278.js#L8-L12)

```diff
-     var Zp = gp(64);
-     const Tp = "newPlayerDeal",
-       zp = 36e5,
-       Op = [4, 12, 20, 20, 30];
-     const Dp = 12 * zp;
+     var kD = FD(2522);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L15` → after: `L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/278.js#L15) · [Before (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/278.js#L15)

```diff
-       return pp - Dp
+       (0, kD.reportClientError)("wasm_load", DD.message, DD.code)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L18-L128` → after: `L19-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L19-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/278.js#L19-L21) · [Before (L18-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/278.js#L18-L128)

```diff
-     function Bp(pp, op, gp) {
-       const Zp = ap(gp);
-       return op >= Zp && op < gp && (null === pp.lastShownAt || pp.lastShownAt < Zp)
-     }
- 
-     function Ip(pp, op) {
-       const {
-         arrival: gp,
-         now: Zp,
-         endsAt: Tp,
-         playedOnDevice: Dp
-       } = op;
-       return !(Zp >= Tp || !Dp) && (!(!Bp(pp, Zp, Tp) && 0 !== pp.shownCount && null !== pp.lastShownAt) || "open" === gp && Zp - pp.lastShownAt >= (ap = pp.shownCount, Op[Math.min(Math.max(ap, 1), Op.length) - 1] * zp));
-       var ap
-     }
-     var lp = gp(432),
- ... (95 more removed lines; see GitHub link above)
+     function xD(DD, JD, FD, sD) {
+       (0, kD.reportClientError)(DD, JD, FD, !1, kD.MAX_ERRORS_PER_VISIT, {
+         context: sD
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L132-L430` → after: `L25-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L25-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/278.js#L25-L27) · [Before (L132-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/278.js#L132-L430)

```diff
-     function Yp(pp) {
-       let {
-         arm: op,
-         children: gp
-       } = pp;
-       return (0, Zp.useEffect)((() => {
-         (0, kp.L)(!0)
-       }), []), (0, kp.X)(op, "popup"), gp
-     }
- 
-     function xp(pp) {
-       let op = null;
-       const gp = {
-         current: 1 / 0
-       };
-       let Zp = () => {};
- ... (283 more removed lines; see GitHub link above)
+     function dD(DD, JD, FD, sD) {
+       (0, kD.reportClientError)(DD, JD, FD, !1, 1 / 0, {
+         context: sD
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L434-L505` → after: `L31-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L31-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/278.js#L31-L33) · [Before (L434-L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/278.js#L434-L505)

```diff
-     function ip(pp) {
-       let {
-         offered: op,
-         needsLogin: gp,
-         busy: Zp,
-         highlight: Tp,
-         lit: Bp,
-         onBuy: Ip
-       } = pp;
-       const {
-         t: Cp
-       } = (0, Op.D)(), {
-         pack: ip
-       } = op, Up = (0, bp.h)(op.package), rp = Cp("newPlayerDeal:split", {
-         usual: ip.usualGems.toLocaleString(),
-         bonus: (ip.gems - ip.usualGems).toLocaleString()
- ... (56 more removed lines; see GitHub link above)
+     function uD(DD, JD, FD, sD) {
+       (0, kD.reportClientError)(DD, JD, FD, !1, UD, {
+         context: sD
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L508-L682` → after: `L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/278.js#L36) · [Before (L508-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/278.js#L508-L682)

```diff
- 
-     function Up(pp) {
-       let {
-         view: op,
-         needsLogin: gp,
-         busy: Tp,
-         highlight: ap,
-         lit: Bp = !1,
-         limitBelow: Ip = !0,
-         onBuy: lp
-       } = pp;
-       const {
-         t: bp
-       } = (0, Op.D)();
-       return (0, qp.jsxs)("div", {
-         className: zp()("NewPlayerDealPacks", op.packs.length > 1 ? "NewPlayerDealPacksTwo" : "NewPlayerDealPacksOne"),
- ... (159 more removed lines; see GitHub link above)
+   }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/279.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/279.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef)

#### 1. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/279.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/279.js#L2)

```diff
- export const ids = [279];
+ export const ids = [279, 293];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L4` → after: `L4-L8721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L4-L8721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/279.js#L4-L8721) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/279.js#L4)

```diff
-   38460: (pp, op, gp) => {
+   38891: (DD, JD, FD) => {
+     FD.d(JD, {
+       e: () => zD
+     });
+     var kD = FD(953),
+       sD = FD(2235),
+       UD = FD(2227),
+       xD = FD(1447),
+       dD = FD(4639),
+       uD = FD(1349);
+ 
+     function pD() {
+       return (0, dD.d)(kD.F, null !== sD.appBridge.appHello && null === (0, UD.appHelloStore)())
+     }
+ 
+     function zD() {
+ ... (8702 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L9` → after: `L11823-L11869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR11823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L11823-L11869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/279.js#L11823-L11869) · [Before (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/279.js#L9)

```diff
-   }
+   },
+   38263: (DD, JD, FD) => {
+     FD.d(JD, {
+       b: () => kD,
+       e: () => sD,
+       h: () => dD,
+       j: () => UD,
+       m: () => xD
+     });
+     const kD = 4194304,
+       sD = 16777216,
+       UD = 25,
+       xD = 4096,
+       dD = 8192
+   },
+   38259: (DD, JD, FD) => {
+ ... (31 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/280.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/280.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9)

#### 1. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/280.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/280.js#L2)

```diff
- export const ids = [279, 280];
+ export const ids = [280];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L4-L8` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/280.js#L4-L7) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/280.js#L4-L8)

```diff
-   41048: (pp, op, gp) => {
-     gp.d(op, {
-       d: () => ip,
-       f: () => jp,
-       j: () => Cp
+   38320: (DD, JD, FD) => {
+     FD.r(JD), FD.d(JD, {
+       coreDevTools: () => sD,
+       devTools: () => UD
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L10-L216` → after: `L9-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L9-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/280.js#L9-L22) · [Before (L10-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/280.js#L10-L216)

```diff
-     var Zp = gp(1396),
-       Tp = gp.n(Zp),
-       zp = gp(4400),
-       Op = gp(41060),
-       Dp = gp(41080),
-       ap = gp(1521),
-       Bp = gp(41056),
-       Ip = gp(41077),
-       lp = gp(1620);
- 
-     function bp(pp) {
-       let {
-         achievementKey: op,
-         unlockedAt: gp
-       } = pp;
-       const {
- ... (191 more removed lines; see GitHub link above)
+     var kD = FD(1578);
+     const sD = {
+       tools: FD(38322).b,
+       downloadScene: async () => {
+         throw new Error("This client can't download the scene")
+       },
+       setAmbientLightIntensity: async () => {
+         throw new Error("This client can't set the ambient light")
+       },
+       capturePhoto: async () => {
+         throw new Error("No game is drawing yet")
+       },
+       snapshotNextFrame: async () => {
+         throw new Error("No game is drawing yet")
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L218-L224` → after: `L24-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L24-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/280.js#L24-L27) · [Before (L218-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/280.js#L218-L224)

```diff
-       if (0 === gp.length && 0 === Op.length) return null;
-       const ap = new Set(Op);
-       return {
-         keys: gp,
-         xp: Dp,
-         inGames: Op.length,
-         inGameScope: 1 === ap.size ? [...ap][0] : null
+     };
+     const UD = new class {
+       constructor() {
+         this.host = sD
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L226-L245` → after: `L29-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L29-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/280.js#L29-L50) · [Before (L226-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/280.js#L226-L245)

```diff
-     }
- 
-     function Bp(pp) {
-       return pp.achSets.filter((pp => pp.achScope !== Tp.kb && pp.achUnlocked > 0)).sort(((pp, op) => op.achUnlocked - pp.achUnlocked || op.achUnlocked / op.achTotal - pp.achUnlocked / pp.achTotal))
-     }
-     const Ip = 4;
- 
-     function lp(pp) {
-       return pp > Ip + 1 ? Ip : pp
-     }
- 
-     function bp(pp) {
-       return pp.achRecent.filter((op => null === op.achKey || !pp.achShowcase.includes(op.achKey)))
-     }
-   },
-   38460: (pp, op, gp) => {
- ... (4 more removed lines; see GitHub link above)
+       setHost(DD) {
+         this.host = null !== DD && void 0 !== DD ? DD : sD
+       }
+       supports(DD) {
+         return this.host.tools.has(DD)
+       }
+       downloadScene(DD, JD) {
+         return this.host.downloadScene(DD, JD)
+       }
+       setAmbientLightIntensity(DD) {
+         return this.host.setAmbientLightIntensity(DD)
+       }
+       capturePhoto(DD, JD, FD) {
+         return this.host.capturePhoto(DD, JD, FD)
+       }
+       snapshotNextFrame() {
+ ... (6 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/281.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/281.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0)

#### 1. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/281.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/281.js#L2)

```diff
- export const ids = [279, 281];
+ export const ids = [280, 281];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L4-L166` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/281.js#L4) · [Before (L4-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/281.js#L4-L166)

```diff
-   43401: (pp, op, gp) => {
-     gp.d(op, {
-       b: () => Cp,
-       d: () => jp
-     });
-     gp(43406);
-     var Zp = gp(64),
-       Tp = gp(1396),
-       zp = gp.n(Tp),
-       Op = gp(1521),
-       Dp = gp(1607),
-       ap = gp(41056),
-       Bp = gp(43388),
-       Ip = gp(41077),
-       lp = gp(43411),
-       bp = gp(1620);
- ... (147 more removed lines; see GitHub link above)
+   38322: (DD, JD, FD) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L170-L300` → after: `L8-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L8-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/281.js#L8-L55) · [Before (L170-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/281.js#L170-L300)

```diff
-     var Zp = gp(64),
-       Tp = gp(1396),
-       zp = gp.n(Tp),
-       Op = gp(41060),
-       Dp = gp(4400),
-       ap = gp(4406);
-     const Bp = new Map([
-       [ap.kb, () => gp.e(348).then((() => gp(54241))).then((pp => pp.default))]
-     ]);
-     var Ip = gp(1875),
-       lp = gp(1620);
-     const bp = new Map;
- 
-     function jp(pp) {
-       var op;
-       const [gp, Tp] = (0, Zp.useState)(null);
- ... (115 more removed lines; see GitHub link above)
+     const kD = new Set(["chunkBorders"])
+   },
+   38320: (DD, JD, FD) => {
+     FD.r(JD), FD.d(JD, {
+       coreDevTools: () => sD,
+       devTools: () => UD
+     });
+     var kD = FD(1578);
+     const sD = {
+       tools: FD(38322).b,
+       downloadScene: async () => {
+         throw new Error("This client can't download the scene")
+       },
+       setAmbientLightIntensity: async () => {
+         throw new Error("This client can't set the ambient light")
+       },
+ ... (32 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L302-L1088` → after: `L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/281.js#L57) · [Before (L302-L1088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/281.js#L302-L1088)

```diff
-   },
-   43388: (pp, op, gp) => {
-     gp.d(op, {
-       c: () => Dp
-     });
-     var Zp = gp(1396),
-       Tp = gp.n(Zp),
-       zp = gp(1521),
-       Op = gp(1620);
- 
-     function Dp(pp) {
-       let {
-         value: op,
-         target: gp,
-         compact: Zp = !1
-       } = pp;
- ... (771 more removed lines; see GitHub link above)
+   }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/282.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/282.js` (21 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70)

#### 1. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/282.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/282.js#L2)

```diff
- export const ids = [279, 282];
+ export const ids = [282];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/282.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/282.js#L4)

```diff
-   54237: (pp, op, gp) => {
+   41720: (DD, JD, FD) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L6-L7` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/282.js#L6-L8) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/282.js#L6-L7)

```diff
-       GameAchievementsPanel: () => kp,
-       default: () => Lp
+       isMoreOptionsInFooter: () => OD,
+       isOnboardingShort: () => QD,
+       showOnboardingPopup: () => XD
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L9-L11` → after: `L10-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L10-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/282.js#L10-L11) · [Before (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/282.js#L9-L11)

```diff
-     gp(41039);
-     var Zp = gp(64),
-       Tp = gp(1396),
+     var kD = FD(66),
+       sD = FD(1319),
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L13-L29` → after: `L13-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L13-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/282.js#L13-L32) · [Before (L13-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/282.js#L13-L29)

```diff
-       Op = gp(1362),
-       Dp = gp(41060),
-       ap = gp(43315),
-       Bp = gp(1521),
-       Ip = gp(43301),
-       lp = gp(1607),
-       bp = gp(1954),
-       jp = gp(1875),
-       qp = gp(43322),
-       Cp = gp(43388),
-       ip = (gp(43406), gp(4406)),
-       Up = gp(41056),
-       rp = gp(43356),
-       dp = gp(43374),
-       Vp = gp(43396),
-       vp = gp(41077),
- ... (1 more removed lines; see GitHub link above)
+       xD = FD(1447),
+       dD = FD(1545),
+       uD = FD(1748),
+       pD = FD(2974),
+       zD = FD(1862),
+       jD = FD(1558),
+       tD = FD(1127),
+       eD = FD(6501),
+       yD = FD(1984),
+       hD = FD(424),
+       rD = FD(1978),
+       GD = FD(2428),
+       BD = FD(1393),
+       LD = FD(38963),
+       SD = FD(4108),
+       fD = FD(3016),
+ ... (4 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L33-L34` → after: `L36-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/282.js#L36-L37) · [Before (L33-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/282.js#L33-L34)

```diff
-         view: op,
-         className: gp
+         open: JD,
+         onToggle: FD
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L38-L45` → after: `L41-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L41-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/282.js#L41-L85) · [Before (L38-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/282.js#L38-L45)

```diff
-       } = (0, Bp.D)(), Tp = (0, vp.q)(Zp, op);
-       return null !== Tp && (0, Sp.jsx)("span", {
-         className: zp()("AchievementProgressNote", gp),
-         title: Zp("achievements:progressLimitDetail"),
-         children: Tp
-       })
-     }
-     var Fp = gp(43343);
+       } = (0, xD.I)();
+       return (0, ID.jsxs)("button", {
+         type: "button",
+         className: "OnboardingMoreOptions",
+         "aria-expanded": JD,
+         "aria-controls": JD ? cD : void 0,
+         onClick: () => {
+           JD || (0, eD.j)("more"), FD()
+         },
+         children: [kD("homePage:onboardingMoreOptions"), (0, ID.jsx)(qD.e, {
+           name: JD ? "caret-up" : "caret-down"
+         })]
+       })
+     }
+     const ZD = Object.entries(yD.d).filter((DD => {
+       let [, JD] = DD;
+ ... (29 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L49-L50` → after: `L89-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L89-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/282.js#L89-L92) · [Before (L49-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/282.js#L49-L50)

```diff
-         view: op,
-         context: gp
+         label: JD,
+         colours: FD,
+         picked: kD,
+         onPick: sD
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L53-L91` → after: `L95-L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L95-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/282.js#L95-L248) · [Before (L53-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/282.js#L53-L91)

```diff
-         t: Zp,
-         selectedLanguage: Tp
-       } = (0, Bp.D)(), Op = null === op.unlockedAt, Dp = (0, vp.l)(Zp, op), ap = Op || op.toClaim ? (0, vp.L)(Zp, Tp.code, op.xp) : null, Ip = gp.rarities.get(op.key), bp = (0, dp.h)(Zp, Tp.code, op, Date.now()), qp = null === gp.claims && op.scope !== ip.kb ? Zp("achievements:cl … [truncated]
-         game: (0, vp.v)(Zp, op.scope)
-       }) : Zp("achievements:toClaimTag");
-       return (0, Sp.jsxs)(lp.b, {
-         level: 2,
-         surface: Op ? "panel" : "card",
-         className: zp()("AchievementRow", (0, rp.h)(op.difficulty), {
-           Locked: Op
-         }),
-         children: [(0, Sp.jsx)(Up.b, {
-           className: "AchievementRowIcon",
-           scope: op.scope,
-           id: op.id,
-           locked: Op,
- ... (23 more removed lines; see GitHub link above)
+         t: dD
+       } = (0, xD.I)();
+       return (0, ID.jsxs)("div", {
+         className: "OnboardingColours",
+         children: [(0, ID.jsx)("div", {
+           className: "OnboardingColoursLabel",
+           children: JD
+         }), (0, ID.jsx)("div", {
+           className: "OnboardingSwatches",
+           role: "radiogroup",
+           "aria-label": JD,
+           children: FD.map(((DD, JD) => {
+             let {
+               rbg: FD,
+               index: xD
+             } = DD;
+ ... (138 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L93-L114` → after: `L250-L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L250-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/282.js#L250-L269) · [Before (L93-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/282.js#L93-L114)

```diff
-             className: "AchievementRowMeta",
-             children: [op.progress && (0, Sp.jsx)(Cp.c, {
-               value: op.progress.value,
-               target: op.progress.target
-             }), !Op && (0, Sp.jsx)("span", {
-               children: Zp("achievements:unlockedOn", {
-                 date: (0, vp.d)(Tp.code, op.unlockedAt)
-               })
-             }), op.toClaim && (0, Sp.jsx)("span", {
-               className: "AchievementRowToClaim",
-               children: qp
-             }), null !== bp && (0, Sp.jsx)("span", {
-               children: bp
-             }), Ip && (0, Sp.jsx)(Vp.c, {
-               rarity: Ip
-             }), null !== op.companion && (0, Sp.jsxs)("span", {
- ... (6 more removed lines; see GitHub link above)
+             className: "OnboardingMoreColours",
+             children: [(0, ID.jsx)(KD, {
+               label: dD("homePage:onboardingEyeColour"),
+               colours: bD,
+               picked: null === MD || void 0 === MD ? void 0 : MD[1],
+               onPick: DD => {
+                 var JD;
+                 (0, eD.j)("eyes"), jD.current.eyes = DD, ED({
+                   eyes: mD("eyes", null !== (JD = null === MD || void 0 === MD ? void 0 : MD[0]) && void 0 !== JD ? JD : "0", DD)
+                 })
+               }
+             }), (0, ID.jsx)(KD, {
+               label: dD("homePage:onboardingSkinColour"),
+               colours: TD,
+               picked: null === ND || void 0 === ND ? void 0 : ND[1],
+               onPick: DD => {
+ ... (4 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L123` → after: `L281-L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L281-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/282.js#L281-L284) · [Before (L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/282.js#L123)

```diff
-         secrets: op
+         disabled: JD,
+         loading: FD,
+         onPress: kD,
+         withIcon: sD
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L126-L138` → after: `L287-L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L287-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/282.js#L287-L308) · [Before (L126-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/282.js#L126-L138)

```diff
-         t: gp,
-         selectedLanguage: Zp
-       } = (0, Bp.D)();
-       return (0, Sp.jsxs)(lp.b, {
-         level: 2,
-         surface: "panel",
-         className: "AchievementRow Locked AchievementSecretsRow",
-         children: [(0, Sp.jsx)(Up.b, {
-           className: "AchievementRowIcon",
-           scope: op[0].scope,
-           id: op[0].id,
-           locked: !0,
-           hidden: !0
+         t: UD
+       } = (0, xD.I)();
+       return (0, ID.jsxs)(zD.h, {
+         className: "OnboardingSignInButton",
+         disabled: JD,
+         loading: FD,
+         onClick: kD,
+         children: [sD && (0, ID.jsx)(qD.e, {
+           name: "user"
+         }), UD("appPrompts:signInAction")]
+       })
+     }
+ 
+     function RD(DD) {
+       const {
+         t: JD
+ ... (6 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L140` → after: `L310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/282.js#L310) · [Before (L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/282.js#L140)

```diff
-           className: "AchievementRowBody",
+           className: "OnboardingSignInText",
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L142-L144` → after: `L312-L389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L312-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/282.js#L312-L389) · [Before (L142-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/282.js#L142-L144)

```diff
-             className: "AchievementRowTitle",
-             children: 1 === op.length ? gp("achievements:secretCountOne") : gp("achievements:secretCountMany", {
-               count: op.length.toLocaleString(Zp.code)
+             children: JD("appPrompts:signInTitle")
+           }), (0, ID.jsx)("span", {
+             className: "OnboardingSignInOptional",
+             children: JD("appPrompts:optional")
+           })]
+         }), (0, ID.jsx)(aD, {
+           ...DD,
+           withIcon: !1
+         })]
+       })
+     }
+     var HD = FD(1517),
+       oD = FD(18),
+       gD = FD(38343),
+       vD = FD(1875),
+       PD = FD(2204);
+ ... (62 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L146-L154` → after: `L391-L460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L391-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/282.js#L391-L460) · [Before (L146-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/282.js#L146-L154)

```diff
-           }), (0, Fp.o)(op).map((pp => {
-             let [op, Tp] = pp;
-             return (0, Sp.jsx)("span", {
-               className: "AchievementRowDescription",
-               children: 1 === Tp ? gp("achievements:secretHint", {
-                 hint: op
-               }) : gp("achievements:secretHintShared", {
-                 hint: op,
-                 count: Tp.toLocaleString(Zp.code)
+           })) : KD()
+         };
+       (0, kD.useEffect)((() => {
+         if (!rD || null !== UD || !cD.current) return;
+         const DD = setTimeout((() => {
+           cD.current = !1, GD(!1), ED(ZD, {
+             kind: "noAccount"
+           })
+         }), 2e4);
+         return () => {
+           clearTimeout(DD)
+         }
+       }), [rD, UD]), (0, kD.useEffect)((() => {
+         if (null === UD) return;
+         const DD = SD.current && "ej" === BD.current && FD.isLoggedIn();
+         SD.current = !1, CD.current = null, "noAccount" === (null === jD || void 0 === jD ? void 0 : jD.kind) && tD(null), DD && bD(UD), cD.current && (cD.current = !1, GD(!1), ND(DD ? UD : ZD))
+ ... (54 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L156-L165` → after: `L462-L526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L462-L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/282.js#L462-L526) · [Before (L156-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/282.js#L156-L165)

```diff
-             }, op)
-           }))]
-         })]
-       })
-     }
-     var sp = gp(41085);
-     const Jp = 6;
- 
-     function Lp(pp) {
-       var op;
+             })]
+           }), "suffixed" === (null === jD || void 0 === jD ? void 0 : jD.kind) && (0, ID.jsx)("div", {
+             className: "OnboardingNameNote",
+             children: JD("homePage:onboardingNameSuffixed", {
+               taken: jD.taken,
+               name: jD.name
+             })
+           }), null !== aD && (0, ID.jsx)("div", {
+             className: "OnboardingNameNote OnboardingNameError",
+             children: aD
+           })]
+         }),
+         submit: () => {
+           if (!rD && null !== ZD) {
+             if (null === UD) {
+               if (MD(ZD)) return;
+ ... (49 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L167-L189` → after: `L528-L529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L528-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/282.js#L528-L529) · [Before (L167-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/282.js#L167-L189)

```diff
-         gameNameWithVariation: gp,
-         inEventPanel: Zp
-       } = pp;
-       const Tp = function(pp) {
-           var op;
-           return null !== (op = Dp.f.getAchievementSetsForGame((0, Op.e)(pp, !0))[0]) && void 0 !== op ? op : null
-         }(gp),
-         zp = (0, sp.i)(Tp && {
-           achScope: Tp.scope
-         }),
-         Bp = "loaded" === zp.status ? zp.response : null;
-       return Tp && null !== (null === Bp || void 0 === Bp ? void 0 : Bp.achView) && (0, ap.h)(null !== (op = null === Bp || void 0 === Bp ? void 0 : Bp.achReleasedScopes) && void 0 !== op ? op : ap.e.releasedSets, Tp.scope) ? (0, Sp.jsx)(kp, {
-         set: Tp,
-         response: Bp,
-         inEventPanel: Zp
-       }) : null
- ... (7 more removed lines; see GitHub link above)
+         onFinish: JD,
+         doneRef: FD
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L192-L207` → after: `L532-L698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L532-L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/282.js#L532-L698) · [Before (L192-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/282.js#L192-L207)

```diff
-         t: Op,
-         selectedLanguage: Dp
-       } = (0, Bp.D)(), [ip, Up] = (0, Zp.useState)(!1), rp = (0, Zp.useMemo)((() => function(pp) {
-         var op, gp, Zp, Tp, zp, Op, Dp, Bp;
-         return (0, Ip.c)({
-           hasRecord: null !== pp,
-           releasedScopes: null !== (op = null === pp || void 0 === pp ? void 0 : pp.achReleasedScopes) && void 0 !== op ? op : ap.e.releasedSets,
-           scopes: [],
-           rewardScopes: [],
-           unlocks: null !== (gp = null === pp || void 0 === pp || null === (Zp = pp.achOwnSet) || void 0 === Zp ? void 0 : Zp.achUnlocks) && void 0 !== gp ? gp : {},
-           claims: null !== (Tp = null === pp || void 0 === pp || null === (zp = pp.achOwnSet) || void 0 === zp ? void 0 : zp.achClaims) && void 0 !== Tp ? Tp : {},
-           counters: null !== (Op = null === pp || void 0 === pp || null === (Dp = pp.achOwnSet) || void 0 === Dp ? void 0 : Dp.achCounters) && void 0 !== Op ? Op : {},
-           showcase: null !== (Bp = null === pp || void 0 === pp ? void 0 : pp.achView.achShowcase) && void 0 !== Bp ? Bp : [],
-           creatorGames: [],
-           creatorSet: null,
-           companions: {}
+         t: sD
+       } = (0, xD.I)(), [uD, pD] = (0, kD.useState)(!1), yD = (0, kD.useRef)(!1), hD = lD((() => {
+         JD(yD.current)
+       })), rD = DD => {
+         yD.current = DD, pD(DD), hD.submit()
+       };
+       (0, kD.useEffect)((() => {
+         !hD.busy && uD && pD(!1)
+       }), [hD.busy, uD]);
+       const GD = hD.busy ? uD ? "signIn" : "done" : null,
+         BD = DD => ({
+           loading: GD === DD,
+           disabled: !hD.ready || null !== GD && GD !== DD
+         }),
+         LD = hD.ready && !hD.busy ? () => {
+           rD(!1)
+ ... (151 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L262` → after: `L702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/282.js#L702) · [Before (L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/282.js#L262)

```diff
-   38460: (pp, op, gp) => {
+   38343: (DD, JD, FD) => {
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L264` → after: `L704-L707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L704-L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/282.js#L704-L707) · [Before (L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/282.js#L264)

```diff
-       c: () => Zp
+       c: () => BD,
+       f: () => pD,
+       h: () => hD,
+       k: () => yD
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L266` → after: `L709-L785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L709-L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/282.js#L709-L785) · [Before (L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/282.js#L266)

```diff
-     const Zp = 10
+     var kD = FD(708),
+       sD = FD(1517),
+       UD = FD(1455),
+       xD = FD(1393),
+       dD = FD(2475);
+     const uD = {
+       offline: "homePage:onboardingNameNoAccount",
+       outdated: "general:updatedReloading",
+       busy: "homePage:changeNameTooFast",
+       server: "homePage:changeNameFailed"
+     };
+ 
+     function pD(DD) {
+       return uD[DD]
+     }
+ 
+ ... (61 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/283.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/283.js` (22 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/283.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/283.js#L4)

```diff
-   38476: (pp, op, gp) => {
+   38424: (DD, JD, FD) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L6-L8` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/283.js#L6) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/283.js#L6-L8)

```diff
-       e: () => Vp,
-       f: () => vp,
-       h: () => dp
+       c: () => mD
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L10-L30` → after: `L8-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L8-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/283.js#L8-L115) · [Before (L10-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/283.js#L10-L30)

```diff
-     var Zp = gp(1396),
-       Tp = gp.n(Zp),
-       zp = gp(2082),
-       Op = gp(738),
-       Dp = gp(4157),
-       ap = gp(1521),
-       Bp = gp(2707),
-       Ip = gp(1954),
-       lp = gp(2784),
-       bp = gp(3170),
-       jp = gp(3279),
-       qp = gp(4570),
-       Cp = gp(3978),
-       ip = gp(4739),
-       Up = gp(5153),
-       rp = gp(1620);
- ... (5 more removed lines; see GitHub link above)
+     var kD = FD(66),
+       sD = FD(38446),
+       UD = FD(18),
+       xD = FD(1447),
+       dD = FD(2326),
+       uD = FD(6962),
+       pD = FD(1870),
+       zD = FD(2980),
+       jD = FD(1875),
+       tD = FD(2449),
+       eD = FD(1862),
+       yD = FD(1558),
+       hD = FD(2204),
+       rD = FD(2983),
+       GD = FD(3016),
+       BD = FD(1385),
+ ... (92 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L35-L37` → after: `L120-L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L120-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/283.js#L120-L121) · [Before (L35-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/283.js#L35-L37)

```diff
-         waitingCount: op,
-         hasHyperRank: gp,
-         accruing: Zp
+         initialCode: JD,
+         onSpend: FD
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L41-L51` → after: `L125-L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L125-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/283.js#L125-L211) · [Before (L41-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/283.js#L41-L51)

```diff
-       } = (0, ap.D)(), bp = dp(gp, Zp), Cp = Zp && (0, zp.f)(Op.g.id, Date.now()), ip = (0, Up.g)(bp && Cp);
-       if (!bp) return null;
-       const Vp = () => {
-           (0, qp.c)({
-             productId: Dp.n.id,
-             start: "ask",
-             source: "seasonPassGift"
-           })
-         },
-         Sp = Tp()("SeasonPassHyperUpsell", {
-           SeasonPassHyperUpsellWithTierGift: ip
+       } = (0, xD.I)(), qD = function() {
+         const DD = (0, CD.c)(),
+           [JD, FD] = (0, kD.useState)(!1);
+         return (0, kD.useEffect)((() => {
+           if (null !== DD) return;
+           const JD = setTimeout((() => {
+             FD(!0)
+           }), TD);
+           return () => {
+             clearTimeout(JD)
+           }
+         }), [DD]), null !== DD && void 0 !== DD ? DD : JD ? "on" : null
+       }(), {
+         userContext: ID,
+         isUserContextUpdating: mD
+       } = (0, BD.b)(), {
+ ... (71 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L53-L56` → after: `L213-L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L213-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/283.js#L213-L239) · [Before (L53-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/283.js#L53-L56)

```diff
-       return gp ? (0, rp.jsxs)("div", {
-         className: Sp,
-         children: [(0, rp.jsxs)(Ip.w, {
-           className: "SeasonPassHyperUpsellButton",
+       if ("done" === ND.kind) return (0, VD.jsxs)("div", {
+         className: "GiftCardRedeemStep GiftCardRedeemDone",
+         children: [(0, VD.jsx)(pD.c, {
+           showSignal: lD
+         }), ND.alreadyRedeemed ? (0, VD.jsxs)(VD.Fragment, {
+           children: [(0, VD.jsx)(yD.c, {
+             children: nD("giftCardRedeem:title")
+           }), (0, VD.jsx)("div", {
+             className: "GiftCardRedeemText",
+             children: nD("giftCardRedeem:alreadyRedeemed")
+           })]
+         }) : (0, VD.jsxs)(VD.Fragment, {
+           children: [(0, VD.jsx)(yD.c, {
+             children: nD("giftCardRedeem:doneTitle")
+           }), (0, VD.jsxs)("div", {
+             className: "GiftCardRedeemAdded",
+ ... (11 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L58-L61` → after: `L241-L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L241-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/283.js#L241-L248) · [Before (L58-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/283.js#L58-L61)

```diff
-           children: [jp.c, " ", Bp("homePage:giftHyperRank")]
-         }), ip && (0, rp.jsx)(Up.c, {
-           className: "SeasonPassHyperUpsellButtonTierGift",
-           source: "seasonPassTierGift"
+           children: nD("giftCardRedeem:spend")
+         }), (0, VD.jsx)(rD.c, {
+           onClick: () => {
+             MD(""), aD({
+               kind: "enter"
+             })
+           },
+           children: nD("giftCardRedeem:another")
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L63-L80` → after: `L250-L260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L250-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/283.js#L250-L260) · [Before (L63-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/283.js#L63-L80)

```diff
-       }) : (0, rp.jsxs)("div", {
-         className: Sp,
-         children: [op > 0 && (0, rp.jsx)("span", {
-           className: "SeasonPassHyperUpsellText",
-           children: 1 === op ? Bp("seasonPass:hyperRewardWaiting") : Bp("seasonPass:hyperRewardsWaiting", {
-             count: op
-           })
-         }), (0, rp.jsxs)("span", {
-           className: "SeasonPassHyperUpsellButtonWrapper",
-           children: [(0, rp.jsxs)(Ip.w, {
-             className: "SeasonPassHyperUpsellButton",
-             onClick: () => {
-               vp("seasonPass")
-             },
-             children: [(0, rp.jsx)(lp.b, {}), " ", Bp("homePage:getHyperRank")]
-           }), op > 0 && (0, rp.jsx)("span", {
- ... (2 more removed lines; see GitHub link above)
+       });
+       if ("confirm" === ND.kind && (mD || !WD)) return (0, VD.jsxs)("div", {
+         className: "GiftCardRedeemStep",
+         children: [(0, VD.jsx)(yD.c, {
+           children: nD("giftCardRedeem:loginTitle")
+         }), mD ? (0, VD.jsx)(jD.c, {}) : (0, VD.jsxs)(VD.Fragment, {
+           children: [(0, VD.jsx)("div", {
+             className: "GiftCardRedeemText",
+             children: nD("giftCardRedeem:loginText")
+           }), (0, VD.jsx)(zD.c, {
+             showProgressUpdateMessage: !1
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L82-L230` → after: `L262-L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L262-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/283.js#L262-L279) · [Before (L82-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/283.js#L82-L230)

```diff
-         }), Cp && (0, rp.jsxs)("span", {
-           className: "SeasonPassHyperUpsellGifts",
-           children: [(0, rp.jsxs)(Ip.Y, {
-             className: "SeasonPassHyperUpsellGift",
-             ariaLabel: Bp("homePage:giftHyperRank"),
-             onClick: Vp,
-             children: [jp.c, ip ? (0, rp.jsxs)(rp.Fragment, {
-               children: [(0, rp.jsxs)("span", {
-                 className: "SeasonPassHyperUpsellGiftText SeasonPassHyperUpsellGiftTextFull",
-                 children: [" ", Bp("homePage:giftHyperRank")]
-               }), (0, rp.jsxs)("span", {
-                 className: "SeasonPassHyperUpsellGiftText SeasonPassHyperUpsellGiftTextShort",
-                 children: [" ", Bp("general:gift")]
-               })]
-             }) : (0, rp.jsxs)("span", {
-               className: "SeasonPassHyperUpsellGiftText",
- ... (133 more removed lines; see GitHub link above)
+         }), FJ]
+       });
+       if ("confirm" === ND.kind && null !== wD) {
+         const DD = ID.getPlayerName();
+         return (0, VD.jsxs)("div", {
+           className: "GiftCardRedeemStep",
+           children: [(0, VD.jsx)(yD.c, {
+             children: nD("giftCardRedeem:title")
+           }), (0, VD.jsx)("div", {
+             className: "GiftCardRedeemText",
+             children: nD("giftCardRedeem:confirmTo", {
+               name: DD
+             })
+           }), (0, VD.jsx)("div", {
+             className: "GiftCardRedeemCode",
+             children: (0, sD.i)(wD)
+ ... (2 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L234` → after: `L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/283.js#L283) · [Before (L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/283.js#L234)

```diff
-               lp(Ip ? "use" : void 0)
+               DJ()
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L236-L271` → after: `L285-L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L285-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/283.js#L285-L296) · [Before (L236-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/283.js#L236-L271)

```diff
-             children: qp(Ip ? "seasonPass:useNow" : "seasonPass:claimShort")
-           }), (null !== Dp || rp) && (0, mp.jsx)(sp.m, {
-             className: "SeasonPassRewardPreviewSkip",
-             loading: rp,
-             padDefaultFocus: !0,
-             onClick: () => {
-               null !== Dp && (async pp => {
-                 bp();
-                 const gp = await (0, cp.d)(qp, ip.code, op, np, pp);
-                 jp(gp ? pp : null)
-               })(Dp)
-             },
-             analyticsClick: {
-               id: "season_pass.skip",
-               value: `${np}:${Dp}`
-             },
- ... (20 more removed lines; see GitHub link above)
+             children: nD("giftCardRedeem:redeem")
+           }), (0, VD.jsxs)("div", {
+             className: "GiftCardRedeemLinks",
+             children: [FJ, !(0, UD.i)(KD) && (0, VD.jsx)(rD.c, {
+               disabled: RD,
+               onClick: () => {
+                 (0, uD.h)(ID.whamm)
+               },
+               children: nD("giftCardRedeem:switchAccount", {
+                 name: DD
+               })
+             })]
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L273-L281` → after: `L298-L322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L298-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/283.js#L298-L322) · [Before (L273-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/283.js#L273-L281)

```diff
-         }), "claimable" === Tp && Ip && (0, mp.jsxs)(Jp.c, {
-           className: "SeasonPassRewardPreviewSaveForLater",
-           disabled: zp,
-           onClick: () => {
-             const pp = gp;
-             lp("save").then((op => {
-               const gp = Mp.current;
-               op && kp.current && gp.tier === pp.tier && gp.track === pp.track && bp()
-             }))
+         })
+       }
+       const kJ = null !== wD && wD !== vD,
+         sJ = () => {
+           kJ && (gD(null), aD({
+             kind: "confirm"
+           }))
+         };
+       return (0, VD.jsxs)("div", {
+         className: "GiftCardRedeemStep",
+         "data-replay-mask-input": !0,
+         children: [(0, VD.jsx)(yD.c, {
+           children: nD("giftCardRedeem:title")
+         }), (0, VD.jsx)(hD.b, {
+           className: "GiftCardRedeemInput",
+           domRef: QD,
+ ... (9 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L283-L288` → after: `L324-L332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L324-L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/283.js#L324-L332) · [Before (L283-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/283.js#L283-L288)

```diff
-           children: [(0, mp.jsx)(Lp.e, {}), qp("seasonPass:saveForLater")]
-         }), null !== Vp && (0, mp.jsxs)("div", {
-           className: "SeasonPassRewardPreviewError SmallTextBold",
-           children: [(0, mp.jsx)(Cp.e, {
-             name: "triangle-exclamation"
-           }), " ", qp(Vp)]
+           onEnter: sJ
+         }), JJ, null === oD && iD(YD) && (0, VD.jsx)("div", {
+           className: "GiftCardRedeemError SmallTextBold",
+           children: nD("giftCardRedeem:codeShape")
+         }), (0, VD.jsx)(eD.q, {
+           className: "GiftCardRedeemPrimary",
+           disabled: !kJ,
+           onClick: sJ,
+           children: nD("general:continue")
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L292-L294` → after: `L336-L375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L336-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/283.js#L336-L375) · [Before (L292-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/283.js#L292-L294)

```diff
-     var Hp = gp(5173),
-       Yp = gp(4713);
-     let xp = null;
+   },
+   38413: (DD, JD, FD) => {
+     FD.d(JD, {
+       c: () => UD,
+       f: () => xD
+     });
+     var kD = FD(105),
+       sD = FD(5060);
+ 
+     function UD() {
+       const DD = kD.featureFlags.isOwnTopLevelSite,
+         JD = sD.d.useAnswer(DD);
+       return DD ? null === JD ? null : JD ? "on" : "off" : "offSite"
+     }
+ 
+     function xD() {
+ ... (24 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L297-L434` → after: `L378-L397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L378-L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/283.js#L378-L397) · [Before (L297-L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/283.js#L297-L434)

```diff
-       let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-       Ep((0, mp.jsx)(ep, {
-         reward: pp,
-         rewardKey: op,
-         confirmedSkipPrice: gp
-       }))
-     }
- 
-     function Ep(pp) {
-       const op = Ip.NotificationProvider.showCustomPopup({
-         body: pp
-       });
-       xp = op, op.getResult().finally((() => {
-         xp === op && (xp = null)
-       }))
-     }
- ... (122 more removed lines; see GitHub link above)
+       switch (JD.reason) {
+         case "notYetRedeemable":
+           return DD("giftCardRedeem:notYetRedeemable", {
+             time: sD(JD.redeemableAt)
+           });
+         case "verifyHuman":
+           return DD("accountRecovery:verifyHuman");
+         case "tooFast":
+           return DD(kD.g);
+         case "rateLimited":
+         case "dailyLimit":
+           return DD(`giftCardRedeem:${JD.reason}`, {
+             time: UD(JD.retryAt)
+           });
+         case "invalid":
+         case "loginRequired":
+ ... (4 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L439-L477` → after: `L402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/283.js#L402) · [Before (L439-L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/283.js#L439-L477)

```diff
-       return void 0 !== pp && !((op = pp).endsWith("_none") || op === ap.f);
-       var op
-     }
- 
-     function Np(pp) {
-       let {
-         outfit: op,
-         fallback: gp
-       } = pp;
-       const {
-         userContext: Tp
-       } = (0, Vp.d)(), zp = (0, Zp.useRef)(null), {
-         previewEmote: Op,
-         playEmote: ap
-       } = (0, vp.g)(), [Bp, Ip] = (0, Zp.useState)(!1), lp = op.emote;
-       return Bp && void 0 !== gp ? gp : (0, mp.jsx)("div", {
- ... (23 more removed lines; see GitHub link above)
+       return "invalid" === DD.reason || "notYetRedeemable" === DD.reason
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L480` → after: `L405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/283.js#L405) · [Before (L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/283.js#L480)

```diff
-   38472: (pp, op, gp) => {
+   38432: (DD, JD, FD) => {
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L483` → after: `L408-L411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L408-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/283.js#L408-L411) · [Before (L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/283.js#L483)

```diff
-       e: () => lp
+       f: () => kD,
+       g: () => UD,
+       j: () => dD,
+       n: () => xD
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L485-L521` → after: `L413-L421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L413-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/283.js#L413-L421) · [Before (L485-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/283.js#L485-L521)

```diff
-     gp(5155);
-     var Zp = gp(1981),
-       Tp = gp(4544),
-       zp = gp(4976),
-       Op = gp(5181),
-       Dp = gp(4604),
-       ap = gp(5030),
-       Bp = gp(1620);
- 
-     function Ip(pp, op, gp, Zp, Tp) {
-       const Op = (0, Bp.jsxs)(Bp.Fragment, {
-         children: [(0, Bp.jsx)("div", {
-           className: "PremiumCurrencyPurchaseIcon SeasonPassSkipCardIcon",
-           children: (0, Bp.jsx)(ap.c, {
-             reward: gp
-           })
- ... (21 more removed lines; see GitHub link above)
+     const kD = "/index/gift-cards/redeem",
+       sD = "/index/gift-cards/purchased",
+       UD = "giftCardRedeem:tooFast";
+ 
+     function xD(DD) {
+       return "notRequired" !== (null === DD || void 0 === DD ? void 0 : DD.cancellationWaiver)
+     }
+     const dD = {
+       cancellationWaiver: "1"
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L524` → after: `L424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/283.js#L424) · [Before (L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/283.js#L524)

```diff
-   38470: (pp, op, gp) => {
+   38446: (DD, JD, FD) => {
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L526` → after: `L426-L428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L426-L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/283.js#L426-L428) · [Before (L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/283.js#L526)

```diff
-       c: () => Op
+       e: () => sD,
+       i: () => dD,
+       k: () => xD
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L528-L573` → after: `L430-L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L430-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/283.js#L430-L447) · [Before (L528-L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/283.js#L528-L573)

```diff
-     var Zp = gp(2611),
-       Tp = gp(2011);
-     const zp = new class {
-       constructor() {
-         this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1
-       }
-       save(pp, op) {
-         pp !== this.userContext && this.sendHeld(), this.userContext = pp;
-         for (const [Zp, Tp] of op) this.pending.set(Zp, Tp);
-         if (null !== this.timer) return;
-         const gp = this.lastSentAt + 1100 - Date.now();
-         gp <= 0 ? this.send(pp) : (this.timer = setTimeout((() => {
-           this.sendHeld()
-         }), gp), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
-           "hidden" === document.visibilityState && this.sendHeld()
-         }))))
- ... (30 more removed lines; see GitHub link above)
+     const kD = "0123456789ABCDEFGHJKMNPQRSTVWXYZ",
+       sD = 16,
+       UD = 4;
+ 
+     function xD(DD) {
+       const JD = DD.toUpperCase().replace(/[\s-]/g, "").replace(/O/g, "0").replace(/[IL]/g, "1");
+       if (JD.length !== sD) return null;
+       for (const FD of JD)
+         if (!kD.includes(FD)) return null;
+       return JD
+     }
+ 
+     function dD(DD) {
+       const JD = [];
+       for (let FD = 0; FD < DD.length; FD += UD) JD.push(DD.slice(FD, FD + UD));
+       return JD.join("-")
+ ... (2 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/284.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/284.js` (53 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5)

#### 1. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L4-L6` → after: `L4-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L4-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/284.js#L4-L16) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/284.js#L4-L6)

```diff
-   54565: (pp, op, gp) => {
-     gp.r(op), gp.d(op, {
-       CharacterCustomisationUI: () => vo
+   38553: (DD, JD, FD) => {
+     FD.d(JD, {
+       b: () => zJ,
+       e: () => mJ,
+       g: () => XJ,
+       k: () => QJ,
+       l: () => WJ,
+       m: () => ZJ,
+       p: () => TJ,
+       q: () => iJ,
+       t: () => EJ,
+       x: () => wJ,
+       B: () => KJ
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L8-L28` → after: `L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/284.js#L18) · [Before (L8-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/284.js#L8-L28)

```diff
-     var Zp = gp(64),
-       Tp = gp(3970),
-       zp = gp(6247),
-       Op = gp(6223),
-       Dp = gp(1437),
-       ap = gp(1446),
-       Bp = gp(1396),
-       Ip = gp.n(Bp),
-       lp = gp(812),
-       bp = gp(756),
-       jp = gp(738),
-       qp = gp(432),
-       Cp = gp(1521),
-       ip = gp(3257),
-       Up = gp(2073),
-       rp = gp(4494),
- ... (5 more removed lines; see GitHub link above)
+     var kD = FD(905),
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L30-L44` → after: `L20-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L20-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/284.js#L20-L35) · [Before (L30-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/284.js#L30-L44)

```diff
-       Ap = gp(54572),
-       yp = gp(2067),
-       sp = gp(3254),
-       Jp = gp(4777),
-       Lp = gp(3176),
-       kp = gp(1875);
-     gp(38399), gp(38382), gp(4830);
-     Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI;
-     gp(5052);
-     var Mp = gp(2707),
-       np = gp(4866),
-       Xp = gp(4191),
-       mp = gp(4547),
-       Wp = gp(2011),
-       cp = gp(2167);
+       UD = FD(105),
+       xD = FD(2088),
+       dD = FD(6695),
+       uD = FD(5689),
+       pD = FD(5692),
+       zD = FD(5823),
+       jD = FD(5819),
+       tD = FD(27);
+     const {
+       windows: eD,
+       target: yD,
+       stepDown: hD,
+       stepUp: rD,
+       noGain: GD,
+       probe: BD
+     } = pD.b, LD = 1e3 / 60 * 1.08, SD = 1e3 / 55, fD = 1e3 / 45, nD = 1e3 / 30 * .92, qD = 1e3 / 30 * 1.08;
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L47-L50` → after: `L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/284.js#L38) · [Before (L47-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/284.js#L47-L50)

```diff
-         this.slots = new Map, this.before = new Map, this.accountId = null
-       }
-       moveTo(pp) {
-         null !== pp && pp !== this.accountId && (null !== this.accountId && this.slots.size > 0 && (console.warn("saved_outfits_dropped_on_account_switch", this.slots.size), this.slots.clear()), null !== this.accountId && this.before.clear(), this.accountId = pp)
+         this.lastMs = -1, this.runBand = -1, this.runLength = 0, this.votes60 = 0, this.votesMid = 0, this.sumMidMs = 0, this.votes30 = 0, this.steadyVotes30 = 0, this.steadyFastAfter30 = 0, this.capRuledOut = !1
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L52-L53` → after: `L40-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L40-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/284.js#L40-L49) · [Before (L52-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/284.js#L52-L53)

```diff
-       isFor(pp) {
-         return null === this.accountId || this.accountId === pp
+       frame(DD, JD) {
+         const FD = DD - this.lastMs;
+         this.lastMs = DD;
+         const kD = function(DD) {
+           if (DD <= 0 || DD > 100) return -1;
+           if (DD <= LD) return 0;
+           if (DD >= SD && DD <= fD) return 1;
+           return DD >= nD && DD <= qD ? 2 : -1
+         }(FD);
+         0 === kD && 2 === this.runBand && JD && (this.steadyFastAfter30++, this.capRuledOut ||= this.steadyVotes30 >= 60 && this.steadyFastAfter30 >= .1 * this.steadyVotes30), kD !== this.runBand && (this.runBand = kD, this.runLength = 0), kD < 0 || ++this.runLength < 3 || (0 === … [truncated]
```
